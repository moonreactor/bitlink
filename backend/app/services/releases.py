"""Music release smart links: one pasted link → the same song/album on every platform.

With ODESLI_API_KEY set, Odesli (song.link) maps the link to every store. Without it (Odesli
closed its keyless tier), we read the song's title/artist from the pasted link and find it on
iTunes and Deezer, whose search APIs are free; Spotify and YouTube Music get a search link.
A 30-second preview comes from iTunes or Spotify (stable URLs, stored) or, failing that,
Deezer (its preview URLs expire, so only the track id is stored and fetched when played).

Only fixed API hosts are contacted here; the user's link is sent as a query parameter.
"""

from __future__ import annotations

import json
import logging
import re
import time
import unicodedata
from html.parser import HTMLParser
from urllib.error import HTTPError, URLError
from urllib.parse import parse_qs, quote, urlparse
from urllib.request import Request, urlopen

from app.core.config import get_settings
from app.services.safe_fetch import UnsafeUrl, open_public_url

log = logging.getLogger(__name__)

ODESLI_API = "https://api.song.link/v1-alpha.1/links"
ITUNES_LOOKUP = "https://itunes.apple.com/lookup"
ITUNES_SEARCH = "https://itunes.apple.com/search"
DEEZER_API = "https://api.deezer.com/"
DEEZER_TRACK = DEEZER_API + "track/"
TIMEOUT = 6.0
USER_AGENT = "BitlinkBot/1.0 (+https://bitlink.click)"

# Store links we accept as the starting point of a release.
RELEASE_HOSTS = {
    "open.spotify.com",
    "spotify.link",
    "music.apple.com",
    "itunes.apple.com",
    "geo.music.apple.com",
    "music.youtube.com",
    "youtube.com",
    "www.youtube.com",
    "m.youtube.com",
    "youtu.be",
    "deezer.com",
    "www.deezer.com",
    "deezer.page.link",
    "link.deezer.com",
    "tidal.com",
    "listen.tidal.com",
    "soundcloud.com",
    "on.soundcloud.com",
    "m.soundcloud.com",
    "music.amazon.com",
    "amazon.com",
    "www.amazon.com",
    "song.link",
    "album.link",
    "odesli.co",
    "pandora.com",
    "www.pandora.com",
    "audiomack.com",
    "www.audiomack.com",
}

# Platforms shown on the card, in display order: Odesli key → label.
PLATFORMS: dict[str, str] = {
    "spotify": "Spotify",
    "appleMusic": "Apple Music",
    "youtubeMusic": "YouTube Music",
    "youtube": "YouTube",
    "deezer": "Deezer",
    "tidal": "TIDAL",
    "amazonMusic": "Amazon Music",
    "soundcloud": "SoundCloud",
    "pandora": "Pandora",
    "audiomack": "Audiomack",
}

# Short cache so the editor preview and the save that follows cost one Odesli call.
_CACHE_TTL = 600
_cache: dict[str, tuple[float, dict]] = {}


def is_release_url(url: str | None) -> bool:
    if not url:
        return False
    parsed = urlparse(url if "://" in url else f"https://{url}")
    return parsed.scheme in ("http", "https") and (parsed.hostname or "").lower() in RELEASE_HOSTS


def normalize_release_url(url: str | None) -> str | None:
    raw = (url or "").strip()
    if not raw:
        return None
    if "://" not in raw:
        raw = f"https://{raw}"
    return raw if is_release_url(raw) else None


def _get_json(url: str) -> dict | None:
    try:
        with urlopen(Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/json"}), timeout=TIMEOUT) as res:
            return json.loads(res.read(2_000_000).decode("utf-8"))
    except (HTTPError, URLError, TimeoutError, ValueError, OSError) as exc:
        log.info("release lookup failed for %s: %s", url.split("?")[0], exc)
        return None


def _https(value: object) -> str | None:
    if isinstance(value, str) and value.startswith("https://") and len(value) <= 1000:
        return value
    return None


def _entity_id(unique_id: str | None, prefix: str) -> str | None:
    """'ITUNES_SONG::123' → '123' when the prefix matches."""
    if not unique_id or "::" not in unique_id:
        return None
    kind, ident = unique_id.split("::", 1)
    return ident if kind.startswith(prefix) and ident.isdigit() else None


def _itunes_preview(itunes_id: str) -> str | None:
    data = _get_json(f"{ITUNES_LOOKUP}?id={itunes_id}")
    for item in (data or {}).get("results") or []:
        url = _https(item.get("previewUrl"))
        if url:
            return url
    return None


def deezer_preview(deezer_id: str) -> str | None:
    if not deezer_id.isdigit():
        return None
    data = _get_json(f"{DEEZER_TRACK}{deezer_id}")
    return _https((data or {}).get("preview"))


def parse_odesli(data: dict) -> dict | None:
    """Turn an Odesli response into the release_data stored on the link."""
    links_by_platform = data.get("linksByPlatform") or {}
    entities = data.get("entitiesByUniqueId") or {}
    main = entities.get(data.get("entityUniqueId") or "") or {}

    platforms = []
    for key, label in PLATFORMS.items():
        url = _https((links_by_platform.get(key) or {}).get("url"))
        if url:
            platforms.append({"key": key, "label": label, "url": url})
    if not platforms:
        return None

    itunes_uid = (links_by_platform.get("itunes") or links_by_platform.get("appleMusic") or {}).get("entityUniqueId")
    deezer_uid = (links_by_platform.get("deezer") or {}).get("entityUniqueId")

    return {
        "title": (main.get("title") or "")[:200] or None,
        "artist": (main.get("artistName") or "")[:200] or None,
        "kind": "album" if (main.get("type") == "album") else "song",
        "artwork_url": _https(main.get("thumbnailUrl")),
        "page_url": _https(data.get("pageUrl")),
        "platforms": platforms,
        "itunes_id": _entity_id(itunes_uid, "ITUNES"),
        "deezer_id": _entity_id(deezer_uid, "DEEZER_SONG"),
        "preview_url": None,
    }


def _odesli(url: str) -> dict | None:
    key = get_settings().ODESLI_API_KEY
    if not key:  # Odesli closed its keyless tier (401 PUBLIC_API_ACCESS_DEPRECATED).
        return None
    data = _get_json(f"{ODESLI_API}?url={quote(url, safe='')}&userCountry=US&key={quote(key, safe='')}")
    release = parse_odesli(data) if data else None
    if release and release["kind"] == "song" and release["itunes_id"]:
        release["preview_url"] = _itunes_preview(release["itunes_id"])
    return release


# ── Keyless resolver: source metadata + iTunes/Deezer search ─────────────────


class _OgParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.tags: dict[str, str] = {}

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag.lower() != "meta":
            return
        a = {k.lower(): (v or "") for k, v in attrs}
        prop = (a.get("property") or a.get("name") or "").lower()
        if prop.startswith(("og:", "music:")) and prop not in self.tags and a.get("content"):
            self.tags[prop] = a["content"].strip()


def _og_tags(url: str) -> dict[str, str]:
    try:
        with open_public_url(url, headers={"User-Agent": USER_AGENT, "Accept-Language": "en"}, timeout=TIMEOUT) as res:
            html = res.read(600_000).decode("utf-8", "replace")
    except (UnsafeUrl, HTTPError, URLError, TimeoutError, ValueError, OSError) as exc:
        log.info("release page fetch failed for %s: %s", url.split("?")[0], exc)
        return {}
    parser = _OgParser()
    parser.feed(html)
    return parser.tags


def _norm(text: str | None) -> str:
    text = unicodedata.normalize("NFKD", (text or "").lower())
    text = "".join(c for c in text if not unicodedata.combining(c))
    text = re.sub(r"[\(\[].*?[\)\]]", " ", text)  # (Official Video), [Remastered]
    text = re.sub(r"\b(feat|ft|with)\.?\b.*", " ", text)
    return re.sub(r"[^a-z0-9]+", " ", text).strip()


def _same(a: str | None, b: str | None) -> bool:
    na, nb = _norm(a), _norm(b)
    return bool(na and nb) and (na == nb or na in nb or nb in na)


def _itunes_art(url: str | None) -> str | None:
    return _https(re.sub(r"/\d+x\d+bb\.", "/600x600bb.", url)) if url else None


def _from_itunes_item(item: dict) -> dict:
    is_song = item.get("wrapperType") == "track"
    return {
        "title": item.get("trackName") if is_song else item.get("collectionName"),
        "artist": item.get("artistName"),
        "kind": "song" if is_song else "album",
        "artwork_url": _itunes_art(item.get("artworkUrl100")),
        "url": _https((item.get("trackViewUrl") if is_song else item.get("collectionViewUrl") or "").replace("&uo=4", "").replace("?uo=4", "")),
        "preview_url": _https(item.get("previewUrl")) if is_song else None,
        "itunes_id": str(item.get("trackId") if is_song else item.get("collectionId") or "") or None,
    }


def _from_deezer_item(item: dict, kind: str) -> dict:
    album = item.get("album") or {}
    return {
        "title": item.get("title"),
        "artist": (item.get("artist") or {}).get("name"),
        "kind": kind,
        "artwork_url": _https(item.get("cover_xl") or album.get("cover_xl") or item.get("cover_big") or album.get("cover_big")),
        "url": _https(item.get("link")),
        "isrc": item.get("isrc"),
        "deezer_id": str(item.get("id")) if kind == "song" and item.get("id") else None,
    }


def _source_meta(url: str) -> tuple[str, dict] | None:
    """(platform key, metadata) read from the link the user pasted."""
    parsed = urlparse(url)
    host = (parsed.hostname or "").lower()
    path = parsed.path

    if "apple.com" in host:
        song_id = (parse_qs(parsed.query).get("i") or [""])[0]
        album_id = next((p for p in reversed(path.split("/")) if p.isdigit()), "")
        ident = song_id if song_id.isdigit() else album_id
        if not ident:
            return None
        data = _get_json(f"{ITUNES_LOOKUP}?id={ident}&entity=song&limit=1")
        items = (data or {}).get("results") or []
        item = next((i for i in items if str(i.get("trackId") or i.get("collectionId")) == ident), items[0] if items else None)
        if not item:
            return None
        meta = _from_itunes_item(item)
        meta["url"] = url
        return "appleMusic", meta

    if "deezer.com" in host:
        m = re.search(r"/(track|album)/(\d+)", path)
        if not m:
            return None
        data = _get_json(f"{DEEZER_API}{m.group(1)}/{m.group(2)}")
        if not data or data.get("error"):
            return None
        meta = _from_deezer_item(data, "song" if m.group(1) == "track" else "album")
        meta["url"] = url
        return "deezer", meta

    if host in ("open.spotify.com", "spotify.link"):
        tags = _og_tags(url)
        parts = [p.strip() for p in (tags.get("og:description") or "").split("·")]
        if not tags.get("og:title") or not parts or not parts[0]:
            return None
        og_type = tags.get("og:type") or ""
        # Albums: "Listen to <name> - Single by <artist> | Spotify".
        title = re.sub(r"\s*\|\s*Spotify$", "", tags["og:title"])
        title = re.sub(r"^Listen to\s+", "", title)
        title = re.sub(rf"\s+by\s+{re.escape(parts[0])}$", "", title)
        title = re.sub(r"\s+-\s+(Single|EP|Album|Compilation)$", "", title)
        return "spotify", {
            "title": title,
            "artist": parts[0],
            "kind": "album" if "album" in og_type else "song",
            "artwork_url": _https(tags.get("og:image")),
            "url": _https(tags.get("og:url")) or url,
            "preview_url": _https(tags.get("og:audio")),
        }

    if "youtube.com" in host or host == "youtu.be":
        data = _get_json(f"https://www.youtube.com/oembed?format=json&url={quote(url, safe='')}")
        if not data:
            return None
        artist = re.sub(r"\s*-\s*Topic$", "", data.get("author_name") or "").strip()
        title = data.get("title") or ""
        if artist and _norm(title).startswith(_norm(artist) + " "):
            title = re.split(r"\s[-–—]\s", title, maxsplit=1)[-1]
        title = re.sub(r"\s*[\(\[](official|video|lyric|audio|visuali|4k|hd)[^\)\]]*[\)\]]", "", title, flags=re.I).strip()
        return ("youtubeMusic" if host == "music.youtube.com" else "youtube"), {
            "title": title,
            "artist": artist,
            "kind": "song",
            "artwork_url": _https(data.get("thumbnail_url")),
            "url": url,
        }

    if "soundcloud.com" in host:
        data = _get_json(f"https://soundcloud.com/oembed?format=json&url={quote(url, safe='')}")
        if not data:
            return None
        artist = data.get("author_name") or ""
        title = re.sub(rf"\s+by\s+{re.escape(artist)}$", "", data.get("title") or "") if artist else data.get("title")
        return "soundcloud", {
            "title": title,
            "artist": artist,
            "kind": "song",
            "artwork_url": _https(data.get("thumbnail_url")),
            "url": url,
        }

    return None


def _search_itunes(title: str, artist: str, kind: str) -> dict | None:
    entity = "song" if kind == "song" else "album"
    data = _get_json(f"{ITUNES_SEARCH}?term={quote(f'{artist} {title}')}&entity={entity}&limit=5")
    for item in (data or {}).get("results") or []:
        name = item.get("trackName") if entity == "song" else item.get("collectionName")
        if _same(name, title) and _same(item.get("artistName"), artist):
            return _from_itunes_item(item)
    return None


def _search_deezer(title: str, artist: str, kind: str, isrc: str | None) -> dict | None:
    if kind == "song" and isrc and re.fullmatch(r"[A-Z0-9]{12}", isrc):
        data = _get_json(f"{DEEZER_API}track/isrc:{isrc}")
        if data and not data.get("error") and data.get("id"):
            return _from_deezer_item(data, "song")
    entity = "track" if kind == "song" else "album"
    q = quote(f'artist:"{artist}" {entity}:"{title}"')
    data = _get_json(f"{DEEZER_API}search/{'' if kind == 'song' else 'album'}?q={q}&limit=5".replace("search/?", "search?"))
    for item in (data or {}).get("data") or []:
        if _same(item.get("title"), title) and _same((item.get("artist") or {}).get("name"), artist):
            return _from_deezer_item(item, kind)
    return None


def _resolve_keyless(url: str) -> dict | None:
    found = _source_meta(url)
    if not found:
        return None
    source_key, meta = found
    title, artist, kind = meta.get("title") or "", meta.get("artist") or "", meta.get("kind") or "song"
    if not title or not artist:
        return None

    links: dict[str, str] = {source_key: meta.get("url") or url}
    preview = meta.get("preview_url")
    artwork = meta.get("artwork_url")
    itunes_id = meta.get("itunes_id")
    deezer_id = meta.get("deezer_id")

    if source_key != "appleMusic":
        hit = _search_itunes(title, artist, kind)
        if hit and hit.get("url"):
            links["appleMusic"] = hit["url"]
            preview = hit.get("preview_url") or preview
            itunes_id = hit.get("itunes_id")
            artwork = artwork if source_key == "spotify" else (hit.get("artwork_url") or artwork)
    if source_key != "deezer":
        hit = _search_deezer(title, artist, kind, meta.get("isrc"))
        if hit and hit.get("url"):
            links["deezer"] = hit["url"]
            deezer_id = hit.get("deezer_id")
            artwork = artwork or hit.get("artwork_url")

    # No keyless catalogue lookup for these: a search page still lands on the right song.
    q = quote(f"{artist} {title}")
    links.setdefault("spotify", f"https://open.spotify.com/search/{q}")
    links.setdefault("youtubeMusic", f"https://music.youtube.com/search?q={q}")

    platforms = [{"key": k, "label": label, "url": links[k]} for k, label in PLATFORMS.items() if _https(links.get(k))]
    return {
        "title": title[:200],
        "artist": artist[:200],
        "kind": kind,
        "artwork_url": artwork,
        "page_url": None,
        "platforms": platforms,
        "itunes_id": itunes_id,
        "deezer_id": deezer_id,
        "preview_url": preview if kind == "song" else None,
    }


def resolve_release(url: str) -> dict | None:
    """Look a release up on every platform. Returns None when nothing was found."""
    now = time.monotonic()
    hit = _cache.get(url)
    if hit and now - hit[0] < _CACHE_TTL:
        return dict(hit[1])

    release = _odesli(url) or _resolve_keyless(url)
    if release is None:
        return None

    if len(_cache) > 500:
        _cache.clear()
    _cache[url] = (now, release)
    return dict(release)


def fallback_release(url: str) -> dict:
    """What we store when the lookup fails: just the link the user gave us."""
    host = (urlparse(url).hostname or "").lower()
    key, label = "link", "Escuchar"
    for k, name, hosts in (
        ("spotify", "Spotify", ("spotify",)),
        ("appleMusic", "Apple Music", ("apple.com",)),
        ("youtubeMusic", "YouTube Music", ("music.youtube",)),
        ("youtube", "YouTube", ("youtube", "youtu.be")),
        ("deezer", "Deezer", ("deezer",)),
        ("tidal", "TIDAL", ("tidal",)),
        ("soundcloud", "SoundCloud", ("soundcloud",)),
        ("amazonMusic", "Amazon Music", ("amazon",)),
    ):
        if any(h in host for h in hosts):
            key, label = k, name
            break
    return {
        "title": None,
        "artist": None,
        "kind": "song",
        "artwork_url": None,
        "page_url": None,
        "platforms": [{"key": key, "label": label, "url": url}],
        "itunes_id": None,
        "deezer_id": None,
        "preview_url": None,
    }


def public_release(data: dict | None) -> dict | None:
    """The part of release_data a visitor sees (no internal ids)."""
    if not data:
        return None
    return {
        "title": data.get("title"),
        "artist": data.get("artist"),
        "kind": data.get("kind") or "song",
        "artwork_url": data.get("artwork_url"),
        "platforms": [
            {"key": p["key"], "label": p["label"], "url": p["url"]} for p in data.get("platforms") or []
        ],
        "has_preview": bool(data.get("preview_url") or data.get("deezer_id")),
    }


def platform_url(data: dict | None, key: str | None) -> str | None:
    for p in (data or {}).get("platforms") or []:
        if p.get("key") == key:
            return p.get("url")
    return None

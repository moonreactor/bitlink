"""Release links: one music link → a card with every platform, a preview and clicks per store."""

import pytest

from app.services import releases

from .conftest import register

LINKS = "/api/v1/me/links"
SPOTIFY = "https://open.spotify.com/track/4uLU6hMCjMI75M1A2tKUQC"

ODESLI = {
    "entityUniqueId": "SPOTIFY_SONG::4uLU6hMCjMI75M1A2tKUQC",
    "pageUrl": "https://song.link/s/4uLU6hMCjMI75M1A2tKUQC",
    "entitiesByUniqueId": {
        "SPOTIFY_SONG::4uLU6hMCjMI75M1A2tKUQC": {
            "type": "song",
            "title": "Never Gonna Give You Up",
            "artistName": "Rick Astley",
            "thumbnailUrl": "https://i.scdn.co/image/abc",
        }
    },
    "linksByPlatform": {
        "spotify": {"url": SPOTIFY, "entityUniqueId": "SPOTIFY_SONG::4uLU6hMCjMI75M1A2tKUQC"},
        "appleMusic": {"url": "https://music.apple.com/us/album/x/1?i=2", "entityUniqueId": "ITUNES_SONG::2"},
        "itunes": {"url": "https://geo.itunes.apple.com/x", "entityUniqueId": "ITUNES_SONG::2"},
        "deezer": {"url": "https://www.deezer.com/track/781592622", "entityUniqueId": "DEEZER_SONG::781592622"},
        "napster": {"url": "javascript:alert(1)"},
    },
}


@pytest.fixture()
def fake_apis(monkeypatch):
    """Answer Odesli/iTunes/Deezer from memory; record which URLs were asked."""
    calls: list[str] = []

    def fake_get_json(url: str):
        calls.append(url)
        if url.startswith(releases.ODESLI_API):
            return ODESLI if "spotify" in url else None
        if url.startswith(releases.ITUNES_LOOKUP):
            return {"results": [{"previewUrl": "https://audio-ssl.itunes.apple.com/preview.m4a"}]}
        if url.startswith(releases.DEEZER_TRACK):
            return {"preview": "https://cdns-preview.dzcdn.net/fresh.mp3"}
        return None

    monkeypatch.setattr(releases, "_get_json", fake_get_json)
    monkeypatch.setattr(releases.get_settings(), "ODESLI_API_KEY", "test-key")
    # The keyless path must not run while Odesli answers; fail loudly if it does.
    monkeypatch.setattr(releases, "_og_tags", lambda url: {})
    releases._cache.clear()
    return calls


def _create(client, headers, **body):
    res = client.post(LINKS, json=body, headers=headers)
    assert res.status_code == 201, res.text
    return res.json()


def test_release_link_shows_every_platform_on_the_public_page(client, fake_apis):
    h = register(client, "djmix")
    link = _create(client, h, title="Mi nuevo tema", url=SPOTIFY, link_type="release")
    assert link["release"]["artist"] == "Rick Astley"

    page = client.get("/api/v1/public/djmix").json()
    release = page["links"][0]["release"]
    assert release["title"] == "Never Gonna Give You Up"
    assert release["artwork_url"] == "https://i.scdn.co/image/abc"
    assert [p["key"] for p in release["platforms"]] == ["spotify", "appleMusic", "deezer"]
    assert release["has_preview"] is True
    # Internal ids stay on the server; non-https links are dropped.
    assert "itunes_id" not in release
    assert all(p["url"].startswith("https://") for p in release["platforms"])


def test_click_on_a_platform_goes_to_that_store_and_is_counted(client, fake_apis, db):
    from app.models.analytics import LinkClick

    h = register(client, "djmix")
    link = _create(client, h, title="Tema", url=SPOTIFY, link_type="release")

    res = client.post(f"/api/v1/public/djmix/links/{link['id']}/click", json={"platform": "deezer"})
    assert res.json()["url"] == "https://www.deezer.com/track/781592622"
    # Unknown platform: falls back to the original link.
    res = client.post(f"/api/v1/public/djmix/links/{link['id']}/click", json={"platform": "evil"})
    assert res.json()["url"] == SPOTIFY

    # (The summary endpoint casts to Date, which SQLite can't run: check the stored rows.)
    platforms = sorted(str(c.platform) for c in db.query(LinkClick).all())
    assert platforms == ["None", "deezer"]


def test_preview_uses_itunes_and_falls_back_to_a_fresh_deezer_url(client, fake_apis, db):
    from app.models.link import Link

    h = register(client, "djmix")
    link = _create(client, h, title="Tema", url=SPOTIFY, link_type="release")
    url = f"/api/v1/public/djmix/links/{link['id']}/preview"
    assert client.get(url).json()["url"] == "https://audio-ssl.itunes.apple.com/preview.m4a"

    row = db.get(Link, __import__("uuid").UUID(link["id"]))
    row.release_data = {**row.release_data, "preview_url": None}
    db.commit()
    assert client.get(url).json()["url"] == "https://cdns-preview.dzcdn.net/fresh.mp3"


def test_lookup_failure_still_saves_the_link_with_its_own_store(client, fake_apis):
    h = register(client, "djmix")
    link = _create(client, h, title="Tema", url="https://music.apple.com/us/album/x/1", link_type="release")
    assert [p["key"] for p in link["release"]["platforms"]] == ["appleMusic"]
    assert link["release"]["has_preview"] is False


def test_release_needs_a_music_store_link(client, fake_apis):
    h = register(client, "djmix")
    res = client.post(LINKS, json={"title": "x", "url": "https://evil.example/x", "link_type": "release"}, headers=h)
    assert res.status_code == 422


def test_editor_lookup_and_one_odesli_call_for_preview_plus_save(client, fake_apis):
    h = register(client, "djmix")
    res = client.get(LINKS + "/release-lookup", params={"url": SPOTIFY}, headers=h)
    assert res.status_code == 200
    assert res.json()["found"] is True
    _create(client, h, title="Tema", url=SPOTIFY, link_type="release")
    assert sum(c.startswith(releases.ODESLI_API) for c in fake_apis) == 1


def test_locked_release_hides_platforms(client, fake_apis):
    h = register(client, "djmix")
    _create(client, h, title="Tema", url=SPOTIFY, link_type="release", lock_code="1234")
    link = client.get("/api/v1/public/djmix").json()["links"][0]
    assert link["release"] is None and link["url"] is None


def test_changing_type_away_from_release_clears_its_data(client, fake_apis):
    h = register(client, "djmix")
    link = _create(client, h, title="Tema", url=SPOTIFY, link_type="release")
    res = client.patch(f"{LINKS}/{link['id']}", json={"link_type": "url"}, headers=h)
    assert res.status_code == 200, res.text
    assert res.json()["release"] is None


def test_without_odesli_key_the_song_is_found_on_itunes_and_deezer(client, monkeypatch):
    calls: list[str] = []

    def fake_get_json(url: str):
        calls.append(url)
        if url.startswith(releases.ITUNES_SEARCH):
            return {
                "results": [
                    {"wrapperType": "track", "trackName": "Otra", "artistName": "Rick Astley", "trackId": 1},
                    {
                        "wrapperType": "track",
                        "trackName": "Never Gonna Give You Up",
                        "artistName": "Rick Astley",
                        "trackId": 2,
                        "trackViewUrl": "https://music.apple.com/us/album/x/1?i=2&uo=4",
                        "previewUrl": "https://audio-ssl.itunes.apple.com/p.m4a",
                        "artworkUrl100": "https://is1-ssl.mzstatic.com/a/100x100bb.jpg",
                    },
                ]
            }
        if url.startswith(releases.DEEZER_API + "search"):
            return {"data": [{"id": 7, "title": "Never Gonna Give You Up (Remastered)", "link": "https://www.deezer.com/track/7", "artist": {"name": "Rick Astley"}}]}
        return None

    monkeypatch.setattr(releases, "_get_json", fake_get_json)
    monkeypatch.setattr(releases.get_settings(), "ODESLI_API_KEY", "")
    monkeypatch.setattr(
        releases,
        "_og_tags",
        lambda url: {
            "og:title": "Never Gonna Give You Up",
            "og:description": "Rick Astley · Whenever You Need Somebody · Song · 1987",
            "og:type": "music.song",
            "og:image": "https://i.scdn.co/image/abc",
            "og:url": SPOTIFY,
        },
    )
    releases._cache.clear()

    h = register(client, "djmix")
    link = _create(client, h, title="Tema", url=SPOTIFY, link_type="release")
    rel = link["release"]
    assert (rel["title"], rel["artist"], rel["artwork_url"]) == ("Never Gonna Give You Up", "Rick Astley", "https://i.scdn.co/image/abc")
    urls = {p["key"]: p["url"] for p in rel["platforms"]}
    assert urls == {
        "spotify": SPOTIFY,
        "appleMusic": "https://music.apple.com/us/album/x/1?i=2",
        "youtubeMusic": "https://music.youtube.com/search?q=Rick%20Astley%20Never%20Gonna%20Give%20You%20Up",
        "deezer": "https://www.deezer.com/track/7",
    }
    assert not any(c.startswith(releases.ODESLI_API) for c in calls)
    preview = client.get(f"/api/v1/public/djmix/links/{link['id']}/preview").json()
    assert preview["url"] == "https://audio-ssl.itunes.apple.com/p.m4a"


def test_matching_ignores_accents_brackets_and_features():
    assert releases._same("Corazón (feat. Nicky Jam) [Remix]", "corazon")
    assert not releases._same("Otra canción", "Corazón")

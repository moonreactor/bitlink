from app.services.analytics import normalize_referrer, normalize_source


def test_source_tag_wins_over_referrer():
    assert normalize_referrer("https://l.instagram.com/x", "WhatsApp") == "whatsapp"
    assert normalize_referrer(None, "whatsapp") == "whatsapp"


def test_invalid_source_is_ignored():
    assert normalize_source("not a tag!") is None
    assert normalize_source("x" * 30) is None
    assert normalize_referrer("https://example.com/a", "bad tag") == "example.com"
    assert normalize_referrer(None, None) == "direct"


def test_profile_view_and_short_link_record_the_source_tag(client, db):
    from app.models.analytics import PageView
    from app.models.short_link import ShortLinkClick

    from .conftest import register

    headers = register(client, "alice")
    assert client.post("/api/v1/public/alice/view", json={"source": "WhatsApp"}).status_code == 204
    assert db.query(PageView).one().referrer == "whatsapp"

    link = client.post(
        "/api/v1/me/short-links", json={"destination_url": "https://example.com/menu", "code": "menu"}, headers=headers
    )
    assert link.status_code == 201, link.text
    assert client.get("/api/v1/r/menu?src=grupo-ventas").status_code == 200
    assert client.get("/api/v1/r/menu").status_code == 200
    referrers = sorted(c.referrer for c in db.query(ShortLinkClick).all())
    assert referrers == ["direct", "grupo-ventas"]

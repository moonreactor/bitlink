"""The appearance editor previews the real public page, even when it is password-locked."""

from .conftest import register

PREVIEW = "/api/v1/me/profile/preview"


def test_preview_matches_the_public_page(client):
    h = register(client, "alice")
    client.post("/api/v1/me/links", json={"title": "Shop", "url": "https://shop.example"}, headers=h)
    client.post(
        "/api/v1/me/links",
        json={"title": "Instagram", "url": "https://instagram.com/alice", "display": "icon"},
        headers=h,
    )

    preview = client.get(PREVIEW, headers=h)
    assert preview.status_code == 200, preview.text
    public = client.get("/api/v1/public/alice").json()
    assert preview.json()["links"] == public["links"]
    assert preview.json()["social_links"] == public["social_links"]


def test_preview_skips_the_password_gate(client):
    h = register(client, "alice")
    client.post("/api/v1/me/links", json={"title": "Shop", "url": "https://shop.example"}, headers=h)
    res = client.patch("/api/v1/me/profile", json={"profile_password": "secret123"}, headers=h)
    assert res.status_code == 200, res.text

    assert client.get("/api/v1/public/alice").json()["is_locked"] is True
    preview = client.get(PREVIEW, headers=h).json()
    assert preview["is_locked"] is False
    assert [l["title"] for l in preview["links"]] == ["Shop"]


def test_preview_requires_auth(client):
    assert client.get(PREVIEW).status_code == 401


def test_theme_keeps_gradient_and_button_variant(client):
    h = register(client, "alice")
    theme = {"preset": "aurora", "background_color": "#4c1d95", "background_gradient_to": "#0d9488", "button_variant": "glass"}
    saved = client.patch("/api/v1/me/profile", json={"theme_json": theme}, headers=h).json()["theme_json"]
    assert saved["background_gradient_to"] == "#0d9488"
    assert saved["button_variant"] == "glass"


def test_theme_drops_unsafe_gradient_and_unknown_variant(client):
    h = register(client, "alice")
    theme = {"background_gradient_to": "red), url(https://evil.example/x.png", "button_variant": "blink"}
    saved = client.patch("/api/v1/me/profile", json={"theme_json": theme}, headers=h).json()["theme_json"]
    assert saved["background_gradient_to"] is None
    assert saved["button_variant"] == "solid"

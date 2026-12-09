"""Developer API access: superadmin flag, API keys, short-link CRUD."""

from app.models.user import User
from tests.conftest import register


def _enable_api(db, email: str) -> None:
    db.query(User).filter(User.email == email).update({"api_access_enabled": True})
    db.commit()


def _make_super(db, email: str) -> None:
    db.query(User).filter(User.email == email).update({"is_superuser": True})
    db.commit()


def test_cannot_create_key_without_flag(client, db):
    headers = register(client, "nokey")
    res = client.post("/api/v1/me/api-keys", json={"name": "test"}, headers=headers)
    assert res.status_code == 403


def test_api_key_and_short_link_flow(client, db):
    headers = register(client, "apidev")
    _enable_api(db, "apidev@mail.bitlink.dev")

    me = client.get("/api/v1/auth/me", headers=headers)
    assert me.status_code == 200
    assert me.json()["api_access_enabled"] is True

    created = client.post("/api/v1/me/api-keys", json={"name": "CI"}, headers=headers)
    assert created.status_code == 201, created.text
    body = created.json()
    assert body["name"] == "CI"
    assert body["prefix"].startswith("blk_")
    assert body["key"].startswith("blk_")
    raw_key = body["key"]
    key_id = body["id"]

    listed = client.get("/api/v1/me/api-keys", headers=headers)
    assert listed.status_code == 200
    assert len(listed.json()) == 1
    assert "key" not in listed.json()[0]

    api_headers = {"Authorization": f"Bearer {raw_key}"}
    created_link = client.post(
        "/api/v1/api/short-links",
        json={"destination_url": "https://example.com/landing"},
        headers=api_headers,
    )
    assert created_link.status_code == 201, created_link.text
    link = created_link.json()
    assert link["short_url"].endswith(f"/{link['code']}")
    assert link["destination_url"] == "https://example.com/landing"
    link_id = link["id"]

    listed_links = client.get("/api/v1/api/short-links", headers=api_headers)
    assert listed_links.status_code == 200
    assert len(listed_links.json()) == 1

    got = client.get(f"/api/v1/api/short-links/{link_id}", headers=api_headers)
    assert got.status_code == 200
    assert got.json()["id"] == link_id

    patched = client.patch(
        f"/api/v1/api/short-links/{link_id}",
        json={"title": "Landing"},
        headers=api_headers,
    )
    assert patched.status_code == 200
    assert patched.json()["title"] == "Landing"

    stats = client.get(f"/api/v1/api/short-links/{link_id}/stats", headers=api_headers)
    assert stats.status_code == 200
    assert stats.json()["total"] == 0

    deleted = client.delete(f"/api/v1/api/short-links/{link_id}", headers=api_headers)
    assert deleted.status_code == 204
    assert client.get(f"/api/v1/api/short-links/{link_id}", headers=api_headers).status_code == 404

    # Revoke key → further API calls fail
    assert client.delete(f"/api/v1/me/api-keys/{key_id}", headers=headers).status_code == 204
    denied = client.post(
        "/api/v1/api/short-links",
        json={"destination_url": "https://example.com/again"},
        headers=api_headers,
    )
    assert denied.status_code == 401


def test_flag_off_disables_existing_key(client, db):
    headers = register(client, "toggle")
    _enable_api(db, "toggle@mail.bitlink.dev")
    created = client.post("/api/v1/me/api-keys", json={}, headers=headers)
    raw_key = created.json()["key"]
    api_headers = {"Authorization": f"Bearer {raw_key}"}

    db.query(User).filter(User.email == "toggle@mail.bitlink.dev").update(
        {"api_access_enabled": False}
    )
    db.commit()

    res = client.post(
        "/api/v1/api/short-links",
        json={"destination_url": "https://example.com/x"},
        headers=api_headers,
    )
    assert res.status_code == 401


def test_cannot_see_other_users_links(client, db):
    a = register(client, "owner")
    b = register(client, "intruder")
    _enable_api(db, "owner@mail.bitlink.dev")
    _enable_api(db, "intruder@mail.bitlink.dev")

    a_key = client.post("/api/v1/me/api-keys", json={}, headers=a).json()["key"]
    b_key = client.post("/api/v1/me/api-keys", json={}, headers=b).json()["key"]

    link = client.post(
        "/api/v1/api/short-links",
        json={"destination_url": "https://example.com/private"},
        headers={"Authorization": f"Bearer {a_key}"},
    ).json()

    res = client.get(
        f"/api/v1/api/short-links/{link['id']}",
        headers={"Authorization": f"Bearer {b_key}"},
    )
    assert res.status_code == 404


def test_superadmin_can_toggle_api_access(client, db):
    boss = register(client, "boss")
    target = register(client, "target")
    _make_super(db, "boss@mail.bitlink.dev")

    users = client.get("/api/v1/admin/users?q=target", headers=boss)
    assert users.status_code == 200
    user_id = users.json()["items"][0]["id"]

    updated = client.patch(
        f"/api/v1/admin/users/{user_id}",
        json={"api_access_enabled": True},
        headers=boss,
    )
    assert updated.status_code == 200
    assert updated.json()["api_access_enabled"] is True

    detail = client.get(f"/api/v1/admin/users/{user_id}", headers=boss)
    assert detail.json()["api_access_enabled"] is True

    # Target can now create a key
    created = client.post("/api/v1/me/api-keys", json={"name": "ok"}, headers=target)
    assert created.status_code == 201

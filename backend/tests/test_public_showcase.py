from datetime import datetime, timezone

from app.models.profile import Profile

from .conftest import register

SHOWCASE = "/api/v1/public/showcase"


def _patch(client, headers, **body):
    res = client.patch("/api/v1/me/profile", json=body, headers=headers)
    assert res.status_code == 200, res.text
    return res.json()


def _accept(db, username: str):
    profile = db.query(Profile).filter(Profile.username == username).one()
    profile.showcase_consent = "accepted"
    profile.showcase_consent_at = datetime.now(timezone.utc)
    db.commit()


def test_showcase_is_empty_without_consent(client, db):
    register(client, "lucia")
    assert client.get(SHOWCASE).json() == []


def test_only_accepted_consent_is_listed(client, db):
    lucia = register(client, "lucia")
    register(client, "ana")
    _accept(db, "lucia")
    # discoverable alone is not enough for the marketing gallery
    _patch(client, lucia, discoverable=True)
    ana = db.query(Profile).filter(Profile.username == "ana").one()
    ana.showcase_consent = "declined"
    db.commit()

    items = client.get(SHOWCASE).json()
    assert [i["username"] for i in items] == ["lucia"]


def test_locked_profiles_are_never_in_showcase(client, db):
    lucia = register(client, "lucia")
    _accept(db, "lucia")
    _patch(client, lucia, profile_password="secret-pass")
    assert client.get(SHOWCASE).json() == []


def test_showcase_is_not_shadowed_by_username_route(client):
    assert client.get(SHOWCASE).status_code == 200


def test_examples_is_a_reserved_username(client):
    res = client.post(
        "/api/v1/auth/register",
        json={
            "email": "ex@mail.bitlink.dev",
            "password": "password123",
            "username": "examples",
            "display_name": "Examples",
        },
    )
    assert res.status_code == 422

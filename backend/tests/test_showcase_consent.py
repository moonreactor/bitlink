import re
from html import unescape
from urllib.parse import parse_qs, urlparse

import pytest

from app.models.profile import Profile
from app.models.showcase import ShowcaseConsent
from app.models.user import User
from app.services import mailer
from tests.conftest import register

ADMIN = "/api/v1/admin"


@pytest.fixture()
def outbox(monkeypatch):
    sent: list[dict] = []

    def fake_transport(payload, idempotency_key=None):
        sent.append(payload)
        return mailer.SendResult("sent", provider_id=f"id-{len(sent)}")

    monkeypatch.setattr(mailer, "transport", fake_transport)
    return sent


def _admin(client, db, name="boss"):
    headers = register(client, name)
    db.query(User).filter(User.email == f"{name}@mail.bitlink.dev").update({"is_superuser": True})
    db.commit()
    return headers


def _profile(db, username) -> Profile:
    db.expire_all()
    return db.query(Profile).filter(Profile.username == username).one()


def _verify(client, db, admin, username):
    uid = _profile(db, username).user_id
    res = client.patch(f"{ADMIN}/users/{uid}", json={"is_verified": True}, headers=admin)
    assert res.status_code == 200, res.text


def _links(email: dict) -> dict[str, dict]:
    """The accept / decline links in the email, by answer, with their query params."""
    out = {}
    for href in re.findall(r'href="([^"]+/email/showcase\?[^"]+)"', email["html"]):
        url = urlparse(unescape(href))
        params = {k: v[0] for k, v in parse_qs(url.query).items()}
        out[params["a"]] = params
    return out


def test_verified_email_asks_with_two_buttons(client, db, outbox):
    register(client, "lucia", language="es")
    admin = _admin(client, db)
    outbox.clear()
    _verify(client, db, admin, "lucia")

    email = next(e for e in outbox if e["tags"][0]["value"] == "verification_approved")
    assert "¿Te mostramos en Bitlink?" in email["html"]
    assert "Sí, acepto" in email["html"] and "No, gracias" in email["html"]
    links = _links(email)
    assert set(links) == {"accepted", "declined"}
    assert links["accepted"]["l"] == "es"
    assert "/email/showcase?" in email["text"]


def test_other_emails_do_not_ask(client, db, outbox):
    register(client, "lucia")
    assert outbox and "/email/showcase" not in outbox[0]["html"]


def test_opening_the_link_records_nothing(client, db, outbox):
    register(client, "lucia")
    admin = _admin(client, db)
    _verify(client, db, admin, "lucia")
    params = _links(outbox[-1])["accepted"]

    page = client.get("/api/v1/email/showcase", params=params)
    assert page.status_code == 200
    assert 'method="post"' in page.text
    assert _profile(db, "lucia").showcase_consent is None
    assert db.query(ShowcaseConsent).count() == 0


@pytest.mark.parametrize("answer", ["accepted", "declined"])
def test_both_answers_are_recorded(client, db, outbox, answer):
    register(client, "lucia")
    admin = _admin(client, db)
    _verify(client, db, admin, "lucia")
    params = _links(outbox[-1])[answer]

    res = client.post(
        "/api/v1/email/showcase", data=params, headers={"user-agent": "TestMail/1.0"}
    )
    assert res.status_code == 200
    profile = _profile(db, "lucia")
    assert profile.showcase_consent == answer
    assert profile.showcase_consent_at is not None
    event = db.query(ShowcaseConsent).one()
    assert (event.answer, event.source, event.user_agent) == (answer, "email", "TestMail/1.0")


def test_owner_can_change_their_mind(client, db, outbox):
    register(client, "lucia")
    admin = _admin(client, db)
    _verify(client, db, admin, "lucia")
    links = _links(outbox[-1])

    client.post("/api/v1/email/showcase", data=links["accepted"])
    client.post("/api/v1/email/showcase", data=links["declined"])
    assert _profile(db, "lucia").showcase_consent == "declined"
    assert db.query(ShowcaseConsent).count() == 2

    data = client.get(f"{ADMIN}/showcase", headers=admin).json()
    item = data["items"][0]
    assert item["answer"] == "declined"
    assert [h["answer"] for h in item["history"]] == ["declined", "accepted"]


def test_bad_token_or_answer_is_refused(client, db, outbox):
    register(client, "lucia")
    admin = _admin(client, db)
    _verify(client, db, admin, "lucia")
    params = _links(outbox[-1])["accepted"]

    forged = {**params, "t": "0" * 32}
    assert "not valid" in client.post("/api/v1/email/showcase", data=forged).text
    assert "not valid" in client.get("/api/v1/email/showcase", params=forged).text
    weird = {**params, "a": "maybe"}
    assert "not valid" in client.post("/api/v1/email/showcase", data=weird).text
    # A token is only good for its own user.
    other = {**params, "u": str(_profile(db, "boss").user_id)}
    assert "not valid" in client.post("/api/v1/email/showcase", data=other).text
    assert db.query(ShowcaseConsent).count() == 0


def test_admin_list_filters_and_counts(client, db, outbox):
    admin = _admin(client, db)
    for name in ("ana", "bea", "cris"):
        register(client, name)
        _verify(client, db, admin, name)
    register(client, "dani")  # not verified, never answered: not listed

    links = {e["to"][0].split("@")[0]: _links(e) for e in outbox if _links(e)}
    client.post("/api/v1/email/showcase", data=links["ana"]["accepted"])
    client.post("/api/v1/email/showcase", data=links["bea"]["declined"])

    data = client.get(f"{ADMIN}/showcase", headers=admin).json()
    assert (data["accepted"], data["declined"], data["unanswered"], data["total"]) == (1, 1, 1, 3)
    assert data["items"][0]["username"] in {"ana", "bea"}

    accepted = client.get(f"{ADMIN}/showcase", params={"answer": "accepted"}, headers=admin).json()
    assert [i["username"] for i in accepted["items"]] == ["ana"]
    assert accepted["items"][0]["email"] == "ana@mail.bitlink.dev"
    unanswered = client.get(f"{ADMIN}/showcase", params={"answer": "unanswered"}, headers=admin).json()
    assert [i["username"] for i in unanswered["items"]] == ["cris"]
    search = client.get(f"{ADMIN}/showcase", params={"q": "@be"}, headers=admin).json()
    assert [i["username"] for i in search["items"]] == ["bea"]


def test_admin_list_requires_superuser(client):
    headers = register(client, "lucia")
    assert client.get(f"{ADMIN}/showcase", headers=headers).status_code == 403


def test_admin_can_invite_someone_who_has_not_answered(client, db, outbox):
    register(client, "lucia", language="es")
    admin = _admin(client, db)
    _verify(client, db, admin, "lucia")
    pid = _profile(db, "lucia").id
    outbox.clear()

    res = client.post(f"{ADMIN}/showcase/{pid}/invite", headers=admin)
    assert res.status_code == 200, res.text
    item = res.json()
    assert (item["asked_count"], item["last_asked_kind"], item["last_asked_status"]) == (
        2,
        "showcase_invite",
        "sent",
    )
    email = outbox[0]
    assert email["subject"] == "Lucia, ¿te mostramos en Bitlink?"
    assert email["to"] == ["lucia@mail.bitlink.dev"]
    links = _links(email)
    assert set(links) == {"accepted", "declined"}

    # The answer from this email is recorded like any other.
    client.post("/api/v1/email/showcase", data=links["accepted"])
    assert _profile(db, "lucia").showcase_consent == "accepted"


def test_list_shows_who_was_already_asked(client, db, outbox):
    admin = _admin(client, db)
    register(client, "ana")
    _verify(client, db, admin, "ana")
    item = client.get(f"{ADMIN}/showcase", headers=admin).json()["items"][0]
    assert (item["asked_count"], item["last_asked_kind"]) == (1, "verification_approved")


def test_invite_is_refused_when_it_makes_no_sense(client, db, outbox):
    admin = _admin(client, db)
    register(client, "ana")
    register(client, "bea")
    _verify(client, db, admin, "bea")
    ana, bea = _profile(db, "ana").id, _profile(db, "bea").id

    not_verified = client.post(f"{ADMIN}/showcase/{ana}/invite", headers=admin)
    assert not_verified.status_code == 400

    assert client.post(f"{ADMIN}/showcase/{bea}/invite", headers=admin).status_code == 200
    again = client.post(f"{ADMIN}/showcase/{bea}/invite", headers=admin)
    assert again.status_code == 400 and "24 hours" in again.json()["detail"]

    client.post("/api/v1/email/showcase", data=_links(outbox[-1])["declined"])
    answered = client.post(f"{ADMIN}/showcase/{bea}/invite", headers=admin)
    assert answered.status_code == 400 and "already answered" in answered.json()["detail"]

    user = register(client, "carl")
    assert client.post(f"{ADMIN}/showcase/{bea}/invite", headers=user).status_code == 403

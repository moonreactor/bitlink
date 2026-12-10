"""Visitor countries: CDN header when present, otherwise the offline IP database."""

import pytest

from app.models.analytics import PageView
from app.models.short_link import ShortLinkClick
from app.services import geo

from .conftest import register

ARGENTINA_IP = "181.0.0.1"
SPAIN_IP = "88.0.0.1"


class FakeReader:
    def get(self, ip):
        return {ARGENTINA_IP: {"country": {"iso_code": "AR"}}, SPAIN_IP: {"country": {"iso_code": "ES"}}}.get(ip)


@pytest.fixture(autouse=True)
def fake_geo_db(monkeypatch):
    monkeypatch.setattr(geo, "_reader", lambda: FakeReader())


def _view(client, headers):
    res = client.post("/api/v1/public/alice/view", json={}, headers=headers)
    assert res.status_code == 204, res.text


def test_country_from_the_ip_behind_the_proxy(client, db):
    register(client, "alice")
    # The visitor's own entry is left of the one Railway's edge appended: only the last counts.
    _view(client, {"x-forwarded-for": f"1.2.3.4, {ARGENTINA_IP}"})
    assert db.query(PageView.country).scalar() == "AR"


def test_cdn_header_wins_and_unknown_codes_are_ignored(client, db):
    register(client, "alice")
    _view(client, {"cf-ipcountry": "mx", "x-forwarded-for": ARGENTINA_IP})
    _view(client, {"cf-ipcountry": "XX", "x-forwarded-for": SPAIN_IP})
    assert sorted(c for (c,) in db.query(PageView.country).all()) == ["ES", "MX"]


def test_private_or_unknown_ips_have_no_country(client, db):
    register(client, "alice")
    _view(client, {"x-forwarded-for": "10.0.0.7"})
    _view(client, {"x-forwarded-for": "8.8.8.8"})
    assert [c for (c,) in db.query(PageView.country).all()] == [None, None]


def test_short_link_click_uses_the_ip_forwarded_by_the_web_server(client, db):
    h = register(client, "alice")
    link = client.post("/api/v1/me/short-links", json={"destination_url": "https://example.com"}, headers=h)
    assert link.status_code == 201, link.text
    code = link.json()["code"]

    res = client.get(f"/api/v1/r/{code}", headers={"x-visitor-ip": SPAIN_IP, "x-forwarded-for": "10.1.1.1"})
    assert res.status_code == 200, res.text
    assert db.query(ShortLinkClick.country).scalar() == "ES"


def test_missing_database_means_unknown_not_an_error(monkeypatch):
    monkeypatch.setattr(geo, "_reader", lambda: None)
    assert geo.country_for_ip(ARGENTINA_IP) is None

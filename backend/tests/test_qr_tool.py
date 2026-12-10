def test_public_qr_png_and_svg(client):
    png = client.post("/api/v1/public/qr", json={"url": "https://example.com"})
    assert png.status_code == 200
    assert png.content.startswith(b"\x89PNG")

    svg = client.post("/api/v1/public/qr", json={"url": "https://example.com", "fmt": "svg", "fg": "#4c1d95"})
    assert svg.status_code == 200
    assert b"#4c1d95" in svg.content
    assert b"<rect" in svg.content


def test_public_qr_rejects_non_web_urls(client):
    res = client.post("/api/v1/public/qr", json={"url": "javascript:alert(1)"})
    assert res.status_code == 400

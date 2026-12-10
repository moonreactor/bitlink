FROM python:3.12-slim

WORKDIR /app

RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Offline IP -> country database: DB-IP Country Lite (CC BY 4.0, https://db-ip.com), refreshed
# on every build. This month's file may not be out yet on the 1st, so fall back to last month's.
# Never fails the build: without it, countries are just "unknown".
RUN mkdir -p /app/geo && cd /app/geo && \
    for m in "$(date -u +%Y-%m)" "$(date -u -d '-1 month' +%Y-%m)"; do \
      curl -fsSL "https://download.db-ip.com/free/dbip-country-lite-${m}.mmdb.gz" | gunzip > country.mmdb \
        && [ -s country.mmdb ] && echo "GeoIP: dbip-country-lite-${m}" && break; \
      rm -f country.mmdb; \
    done; \
    [ -s country.mmdb ] || echo "WARNING: GeoIP database not downloaded"

COPY . .

RUN mkdir -p /app/media

ENV PORT=8000
EXPOSE 8000

CMD ["sh", "-c", "alembic upgrade head && uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000}"]

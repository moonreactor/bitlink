from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    DATABASE_URL: str = "postgresql+psycopg://bitlink:bitlink@db:5432/bitlink"
    SECRET_KEY: str = "dev-secret-key"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    REFRESH_TOKEN_EXPIRE_DAYS: int = 30
    CORS_ORIGINS: str = "http://localhost:3000"
    PUBLIC_WEB_URL: str = "http://localhost:3000"
    # Public base for short links / QR (production: https://bitlink.click).
    # Falls back to PUBLIC_WEB_URL when empty (local docker).
    PUBLIC_SHORT_BASE_URL: str = ""
    PUBLIC_API_URL: str = "http://localhost:8000"
    # Offline IP -> country database (DB-IP Country Lite, .mmdb). Downloaded in the Docker build.
    GEOIP_DB_PATH: str = "/app/geo/country.mmdb"
    MEDIA_ROOT: str = "/app/media"
    # When true, forgot-password responses include reset_url (local/dev only).
    EXPOSE_RESET_URL: bool = True
    ALGORITHM: str = "HS256"
    # Anonymous short link abuse limits.
    ANON_LINKS_PER_IP_HOUR: int = 10
    ANON_LINKS_GLOBAL_HOUR: int = 300
    # Anonymous links nobody claims (by creating an account) are deleted after this many days.
    ANON_LINK_TTL_DAYS: int = 60
    # Number of trusted reverse proxies in front of the API (Railway = 1). The client IP
    # is taken from X-Forwarded-For counting from the right, so spoofed entries are ignored.
    TRUSTED_PROXY_HOPS: int = 1
    # Google Safe Browsing Lookup API key. Empty = check disabled.
    SAFE_BROWSING_API_KEY: str = ""
    SAFE_BROWSING_TIMEOUT: float = 3.0
    # Odesli (song.link) key for music release lookups. Empty = public tier (10 req/min).
    ODESLI_API_KEY: str = ""
    # Resend (https://resend.com). Empty key = emails are only logged, never sent.
    RESEND_API_KEY: str = ""
    # Sender; its domain must be verified in Resend.
    EMAIL_FROM: str = "Bitlink <hola@bitlink.click>"
    EMAIL_REPLY_TO: str = ""
    # Signing secret (whsec_…) of the Resend webhook → /api/v1/email/webhook/resend. Empty = webhook off.
    RESEND_WEBHOOK_SECRET: str = ""
    # Requests per second to Resend from this API (the account limit is 10/s, shared by all domains).
    RESEND_MAX_PER_SECOND: float = 4
    # Periodic tips/reminders (complete profile, add links, verified badge, weekly summary).
    # Off by default so a deploy never mails every existing user by surprise.
    LIFECYCLE_EMAILS_ENABLED: bool = False
    # Safety cap: at most this many lifecycle emails per run (runs every few hours).
    LIFECYCLE_MAX_PER_RUN: int = 200

    def model_post_init(self, __context: object) -> None:
        # Railway/Postgres often provides postgresql://; SQLAlchemy+psycopg needs +psycopg
        url = self.DATABASE_URL
        if url.startswith("postgres://"):
            url = "postgresql://" + url[len("postgres://") :]
        if url.startswith("postgresql://") and not url.startswith("postgresql+"):
            url = "postgresql+psycopg://" + url[len("postgresql://") :]
        object.__setattr__(self, "DATABASE_URL", url)

    @property
    def cors_origins_list(self) -> list[str]:
        return [o.strip() for o in self.CORS_ORIGINS.split(",") if o.strip()]

    @property
    def short_base_url(self) -> str:
        base = (self.PUBLIC_SHORT_BASE_URL or self.PUBLIC_WEB_URL or "").strip().rstrip("/")
        return base or "https://bitlink.click"

    @property
    def public_api_base(self) -> str:
        return (self.PUBLIC_API_URL or "").strip().rstrip("/")

    def is_local_api_base(self, base: str | None = None) -> bool:
        value = (base if base is not None else self.public_api_base).lower()
        return (not value) or ("localhost" in value) or ("127.0.0.1" in value)


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()

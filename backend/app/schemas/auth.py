import re
from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, EmailStr, Field, field_validator

USERNAME_RE = re.compile(r"^[a-z0-9_]{3,30}$")


class RegisterRequest(BaseModel):
    email: EmailStr
    password: str
    username: str
    display_name: str = Field(min_length=1, max_length=100)
    referred_by_username: str | None = Field(default=None, max_length=30)
    # UI language the visitor was browsing in; becomes the default language of their public page.
    language: str | None = Field(default=None, max_length=8)

    @field_validator("email")
    @classmethod
    def validate_real_email(cls, v: str) -> str:
        from app.services.email_domains import is_undeliverable

        if is_undeliverable(v):
            raise ValueError("Please use a real email address — test addresses like @example.com can't receive email.")
        return v

    @field_validator("language")
    @classmethod
    def validate_language(cls, v: str | None) -> str | None:
        """Unknown or regional values (e.g. "es-AR") degrade gracefully instead of failing signup."""
        if v is None:
            return None
        v = v.strip().lower()[:2]
        return v if v in {"en", "es", "pt", "id", "fr", "tr"} else None

    @field_validator("password")
    @classmethod
    def validate_password(cls, v: str) -> str:
        if len(v) < 8:
            raise ValueError("Password must be at least 8 characters.")
        if len(v) > 128:
            raise ValueError("Password must be at most 128 characters.")
        return v

    @field_validator("username")
    @classmethod
    def validate_username(cls, v: str) -> str:
        v = v.lower().strip()
        if not USERNAME_RE.match(v):
            raise ValueError(
                "Username must be 3–30 characters and use only lowercase letters, numbers, and underscores."
            )
        reserved = {
            "about",
            "admin",
            "api",
            "blog",
            "dashboard",
            "login",
            "register",
            "settings",
            "me",
            "public",
            "superuser",
            "forgot-password",
            "reset-password",
            "appearance",
            "links",
            "short-links",
            "short",
            "r",
            "u",
            "en",
            "es",
            "pt",
            "id",
            "fr",
            "tr",
            "pemendek-link",
            "raccourcisseur-de-liens",
            "link-kisaltici",
            "directory",
            "report",
            "solutions",
            "short-link-checker",
            "whatsapp-link-generator",
            "qr-code-generator",
            "utm-builder",
            "features",
            "resources",
            "examples",
            "ejemplos",
            "exemplos",
            "showcase",
            "casos-de-exito",
            "casos-de-sucesso",
            "success-stories",
        }
        if v in reserved:
            raise ValueError("This username is reserved. Please choose another.")
        return v

    @field_validator("display_name")
    @classmethod
    def validate_display_name(cls, v: str) -> str:
        v = v.strip()
        if not v:
            raise ValueError("Display name cannot be empty.")
        return v

    @field_validator("referred_by_username")
    @classmethod
    def validate_referral(cls, v: str | None) -> str | None:
        if v is None:
            return None
        v = v.lower().strip()
        if not v:
            return None
        if not USERNAME_RE.match(v):
            return None
        return v


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class RefreshRequest(BaseModel):
    refresh_token: str


class ForgotPasswordRequest(BaseModel):
    email: EmailStr


class ForgotPasswordResponse(BaseModel):
    ok: bool = True
    message: str = "If an account exists for that email, a reset link was created."
    reset_url: str | None = None


class ResetPasswordRequest(BaseModel):
    token: str = Field(min_length=20, max_length=200)
    password: str

    @field_validator("password")
    @classmethod
    def validate_password(cls, v: str) -> str:
        if len(v) < 8:
            raise ValueError("Password must be at least 8 characters.")
        if len(v) > 128:
            raise ValueError("Password must be at most 128 characters.")
        return v


class ChangePasswordRequest(BaseModel):
    current_password: str
    new_password: str

    @field_validator("new_password")
    @classmethod
    def validate_new_password(cls, v: str) -> str:
        if len(v) < 8:
            raise ValueError("Password must be at least 8 characters.")
        if len(v) > 128:
            raise ValueError("Password must be at most 128 characters.")
        return v


class UserOut(BaseModel):
    id: UUID
    email: EmailStr
    is_active: bool
    is_superuser: bool
    api_access_enabled: bool = False
    created_at: datetime

    model_config = {"from_attributes": True}

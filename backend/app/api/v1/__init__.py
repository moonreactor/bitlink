from fastapi import APIRouter

from app.api.v1 import (
    admin,
    analytics,
    api_keys,
    auth,
    developer,
    domain,
    emails,
    links,
    media,
    products,
    profile,
    public,
    qr_tool,
    reports,
    sections,
    short_links,
    showcase,
    verification,
)

api_router = APIRouter(prefix="/api/v1")
api_router.include_router(auth.router)
api_router.include_router(profile.router)
api_router.include_router(verification.router)
api_router.include_router(domain.router)
api_router.include_router(links.router)
api_router.include_router(sections.router)
api_router.include_router(analytics.router)
api_router.include_router(media.router)
api_router.include_router(short_links.router)
api_router.include_router(api_keys.router)
api_router.include_router(developer.router)
api_router.include_router(products.router)
api_router.include_router(admin.router)
api_router.include_router(emails.router)
api_router.include_router(emails.admin)
api_router.include_router(showcase.router)
api_router.include_router(showcase.admin)
api_router.include_router(reports.router)
api_router.include_router(qr_tool.router)
api_router.include_router(public.router)

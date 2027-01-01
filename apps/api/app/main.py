from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core import metadata
from app.core.config import settings
from app.handlers.register_exception_handlers import register_exception_handlers
from app.routers import (
    account,
    account_summary,
    analytics,
    analyze,
    credit_history,
    credits,
    currencies,
    health,
    internal,
    job_board_suggestions,
    languages,
    notifications,
    onboarding,
    page_reports,
    payments,
    plans,
    preferences,
    search_guide,
    stats,
    subscription,
    subscription_status,
    testimonials,
    webhooks,
)
from app.routers import help as help_router
from app.routers.catalog import industries, industry_jobs
from app.routers.cv import delete_cv, read_cv, upload_cv
from app.routers.evaluations import evaluation_history, lookup_evaluation
from app.routers.extension_auth import login, logout, token
from app.routers.extensions import list_extensions, register, revoke_extension
from app.routers.feedback import eligibility, submit
from app.routers.job_boards import mine
from app.routers.job_boards import public as job_boards_public

app = FastAPI(
    title=metadata.APP_TITLE,
    summary=metadata.APP_SUMMARY,
    description=metadata.APP_DESCRIPTION,
    version=metadata.APP_VERSION,
    contact=metadata.CONTACT,
    license_info=metadata.LICENSE_INFO,
    servers=metadata.SERVERS,
    openapi_tags=metadata.TAGS_METADATA,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in settings.cors_origins.split(",") if origin.strip()],
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
    allow_headers=["Authorization", "Content-Type", "X-ETS-Install-Id"],
)

register_exception_handlers(app)

app.include_router(health.router)
app.include_router(help_router.router)
app.include_router(upload_cv.router)
app.include_router(read_cv.router)
app.include_router(analyze.router)
app.include_router(delete_cv.router)
app.include_router(onboarding.router)
app.include_router(internal.router)
app.include_router(eligibility.router)
app.include_router(submit.router)
app.include_router(testimonials.router)
app.include_router(account.router)
app.include_router(industries.router)
app.include_router(industry_jobs.router)
app.include_router(stats.router)
app.include_router(register.router)
app.include_router(list_extensions.router)
app.include_router(revoke_extension.router)
app.include_router(plans.router)
app.include_router(subscription.router)
app.include_router(job_boards_public.router)
app.include_router(mine.router)
app.include_router(job_board_suggestions.router)
app.include_router(languages.router)
app.include_router(preferences.router)
app.include_router(search_guide.router)
app.include_router(currencies.router)
app.include_router(credits.router)
app.include_router(webhooks.router)
app.include_router(credit_history.router)
app.include_router(payments.router)
app.include_router(subscription_status.router)
app.include_router(notifications.router)
app.include_router(login.router)
app.include_router(token.router)
app.include_router(logout.router)
app.include_router(lookup_evaluation.router)
app.include_router(evaluation_history.router)
app.include_router(account_summary.router)
app.include_router(page_reports.router)
app.include_router(analytics.router)

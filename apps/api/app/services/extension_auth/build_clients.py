from appwrite.client import Client

from app.core.config import settings


def build_admin_client() -> Client:
    """Acts as the server (API key) for privileged account operations."""
    return (
        Client()
        .set_endpoint(settings.appwrite_endpoint)
        .set_project(settings.appwrite_project_id)
        .set_key(settings.appwrite_api_key)
    )


def build_session_client(session_secret: str) -> Client:
    """Acts as the logged-in user."""
    return (
        Client()
        .set_endpoint(settings.appwrite_endpoint)
        .set_project(settings.appwrite_project_id)
        .set_session(session_secret)
    )
from functools import lru_cache

from appwrite.client import Client
from appwrite.services.storage import Storage

from app.core.config import settings
from app.exceptions.configuration_error import ConfigurationError


@lru_cache(maxsize=1)
def get_storage() -> Storage:
    if not (
        settings.appwrite_endpoint and settings.appwrite_project_id and settings.appwrite_api_key
    ):
        raise ConfigurationError("Appwrite is not configured")
    client = (
        Client()
        .set_endpoint(settings.appwrite_endpoint)
        .set_project(settings.appwrite_project_id)
        .set_key(settings.appwrite_api_key)
    )
    return Storage(client)

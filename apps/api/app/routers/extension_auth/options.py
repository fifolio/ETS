from app.schemas.error_response import ErrorResponse

EXTENSION_AUTH_ROUTER_OPTIONS = {
    "prefix": "/extension-auth",
    "tags": ["extension-auth"],
    "responses": {
        502: {"model": ErrorResponse, "description": "The login service failed."},
    },
}
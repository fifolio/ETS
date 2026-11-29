from fastapi import APIRouter, Response

from app.routers.extensions.options import EXTENSIONS_ROUTER_OPTIONS
from app.schemas.extension_receipt import ExtensionReceipt
from app.schemas.extension_registration import ExtensionRegistration
from app.services.extensions.register_extension import register_extension
from app.services.notifications.notify_user import notify_user
from app.types.verified_user import VerifiedUser

router = APIRouter(**EXTENSIONS_ROUTER_OPTIONS)


@router.post(
    "",
    response_model=ExtensionReceipt,
    status_code=201,
    summary="Register a browser extension install",
    description=(
        "Called by the extension after the user signs in. Registering links this install to the "
        "account and completes the setup. Calling it again for the same install refreshes it "
        "(status 200). Self-reported: it is not proof that the real extension sent it."
    ),
)
def register(
    registration: ExtensionRegistration, user: VerifiedUser, response: Response
) -> ExtensionReceipt:
    created = register_extension(user.id, registration)
    response.status_code = 201 if created else 200
    if created:
        notify_user(
            user.id,
            "extension_installed",
            {"browser": registration.browser},
            f"extension:{registration.install_id}",
        )
    return ExtensionReceipt(created=created)

from appwrite.services.account import Account

from app.services.extension_auth.build_clients import build_session_client


def delete_extension_session(session_secret: str) -> None:
    Account(build_session_client(session_secret)).delete_session(session_id="current")
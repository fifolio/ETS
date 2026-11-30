class AccountEventRefusedError(Exception):
    """The account change the user reports can't be confirmed. Carries a message and a status."""

    def __init__(self, message: str, status_code: int = 409):
        super().__init__(message)
        self.message = message
        self.status_code = status_code

from dataclasses import dataclass


@dataclass(frozen=True)
class TicketRecord:
    row_id: str
    user_id: str
    reference: str
    status: str
    notified_status: str
    reply: str | None

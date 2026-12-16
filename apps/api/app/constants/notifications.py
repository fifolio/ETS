from app.types.notification_kind import NotificationKind

NOTIFICATION_PAGE_SIZE = 10
NOTIFICATION_RETENTION_DAYS = 90
MAX_NOTIFICATION_VALUE_LENGTH = 80
MAX_NOTIFICATION_MESSAGE_LENGTH = 300
LOW_CREDITS_THRESHOLD = 3

NOTIFICATION_KINDS: dict[str, NotificationKind] = {
    # credits
    "credits_welcome": NotificationKind(
        "success", "Welcome! You received {welcome} welcome credits and {monthly} monthly credits."
    ),
    "credits_delayed": NotificationKind("info", "Your monthly credits start on {date}."),
    "credits_renewed": NotificationKind("success", "Your monthly credits were reset to {credits}."),
    "credits_low": NotificationKind("warning", "You have {remaining} credits left."),
    "credits_out": NotificationKind(
        "warning", "You are out of credits. Buy a top-up or upgrade your plan."
    ),
    "evaluation_completed": NotificationKind("info", "Evaluated {job}: {verdict}. 1 credit used."),
    # billing
    "payment_confirmed": NotificationKind(
        "success", "Payment of {amount} confirmed: {credits} credits added."
    ),
    "plan_activated": NotificationKind(
        "success", "Your plan is now {plan}: {credits} monthly credits."
    ),
    "job_boards_enabled": NotificationKind(
        "success", "New job boards are enabled by your {plan} plan: {boards}."
    ),
    "plan_renewed": NotificationKind(
        "success", "{plan} renewed: your monthly credits were reset to {credits}."
    ),
    "payment_failed": NotificationKind(
        "warning", "A payment failed. Your plan and credits were not changed."
    ),
    "payment_not_applied": NotificationKind(
        "warning",
        "A payment could not be applied ({reason}). If you were charged, contact support.",
    ),
    "refund_processed": NotificationKind("info", "A refund of {amount} was processed. {effect}"),
    "subscription_cancelled": NotificationKind("info", "Your {plan} plan is cancelled."),
    "subscription_renewing": NotificationKind("info", "Your {plan} plan renews on {date}."),
    "subscription_ending": NotificationKind("warning", "Your {plan} plan ends on {date}."),
    "subscription_ended": NotificationKind(
        "warning", "Your {plan} plan has ended. You are back on Students."
    ),
    # account
    "cv_uploaded": NotificationKind("success", "Your CV was uploaded."),
    "cv_deleted": NotificationKind("info", "Your CV was deleted."),
    "email_verified": NotificationKind("success", "Your email address is verified."),
    "password_changed": NotificationKind("success", "Your password was changed."),
    "job_board_suggestion_received": NotificationKind(
        "success", "Your job board suggestion for {board} was received."
    ),
    "extension_installed": NotificationKind(
        "success", "The extension was connected to your account ({browser})."
    ),
    "feedback_received": NotificationKind("success", "Thanks! Your feedback was received."),
    # support
    "ticket_opened": NotificationKind("info", "Your help request {reference} was received."),
    "ticket_answered": NotificationKind(
        "success", "Support answered your help request {reference}. Check the help center."
    ),
    "ticket_closed": NotificationKind("info", "Your help request {reference} was closed."),
}

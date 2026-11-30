from app.types.help_option import HelpCategoryDef, HelpTypeDef

HELP_TYPES = (
    HelpTypeDef(
        "problem",
        "Something is wrong",
        (
            HelpCategoryDef("login", "Login, password, or email verification"),
            HelpCategoryDef("signup", "Sign-up or account creation problems"),
            HelpCategoryDef("cv", "CV upload or validation"),
            HelpCategoryDef("evaluate", "A job evaluation or a wrong result"),
            HelpCategoryDef("extension", "The browser extension"),
            HelpCategoryDef("billing", "A payment, subscription, or refund"),
            HelpCategoryDef("credits", "Credits or plan limits"),
            HelpCategoryDef("bug", "Something else is broken"),
        ),
    ),
    HelpTypeDef(
        "request",
        "A question or a request",
        (
            HelpCategoryDef("question", "A general question"),
            HelpCategoryDef("feature", "A feature or job board request"),
            HelpCategoryDef("data", "My data: a copy or deletion"),
            HelpCategoryDef("feedback", "Feedback or a compliment"),
            HelpCategoryDef("other", "Something else"),
        ),
    ),
)
HELP_CATEGORIES = {item.value: {c.value for c in item.categories} for item in HELP_TYPES}
URGENCIES = (("normal", "Not urgent"), ("high", "It blocks me from using ETS"))

SUBJECT_MIN = 3
SUBJECT_MAX = 120
MESSAGE_MIN = 20
MESSAGE_MAX = 5000
USER_AGENT_MAX = 200

SCREENSHOT_MAX_BYTES = 3 * 1024 * 1024
SCREENSHOT_TYPES = ("image/png", "image/jpeg", "image/webp")

MAX_TICKETS_PER_DAY = 3  # per logged-in user
MAX_OPEN_TICKETS = 5  # per logged-in user
MAX_PUBLIC_PER_EMAIL_PER_DAY = 3
MAX_PUBLIC_PER_DAY = 30  # all visitors together
MAX_TICKETS_LISTED = 20

ANONYMOUS_USER = "anonymous"
REFERENCE_PREFIX = "HT-"
REFERENCE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"  # no 0/O or 1/I
REFERENCE_LENGTH = 6

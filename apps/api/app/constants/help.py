from app.types.help_option import HelpCategoryDef, HelpTypeDef

HELP_TYPES = (
    HelpTypeDef(
        "problem",
        "Something is wrong",
        "app.help.type.problem",
        (
            HelpCategoryDef(
                "login",
                "Login, password, or email verification",
                "app.help.category.login",
            ),
            HelpCategoryDef(
                "signup",
                "Sign-up or account creation problems",
                "app.help.category.signup",
            ),
            HelpCategoryDef("cv", "CV upload or validation", "app.help.category.cv"),
            HelpCategoryDef(
                "evaluate",
                "A job evaluation or a wrong result",
                "app.help.category.evaluate",
            ),
            HelpCategoryDef("extension", "The browser extension", "app.help.category.extension"),
            HelpCategoryDef(
                "billing",
                "A payment, subscription, or refund",
                "app.help.category.billing",
            ),
            HelpCategoryDef("credits", "Credits or plan limits", "app.help.category.credits"),
            HelpCategoryDef("bug", "Something else is broken", "app.help.category.bug"),
        ),
    ),
    HelpTypeDef(
        "request",
        "A question or a request",
        "app.help.type.request",
        (
            HelpCategoryDef("question", "A general question", "app.help.category.question"),
            HelpCategoryDef(
                "feature",
                "A feature or job board request",
                "app.help.category.feature",
            ),
            HelpCategoryDef("data", "My data: a copy or deletion", "app.help.category.data"),
            HelpCategoryDef("feedback", "Feedback or a compliment", "app.help.category.feedback"),
            HelpCategoryDef("other", "Something else", "app.help.category.other"),
        ),
    ),
)
HELP_CATEGORIES = {item.value: {c.value for c in item.categories} for item in HELP_TYPES}
URGENCIES = (
    ("normal", "Not urgent", "app.help.urgency.normal"),
    ("high", "It blocks me from using ETS", "app.help.urgency.high"),
)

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

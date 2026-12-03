from app.constants.help import (
    HELP_TYPES,
    MESSAGE_MAX,
    MESSAGE_MIN,
    SCREENSHOT_MAX_BYTES,
    SCREENSHOT_TYPES,
    SUBJECT_MAX,
    SUBJECT_MIN,
    URGENCIES,
)
from app.schemas.help_options_out import HelpLimitsOut, HelpOptionOut, HelpOptionsOut, HelpTypeOut


def get_help_options() -> HelpOptionsOut:
    return HelpOptionsOut(
        types=[
            HelpTypeOut(
                value=item.value,
                label=item.label,
                label_key=item.label_key,
                categories=[
                    HelpOptionOut(value=c.value, label=c.label, label_key=c.label_key)
                    for c in item.categories
                ],
            )
            for item in HELP_TYPES
        ],
        urgencies=[
            HelpOptionOut(value=value, label=label, label_key=label_key)
            for value, label, label_key in URGENCIES
        ],
        limits=HelpLimitsOut(
            subject_min=SUBJECT_MIN,
            subject_max=SUBJECT_MAX,
            message_min=MESSAGE_MIN,
            message_max=MESSAGE_MAX,
            screenshot_max_bytes=SCREENSHOT_MAX_BYTES,
            screenshot_types=list(SCREENSHOT_TYPES),
        ),
    )

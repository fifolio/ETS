# Notifications

Stored in the `notifications` table, one row per event, 90 days (deleted by the scheduled
maintenance), and with the account. `notify_user(user_id, kind, details, dedupe_key)` is the
only way to create one: it never raises, and a dedupe key never notifies twice. Messages are
plain text from the templates in `apps/api/app/constants/notifications.py`, with an importance
(`info`, `success`, `warning`). Add a kind there, then call `notify_user`.

API: `GET /notifications?cursor=` (10 per page, newest first), `GET /notifications/unread-count`,
`POST /notifications/read-all`.

Credit warnings (3 left, none left) are sent once a month each. `send_notification` is the
separate hook for external channels such as email.
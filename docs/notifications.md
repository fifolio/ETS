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

## The bell (web)

`NotificationBell` sits in the navbar for every logged-in user. It polls `GET /notifications/unread-count`
every 60 seconds while the tab is visible. Opening it loads the newest 10 (`GET /notifications`),
marks everything read (`POST /notifications/read-all`), and keeps the "New" labels until it is opened
again. Scrolling to the end loads older ones with the cursor. Notifications are plain text.

Icons: every kind maps to an icon group in `src/lib/notifications/notification-icon-keys.ts`
(payment, credits, plan, evaluation, account, support, info). Today each is a one-character placeholder in
`src/components/notifications/notification-icon.tsx`: replace the span there with an SVG per
`data-icon` value. A new kind needs an entry in the API templates and in that mapping.

Account events: email verification and password changes happen in the browser, so the web app calls
`reportAccountEvent("email_verified" | "password_changed")` after they succeed. The API only
announces them when it can confirm them itself (verified email, password changed in the last 10
minutes). A password reset from the forgot-password email can't be announced: there is no session.
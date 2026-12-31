# Support: help tickets

Users open tickets at `/help` (H-2). They land in the `help_tickets` table (image attachments in the
private `help_attachments` bucket, named `<reference>-<name>.png|jpg|webp`).

## Answering from the Appwrite console

1. Open `help_tickets`, filter `status` = `open`. Read `urgency`, `subject`, `message`, `email`,
   `plan`, and `userAgent`. For an image attachment, open Storage, bucket `help_attachments`, and
   search the file ID from `attachmentFileId`.
2. Reply by writing your response in `staffReply`. For a logged-in user's ticket, leave `status`
   as `open`; the API treats a non-empty reply as an answer. You may set `status` to `answered`
   yourself, but it is not required.
3. On the user's next notification poll (typically within about a minute of their next refresh), the
   API notices the reply and sends a "Support answered your help request HT-..." notification. It
   then updates the row: `status` becomes `answered`, `notifiedStatus` becomes `answered`, and
   `isSettled` stays `false`. The `/help` page shows the reply as well.
4. When the matter is fully resolved, set `status` to `closed` in the console. On the user's next
   notification poll, the API sends a closure notification, sets `notifiedStatus` to `closed`, and
   sets `isSettled` to `true`.
5. In normal handling, update only `staffReply` and `status` in the console. `notifiedStatus` is
   the last status for which the API processed a user notification; `isSettled` is an internal flag
   used to find tickets that still need notification/status synchronization. Do not edit either
   field manually except when reopening a ticket.
6. To reopen a closed ticket, set `status` to `open`, `notifiedStatus` to `open`, and `isSettled`
   to `false`. This resets the notification tracking so a later reply or closure can be processed.
7. Tickets with `userId` = `anonymous` come from people who couldn't log in. They have no
   notifications and no `/help` page, so email the address in `email` yourself and update the
   ticket's `status` manually; the user's notification poll does not synchronize these tickets.

## Rules built in

Per user: 3 requests a day and 5 open at once. Per visitor email: 3 a day; all visitors: 30 a day.
A hidden "website" field catches bots (their ticket looks accepted and is not stored). Image
attachments: one image, PNG, JPEG, or WebP, up to 3 MB, checked by content. Deleting an account
deletes its tickets and image attachments. Tickets contain personal data: mention them in the privacy
policy.

## Page reports from the browser extension

Logged-in users can report a job page that the extension could not read or whose evaluation failed
with `POST /page-reports`. This endpoint opens the same kind of ticket as the help form: type
`problem`, category `The browser extension` (`extension`), urgency `normal`, and the account email
as the reply address. The reference in the `201` response is the ticket code shown in the dialog;
the ticket also creates the usual `ticket_opened` notice.

Reports accept only `cannot-read` or `failed`. The fixed fields are `board_id`, `page_url`,
`error`, `extension_version`, `reloaded`, and `opened_another_job`; extra fields are rejected.
The API stores only the address host and path, with the query string and hash removed, and limits
the path to 200 characters. It does not collect page text, CV content, or free-form text.

The normal ticket limits apply: 3 tickets per user per day and 5 open at once. A refused report
returns `429` with the usual help-ticket limit message.

## The help page (`/help`)

Public, outside the logged-in area. It shows common questions (`apps/web/src/lib/help/faq-items.ts`:
edit the answers there), the ticket form (its dropdowns and limits come from `GET /help/options`, so
change categories in `apps/api/app/constants/help.py`), and, for logged-in users, their own tickets
with support's answers. Logged-in users send tickets with their session (the reply-to email is
prefilled with the account email); visitors use the public endpoint and must give an email.
# Support: help tickets

Users open tickets at `/help` (H-2). They land in the `help_tickets` table (screenshots in the
private `help_attachments` bucket, named `<reference>-<name>.png|jpg|webp`).

## Answering from the Appwrite console

1. Open `help_tickets`, filter `status` = `open`. Read `urgency`, `subject`, `message`, `email`,
   `plan`, and `userAgent`. For the screenshot, open Storage, bucket `help_attachments`, and
   search the file ID from `attachmentFileId`.
2. Write the answer in `staffReply`. That is enough: the ticket counts as answered even if you
   leave `status` as it is. (Setting `status` to `answered` does the same.)
3. When the matter is over, set `status` to `closed`.
4. The user's bell shows "Support answered your help request HT-..." (and later "...was closed")
   within about a minute of their next refresh, and `/help` shows the answer.
5. Tickets with `userId` = `anonymous` come from people who couldn't log in: they have no
   notifications and no `/help` page, so write to the `email` column yourself, then set the status.
6. To reopen a closed ticket, set `status` to `open`, `notifiedStatus` to `open`, and `isSettled`
   to false.

## Rules built in

Per user: 3 requests a day and 5 open at once. Per visitor email: 3 a day; all visitors: 30 a day.
A hidden "website" field catches bots (their ticket looks accepted and is not stored). Screenshots:
one image, PNG, JPEG, or WebP, up to 3 MB, checked by content. Deleting an account deletes its
tickets and screenshots. Tickets contain personal data: mention them in the privacy policy.
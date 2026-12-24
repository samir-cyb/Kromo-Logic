# Kromix owner setup

This project uses the existing Kromo Logic production domain, private Vercel Blob, and the private Telegram chat with @Kromo_Logic_bot. Use a dedicated bot. Do not paste tokens into chat, Git, browser URLs or VITE_ variables.

1. In the Vercel project, set TELEGRAM_BOT_TOKEN in Production as Sensitive. Use the HTTP API token from @BotFather for @Kromo_Logic_bot. Confirm BLOB_READ_WRITE_TOKEN exists. Deploy after changes.
2. Visit https://www.kromologic.com/api/telegram and press Connect. Expect connected. Kromix checks the bot username, registers the new address and verifies it with Telegram. It can migrate the previous production webhook while keeping pending updates. It refuses to replace an unrelated webhook.
3. In your own private chat with https://t.me/Kromo_Logic_bot send /start. Copy the numeric user ID from the response into TELEGRAM_OWNER_ID in Vercel Production and redeploy. Send /start again and expect owner connected. A username or group ID will not work.
4. Test from the website. Ask for a meeting, pick a time, enter contact details in the separate request form and send. In Telegram press Confirm meeting or Decline. For questions or counteroffers use Telegram Reply directly on the original message. Anything in that reply goes to the customer. A custom answer closes that request without reserving a time. Submit a fresh request for a different slot.
5. The site updates while the chat is open. The same tab retains a private lookup key across refreshes. Closing the tab can lose access. Use the supplied contact to reach an offline visitor. No email, WhatsApp delivery, calendar event, video link, payments or signed contracts are created.

Only Kromix can reserve a 30-minute slot on this internal schedule. Check your external calendar before approving. Times are Bangladesh time. Requests expire after seven days or when a pending meeting time passes. Expired data is pruned on the next write. Meeting records can remain until the day after the slot. Contact and request text are sent to Telegram, not stored in Blob. Owner replies, time, status, a keyed IP digest for abuse limits and message references are in private Blob. Manage Telegram message retention separately. Clear chat resets the conversation, not an active team request. For larger traffic use a transactional database and additional bot protection.

Run node --test scripts/chat.test.mjs scripts/kromix.test.mjs and npm run build. Only production can register the webhook. Missing settings or failed delivery show WhatsApp instead of inventing approval.

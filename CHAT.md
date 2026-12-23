# Kromo Logic chat

## Vercel

Deploy the website folder containing package.json, vercel.json, api/ and src/. Keep the Vite build command and dist output. Uploading dist alone gives you local answers only.

1. Create a key in [Google AI Studio](https://aistudio.google.com/apikey).
2. In the Vercel project under Settings → Environment Variables, add GEMINI_API_KEY for Production. Use Preview only for trusted previews. Never add a VITE_ prefix or put a key in a file tracked by Git.
3. Redeploy. For a live check, open browser developer tools → Network, type “What is your mission?” in chat and open the chat request. Look for "source":"gemini" and "topic":"goal". Quick questions and some protected topics always use local answers.
4. If you see "source":"local" for that typed question, check the deployment environment, key, Gemini access and quota. A 404 usually means api/chat.js was not deployed. If the endpoint returns 429, wait a minute.

## What gets sent

The chat keeps up to 20 exchanges in page memory. Clear chat removes them. A typed question may go to Google Gemini with the previous topic ID and public guide. The widget never sends the full conversation, form fields or contact information from other parts of the site. Its filters catch some personal details but cannot detect all sensitive input.

Gemini only chooses a topic ID. The site displays curated text and links. A topic can still be misclassified. Unknown topics point visitors to the team. File previews, ordinary Vite without Functions and provider errors use keyword matching. The API limits requests per IP per warm instance. For cost control, also configure provider quotas and monitor usage.

## Maintenance

- General replies, routing clues and local rules live in src/chat/guide.js. Keep them in sync with public information. Browser-only admin edits do not update the shared guide.
- Service and project IDs must match src/catalog.ts and src/projectDetails.ts. Chat.tsx renders the corresponding public descriptions.
- Run node --test scripts/chat.test.mjs and npm run build. Tests stub Gemini without consuming quota.

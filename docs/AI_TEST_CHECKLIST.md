# AI manual test checklist (PR #10)

Use this to check the AI features against the live OpenAI API with your own key. Run it on PR #10's Netlify deploy preview; the link is in the PR's checks.

Before you start: sign in with an account whose plan includes AI Tools, open DevTools on the Network tab, and turn off ad blockers.

1. **Key.** In Settings → API Keys, save an OpenAI key and click Test.
   - Pass: it shows as connected or valid.
   - Fail: it shows "unavailable" even though the key is valid (status check).
2. **Dashboard.** Reload the dashboard.
   - Pass: the greeting is real, personalised AI text.
   - Fail: a generic canned greeting, or an error banner. Note the `/api/openai/smart-greeting` status.
3. **Direct link.** Paste `/ai-tools` into the address bar and press Enter.
   - Pass: the AI Tools hub loads.
   - Fail: you're sent to `/upgrade` (only a failure if your plan includes AI Tools).
4. **Text tool.** Run Email Analysis on a short email, then click Download.
   - Pass: the result renders, any HTML shows as plain text, and the download works.
5. **JSON tool.** Run Competitor Analysis with an industry and strengths filled in.
   - Pass: the result mentions both.
6. **Web research.** Run Topic Research and wait up to about 2 minutes.
   - Pass: a result with source links.
   - Fail: a spinner that never finishes, or a 504. Note whether requests to `/api/ai/research/topic` repeat every 2 s with a `responseId`.
7. **Long jobs.** Run Sales Forecast and Business Analysis, waiting up to about 2 minutes each.
   - Pass: Sales Forecast shows forecast figures; Business Analysis shows an analysis (with source links if it searched the web).
   - Fail: same signs as step 6.
8. **Images.** In the Image Generator:
   - Create a WebP image with Flare at Low quality.
   - Create a transparent PNG.
   - Try one edit.

   Pass: the images show and are saved to your gallery.
   Fail: note the error text, for example an unknown `complexity` or `output_format`.
   GIF and SVG output may fail if your account doesn't have access to them. Note the error text.
9. **Speech to Text.** Upload a 5–10 s audio clip.
   - Pass: a transcript appears (`gpt-transcribe`).
10. **AI Assistant.** Send two messages, where the second refers to the first.
    - Pass: the reply remembers the first message (Conversations API).

11. **Streaming.** In AI Tools → Streaming Chat (typing speed not "instant"), ask for a 200-word answer.
    - Pass: the text appears gradually. In the Network tab, `/api/ai/stream` has type `eventsource` or `text/event-stream`.
    - Fail: nothing appears, or an error. Note the `/api/ai/stream` status and body.
12. **Enrichment.** Go to /contacts → Board, then click Enrich on a contact card (or Open → Enrich Data).
    - Pass: a "Contact enriched" message, and the contact shows new details. It can take up to a minute.
    - Fail: an error message. Note the `/api/contacts/:id/enrich` responses.
13. **Add and edit.** On the dashboard, click Add Contact and save one. Open it and click Edit.
    - Pass: the form opens, saves, and edits save.
14. **Smart Scoring.** On the dashboard's AI features → controls tab, pick a contact and run Smart Scoring.
    - Pass: a score message, and the contact's score updates.
15. **Dashboard cost.** Reload the dashboard twice within a few minutes.
    - Pass: the second reload makes no new `/api/openai/smart-greeting`, `kpi-analysis` or `deal-intelligence` requests. The Refresh buttons do make new ones.

## Reporting a failure
For each failure, send:
- the step number
- the failing request's URL, status and response body, from the Network tab
- any console error

Never send the API key.


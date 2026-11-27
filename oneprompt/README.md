# OnePrompt

**One prompt. Several AI tools. One timed comparison.**

OnePrompt is an early project idea for sending the same prompt to multiple AI providers, giving each a deadline, and comparing their answers in one place.

## What this version does

This is a browser-only concept demo. It previews the workflow and lets you select providers and time limits. It does **not** contact an AI service or produce real model answers. The cards are clearly marked as simulated.

## Try it

Open index.html in a modern browser, enter a prompt, choose providers, set a time limit, and run the demo. Your prompt stays in the page; this demo does not transmit it.

## Idea

1. Write a prompt once.
2. Choose AI services or a local model.
3. Set a maximum wait time for each one.
4. Start requests together or one after another.
5. Compare the real answers, elapsed time, and free-tier usage in one view.

## Free access needs careful labels

“Free” can mean a local model running on your own computer, a limited free API tier, or a temporary starter allowance. Limits, available models, privacy terms, and pricing can change. OnePrompt should check provider limits before sending and must never silently switch to a paid service.

Current official references checked on 27 November 2026:

- [Ollama pricing](https://www.ollama.com/pricing) — local model use is included in the free plan; speed depends on the computer's hardware.
- [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) — the free API tier has limited model access and its own data-use terms.
- [Groq rate limits](https://console.groq.com/docs/rate-limits) — free/developer use is subject to changing limits; check the account's current limits.

## Next steps

- Add secure, user-controlled provider connections.
- Show each provider's current free allowance and last-checked date.
- Enforce a hard timeout per provider and cancel timed-out requests.
- Compare output quality, elapsed time, and errors.
- Keep API keys out of browser storage and source code.
- Add an opt-in local Ollama connection.

This first demo intentionally has no API keys, account sign-in, billing, or external AI requests.

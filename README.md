# Mia — Android-friendly AI companion starter

This is an installable Progressive Web App (PWA), designed for Android Chrome. It includes Mia's brown-haired avatar, chat UI, language toggle, browser speech input/output, and a server-side OpenAI Responses API integration.

## Run locally
1. Install Node.js 18 or newer.
2. In this folder run `npm install`.
3. Set `OPENAI_API_KEY` as an environment variable on the server (never put the key in browser JavaScript).
4. Run `npm start`.
5. Open `http://localhost:3000`.

For phone installation, deploy behind HTTPS, open the site in Chrome on Android, then use the browser menu → Install app / Add to Home screen.

## Important
- This is a starter project, not a compiled APK.
- Real AI replies require a valid OpenAI API key on a secured server. API usage may incur charges.
- Browser speech voices depend on the Android device/browser; `ar-TN` availability varies, so a different Arabic voice may be selected by the device.
- Chat history is currently kept only in page memory and is not uploaded for storage. Add explicit opt-in and privacy controls before adding cloud memory.
- Do not expose an API key in the app or commit it to source control.

# LOFT-QUANTUM

LOFT-QUANTUM is the public-facing pairing portal for LOFT XMD. This repository contains only the website interface. It does **not** contain the WhatsApp bot source code, credentials, or generated sessions.

## Pairing portal setup

1. Deploy the private [LOFT MODE](https://github.com/xmdloft23/loft-mode) service.
2. Open `config.js` and set `LOFT_MODE_API_BASE` to the public URL of that service.
3. Enable GitHub Pages for this repository: **Settings → Pages → Deploy from branch → main → /(root)**.
4. Open the published site and use **Device Link** or **QR Code**.
5. Copy the generated session value and the displayed device mode (Android or iPhone). In your LOFT XMD deployment, set `SESSION_ID` to the session value and `DEVICE_MODE` to the selected mode. Keep the session private.

## Download

The **Download ZIP** link downloads this public website project only. It does not include bot source code or session credentials.

## Security

- Never commit a WhatsApp session, API key, bot token, or database URL here.
- A session value is a secret. Do not post it publicly or share it with anyone.
- The pairing API is hosted separately by LOFT MODE; configure its allowed origin with the `ALLOWED_ORIGIN` environment variable when needed.

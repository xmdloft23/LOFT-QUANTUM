# LOFT-QUANTUM

**LOFT-QUANTUM is the public launcher for LOFT XMD.** It contains only the pairing website and links to deployment documentation. It is not the bot repository.

## Portal buttons

- **Pair Session** — opens the LOFT MODE device-link flow.
- **QR Session** — opens the LOFT MODE QR flow.
- **Deploy LOFT XMD** — opens the private bot deployment guide.
- **LOFT MODE** — opens the separate session-service repository.

## Setup

1. Deploy the private [LOFT MODE](https://github.com/xmdloft23/loft-mode) service.
2. Set `LOFT_MODE_API_BASE` in `config.js` to the deployed LOFT MODE base URL.
3. Enable GitHub Pages: **Settings → Pages → Deploy from branch → main → /(root)**.
4. Open the published portal and pair using **Pair Session** or **QR Session**.
5. Configure the generated session ID and device mode as private environment variables in the LOFT XMD deployment. Never commit them here.

## Bot deployment and source protection

The bot runtime remains in the private [xmd-bot repository](https://github.com/xmdloft23/xmd-bot). Deployment from that source requires an account with repository permission. Heroku, Railway, Pterodactyl and VPS deployments must use authorized access to the private source or a controlled container registry.

**A public one-click deploy button cannot securely deploy a private repository to arbitrary users without granting them access or publishing a deployable artifact.** A Docker image is a packaging format, not source-code encryption; users who receive an image may be able to inspect its contents. Do not treat obfuscation or Docker as guaranteed source protection.

## ZIP download

The GitHub **Download ZIP** archive contains only this public portal (HTML, configuration placeholder, checks and documentation). It does not include the LOFT XMD bot source, bot dependencies, secrets, database, or WhatsApp session files.

## Security

- Keep `SESSION_ID`, API keys, bot tokens, database URLs and encryption keys out of this repository.
- Store deployment secrets only in the hosting provider's private environment-variable settings.
- Session generation and storage belong to LOFT MODE, not this portal.
- Configure LOFT MODE's `ALLOWED_ORIGIN` to the published GitHub Pages origin.

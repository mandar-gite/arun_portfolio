# arun_portfolio
This establised web presence of the director , writer and producer Arun Fulara

One-page static site (`index.html`, inline CSS, no build step) hosted on GitHub Pages at **arunfulara.com**.
Site by 72° AI LABS.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole site |
| `contact-form.gs` | Google Apps Script for the contact form (Google Sheet + email alert) |
| `assets/` | *(to add)* `arun.jpg` portrait, `posters/*.jpg` |

## Still to fill in

Search `index.html` for `TODO` and `class="ph"` (gold italic placeholders):
- Showreel embed (Vimeo / YouTube)
- Portrait and film posters in `assets/`
- Bio lines in his voice, *Sunday* logline and runtime
- Feature in development
- Social links
- `CONTACT_FORM_URL` (see below)

## GitHub Pages

1. Settings → Pages → Source: **Deploy from a branch** → `main` / `(root)`.
2. Custom domain: `arunfulara.com` (GitHub adds a `CNAME` file).
3. DNS at the registrar (or Cloudflare):
   - `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` for `www` → `mandar-gite.github.io`
4. Once DNS resolves, tick **Enforce HTTPS**.

Updating the site = edit, commit, push. Live in a minute or two.

## Email: me@arunfulara.com

Forwarding only (no mailbox). Cloudflare Email Routing or ImprovMX → Arun's personal email. Arun replies from his personal address.

## Contact form

1. Google Sheet in Arun's account, row 1: `Time | Name | Email | Message`.
2. Extensions → Apps Script → paste `contact-form.gs`, set `NOTIFY` to Arun's personal email.
3. Deploy → New deployment → Web app → Execute as **Me**, access **Anyone** → copy the `/exec` URL.
4. Paste it into `CONTACT_FORM_URL` near the bottom of `index.html`.
5. After editing the script: Manage deployments → Edit → **New version** (keeps the same URL).

## Housekeeping

- Domain on **auto-renew**.
- Optional: free uptime monitor (UptimeRobot / Better Stack) on `https://arunfulara.com`, alerts to Mandar and Arun.

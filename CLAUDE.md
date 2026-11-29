# Arun Fulara portfolio — project context

One-page portfolio for **Arun Fulara** (Mumbai-based writer / director / co-producer), built by Mandar (72° AI LABS) as a favour; Arun gives a footer backlink to https://72ai.in in return.
Audience: producers and investors. Tone: professional, warm, concise, not salesy.

## Stack & hosting
- Plain static site: `index.html` with inline CSS/JS. No framework, no build step. Keep it that way.
- Hosted on **GitHub Pages** from `main` / root of `mandar-gite/arun_portfolio` (public repo).
  Live now at https://mandar-gite.github.io/arun_portfolio/
- Planned custom domain **arunfulara.com** (Arun buys it, auto-renew on). DNS records are in README.md.
- Git strategy: trimmed Git Flow in `docs/GIT_STRATEGY.md`. Branch from `develop`, PR to `develop`. Never commit to `main`.
  Deploy = Mandar's release merge to `main` (Pages serves it). Always `git pull` first; work also happens from another session.
- **Gate before any merge to `main`:** Mandar views `index.html` in a browser on his MacBook and approves it. Serve it from coeus over Tailscale (steps in `CLAUDE.local.md`). A curl check or a screenshot on coeus doesn't count.

## Design
- Dark cinematic theme. CSS vars in `:root` (`--bg`, `--ink`, `--muted`, `--accent` gold `#c9a46a`).
- Fonts: Cormorant Garamond (serif display) + Inter (body), Google Fonts.
- Social icons: Font Awesome 6.5.2 **brands** CSS from cdnjs (`fa-instagram`, `fa-imdb`, `fa-linkedin`, `fa-letterboxd`).
- `class="ph"` = gold italic placeholder text still to be filled in.
  `class="pending"` = a block that only holds placeholders (showreel, empty award lists, link buttons).
  Both are hidden on every host except the preview (coeus, 100.94.66.37, localhost, file). The script at the top of `<head>` decides.
  On the preview, add `?live` to the URL to see the page as visitors will.
  When a placeholder is filled, remove its `ph` class, and `pending` from its block. `.poster.card` = text title card shown until a real poster image arrives.
- Footer credit must stay: "Site by 72° AI LABS" (exactly that capitalisation) linking to https://72ai.in, plain brand anchor text.

## Content (sections, top to bottom)
Hero → Showreel → About → Films → In development → Writing (Books) → Recognition (Awards & Press) → Contact → Footer.

Films, newest first:
- **Shera** (shown with alt title *The Leopard of Bageshwar* — UNCONFIRMED whether same film). Himalayan village, boy Monu, leopard. Needs year/runtime/language/festivals.
- **Phar Yar Sin (The Altar)** — 20 min, Hindi, Indie Meme Film Festival. Needs year/logline.
- **My Mother's Girlfriend** (2021) — 15 min, Marathi/Hindi, on MUBI. Awards filled in.
- **Sunday** (2020) — awards filled in. Needs runtime.
In development: debut feature **My Home Is In The Hills** (needs logline, stage, what he's seeking).
Books: **Shera** graphic book (all details pending).

Never invent facts, awards, quotes or credits. Unknowns stay as `ph` placeholders until Arun confirms.

## Images
- `assets/arun.jpg` — portrait, cropped from a Shera promo card (~360px wide, low-res). Replace with Arun's original when it arrives.
- Posters/covers go in `assets/posters/` and `assets/books/`; swap the matching `.poster.card` div for
  `<div class="poster" style="background-image:url('assets/posters/NAME.jpg')"></div>`.
- Only use images Arun/Mandar supply. Don't pull photos or posters from the web.
- Requested specs: portrait 4:5 ≥1200×1500; posters 2:3 ≥1000×1500; book cover ≥1000 wide; optional hero still 16:9 ≥2400×1350.
  Resize/compress before committing (aim ≤300 KB each, JPG q≈80–85, ~2× display size).

## Contact
- Email shown: `me@arunfulara.com` — **forwarding only** (Cloudflare Email Routing or ImprovMX → Arun's personal Gmail). Arun replies from his personal address.
- Contact form → Google Apps Script web app (URL in `CONTACT_FORM_URL` in index.html). Script source in `contact-form.gs`;
  it appends to a Google Sheet and emails `NOTIFY` (`mandar.gite@72ai.in, aarunfulara@gmail.com`).
  The deployed script lives in Mandar's Google account; editing `contact-form.gs` here does NOT redeploy it.
- Social: Instagram `arunfulara`, IMDb `nm8748514`, LinkedIn `arunfulara`, Letterboxd `director/arun-fulara`.

## Still waiting on Arun
Final content block (via a ChatGPT interview prompt Mandar sent him): bio in his voice, loglines, years/runtimes, festivals,
feature details, book details, showreel + trailer/watch links, portrait original, posters, book cover.

## Later
- Optional design pass with the Impeccable skill (`/critique`, `/polish`) — after real content and images are in.
- Optional uptime monitor (UptimeRobot / Better Stack) once the custom domain is live.
- Add `og:image` meta once a good image exists.

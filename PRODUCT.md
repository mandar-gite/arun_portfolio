# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: film producers and investors.** They're judging whether Arun Fulara is a
director worth backing or working with. They arrive from a link Arun or Mandar sends
(email, festival contact, LinkedIn, IMDb) and read on a laptop or a phone between other
things. Their job is to answer 3 questions fast: is the work good, has it been
recognised, and how do I reach him.

**Secondary, confirmed 2026-11-29:**
- **Festival programmers**: runtimes, years, languages, premiere status, screeners.
- **Press**: bio, portrait, award list, contact.
- **Publishers and readers**: the *Shera* graphic book.

## Product Purpose

A one-page portfolio that establishes Arun Fulara's web presence as a Mumbai-based
writer, director and co-producer. Success means a producer or investor leaves with a
clear sense of his body of work and takes the next step to contact him.

**Open decision (waiting on Arun):** the main next action. It's either financing or
co-producing the debut feature *My Home Is In The Hills*, being hired or collaborating
as writer/director, or both. Don't weight the page toward one until Arun confirms.

## Positioning

**Open decision (waiting on Arun).** The repo evidence points 2 ways, and neither is
confirmed as the lead:
- Intimate queer and family stories: *Sunday* and *My Mother's Girlfriend*, with a
  strong LGBTQ+ festival record.
- Himalayan roots: *Shera* (film and graphic book) and the feature *My Home Is In The
  Hills*.

The current hero line ("Intimate, character-driven stories about love, family and the
lives people choose for themselves") is a placeholder until his answers arrive.

## Operating Context

- Arun answers a ChatGPT interview prompt Mandar sent him. His answers fill the bio,
  loglines, years, runtimes, festivals, feature and book details, and links.
- Contact goes through a form (Google Apps Script to a Google Sheet, with email alerts
  to Mandar and Arun) and a forwarding-only address, `me@arunfulara.com`.
- Social proof lives off-site: Instagram, IMDb (`nm8748514`), LinkedIn, Letterboxd,
  MUBI (for *My Mother's Girlfriend*).
- Built by Mandar (72° AI LABS) as a favour. Arun gives a footer backlink in return.

## Capabilities and Constraints

- Plain static site: one `index.html` with inline CSS and JS. No framework, no build
  step, and it stays that way.
- Hosted on GitHub Pages from `main`. Custom domain `arunfulara.com` is planned.
- Every change gets checked in a browser on Mandar's MacBook before it merges to `main`.
- Sections, top to bottom: Hero, Showreel, About, Films, In development, Writing
  (Books), Recognition (Awards and Press), Contact, Footer.
- Unconfirmed: whether *The Leopard of Bageshwar* is the same film as *Shera*.

## Brand Commitments

- Name: **Arun Fulara**. Roles: writer, director, co-producer. Based in Mumbai.
- Voice: professional, warm, concise, never salesy.
- Footer credit stays exactly "Site by 72° AI LABS", linking to https://72ai.in, as
  plain brand anchor text.

## Evidence on Hand

- Awards and screenings for *Sunday* (2020) and *My Mother's Girlfriend* (2021), in
  `index.html`.
- Riyad Wadia Award for Best Emerging Filmmaker, Kashish Mumbai International Queer
  Film Festival.
- Press coverage of *My Mother's Girlfriend*, linked in Awards & Press: Film Companion
  review ("A tender ode to desire"), Cinestaan review, The News Minute interview at
  IDSFFK, SheThePeople review.
- Portrait: `assets/arun.jpg`, low-res crop from a *Shera* promo card. Replace it when
  the original arrives.

**Absent, never fabricate:** showreel, posters, book cover, high-res portrait,
loglines for *Phar Yar Sin* and the feature, runtimes and years still marked
placeholder, *Shera* festivals, book publisher and illustrator, trailer and watch
links, quotes, press coverage of the other films. Unknowns stay as `class="ph"`
placeholders in the source, visible on the preview and hidden on the live site.

## Product Principles

1. **The work leads.** Films, awards and screenings carry the case. The page frames
   them and gets out of the way.
2. **Only confirmed facts.** No invented awards, quotes, credits or dates. A gap beats
   a guess: visitors see only confirmed content, and placeholders stay in the source
   until Arun fills them.
3. **Reachable in one step.** A producer, programmer or journalist finds the way to
   contact Arun without hunting.
4. **Arun's own material only.** Images come from Arun or Mandar, never pulled from the
   web.
5. **Warm, never salesy.** It reads like a filmmaker introducing his work.

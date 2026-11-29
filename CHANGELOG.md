# Changelog

All notable changes to the Arun Fulara portfolio are documented here.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and
the site follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
Release steps are in `docs/GIT_STRATEGY.md`.

## [Unreleased]

### Added
- **Git strategy.** `docs/GIT_STRATEGY.md` sets up trimmed Git Flow (`main` is the
  live site, `develop` takes PRs, releases are tagged). `.gitignore` keeps tool state
  and session summaries out of the public repo.
- **Favicon.** An "AF" monogram in Cormorant Garamond, gold on the site's dark
  background: a 32px tab icon (bolder, for small sizes), a 180px Apple touch icon and a
  512px master in `assets/icons/`.

### Fixed
- **Placeholders hidden on the live site.** Visitors saw "[year]", "[runtime]", an
  empty showreel box and "[Watch / trailer link]" buttons pointing at `#`. Placeholder
  text (`ph`) and the blocks that only hold it (`pending`) now show only on the
  preview hosts. Any other host hides them, so the default is safe. Film meta lines
  are one span per item, so the dots between items follow what's visible. Add `?live`
  to a preview URL to check the visitor view. `PRODUCT.md` now lists the 4 press
  links as evidence on hand.

### Changed
- **Typography pass.** Tracked capitals now appear only on short labels and buttons.
  Nav, film meta lines and press sources are in sentence case. The kicker labels above
  the hero name and the section headings are gone, and "Writer · Director · Mumbai"
  sits under the name as an italic role line. Body text moves from Inter 300 to 400
  for light text on the dark background. The hero name caps at 96px. Award rows show
  the award first, with the festival and year on a muted line below. The Google Fonts
  request drops the unused Cormorant 600 and Inter 300.

## [0.1.0] - 2026-11-29

### Added
- One-page site live on GitHub Pages: hero, about, films, in development, writing,
  recognition, contact form, social icons (Instagram, IMDb, LinkedIn, Letterboxd).

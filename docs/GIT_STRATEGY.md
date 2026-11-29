# Arun Fulara portfolio: Git strategy

**Model:** trimmed Git Flow, same shape as LeapBuddy. **Audience:** Mandar (owner and
release manager), plus any Claude session working in this repo.

This is the source of truth for how we branch, commit, release and deploy. Read it
before your first push.

---

## Branches

| Branch           | Purpose                                         | How it receives changes          |
|------------------|-------------------------------------------------|----------------------------------|
| `main`           | Live site. GitHub Pages serves it from root.    | Release or hotfix PR only        |
| `develop`        | Integration branch for the next release.        | PR from `feature/*`, `fix/*` etc |
| `feature/<desc>` | New sections, layout, content blocks.           | PR back to `develop`             |
| `fix/<desc>`     | Bugs: broken links, layout glitches, typos.     | PR back to `develop`             |
| `content/<desc>` | Arun's copy, posters, portrait, film details.   | PR back to `develop`             |
| `chore/<desc>`   | Tooling, `.gitignore`, repo settings.           | PR back to `develop`             |
| `docs/<desc>`    | README, this file, CLAUDE.md.                   | PR back to `develop`             |
| `hotfix/<desc>`  | Live site is broken. Branch from `main`.        | PR to `main`, then to `develop`  |
| `release/<ver>`  | Release prep. Branch from `develop`.            | PR to `main`, then back-merge    |

`content/` is the one prefix LeapBuddy doesn't have. Most changes here are Arun's facts
arriving in batches, and a separate prefix keeps them easy to spot in the PR list.

Use the full `feature/` prefix. `feat` is the commit type, the branch prefix is the
word in full.

Branch names are lowercase kebab-case, 2 to 4 words: `content/shera-details`,
`feature/showreel-embed`, `fix/mobile-nav-overlap`.

---

## Daily loop

```bash
git checkout develop && git pull
git checkout -b content/shera-details

# ... edit, open index.html in a browser, commit often ...

git push -u origin content/shera-details
gh pr create --base develop
# review, squash merge, delete the branch
```

Never commit directly to `main` or `develop`. Work also happens from other Claude
sessions, so pull first and push before you stop. Committed but unpushed work exists
on one machine only, and the D drive has no backup.

### End of every session

1. Add a line under `## [Unreleased]` in `CHANGELOG.md` saying what changed.
2. Commit and push the branch, even when the task isn't finished.

LeapBuddy uses `changelog.d/` fragments because several open PRs kept colliding in
`CHANGELOG.md`. This repo rarely has more than 1 PR open, so we edit `CHANGELOG.md`
directly. Switch to fragments if conflicts start.

---

## Commits: Conventional Commits

Format: `<type>(<optional scope>): <description>`

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `perf`. Content
updates use `feat(content)` for new material and `fix(content)` for corrections.

Rules:
- Subject line 72 chars max, imperative mood ("add", not "added").
- Body optional, blank line after the subject, explains **why**.
- No AI or assistant attribution.

Examples:
```
feat(content): add Shera runtime, year and festivals
feat(films): swap Sunday title card for poster
fix(nav): stop the menu covering the hero on mobile
chore: ignore .remember and session summaries
docs: add git strategy
```

---

## Pull requests

- Feature, fix, content, chore and docs PRs target **`develop`**.
- Squash merge into `develop`. Merge commit (never squash) for `release/*` and
  hotfixes into `main`. One method per target keeps the back-merge clean.
- Delete the branch after merge.
- One concern per PR.

---

## Releases

Only Mandar cuts a release. GitHub Pages serves `main`, so anything merged to
`develop` but not released isn't on the live site. This shows what a release would
ship:

```bash
git fetch origin && git log --oneline origin/main..origin/develop
```

**Version:** `MAJOR.MINOR.PATCH` on 0.x until the site is complete with Arun's real
content. New sections or content batches bump MINOR, fixes only bump PATCH. The
release that fills every placeholder and goes live on arunfulara.com is `1.0.0`.

### Cutting a release

```bash
git fetch origin
git checkout -b release/0.2.0 origin/develop
```

1. **Date the changelog.** Rename `## [Unreleased]` to `## [0.2.0] - <today>` and
   add a fresh empty `## [Unreleased]` above it.
2. **Check the page on the MacBook.** This gate is required. Serve the release branch
   from coeus with `python3 -m http.server 8765 --bind 100.94.66.37` and open
   http://coeus:8765/ on the MacBook over Tailscale. Check desktop and phone width.
   Search for leftover `TODO`. Check the footer still reads "Site by 72° AI LABS" and
   links to https://72ai.in. Merge only after Mandar approves what he saw.
3. **Commit and open the PR to `main`:** commit `chore(release): 0.2.0`, title
   `release: 0.2.0`. The body lists the PRs in it and any manual steps.
4. **Merge** with a merge commit, then tag:

   ```bash
   git fetch origin
   git tag -a v0.2.0 origin/main -m "Release 0.2.0: <one line of what's in it>"
   git push origin v0.2.0
   ```

5. **Back-merge `main` into `develop`** so `develop` has the dated changelog:

   ```bash
   git checkout -b chore/back-merge-0.2.0 origin/develop
   git merge --no-ff origin/main -m "chore(release): merge 0.2.0 back into develop"
   git push -u origin chore/back-merge-0.2.0
   # PR to develop, merge commit
   ```

6. **Delete** the `release/*` and `chore/back-merge-*` branches.

### Deploying

The merge to `main` is the deploy. GitHub Pages rebuilds in a minute or two.

**Manual step:** merging never redeploys the contact form. When a release changes
`contact-form.gs`, paste it into the Apps Script editor in Mandar's Google account,
then Manage deployments, Edit, **New version**. The `/exec` URL stays the same.

**After the deploy, check:**
- The Pages build passed:
  `gh api repos/mandar-gite/arun_portfolio/pages/builds/latest --jq .status`
  returns `built`.
- The live URL loads the new content (hard refresh).
- Images load, and the social icons render.
- The footer credit is present and links to https://72ai.in.
- The contact form submits and a row lands in the Sheet. Do this only when the
  release touched the form.

### The `CNAME` file

When the custom domain goes on in Settings, Pages, GitHub commits a `CNAME` file
straight to `main`. Back-merge `main` into `develop` right after, or the next release
PR shows a conflict on `CNAME`.

### Hotfixes

For a broken live site only (blank page, broken form, wrong contact details). Branch
`hotfix/<desc>` from `main`, PR to `main` with a merge commit, bump PATCH and tag,
then PR the same branch into `develop`. Skip the `develop` PR and the next release
quietly undoes the fix.

---

## Branch protection (GitHub settings, set once)

- `main`: require a PR before merge, 0 approvals (Mandar can't approve his own PR),
  block force-push, block deletion.
- `develop`: require a PR, block force-push.
- Default branch: `develop`, so new PRs target it by default. Pages keeps serving
  `main` because its source is set separately in Settings, Pages.

---

## What never gets committed

- Full-size originals of photos and posters. Resize first (see `CLAUDE.md`, Images).
- Images found on the web. Only use what Arun or Mandar supply.
- The Apps Script deployment's secrets or the Sheet ID if they ever move into code.
- Tool state: `.remember/`, `.serena/`.
- Session summaries: `docs/changelog/*-session-summary.md`.

The repo is public. If you stage something private by accident, stop before pushing.
Removing it after a push means rewriting public history.

# Agent rules for brandonrhayes.com

Claude, Cursor and Grok all edit this repo. Read this file before you start. If it conflicts with a direct request from Brandon, the request wins.

## Stack

- Vite + React + SCSS. Build with `npm run build`, output goes to `build/`.
- No test suite. ESLint runs on pull requests and does not fail the job yet. The build is the gate.
- `master` is the default branch. GitHub Pages deploys every push to `master`.

## Before you start

1. Pull the latest `master`.
2. Check open PRs and remote branches for work that touches the same files.
3. If the work is already done, say so and update the backlog instead of redoing it.

Cloud clones are often shallow. Run `git fetch --unshallow` before any ahead/behind check.

## Branches and PRs

- Branch from `master`. Name it with a conventional prefix and a short slug: `feat/`, `fix/`, `chore/`. Example: `fix/carousel-autoplay-pause`.
- PR titles use the same prefix.
- One owner per PR. If another agent opened it, leave it alone unless Brandon asks you to take it over.
- Stacked PRs merge in order.

## Before merge

Every PR needs both:

- A review pass. Read the full diff for bugs, broken layouts and copy errors.
- A passing build. The `Build` workflow runs on every PR. Run `npm run build` locally too.

## Merge authority

A request from Brandon to implement a change approves the merge once review and the build pass. Merge it. Do not stop to ask "want me to merge?"

Ask first before anything you can't undo: deleting branches with unmerged work, force-pushing `master`, or changing DNS, `CNAME` or the Pages setup.

## Copy rules

- No period at the end of a header or subheader.
- Keep Brandon's voice: plain, direct, short sentences. No marketing filler.
- Don't change claims, numbers, titles or dates without asking.
- Testimonial and recommendation quotes are untouchable. Don't edit them, even for typos.
- Don't rewrite the hero headline or tagline without asking.

## Backlog

Keep this list short and honest. Remove a row in the PR that finishes it. Fix stale rows as soon as you find them.

- Add a `<main>` landmark around the home page sections (`src/Home.jsx`). Handed to Grok as `fix/main-landmark`
- Make the social links match across header, footer and contact
- Clean up design token drift between `src/index.scss` and component styles

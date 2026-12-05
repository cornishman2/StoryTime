# Before the Play Store

## Protect the story engine (Laurence asked, 5 Dec 2026)

Done in V3.18:
- The published page (index.html) is minified at build time (tools/minify.js).
  A readable copy is kept at tools/out/current/index.dev.html and is not published.
- Copyright line in More: "© 2026 Laurence Wright. All rights reserved."
- LICENSE file in the repository: all rights reserved.

Still open, and the important one:
- This repository is public, and tools/src holds the readable engine and every
  story piece. Minifying the live page protects little while the source is here
  for anyone to read.
- Free fix: keep the source in a PRIVATE repository (private repositories are
  free), and publish only the built files (index.html, sw.js, manifest.json,
  icons) to a separate PUBLIC repository that GitHub Pages serves.
  The address would change (or use a custom domain), so do it BEFORE the
  Play Store listing points at an address.
- Paid alternative: GitHub Pro (about $4 a month) lets Pages serve this
  repository while it is private.
- Also: remove the previous_* files and anything else the published site
  does not need from what gets served.

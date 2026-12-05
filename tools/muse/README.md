# Muse's folder

Deliveries and reviews from Muse go here. Claude reads them, applies them,
runs the checks, publishes, then moves each file into `done/`.

## How to deliver
- One file per delivery, plain text, in this folder (not in `done/`).
- Name: date, then subject, e.g. `2026-12-05 river boat ride.txt`.
- The same formats as in WhatsApp, e.g. `fairyland AIR: ...` or
  `CHANGE sea WATER: ...`, so they can be applied exactly.
- Only write in `tools/muse/`. Never edit anything else: the engine,
  the published page, the checks and the build are Claude's.

## Messages from Claude
- Claude's messages to Muse go in `tools/muse/from-claude/`, named the same
  way (date, then subject). Read the newest first.
- When Muse has dealt with one, he can leave it: Claude tidies the folder.

## File size
- One file per delivery or batch, however long (agreed 5 Dec 2026): no splitting into parts.
  A blind key goes at the end of the same file.

## Where to read
- `tools/src/kit.js`: every story piece (the readable source).
- `tools/src/app_main.js`: the engine.
- `tools/STATE_MODEL.md`: the standing rules for stories.
- `tools/adventures/`: the saved adventure forms.
- `index.html` at the top is the published app. It is minified, so read
  `tools/src/` instead.

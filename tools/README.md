# Story Fairy tools

Everything needed to change and check Story Fairy from any Claude session.

## Setup (once per session)
    pip install playwright --break-system-packages && python3 -m playwright install chromium

## Folders
- `src/`: the app's source. `app_main.js` (the engine), `kit/kit-1.js` ... `kit-5.js` (all the story pieces, split V4.240 because one file outgrew GitHub pushes; published as `story-1.js` ... `story-5.js` beside `index.html` and cached by the service worker), `classics.js`, `app.html` (styles and page).
- `out/current/`: the built app (made by build.py; not part of the website).
- `checks/`: automatic checks.

## Everyday commands (run from the repo folder)
- Build:  `python3 tools/build.py`. Takes the version from APP_VERSION in app_main.js and writes `tools/out/current/index.html` and `sw.js`.
- Full check:  `python3 tools/checks/big_check.py`. Makes about 4,000 stories. Known rules that always fire: Papa trip without Papa, growing-through after going home, character in bed, Grumble has the tummy, no shrinking in the garden, Wolfy left separately, Witch Land rain never stops. Anything else is new.
- Tours:  `python3 tools/checks/tours.py`. Must show 16 / 16.
- Run any check script:  `python3 tools/checks/pagecheck.py my.js result.json`. my.js is a function evaluated in the built app.

## Adding an adventure from Muse
1. Give Muse `tools/MUSE_BRIEF.md`.
2. Save Muse's reply to a file and run `python3 tools/import_adventure.py reply.txt`.
   - If anything breaks the rules, nothing changes, and it prints a FIX LIST to paste back to Muse.
   - If it passes, it adds the adventure, builds, makes 3,000 test stories and runs the checks.
3. Make a batch for Muse to grade:  `python3 tools/make_batch.py "TEST 50" dragon 12`.

## Publishing
Before every update, check the live version and date first. Then copy the current `index.html` and `sw.js` to `previous_index.html` and `previous_sw.js`, copy in the new `index.html`, `sw.js` and `story-*.js` from `tools/out/current/`, commit with the attribution lines, and push.

# Portfolio contributor instructions

## Scope

Use the approved personal facts, seven sections, localized project empty state and GitHub destination from report sections 2–4. Preserve the first generated version for the author’s initial prototype commit.

## Commands

Serve this directory with `python3 -m http.server 8000 --bind 127.0.0.1`. Check the deployed version separately. From the assignment directory the provided repository checks are `python3 tests/check_tsis.py` and `python3 tests/validate_submission.py`.

## Conventions

Use semantic HTML, UTF-8, shared CSS and vanilla JavaScript. Keep section fragments stable. Keep dictionary keys identical across lang/en.js, lang/kk.js and lang/ru.js. Edit English copy in lang/en.js, then run `node ../tools/sync-english.mjs` from site/ to refresh the static fallback. Keep text bindings on leaf elements and localized attribute pairs together. Use only local assets. Keep credentials and private details out of every public file.

## Acceptance criteria

Follow AC-01 through AC-06 in report section 2.3. Check direct links, in-place language changes and keyboard focus, confirmed content, GitHub handoff, and chooser error recovery. Review at 320, 375, 768 and 1440 CSS pixels in all three languages. Test the contrast, timing and privacy targets from section 2.2. Record results only after observation.

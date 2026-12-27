# Travel Journal: keyboard and feedback review

Native date and text labels; named Remove buttons and text count, Undo disabled when history empty.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Add default earlier 2026-12-23 memory; sorted first record date is earlier. Remove id2, Undo, export sorted first id2. Blank text or missing date triggers validation.

### Control inventory

- `#day` — input date; declared attributes {"type": "date", "value": "2026-12-23"}
- `#text` — textarea ; declared attributes {"maxlength": "200"}
- `#add` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

### Output feedback

The fixture expects 2026-12-23 at `#entries small:first-child`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard check

Removal recreates row buttons without explicitly restoring focus. Use unique numeric Remove N accessible name and persistent Undo. Compare count/date ordering rather than relying on status.

Static inspection does not establish current assistive-technology results.
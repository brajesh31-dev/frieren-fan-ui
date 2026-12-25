# Guild Notices: keyboard and feedback review

Favorite buttons name notice and aria-pressed; native filter fields and count communicate state.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Search map, toggle Favorite Village map, Clear filters, enable favorites; summary1 NOTICES. Toggle favorite again to see zero while filter active.

### Control inventory

- `#query` — input search; declared attributes {"type": "search"}
- `#category` — select ; options All, Travel, Library
- `#favorites` — input checkbox; declared attributes {"type": "checkbox"}
- `#clear` — button ; declared attributes {}

### Output feedback

The fixture expects 1 NOTICES at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.

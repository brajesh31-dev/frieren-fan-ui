# Trader Inventory: keyboard and feedback review

Each Reserve/Release button names item and disables at zero/max. Native filter labels and text counts; inspect focus after redraw.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Select Paper and stock sort, Map scroll first; reserve it then enable Available to show1 ITEMS. Disable Available and release scroll to restore. Check disabled limits.

### Control inventory

- `#category` — select ; options All, Paper, Fabric
- `#order` — select ; options name, stock
- `#available` — input checkbox; declared attributes {"type": "checkbox"}

### Output feedback

The fixture expects 1 ITEMS at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard check

Reserve/Release rebuilds row buttons and may hide a depleted row entirely with Available-only; inspect next focus and disable filter to reveal the row for release.

Static inspection does not establish current assistive-technology results.
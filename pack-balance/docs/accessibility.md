# Pack Balance: keyboard and feedback review

Native ranges and named actions; textual difference and total accompany SVG balance.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Baseline left3/right2 gives Left +1 tokens. Swap → Right +1; Equalize produces Balanced and horizontal beam. Vary ranges within sample limits.

### Control inventory

- `#a` — input range; declared attributes {"type": "range", "min": "0", "max": "6", "value": "3"}
- `#b` — input range; declared attributes {"type": "range", "min": "0", "max": "6", "value": "2"}
- `#swap` — button ; declared attributes {}
- `#equal` — button ; declared attributes {}

### Output feedback

The fixture expects Right +1 tokens at `#result`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard check

Read both the Left/Right/Balanced label and total token count; the illustrated moving beam is not a focus target. Swap and Equal preserve native button identity while SVG children are replaced.

Static inspection does not establish current assistive-technology results.
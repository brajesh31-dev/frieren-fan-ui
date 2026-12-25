# Journey Calendar: keyboard and feedback review

Native date/range labels and separate departure/arrival text allow validation without calendar illustration.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Baseline 2026-12-28 plus7 yields2027-01-04. Set 2028-03-01 and -1 days to get 2028-02-29. Restore sample returns original values.

### Control inventory

- `#day` — input date; declared attributes {"type": "date", "value": "2026-12-28"}
- `#days` — input range; declared attributes {"type": "range", "min": "-30", "max": "90", "value": "7"}
- `#reset` — button ; declared attributes {}

### Output feedback

The fixture expects 2028-02-29 at `#arrival`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.

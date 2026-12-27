# Supply Shares: keyboard and feedback review

Labeled native ranges and written quotient/remainder, no reliance on decorative diamonds.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Set24 tokens and4 travelers; summary24 ÷ 4 = 6 R 0 and 4 cards. Restore17/3 shows2 remaining. Zero tokens yields zero quotient.

### Control inventory

- `#tokens` — input range; declared attributes {"type": "range", "min": "0", "max": "36", "value": "17"}
- `#people` — input range; declared attributes {"type": "range", "min": "1", "max": "6", "value": "3"}
- `#reset` — button ; declared attributes {}

### Output feedback

The fixture expects 24 ÷ 4 = 6 R 0 at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard check

Use per-traveler numeric label and remainder rather than counting glyphs. Slider changes rebuild illustrative cards only, preserving slider nodes and native keyboard focus.

Static inspection does not establish current assistive-technology results.
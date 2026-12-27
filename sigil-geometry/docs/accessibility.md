# Sigil Geometry: keyboard and feedback review

Range labels and numeric point/step readout, not dependence on line colors.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Set n10 and step4; 10 POINTS · STEP 4 and 10 line nodes. Export SVG contains actual line geometry; change n to5 and see step cap4.

### Control inventory

- `#n` — input range; declared attributes {"type": "range", "min": "5", "max": "12", "value": "7"}
- `#step` — input range; declared attributes {"type": "range", "min": "1", "max": "6", "value": "3"}
- `#save` — button ; declared attributes {}

### Output feedback

The fixture expects 10 POINTS · STEP 4 at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard check

A reduction of point count may clamp actual step below requested slider value; review the effective step summary after keyboard edits. SVG line count is not the count of distinct shapes.

Static inspection does not establish current assistive-technology results.
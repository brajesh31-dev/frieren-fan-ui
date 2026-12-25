# Camp Clock: keyboard and feedback review

Native time and range, explicit normalized HH:MM and day label supplement analog face.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Baseline23:30 +60 gives00:30 next day. Set time00:15 and shift−60; readout23:15 · previous day. Restore sample restores initial values.

### Control inventory

- `#time` — input time; declared attributes {"type": "time", "value": "23:30"}
- `#shift` — input range; declared attributes {"type": "range", "min": "-180", "max": "180", "step": "15", "value": "60"}
- `#reset` — button ; declared attributes {}

### Output feedback

The fixture expects 23:15 · previous day at `#readout`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.

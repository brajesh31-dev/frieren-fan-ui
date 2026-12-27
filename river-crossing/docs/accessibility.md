# River Crossing: keyboard and feedback review

Native time/range labels, departure/wait/arrival explicit text; card highlights chosen model departure.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Baseline15:15 yields16:00 wait45 arrive16:30. Set22:00 and duration45; result Depart 08:00 +1 day · wait 600 min · arrive 08:45 +1 day.

### Control inventory

- `#time` — input time; declared attributes {"type": "time", "value": "15:15"}
- `#duration` — input range; declared attributes {"type": "range", "min": "10", "max": "60", "step": "5", "value": "30"}
- `#reset` — button ; declared attributes {}

### Output feedback

The fixture expects Depart 08:00 +1 day · wait 600 min · arrive 08:45 +1 day at `#result`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard check

Check the field value directly when clearing the native time control; the original runtime leaves previous result and active card visible while empty. Verify recovery with valid input and reset.

Static inspection does not establish current assistive-technology results.
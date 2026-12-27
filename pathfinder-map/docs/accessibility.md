# Pathfinder Map: keyboard and feedback review

Native source/destination selectors and checkbox; route and distance are explicit text, not only highlighted edges.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Baseline Inn→Bridge→Lake→Town is 6 model units. Close the Bridge to change distance to 10; choose Bridge as endpoint while closed to see No route. Reset restores the baseline.

### Control inventory

- `#start` — select ; options Inn, Forest, Bridge, Town, Lake
- `#end` — select ; options Town, Lake, Inn, Forest, Bridge
- `#closed` — input checkbox; declared attributes {"type": "checkbox"}
- `#reset` — button ; declared attributes {}

### Output feedback

The fixture expects DISTANCE 10 at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard check

The route text, including disconnected result, communicates state independent of dashed or colored lines. Native select/checkbox changes rebuild only static SVG nodes; inspect text on closure toggle without relying on color.

Static inspection does not establish current assistive-technology results.
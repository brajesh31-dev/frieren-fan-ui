# Pathfinder Map: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **DISTANCE 10** after the actions below.

1. Click `#closed`.

### Additional manual boundary case

Baseline Inn→Bridge→Lake→Town is 6 model units. Close the Bridge to change distance to 10; choose Bridge as endpoint while closed to see No route. Reset restores the baseline.

Five invented village nodes and six weighted undirected edges form a fixed mathematical story map. The local shortest-distance calculation ignores Bridge edges when the illustrative closure checkbox is selected. A route is text plus highlighted SVG; disconnected result is explicit.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native source/destination selectors and checkbox; route and distance are explicit text, not only highlighted edges.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.

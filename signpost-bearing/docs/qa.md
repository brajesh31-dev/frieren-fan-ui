# Signpost Bearing: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#direction` → **225° · SW** after the actions below.

1. Click `#reverse`.

### Additional manual boundary case

At45° NE select Reverse to225° SW; North resets0 and transform rotate(0 130 130). Try degree359 to see nearest N.

Range0–359 degrees rotates an illustrative SVG arrow; nearest of eight labels calculated by rounding degree/45 modulo8. Reverse adds180 modulo360; North resets0.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native range and action buttons, degree and nearest label are readable text; inspect visual arrow only as secondary representation.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.

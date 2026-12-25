# Flower Sigil: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **9 PETALS · 0°** after the actions below.

1. Value `#count` with value `9`.
2. Value `#width` with value `32`.

### Additional manual boundary case

Set count9, width32; 9 PETALS · 0° and9 ellipse nodes (first rx32). Change angle45 to show new rotation while count unchanged.

Decorative ellipse petals rotate about common center by equal angle increments. Count3–12, width12–42 controls rx, angle0–90 affects base rotation. SVG export serializes actual geometry.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native ranges and numeric readout, no reliance on color contrast for state.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.

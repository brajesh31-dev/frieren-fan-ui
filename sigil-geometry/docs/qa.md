# Sigil Geometry: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **10 POINTS · STEP 4** after the actions below.

1. Value `#n` with value `10`.
2. Value `#step` with value `4`.

### Additional manual boundary case

Set n10 and step4; 10 POINTS · STEP 4 and 10 line nodes. Export SVG contains actual line geometry; change n to5 and see step cap4.

Pure decorative equally spaced vertices on circle, step clamped at n−1. One directed line and point per vertex; duplicates in geometric projection may overlap for some step/count.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Range labels and numeric point/step readout, not dependence on line colors.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.

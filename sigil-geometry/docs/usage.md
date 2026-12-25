# Sigil Geometry: working usage tutorial

Draw a purely decorative radial geometric sigil with selectable point count and step, then export the exact SVG.

Pure decorative equally spaced vertices on circle, step clamped at n−1. One directed line and point per vertex; duplicates in geometric projection may overlap for some step/count.

Set n10 and step4; 10 POINTS · STEP 4 and 10 line nodes. Export SVG contains actual line geometry; change n to5 and see step cap4.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#n` with value `10`.
2. Value `#step` with value `4`.

Expected `#summary` = **10 POINTS · STEP 4**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Local decorative-sigil.svg, no ritual, practical instructions or real map geometry.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).

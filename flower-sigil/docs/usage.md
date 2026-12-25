# Flower Sigil: working usage tutorial

Build an illustrative flower rosette from petal count, aspect and rotation; export the actual decorative SVG.

Decorative ellipse petals rotate about common center by equal angle increments. Count3–12, width12–42 controls rx, angle0–90 affects base rotation. SVG export serializes actual geometry.

Set count9, width32; 9 PETALS · 0° and9 ellipse nodes (first rx32). Change angle45 to show new rotation while count unchanged.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#count` with value `9`.
2. Value `#width` with value `32`.

Expected `#summary` = **9 PETALS · 0°**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Local flower.svg purely decorative rosette, no physical construction, ritual or real botany.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).

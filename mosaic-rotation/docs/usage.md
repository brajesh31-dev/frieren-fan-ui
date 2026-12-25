# Mosaic Rotation: working usage tutorial

Rotate a decorative 3×3 mosaic by 90 degrees, repaint individual cells, and restore the previous operation.

Nine cells use four fixed color indices; initial five noncream. Clockwise rotation remaps positions and preserves color counts. Paint changes selected cell after history snapshot; Undo restores actual prior array.

Rotate and undo: Tile1 gold then sage again. Paint Tile2 cream with default sage, summary6 COLORED. Restore pattern returns initial count5.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#rotate`.
2. Click `#undo`.
3. Named `Tile 2 cream`.

Expected `#summary` = **6 COLORED**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Decorative mosaic model only, no physical fabrication instructions.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).

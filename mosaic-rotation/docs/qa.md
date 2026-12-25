# Mosaic Rotation: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **6 COLORED** after the actions below.

1. Click `#rotate`.
2. Click `#undo`.
3. Named `Tile 2 cream`.

### Additional manual boundary case

Rotate and undo: Tile1 gold then sage again. Paint Tile2 cream with default sage, summary6 COLORED. Restore pattern returns initial count5.

Nine cells use four fixed color indices; initial five noncream. Clockwise rotation remaps positions and preserves color counts. Paint changes selected cell after history snapshot; Undo restores actual prior array.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Each cell named Tile number plus color; native buttons, color select and count complement visual tiles. Verify focus after redraw.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.

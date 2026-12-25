# Mosaic Rotation: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#color` — select ; options 1, 2, 3, 0
- `#rotate` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#mosaic` (div)
- `#status` (p)

## Model and exact expected fixture

Nine cells use four fixed color indices; initial five noncream. Clockwise rotation remaps positions and preserves color counts. Paint changes selected cell after history snapshot; Undo restores actual prior array.

Rotate and undo: Tile1 gold then sage again. Paint Tile2 cream with default sage, summary6 COLORED. Restore pattern returns initial count5.

`#summary` should read 6 COLORED after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Decorative mosaic model only, no physical fabrication instructions.

Accessibility: Each cell named Tile number plus color; native buttons, color select and count complement visual tiles. Verify focus after redraw.

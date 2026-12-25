# Trader Inventory: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#category` — select ; options All, Paper, Fabric
- `#order` — select ; options name, stock
- `#available` — input checkbox; declared attributes {"type": "checkbox"}

- `#summary` (span)
- `#items` (div)
- `#status` (p)

## Model and exact expected fixture

Four fictional stationery records have fixed maximum stock. Filter category and availability, sort by count or name; reserve decrements only available item, release increments only below initial max.

Select Paper and stock sort, Map scroll first; reserve it then enable Available to show1 ITEMS. Disable Available and release scroll to restore. Check disabled limits.

`#summary` should read 1 ITEMS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional inventory only, no purchases or actual merchant action.

Accessibility: Each Reserve/Release button names item and disables at zero/max. Native filter labels and text counts; inspect focus after redraw.

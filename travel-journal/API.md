# Travel Journal: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#day` — input date; declared attributes {"type": "date", "value": "2026-12-23"}
- `#text` — textarea ; declared attributes {"maxlength": "200"}
- `#add` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#entries` (div)
- `#status` (p)

## Model and exact expected fixture

Journal initial id1/date 2026-12-24, new records receive monotonic IDs and trimmed nonempty text. Sorting by ISO date then id; remove history restores exact object with id.

Add default earlier 2026-12-23 memory; sorted first record date is earlier. Remove id2, Undo, export sorted first id2. Blank text or missing date triggers validation.

`#entries small:first-child` should read 2026-12-23 after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local travel-journal.json invented memories only, no private story or data upload.

Accessibility: Native date and text labels; named Remove buttons and text count, Undo disabled when history empty.

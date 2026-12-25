# Guild Notices: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#query` — input search; declared attributes {"type": "search"}
- `#category` — select ; options All, Travel, Library
- `#favorites` — input checkbox; declared attributes {"type": "checkbox"}
- `#clear` — button ; declared attributes {}

- `#summary` (span)
- `#notices` (div)
- `#status` (p)

## Model and exact expected fixture

Four fixed invented catalog items in Travel/Library; search substring case-insensitive, category and favorites filter intersect. Favorite set independent of filters; Clear restores filters only.

Search map, toggle Favorite Village map, Clear filters, enable favorites; summary1 NOTICES. Toggle favorite again to see zero while filter active.

`#summary` should read 1 NOTICES after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). No external postings, inquiry, reservation or network service.

Accessibility: Favorite buttons name notice and aria-pressed; native filter fields and count communicate state.

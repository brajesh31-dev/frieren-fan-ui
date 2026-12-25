# Grimoire Bookmark: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#pages` — input number; declared attributes {"type": "number", "min": "1", "max": "500", "value": "120"}
- `#page` — input range; declared attributes {"type": "range", "min": "0", "max": "120", "value": "45"}
- `#mark` — button ; declared attributes {}
- `#restore` — button ; declared attributes {}

- `#summary` (span)
- `#ribbon` (div)
- `#reading` (span)
- `#meter` (progress)
- `#remaining` (p)
- `#status` (p)

## Model and exact expected fixture

Page count rounded and clamped1–500; page slider max follows total, current page clipped. Save stores page and total within document; Restore recovers both.

Save default page45 of120; move page80; Restore returns45 and37.5% READ. Change total and restore verifies saved total too.

`#summary` should read 37.5% READ after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local session only; no actual file/page reader, persistence or export.

Accessibility: Native controls, explicit pages/remaining/percentage and disabled Restore before saved mark.

# Spellbook Lettering: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#title` — input ; declared attributes {"maxlength": "40", "value": "A page of flowers"}
- `#text` — textarea ; declared attributes {"maxlength": "180"}
- `#size` — input range; declared attributes {"type": "range", "min": "14", "max": "30", "value": "18"}
- `#line` — input range; declared attributes {"type": "range", "min": "10", "max": "22", "value": "15"}
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#paper` (article)
- `#heading` (h2)
- `#body` (p)
- `#status` (p)

## Model and exact expected fixture

Plain original title/text fields update textContent. Size slider sets pixels; line value divided10 sets CSS line-height multiplier. JSON export includes exact normalized size and line.

Set size26 and line20; computed line-height52px. Change title Meadow notes and inspect heading; export reports size26/line2. No arbitrary markup interpreted.

`#heading` should read Meadow notes after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local lettering.json original text/style settings, no actual spell, script or audio.

Accessibility: Native text and range labels, visible typography; inspect actual clipping and contrast rather than assuming font size is certification.

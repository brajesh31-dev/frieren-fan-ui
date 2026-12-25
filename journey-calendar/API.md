# Journey Calendar: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#day` — input date; declared attributes {"type": "date", "value": "2026-12-28"}
- `#days` — input range; declared attributes {"type": "range", "min": "-30", "max": "90", "value": "7"}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#departure` (div)
- `#arrival` (div)
- `#status` (p)

## Model and exact expected fixture

Date string parsed at UTC midnight; whole-day slider adds signed UTC dates, crossing month/year and leap-day boundaries. Missing date announces Choose a date without calculating.

Baseline 2026-12-28 plus7 yields2027-01-04. Set 2028-03-01 and -1 days to get 2028-02-29. Restore sample returns original values.

`#arrival` should read 2028-02-29 after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). No real booking, scheduling service or time-zone forecast.

Accessibility: Native date/range labels and separate departure/arrival text allow validation without calendar illustration.

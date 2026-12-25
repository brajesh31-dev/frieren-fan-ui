# River Crossing: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#time` — input time; declared attributes {"type": "time", "value": "15:15"}
- `#duration` — input range; declared attributes {"type": "range", "min": "10", "max": "60", "step": "5", "value": "30"}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#departures` (div)
- `#result` (p)
- `#status` (p)

## Model and exact expected fixture

Four invented departure minutes 08:00,12:00,16:00,20:00; selects first not earlier than sample time or next-day first. Wait difference and arrival add illustrative duration; formatter labels next day.

Baseline15:15 yields16:00 wait45 arrive16:30. Set22:00 and duration45; result Depart 08:00 +1 day · wait 600 min · arrive 08:45 +1 day.

`#result` should read Depart 08:00 +1 day · wait 600 min · arrive 08:45 +1 day after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Invented timetable arithmetic only, not actual river crossing, ferry schedule or travel safety advice.

Accessibility: Native time/range labels, departure/wait/arrival explicit text; card highlights chosen model departure.

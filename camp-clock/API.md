# Camp Clock: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#time` — input time; declared attributes {"type": "time", "value": "23:30"}
- `#shift` — input range; declared attributes {"type": "range", "min": "-180", "max": "180", "step": "15", "value": "60"}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#ticks` (g)
- `#hour` (line)
- `#minute` (line)
- `#readout` (p)
- `#status` (p)

## Model and exact expected fixture

Time input and signed shift minutes combine; floor division gives previous/next/same day, positive modulo wraps minutes. Analog hands update derived hour/minute angles.

Baseline23:30 +60 gives00:30 next day. Set time00:15 and shift−60; readout23:15 · previous day. Restore sample restores initial values.

`#readout` should read 23:15 · previous day after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional clock arithmetic only, no real alarm, scheduling or time zone advice.

Accessibility: Native time and range, explicit normalized HH:MM and day label supplement analog face.

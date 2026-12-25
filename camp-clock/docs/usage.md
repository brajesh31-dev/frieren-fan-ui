# Camp Clock: working usage tutorial

Shift a simulated fictional camp clock by a selectable time offset and calculate previous or next day wrapping.

Time input and signed shift minutes combine; floor division gives previous/next/same day, positive modulo wraps minutes. Analog hands update derived hour/minute angles.

Baseline23:30 +60 gives00:30 next day. Set time00:15 and shift−60; readout23:15 · previous day. Restore sample restores initial values.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#time` with value `00:15`.
2. Value `#shift` with value `-60`.

Expected `#readout` = **23:15 · previous day**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional clock arithmetic only, no real alarm, scheduling or time zone advice.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).

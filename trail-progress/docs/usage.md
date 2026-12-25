# Trail Progress: working usage tutorial

Move a marker along a fictional polyline by actual proportional segment length and inspect traveled and remaining units.

Five fictional points form four segments; the displayed marker interpolates by cumulative Euclidean length rather than point index. Progress0–100 maps to distance traveled and remaining model units.

Select End to show100% COMPLETE; marker x300 and remaining0.0. Start returns marker y180 and percentage0. Intermediate values follow proportional segment lengths.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#end`.

Expected `#summary` = **100% COMPLETE**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Mathematical polyline only, no real terrain, route planning or physical progress measurement.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).

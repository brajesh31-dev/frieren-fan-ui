# Signpost Bearing: working usage tutorial

Rotate an illustrative compass arrow by degrees and read the corresponding eight-direction label.

Range0–359 degrees rotates an illustrative SVG arrow; nearest of eight labels calculated by rounding degree/45 modulo8. Reverse adds180 modulo360; North resets0.

At45° NE select Reverse to225° SW; North resets0 and transform rotate(0 130 130). Try degree359 to see nearest N.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#reverse`.

Expected `#direction` = **225° · SW**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Decorative signpost model, not real-world heading or navigation.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).

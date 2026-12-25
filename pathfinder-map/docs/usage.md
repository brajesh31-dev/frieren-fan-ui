# Pathfinder Map: working usage tutorial

Find the shortest modeled route between fictional villages, close a bridge, and inspect the changed SVG path and distance.

Five invented village nodes and six weighted undirected edges form a fixed mathematical story map. The local shortest-distance calculation ignores Bridge edges when the illustrative closure checkbox is selected. A route is text plus highlighted SVG; disconnected result is explicit.

Baseline Inn→Bridge→Lake→Town is 6 model units. Close the Bridge to change distance to 10; choose Bridge as endpoint while closed to see No route. Reset restores the baseline.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#closed`.

Expected `#summary` = **DISTANCE 10**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Purely fictional mathematical diagram; no real coordinates, route advice, road closures or navigation.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).

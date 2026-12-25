# Pathfinder Map: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Click `#closed`.

Expected: DISTANCE 10 at `#summary`. Baseline Inn→Bridge→Lake→Town is 6 model units. Close the Bridge to change distance to 10; choose Bridge as endpoint while closed to see No route. Reset restores the baseline.

Native source/destination selectors and checkbox; route and distance are explicit text, not only highlighted edges. Purely fictional mathematical diagram; no real coordinates, route advice, road closures or navigation. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.

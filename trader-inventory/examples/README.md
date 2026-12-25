# Trader Inventory: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Value `#category` with value `Paper`.
2. Value `#order` with value `stock`.
3. Named `Reserve Map scroll`.
4. Click `#available`.

Expected: 1 ITEMS at `#summary`. Select Paper and stock sort, Map scroll first; reserve it then enable Available to show1 ITEMS. Disable Available and release scroll to restore. Check disabled limits.

Each Reserve/Release button names item and disables at zero/max. Native filter labels and text counts; inspect focus after redraw. Fictional inventory only, no purchases or actual merchant action. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.

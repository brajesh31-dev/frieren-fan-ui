# Trader Inventory: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **1 ITEMS** after the actions below.

1. Value `#category` with value `Paper`.
2. Value `#order` with value `stock`.
3. Named `Reserve Map scroll`.
4. Click `#available`.

### Additional manual boundary case

Select Paper and stock sort, Map scroll first; reserve it then enable Available to show1 ITEMS. Disable Available and release scroll to restore. Check disabled limits.

Four fictional stationery records have fixed maximum stock. Filter category and availability, sort by count or name; reserve decrements only available item, release increments only below initial max.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Each Reserve/Release button names item and disables at zero/max. Native filter labels and text counts; inspect focus after redraw.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.

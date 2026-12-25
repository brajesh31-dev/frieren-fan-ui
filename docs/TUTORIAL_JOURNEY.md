# Journey record and fictional desk workshop

These independent practice exercises demonstrate toy mathematical diagrams, signed dates, ordered records, fictional denomination conservation and local identity/history. They are not real directions or expedition, resource or financial planning. Reload before repeating a case.

## Pathfinder Map

Five invented village nodes and six weighted undirected edges form a fixed mathematical story map. The local shortest-distance calculation ignores Bridge edges when the illustrative closure checkbox is selected. A route is text plus highlighted SVG; disconnected result is explicit.

**Practice:** Baseline Inn→Bridge→Lake→Town is 6 model units. Close the Bridge to change distance to 10; choose Bridge as endpoint while closed to see No route. Reset restores the baseline.

**Accessibility:** Native source/destination selectors and checkbox; route and distance are explicit text, not only highlighted edges.

**Boundary:** Purely fictional mathematical diagram; no real coordinates, route advice, road closures or navigation. Review [source guide](../pathfinder-map/README.md), [fixture](../pathfinder-map/examples/scenario.json) and [actual selector contract](../pathfinder-map/API.md).

## Signpost Bearing

Range0–359 degrees rotates an illustrative SVG arrow; nearest of eight labels calculated by rounding degree/45 modulo8. Reverse adds180 modulo360; North resets0.

**Practice:** At45° NE select Reverse to225° SW; North resets0 and transform rotate(0 130 130). Try degree359 to see nearest N.

**Accessibility:** Native range and action buttons, degree and nearest label are readable text; inspect visual arrow only as secondary representation.

**Boundary:** Decorative signpost model, not real-world heading or navigation. Review [source guide](../signpost-bearing/README.md), [fixture](../signpost-bearing/examples/scenario.json) and [actual selector contract](../signpost-bearing/API.md).

## Trail Progress

Five fictional points form four segments; the displayed marker interpolates by cumulative Euclidean length rather than point index. Progress0–100 maps to distance traveled and remaining model units.

**Practice:** Select End to show100% COMPLETE; marker x300 and remaining0.0. Start returns marker y180 and percentage0. Intermediate values follow proportional segment lengths.

**Accessibility:** Native range and endpoint buttons, textual percentage and distance complement drawn marker.

**Boundary:** Mathematical polyline only, no real terrain, route planning or physical progress measurement. Review [source guide](../trail-progress/README.md), [fixture](../trail-progress/examples/scenario.json) and [actual selector contract](../trail-progress/API.md).

## Journey Calendar

Date string parsed at UTC midnight; whole-day slider adds signed UTC dates, crossing month/year and leap-day boundaries. Missing date announces Choose a date without calculating.

**Practice:** Baseline 2026-12-28 plus7 yields2027-01-04. Set 2028-03-01 and -1 days to get 2028-02-29. Restore sample returns original values.

**Accessibility:** Native date/range labels and separate departure/arrival text allow validation without calendar illustration.

**Boundary:** No real booking, scheduling service or time-zone forecast. Review [source guide](../journey-calendar/README.md), [fixture](../journey-calendar/examples/scenario.json) and [actual selector contract](../journey-calendar/API.md).

## Itinerary Order

Four fixed stop records carry their days (2,3,1,4). Adjacent move snapshots order; cumulative offsets recomputed each draw and total remains10. Undo restores previous order, Reset reinstates initial.

**Practice:** Select Later Village to move Forest inn first, preserving10 days; export lists Village second. Undo restores Village first and previous day offsets.

**Accessibility:** Each Earlier/Later button names stop, disables at boundaries; ordered cards provide day ranges. Review keyboard focus after redraw.

**Boundary:** Local itinerary.json fictional records, no real travel plan or booking. Review [source guide](../itinerary-order/README.md), [fixture](../itinerary-order/examples/scenario.json) and [actual selector contract](../itinerary-order/API.md).

## Pack Balance

Independent decorative token counts range0–6; signed difference rotates beam by -4×difference degrees and text identifies larger model side. Swap conserves totals; Equalize copies left to right.

**Practice:** Baseline left3/right2 gives Left +1 tokens. Swap → Right +1; Equalize produces Balanced and horizontal beam. Vary ranges within sample limits.

**Accessibility:** Native ranges and named actions; textual difference and total accompany SVG balance.

**Boundary:** Fictional pack tokens only, not actual weight, packing, load or safety guidance. Review [source guide](../pack-balance/README.md), [fixture](../pack-balance/examples/scenario.json) and [actual selector contract](../pack-balance/API.md).

## Supply Shares

Whole number tokens0–36 divided by travelers1–6; each receives floor(n/k), remainder n mod k. Rendered token counts correspond to quotient and unallocated remainder.

**Practice:** Set24 tokens and4 travelers; summary24 ÷ 4 = 6 R 0 and 4 cards. Restore17/3 shows2 remaining. Zero tokens yields zero quotient.

**Accessibility:** Labeled native ranges and written quotient/remainder, no reliance on decorative diamonds.

**Boundary:** Abstract paper-token arithmetic only, no survival, nutrition or actual resource allocation. Review [source guide](../supply-shares/README.md), [fixture](../supply-shares/examples/scenario.json) and [actual selector contract](../supply-shares/API.md).

## Coin Purse

Denomination counts [2,1,2] for points1,5,10 give27. Per-denomination count capped12. Exchange consumes one ten, adds two fives, conserves points and increases coin count by one.

**Practice:** Click Exchange ten for two fives to retain27 points and reach6 COINS. Empty purse clears counts and disables exchange; observe +/- disabled boundaries.

**Accessibility:** Native value-specific increment/decrement buttons, visible counts and total. Exchange disables if impossible or fives would exceed cap.

**Boundary:** Fictional model points only, no currency, payment, market or financial advice. Review [source guide](../coin-purse/README.md), [fixture](../coin-purse/examples/scenario.json) and [actual selector contract](../coin-purse/API.md).

## Trader Inventory

Four fictional stationery records have fixed maximum stock. Filter category and availability, sort by count or name; reserve decrements only available item, release increments only below initial max.

**Practice:** Select Paper and stock sort, Map scroll first; reserve it then enable Available to show1 ITEMS. Disable Available and release scroll to restore. Check disabled limits.

**Accessibility:** Each Reserve/Release button names item and disables at zero/max. Native filter labels and text counts; inspect focus after redraw.

**Boundary:** Fictional inventory only, no purchases or actual merchant action. Review [source guide](../trader-inventory/README.md), [fixture](../trader-inventory/examples/scenario.json) and [actual selector contract](../trader-inventory/API.md).

## Travel Journal

Journal initial id1/date 2026-12-24, new records receive monotonic IDs and trimmed nonempty text. Sorting by ISO date then id; remove history restores exact object with id.

**Practice:** Add default earlier 2026-12-23 memory; sorted first record date is earlier. Remove id2, Undo, export sorted first id2. Blank text or missing date triggers validation.

**Accessibility:** Native date and text labels; named Remove buttons and text count, Undo disabled when history empty.

**Boundary:** Local travel-journal.json invented memories only, no private story or data upload. Review [source guide](../travel-journal/README.md), [fixture](../travel-journal/examples/scenario.json) and [actual selector contract](../travel-journal/API.md).

# Frieren Fan UI — Quiet Journey Journal

![Original unofficial illustrated peaceful journey cover](art/journey-cover.webp)

**27 independently functioning browser controls · 25 original chapters preserved · 2 new native Web Components · no runtime dependencies**

[Live gallery](https://brajesh31-dev.github.io/frieren-fan-ui/) · [Source repository](https://github.com/brajesh31-dev/frieren-fan-ui) · [Original repository seasonal reference](https://www.animetrending.com/ata/seasonal/winners/winter-2026)

This unofficial collection presents a quiet journey journal: sage print borders, mist-blue geometry, warm parchment, gold registration marks, and original generated scenes of peaceful fictional travel. Five chapter groups organize Journey maps, Journey records, Expedition desk, Spellbook studio and Puzzle trail. Decorative mathematical diagrams and local stationery record state without relying on the illustration as an interactive substitute. The controls run independently as native HTML, CSS and JavaScript. Every sample is an invented local model, not actual navigation, survival, medical, astronomical or lodging advice.

The underlying anime property and character names remain with their rights holders. The MIT license covers the original software only, not fan-inspired illustration or underlying IP. Neither this repository nor its package names implies affiliation or endorsement.

## Contents

- [Expansion edition: two new reusable chapters](#expansion-edition-two-new-reusable-chapters)
- [Explore the quiet journey journal](#explore-the-quiet-journey-journal)
- [Run locally and integrate](#run-locally-and-integrate)
- [Component catalog](#component-catalog)
- [Native worked recipes](#native-worked-recipes)
- [Verified strict v0.3.0 edition](#verified-strict-v030-edition)
- [Practical integration and state ownership](#practical-integration-and-state-ownership)
- [Architecture and verification](#architecture-and-verification)
- [Accessibility and design](#accessibility-and-design)
- [Security and release boundaries](#security-and-release-boundaries)
- [Search discovery and verified deployment](#search-discovery-and-verified-deployment)
- [Developer documentation](#developer-documentation)

## Expansion edition: two new reusable chapters

The published v0.2.0 edition preserves every original chapter and adds two independent native custom elements. [Trail Weave](trail-weave/README.md) enables manually selecting connected graph stops on original vector cartography, validates unique paths and a budget, and supports undo/reset. [Moonlit Panel Compare](moonlit-panel-compare/README.md) uses a native range and direct pointer drag to control an actual clip boundary between original vector impressions. Both expose typed APIs, namespaced shadow parts, two-instance examples, and model/browser tests. These original authored SVG-bearing runtimes and historical public package versions remain preserved, but both are held entirely source-only for proposed strict v0.3.0 distribution.

The [v0.2.0 code-only release](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.2.0) and [registry publication](https://github.com/brajesh31-dev/frieren-fan-ui/actions/runs/51769650481) succeeded. Both new independent packages are v0.1.0; the umbrella covering all 27 controls is v0.2.0. All 28 package names are visible in the [public package listing](https://github.com/brajesh31-dev?tab=packages&visibility=public&q=frieren-). The existing 25 individual registry versions remain v0.1.0 and were not overwritten. For the immutable historical v0.1.0/v0.2.0 edition only, install with an authorized GitHub Packages registry session:

```sh
npm install @brajesh31-dev/frieren-trail-weave@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
npm install @brajesh31-dev/frieren-moonlit-panel-compare@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
npm install @brajesh31-dev/frieren-fan-ui@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The release plan stages all current archives for verification but selects only the three new package versions for publication; v0.2.0 release assets include those three code-only archives plus SHA256SUMS and packages.json. The original 26 published v0.1.0 artifacts remain immutable.

## Explore the quiet journey journal

![Original illustrated travel journal scene](travel-journal/assets/travel-journal.webp)

Begin with **Travel Journal**, an illustrated notebook that makes state and local export visible. The existing sample memory is dated December 24. Add the earlier December 23 memory, and the cards sort chronologically rather than by insertion order. Remove that memory and Undo restores the same record ID and original text. Export returns the sorted record list as local JSON; no account, network sync or service is involved. Empty date and text are rejected rather than creating an empty record. This model demonstrates stable identity, order and reversible local changes.

The gallery now groups 27 independent models, retaining the 25 original chapters and adding two native, reusable scene-integrated controls. Compare Itinerary Order, which preserves four fixed stop records while changing array order and cumulative offsets; Grimoire Bookmark, which restores a page and page-count pair within a document; and Coin Purse, where an abstract denomination exchange conserves total points. The visual language of letterpress borders and gentle gold accents carries through the stationery examples. The SVG geometry controls draw original decorative models and allow inspecting numerical values and patterns; they are not instructions for physical travel, astronomy or practical operations. Browse the real category buttons, search, count and same-origin preview, or use the independent folder directly. Each component has its own state and original runtime.

The earlier 26 original generated illustrations remain intact; the two new components add original authored local SVG cartography and a paired inn scene. Original illustrations frame the live model but never act as input validation. The source is intended for learning local state, native form behavior, selection, arithmetic, constraint handling, SVG geometry, and explicit local export. Numerical examples are fictional date, token and geometry models; they are not actual routes, bearings, travel safety, survival resource plans, astronomy or financial advice.

## Run locally and integrate

Clone the public repository or download its source archive. To use executable embedding examples, run a local static server restricted to loopback:

```sh
git clone https://github.com/brajesh31-dev/frieren-fan-ui.git
cd frieren-fan-ui
python3 -m http.server 8080 --bind 127.0.0.1
```

Open http://127.0.0.1:8080/ and select a chapter. Standalone component HTML can also be opened from disk. Fixture-backed examples need same-origin HTTP to load the local scenario JSON. Press Run sample when Ready appears; it applies native events into the actual component iframe and checks the specified live model. Reload panel before repeating. Each independent component provides a local operating guide, state contract, keyboard review, integration directions, design token inventory, QA check, API selector documentation and troubleshooting case.

Illustrated source packages are private npm manifests to avoid accidental registry publication. Pack and install a local archive using:

```sh
npm pack . --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-frieren-fan-ui-0.2.0.tgz --ignore-scripts
```

Historical published v0.2.0 substitutes neutral SVG decoration for fan WebP, includes HTML and retains original software vector art and license exclusions. Its offline verification is historical, not strict v0.3.0 evidence. Install the [public umbrella package](https://github.com/users/brajesh31-dev/packages/npm/package/frieren-fan-ui) with your authorized GitHub Packages registry session:

```sh
npm install @brajesh31-dev/frieren-fan-ui@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

All 25 standalone controls and one umbrella were published and integrity-verified at v0.1.0 in the [successful registry publishing run](https://github.com/brajesh31-dev/frieren-fan-ui/actions/runs/51764833081); public visibility was independently confirmed. The original 25 independent controls retain their exact v0.1.0 install commands and local guides. The two new public packages are linked in the expansion section. The [original verified release](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.1.0) and [v0.2.0 incremental release](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.2.0) contain neutral tarballs and checksums; GitHub's automatic source archives remain illustrated source, not code-only distributions. Public npm staging remains deferred; historical package commands are not proof of strict v0.3.0 availability.

## Component catalog

| Chapter | Standalone control | Worked fixture output |
| --- | --- | --- |
| Journey maps | [Pathfinder Map](pathfinder-map/index.html) | DISTANCE 10 |
| Journey maps | [Signpost Bearing](signpost-bearing/index.html) | 225° · SW |
| Journey maps | [Trail Progress](trail-progress/index.html) | 100% COMPLETE |
| Journey records | [Journey Calendar](journey-calendar/index.html) | 2028-02-29 |
| Journey records | [Itinerary Order](itinerary-order/index.html) | Forest inn |
| Expedition desk | [Pack Balance](pack-balance/index.html) | Right +1 tokens |
| Expedition desk | [Supply Shares](supply-shares/index.html) | 24 ÷ 4 = 6 R 0 |
| Expedition desk | [Coin Purse](coin-purse/index.html) | 6 COINS |
| Expedition desk | [Trader Inventory](trader-inventory/index.html) | 1 ITEMS |
| Journey records | [Travel Journal](travel-journal/index.html) | 2026-12-23 |
| Spellbook studio | [Sigil Geometry](sigil-geometry/index.html) | 10 POINTS · STEP 4 |
| Spellbook studio | [Ink Blender](ink-blender/index.html) | #808080 |
| Spellbook studio | [Mosaic Rotation](mosaic-rotation/index.html) | 6 COLORED |
| Spellbook studio | [Star Links](star-links/index.html) | 1 LINKS |
| Spellbook studio | [Lunar Page](lunar-page/index.html) | 100.0% illuminated |
| Journey records | [Memory Years](memory-years/index.html) | 20 years between memories |
| Journey records | [Guild Notices](guild-notices/index.html) | 1 NOTICES |
| Expedition desk | [Inn Night Math](inn-night-math/index.html) | 144 points |
| Journey records | [Grimoire Bookmark](grimoire-bookmark/index.html) | 37.5% READ |
| Journey records | [Letter Sort](letter-sort/index.html) | 1/4 FILED |
| Spellbook studio | [Flower Sigil](flower-sigil/index.html) | 9 PETALS · 0° |
| Journey records | [Camp Clock](camp-clock/index.html) | 23:15 · previous day |
| Spellbook studio | [Spellbook Lettering](spellbook-lettering/index.html) | Meadow notes |
| Puzzle trail | [Memory Pairs](memory-pairs/index.html) | 1/4 pairs · 1 attempts |
| Journey maps | [River Crossing](river-crossing/index.html) | Depart 08:00 +1 day · wait 600 min · arrive 08:45 +1 day |
| Journey maps (native custom element) | [Trail Weave](trail-weave/index.html) | first distance 8, independent 0 |
| Spellbook studio (native custom element) | [Moonlit Panel Compare](moonlit-panel-compare/index.html) | first position 100, independent 75 |


Each entry below links the illustration, actual standalone implementation, source-specific state/accessibility guide and executable example. Expected fixture outcomes come from the actual source and existing browser assertions; static checks alone do not establish browser passing status. The v0.1.0 per-panel install commands refer to immutable historical releases, not the proposed strict v0.3.0. The two new native chapter guides remain linked in the expansion section.

### Journey maps

#### Pathfinder Map

<img src="pathfinder-map/assets/pathfinder-map.webp" width="225" alt="Original unofficial Pathfinder Map journey scene">

Find the shortest modeled route between fictional villages, close a bridge, and inspect the changed SVG path and distance. Five invented village nodes and six weighted undirected edges form a fixed mathematical story map. The local shortest-distance calculation ignores Bridge edges when the illustrative closure checkbox is selected. A route is text plus highlighted SVG; disconnected result is explicit. Baseline Inn→Bridge→Lake→Town is 6 model units. Close the Bridge to change distance to 10; choose Bridge as endpoint while closed to see No route. Reset restores the baseline. Expected representative result: **DISTANCE 10**. Purely fictional mathematical diagram; no real coordinates, route advice, road closures or navigation.

[Standalone](pathfinder-map/index.html) · [Complete guide](pathfinder-map/README.md) · [Example](pathfinder-map/examples/index.html) · [API](pathfinder-map/API.md)

`npm install @brajesh31-dev/frieren-pathfinder-map@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Signpost Bearing

<img src="signpost-bearing/assets/signpost-bearing.webp" width="225" alt="Original unofficial Signpost Bearing journey scene">

Rotate an illustrative compass arrow by degrees and read the corresponding eight-direction label. Range0–359 degrees rotates an illustrative SVG arrow; nearest of eight labels calculated by rounding degree/45 modulo8. Reverse adds180 modulo360; North resets0. At45° NE select Reverse to225° SW; North resets0 and transform rotate(0 130 130). Try degree359 to see nearest N. Expected representative result: **225° · SW**. Decorative signpost model, not real-world heading or navigation.

[Standalone](signpost-bearing/index.html) · [Complete guide](signpost-bearing/README.md) · [Example](signpost-bearing/examples/index.html) · [API](signpost-bearing/API.md)

`npm install @brajesh31-dev/frieren-signpost-bearing@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Trail Progress

<img src="trail-progress/assets/trail-progress.webp" width="225" alt="Original unofficial Trail Progress journey scene">

Move a marker along a fictional polyline by actual proportional segment length and inspect traveled and remaining units. Five fictional points form four segments; the displayed marker interpolates by cumulative Euclidean length rather than point index. Progress0–100 maps to distance traveled and remaining model units. Select End to show100% COMPLETE; marker x300 and remaining0.0. Start returns marker y180 and percentage0. Intermediate values follow proportional segment lengths. Expected representative result: **100% COMPLETE**. Mathematical polyline only, no real terrain, route planning or physical progress measurement.

[Standalone](trail-progress/index.html) · [Complete guide](trail-progress/README.md) · [Example](trail-progress/examples/index.html) · [API](trail-progress/API.md)

`npm install @brajesh31-dev/frieren-trail-progress@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### River Crossing

<img src="river-crossing/assets/river-crossing.webp" width="225" alt="Original unofficial River Crossing journey scene">

Find the next fictional ferry departure in a model timetable and calculate the wait and arrival, wrapping correctly at midnight. Four invented departure minutes 08:00,12:00,16:00,20:00; selects first not earlier than sample time or next-day first. Wait difference and arrival add illustrative duration; formatter labels next day. Baseline15:15 yields16:00 wait45 arrive16:30. Set22:00 and duration45; result Depart 08:00 +1 day · wait 600 min · arrive 08:45 +1 day. Expected representative result: **Depart 08:00 +1 day · wait 600 min · arrive 08:45 +1 day**. Invented timetable arithmetic only, not actual river crossing, ferry schedule or travel safety advice.

[Standalone](river-crossing/index.html) · [Complete guide](river-crossing/README.md) · [Example](river-crossing/examples/index.html) · [API](river-crossing/API.md)

`npm install @brajesh31-dev/frieren-river-crossing@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

### Journey records

#### Journey Calendar

<img src="journey-calendar/assets/journey-calendar.webp" width="225" alt="Original unofficial Journey Calendar journey scene">

Calculate fictional arrival dates by adding or subtracting whole days from a chosen departure, including month and year changes. Date string parsed at UTC midnight; whole-day slider adds signed UTC dates, crossing month/year and leap-day boundaries. Missing date announces Choose a date without calculating. Baseline 2026-12-28 plus7 yields2027-01-04. Set 2028-03-01 and -1 days to get 2028-02-29. Restore sample returns original values. Expected representative result: **2028-02-29**. No real booking, scheduling service or time-zone forecast.

[Standalone](journey-calendar/index.html) · [Complete guide](journey-calendar/README.md) · [Example](journey-calendar/examples/index.html) · [API](journey-calendar/API.md)

`npm install @brajesh31-dev/frieren-journey-calendar@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Itinerary Order

<img src="itinerary-order/assets/itinerary-order.webp" width="225" alt="Original unofficial Itinerary Order journey scene">

Arrange fictional itinerary cards using explicit earlier/later controls, recalculate arrival offsets and undo reorders. Four fixed stop records carry their days (2,3,1,4). Adjacent move snapshots order; cumulative offsets recomputed each draw and total remains10. Undo restores previous order, Reset reinstates initial. Select Later Village to move Forest inn first, preserving10 days; export lists Village second. Undo restores Village first and previous day offsets. Expected representative result: **Forest inn**. Local itinerary.json fictional records, no real travel plan or booking.

[Standalone](itinerary-order/index.html) · [Complete guide](itinerary-order/README.md) · [Example](itinerary-order/examples/index.html) · [API](itinerary-order/API.md)

`npm install @brajesh31-dev/frieren-itinerary-order@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Travel Journal

<img src="travel-journal/assets/travel-journal.webp" width="225" alt="Original unofficial Travel Journal journey scene">

Log fictional diary entries with chosen dates, sort them chronologically and undo a removed record; export the actual journal. Journal initial id1/date 2026-12-24, new records receive monotonic IDs and trimmed nonempty text. Sorting by ISO date then id; remove history restores exact object with id. Add default earlier 2026-12-23 memory; sorted first record date is earlier. Remove id2, Undo, export sorted first id2. Blank text or missing date triggers validation. Expected representative result: **2026-12-23**. Local travel-journal.json invented memories only, no private story or data upload.

[Standalone](travel-journal/index.html) · [Complete guide](travel-journal/README.md) · [Example](travel-journal/examples/index.html) · [API](travel-journal/API.md)

`npm install @brajesh31-dev/frieren-travel-journal@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Memory Years

<img src="memory-years/assets/memory-years.webp" width="225" alt="Original unofficial Memory Years journey scene">

Place invented journey events on a relative timeline, filter by era and compare the exact elapsed years. Four invented timeline events at relative years -32,-12,+4,+9. Era filter controls card visibility but does not alter comparison choices. Elapsed span uses absolute difference. Default Meadow/Lake41 years. Select Earlier to display two cards, then second Village for20 years. Flip selections same absolute span. Expected representative result: **20 years between memories**. Fictional timeline only; no actual biography or historical claim.

[Standalone](memory-years/index.html) · [Complete guide](memory-years/README.md) · [Example](memory-years/examples/index.html) · [API](memory-years/API.md)

`npm install @brajesh31-dev/frieren-memory-years@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Guild Notices

<img src="guild-notices/assets/guild-notices.webp" width="225" alt="Original unofficial Guild Notices journey scene">

Search a fictional guild notice catalog, make a notice a favorite, and filter the resulting favorites without external actions. Four fixed invented catalog items in Travel/Library; search substring case-insensitive, category and favorites filter intersect. Favorite set independent of filters; Clear restores filters only. Search map, toggle Favorite Village map, Clear filters, enable favorites; summary1 NOTICES. Toggle favorite again to see zero while filter active. Expected representative result: **1 NOTICES**. No external postings, inquiry, reservation or network service.

[Standalone](guild-notices/index.html) · [Complete guide](guild-notices/README.md) · [Example](guild-notices/examples/index.html) · [API](guild-notices/API.md)

`npm install @brajesh31-dev/frieren-guild-notices@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Grimoire Bookmark

<img src="grimoire-bookmark/assets/grimoire-bookmark.webp" width="225" alt="Original unofficial Grimoire Bookmark journey scene">

Move a model ribbon through a fictional book, save a reading location and restore it within the browsing session. Page count rounded and clamped1–500; page slider max follows total, current page clipped. Save stores page and total within document; Restore recovers both. Save default page45 of120; move page80; Restore returns45 and37.5% READ. Change total and restore verifies saved total too. Expected representative result: **37.5% READ**. Local session only; no actual file/page reader, persistence or export.

[Standalone](grimoire-bookmark/index.html) · [Complete guide](grimoire-bookmark/README.md) · [Example](grimoire-bookmark/examples/index.html) · [API](grimoire-bookmark/API.md)

`npm install @brajesh31-dev/frieren-grimoire-bookmark@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Letter Sort

<img src="letter-sort/assets/letter-sort.webp" width="225" alt="Original unofficial Letter Sort journey scene">

Sort invented correspondence by destination, see per-destination counts, and undo the most recent filing operation. Four invented correspondence labels, three destinations plus Unfiled derived for absent record. Filing same letter to same destination is a no-op; otherwise snapshot then update; Undo restores previous mapping. File default Meadow note to North, then Archive; count remains1/4 FILED and card moves to Archive. Undo returns to North without duplicate. Expected representative result: **1/4 FILED**. No actual mail contact or external message; invented records only.

[Standalone](letter-sort/index.html) · [Complete guide](letter-sort/README.md) · [Example](letter-sort/examples/index.html) · [API](letter-sort/API.md)

`npm install @brajesh31-dev/frieren-letter-sort@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Camp Clock

<img src="camp-clock/assets/camp-clock.webp" width="225" alt="Original unofficial Camp Clock journey scene">

Shift a simulated fictional camp clock by a selectable time offset and calculate previous or next day wrapping. Time input and signed shift minutes combine; floor division gives previous/next/same day, positive modulo wraps minutes. Analog hands update derived hour/minute angles. Baseline23:30 +60 gives00:30 next day. Set time00:15 and shift−60; readout23:15 · previous day. Restore sample restores initial values. Expected representative result: **23:15 · previous day**. Fictional clock arithmetic only, no real alarm, scheduling or time zone advice.

[Standalone](camp-clock/index.html) · [Complete guide](camp-clock/README.md) · [Example](camp-clock/examples/index.html) · [API](camp-clock/API.md)

`npm install @brajesh31-dev/frieren-camp-clock@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

### Expedition desk

#### Pack Balance

<img src="pack-balance/assets/pack-balance.webp" width="225" alt="Original unofficial Pack Balance journey scene">

Assign fictional pack tokens within separate capacity limits and compare weights using a live two-pan balance model; no real packing guidance. Independent decorative token counts range0–6; signed difference rotates beam by -4×difference degrees and text identifies larger model side. Swap conserves totals; Equalize copies left to right. Baseline left3/right2 gives Left +1 tokens. Swap → Right +1; Equalize produces Balanced and horizontal beam. Vary ranges within sample limits. Expected representative result: **Right +1 tokens**. Fictional pack tokens only, not actual weight, packing, load or safety guidance.

[Standalone](pack-balance/index.html) · [Complete guide](pack-balance/README.md) · [Example](pack-balance/examples/index.html) · [API](pack-balance/API.md)

`npm install @brajesh31-dev/frieren-pack-balance@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Supply Shares

<img src="supply-shares/assets/supply-shares.webp" width="225" alt="Original unofficial Supply Shares journey scene">

Divide fictional paper supply tokens equally between a selected number of travelers and show indivisible remainders. Whole number tokens0–36 divided by travelers1–6; each receives floor(n/k), remainder n mod k. Rendered token counts correspond to quotient and unallocated remainder. Set24 tokens and4 travelers; summary24 ÷ 4 = 6 R 0 and 4 cards. Restore17/3 shows2 remaining. Zero tokens yields zero quotient. Expected representative result: **24 ÷ 4 = 6 R 0**. Abstract paper-token arithmetic only, no survival, nutrition or actual resource allocation.

[Standalone](supply-shares/index.html) · [Complete guide](supply-shares/README.md) · [Example](supply-shares/examples/index.html) · [API](supply-shares/API.md)

`npm install @brajesh31-dev/frieren-supply-shares@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Coin Purse

<img src="coin-purse/assets/coin-purse.webp" width="225" alt="Original unofficial Coin Purse journey scene">

Calculate fictional currency from denominations of 1, 5 and 10 model points and break a ten-token coin into two fives without changing total. Denomination counts [2,1,2] for points1,5,10 give27. Per-denomination count capped12. Exchange consumes one ten, adds two fives, conserves points and increases coin count by one. Click Exchange ten for two fives to retain27 points and reach6 COINS. Empty purse clears counts and disables exchange; observe +/- disabled boundaries. Expected representative result: **6 COINS**. Fictional model points only, no currency, payment, market or financial advice.

[Standalone](coin-purse/index.html) · [Complete guide](coin-purse/README.md) · [Example](coin-purse/examples/index.html) · [API](coin-purse/API.md)

`npm install @brajesh31-dev/frieren-coin-purse@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Trader Inventory

<img src="trader-inventory/assets/trader-inventory.webp" width="225" alt="Original unofficial Trader Inventory journey scene">

Filter fictional hand-carried inventory by item category, sort by count, and reserve or release a unit without negative stock. Four fictional stationery records have fixed maximum stock. Filter category and availability, sort by count or name; reserve decrements only available item, release increments only below initial max. Select Paper and stock sort, Map scroll first; reserve it then enable Available to show1 ITEMS. Disable Available and release scroll to restore. Check disabled limits. Expected representative result: **1 ITEMS**. Fictional inventory only, no purchases or actual merchant action.

[Standalone](trader-inventory/index.html) · [Complete guide](trader-inventory/README.md) · [Example](trader-inventory/examples/index.html) · [API](trader-inventory/API.md)

`npm install @brajesh31-dev/frieren-trader-inventory@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Inn Night Math

<img src="inn-night-math/assets/inn-night-math.webp" width="225" alt="Original unofficial Inn Night Math journey scene">

Estimate purely fictional lodging cost from nights, room rate and room count using model points; display a clear subtotal. Hypothetical points subtotal nights×rooms×rate. Range nights1–14, rooms1–4, rate fixed 12/18/25. Rows expose all factors; export exact numeric inputs. Set nights4 and rate18 with2 rooms; total144 points. Compare base72, change room count to see proportional difference. Expected representative result: **144 points**. Local inn-estimate.json fictional arithmetic, not actual hotel quote, booking or financial advice.

[Standalone](inn-night-math/index.html) · [Complete guide](inn-night-math/README.md) · [Example](inn-night-math/examples/index.html) · [API](inn-night-math/API.md)

`npm install @brajesh31-dev/frieren-inn-night-math@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

### Spellbook studio

#### Sigil Geometry

<img src="sigil-geometry/assets/sigil-geometry.webp" width="225" alt="Original unofficial Sigil Geometry journey scene">

Draw a purely decorative radial geometric sigil with selectable point count and step, then export the exact SVG. Pure decorative equally spaced vertices on circle, step clamped at n−1. One directed line and point per vertex; duplicates in geometric projection may overlap for some step/count. Set n10 and step4; 10 POINTS · STEP 4 and 10 line nodes. Export SVG contains actual line geometry; change n to5 and see step cap4. Expected representative result: **10 POINTS · STEP 4**. Local decorative-sigil.svg, no ritual, practical instructions or real map geometry.

[Standalone](sigil-geometry/index.html) · [Complete guide](sigil-geometry/README.md) · [Example](sigil-geometry/examples/index.html) · [API](sigil-geometry/API.md)

`npm install @brajesh31-dev/frieren-sigil-geometry@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Ink Blender

<img src="ink-blender/assets/ink-blender.webp" width="225" alt="Original unofficial Ink Blender journey scene">

Blend two digital ink values in true RGB interpolation and export the resulting color value as a swatch record. Two hex digital inks decoded to RGB channels; ratio0–100 linearly interpolates each encoded channel then rounds to nearest integer. Swap reverses inks and complements ratio; mathematically equivalent interpolation is intended, but floating-point half-rounding ties can produce a one-unit channel difference. Set black, white, ratio50; display #808080. Swap maintains equivalent mix; export JSON mix lowercase #808080. Check ratio endpoints exactly match input colors. Expected representative result: **#808080**. Local ink-blend.json; digital RGB model, not paint chemistry or product advice.

[Standalone](ink-blender/index.html) · [Complete guide](ink-blender/README.md) · [Example](ink-blender/examples/index.html) · [API](ink-blender/API.md)

`npm install @brajesh31-dev/frieren-ink-blender@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Mosaic Rotation

<img src="mosaic-rotation/assets/mosaic-rotation.webp" width="225" alt="Original unofficial Mosaic Rotation journey scene">

Rotate a decorative 3×3 mosaic by 90 degrees, repaint individual cells, and restore the previous operation. Nine cells use four fixed color indices; initial five noncream. Clockwise rotation remaps positions and preserves color counts. Paint changes selected cell after history snapshot; Undo restores actual prior array. Rotate and undo: Tile1 gold then sage again. Paint Tile2 cream with default sage, summary6 COLORED. Restore pattern returns initial count5. Expected representative result: **6 COLORED**. Decorative mosaic model only, no physical fabrication instructions.

[Standalone](mosaic-rotation/index.html) · [Complete guide](mosaic-rotation/README.md) · [Example](mosaic-rotation/examples/index.html) · [API](mosaic-rotation/API.md)

`npm install @brajesh31-dev/frieren-mosaic-rotation@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Star Links

<img src="star-links/assets/star-links.webp" width="225" alt="Original unofficial Star Links journey scene">

Connect named fictional stars, reject duplicate or self-links, undo the last connection and export a decorative constellation diagram. Five fictional labeled points; connection stores unordered logical pair and rejects self-pair or duplicates in either direction. Undo removes last pair; SVG lines derived from list. Connect default A/B once to1 LINKS, repeat to receive new-pair prompt without increment. Undo returns zero. Swap endpoints and check duplicate rejection separately. Expected representative result: **1 LINKS**. Local constellation.svg purely fictional pattern, no astronomical prediction or navigation.

[Standalone](star-links/index.html) · [Complete guide](star-links/README.md) · [Example](star-links/examples/index.html) · [API](star-links/API.md)

`npm install @brajesh31-dev/frieren-star-links@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Lunar Page

<img src="lunar-page/assets/lunar-page.webp" width="225" alt="Original unofficial Lunar Page journey scene">

Explore normalized lunar-cycle illumination using an actual cosine model and changing visible geometry; not an astronomical forecast. Normalized phase0–1 uses cosine f=(1−cos(2πp))/2. At phase0/100 unlit shape, 50 full circle, intermediate decorative arcs. Text reports percent with one decimal. Activate Full to show100.0% illuminated, New to0.0 and empty light path. Quarter is50.0. Fixed phase actions are native named buttons. Expected representative result: **100.0% illuminated**. Abstract cosine demonstration, not current moon phase, astronomy forecast or real navigation.

[Standalone](lunar-page/index.html) · [Complete guide](lunar-page/README.md) · [Example](lunar-page/examples/index.html) · [API](lunar-page/API.md)

`npm install @brajesh31-dev/frieren-lunar-page@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Flower Sigil

<img src="flower-sigil/assets/flower-sigil.webp" width="225" alt="Original unofficial Flower Sigil journey scene">

Build an illustrative flower rosette from petal count, aspect and rotation; export the actual decorative SVG. Decorative ellipse petals rotate about common center by equal angle increments. Count3–12, width12–42 controls rx, angle0–90 affects base rotation. SVG export serializes actual geometry. Set count9, width32; 9 PETALS · 0° and9 ellipse nodes (first rx32). Change angle45 to show new rotation while count unchanged. Expected representative result: **9 PETALS · 0°**. Local flower.svg purely decorative rosette, no physical construction, ritual or real botany.

[Standalone](flower-sigil/index.html) · [Complete guide](flower-sigil/README.md) · [Example](flower-sigil/examples/index.html) · [API](flower-sigil/API.md)

`npm install @brajesh31-dev/frieren-flower-sigil@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

#### Spellbook Lettering

<img src="spellbook-lettering/assets/spellbook-lettering.webp" width="225" alt="Original unofficial Spellbook Lettering journey scene">

Compose a purely fictional spellbook page with live text size and line spacing; export the exact styling parameters. Plain original title/text fields update textContent. Size slider sets pixels; line value divided10 sets CSS line-height multiplier. JSON export includes exact normalized size and line. Set size26 and line20; computed line-height52px. Change title Meadow notes and inspect heading; export reports size26/line2. No arbitrary markup interpreted. Expected representative result: **Meadow notes**. Local lettering.json original text/style settings, no actual spell, script or audio.

[Standalone](spellbook-lettering/index.html) · [Complete guide](spellbook-lettering/README.md) · [Example](spellbook-lettering/examples/index.html) · [API](spellbook-lettering/API.md)

`npm install @brajesh31-dev/frieren-spellbook-lettering@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

### Puzzle trail

#### Memory Pairs

<img src="memory-pairs/assets/memory-pairs.webp" width="225" alt="Original unofficial Memory Pairs journey scene">

Reveal matching fictional travel souvenirs, count attempts and keep matched cards; reset the fixed model board. Eight fixed cards form four pairs. Two open cards produce one attempt; matching clears open state and persists matched indexes. Mismatch freezes further reveals until Close mismatched pair. Activate Card1 then Card4 (Leaf pair), result1/4 pairs · 1 attempts. Reveal mismatched Card2/3, close and inspect controls reenabled; reset restores zero. Expected representative result: **1/4 pairs · 1 attempts**. Local fixed puzzle, no external scoring or personal memory assessment.

[Standalone](memory-pairs/index.html) · [Complete guide](memory-pairs/README.md) · [Example](memory-pairs/examples/index.html) · [API](memory-pairs/API.md)

`npm install @brajesh31-dev/frieren-memory-pairs@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts`

## Native worked recipes

These are synthetic reproduction steps from the original source tests and independent example fixtures, not a new observed pass. For the 25 original native DOM IIFEs, use the standalone source document. The two native custom elements have separately scoped shadow DOM and independent two-instance examples. Never use any of the modeled output for real travel, weather/astronomy, navigation, transport, lodging, currency, survival or resource decisions.

| Source chapter | Try | Expected native state | Model boundary |
|---|---|---|---|
| [Pathfinder Map](pathfinder-map/index.html) | Close Bridge; choose Bridge destination. | 6→10 model units, then No route. | Fixed weighted story graph; closure removes incident edges. No location or travel guidance. |
| [Signpost Bearing](signpost-bearing/index.html) | Reverse the starting displayed angle, then North. | 45° NE →225° SW and needle rotation 0 afterward. | Decorative angle sectors, not GPS or compass data. |
| [Trail Progress](trail-progress/index.html) | Press End, then Start. | 100% COMPLETE and marker x=300, then initial y=180. | Decorative path fraction, not actual distance or route. |
| [Journey Calendar](journey-calendar/index.html) | Set 2028-03-01 and offset −1. | 2028-02-29. | Date-only local arithmetic, not real arrangements or appointment scheduling. |
| [Itinerary Order](itinerary-order/index.html) | Move Village later; export and Undo. | Forest inn first, Village second in JSON, then Village first. | Reordering preserves stop count and ten-day abstract total; no navigation/itinerary service. |
| [Pack Balance](pack-balance/index.html) | Swap left/right, then Equal. | Left +1 tokens →Right +1 tokens, beam transform rotate(0 170 88). | Toy visual token balance, not physical load, survival or measuring instrument. |
| [Supply Shares](supply-shares/index.html) | Set 24 tokens and four people. | 4 share cards, 24 token spans, 24 ÷ 4 = 6 R 0. | Whole-number model shares/remainder; no food or resource planning. |
| [Coin Purse](coin-purse/index.html) | Observe initial points, Break, then Clear. | 27 points preserved with six coin icons; then 0 points. | Symbolic denomination arithmetic, no actual currency or financial transaction. |
| [Trader Inventory](trader-inventory/index.html) | Filter Paper, sort stock, reserve Map scroll; enable Available, then release. | Map scroll first; one visible item while zero stock hidden. | Counts and finite mock inventory; no actual merchant/reservation. |
| [Travel Journal](travel-journal/index.html) | Add default note, remove record 2, Undo and export. | Earlier sample date appears first, exported first id=2 restored. | Stable IDs, chronological sort and deletion restore; local notes only. |
| [Sigil Geometry](sigil-geometry/index.html) | Set n=10 and step 4, download SVG. | 10 line nodes; 10 POINTS · STEP 4. | Decorative modular geometry; no ritual, equipment or action. |
| [Ink Blender](ink-blender/index.html) | Set endpoints #000000 and #ffffff at 50%; Swap and export. | #808080 remains in blend export. | RGB channel interpolation, not physical ink, mixing instructions or guaranteed WCAG. |
| [Mosaic Rotation](mosaic-rotation/index.html) | Rotate, Undo, paint Tile 2. | Tile 1 gold then sage; Tile 2 sage. | Decorative color grid mapping and prior snapshot. |
| [Star Links](star-links/index.html) | Connect same sample pair twice; Undo. | New pair warning, one line only, then zero. | Distinct decorative graph links, no actual constellations or navigation. |
| [Lunar Page](lunar-page/index.html) | Choose Full then New. | 50.0% initially, 100.0% Full, empty light path New. | Fixed illustrative cycle, not actual astronomy. |
| [Memory Years](memory-years/index.html) | Select Earlier era, choose Village as second memory. | Two visible cards; span changes 41→20 years. | Fixed invented date labels, filtering does not imply real age/history claims. |
| [Guild Notices](guild-notices/index.html) | Search map and favorite Village map; Clear filter, enable favorites. | One notice remains visible. | Separate local filter/favorite state; no external posting. |
| [Inn Night Math](inn-night-math/index.html) | Set four nights and model rate 18, export. | Default 72 points; exported total 144. | Fictional arithmetic, no booking, lodging offer or real currency. |
| [Grimoire Bookmark](grimoire-bookmark/index.html) | Save mark, change page to 80, Restore. | Page 45, 37.5% READ. | Snapshot page and total, local not persistent reading account. |
| [Letter Sort](letter-sort/index.html) | File default selected letter, choose Archive, file again; Undo. | 1/4 FILED then Meadow note in Archive, then restored earlier tray. | Local record classification, not sending or inbox sync. |
| [Flower Sigil](flower-sigil/index.html) | Choose 9 petals and width 32, export. | 9 ellipse nodes, first rx 32; SVG contains ellipse. | Decorative vectors, no botanical/physical fabrication advice. |
| [Camp Clock](camp-clock/index.html) | Set 00:15 and shift −60. | 23:15 · previous day, initially 00:30 · next day. | Date-free clock arithmetic, not a real event or time-zone forecast. |
| [Spellbook Lettering](spellbook-lettering/index.html) | Set font size 26 and line 20, export. | Actual line height 52px, exported size 26. | Digital typography parameters only. |
| [Memory Pairs](memory-pairs/index.html) | Reveal cards 1/4, then 2/3 and Hide unmatched. | 1/4 pairs, Card 2 hidden again. | Fixed sample symbol deck and separate reveal/matched state. |
| [River Crossing](river-crossing/index.html) | Set sample time 22:00 and duration 45. | 08:00 +1 day departure, 600 min wait, 08:45 +1 day arrival. | Mock timetable only, not actual river crossing, departure advice or safety. |
| [Trail Weave](trail-weave/index.html) | On first Trail Weave instance choose Bridge then Camp. | distance 8, path inn/bridge/camp; independent distance 0. | Native Web Component with real path state, independent instances and budget. Embedded original landscape/art stays source-only for strict next distribution. |
| [Moonlit Panel Compare](moonlit-panel-compare/index.html) | Run Moonlit Panel Compare sample to reveal first instance completely. | first 100, second 75. | Native range/pointer controls real clip boundary, second instance remains configured; original paired scenes embedded in runtime stay source-only. |

## Verified strict v0.3.0 edition

Historical [v0.1.0](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.1.0) (target f7433cda7d44d3c8bcc670d7733a5f51c3b4a647) and [v0.2.0](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.2.0) (target 383d3f2af0d82bc040ad7908a5e02ccb8bed1701) and all 28 public package names/29 verified versions are preserved. Their historic neutral-art/HTML distribution is not the stricter next package edition. Source audit baseline 59b95839ade035f9b05ab1751e4d3e773096fc34 preserves all 27 controls and original artwork.

The separate verified GitHub v0.3.0 includes 25 eligible legacy original generic JS/CSS runtimes and their existing audited type-only selector/fixture declarations, plus one umbrella. The two native web components Trail Weave and Moonlit Panel Compare contain original authored SVG landscapes/scenes embedded in JS, so they are entirely held from the strict new compatibility/rights boundary. Their gallery, examples, native APIs and historic individual v0.1.0 packages are unchanged. Generic dynamic geometry emitted by eligible components is original code behavior, not bundled visual artwork. Do not rewrite source just to remove art or publish a modified binary as exact original code.

Strict archive includes exact audited script/style/types, approved code-focused docs/license/metadata, no HTML, artwork or neutral SVG replacements, example pages, named franchise data beyond necessary identity, new source-side type files, media/audio or bundled tooling. Distinct GitHub organization, personal npm and organization npm forms imply 26 identities per form (78 verified offline variants). Public npm staging deferred. All 26 GitHub v0.3.0 versions and named prereleases were independently verified. Public npm variants remain offline only.

    Source gallery (27 documents) -> native IIFEs / 2 custom elements
                          |
                actual source examples and artwork

    Strict candidate (25 legacy controls) -> installed JS/CSS + vetted types
                          |
                compatible isolated consumer markup
                          |
                native state / exact byte provenance

The eligible source IIFEs use document-global IDs and native events; type-only controls describe selector/fixture shape, not runtime importable factory or custom events. A strict consumer supplies compatible isolated host markup, labels and independent lawfully usable art. Source markup/art may be authorized separate local test fixtures only, never package content. Verify actual installed JS/CSS response paths and bytes for individual and umbrella forms, no source fallback. See [Package inventory](docs/PACKAGES.md), [Installation](docs/INSTALLATION.md), [Testing](docs/TESTING.md) and [Release](docs/RELEASE.md).

## Practical integration and state ownership

The collection uses distinct state patterns rather than a centralized shared application. Travel Journal owns monotonic record identifiers, a chronological projection and removal history; Itinerary Order owns a copy of a four-record array and an adjacent-move history. An Undo operation restores actual prior state rather than guessing based on the current visual position. Each component resets independently when its document reloads. In Grimoire Bookmark, saving keeps both the count and location; editing the total later does not mutate the snapshot. Restoring the mark changes the two fields together. These distinct patterns are useful examples of keeping source-of-truth data independent of decorative presentation.

Mathematical outputs have clear model boundaries. Coin Purse preserves model-point total during an exchange even when the count changes. Supply Shares divides artificial paper tokens and reports a remainder instead of silently losing it. The date and clock panels use fixed local model arithmetic, rather than live time services. They do not describe current travel conditions, actual transport, astronomy or real expedition guidance. The graphical models intentionally use invented labels and coordinates; the illustrated frame does not convey practical terrain, bearings or safety decisions.

For integration, use the actual API selectors and fixture JSON. The independent examples load a local same-origin iframe; native control events act on the existing component rather than a duplicate implementation. A plain value assignment alone may not trigger a change event. Read the actual output after the native transition. A dynamic named control is referenced by its current title or aria-label, so preserve meaningful labels when adjusting a host. The selector guide records static controls, and the relevant fixture or state tutorial explains generated controls, ordering and invariants. Do not infer a successful result from a drawing that still contains old output.

Historical neutral-art/HTML archives retained original code and decorative SVG artwork without fan raster imagery. Verified strict GitHub v0.3.0 instead excludes all artwork/HTML and both embedded-art custom components. The illustrated source remains a separate presentation edition. A component can draw its own original decorative vectors for an explicit local download without bundling anime art. JSON exports include local invented records or styling parameters, not actual personal information. No default upload or external action is provided. Test historical source, strict archive and actual installed native consumers separately; a static test alone cannot establish successful browser behavior.

## Architecture and verification

Each component folder retains the original source markup, style, script and illustration. Of the 27 controls, 25 use local closure and companion DOM; Trail Weave and Moonlit Panel Compare are independent native custom elements with real typed APIs. The machine-readable catalog lists entrypoints, assets, packages, scenarios and tests. The new independent contracts capture source-declared control attributes and output selectors. New example fixtures specify concrete actions and exact expected text. Original browser tests and original runtime code remain unchanged.

For integration, retain relative paths and use a separate iframe:

```html
<iframe src="travel-journal/index.html" title="Travel journal demonstration"></iframe>
```

The gallery adjusts its actual preview height. An embedded instance is independent of other component documents. Do not inject multiple standalone scripts into one host DOM, because the IDs in each panel are intentionally local.

Verification commands are designed for the locked development runtime:

```sh
npm ci --prefix tools/test-runtime --ignore-scripts --no-audit --no-fund
tools/test-runtime/node_modules/.bin/playwright install --only-shell chromium
export PLAYWRIGHT_MODULE="$PWD/tools/test-runtime/node_modules/playwright"
npm test
npm run test:docs
npm run test:security
npm run test:browser
npm run test:examples
npm run test:pack
 # Historical neutral stage is documented separately; not strict preparation
```

The legacy browser suite preserves tests for all 25 original controls and the gallery at 930, 390 and 320 CSS pixels. The independent example suite exercises all 27 controls at the same three widths, including reduced motion and the two new native custom elements. Static contracts and local package installation exercise file integrity, not runtime browser behavior. The historical neutral stage, verified strict installed runtime and Pages artifact require their own browser evidence. If the locked browser cannot install or start, record this as a blocker; do not assume static assertions prove behavior or report browser tests as passed.

## Accessibility and design

Use native labels and visible focus rings. Textual status, counts, validation and disabled states must agree with the model; an illustration or color alone is not sufficient. At narrow widths inspect actual scroll width and image decode, including reduced-motion preference. Dynamic row or grid redraw can replace focused nodes; review those cases independently. The per-panel accessibility guides describe actual native controls, not a universal conformance claim. Decorative geometry and color previews are not accessibility certification.

## Security and release boundaries

All production components are dependency-free and local. They do not send data externally, make payments, calculate current astronomical conditions or perform actual travel, booking or communications. Some provide explicit offline JSON or decorative SVG downloads. Never enter private data. Preserve the software-only license and new strict artwork-free archive boundary.

The development-only browser runtime is locked and audited. Retain automated security alerts, legitimate security update proposals and private vulnerability reporting wherever available. The repository preference for a maintained main history is not a reason to weaken protections. The scheduled read-only audit complements, not replaces, real security remediation.

GitHub Pages deployment is gated by source, offline archive, neutral staged and built artifact verification. Release and GitHub Packages workflows require explicit manual confirmation and separate authorized publication. The v0.1.0 and v0.2.0 releases have been independently verified. The verified historical registry record has 28 distinct public package names and 29 verified versions, counting the two historical umbrella versions; new v0.3.0 passed strict QA and independent publication verification. Visibility and billing are separate account-level facts. New strict packages exclude all art/HTML, source examples, named franchise data, new declarations/media and both embedded-art custom components. Official anime IP remains excluded.

## Search discovery and verified deployment

The [live gallery](https://brajesh31-dev.github.io/frieren-fan-ui/) declares the canonical Pages URL, accurate description and Open Graph/Twitter fields. The preview is the existing original unofficial illustration. The Pages artifact generates [sitemap.xml](https://brajesh31-dev.github.io/frieren-fan-ui/sitemap.xml) from the component catalog: 28 unique URLs, root plus each independently usable panel. The historical catalog-generated artifact passed hosted verification and displayed all 27 controls; new work must be verified independently. These fields describe an unofficial source project, not an officially licensed anime product or verified search ranking.

The [source, example, neutral code-only and built artifact verification workflow](https://github.com/brajesh31-dev/frieren-fan-ui/actions/runs/51769163611) and [locked security review](https://github.com/brajesh31-dev/frieren-fan-ui/actions/runs/51769163616) passed. The original 25 control behaviors and artwork are preserved. Historical neutral staging removed live canonical/sharing metadata, used neutral package information and omitted original raster artwork. New strict archives omit complete root HTML and all artwork. Future versions must repeat browser and archive verification; a static test or local package alone cannot establish deployment or publication.

## Developer documentation

- [Design handbook](DESIGN.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Theme customization](docs/THEME.md)
- [Architecture](docs/ARCHITECTURE.md) · [Examples](docs/EXAMPLES.md) · [Journey records tutorial](docs/TUTORIAL_JOURNEY.md) · [Decorative studio workshop](docs/TUTORIAL_STUDIO.md)
- [Install and packages](docs/INSTALLATION.md) · [Testing](docs/TESTING.md) · [Performance](docs/PERFORMANCE.md) · [Troubleshooting](docs/TROUBLESHOOTING.md)
- [Privacy](docs/PRIVACY.md) · [Threat model](docs/THREAT_MODEL.md) · [Security](SECURITY.md) · [Dependency policy](docs/DEPENDENCIES.md)
- [Release](docs/RELEASE.md) · [Maintenance](docs/MAINTAINERS.md) · [Contribution](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Conduct](CODE_OF_CONDUCT.md) · [Changelog](CHANGELOG.md) · [Notice](NOTICE.md)

## Verified v0.3.0 distribution record

The [distribution inventory](docs/STAGING-INVENTORY.md) records 26 public GitHub package versions and named prereleases, with all 78 exact release attachments. All 52 public npm variants are prepared offline only, not submitted. GitHub Pages deployment passed and generated all 55 canonical URLs; direct public sitemap request initially timed out. Both earlier umbrella releases and their attachments, and all 29 historical package versions, remain intact.

    npm install @brajesh31-dev/frieren-fan-ui@0.3.0 --registry=https://npm.pkg.github.com --ignore-scripts

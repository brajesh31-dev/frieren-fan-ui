# Frieren: Beyond Journey’s End – Unofficial Fan UI

25 independent functional journey, puzzle and expedition instruments. Inspired by Frieren Season 2, Winter 2026 Anime of the Season on [Anime Trending](https://www.animetrending.com/ata/seasonal/winners/winter-2026). This is a fan project, not an official product. All anime IP rights remain with their owners. MIT covers original software only and not anime IP or fan artwork. Original generated unofficial illustrations; no official frames, logos or copied manga. Fictional local records; not real navigation, survival or medical advice.

Open index.html in a browser using a local static server. Each component also works directly from its folder without a network or package dependencies.

## Components

- [Pathfinder Map](pathfinder-map/): Find the shortest modeled route between fictional villages, close a bridge, and inspect the changed SVG path and distance.
- [Signpost Bearing](signpost-bearing/): Rotate an illustrative compass arrow by degrees and read the corresponding eight-direction label.
- [Trail Progress](trail-progress/): Move a marker along a fictional polyline by actual proportional segment length and inspect traveled and remaining units.
- [Journey Calendar](journey-calendar/): Calculate fictional arrival dates by adding or subtracting whole days from a chosen departure, including month and year changes.
- [Itinerary Order](itinerary-order/): Arrange fictional itinerary cards using explicit earlier/later controls, recalculate arrival offsets and undo reorders.
- [Pack Balance](pack-balance/): Assign fictional pack tokens within separate capacity limits and compare weights using a live two-pan balance model; no real packing guidance.
- [Supply Shares](supply-shares/): Divide fictional paper supply tokens equally between a selected number of travelers and show indivisible remainders.
- [Coin Purse](coin-purse/): Calculate fictional currency from denominations of 1, 5 and 10 model points and break a ten-token coin into two fives without changing total.
- [Trader Inventory](trader-inventory/): Filter fictional hand-carried inventory by item category, sort by count, and reserve or release a unit without negative stock.
- [Travel Journal](travel-journal/): Log fictional diary entries with chosen dates, sort them chronologically and undo a removed record; export the actual journal.
- [Sigil Geometry](sigil-geometry/): Draw a purely decorative radial geometric sigil with selectable point count and step, then export the exact SVG.
- [Ink Blender](ink-blender/): Blend two digital ink values in true RGB interpolation and export the resulting color value as a swatch record.
- [Mosaic Rotation](mosaic-rotation/): Rotate a decorative 3×3 mosaic by 90 degrees, repaint individual cells, and restore the previous operation.
- [Star Links](star-links/): Connect named fictional stars, reject duplicate or self-links, undo the last connection and export a decorative constellation diagram.
- [Lunar Page](lunar-page/): Explore normalized lunar-cycle illumination using an actual cosine model and changing visible geometry; not an astronomical forecast.
- [Memory Years](memory-years/): Place invented journey events on a relative timeline, filter by era and compare the exact elapsed years.
- [Guild Notices](guild-notices/): Search a fictional guild notice catalog, make a notice a favorite, and filter the resulting favorites without external actions.
- [Inn Night Math](inn-night-math/): Estimate purely fictional lodging cost from nights, room rate and room count using model points; display a clear subtotal.
- [Grimoire Bookmark](grimoire-bookmark/): Move a model ribbon through a fictional book, save a reading location and restore it within the browsing session.
- [Letter Sort](letter-sort/): Sort invented correspondence by destination, see per-destination counts, and undo the most recent filing operation.
- [Flower Sigil](flower-sigil/): Build an illustrative flower rosette from petal count, aspect and rotation; export the actual decorative SVG.
- [Camp Clock](camp-clock/): Shift a simulated fictional camp clock by a selectable time offset and calculate previous or next day wrapping.
- [Spellbook Lettering](spellbook-lettering/): Compose a purely fictional spellbook page with live text size and line spacing; export the exact styling parameters.
- [Memory Pairs](memory-pairs/): Reveal matching fictional travel souvenirs, count attempts and keep matched cards; reset the fixed model board.
- [River Crossing](river-crossing/): Find the next fictional ferry departure in a model timetable and calculate the wait and arrival, wrapping correctly at midnight.

## Verification

Run `node tools/verify-all.cjs` with Playwright installed and `bash tools/verify-pack.sh` for clean offline local archive installations. No npm registry publication.

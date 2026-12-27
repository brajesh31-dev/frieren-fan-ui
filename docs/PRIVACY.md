# Local privacy and data handling

State is page-local and examples contain artificial records. Explicit JSON/decorative SVG downloads belong to the user and are not uploads. Do not enter real personal data, account information or credentials. A host origin or extension may have its own permissions; these demos are not a secure vault.

## Itinerary Order

Four fixed stop records carry their days (2,3,1,4). Adjacent move snapshots order; cumulative offsets recomputed each draw and total remains10. Undo restores previous order, Reset reinstates initial.

**Practice:** Select Later Village to move Forest inn first, preserving10 days; export lists Village second. Undo restores Village first and previous day offsets.

**Accessibility:** Each Earlier/Later button names stop, disables at boundaries; ordered cards provide day ranges. Review keyboard focus after redraw.

**Boundary:** Local itinerary.json fictional records, no real travel plan or booking. Review [source guide](../itinerary-order/README.md), [fixture](../itinerary-order/examples/scenario.json) and [actual selector contract](../itinerary-order/API.md).

## Travel Journal

Journal initial id1/date 2026-12-24, new records receive monotonic IDs and trimmed nonempty text. Sorting by ISO date then id; remove history restores exact object with id.

**Practice:** Add default earlier 2026-12-23 memory; sorted first record date is earlier. Remove id2, Undo, export sorted first id2. Blank text or missing date triggers validation.

**Accessibility:** Native date and text labels; named Remove buttons and text count, Undo disabled when history empty.

**Boundary:** Local travel-journal.json invented memories only, no private story or data upload. Review [source guide](../travel-journal/README.md), [fixture](../travel-journal/examples/scenario.json) and [actual selector contract](../travel-journal/API.md).

## Sigil Geometry

Pure decorative equally spaced vertices on circle, step clamped at n−1. One directed line and point per vertex; duplicates in geometric projection may overlap for some step/count.

**Practice:** Set n10 and step4; 10 POINTS · STEP 4 and 10 line nodes. Export SVG contains actual line geometry; change n to5 and see step cap4.

**Accessibility:** Range labels and numeric point/step readout, not dependence on line colors.

**Boundary:** Local decorative-sigil.svg, no ritual, practical instructions or real map geometry. Review [source guide](../sigil-geometry/README.md), [fixture](../sigil-geometry/examples/scenario.json) and [actual selector contract](../sigil-geometry/API.md).

## Ink Blender

Two hex digital inks decoded to RGB channels; ratio0–100 linearly interpolates each encoded channel then rounds to nearest integer. Swap reverses inks and complements ratio; the equivalent mathematical interpolation can differ by one channel at floating-point half-rounding ties.

**Practice:** Set black, white, ratio50; display #808080. Swap maintains equivalent mix; export JSON mix lowercase #808080. Check ratio endpoints exactly match input colors.

**Accessibility:** Native color/range labels and explicit hex/ratio readout. Color alone not validation; no claim of physical ink blending.

**Boundary:** Local ink-blend.json; digital RGB model, not paint chemistry or product advice. Review [source guide](../ink-blender/README.md), [fixture](../ink-blender/examples/scenario.json) and [actual selector contract](../ink-blender/API.md).

## Star Links

Five fictional labeled points; connection stores unordered logical pair and rejects self-pair or duplicates in either direction. Undo removes last pair; SVG lines derived from list.

**Practice:** Connect default A/B once to1 LINKS, repeat to receive new-pair prompt without increment. Undo returns zero. Swap endpoints and check duplicate rejection separately.

**Accessibility:** Native from/to labels and text count; message identifies rejected pair. Undo disables when no links.

**Boundary:** Local constellation.svg purely fictional pattern, no astronomical prediction or navigation. Review [source guide](../star-links/README.md), [fixture](../star-links/examples/scenario.json) and [actual selector contract](../star-links/API.md).

## Inn Night Math

Hypothetical points subtotal nights×rooms×rate. Range nights1–14, rooms1–4, rate fixed 12/18/25. Rows expose all factors; export exact numeric inputs.

**Practice:** Set nights4 and rate18 with2 rooms; total144 points. Compare base72, change room count to see proportional difference.

**Accessibility:** Native range/select labels, subtotal and breakdown text; rate is model points.

**Boundary:** Local inn-estimate.json fictional arithmetic, not actual hotel quote, booking or financial advice. Review [source guide](../inn-night-math/README.md), [fixture](../inn-night-math/examples/scenario.json) and [actual selector contract](../inn-night-math/API.md).

## Flower Sigil

Decorative ellipse petals rotate about common center by equal angle increments. Count3–12, width12–42 controls rx, angle0–90 affects base rotation. SVG export serializes actual geometry.

**Practice:** Set count9, width32; 9 PETALS · 0° and9 ellipse nodes (first rx32). Change angle45 to show new rotation while count unchanged.

**Accessibility:** Native ranges and numeric readout, no reliance on color contrast for state.

**Boundary:** Local flower.svg purely decorative rosette, no physical construction, ritual or real botany. Review [source guide](../flower-sigil/README.md), [fixture](../flower-sigil/examples/scenario.json) and [actual selector contract](../flower-sigil/API.md).

## Spellbook Lettering

Plain original title/text fields update textContent. Size slider sets pixels; line value divided10 sets CSS line-height multiplier. JSON export includes exact normalized size and line.

**Practice:** Set size26 and line20; computed line-height52px. Change title Meadow notes and inspect heading; export reports size26/line2. No arbitrary markup interpreted.

**Accessibility:** Native text and range labels, visible typography; inspect actual clipping and contrast rather than assuming font size is certification.

**Boundary:** Local lettering.json original text/style settings, no actual spell, script or audio. Review [source guide](../spellbook-lettering/README.md), [fixture](../spellbook-lettering/examples/scenario.json) and [actual selector contract](../spellbook-lettering/API.md).

## Package and host context

The original source contains two isolated Web Components plus 25 legacy IIFEs. Strict proposed v0.3.0 excludes the two embedded-art components and all HTML/art/examples, so consumers supply compatible native document and synthetic values. Existing generic type declarations describe selectors/fixture shapes and do not form account or network API. No source named values or new declarations/media in package. Runtime never provides real navigation, booking, correspondence, currency, survival or medical services. Source examples and old neutral HTML/SVG package records remain separate. Public npm staging deferred. Review host data handling independently.

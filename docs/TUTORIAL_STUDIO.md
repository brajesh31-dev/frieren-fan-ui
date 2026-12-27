# Decorative studio and puzzle workshop

Use CSS presentation, native toggles, original SVG geometry and local puzzles to illustrate state transitions. These are decorative fictional models, not real ritual, astronomy, travel or practical instructions. Compare model output after each input.

## Sigil Geometry

Pure decorative equally spaced vertices on circle, step clamped at n−1. One directed line and point per vertex; duplicates in geometric projection may overlap for some step/count.

**Practice:** Set n10 and step4; 10 POINTS · STEP 4 and 10 line nodes. Export SVG contains actual line geometry; change n to5 and see step cap4.

**Accessibility:** Range labels and numeric point/step readout, not dependence on line colors.

**Boundary:** Local decorative-sigil.svg, no ritual, practical instructions or real map geometry. Review [source guide](../sigil-geometry/README.md), [fixture](../sigil-geometry/examples/scenario.json) and [actual selector contract](../sigil-geometry/API.md).

## Ink Blender

Two hex digital inks decoded to RGB channels; ratio0–100 linearly interpolates each encoded channel then rounds to nearest integer. Swap reverses inks and complements ratio; the intended mathematically equivalent mix can differ by one channel at floating-point half-rounding ties.

**Practice:** Set black, white, ratio50; display #808080. Swap maintains equivalent mix; export JSON mix lowercase #808080. Check ratio endpoints exactly match input colors.

**Accessibility:** Native color/range labels and explicit hex/ratio readout. Color alone not validation; no claim of physical ink blending.

**Boundary:** Local ink-blend.json; digital RGB model, not paint chemistry or product advice. Review [source guide](../ink-blender/README.md), [fixture](../ink-blender/examples/scenario.json) and [actual selector contract](../ink-blender/API.md).

## Mosaic Rotation

Nine cells use four fixed color indices; initial five noncream. Clockwise rotation remaps positions and preserves color counts. Paint changes selected cell after history snapshot; Undo restores actual prior array.

**Practice:** Rotate and undo: Tile1 gold then sage again. Paint Tile2 cream with default sage, summary6 COLORED. Restore pattern returns initial count5.

**Accessibility:** Each cell named Tile number plus color; native buttons, color select and count complement visual tiles. Verify focus after redraw.

**Boundary:** Decorative mosaic model only, no physical fabrication instructions. Review [source guide](../mosaic-rotation/README.md), [fixture](../mosaic-rotation/examples/scenario.json) and [actual selector contract](../mosaic-rotation/API.md).

## Star Links

Five fictional labeled points; connection stores unordered logical pair and rejects self-pair or duplicates in either direction. Undo removes last pair; SVG lines derived from list.

**Practice:** Connect default A/B once to1 LINKS, repeat to receive new-pair prompt without increment. Undo returns zero. Swap endpoints and check duplicate rejection separately.

**Accessibility:** Native from/to labels and text count; message identifies rejected pair. Undo disables when no links.

**Boundary:** Local constellation.svg purely fictional pattern, no astronomical prediction or navigation. Review [source guide](../star-links/README.md), [fixture](../star-links/examples/scenario.json) and [actual selector contract](../star-links/API.md).

## Lunar Page

Normalized phase0–1 uses cosine f=(1−cos(2πp))/2. At phase0/100 unlit shape, 50 full circle, intermediate decorative arcs. Text reports percent with one decimal.

**Practice:** Activate Full to show100.0% illuminated, New to0.0 and empty light path. Quarter is50.0. Fixed phase actions are native named buttons.

**Accessibility:** Range label, named phase buttons and percent readable text; compare shape as secondary output.

**Boundary:** Abstract cosine demonstration, not current moon phase, astronomy forecast or real navigation. Review [source guide](../lunar-page/README.md), [fixture](../lunar-page/examples/scenario.json) and [actual selector contract](../lunar-page/API.md).

## Memory Years

Four invented timeline events at relative years -32,-12,+4,+9. Era filter controls card visibility but does not alter comparison choices. Elapsed span uses absolute difference.

**Practice:** Default Meadow/Lake41 years. Select Earlier to display two cards, then second Village for20 years. Flip selections same absolute span.

**Accessibility:** Native era/event selectors, year labels and comparison summary independent of list filtering.

**Boundary:** Fictional timeline only; no actual biography or historical claim. Review [source guide](../memory-years/README.md), [fixture](../memory-years/examples/scenario.json) and [actual selector contract](../memory-years/API.md).

## Guild Notices

Four fixed invented catalog items in Travel/Library; search substring case-insensitive, category and favorites filter intersect. Favorite set independent of filters; Clear restores filters only.

**Practice:** Search map, toggle Favorite Village map, Clear filters, enable favorites; summary1 NOTICES. Toggle favorite again to see zero while filter active.

**Accessibility:** Favorite buttons name notice and aria-pressed; native filter fields and count communicate state.

**Boundary:** No external postings, inquiry, reservation or network service. Review [source guide](../guild-notices/README.md), [fixture](../guild-notices/examples/scenario.json) and [actual selector contract](../guild-notices/API.md).

## Inn Night Math

Hypothetical points subtotal nights×rooms×rate. Range nights1–14, rooms1–4, rate fixed 12/18/25. Rows expose all factors; export exact numeric inputs.

**Practice:** Set nights4 and rate18 with2 rooms; total144 points. Compare base72, change room count to see proportional difference.

**Accessibility:** Native range/select labels, subtotal and breakdown text; rate is model points.

**Boundary:** Local inn-estimate.json fictional arithmetic, not actual hotel quote, booking or financial advice. Review [source guide](../inn-night-math/README.md), [fixture](../inn-night-math/examples/scenario.json) and [actual selector contract](../inn-night-math/API.md).

## Grimoire Bookmark

Page count rounded and clamped1–500; page slider max follows total, current page clipped. Save stores page and total within document; Restore recovers both.

**Practice:** Save default page45 of120; move page80; Restore returns45 and37.5% READ. Change total and restore verifies saved total too.

**Accessibility:** Native controls, explicit pages/remaining/percentage and disabled Restore before saved mark.

**Boundary:** Local session only; no actual file/page reader, persistence or export. Review [source guide](../grimoire-bookmark/README.md), [fixture](../grimoire-bookmark/examples/scenario.json) and [actual selector contract](../grimoire-bookmark/API.md).

## Letter Sort

Four invented correspondence labels, three destinations plus Unfiled derived for absent record. Filing same letter to same destination is a no-op; otherwise snapshot then update; Undo restores previous mapping.

**Practice:** File default Meadow note to North, then Archive; count remains1/4 FILED and card moves to Archive. Undo returns to North without duplicate.

**Accessibility:** Native letter/folder selectors and text per-folder counts; Undo disables without history.

**Boundary:** No actual mail contact or external message; invented records only. Review [source guide](../letter-sort/README.md), [fixture](../letter-sort/examples/scenario.json) and [actual selector contract](../letter-sort/API.md).

## Flower Sigil

Decorative ellipse petals rotate about common center by equal angle increments. Count3–12, width12–42 controls rx, angle0–90 affects base rotation. SVG export serializes actual geometry.

**Practice:** Set count9, width32; 9 PETALS · 0° and9 ellipse nodes (first rx32). Change angle45 to show new rotation while count unchanged.

**Accessibility:** Native ranges and numeric readout, no reliance on color contrast for state.

**Boundary:** Local flower.svg purely decorative rosette, no physical construction, ritual or real botany. Review [source guide](../flower-sigil/README.md), [fixture](../flower-sigil/examples/scenario.json) and [actual selector contract](../flower-sigil/API.md).

## Camp Clock

Time input and signed shift minutes combine; floor division gives previous/next/same day, positive modulo wraps minutes. Analog hands update derived hour/minute angles.

**Practice:** Baseline23:30 +60 gives00:30 next day. Set time00:15 and shift−60; readout23:15 · previous day. Restore sample restores initial values.

**Accessibility:** Native time and range, explicit normalized HH:MM and day label supplement analog face.

**Boundary:** Fictional clock arithmetic only, no real alarm, scheduling or time zone advice. Review [source guide](../camp-clock/README.md), [fixture](../camp-clock/examples/scenario.json) and [actual selector contract](../camp-clock/API.md).

## Spellbook Lettering

Plain original title/text fields update textContent. Size slider sets pixels; line value divided10 sets CSS line-height multiplier. JSON export includes exact normalized size and line.

**Practice:** Set size26 and line20; computed line-height52px. Change title Meadow notes and inspect heading; export reports size26/line2. No arbitrary markup interpreted.

**Accessibility:** Native text and range labels, visible typography; inspect actual clipping and contrast rather than assuming font size is certification.

**Boundary:** Local lettering.json original text/style settings, no actual spell, script or audio. Review [source guide](../spellbook-lettering/README.md), [fixture](../spellbook-lettering/examples/scenario.json) and [actual selector contract](../spellbook-lettering/API.md).

## Memory Pairs

Eight fixed cards form four pairs. Two open cards produce one attempt; matching clears open state and persists matched indexes. Mismatch freezes further reveals until Close mismatched pair.

**Practice:** Activate Card1 then Card4 (Leaf pair), result1/4 pairs · 1 attempts. Reveal mismatched Card2/3, close and inspect controls reenabled; reset restores zero.

**Accessibility:** Native cards have number plus visible symbol name; matched/open/blocked cards disable. Close mismatch and restart are accessible buttons.

**Boundary:** Local fixed puzzle, no external scoring or personal memory assessment. Review [source guide](../memory-pairs/README.md), [fixture](../memory-pairs/examples/scenario.json) and [actual selector contract](../memory-pairs/API.md).

## River Crossing

Four invented departure minutes 08:00,12:00,16:00,20:00; selects first not earlier than sample time or next-day first. Wait difference and arrival add illustrative duration; formatter labels next day.

**Practice:** Baseline15:15 yields16:00 wait45 arrive16:30. Set22:00 and duration45; result Depart 08:00 +1 day · wait 600 min · arrive 08:45 +1 day.

**Accessibility:** Native time/range labels, departure/wait/arrival explicit text; card highlights chosen model departure.

**Boundary:** Invented timetable arithmetic only, not actual river crossing, ferry schedule or travel safety advice. Review [source guide](../river-crossing/README.md), [fixture](../river-crossing/examples/scenario.json) and [actual selector contract](../river-crossing/API.md).

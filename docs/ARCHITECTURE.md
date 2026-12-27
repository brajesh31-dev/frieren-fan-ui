# Independent DOM architecture

The gallery catalog is an ordered list and same-origin iframe. Each legacy standalone page owns stylesheet, local JS closure, decorative image, manifest and fixture/contract. Trail Weave and Moonlit Panel Compare are separate native custom elements with shadow DOM, actual component APIs, authored scenes and two-instance isolation. Do not mix IDs from multiple widgets in a single document. The new example host dispatches actual native changes, not a substitute model.

## Pathfinder Map

Five invented village nodes and six weighted undirected edges form a fixed mathematical story map. The local shortest-distance calculation ignores Bridge edges when the illustrative closure checkbox is selected. A route is text plus highlighted SVG; disconnected result is explicit.

**Practice:** Baseline Inn→Bridge→Lake→Town is 6 model units. Close the Bridge to change distance to 10; choose Bridge as endpoint while closed to see No route. Reset restores the baseline.

**Accessibility:** Native source/destination selectors and checkbox; route and distance are explicit text, not only highlighted edges.

**Boundary:** Purely fictional mathematical diagram; no real coordinates, route advice, road closures or navigation. Review [source guide](../pathfinder-map/README.md), [fixture](../pathfinder-map/examples/scenario.json) and [actual selector contract](../pathfinder-map/API.md).

## Journey Calendar

Date string parsed at UTC midnight; whole-day slider adds signed UTC dates, crossing month/year and leap-day boundaries. Missing date announces Choose a date without calculating.

**Practice:** Baseline 2026-12-28 plus7 yields2027-01-04. Set 2028-03-01 and -1 days to get 2028-02-29. Restore sample returns original values.

**Accessibility:** Native date/range labels and separate departure/arrival text allow validation without calendar illustration.

**Boundary:** No real booking, scheduling service or time-zone forecast. Review [source guide](../journey-calendar/README.md), [fixture](../journey-calendar/examples/scenario.json) and [actual selector contract](../journey-calendar/API.md).

## Supply Shares

Whole number tokens0–36 divided by travelers1–6; each receives floor(n/k), remainder n mod k. Rendered token counts correspond to quotient and unallocated remainder.

**Practice:** Set24 tokens and4 travelers; summary24 ÷ 4 = 6 R 0 and 4 cards. Restore17/3 shows2 remaining. Zero tokens yields zero quotient.

**Accessibility:** Labeled native ranges and written quotient/remainder, no reliance on decorative diamonds.

**Boundary:** Abstract paper-token arithmetic only, no survival, nutrition or actual resource allocation. Review [source guide](../supply-shares/README.md), [fixture](../supply-shares/examples/scenario.json) and [actual selector contract](../supply-shares/API.md).

## Travel Journal

Journal initial id1/date 2026-12-24, new records receive monotonic IDs and trimmed nonempty text. Sorting by ISO date then id; remove history restores exact object with id.

**Practice:** Add default earlier 2026-12-23 memory; sorted first record date is earlier. Remove id2, Undo, export sorted first id2. Blank text or missing date triggers validation.

**Accessibility:** Native date and text labels; named Remove buttons and text count, Undo disabled when history empty.

**Boundary:** Local travel-journal.json invented memories only, no private story or data upload. Review [source guide](../travel-journal/README.md), [fixture](../travel-journal/examples/scenario.json) and [actual selector contract](../travel-journal/API.md).

## Mosaic Rotation

Nine cells use four fixed color indices; initial five noncream. Clockwise rotation remaps positions and preserves color counts. Paint changes selected cell after history snapshot; Undo restores actual prior array.

**Practice:** Rotate and undo: Tile1 gold then sage again. Paint Tile2 cream with default sage, summary6 COLORED. Restore pattern returns initial count5.

**Accessibility:** Each cell named Tile number plus color; native buttons, color select and count complement visual tiles. Verify focus after redraw.

**Boundary:** Decorative mosaic model only, no physical fabrication instructions. Review [source guide](../mosaic-rotation/README.md), [fixture](../mosaic-rotation/examples/scenario.json) and [actual selector contract](../mosaic-rotation/API.md).

## Memory Years

Four invented timeline events at relative years -32,-12,+4,+9. Era filter controls card visibility but does not alter comparison choices. Elapsed span uses absolute difference.

**Practice:** Default Meadow/Lake41 years. Select Earlier to display two cards, then second Village for20 years. Flip selections same absolute span.

**Accessibility:** Native era/event selectors, year labels and comparison summary independent of list filtering.

**Boundary:** Fictional timeline only; no actual biography or historical claim. Review [source guide](../memory-years/README.md), [fixture](../memory-years/examples/scenario.json) and [actual selector contract](../memory-years/API.md).

## Grimoire Bookmark

Page count rounded and clamped1–500; page slider max follows total, current page clipped. Save stores page and total within document; Restore recovers both.

**Practice:** Save default page45 of120; move page80; Restore returns45 and37.5% READ. Change total and restore verifies saved total too.

**Accessibility:** Native controls, explicit pages/remaining/percentage and disabled Restore before saved mark.

**Boundary:** Local session only; no actual file/page reader, persistence or export. Review [source guide](../grimoire-bookmark/README.md), [fixture](../grimoire-bookmark/examples/scenario.json) and [actual selector contract](../grimoire-bookmark/API.md).

## Camp Clock

Time input and signed shift minutes combine; floor division gives previous/next/same day, positive modulo wraps minutes. Analog hands update derived hour/minute angles.

**Practice:** Baseline23:30 +60 gives00:30 next day. Set time00:15 and shift−60; readout23:15 · previous day. Restore sample restores initial values.

**Accessibility:** Native time and range, explicit normalized HH:MM and day label supplement analog face.

**Boundary:** Fictional clock arithmetic only, no real alarm, scheduling or time zone advice. Review [source guide](../camp-clock/README.md), [fixture](../camp-clock/examples/scenario.json) and [actual selector contract](../camp-clock/API.md).

## River Crossing

Four invented departure minutes 08:00,12:00,16:00,20:00; selects first not earlier than sample time or next-day first. Wait difference and arrival add illustrative duration; formatter labels next day.

**Practice:** Baseline15:15 yields16:00 wait45 arrive16:30. Set22:00 and duration45; result Depart 08:00 +1 day · wait 600 min · arrive 08:45 +1 day.

**Accessibility:** Native time/range labels, departure/wait/arrival explicit text; card highlights chosen model departure.

**Boundary:** Invented timetable arithmetic only, not actual river crossing, ferry schedule or travel safety advice. Review [source guide](../river-crossing/README.md), [fixture](../river-crossing/examples/scenario.json) and [actual selector contract](../river-crossing/API.md).

## Strict v0.3.0 consumer boundary

The historical neutral HTML/SVG and original source contain 27 controls. The strict candidate includes only 25 generic legacy IIFEs with exact eligible JS/CSS and existing vetted type-only selector/fixture declarations. Two embedded-art Web Components remain source-only for the new version. Original source/native APIs and old versions remain intact. Consumer supplies isolated compatible document with labels and required selectors, not a global imported factory. No HTML, artwork, source examples/new declarations/media in archive. Verify actual installed CSS/JS HTTP response path/bytes in individual and umbrella consumers independently from source markup/art fixtures. See [Package inventory](PACKAGES.md).

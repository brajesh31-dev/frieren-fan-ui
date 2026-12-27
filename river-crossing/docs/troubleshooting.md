# River Crossing: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Baseline15:15 yields16:00 wait45 arrive16:30. Set22:00 and duration45; result Depart 08:00 +1 day · wait 600 min · arrive 08:45 +1 day.

The expected independent fixture result is Depart 08:00 +1 day · wait 600 min · arrive 08:45 +1 day; inspect `#result` after native events. Model: Four invented departure minutes 08:00,12:00,16:00,20:00; selects first not earlier than sample time or next-day first. Wait difference and arrival add illustrative duration; formatter labels next day.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in the historical illustrated source and actual scroll width. The proposed exact v0.3.0 code-only artifact contains no HTML, raster art or neutral SVG; supply compatible host markup and authorized decoration separately. Do not remove labels, disabled states or focus outlines just to fit a layout. Native time/range labels, departure/wait/arrival explicit text; card highlights chosen model departure.

**Local export limit:** Invented timetable arithmetic only, not actual river crossing, ferry schedule or travel safety advice. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

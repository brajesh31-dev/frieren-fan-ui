# River Crossing: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Value `#time` with value `22:00`.
2. Value `#duration` with value `45`.

Expected: Depart 08:00 +1 day · wait 600 min · arrive 08:45 +1 day at `#result`. Baseline15:15 yields16:00 wait45 arrive16:30. Set22:00 and duration45; result Depart 08:00 +1 day · wait 600 min · arrive 08:45 +1 day.

Native time/range labels, departure/wait/arrival explicit text; card highlights chosen model departure. Invented timetable arithmetic only, not actual river crossing, ferry schedule or travel safety advice. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.

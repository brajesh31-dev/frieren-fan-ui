# River Crossing: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#result` → **Depart 08:00 +1 day · wait 600 min · arrive 08:45 +1 day** after the actions below.

1. Value `#time` with value `22:00`.
2. Value `#duration` with value `45`.

### Additional manual boundary case

Baseline15:15 yields16:00 wait45 arrive16:30. Set22:00 and duration45; result Depart 08:00 +1 day · wait 600 min · arrive 08:45 +1 day.

Four invented departure minutes 08:00,12:00,16:00,20:00; selects first not earlier than sample time or next-day first. Wait difference and arrival add illustrative duration; formatter labels next day.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native time/range labels, departure/wait/arrival explicit text; card highlights chosen model departure.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.

# Travel Journal: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#entries small:first-child` → **2026-12-23** after the actions below.

1. Click `#add`.
2. Named `Remove 2`.
3. Click `#undo`.

### Additional manual boundary case

Add default earlier 2026-12-23 memory; sorted first record date is earlier. Remove id2, Undo, export sorted first id2. Blank text or missing date triggers validation.

Journal initial id1/date 2026-12-24, new records receive monotonic IDs and trimmed nonempty text. Sorting by ISO date then id; remove history restores exact object with id.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native date and text labels; named Remove buttons and text count, Undo disabled when history empty.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.

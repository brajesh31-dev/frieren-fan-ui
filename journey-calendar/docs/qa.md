# Journey Calendar: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#arrival` → **2028-02-29** after the actions below.

1. Value `#day` with value `2028-03-01`.
2. Value `#days` with value `-1`.

### Additional manual boundary case

Baseline 2026-12-28 plus7 yields2027-01-04. Set 2028-03-01 and -1 days to get 2028-02-29. Restore sample returns original values.

Date string parsed at UTC midnight; whole-day slider adds signed UTC dates, crossing month/year and leap-day boundaries. Missing date announces Choose a date without calculating.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native date/range labels and separate departure/arrival text allow validation without calendar illustration.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.

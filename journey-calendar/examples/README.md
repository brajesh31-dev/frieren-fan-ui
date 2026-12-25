# Journey Calendar: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Value `#day` with value `2028-03-01`.
2. Value `#days` with value `-1`.

Expected: 2028-02-29 at `#arrival`. Baseline 2026-12-28 plus7 yields2027-01-04. Set 2028-03-01 and -1 days to get 2028-02-29. Restore sample returns original values.

Native date/range labels and separate departure/arrival text allow validation without calendar illustration. No real booking, scheduling service or time-zone forecast. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.

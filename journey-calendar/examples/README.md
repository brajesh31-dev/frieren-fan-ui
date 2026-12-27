# Journey Calendar: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Value `#day` with value `2028-03-01`.
2. Value `#days` with value `-1`.

Expected: 2028-02-29 at `#arrival`. Baseline 2026-12-28 plus7 yields2027-01-04. Set 2028-03-01 and -1 days to get 2028-02-29. Restore sample returns original values.

Native date/range labels and separate departure/arrival text allow validation without calendar illustration. No real booking, scheduling service or time-zone forecast. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. The historical neutral staged edition can run its packaged example; the proposed strict v0.3.0 deliberately excludes examples and HTML. Run this fixture from authorized source, not a strict archive. The verified strict GitHub v0.3.0 contains exact original JS/CSS and audited existing type-only declarations with software license/package metadata, no HTML, source or neutral artwork, examples, fixtures or other media. It requires compatible authorized host markup; the GitHub version and named prerelease are verified. Historic v0.1.0 artifacts/commands remain unchanged; public npm submission deferred.

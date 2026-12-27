# Camp Clock: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Value `#time` with value `00:15`.
2. Value `#shift` with value `-60`.

Expected: 23:15 · previous day at `#readout`. Baseline23:30 +60 gives00:30 next day. Set time00:15 and shift−60; readout23:15 · previous day. Restore sample restores initial values.

Native time and range, explicit normalized HH:MM and day label supplement analog face. Fictional clock arithmetic only, no real alarm, scheduling or time zone advice. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. The historical neutral staged edition can run its packaged example; the proposed strict v0.3.0 deliberately excludes examples and HTML. Run this fixture from authorized source, not a strict archive. The verified strict GitHub v0.3.0 contains exact original JS/CSS and audited existing type-only declarations with software license/package metadata, no HTML, source or neutral artwork, examples, fixtures or other media. It requires compatible authorized host markup; the GitHub version and named prerelease are verified. Historic v0.1.0 artifacts/commands remain unchanged; public npm submission deferred.

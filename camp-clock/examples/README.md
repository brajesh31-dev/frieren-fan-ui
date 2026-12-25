# Camp Clock: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Value `#time` with value `00:15`.
2. Value `#shift` with value `-60`.

Expected: 23:15 · previous day at `#readout`. Baseline23:30 +60 gives00:30 next day. Set time00:15 and shift−60; readout23:15 · previous day. Restore sample restores initial values.

Native time and range, explicit normalized HH:MM and day label supplement analog face. Fictional clock arithmetic only, no real alarm, scheduling or time zone advice. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.

# Ink Blender: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Value `#a` with value `#000000`.
2. Value `#b` with value `#ffffff`.
3. Value `#ratio` with value `50`.

Expected: #808080 at `#hex`. Set black, white, ratio50; display #808080. Swap maintains equivalent mix; export JSON mix lowercase #808080. Check ratio endpoints exactly match input colors.

Native color/range labels and explicit hex/ratio readout. Color alone not validation; no claim of physical ink blending. Local ink-blend.json; digital RGB model, not paint chemistry or product advice. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.

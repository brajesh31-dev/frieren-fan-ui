# Grimoire Bookmark: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Click `#mark`.
2. Value `#page` with value `80`.
3. Click `#restore`.

Expected: 37.5% READ at `#summary`. Save default page45 of120; move page80; Restore returns45 and37.5% READ. Change total and restore verifies saved total too.

Native controls, explicit pages/remaining/percentage and disabled Restore before saved mark. Local session only; no actual file/page reader, persistence or export. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.

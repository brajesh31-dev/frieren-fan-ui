# Guild Notices: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Value `#query` with value `map`.
2. Named `Favorite Village map`.
3. Click `#clear`.
4. Click `#favorites`.

Expected: 1 NOTICES at `#summary`. Search map, toggle Favorite Village map, Clear filters, enable favorites; summary1 NOTICES. Toggle favorite again to see zero while filter active.

Favorite buttons name notice and aria-pressed; native filter fields and count communicate state. No external postings, inquiry, reservation or network service. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.

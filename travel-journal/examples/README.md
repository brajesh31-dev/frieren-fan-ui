# Travel Journal: actual executable fixture

Serve the repository over loopback HTTP. Open this folder's [index](index.html), wait for Ready, press Run sample once and compare the exact result. Reload before rerunning.

1. Click `#add`.
2. Named `Remove 2`.
3. Click `#undo`.

Expected: 2026-12-23 at `#entries small:first-child`. Add default earlier 2026-12-23 memory; sorted first record date is earlier. Remove id2, Undo, export sorted first id2. Blank text or missing date triggers validation.

Native date and text labels; named Remove buttons and text count, Undo disabled when history empty. Local travel-journal.json invented memories only, no private story or data upload. The example dispatches real events into the local iframe; it does not simulate a result without the actual component. Test both illustrated and neutral staged editions once a browser is available.

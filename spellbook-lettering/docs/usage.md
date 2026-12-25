# Spellbook Lettering: working usage tutorial

Compose a purely fictional spellbook page with live text size and line spacing; export the exact styling parameters.

Plain original title/text fields update textContent. Size slider sets pixels; line value divided10 sets CSS line-height multiplier. JSON export includes exact normalized size and line.

Set size26 and line20; computed line-height52px. Change title Meadow notes and inspect heading; export reports size26/line2. No arbitrary markup interpreted.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#title` with value `Meadow notes`.
2. Value `#size` with value `26`.
3. Value `#line` with value `20`.

Expected `#heading` = **Meadow notes**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Local lettering.json original text/style settings, no actual spell, script or audio.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).

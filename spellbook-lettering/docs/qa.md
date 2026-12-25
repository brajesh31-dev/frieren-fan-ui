# Spellbook Lettering: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#heading` → **Meadow notes** after the actions below.

1. Value `#title` with value `Meadow notes`.
2. Value `#size` with value `26`.
3. Value `#line` with value `20`.

### Additional manual boundary case

Set size26 and line20; computed line-height52px. Change title Meadow notes and inspect heading; export reports size26/line2. No arbitrary markup interpreted.

Plain original title/text fields update textContent. Size slider sets pixels; line value divided10 sets CSS line-height multiplier. JSON export includes exact normalized size and line.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native text and range labels, visible typography; inspect actual clipping and contrast rather than assuming font size is certification.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.

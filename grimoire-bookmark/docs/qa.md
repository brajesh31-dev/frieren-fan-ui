# Grimoire Bookmark: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#summary` → **37.5% READ** after the actions below.

1. Click `#mark`.
2. Value `#page` with value `80`.
3. Click `#restore`.

### Additional manual boundary case

Save default page45 of120; move page80; Restore returns45 and37.5% READ. Change total and restore verifies saved total too.

Page count rounded and clamped1–500; page slider max follows total, current page clipped. Save stores page and total within document; Restore recovers both.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native controls, explicit pages/remaining/percentage and disabled Restore before saved mark.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.

# Camp Clock: actual verification checklist

Target existing scenario plus independent example. The original browser test suite remains unchanged. New example target is `#readout` → **23:15 · previous day** after the actions below.

1. Value `#time` with value `00:15`.
2. Value `#shift` with value `-60`.

### Additional manual boundary case

Baseline23:30 +60 gives00:30 next day. Set time00:15 and shift−60; readout23:15 · previous day. Restore sample restores initial values.

Time input and signed shift minutes combine; floor division gives previous/next/same day, positive modulo wraps minutes. Analog hands update derived hour/minute angles.

Confirm the summary is coherent, accepted values persist during current document session, and inappropriate state changes are rejected where specified. Check keyboard activation, disabled controls and status, then repeat in 930/390/320 viewport and reduced motion. Native time and range, explicit normalized HH:MM and day label supplement analog face.

Static contracts verify actual files and IDs; they do not execute browser semantics. The new fixture test invokes an actual iframe at all three widths when a browser is available. No browser certification, runtime tests or package publication claimed without executing the corresponding suite.

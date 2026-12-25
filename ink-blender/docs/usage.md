# Ink Blender: working usage tutorial

Blend two digital ink values in true RGB interpolation and export the resulting color value as a swatch record.

Two hex digital inks decoded to RGB channels; ratio0–100 linearly interpolates each encoded channel then rounds to nearest integer. Swap reverses inks and complements ratio, preserving mix.

Set black, white, ratio50; display #808080. Swap maintains equivalent mix; export JSON mix lowercase #808080. Check ratio endpoints exactly match input colors.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#a` with value `#000000`.
2. Value `#b` with value `#ffffff`.
3. Value `#ratio` with value `50`.

Expected `#hex` = **#808080**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Local ink-blend.json; digital RGB model, not paint chemistry or product advice.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).

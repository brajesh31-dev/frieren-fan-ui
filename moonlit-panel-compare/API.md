# Moonlit Panel Compare API

Importing the module in a browser registers `frieren-moonlit-panel-compare` once. It also exports the class and a pure `createPanelModel(initial)` factory usable without a DOM.

The `reveal` attribute specifies the initial moonlight percentage; its default is 50. Use finite numeric values. The `reveal` property is writable; values below zero or above one hundred are clamped, fractions rounded, and non-finite input throws RangeError. Failed validation preserves the current state. An invalid attribute is ignored; removal returns the default. The read-only `state` getter returns a fresh frozen snapshot containing `reveal`, `day`, and `night`; day plus night equals 100.

User input (range, preset, or pointer drag on the illustration) dispatches `reveal-change`. The composed, bubbling event contains `action` equal to `slider`, `preset`, or `scene`, together with the state values. Programmatic property assignment does not dispatch the event, so consumers can sync application state without an accidental feedback loop.

Use the heading slot to change the title. Available parts are book, scene, range, presets and output; `--panel-paper` changes the paper color. The clip-path, percentage state and ARIA value are owned by the component. Consumers should not use CSS alone to alter the reveal. The included [types](types/component.d.ts) describe both component and model interfaces.

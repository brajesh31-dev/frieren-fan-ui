# Moonlit Panel Compare API

Importing the module in a browser registers `frieren-moonlit-panel-compare` once. It also exports the class and a pure `createPanelModel(initial)` factory usable without a DOM.

The `reveal` attribute specifies the initial moonlight percentage; its default is 50. Use finite numeric values. The `reveal` property is writable; values below zero or above one hundred are clamped, fractions rounded, and non-finite input throws RangeError. Failed validation preserves the current state. An invalid attribute is ignored; removal returns the default. The read-only `state` getter returns a fresh frozen snapshot containing `reveal`, `day`, and `night`; day plus night equals 100.

User input (range, preset, or pointer drag on the illustration) dispatches `reveal-change`. The composed, bubbling event contains `action` equal to `slider`, `preset`, or `scene`, together with the state values. Programmatic property assignment does not dispatch the event, so consumers can sync application state without an accidental feedback loop.

Use the heading slot to change the title. Available parts are book, scene, range, presets and output; `--panel-paper` changes the paper color. The clip-path, percentage state and ARIA value are owned by the component. Consumers should not use CSS alone to alter the reveal. The included [types](types/component.d.ts) describe both component and model interfaces.

## Edge behavior

The model uses Number conversion; finite values clamp/round, non-finite values throw without change. The reveal attribute is not reflected by property setter; an invalid attribute string is ignored by the model. Removing the attribute resets model to 50. User activation dispatches a composed event even when chosen reveal is unchanged, while property assignment is silent. Check callback detail for action and compare state in the consumer if it needs distinct-value events. A zero-width scene skips pointer projection. Input/clip/output and aria-valuetext remain synchronized. For the new strict v0.3.0 edition, Moonlit Panel Compare is held source-only: its existing runtime embeds the authored vector landscape itself, not merely a generic clipping operation. Exact existing v0.1.0 package and v0.2.0 release archive remain preserved. No new v0.3.0 install coordinate or public npm submission is offered. The ongoing source gallery and its independent authored scene remain unchanged.

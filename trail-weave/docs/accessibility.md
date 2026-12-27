# Keyboard, focus and motion

Every map stop is a native button. Tab enters the roving group at the configured origin. Left/up and right/down traverse its stop order, with Home and End moving to the first and last stop. Enter and Space attempt to activate the currently focused stop. A visited or currently unreachable destination remains discoverable with an `aria-disabled` state and descriptive label; activating it is rejected by the model without altering the route.

The current stop uses `aria-current="step"`. A polite live status reports used and remaining units; another status region reports actions and rejections. An ordered list provides a text representation of the selected path, independent from color and the decorative SVG. Undo and Reset are explicit buttons rather than pointer-only gestures. Focus-visible styles use a strong contrasting outline.

The available-stop indicator and selected-edge color transitions are disabled with the system reduced-motion preference. The narrow map layout retains native button hit areas and adjusts the decorative SVG to its rendered proportions. Verify keyboard and pointer behavior at 930, 390, and 320 pixels. The included tests inspect focus and instance isolation rather than only image snapshots.


## Focus and rejected actions

The roving index follows explicit arrow navigation or attempted stop activation rather than always following current route endpoint. Unavailable stops are exposed with aria-disabled, not native disabled; keyboard can still reach them and model rejects activation without changing path. Undo is native disabled at origin. Start attribute changes update roving index, without explicitly calling focus(). After programmatic limit truncation or path assignment, current stop may differ from focused stop; inspect aria-current, ordered list and summary independently. Rejection reason persists until another UI action updates status. Focus and ARIA checks do not establish exhaustive certification.

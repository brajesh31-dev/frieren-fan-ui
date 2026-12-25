# Trail Weave API

The ESM entry point exports `TrailWeave`, `createTrailModel`, `STOPS` and `TRAILS`. Importing registers `frieren-trail-weave` once in browsers. Its model may be imported independently in Node, where no DOM is required.

## Attributes and properties

| Attribute | Meaning | Default |
| --- | --- | --- |
| start | inn, willow, grove, bridge, ridge, archive or camp | inn |
| limit | Whole journey units, from 3 to 99 inclusive | 18 |

`state` returns a frozen snapshot with `start`, `limit`, `path`, `current`, `distance`, `remaining` and `options`. `path` is a writable copy of the current array; assigning a path validates all edges, uniqueness and budget before changing any state. `limit` is a numeric writable property. Setting an invalid path or limit through the property throws a RangeError and does not change existing state. Invalid attribute input is ignored by the model and is reported in the status region if the element is connected. The host should not depend on invalid attribute strings being rewritten to valid values automatically.

`undo()` returns an accepted flag, a reason, and a new snapshot. `reset()` resets to the configured start. Programmatic calls do not dispatch user-action events; observe the new `state` after invoking them. The UI dispatches `trail-change` only for accepted append, undo, and reset interactions. Its frozen composed, bubbling detail includes an `action` plus the full state. Rejected interactions instead expose the reason in the status area without mutating the model.

## Customization

The named `heading` slot provides a heading without replacing internal controls. CSS shadow parts expose sheet, map, stop, summary, ribbon and status. Set `--trail-paper`, `--trail-ink`, `--trail-gold` and `--trail-accent` to theme the paper frame; keep contrast and focus indicators legible. The authored cartography uses an eight-by-five coordinate space. The map stops map their relative coordinates to native buttons over the decorative SVG; a narrow layout maintains the available target area.

## Independent model

`createTrailModel({start:'grove',limit:9})` creates an independent object. The methods `snapshot`, `append`, `undo`, `reset`, `setStart`, `setLimit`, and `setPath` manage only that model. `append('ridge')` from Grove costs seven units; a subsequent append to Archive costs five, is outside the remaining two-unit budget, and is rejected. The graph and returned path/options arrays are immutable. TypeScript definitions are included at [types/component.d.ts](types/component.d.ts).

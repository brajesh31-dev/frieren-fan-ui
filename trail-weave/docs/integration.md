# Integrate Trail Weave

Use a module import once, then create any number of instances with different origin and budget attributes. The [developer example](../examples/index.html) contains two instances and a sample operation that assigns an actual valid route. An assignment is useful when a local application restores a route selected earlier in the same session.

The route model is separate from the DOM implementation. If a parent architecture manages external data, create a model for validation first. Do not send fictional unit values to a real map or scheduling service. A caller that wants to persist a path may do so in its own application, after deciding what storage is appropriate; the component intentionally performs no storage or network I/O.

The element mounts its shadow tree once and preserves its instance state on removal/remount. Each event listener belongs to a node within that instance, not the document or window, so it cannot operate a neighboring map. A connected host may register a listener for composed `trail-change` and read the event detail. To avoid stale assumptions, keep the caller's interface in sync with the element's actual `state`, especially after changing its attributes.

The component CSS is isolated; customization uses inherited variables, the heading slot, and explicit shadow parts. Include the component's separate stylesheet to use the standalone full-page shell; embedded consumers can import only the module. Keep any local asset access within the installed package. See the [API](../API.md) and [test fixtures](../examples/scenario.json).


## Distribution and caller state

Historical Trail Weave v0.1.0 and umbrella v0.2.0 remain unchanged. The exact module includes authored decorative SVG imagery, so the proposed strict v0.3.0 distribution excludes the whole control. Use original authorized source or historical version according to existing access; no new package claim or public npm submission.

For local hosts, property writes update model and shadow view but not necessarily attributes or user events. Read state after setting path or limit and after direct undo()/reset(); attribute changes likewise do not emit a user event. Existing shadow tree survives remount. This is abstract local graph state only, not real routing, distance, availability or safety guidance.

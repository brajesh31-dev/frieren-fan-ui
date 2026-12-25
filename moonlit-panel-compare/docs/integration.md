# Integration and lifecycle

Import the JavaScript module once in a browser. It registers the native custom element; no framework adapter or runtime dependency is needed. The standalone shell uses the sibling stylesheet, whereas an application embedding the element can style its surroundings itself.

A page may host as many instances as needed, each with a separate model. Configure the initial attribute before appending the element, or assign the numeric property afterward. The two-instance example demonstrates this explicitly; set the first to 100 while reading that the second stays 75. The internal range, SVG layers and capture ID are scoped to the instance. Disconnecting clears any active pointer state; reconnecting reuses the existing shadow tree and snapshot. Neither document nor window event handlers are installed.

Listening for the composed reveal event lets a parent display the corresponding state externally. Programmatic assignment is silent; re-read the state afterward. The original vector scene is generated internally and the separate catalog preview is a static original authored illustration, not the interactive input itself. There is no remote URL for the artwork and no storage or network operation. See the [API](../API.md) and [developer example](../examples/index.html).

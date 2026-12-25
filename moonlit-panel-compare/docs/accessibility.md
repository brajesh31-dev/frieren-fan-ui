# Accessible reveal control

The native range labeled Moonlight reveal remains the primary keyboard interface. Arrow keys adjust by one, Home and End choose the bounds, and browser-supported Page Up/Page Down adjust in larger increments. The value text says both moonlight and daylight percentages. Three native preset buttons expose a pressed state and offer large hit areas for direct selection. Focus indicators are visibly outlined.

Pointer movement on the scene offers an additional interaction, not the only route to a state. Primary pointer capture follows horizontal movement across the scene; vertical touch scrolling and cancellation remain supported. The model clamps the result, so dragging outside the scene cannot create an invalid reveal. The SVG is decorative to assistive technology; the scene has an accessible text description and the live output provides the exact proportions.

Reduced-motion mode disables the short visual clip and seam transitions without disabling any interactive operation. Test at 930, 390 and 320 pixels, including the narrow layout, focus navigation, and both independently configured instances. Automated tests cover these documented behaviors but are not a full accessibility certification.

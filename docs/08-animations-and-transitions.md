# Animations and transitions

Lenis is created once at the root through `ReactLenis`; no separate animation loop is created. The shell observes `prefers-reduced-motion` and omits Lenis when reduction is requested. Motion is used for one-shot, viewport-triggered reveals and mobile menu open/close. CSS transitions are brief and transform-focused. Global reduced-motion CSS suppresses animation and smooth scrolling.

There is no route-transition overlay; Next.js navigation remains immediate and native. If changing Lenis lifecycle, verify anchor links, browser history, touch scrolling, and cleanup.

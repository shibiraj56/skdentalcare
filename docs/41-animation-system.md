# Phase 06.1 — Animation System

The site continues to use Motion for React through the existing `LazyMotion` provider and `m` primitives.

## Motion language

- Hero: cinematic clip-path reveal with a restrained opacity/scale entrance.
- Content: light `whileInView` reveals for treatment cards, preserving reading order and avoiding scroll hijacking.
- Hover: small elevation and image scale changes reinforce card affordance without changing layout.
- Navigation and forms: existing focus, dialog, and reduced-motion behavior remain unchanged.

## Accessibility

The global reduced-motion rule shortens CSS transitions and animations. Motion-based reveals are non-essential and content remains present in the DOM. No autoplay audio or essential information depends on animation.

## Performance

Images are WebP, supporting sections are lazy-loaded, and the existing appointment chunk remains deferred through the IntersectionObserver boundary.

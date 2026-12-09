# Design System

## Direction
Contemporary Indian design studio: warm, material-led, editorial and premium. Real company photography is the primary visual asset; avoid a generic ecommerce look.

## Colour tokens
| Token | Hex | Usage |
|---|---|---|
| Ivory | #F4F0E8 | Main canvas |
| Sand | #D7C7B1 | Warm surfaces |
| Earth | #8A765E | Secondary accent |
| Olive | #626C57 | Accent/selected states |
| Charcoal | #272822 | Main text/dark sections |
| Bronze | #A77C50 | Restrained highlights |

Use accessible text contrast; bronze is decorative, not body text by default.

## Typography
Editorial headings: Cormorant Garamond (Georgia fallback). Body: Manrope (system sans fallback). UI labels: DM Sans (system sans fallback). Load efficiently with next/font when appropriate.

## Layout
Spacious editorial composition, image-led hero, concise headline and clear consultation CTA, alternating image/text sections, consistent project-card ratios, restrained borders/shadows and mobile-first layouts. No hover-only interactions.

## Motion
Respect prefers-reduced-motion and never hide essential content until animation completes. Hero order: photograph reveal, navigation, headline by line/word, supporting copy, CTA. Featured project cards: scroll-pinned stack on suitable desktop viewports; active card moves forward while previous card scales/fades subtly. Touch/reduced-motion fallback is a normal grid/gallery. About: split reveal and text stagger. Services: subtle image zoom. Process: line draw and step reveal. Portfolio: staggered reveal. CTA: subtle image reveal. No scroll hijacking or custom cursor on touch devices.

## Accessibility
Semantic anchors for navigation, buttons for actions, focus-visible styles, keyboard controls, accessible form errors, descriptive alt text and status not communicated by colour alone.

## Later 3D
One optional lazy-loaded room scene with static fallback. Keep navigation, core content and quotation form in HTML. 3D enhances material exploration but never blocks access.

# Design Audit and Credibility Refinement: w0036-onda-seaside-kitchen

## 1. Scope

This audit reviews the shipped visual system for the Seaside restaurant site against real-world sector expectations. The 3D renders are treated as placeholder illustrations that clients will replace with real photography, so every image slot must remain neutral, photo-ready, and independent of decorative frame styling.

## 2. Credibility Findings

- Checker tape, sticker label, rotated catch ticket, bright yellow fields, chunky offset shadows, and pill tabs felt like a pop-up kiosk instead of a destination restaurant.
- Playful display type and saturated chips reduced the perceived price point and made the menu harder to read like a real restaurant list.
- Dish and story images sat in busy coloured frames that would clash with food photography.

## 3. Revised Art Direction

Mediterranean dining editorial: warm ivory, deep sea, muted terracotta, Playfair Display, DM Sans, underline menu tabs, hairline forms, soft-radius cards and neutral photo frames.

## 4. Changes Applied

- Replaced Bricolage and bright yellow ribbon with Playfair Display, warm ivory, deep sea, and muted terracotta accents.
- Removed checker tape, sun disc, rotation, offset shadows, and pill tabs; menu now uses underline tabs and a clean paper panel with dotted leaders.
- Rebuilt reservations, story, journal, and CTA components with hairline structure, deep-sea summary card, and 6px controls.
- Standardised dish and story image framing on neutral cool-cream gradients ready for real food photography.

## 5. Photo-Ready Image Contract

All hero, card, journal, and detail image containers use restrained neutral gradients, consistent border radii, and `object-fit: contain` presentation. Replacing a Three.js PNG with real photography only requires updating the image file and, where appropriate, switching the object-fit treatment to `cover`.

## 6. Verification

- Playwright functional, accessibility, and responsive suite passes 10/10.
- Evidence package recaptured at revision 2 with fresh screenshots across desktop and mobile states.

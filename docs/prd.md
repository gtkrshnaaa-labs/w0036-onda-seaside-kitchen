# Product Requirements Document: Onda Seaside Kitchen

- Repository: `w0036-onda-seaside-kitchen`
- Sector: Restaurant and aperitivo bar
- Concept: Sunny seaside kitchen with a tabbed menu, table reservations, kitchen story, and journal
- Owner: gtkrshnaaa
- Status: Implemented (v1)
- Design direction: Mediterranean dining editorial with warm ivory, deep sea, muted terracotta, Playfair Display, and DM Sans

## 1. Product Summary
Onda Seaside Kitchen is a design stock restaurant site. It presents a five-category tabbed menu, a table reservation form with live summary, validation, and saved confirmation, the kitchen story, and three journal notes.

## 2. Goals
- Present a full seaside menu across five tabbed categories with prices, descriptions, and dietary tags.
- Let guests book a table with date, time, party size, seating area, and occasion, then persist the confirmation locally.
- Tell the kitchen and sourcing story with named people and suppliers.
- Deliver a sunlit Mediterranean poster identity that feels hand-built and celebratory.

## 3. Non-Goals
- No user accounts, payment processing, or backend service in v1.
- No third-party booking, CRM, or analytics integrations.

## 4. Target Audience
Harbour visitors, local lunch crowds, couples for dinner, and small groups looking for a relaxed seaside table.

## 5. Brand and Visual Direction
A photography-first coastal restaurant identity with framed hero imagery, underline menu tabs, hairline forms, soft-radius cards, and understated 6px controls. Restrained serif typography and generous spacing replace the checker-tape poster and offset shadows. This repository ships a bespoke `src/styles/site.css` with no shared template stylesheet.

## 6. Routes and Information Architecture
| Route | Purpose |
| --- | --- |
| `index.html` | Home with ribbon, poster hero, today strip, signature dishes, story band, aperitivo band, journal teaser, and CTA |
| `pages/menu.html` | Tabbed menu with five categories and dietary key |
| `pages/reservations.html` | Table reservation planner with live summary and saved confirmation |
| `pages/story.html` | Kitchen story, chef, suppliers, and room notes |
| `pages/journal.html` | Journal index with three notes |
| `pages/journal/<slug>.html` | Three journal articles with related links |

## 7. Key Interactions
- Five-tab menu sheet (Antipasti, Pasta, Grill, Dolci, Drinks) with dish panels and live status.
- Reservation planner with date, time slot, party stepper, seating area, occasion, live summary, validation, and localStorage persistence.
- Dietary tag key and kitchen notes on the menu page.
- Story page with chef, sourcing principles, suppliers, and room notes.
- Three journal notes with pull quotes and related menu or booking links.
- Six Three.js seaside still-life renders used across hero, menu, story, and journal.

## 8. Technical Constraints
- Static HTML, bespoke CSS, and classic deferred JavaScript.
- Works from `file://` and from an unprivileged nginx container with dynamic 50% host resource caps.
- Pinned dependencies: `@axe-core/playwright` 4.14.1, `@playwright/test` 1.65.2, `three` 0.187.0.
- Local state is stored in localStorage with a site-specific key prefix.

## 9. Accessibility and Performance
- Semantic landmarks, skip link, visible focus rings, keyboard-operable controls, live status regions, and zero automated axe violations.
- Bespoke Three.js scene renders are screenshotted through headless Chromium and optimized to 720px PNG assets.

## 10. Implementation Status
All routes, interaction models, Three.js visuals, automated tests, and sealed verification evidence are implemented in v1. Verification package: `tests/verifications/tasks/task-002-onda-seaside-kitchen/VERIFICATION.md`.

---
name: design-system-decisions
description: User's design system and copy decisions for the SAIF.OS portfolio
metadata:
  type: user
---

User's design brief (overrides the pasted master-prompt section 5):
- ONE flat accent color per mode, used sparingly (links, active states, key metrics). AI/ML = #7C8CFF, Dev = #3DDC97, Support = #FFB454.
- Base #050508; neutral gray text ramp: white at 92% / 64% / 40% opacity.
- Editorial layout: strong 12-column grid, generous whitespace, big confident typography, tight tracking on headings, small mono labels for metadata. 4/8px spacing scale, ONE border radius (10px), ONE shadow style.
- No rainbow gradients, no gradient text, no neon glows, no glass blur on every card. One subtle gradient only in the hero background.
- Motion with purpose: fewer, better animations only (page load, mode switch, project drawer, hover). Nothing bouncing or floating just to look busy.
- Copy: specific and plain. Real numbers from data only. No buzzwords ("passionate", "cutting-edge", "leveraging"). No emoji in headings, no generic icon-in-circle feature cards.
- Assets: user said SKIP all — headshot, screenshots, demo URLs, IEEE paper link. Use generated abstract visuals + clearly marked asset slots in data/assets.ts.
- Final pass: review every section as a design critic; remove anything template-looking.

Related: data/assets.ts holds the slots; lib/mode-config.ts holds flat accents; app/globals.css holds tokens.

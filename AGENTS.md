# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

The selected direction is Revision Atlas, the third displayed image from the SpaceToSpec visual directions. The full website implements the approved IA and copy across 27 routes. Preserve the working cinematic reveal, fictional case data, dark olive map, pale matcha sections and pastel evidence states.

Use the approved Cutaway Desk brand mark and outlined SpaceToSpec wordmark. The inset felt screen, brass worktop seam and tapered supports describe the workstation as an assembly of parts. Use the compact favicon at small sizes and the reversed lockup on the dark footer. Preserve icon-led menus, the architectural footer index, the scroll-scrubbed visual-first hero and bidirectional reveals. Keep the navbar visible while scrolling. Drive the desktop homepage product rail horizontally from vertical scroll, with native rail controls on touch, keyboard and reduced motion. Use the original drafting-inspired icon set. Maintain readable focus states and respect reduced motion.

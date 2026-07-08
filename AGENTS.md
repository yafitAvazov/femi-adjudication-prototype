# Project Guidance

## Design Direction

- The Figma screens are an interaction and UX reference only. Use them to understand page flow, screen purpose, hierarchy, and required actions.
- Do not copy the Figma visual style as the final UI. The final design should follow the current prototype language: clean healthcare dashboard, RTL Hebrew app shell, soft teal accents, white cards, subtle borders, restrained shadows, and clear green/red decision states.
- Prefer calm, scannable operational UI over decorative effects. Avoid heavy black borders, strong overlays, large shadows, and floating/rising hover effects unless specifically requested.
- Keep the reviewer workflow practical: list -> recommendation comparison -> original documents -> decision confirmation.

## Implementation Defaults

- Keep this a tiny static GitHub Pages project: plain HTML, CSS, and JavaScript.
- Do not add build tools, frameworks, packages, or backend services.
- Keep mock data realistic enough for a product-owner prototype. Hebrew comparison summaries should be normalized for review, while original documents may appear in their source language.
- Keep `LOCAL_PROJECT_CONTEXT.md` updated after every meaningful implementation, UX decision, behavior change, mock-data direction change, or project constraint change. This file is intentionally ignored by Git and is used as the local handoff/context file for future conversations.

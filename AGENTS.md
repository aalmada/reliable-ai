# Agent Instructions

## Project

This repository contains a TypeScript and Reveal.js presentation built with Vite. The deck is designed for a 20-minute talk plus Q&A. Preserve the existing APM configuration.

## Commands

- Install dependencies: `npm ci`.
- Start the presentation: `npm run dev`.
- Type-check and build: `npm run build`.
- Preview the production build: `npm run preview`.

## Presentation changes

- Keep slides in `src/main.ts` and corresponding extended notes in `src/extended-notes.ts` in the same order.
- Keep the deck concise and the presentation order deliberate; update the slide count and talk length in [README.md](./README.md) when they change.
- Preserve keyboard navigation, presenter notes, dark/light theme support, reduced-motion behavior, readable contrast, and the animated intro network.
- Keep light and dark themes visually equivalent: verify cards, code panels, diagrams, controls, portraits, and links in both themes.
- Verify factual claims against linked sources and distinguish illustrative visuals from measurements.
- Run `npm run build`; check affected slides in a browser. After content or visual changes, regenerate `reliable-ai-code.pdf` in the light theme and verify the PDF has one page per slide with clickable source links.
- Keep animation readable and secondary to slide content. Do not add motion that overrides `prefers-reduced-motion`.
- Do not hand-edit `package-lock.json`; update dependencies with npm. Do not add secrets to the project.

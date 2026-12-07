# Agent Instructions

## Project

This project is a TypeScript and Reveal.js presentation, built with Vite. Preserve the existing APM configuration.

## Commands

- Install dependencies: `npm ci`.
- Start the presentation: `npm run dev`.
- Type-check and build: `npm run build`.
- Preview the production build: `npm run preview`.

## Presentation changes

- Keep slides in `src/main.ts` and corresponding extended notes in `src/extended-notes.ts` in the same order.
- Preserve keyboard navigation, presenter notes, reduced-motion support, readable contrast, and the static PDF export.
- Verify factual claims against linked sources and distinguish illustrative visuals from measurements.
- Run `npm run build`; check affected slides in a browser and regenerate `reliable-ai-code.pdf` after content or visual changes. See [README.md](./README.md) for export instructions.
- Do not hand-edit `package-lock.json`; update dependencies with npm. Do not add secrets to the project.

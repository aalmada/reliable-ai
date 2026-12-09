# Engineering Reliability Around AI Coding Agents

A 20-minute presentation by Antão Almada on how to make AI-assisted software more predictable without trying to make the model deterministic.

The talk focuses on engineering the system around the model: selecting relevant source context, enforcing repeatable checks, preventing duplication and unnecessary complexity, and giving coding agents the instructions, skills, tools, and quality gates needed to finish work reliably. It covers context limits, code intelligence with `codebase-memory-mcp`, .NET formatters and Roslyn analyzers, tests, SonarQube, Deslop, AGENTS.md, agent skills, hooks, Agent Plugins, Intelligentium, and APM.

The browser deck includes presenter notes, animated diagrams, transitions, dark and light themes, and a static [PDF](./reliable-ai-code.pdf). Q&A is separate.

## Presentation

- **Live deck:** <https://antaoalmada.dev/reliable-ai/>
- **Downloadable PDF:** [reliable-ai-code.pdf](./reliable-ai-code.pdf)
- **Duration:** 19 slides in 20 minutes, plus Q&A

The presentation is available as a self-contained Reveal.js site and can be read offline after cloning the repository.

## License

The original presentation content and PDF are licensed under [CC BY 4.0](./LICENSE). Third-party software, links, trademarks, and referenced materials retain their respective licenses.

## Run the presentation

Use Node.js 20.19+ or 22.12+.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. Use the arrow keys or space bar to navigate, and press `S` for the speaker view and notes. Speaker view requires the local server and may require allowing pop-ups. Press `Esc` for the slide overview.

The deck is bundled locally and does not require an internet connection to present. The reference links open external websites. Motion is reduced when the operating system requests reduced motion.

## Build and preview

```bash
npm run build
npm run preview
```

The build checks TypeScript and creates the production site in `dist/`. Open the URL printed by the preview command to present the production build.

## Publish to GitHub Pages

The [Pages workflow](./.github/workflows/deploy-pages.yml) builds and deploys the presentation from `main`. It publishes the production site in `dist/` and includes the current light-theme `reliable-ai-code.pdf`.

In the repository settings, open **Pages** and select **GitHub Actions** as the build and deployment source. Pushes to `main` deploy automatically; use **Run workflow** in the Actions tab to deploy manually.

When a GitHub Release is published from a tag, the [release PDF workflow](./.github/workflows/attach-pdf-to-release.yml) attaches that tag's light-theme `reliable-ai-code.pdf`.

## Export a PDF

1. Start the development or preview server.
2. Open its URL in Chrome or Microsoft Edge with `?print-pdf&theme=light` appended, for example `http://localhost:5173/?print-pdf&theme=light`.
3. Print to PDF with landscape orientation, no margins, and background graphics enabled.

All fragments appear on their slide in the static PDF. Hyperlinks remain clickable. The presentation's speaker notes are not included. The included `reliable-ai-code.pdf` is a static export; regenerate it in the light theme after changing slide content or visuals, and verify that it has one page per slide.

## Edit the deck

- `src/main.ts` contains the slides, diagrams, citations, and primary presenter notes.
- `src/extended-notes.ts` contains additional presenter notes in slide order.
- `src/style.css` defines the visual system, motion, and print styling.

Keep the number and order of extended notes aligned with the slides. Review linked primary sources when updating technical claims, and test the browser presentation and PDF after changes.

# Repository overview

This is a static employee portal prototype for Fischer Connect. The application is implemented without a build step:

- `index.html` contains the complete page structure, the Blueprint chat panel, and inline vanilla JavaScript.
- `styles.css` contains the design system variables, component styles, and responsive breakpoints.
- `images/` contains the UI assets referenced by relative paths.
- `drift-detector/` contains a Playwright-based visual QA workflow and its generated Figma/live/comparison artifacts.

The page is served at `http://127.0.0.1:5501/index.html` in the configured VS Code Live Server setup (`.vscode/settings.json`).

# Commands

## Run the application

Use VS Code Live Server on port `5501`, or serve the repository root with any local HTTP server. Live Server is the repository-configured option.

```powershell
python -m http.server 5501
```

Then open `http://127.0.0.1:5501/index.html`.

`package.json` has no build script and `npm test` is intentionally a placeholder that exits with an error. There is currently no application test suite or lint command.

## Capture the live UI for drift analysis

Install Playwright dependencies if missing, then run the scanner from the `drift-detector` directory while the application is running on port `5501`:

```powershell
npm install
cd drift-detector
node scanner.js
```

The scanner writes `live-ui.json` and `live-ui.png` in `drift-detector/`. It opens Chromium at a 1440x900 viewport and captures all visible non-decorative elements.

## Run one drift workflow step

The Claude command files in `drift-detector/.claude/commands/` define the design QA stages:

- `figma-qa.md`: extract a provided Figma frame into `figma-ui.json`
- `design-drift.md`: compare `figma-ui.json` with `live-ui.json` and produce `comparison-results.json`
- `drift-report.md`: generate the self-contained `drift-report.html`

Use the corresponding command/agent only for design QA; do not modify application HTML or CSS in those steps.

# Architecture and state

- The app is one document: navigation, dashboard, feed, people/jobs cards, footer, and Blueprint chat all live in `index.html`.
- Interaction state is DOM/class-based rather than framework-managed. The mobile sidebar uses the `#nav-toggle` checkbox and sibling selectors in `styles.css`; Blueprint uses `blueprint-panel--open`, `blueprint-overlay--visible`, and `body.blueprint-open`; feed likes are toggled through `toggleLike(button)`.
- JavaScript is inline in `index.html`. Do not introduce a separate module unless the page structure is also reorganized.
- External assets are local files under `images/`. Google Fonts is the only external page dependency.
- The visual QA outputs are coupled to the fixed `http://127.0.0.1:5501/index.html` URL and 1440x900 scanner viewport; preserve these when changing the entry point or expected capture size.

# Code conventions

- CSS uses BEM-style component names such as `.topbar__brand`, `.feed-featured__image`, and `.blueprint-panel--open`.
- Shared layout, colors, font families, dimensions, radii, and shadows are declared as custom properties at the top of `styles.css`; reuse them instead of duplicating values.
- Responsive behavior is implemented in `@media (max-width: 1024px)`, `(max-width: 768px)`, and `(max-width: 480px)` blocks. The 768px breakpoint converts the sidebar to a fixed, checkbox-controlled drawer.
- Preserve accessibility attributes on interactive elements, including button types, labels, dialog roles, `aria-hidden`, and Escape-to-close behavior.
- Asset filenames are referenced exactly as written, with case-sensitive paths. Keep image references and `alt` text aligned with the HTML component.
- Generated drift artifacts (`live-ui.json`, `live-ui.png`, `comparison-results.json`, and `drift-report.html`) belong in `drift-detector/`; do not hand-edit generated values as source changes.

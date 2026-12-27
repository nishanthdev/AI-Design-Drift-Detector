# AI-Powered Design Drift Detector

**Automated Design QA using Figma MCP, Playwright, and Claude Code**

Detect differences between approved Figma designs and implemented web interfaces using AI-assisted design analysis.

## 1. Introduction

Design Drift Detector is a proof of concept (POC) that automates parts of the design quality assurance process.

During development, the implemented UI can gradually differ from the approved Figma design. Common differences include:

- Colors and typography
- Spacing and alignment
- Component dimensions
- Padding and margins
- Border radius and shadows
- Missing or incorrectly implemented components

Traditionally, designers and developers identify these differences through manual visual inspection.

This project explores an AI-assisted approach to make that process faster and more repeatable.

### Key capabilities

- Extract design information from Figma using Figma MCP.
- Automatically inspect a live web application using Playwright.
- Extract browser-computed UI properties.
- Compare Figma and implementation data using Claude Code.
- Identify and classify design differences.
- Generate an HTML Design Drift Report.

## 2. Architecture

The workflow uses five main technologies.

| Technology | Purpose |
|---|---|
| Figma | Approved design source of truth |
| Figma MCP | Connects Claude Code to Figma design context |
| Playwright | Inspects the live browser-rendered UI |
| Claude Code | Analyzes and compares design information |
| HTML/CSS | Presents the final design QA report |

### Workflow

```text
             FIGMA DESIGN
                  |
                  v
              FIGMA MCP
                  |
                  v
             CLAUDE CODE
                  |
             figma.json
                  |
                  |
LIVE WEB APP     |
      |          |
      v          |
  PLAYWRIGHT     |
      |          |
      v          |
 live-ui.json    |
 live-ui.png     |
      |          |
      +----------+
           |
           v
    /design-drift
           |
           v
   Drift Findings
           |
           v
    /drift-report
           |
           v
    drift-report.html
```

## 3. Prerequisites

Install the following before starting.

| Software | Purpose |
|---|---|
| Node.js (LTS) | JavaScript runtime |
| npm | Package management |
| Visual Studio Code | Code editor |
| Claude Code | AI-powered development environment |
| Figma account | Access to design files |
| Figma MCP | Design context integration |
| Git | Version control |

You will also need access to the Figma file you want to analyze.

## 4. Clone the repository

Open a terminal and run:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project:

```bash
cd AI-Design-Drift-Detector
```

Open the project in VS Code:

```bash
code .
```

## 5. Install Playwright

Navigate to the detector directory:

```bash
cd drift-detector
```

Install the project dependencies:

```bash
npm install
```

Install the Playwright Chromium browser:

```bash
npx playwright install chromium
```

Playwright will use Chromium to open and inspect the application.

## 6. Run the sample application

Open the `sample-app` folder in VS Code.

Use the Live Server extension to launch `index.html`.

For example:

```text
http://127.0.0.1:5500
```

Make sure the URL configured in `scanner.js` matches your application's local URL.

## 7. Run the automated UI scanner

Open a terminal inside `drift-detector`.

Execute:

```bash
node scanner.js
```

### What happens?

1. Playwright launches Chromium.
2. The browser opens the local application.
3. The scanner identifies visible DOM elements.
4. Browser-computed styles are extracted.
5. A screenshot of the application is captured.
6. The extracted information is saved as JSON.

### Generated files

```text
live-ui.json
live-ui.png
```

`live-ui.json` contains information such as:

- Element type and visible text
- Position and dimensions
- Typography
- Text and background colors
- Padding and margins
- Borders and border radius
- Shadows and opacity

`live-ui.png` contains the screenshot of the rendered application.

## 8. Configure Figma MCP

Figma MCP allows Claude Code to access structured information from selected Figma frames.

The recommended setup uses Figma's remote MCP server.

### Install the Figma plugin

Run:

```bash
claude plugin install figma@claude-plugins-official
```

Restart Claude Code.

Inside Claude Code:

1. Run `/plugin`.
2. Open the Installed tab.
3. Select the Figma plugin.
4. Authenticate with your Figma account.
5. Allow access.
6. Verify that the connection is active.

Alternatively, configure the remote MCP server manually:

```bash
claude mcp add --scope user --transport http figma https://mcp.figma.com/mcp
```

Restart Claude Code and verify the connection:

```text
/mcp
```

Official setup documentation:

https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/

## 9. Understand Claude Code custom commands

This project includes reusable prompt templates stored as Markdown files.

```text
drift-detector/
└── .claude/
    └── commands/
        ├── figma-qa.md
        ├── design-drift.md
        └── drift-report.md
```

Each Markdown file defines a separate task.

| Command | Purpose |
|---|---|
| `/figma-qa` | Extract design information from Figma |
| `/design-drift` | Compare Figma and live UI data |
| `/drift-report` | Generate the HTML report |

Start Claude Code from the `drift-detector` directory:

```bash
claude
```

## 10. Analyze the Figma design

Open your Figma file.

Select the frame you want to validate.

Right-click and choose:

**Copy link to selection**

In Claude Code, execute:

```text
/figma-qa PASTE_YOUR_FIGMA_LINK_HERE
```

Claude uses Figma MCP to inspect the selected frame.

The analysis extracts:

- Component names and types
- Visible text
- Position and dimensions
- Typography
- Colors
- Spacing
- Borders and radius
- Shadows

The command should save the structured output as:

```text
figma.json
```

## 11. Compare Figma and live implementation

Once both data sources are available:

```text
figma.json
live-ui.json
```

Execute:

```text
/design-drift
```

Claude reads the two files and identifies corresponding components using semantic information, visible text, position, size, and other available properties.

### Comparison categories

**Layout**
- Position
- Width and height
- Padding and margins
- Gap and alignment

**Typography**
- Font family
- Font size
- Font weight
- Line height
- Letter spacing

**Visual**
- Colors
- Borders
- Border radius
- Shadows
- Opacity

**Components**
- Missing components
- Unexpected components
- Incorrect variants
- Component mismatches

### Severity classification

| Severity | Description |
|---|---|
| HIGH | Major layout or component differences |
| MEDIUM | Noticeable visual or spacing differences |
| LOW | Minor visual inconsistencies |

The comparison command should save its results as:

```text
drift-findings.json
```

## 12. Generate the Design Drift Report

After the comparison is complete, execute:

```text
/drift-report
```

Claude reads:

- `drift-findings.json`
- `live-ui.png`

It generates a self-contained HTML report:

```text
drift-report.html
```

### Report contents

- Overall design match percentage
- Components compared
- Total mismatches
- High, medium, and low severity counts
- Component status table
- Live UI screenshot
- Figma versus live values
- Detailed findings
- Recommended fixes

Open `drift-report.html` in your browser to review the results.

## 13. Complete workflow

Once everything is configured, the complete process is:

**Step 1 — Scan the application**

```bash
node scanner.js
```

**Step 2 — Analyze the Figma frame**

```text
/figma-qa YOUR_FIGMA_LINK
```

**Step 3 — Compare both sources**

```text
/design-drift
```

**Step 4 — Generate the report**

```text
/drift-report
```

## 14. Troubleshooting

| Problem | Possible solution |
|---|---|
| Playwright cannot open the application | Check that Live Server is running and the URL in `scanner.js` is correct. |
| Chromium is missing | Run `npx playwright install chromium`. |
| Figma MCP is disconnected | Run `/mcp` and authenticate again. |
| Custom commands are not appearing | Check that Claude Code was started from `drift-detector` and that `.claude/commands` contains the Markdown files. |
| Figma data is missing | Run `/figma-qa` again and verify that `figma.json` exists. |
| Comparison cannot find input files | Verify that `figma.json` and `live-ui.json` exist in the expected directory. |
| Report cannot display the screenshot | Check that `live-ui.png` is available next to the generated HTML report and that the image path is correct. |

## 15. Current limitations

This is an experimental proof of concept, not a production-ready visual testing platform.

- DOM discovery and semantic component matching may not identify every component correctly.
- Complex responsive layouts and dynamic states may require additional testing.
- Some Figma properties may not be available through the selected design context.
- AI-generated findings should be reviewed by a designer or developer.
- The reported match percentage is an estimated comparison metric, not a certified pixel-perfect accuracy score.
- The current workflow requires separate commands for scanning, Figma analysis, comparison, and reporting.

## 16. Future enhancements

Potential improvements include:

- Fully automated end-to-end execution.
- Component-level scanning.
- Desktop, tablet, and mobile comparison.
- Pixel-level visual comparison.
- Design token validation.
- Automated UI fix suggestions.
- Design QA integration into CI/CD pipelines.
- Pull request comments for detected design drift.
- A single command to run the entire workflow.

## 17. Contributing

Contributions and suggestions are welcome.

You can contribute by:

- Improving component detection.
- Enhancing comparison logic.
- Adding support for other frontend frameworks.
- Improving the HTML report.
- Suggesting additional design QA checks.

Please open an issue before making significant changes.

## License

Choose and add an appropriate open-source license before publishing this repository.

---

**Built as a proof of concept to explore how AI can make design quality assurance more automated, consistent, and scalable.**

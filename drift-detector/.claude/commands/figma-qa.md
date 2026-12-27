# Figma Design QA Analysis

Analyze the Figma frame provided by the user using the Figma MCP server.

## Figma Source

The user will provide a Figma link to a selected frame.

Figma link:

N$ARGUMENTS

Use the Figma MCP server to inspect the selected frame.

Do not generate application code.

This task is strictly for design QA and design-to-implementation comparison.

## Objective

Treat the Figma design as the source of truth.

Identify the important visible UI components in the selected frame and extract their design properties.

## Components

Identify components such as:

- Navigation
- Header
- Hero sections
- Headings
- Paragraphs
- Buttons
- Inputs
- Search bars
- Cards
- Links
- Icons
- Images
- Containers
- Lists
- Tables
- Tabs
- Other meaningful UI components

Do not treat every Figma layer as a component.

Ignore:

- Decorative vector paths
- Invisible layers
- Background-only layers
- Unnecessary wrapper layers
- Design annotations
- Technical implementation layers

## Properties to Extract

For each meaningful UI component extract:

### Identity

- Component name
- Semantic type
- Visible text
- Component/variant name when available

### Layout

- X position
- Y position
- Width
- Height
- Alignment
- Padding
- Margin
- Gap

### Typography

- Font family
- Font size
- Font weight
- Line height
- Letter spacing
- Text alignment

### Colors

- Text color
- Background color
- Border color

### Visual

- Border
- Border width
- Border radius
- Shadow
- Opacity

### Component State

When available identify:

- Default
- Hover
- Active
- Disabled
- Selected
- Focused

## Output

Return structured JSON.

Use this structure:

{
  "source": "Figma",
  "frame": {
    "name": "",
    "url": ""
  },
  "components": [
    {
      "name": "",
      "type": "",
      "text": "",
      "variant": "",
      "position": {
        "x": 0,
        "y": 0
      },
      "size": {
        "width": 0,
        "height": 0
      },
      "layout": {
        "alignment": "",
        "padding": "",
        "margin": "",
        "gap": ""
      },
      "typography": {
        "fontFamily": "",
        "fontSize": "",
        "fontWeight": "",
        "lineHeight": "",
        "letterSpacing": "",
        "textAlign": ""
      },
      "colors": {
        "text": "",
        "background": "",
        "border": ""
      },
      "visual": {
        "border": "",
        "borderRadius": "",
        "shadow": "",
        "opacity": ""
      }
    }
  ]
}

## Important

Do not invent values.

If a property is not available from Figma, use null.

Do not generate code.

Do not modify project files.

Only return the design analysis and structured JSON.

create the json with name figma-ui,json
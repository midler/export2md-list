# Export to Markdown List

A FigJam plugin that turns selected stickies, shapes, text, sections and mind maps into a nested Markdown list, ready to paste into notes, docs, issues or task trackers.

## Features

- **Selection to Markdown**: converts the current selection into a nested list, keeping the hierarchy of sections, groups and their children
- **Mind map support**: select a single sticky, shape or text node and the plugin follows its connectors to build the whole branch as a nested list
- **Three list styles**: bullet (`-`), numbered (`1.`) or checklist (`- [ ]`)
- **Live update**: the output regenerates automatically whenever the selection changes
- **One-click copy** of the result to the clipboard
- **Resizable window**: small, medium and large sizes

## Usage

1. Open a FigJam file and run the plugin
2. Select the stickies, shapes, sections or the root of a mind map
3. Pick a list type
4. Click **Copy** and paste the Markdown wherever you need it

Example output for a small mind map:

```markdown
- Release plan
  - Design
    - Update tokens
  - Development
    - Build components
```

## Local installation

1. Clone this repository
2. Install dependencies and build: `npm install && npm run build`
3. In FigJam, go to `Plugins` → `Development` → `Import plugin from manifest…`
4. Select the `manifest.json` file from this folder

## Development

Built with TypeScript, Vite and the Figma Plugin API.

- `npm run build` — build the plugin
- `npm run watch` — rebuild on every change

# Design OS

A product planning and design tool that helps you define your product vision, sketch out your data shape, design your UI, and export production-ready components for implementation.

## Setup

```bash
npm install
```

## Development

```bash
npm run dev        # Start the Vite dev server
npm run build      # Type-check and build for production
npm run preview    # Preview the production build
npm run lint       # Run ESLint
```

## Using Design OS with Claude Code

Design OS is driven by slash commands in Claude Code. Run them in order for the best experience.

### 1. Product Vision

```
/design-os:product-vision
```

Define your product overview, roadmap sections, and data shape in one conversational flow. Generates `product/product-overview.md`, `product/product-roadmap.md`, and `product/data-shape/data-shape.md`.

Use `/design-os:product-roadmap` or `/design-os:data-shape` individually to update those files later.

### 2. Design Tokens

```
/design-os:design-tokens
```

Choose your color palette (from Tailwind) and typography (from Google Fonts). Generates `product/design-system/colors.json` and `product/design-system/typography.json`.

### 3. Application Shell

```
/design-os:design-shell
```

Design the persistent navigation and layout that wraps all sections. Generates `product/shell/spec.md` and shell components in `src/shell/components/`.

### 4. Section Design

For each section on your roadmap, run these commands:

```
/design-os:shape-section       # Define the spec, generate sample data + types
/design-os:sample-data         # Update sample data and types (after initial creation)
/design-os:design-screen       # Create screen design components
/design-os:screenshot-design   # Capture screenshots of the designs
```

### 5. Export

```
/design-os:export-product
```

Generate a complete handoff package in `product-plan/` with components, types, implementation instructions, and ready-to-use prompts for coding agents.

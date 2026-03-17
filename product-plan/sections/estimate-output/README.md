# Estimate Output

## Overview

The Estimate Output section displays a finalized estimate in two formats: an internal version (for Ravn) with full detail including AI-vs-human deltas, reasoning, risks, team recommendation, and comparable projects; and a client version (for SOW/proposals) with a clean presentation showing features, hour ranges, timeline, assumptions, and client-appropriate risk framing.

## User Flows

- After finalizing, user sees Internal view by default
- Toggle between Internal and Client tabs
- Internal: full feature breakdown with adjustment deltas, risks, team, comparables, changes summary
- Client: clean features with hours, timeline, assumptions, exclusions, risks
- Export either view as PDF
- Hours only — no dollar amounts

## Design Decisions

- Tab toggle provides clear separation between internal and external views
- Internal view documents every change for organizational learning
- Client view strips all internal data for professional presentation
- PDF export supports sharing outside the tool
- No cost/pricing — scope and hours only, cost handled elsewhere

## Data Shapes

**Entities:** FinalizedEstimate, OutputFeature, RemovedFeature, OutputRisk, OutputTeamRecommendation, OutputComparable, OutputAssumption, OutputExclusion, OutputTimeline

## Visual Reference

See `screenshot.png` files in `product/sections/estimate-output/` for the target UI design.

## Components Provided

- `EstimateOutput` — Tab container with header and export button
- `InternalView` — Full internal estimate with AI-vs-human comparisons
- `ClientView` — Clean client-facing presentation

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onToggleView` | User switches between Internal and Client tabs |
| `onExportPdf` | User clicks Export PDF |
| `onBack` | User navigates back |

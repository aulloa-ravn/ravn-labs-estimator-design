# PRD Ingestion

## Overview

The PRD Ingestion section is the entry point for creating a new estimate. Users provide a PRD via paste or file upload through a guided 3-step wizard, then Claude parses it into a structured estimation request. The user reviews and edits the extracted structure (features, technical constraints, ambiguities, implicit requirements) in a side-by-side view before proceeding to AI estimation.

## User Flows

- User clicks "New Estimate" and enters a step wizard
- Step 1: Enter project name (required) and optional client name
- Step 2: Choose input method (paste text or upload PDF/DOCX/MD), provide PRD content
- Step 3: Side-by-side review — original PRD on left, extracted structure on right
- User can edit, add, and remove features and ambiguities inline
- User confirms and proceeds to AI estimation, or saves as draft

## Design Decisions

- 3-step wizard provides clear progression without overwhelming the user
- Side-by-side review layout lets users compare extraction against the original PRD
- Collapsible groups (Features, Constraints, Ambiguities, Implicit Requirements) organize extracted data
- Processing view uses shimmer loading with status messages for AI parsing feedback
- Drag-and-drop file upload supports PDF, DOCX, and Markdown

## Data Shapes

**Entities:** DraftEstimate, ExtractedFeature, TechnicalConstraint, Ambiguity, ImplicitRequirement, ParsedResult, ProcessingState

## Visual Reference

See `screenshot.png` files in `product/sections/prd-ingestion/` for the target UI design.

## Components Provided

- `PrdIngestion` — Main wizard orchestrator managing steps, state, and transitions
- `WizardProgress` — Step progress indicator (Details → PRD Input → Review)
- `StepDetails` — Project name and client name form
- `StepPrdInput` — Tab toggle between paste textarea and file upload with drag-and-drop
- `StepReview` — Side-by-side PRD review with editable extracted structure
- `ProcessingView` — Skeleton/shimmer loading during AI parsing

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onSubmitDetails` | User submits project details (Step 1) |
| `onPasteText` | User pastes PRD text |
| `onUploadFile` | User uploads a file |
| `onEditFeature` | User edits a feature |
| `onAddFeature` | User adds a new feature |
| `onRemoveFeature` | User removes a feature |
| `onAddAmbiguity` | User adds a new ambiguity |
| `onRemoveAmbiguity` | User removes an ambiguity |
| `onProceedToEstimation` | User confirms and proceeds |
| `onSaveAsDraft` | User saves as draft |
| `onStepChange` | User navigates between steps |
| `onBack` | User navigates back |

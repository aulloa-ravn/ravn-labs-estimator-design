# PRD Ingestion

## Overview

The PRD Ingestion section is the entry point for creating a new estimate. Users provide a PRD via paste or file upload through a guided 3-step wizard, then a dedicated processing screen displays while Claude parses the document. The user reviews the extracted structure in a side-by-side view — editing only features — before proceeding to AI estimation.

## User Flows

- User clicks "New Estimate" and enters a step wizard
- Step 1 (Details): Enter project name (required) and optional client name
- Step 2 (PRD Input): Choose input method (paste text or upload PDF/DOCX/MD), provide PRD content
- After submitting the PRD, a dedicated processing screen displays with animated status messages while Claude parses the document
- Step 3 (Review): Side-by-side layout — original PRD on left, extracted structure on right
- User can edit feature names and descriptions inline
- User can add new features the AI missed
- User can remove features that are out of scope
- Technical constraints, ambiguities, and implicit requirements are displayed read-only (AI-surfaced for awareness)
- User confirms and proceeds to AI estimation
- User can save as draft from the review step only
- User can go back to previous steps to change input

## Design Decisions

- 3-step wizard provides clear progression without overwhelming the user
- Side-by-side review layout lets users compare extraction against the original PRD
- Collapsible groups (Features, Constraints, Ambiguities, Implicit Requirements) organize extracted data
- Features are the only editable items — constraints, ambiguities, and implicit requirements are read-only AI observations
- Dedicated processing screen provides animated feedback during AI parsing
- Drag-and-drop file upload supports PDF, DOCX, and Markdown
- Save as Draft is only available on the review step to prevent empty drafts

## Data Shapes

**Entities:** DraftEstimate, ExtractedFeature, TechnicalConstraint, Ambiguity, ImplicitRequirement, ParsedResult, ProcessingState

## Visual Reference

Screenshots:
- `prd-ingestion-details.png` — Step 1: Project details form
- `prd-ingestion-input.png` — Step 2: PRD paste/upload
- `prd-ingestion-processing.png` — Processing screen during AI parsing
- `prd-ingestion-review.png` — Step 3: Side-by-side review

## Components Provided

- `PrdIngestion` — Main wizard orchestrator managing steps, state, and transitions
- `WizardProgress` — Step progress indicator (Details -> PRD Input -> Review)
- `StepDetails` — Project name and client name form
- `StepPrdInput` — Tab toggle between paste textarea and file upload with drag-and-drop
- `StepReview` — Side-by-side PRD review with editable features and read-only constraints/ambiguities/requirements
- `ProcessingView` — Animated processing screen during AI parsing with progress bar and step indicators

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onSubmitDetails` | User submits project details (Step 1) |
| `onPasteText` | User pastes PRD text |
| `onUploadFile` | User uploads a file |
| `onEditFeature` | User edits a feature name or description |
| `onAddFeature` | User adds a new feature |
| `onRemoveFeature` | User removes a feature |
| `onProceedToEstimation` | User confirms and proceeds to AI estimation |
| `onSaveAsDraft` | User saves as draft (review step only) |
| `onStepChange` | User navigates between steps |
| `onBack` | User navigates back |

# Milestone 3: PRD Ingestion

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1–2 complete

---

## About This Handoff

**What you're receiving:**
- Finished UI designs (React components with full styling)
- Product requirements and user flow specifications
- Design system tokens (colors, typography)
- Sample data showing the shape of data components expect
- Test specs focused on user-facing behavior

**Your job:**
- Integrate these components into your application
- Wire up callback props to your routing and business logic
- Replace sample data with real data from your backend
- Implement loading, error, and empty states

The components are props-based — they accept data and fire callbacks. How you architect the backend, data layer, and business logic is up to you.

---

## Goal

Implement the PRD Ingestion feature — the entry point for creating a new estimate via a guided step wizard.

## Overview

Users provide a PRD via paste or file upload through a 3-step wizard. Claude parses it into a structured estimation request. The user reviews and edits the extracted structure (features, constraints, ambiguities) in a side-by-side view before proceeding to AI estimation.

**Key Functionality:**
- Step 1: Enter project name and optional client name
- Step 2: Paste PRD text or upload PDF/DOCX/MD file
- Step 3: Review AI-parsed structure with side-by-side original PRD and extracted items
- Edit, add, and remove extracted features and ambiguities inline
- Save as draft at any step, navigate back between steps
- Proceed to AI estimation when satisfied with extraction

## Components Provided

Copy from `product-plan/sections/prd-ingestion/components/`:

- `PrdIngestion.tsx` — Main wizard orchestrator
- `WizardProgress.tsx` — Step progress indicator (Details -> PRD Input -> Review)
- `StepDetails.tsx` — Project name and client name form
- `StepPrdInput.tsx` — Paste textarea and file upload with drag-and-drop
- `StepReview.tsx` — Side-by-side PRD review with editable extraction
- `ProcessingView.tsx` — Skeleton/shimmer loading during AI parsing

## Props Reference

See `types.ts` for full definitions. Key interfaces:

- `DraftEstimate` — The estimate being created (id, title, clientName, status)
- `ParsedResult` — AI output with projectOverview, features[], technicalConstraints[], ambiguities[], implicitRequirements[]
- `ExtractedFeature` — Feature with id, name, description, category (core/supporting/infrastructure)

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onSubmitDetails` | User submits project name + client name (Step 1) |
| `onPasteText` | User pastes PRD text (Step 2) |
| `onUploadFile` | User uploads a file (Step 2) |
| `onEditFeature` | User edits a feature name or description (Step 3) |
| `onAddFeature` | User adds a missed feature (Step 3) |
| `onRemoveFeature` | User removes an out-of-scope feature (Step 3) |
| `onAddAmbiguity` | User adds a new ambiguity (Step 3) |
| `onRemoveAmbiguity` | User removes an ambiguity (Step 3) |
| `onProceedToEstimation` | User confirms and proceeds to AI estimation |
| `onSaveAsDraft` | User saves current state as draft |
| `onStepChange` | User navigates between wizard steps |
| `onBack` | User navigates back |

## Expected User Flows

### Flow 1: Create Estimate from Pasted PRD

1. User clicks "New Estimate" from the sidebar
2. User enters project name "Mobile Banking App" and client name "FinCo"
3. User clicks "Next" to proceed to Step 2
4. User selects "Paste" tab and pastes PRD text into the textarea
5. User clicks "Parse PRD" to submit
6. **Outcome:** System shows processing state, then displays side-by-side review

### Flow 2: Review and Edit Extracted Features

1. User sees original PRD on the left, extracted structure on the right
2. User expands "Features" section and edits a feature name
3. User clicks "Add Feature" to add a feature the AI missed
4. User clicks the remove button on an out-of-scope feature
5. User clicks "Proceed to Estimation"
6. **Outcome:** Estimate transitions to AI estimation phase

### Flow 3: Save as Draft

1. User is on any step of the wizard
2. User clicks "Save as Draft"
3. **Outcome:** Estimate saved, user can return later to continue

## Empty States

- **No PRD content:** Show placeholder text in textarea guiding the user on what to paste
- **Upload area:** Show drag-and-drop zone with accepted file types (PDF, DOCX, MD)

## Testing

See `product-plan/sections/prd-ingestion/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/prd-ingestion/README.md` — Feature overview and design intent
- `product-plan/sections/prd-ingestion/tests.md` — UI behavior test specs
- `product-plan/sections/prd-ingestion/components/` — React components
- `product-plan/sections/prd-ingestion/types.ts` — TypeScript interfaces
- `product-plan/sections/prd-ingestion/sample-data.json` — Test data

## Done When

- [ ] Step wizard navigates through Details -> PRD Input -> Review
- [ ] Project name validation works (required field)
- [ ] Paste and upload input methods both work
- [ ] Processing state displays during AI parsing
- [ ] Side-by-side review shows original PRD and extracted structure
- [ ] Features can be edited, added, and removed inline
- [ ] Save as Draft works at every step
- [ ] Proceed to Estimation transitions correctly
- [ ] Responsive: side-by-side stacks on mobile

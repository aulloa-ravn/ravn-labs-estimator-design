# Milestone 4: PRD Ingestion

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1-3 complete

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

Users provide a PRD via paste or file upload through a 3-step wizard. After submitting the PRD, a dedicated processing screen displays with animated status messages while Claude parses the document. The user then reviews the extracted structure in a side-by-side view — editing only features — before proceeding to AI estimation.

**Key Functionality:**
- Step 1 (Details): Enter project name (required) and optional client name
- Step 2 (PRD Input): Paste PRD text or upload PDF/DOCX/MD file
- Dedicated processing screen with animated status messages during AI parsing
- Step 3 (Review): Side-by-side layout — original PRD on left, extracted structure on right
- Features are editable (edit name/description, add, remove)
- Technical constraints, ambiguities, and implicit requirements are read-only (AI-surfaced for awareness)
- Save as draft available only on the review step
- Navigate back between steps; proceed to AI estimation when satisfied

## Components Provided

Copy from `product-plan/sections/prd-ingestion/components/`:

- `PrdIngestion.tsx` — Main wizard orchestrator managing steps, state, and transitions
- `WizardProgress.tsx` — Step progress indicator (Details -> PRD Input -> Review)
- `StepDetails.tsx` — Project name and client name form
- `StepPrdInput.tsx` — Tab toggle between paste textarea and file upload with drag-and-drop
- `StepReview.tsx` — Side-by-side PRD review with editable features and read-only constraints/ambiguities/requirements
- `ProcessingView.tsx` — Animated processing screen during AI parsing with progress bar and step indicators

## Props Reference

See `types.ts` for full definitions. Key interfaces:

- `DraftEstimate` — The estimate being created (id, title, clientName, status)
- `ParsedResult` — AI output with projectOverview, features[], technicalConstraints[], ambiguities[], implicitRequirements[]
- `ExtractedFeature` — Feature with id, name, description, category (core/supporting/infrastructure)
- `ProcessingState` — Processing step with step number, message, and progress percentage

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onSubmitDetails` | User submits project name + client name (Step 1) |
| `onPasteText` | User pastes PRD text (Step 2) |
| `onUploadFile` | User uploads a file (Step 2) |
| `onEditFeature` | User edits a feature name or description (Step 3) |
| `onAddFeature` | User adds a missed feature (Step 3) |
| `onRemoveFeature` | User removes an out-of-scope feature (Step 3) |
| `onProceedToEstimation` | User confirms and proceeds to AI estimation |
| `onSaveAsDraft` | User saves current state as draft (review step only) |
| `onStepChange` | User navigates between wizard steps |
| `onBack` | User navigates back |

## Expected User Flows

### Flow 1: Create Estimate from Pasted PRD

1. User clicks "New Estimate" from the sidebar
2. User enters project name "Mobile Banking App" and client name "FinCo"
3. User clicks "Continue" to proceed to Step 2
4. User selects "Paste Text" tab and pastes PRD text into the textarea
5. User clicks "Parse with Claude" to submit
6. Dedicated processing screen appears with animated messages and progress bar
7. **Outcome:** Processing completes, side-by-side review loads

### Flow 2: Review and Edit Extracted Features

1. User sees original PRD on the left, extracted structure on the right
2. User expands "Features" section and edits a feature name via pencil icon
3. User clicks "Add a feature the AI missed" to add a new feature
4. User clicks the trash icon on an out-of-scope feature to remove it
5. Ambiguities, constraints, and implicit requirements are visible but read-only
6. User clicks "Proceed to Estimation"
7. **Outcome:** Estimate transitions to AI estimation phase

### Flow 3: Save as Draft

1. User is on the review step (Step 3)
2. User clicks "Save as Draft"
3. **Outcome:** Estimate saved, user can return later to continue

## Empty States

- **No PRD content:** Show placeholder text in textarea guiding the user on what to paste
- **Upload area:** Show drag-and-drop zone with accepted file types (PDF, DOCX, MD)
- **Processing:** Show animated status messages with progress bar

## Testing

See `product-plan/sections/prd-ingestion/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/prd-ingestion/README.md` — Feature overview and design intent
- `product-plan/sections/prd-ingestion/tests.md` — UI behavior test specs
- `product-plan/sections/prd-ingestion/components/` — React components
- `product-plan/sections/prd-ingestion/types.ts` — TypeScript interfaces
- `product-plan/sections/prd-ingestion/sample-data.json` — Test data
- `product-plan/sections/prd-ingestion/*.png` — Visual references

## Done When

- [ ] Step wizard navigates through Details -> PRD Input -> Review
- [ ] Project name validation works (required field)
- [ ] Paste and upload input methods both work
- [ ] Dedicated processing screen displays during AI parsing with animated status messages
- [ ] Side-by-side review shows original PRD and extracted structure
- [ ] Features can be edited, added, and removed inline
- [ ] Ambiguities, technical constraints, and implicit requirements are read-only
- [ ] Save as Draft is available only on the review step (not on Steps 1 or 2)
- [ ] Proceed to Estimation transitions correctly
- [ ] Responsive: side-by-side stacks on mobile

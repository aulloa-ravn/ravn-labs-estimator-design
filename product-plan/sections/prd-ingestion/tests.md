# Test Specs: PRD Ingestion

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

The PRD Ingestion wizard guides users through creating a new estimate by providing a PRD and reviewing AI-extracted structure. Key flows: project details entry, PRD input (paste/upload), AI parsing, and side-by-side review with inline editing.

---

## User Flow Tests

### Flow 1: Complete Wizard — Paste PRD

**Scenario:** User creates a new estimate by pasting PRD text

#### Success Path

**Setup:**
- No existing draft estimate
- AI parsing returns a valid ParsedResult

**Steps:**
1. User sees Step 1 (Details) with "Project Name" and "Client Name" fields
2. User types "Mobile Banking App" in the project name field
3. User types "FinCo" in the client name field
4. User clicks "Next"
5. User sees Step 2 (PRD Input) with "Paste" tab active
6. User pastes PRD text into the textarea
7. User clicks "Parse PRD"
8. Processing view appears with shimmer loading and status messages
9. Step 3 (Review) loads with side-by-side layout

**Expected Results:**
- [ ] Step 1 form accepts project name and client name
- [ ] "Next" button navigates to Step 2
- [ ] Textarea accepts pasted text
- [ ] Processing view shows during AI parsing
- [ ] Review step displays original PRD on left, extracted structure on right

#### Failure Path: Missing Project Name

**Steps:**
1. User leaves project name empty
2. User clicks "Next"

**Expected Results:**
- [ ] Form shows validation error: project name is required
- [ ] User remains on Step 1

### Flow 2: Upload File

**Scenario:** User uploads a PDF file instead of pasting

**Steps:**
1. User reaches Step 2
2. User clicks "Upload" tab
3. User drags a PDF file into the drop zone
4. Upload accepted, file name displayed

**Expected Results:**
- [ ] Tab toggle switches to Upload view
- [ ] Drag-and-drop zone accepts PDF files
- [ ] File name and type displayed after upload
- [ ] Invalid file types are rejected with error message

### Flow 3: Edit Extracted Features

**Scenario:** User modifies AI-extracted features during review

**Steps:**
1. User is on Step 3 (Review)
2. User clicks on a feature name to edit it
3. User changes the name from "User Authentication" to "OAuth 2.0 Authentication"
4. User clicks "Add Feature" button
5. User fills in new feature name and description
6. User clicks the remove button on an out-of-scope feature

**Expected Results:**
- [ ] Feature name is editable inline
- [ ] Edited feature name persists: shows "OAuth 2.0 Authentication"
- [ ] New feature appears in the list
- [ ] Removed feature disappears from the list
- [ ] onEditFeature, onAddFeature, onRemoveFeature callbacks fire correctly

### Flow 4: Save as Draft

**Scenario:** User saves work-in-progress at any step

**Steps:**
1. User is on any wizard step
2. User clicks "Save as Draft"

**Expected Results:**
- [ ] onSaveAsDraft callback fires
- [ ] Button is available on all 3 steps

### Flow 5: Navigate Between Steps

**Steps:**
1. User is on Step 2
2. User clicks "Back" to return to Step 1
3. Previously entered data is preserved

**Expected Results:**
- [ ] Back navigation works between all steps
- [ ] Form data persists when navigating back
- [ ] Progress indicator updates correctly

---

## Empty State Tests

### No Draft Estimate

**Setup:** No draftEstimate prop provided, fresh wizard

**Expected Results:**
- [ ] Wizard starts at Step 1 with empty fields
- [ ] Progress shows step 1 of 3

### No Parsed Result (Pre-parsing)

**Setup:** On Step 2, no parsedResult yet

**Expected Results:**
- [ ] Empty textarea with placeholder guidance text
- [ ] Upload zone shows accepted file types: PDF, DOCX, MD

---

## Component Interaction Tests

### WizardProgress
- [ ] Shows 3 steps: Details, PRD Input, Review
- [ ] Current step is highlighted
- [ ] Completed steps show checkmark

### StepPrdInput
- [ ] Tab toggle between "Paste" and "Upload"
- [ ] Textarea has placeholder text
- [ ] Upload zone shows drag-and-drop area with file type icons

### ProcessingView
- [ ] Shows shimmer/skeleton loading animation
- [ ] Displays status messages (e.g., "Parsing PRD...", "Extracting features...")
- [ ] Progress indicator updates

### StepReview
- [ ] Side-by-side layout on desktop
- [ ] Collapsible groups: Project Overview, Features, Technical Constraints, Ambiguities, Implicit Requirements
- [ ] "Proceed to Estimation" button at bottom

---

## Edge Cases

- [ ] Very long PRD text (10,000+ characters) renders without layout breaking
- [ ] Feature with very long name truncates properly
- [ ] Uploading multiple files replaces the previous one
- [ ] Rapid step navigation doesn't cause state issues
- [ ] Empty parsed result (no features extracted) shows appropriate message

---

## Accessibility Checks

- [ ] All form fields have associated labels
- [ ] Tab toggle is keyboard accessible
- [ ] File upload zone is keyboard accessible
- [ ] Step navigation works with keyboard
- [ ] Error messages are announced to screen readers

---

## Sample Test Data

```typescript
const mockDraftEstimate = {
  id: "est-001",
  title: "Mobile Banking App",
  clientName: "FinCo",
  status: "draft" as const,
  createdAt: "2025-01-15T10:00:00Z",
};

const mockParsedResult = {
  projectOverview: "A mobile banking application...",
  features: [
    { id: "f1", name: "User Authentication", description: "OAuth 2.0 login with biometric support", category: "core" as const },
    { id: "f2", name: "Account Dashboard", description: "Overview of all accounts and balances", category: "core" as const },
  ],
  technicalConstraints: [
    { id: "tc1", description: "Must support iOS 15+ and Android 12+" },
  ],
  ambiguities: [
    { id: "a1", question: "Should push notifications be included?", impact: "Could add 40-60 hours" },
  ],
  implicitRequirements: [
    { id: "ir1", name: "Error Handling", description: "Standard error states for network failures" },
  ],
};
```

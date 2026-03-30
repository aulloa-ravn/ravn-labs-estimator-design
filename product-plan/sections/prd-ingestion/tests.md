# Test Specs: PRD Ingestion

These test specs are **framework-agnostic**. Adapt them to your testing setup.

## Overview

The PRD Ingestion wizard guides users through creating a new estimate by providing a PRD and reviewing AI-extracted structure. Key flows: project details entry, PRD input (paste/upload), AI parsing with dedicated processing screen, and side-by-side review with inline feature editing (ambiguities/constraints are read-only).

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
4. User clicks "Continue"
5. User sees Step 2 (PRD Input) with "Paste Text" tab active
6. User pastes PRD text into the textarea (50+ characters)
7. User clicks "Parse with Claude"
8. Dedicated processing screen appears with animated status messages and progress bar
9. Step 3 (Review) loads with side-by-side layout

**Expected Results:**
- [ ] Step 1 form accepts project name and client name
- [ ] "Continue" button navigates to Step 2
- [ ] Textarea accepts pasted text; word count displayed below
- [ ] "Parse with Claude" button enabled only when text exceeds ~50 characters
- [ ] Processing screen shows animated status messages ("Parsing PRD...", "Extracting features...", etc.)
- [ ] Processing screen shows progress bar
- [ ] Review step displays original PRD on left, extracted structure on right

#### Failure Path: Missing Project Name

**Steps:**
1. User leaves project name empty
2. User clicks "Continue"

**Expected Results:**
- [ ] "Continue" button is disabled when project name is empty
- [ ] User remains on Step 1

### Flow 2: Upload File

**Scenario:** User uploads a PDF file instead of pasting

**Steps:**
1. User reaches Step 2
2. User clicks "Upload File" tab
3. User drags a PDF file into the drop zone
4. Upload accepted, file name and size displayed

**Expected Results:**
- [ ] Tab toggle switches to Upload view
- [ ] Drag-and-drop zone accepts PDF, DOCX, and Markdown files
- [ ] File name and size displayed after selection
- [ ] "Remove file" button clears the selection
- [ ] Invalid file types are not accepted

### Flow 3: Edit Extracted Features

**Scenario:** User modifies AI-extracted features during review

**Steps:**
1. User is on Step 3 (Review)
2. User hovers over a feature and clicks the edit (pencil) icon
3. User changes the name from "User Authentication" to "OAuth 2.0 Authentication"
4. User clicks "Save" on the inline edit form
5. User clicks "Add a feature the AI missed" button
6. User hovers over an out-of-scope feature and clicks the remove (trash) icon

**Expected Results:**
- [ ] Feature name and description are editable inline via edit icon
- [ ] Edited feature name persists after saving
- [ ] New feature can be added via the "Add a feature the AI missed" button
- [ ] Removed feature disappears from the list
- [ ] onEditFeature, onAddFeature, onRemoveFeature callbacks fire correctly

### Flow 4: Read-Only Sections

**Scenario:** Ambiguities, technical constraints, and implicit requirements are read-only

**Steps:**
1. User is on Step 3 (Review)
2. User expands the Ambiguities section
3. User expands the Technical Constraints section
4. User expands the Implicit Requirements section

**Expected Results:**
- [ ] Ambiguities are displayed read-only — no edit, add, or remove controls
- [ ] Technical constraints are displayed read-only
- [ ] Implicit requirements are displayed read-only
- [ ] Only the Features section has edit/add/remove controls

### Flow 5: Save as Draft

**Scenario:** User saves work-in-progress from the review step

**Steps:**
1. User is on Step 3 (Review)
2. User clicks "Save as Draft"

**Expected Results:**
- [ ] onSaveAsDraft callback fires
- [ ] "Save as Draft" button is only available on the review step (Step 3)
- [ ] "Save as Draft" is NOT available on Steps 1 or 2

### Flow 6: Navigate Between Steps

**Steps:**
1. User is on Step 2
2. User clicks "Back" to return to Step 1
3. Previously entered data is preserved

**Expected Results:**
- [ ] Back navigation works between all steps
- [ ] Form data persists when navigating back
- [ ] Progress indicator updates correctly
- [ ] Completed steps show checkmark in the progress indicator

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
- [ ] Current step is highlighted with ring indicator
- [ ] Completed steps show checkmark icon
- [ ] Completed steps are clickable to navigate back

### StepPrdInput
- [ ] Tab toggle between "Paste Text" and "Upload File"
- [ ] Textarea has placeholder text with guidance
- [ ] Word count displays below textarea when text is entered
- [ ] "Ready to parse" indicator shows when text exceeds 50 characters
- [ ] Upload zone shows drag-and-drop area with file type info

### ProcessingView
- [ ] Shows animated icon with pulse effect
- [ ] Displays "Analyzing your PRD" heading
- [ ] Current processing message updates progressively
- [ ] Progress bar fills as steps complete
- [ ] Step indicators show completed (filled), current (pulsing), and pending (dim) states

### StepReview
- [ ] Side-by-side layout on desktop (left: original PRD, right: extracted structure)
- [ ] Stacks vertically on mobile
- [ ] Collapsible sections: Features, Technical Constraints, Ambiguities, Implicit Requirements
- [ ] Feature count and ambiguity count shown in the header
- [ ] "Proceed to Estimation" button at bottom

---

## Edge Cases

- [ ] Very long PRD text (10,000+ characters) renders without layout breaking
- [ ] Feature with very long name truncates properly
- [ ] Uploading multiple files replaces the previous one
- [ ] Rapid step navigation doesn't cause state issues
- [ ] Empty parsed result (no features extracted) shows appropriate message
- [ ] Processing screen handles being shown and hidden rapidly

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

const mockProcessingStates = [
  { step: 1, message: "Parsing PRD...", progress: 20 },
  { step: 2, message: "Extracting features...", progress: 50 },
  { step: 3, message: "Identifying constraints...", progress: 75 },
  { step: 4, message: "Surfacing ambiguities...", progress: 100 },
];
```

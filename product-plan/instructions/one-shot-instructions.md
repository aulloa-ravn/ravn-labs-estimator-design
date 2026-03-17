# The Estimator — Complete Implementation Instructions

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

## Testing

Each section includes a `tests.md` file with UI behavior test specs. These are **framework-agnostic** — adapt them to your testing setup.

**For each section:**
1. Read `product-plan/sections/[section-id]/tests.md`
2. Write tests for key user flows (success and failure paths)
3. Implement the feature to make tests pass
4. Refactor while keeping tests green

---

## Product Overview

### Summary

The Estimator is an AI-augmented project scoping tool for Ravn where Claude generates a structured first-pass estimate from a PRD, a senior engineer validates and adjusts it with documented reasoning, and the system captures the delta to build organizational estimation intelligence over time.

### Planned Sections

1. **User Sign In** — Standalone authentication page with branded split layout, WorkOS AuthKit SSO integration, loading states during redirect, and inline error handling for failed or unauthorized sign-in attempts.
2. **PRD Ingestion** — Upload or paste a PRD and have Claude parse it into a structured estimation request — extracting project overview, feature list, technical constraints, and ambiguities for review before estimation.
3. **AI Estimation Engine** — Generate a comprehensive first-pass estimate including per-feature complexity ratings, hour ranges, confidence levels, project summary, team composition recommendation, and risk assessment.
4. **Human Review Workspace** — Review and adjust the AI estimate feature-by-feature with mandatory reasoning capture, modify risks and team composition, set overall confidence, and add context notes.
5. **Estimate Output** — View and export finalized estimates as internal (full detail with AI-vs-human deltas) or client-ready (clean, no internal notes) versions via web view and PDF.
6. **Historical Project Database** — Searchable archive of past Ravn projects with estimated-vs-actual hours, tech stack, lessons learned, and tags — powering comparable project recommendations for new estimates.
7. **Calibration Dashboard** — Track estimation accuracy over time across AI, individual estimators, and the organization — surfacing common miss patterns, bias trends, and category benchmarks to improve future estimates.

### Product Entities

- **User** — A Ravn employee who uses the system, authenticated via WorkOS AuthKit with role-based permissions
- **Estimate** — A project estimation created from a PRD, tracking the full lifecycle from draft through AI generation, human review, and finalization
- **EstimateFeature** — A discrete feature identified within an estimate, holding both AI sizing and human reviewer adjustments with reasoning
- **EstimateRisk** — A risk factor identified for an estimate with category, likelihood, impact, and mitigation strategy
- **EstimateTeamRecommendation** — Recommended team composition including team size, role mix, seniority needs, and specialist requirements
- **EstimateQuestion** — A clarification question surfaced by the AI that would significantly affect the estimate
- **EstimateComparable** — A link between a new estimate and a similar historical project with similarity score and reasoning
- **HistoricalProject** — A past Ravn project record with estimated-vs-actual hours, tech stack, team composition, features, challenges, and lessons learned
- **CalibrationEntry** — A record comparing predicted hours to actual hours after project completion
- **AILearning** — A captured insight derived from adjustment patterns and calibration data for improving future AI prompts

### Design System

**Colors:**
- Primary: indigo
- Secondary: amber
- Neutral: slate

**Typography:**
- Heading: Inter
- Body: Inter
- Mono: JetBrains Mono

### Implementation Sequence

Build this product in milestones:

1. **Shell** — Set up design tokens and application shell (collapsible sidebar with navigation)
2. **User Sign In** — Standalone authentication page with WorkOS AuthKit SSO
3. **PRD Ingestion** — Step wizard for uploading/pasting PRDs with AI parsing and review
4. **AI Estimation Engine** — Progressive AI estimate generation with feature breakdown, team, risks, and comparables
5. **Human Review Workspace** — Feature-by-feature review with mandatory reasoning for adjustments
6. **Estimate Output** — Internal and client-facing estimate views with PDF export
7. **Historical Project Database** — Searchable archive of past projects with add/edit capabilities
8. **Calibration Dashboard** — Accuracy tracking with AI, human, and org insights plus AI learnings

Each milestone has a dedicated instruction document in `product-plan/instructions/`.

---

# Milestone 1: Shell

> **Prerequisites:** None

## Goal

Set up the design tokens and application shell — the persistent chrome that wraps all sections.

## What to Implement

### 1. Design Tokens

Configure your styling system with these tokens:

- See `product-plan/design-system/tokens.css` for CSS custom properties
- See `product-plan/design-system/tailwind-colors.md` for Tailwind configuration
- See `product-plan/design-system/fonts.md` for Google Fonts setup

**Colors:** indigo (primary), amber (secondary), slate (neutral)
**Fonts:** Inter (heading + body), JetBrains Mono (mono)

### 2. Application Shell

Copy the shell components from `product-plan/shell/components/` to your project:

- `AppShell.tsx` — Main layout wrapper with collapsible sidebar
- `MainNav.tsx` — Navigation component with "New Estimate" CTA and nav items
- `UserMenu.tsx` — User menu with avatar, role badge, and sign-out

**Wire Up Navigation:**

| Nav Item | Route | Icon |
|----------|-------|------|
| New Estimate | /estimates/new | Plus |
| Estimates | /estimates | FileText |
| Projects | /projects | Database |
| Calibration | /calibration | BarChart3 |

**User Menu:**

The user menu expects:
- User name
- Email (optional)
- Role: partner, senior_engineer, engineer, or viewer
- Avatar URL (optional, falls back to initials)
- Logout callback

## Files to Reference

- `product-plan/design-system/` — Design tokens
- `product-plan/shell/README.md` — Shell design intent
- `product-plan/shell/components/` — Shell React components

## Done When

- [ ] Design tokens are configured (indigo/amber/slate colors, Inter/JetBrains Mono fonts)
- [ ] Shell renders with collapsible sidebar navigation
- [ ] Navigation links to correct routes
- [ ] "New Estimate" CTA button works
- [ ] User menu shows user info with role badge
- [ ] Sign-out action works
- [ ] Responsive: sidebar collapses on tablet, hamburger menu on mobile

---

# Milestone 2: User Sign In

> **Prerequisites:** Milestone 1 (Shell) complete

## Goal

Implement the User Sign In page — the standalone authentication entry point for the application.

## Overview

The sign-in page is a standalone full-page layout (no app shell) with a branded split design. Users authenticate via WorkOS AuthKit SSO with a single button click. The page handles loading states during SSO redirect and displays inline error messages for failed or unauthorized sign-in attempts.

**Key Functionality:**
- Split layout: branded left panel with product tagline, clean right panel with sign-in form
- Single "Sign in with SSO" button that initiates WorkOS AuthKit flow
- Loading state while redirecting to SSO provider
- Inline error handling with dismissible error banner and "Try Again" action
- Responsive: brand panel hidden on mobile, compact header shown instead
- Light and dark mode support

## Components Provided

Copy from `product-plan/sections/user-sign-in/components/`:

- `UserSignIn.tsx` — Full sign-in page with split layout, branding, SSO button, error handling, and responsive design

## Props Reference

See `types.ts` for full definitions. Key interfaces:

- `SignInState` — Current page state with status (idle/loading/error) and optional error
- `SignInError` — Error with code (sso_failed/unauthorized/session_expired/network_error), message, and description
- `Branding` — Product name, byline, tagline, and subtitle text

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onSignIn` | User clicks "Sign in with SSO" button |
| `onDismissError` | User clicks X to dismiss the error banner |
| `onRetry` | User clicks "Try again" link in the error banner |

## Expected User Flows

### Flow 1: Sign In via SSO

1. User arrives at the sign-in page (unauthenticated)
2. User sees branded split layout with "Sign in to The Estimator" heading
3. User clicks "Sign in with SSO" button
4. Button shows loading spinner with "Redirecting to SSO…"
5. **Outcome:** User redirected to WorkOS AuthKit, then back to app after auth

### Flow 2: Handle Authentication Error

1. SSO flow fails or user is not authorized
2. User is redirected back to sign-in page with error state
3. Error banner appears showing specific error message and description
4. User clicks "Try again" to retry or dismisses the error
5. **Outcome:** User can attempt sign-in again

### Flow 3: Session Expired

1. User's session expires while using the app
2. User is redirected to sign-in page with session_expired error
3. Error banner shows "Session expired — please sign in again"
4. User clicks "Sign in with SSO" to re-authenticate
5. **Outcome:** User re-authenticated and returned to the app

## Empty States

- **Idle state (default):** Clean sign-in page with no error banner, SSO button enabled
- **Loading state:** SSO button shows spinner, button disabled to prevent double-clicks

## Testing

See `product-plan/sections/user-sign-in/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/user-sign-in/README.md` — Feature overview and design intent
- `product-plan/sections/user-sign-in/tests.md` — UI behavior test specs
- `product-plan/sections/user-sign-in/components/` — React component
- `product-plan/sections/user-sign-in/types.ts` — TypeScript interfaces
- `product-plan/sections/user-sign-in/sample-data.json` — Test data with error scenarios
- `product-plan/sections/user-sign-in/user-sign-in.png` — Visual reference

## Done When

- [ ] Standalone sign-in page renders without app shell
- [ ] Split layout: branded left panel, sign-in form right panel
- [ ] "Sign in with SSO" button triggers WorkOS AuthKit flow
- [ ] Loading state shows spinner in button during redirect
- [ ] Error states display correctly for all error codes (sso_failed, unauthorized, session_expired, network_error)
- [ ] Error banner is dismissible
- [ ] "Try Again" action works
- [ ] Responsive: brand panel hidden on mobile (<768px)
- [ ] Dark mode supported

---

# Milestone 3: PRD Ingestion

> **Prerequisites:** Milestones 1–2 complete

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

---

# Milestone 4: AI Estimation Engine

> **Prerequisites:** Milestones 1–3 complete

## Goal

Implement the AI Estimation Engine — generating a comprehensive first-pass estimate with progressive loading.

## Overview

After the user confirms the parsed PRD, the AI generates a full estimate displayed on a single scrollable page. Sections appear progressively as the AI completes each part: project summary, feature breakdown, team recommendation, risk assessment, comparable projects, and clarification questions.

**Key Functionality:**
- Progressive section reveal as AI generates each part
- Project summary card with total hours (L/M/H), complexity, duration, effort distribution
- Feature table with expandable rows showing complexity, hours, confidence, assumptions, dependencies
- Team composition recommendation with role mix and reasoning
- Risk assessment table with category, likelihood, impact, mitigation
- Comparable historical projects with similarity scores
- Clarification questions with impact levels

## Components Provided

Copy from `product-plan/sections/ai-estimation-engine/components/`:

- `AIEstimationEngine.tsx` — Main page orchestrator with progressive reveal
- `ProjectSummaryCard.tsx` — Summary metrics card (hours, complexity, duration, effort split)
- `FeatureTable.tsx` — Compact feature table with expandable detail rows
- `TeamRecommendationCard.tsx` — Team size, role mix, and reasoning
- `RiskTable.tsx` — Risk factors with category, likelihood, impact, mitigation
- `ComparableProjectsSection.tsx` — Matched historical projects with similarity scores
- `ClarificationQuestionsSection.tsx` — AI-surfaced questions with impact levels
- `SectionShimmer.tsx` — Skeleton loading placeholder for progressive reveal

## Props Reference

Key interfaces from `types.ts`:

- `Estimate` — The estimate being generated
- `ProjectSummary` — Total hours (L/M/H), complexity, duration, effort distribution
- `EstimateFeature` — Feature with complexity, hours (L/M/H), confidence, assumptions, dependencies
- `TeamRecommendation` — Team size, role mix, seniority notes, specialist needs, reasoning
- `EstimateRisk` — Risk with category, description, likelihood, impact, mitigation
- `ComparableProject` — Historical match with similarity score, hours, key learning
- `ClarificationQuestion` — Question with context and impact level

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onStartReview` | User clicks "Start Review" to begin human review |
| `onSaveAndClose` | User clicks "Save & Close" to return to estimates list |
| `onExpandFeature` | User clicks a feature row to expand details |
| `onViewComparable` | User clicks a comparable project |
| `onBack` | User navigates back |

## Expected User Flows

### Flow 1: Watch AI Generate Estimate

1. User arrives from PRD Ingestion after confirming extraction
2. Sections appear progressively with shimmer loading states
3. User scrolls through completed sections while AI continues generating
4. All sections complete, "Start Review" button becomes prominent
5. **Outcome:** Full estimate visible with all 6 sections

### Flow 2: Review Feature Details

1. User clicks a feature row in the feature table
2. Row expands to show description, assumptions, and dependencies
3. User clicks again to collapse
4. **Outcome:** Feature details toggle open/closed

### Flow 3: Start Human Review

1. User reviews the full AI estimate
2. User clicks "Start Review" at the bottom
3. **Outcome:** Estimate transitions to in_review status, navigates to Human Review Workspace

## Empty States

- **No comparable projects:** Message encouraging adding historical projects to improve future estimates
- **Loading sections:** Shimmer/skeleton placeholder for each section until ready

## Testing

See `product-plan/sections/ai-estimation-engine/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/ai-estimation-engine/README.md` — Feature overview
- `product-plan/sections/ai-estimation-engine/tests.md` — UI behavior test specs
- `product-plan/sections/ai-estimation-engine/components/` — React components
- `product-plan/sections/ai-estimation-engine/types.ts` — TypeScript interfaces
- `product-plan/sections/ai-estimation-engine/sample-data.json` — Test data

## Done When

- [ ] Progressive loading reveals sections as AI generates them
- [ ] Project summary shows total hours, complexity, duration, effort split
- [ ] Feature table renders with expandable rows
- [ ] Complexity badges use correct color coding (simple=green, moderate=amber, complex=orange, very_complex=red)
- [ ] Team recommendation displays with role mix
- [ ] Risk table shows all risk factors with severity indicators
- [ ] Comparable projects display (or empty state if none)
- [ ] Clarification questions listed with impact levels
- [ ] "Start Review" and "Save & Close" actions work
- [ ] Responsive: tables collapse to cards on mobile

---

# Milestone 5: Human Review Workspace

> **Prerequisites:** Milestones 1–4 complete

## Goal

Implement the Human Review Workspace — feature-by-feature review with mandatory reasoning for every adjustment.

## Overview

An estimator reviews the AI-generated estimate one feature at a time. Each feature can be accepted, adjusted, split, or removed — with mandatory reasoning for changes. A progress bar tracks completion, and the "Finalize" button enables once all features are reviewed. After features, the reviewer edits risks, team composition, sets confidence, and adds notes.

**Key Functionality:**
- Feature-by-feature focused review with prev/next navigation
- Accept (one-click), Adjust (hours/complexity + reasoning), Split, Remove actions
- Progress bar showing X/N features reviewed
- Estimate-level review: risks, team, confidence, context notes
- Delta summary comparing AI vs. human totals before finalizing
- Finalize locks the estimate and transitions to output

## Components Provided

Copy from `product-plan/sections/human-review-workspace/components/`:

- `HumanReviewWorkspace.tsx` — Full review workspace with header, feature review, and estimate-level sections
- `FeatureReviewCard.tsx` — Single feature view with AI values, action buttons, and adjustment forms
- `ReviewProgressBar.tsx` — Visual progress indicator for feature review

## Props Reference

Key interfaces from `types.ts`:

- `ReviewEstimate` — Estimate in review with reviewer info and confidence
- `ReviewFeature` — Feature with AI values + human adjustments (reviewAction, humanHours, humanReasoning)
- `SplitFeature` — Sub-feature created from splitting
- `ReviewRisk` — Editable risk with human notes
- `ReviewTeamRecommendation` — AI + human team recommendation side by side

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onAcceptFeature` | Reviewer accepts AI estimate as-is |
| `onAdjustFeature` | Reviewer changes hours/complexity with reasoning |
| `onSplitFeature` | Reviewer splits feature into sub-features |
| `onRemoveFeature` | Reviewer removes feature as out of scope |
| `onNavigateFeature` | Reviewer jumps to a specific feature |
| `onNextFeature` / `onPrevFeature` | Navigate between features |
| `onEditRisk` / `onAddRisk` / `onRemoveRisk` | Risk modifications |
| `onEditTeam` | Team recommendation changes |
| `onSetConfidence` | Set overall confidence (high/medium/low) |
| `onUpdateNotes` | Update context notes |
| `onSaveProgress` | Save and continue later |
| `onFinalize` | Lock estimate and proceed to output |

## Expected User Flows

### Flow 1: Accept a Feature

1. Reviewer sees the current feature with AI estimate values
2. Reviewer clicks "Accept"
3. Progress bar updates, auto-advances to next feature
4. **Outcome:** Feature marked as accepted, no changes recorded

### Flow 2: Adjust a Feature

1. Reviewer clicks "Adjust" to open the adjustment form
2. Reviewer changes complexity and/or hour values
3. Reviewer types mandatory reasoning explaining the change
4. Reviewer clicks "Save Adjustment"
5. **Outcome:** Human values recorded alongside AI values with reasoning

### Flow 3: Finalize Estimate

1. All features have been reviewed (progress bar full)
2. Estimate-level section appears with risks, team, confidence, notes
3. Reviewer sets overall confidence to "Medium"
4. Reviewer adds context notes
5. Reviewer clicks "Finalize"
6. **Outcome:** Estimate locked, transitions to Estimate Output

## Testing

See `product-plan/sections/human-review-workspace/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/human-review-workspace/README.md` — Feature overview
- `product-plan/sections/human-review-workspace/tests.md` — UI behavior test specs
- `product-plan/sections/human-review-workspace/components/` — React components
- `product-plan/sections/human-review-workspace/types.ts` — TypeScript interfaces
- `product-plan/sections/human-review-workspace/sample-data.json` — Test data

## Done When

- [ ] Feature-by-feature view with prev/next navigation works
- [ ] Accept action marks feature without requiring reasoning
- [ ] Adjust form shows AI values alongside input fields with mandatory reasoning
- [ ] Split and Remove actions work with reasoning
- [ ] Progress bar updates accurately
- [ ] Finalize button enables only when all features reviewed
- [ ] Delta summary shows AI vs. human hour totals
- [ ] Risks can be added, edited, and removed
- [ ] Team recommendation is editable
- [ ] Overall confidence selector works
- [ ] Context notes save correctly
- [ ] Responsive on tablet and mobile

---

# Milestone 6: Estimate Output

> **Prerequisites:** Milestones 1–5 complete

## Goal

Implement the Estimate Output section — internal and client-facing views of finalized estimates with PDF export.

## Overview

Displays a finalized estimate in two formats via tab toggle. The internal view shows full detail including AI-vs-human deltas and reasoning. The client view shows a clean presentation suitable for proposals — no internal notes or AI comparisons. Both can be exported as PDF.

**Key Functionality:**
- Tab toggle between Internal and Client views
- Internal: feature table with hours, complexity, confidence, and human adjustment deltas
- Internal: risks, team composition, comparable projects, "Changes from AI" summary
- Client: clean feature list with descriptions and hour ranges
- Client: total hours, timeline, assumptions, exclusions, risk factors
- PDF export for either view
- Hours only — no dollar amounts

## Components Provided

Copy from `product-plan/sections/estimate-output/components/`:

- `EstimateOutput.tsx` — Tab container with header and export button
- `InternalView.tsx` — Full internal estimate with AI-vs-human comparisons
- `ClientView.tsx` — Clean client-facing estimate presentation

## Props Reference

Key interfaces from `types.ts`:

- `FinalizedEstimate` — Finalized estimate with total hours, confidence, reviewer name
- `OutputFeature` — Feature with both AI and final hours, wasAdjusted flag, adjustment reasoning
- `RemovedFeature` — Feature removed during review with reasoning
- `OutputRisk` — Risk with clientFacing description for the client view
- `OutputTimeline` — Timeline phases with weeks
- `OutputAssumption` / `OutputExclusion` — Assumptions and explicit exclusions

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onToggleView` | User switches between Internal and Client tabs |
| `onExportPdf` | User clicks Export PDF |
| `onBack` | User navigates back |

## Expected User Flows

### Flow 1: Review Internal Estimate

1. User arrives from Human Review Workspace after finalizing
2. Internal tab is active by default
3. User scrolls through feature breakdown, adjustment deltas, risks, team, comparables
4. **Outcome:** Full internal estimate visible with all review changes documented

### Flow 2: Switch to Client View

1. User clicks "Client" tab
2. View switches to clean presentation without internal notes
3. Features show descriptions and final hour ranges only
4. **Outcome:** Client-ready estimate displayed

### Flow 3: Export PDF

1. User is viewing either Internal or Client tab
2. User clicks "Export PDF"
3. **Outcome:** PDF download of the currently active view

## Testing

See `product-plan/sections/estimate-output/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/estimate-output/README.md` — Feature overview
- `product-plan/sections/estimate-output/tests.md` — UI behavior test specs
- `product-plan/sections/estimate-output/components/` — React components
- `product-plan/sections/estimate-output/types.ts` — TypeScript interfaces
- `product-plan/sections/estimate-output/sample-data.json` — Test data

## Done When

- [ ] Tab toggle switches between Internal and Client views
- [ ] Internal view shows full feature table with AI-vs-human deltas
- [ ] Internal view shows risks, team, comparables, and changes summary
- [ ] Client view shows clean feature list without internal data
- [ ] Client view shows timeline, assumptions, and exclusions
- [ ] Export PDF works for both views
- [ ] No dollar amounts anywhere — hours only
- [ ] Responsive: readable on tablet, stacks on mobile

---

# Milestone 7: Historical Project Database

> **Prerequisites:** Milestones 1–6 complete

## Goal

Implement the Historical Project Database — a searchable archive of past Ravn projects powering comparable project recommendations.

## Overview

Users browse a sortable table of past projects with search, filtering, and detail views. Projects include estimated-vs-actual hours, tech stack, team composition, features built, lessons learned, and tags. This data feeds the comparable projects section in the AI Estimation Engine.

**Key Functionality:**
- Sortable project table with columns: name, client, tech stack, est. hours, actual hours, accuracy %, date
- Search by name, client, or keyword
- Filter by tags, tech stack, date range, and accuracy range
- Slide-out drawer for full project details
- Add/edit project modal form
- Accuracy color coding (green within 10%, amber 10-25%, red 25%+)

## Components Provided

Copy from `product-plan/sections/historical-project-database/components/`:

- `HistoricalProjectDatabase.tsx` — Main page with table, drawer, and modal orchestration
- `FilterBar.tsx` — Search input and filter controls
- `ProjectTable.tsx` — Sortable project table with accuracy indicators
- `ProjectDrawer.tsx` — Slide-out detail panel
- `ProjectFormModal.tsx` — Add/edit project form

## Props Reference

Key interfaces from `types.ts`:

- `HistoricalProject` — Full project record with all fields
- `ProjectFeature` — A feature built in a project (id, name)
- `ProjectFilters` — Active filter state (search, tags, techStack, dateRange, accuracyRange)
- `SortState` — Active sort column and direction

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onSearch` | User types in search input |
| `onFilter` | User changes any filter |
| `onViewProject` | User clicks a project row |
| `onAddProject` | User submits the add project form |
| `onEditProject` | User submits the edit project form |
| `onSort` | User clicks a sortable column header |
| `onClearFilters` | User clicks "Clear All Filters" |

## Expected User Flows

### Flow 1: Browse and Search Projects

1. User navigates to Projects from the sidebar
2. User sees table of all historical projects
3. User types "React" in the search bar
4. Table filters to matching projects
5. **Outcome:** Filtered project list displayed

### Flow 2: View Project Details

1. User clicks a project row
2. Slide-out drawer opens from the right with full details
3. User sees metrics, tech stack, features, challenges, lessons learned
4. **Outcome:** Full project context visible

### Flow 3: Add a New Project

1. User clicks "Add Project" button
2. Modal form opens with all fields
3. User fills in project name, client, hours, tech stack, features, lessons
4. User clicks "Save"
5. **Outcome:** New project appears in the table

## Empty States

- **No projects:** Message encouraging users to add their first project to start building estimation intelligence
- **No search results:** Message indicating no projects match the current filters

## Testing

See `product-plan/sections/historical-project-database/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/historical-project-database/README.md` — Feature overview
- `product-plan/sections/historical-project-database/tests.md` — UI behavior test specs
- `product-plan/sections/historical-project-database/components/` — React components
- `product-plan/sections/historical-project-database/types.ts` — TypeScript interfaces
- `product-plan/sections/historical-project-database/sample-data.json` — Test data

## Done When

- [ ] Project table renders with all columns
- [ ] Sorting works on all sortable columns
- [ ] Search filters projects by name, client, keyword
- [ ] Tag and tech stack filters work
- [ ] Accuracy color coding displays correctly
- [ ] Slide-out drawer shows full project details
- [ ] Add project modal form validates and saves
- [ ] Edit project works from the drawer
- [ ] Empty state shows when no projects exist
- [ ] Responsive: table becomes card list on mobile, drawer becomes full-screen

---

# Milestone 8: Calibration Dashboard

> **Prerequisites:** Milestones 1–7 complete

## Goal

Implement the Calibration Dashboard — tracking estimation accuracy across AI, human estimators, and the organization.

## Overview

The dashboard shows top-level KPI cards and four tabs of calibration data. Users can enter actual hours for completed estimates, view accuracy trends, explore bias patterns, and review AI learnings that improve future estimates.

**Key Functionality:**
- KPI summary cards: total estimates, average accuracy, adjustment rate, AI trend
- AI Calibration tab: accuracy over time chart, adjustment rate by category, top adjustment patterns
- Human Calibration tab: aggregate accuracy, bias distribution, accuracy by category
- Org Insights tab: org-wide accuracy, common miss patterns with multipliers, category benchmarks
- AI Learnings tab: read-only list of active learnings with category, confidence, source count
- Enter Actuals modal: total hours, optional per-feature breakdown, variance notes
- Date range filter for scoping dashboard data

## Components Provided

Copy from `product-plan/sections/calibration-dashboard/components/`:

- `CalibrationDashboard.tsx` — Main dashboard with KPI cards and tab navigation
- `KPICards.tsx` — Top-level summary metric cards
- `AICalibrationTab.tsx` — AI accuracy and adjustment pattern charts
- `HumanCalibrationTab.tsx` — Human estimator accuracy and bias
- `OrgInsightsTab.tsx` — Organization-wide insights and benchmarks
- `AILearningsTab.tsx` — Read-only AI learnings list
- `EnterActualsModal.tsx` — Modal for entering actual hours after project completion

## Props Reference

Key interfaces from `types.ts`:

- `CalibrationSummary` — Top-level KPIs (total estimates, accuracy, adjustment rate, AI trend)
- `AICalibrationData` — Accuracy over time, adjustment rates, patterns
- `HumanCalibrationData` — Overall accuracy, bias distribution, category accuracy
- `OrgInsights` — Org accuracy, miss patterns, category benchmarks
- `AILearning` — Learning with category, confidence, source count
- `PendingActual` — Estimate awaiting actual hours entry
- `CalibrationEntry` — Completed calibration record

**Callback props:**

| Callback | Triggered When |
|----------|---------------|
| `onEnterActuals` | User submits actual hours for an estimate |
| `onTabChange` | User switches between dashboard tabs |
| `onDateRangeChange` | User changes the date range filter |
| `onExport` | User clicks export button |

## Expected User Flows

### Flow 1: Review AI Calibration

1. User navigates to Calibration from the sidebar
2. User sees KPI summary cards at the top
3. AI Calibration tab is active by default
4. User views accuracy trend chart and adjustment patterns
5. **Outcome:** AI performance metrics visible

### Flow 2: Enter Actual Hours

1. User sees a pending actuals indicator on the dashboard
2. User clicks "Enter Actuals" on a completed estimate
3. Modal opens with total hours input and per-feature breakdown
4. User enters actual hours and variance notes
5. User clicks "Save"
6. **Outcome:** Calibration entry recorded, accuracy metrics update

### Flow 3: Explore Organizational Insights

1. User clicks the "Org Insights" tab
2. User sees common miss patterns (e.g., "React features take 1.3x estimates")
3. User reviews category benchmarks and risk materialization rate
4. **Outcome:** Organization-wide estimation patterns visible

### Flow 4: Review AI Learnings

1. User clicks the "AI Learnings" tab
2. User sees list of active learnings derived from past corrections
3. Each learning shows category, confidence score, and source estimate count
4. **Outcome:** Transparency into what the AI has learned

## Empty States

- **No calibration data:** Message explaining that data appears after estimates are completed and actuals entered
- **No pending actuals:** Clean state, no banner needed
- **No AI learnings:** Message explaining learnings generate after sufficient calibration data

## Testing

See `product-plan/sections/calibration-dashboard/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/calibration-dashboard/README.md` — Feature overview
- `product-plan/sections/calibration-dashboard/tests.md` — UI behavior test specs
- `product-plan/sections/calibration-dashboard/components/` — React components
- `product-plan/sections/calibration-dashboard/types.ts` — TypeScript interfaces
- `product-plan/sections/calibration-dashboard/sample-data.json` — Test data

## Done When

- [ ] KPI cards display with correct metrics and trend indicators
- [ ] Tab navigation works between all 4 tabs
- [ ] AI Calibration tab shows accuracy charts and adjustment patterns
- [ ] Human Calibration tab shows aggregate accuracy and bias distribution
- [ ] Org Insights tab shows miss patterns with multipliers and benchmarks
- [ ] AI Learnings tab lists active learnings with metadata
- [ ] Enter Actuals modal opens, validates, and saves
- [ ] Date range filter scopes all dashboard data
- [ ] Empty states display when no data exists
- [ ] Responsive: charts stack on mobile, tabs scroll horizontally

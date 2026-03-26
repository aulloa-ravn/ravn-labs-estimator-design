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

## Implementation Order

1. **Shell** — Design tokens and application shell (navigation, layout)
2. **User Sign In** — Standalone SSO sign-in page
3. **Estimate List** — Central hub for browsing and managing estimates
4. **PRD Ingestion** — Guided wizard for creating estimates from PRDs
5. **AI Estimation Engine** — AI-powered estimate generation with processing screen
6. **Human Review Workspace** — Feature-by-feature review with mandatory reasoning
7. **Estimate Output** — Internal and client-facing views with PDF export
8. **Historical Project Database** — Searchable archive of past projects
9. **Calibration Dashboard** — Accuracy tracking and AI learning insights

---

# Milestone 1: Shell

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** None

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

| Nav Item     | Route          | Icon      |
| ------------ | -------------- | --------- |
| New Estimate | /estimates/new | Plus      |
| Estimates    | /estimates     | FileText  |
| Projects     | /projects      | Database  |
| Calibration  | /calibration   | BarChart3 |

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

# Milestone 2: User Sign In

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestone 1 (Shell) complete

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

| Callback         | Triggered When                                   |
| ---------------- | ------------------------------------------------ |
| `onSignIn`       | User clicks "Sign in with SSO" button            |
| `onDismissError` | User clicks X to dismiss the error banner        |
| `onRetry`        | User clicks "Try again" link in the error banner |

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

# Milestone 3: Estimate List

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1-2 complete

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

Implement the Estimate List — the central hub for browsing, filtering, and managing all estimation projects.

## Overview

The Estimate List is the primary workspace users see after signing in. It displays a dense, filterable table of every estimate with summary stats at the top. Users can search, filter by status/estimator/type/date range, sort columns, navigate to estimates, and perform management actions (assign reviewer, archive, delete).

**Key Functionality:**

- Summary stats bar: total estimates, in-review count, average accuracy
- Dense table with columns: project name, client, type, status, hours (likely), confidence, estimator, date created
- Search by project name or client name
- Filter by status (draft, ai_generated, in_review, finalized, archived)
- Filter by assigned estimator (populated from unique reviewers)
- Filter by project type (web_app, mobile_app, api, data_pipeline, integration, other)
- Filter by date range (From/To date popover, 330px wide)
- Sort by date created, project name, or total hours
- Row actions via three-dot menu: Assign Estimator, Archive, Delete (with confirmation)
- Status badges with color coding
- Click-to-navigate: row click navigates to appropriate section based on status
- Empty state with guidance for first-time users

## Components Provided

Copy from `product-plan/sections/estimate-list/components/`:

- `EstimateList.tsx` — Main page with stats, filter bar, and table orchestration
- `EstimateTable.tsx` — Sortable table with status badges, confidence indicators, row actions, and mobile card layout
- `EstimateFilterBar.tsx` — Search input, Status dropdown, Estimator dropdown, Type dropdown, Date Range popover, and clear controls
- `StatsBar.tsx` — Summary metric cards (total estimates, in review, average accuracy)

## Props Reference

Key interfaces from `types.ts`:

- `Estimate` — Full estimate record with title, client, projectType, status, hours, confidence, reviewer, dates
- `ProjectType` — Union type: "web_app" | "mobile_app" | "api" | "data_pipeline" | "integration" | "other"
- `UserSummary` — User with id, name, and role
- `EstimateStats` — Aggregate stats with total count, status counts, and average accuracy
- `EstimateStatusCounts` — Count per status (draft, ai_generated, in_review, finalized, archived)

**Callback props:**

| Callback           | Triggered When                                                    |
| ------------------ | ----------------------------------------------------------------- |
| `onEstimateClick`  | User clicks an estimate row to navigate                           |
| `onAssignReviewer` | User assigns or reassigns a reviewer via row menu                 |
| `onArchive`        | User archives an estimate via row menu                            |
| `onDelete`         | User deletes an estimate (after confirmation in row menu)         |
| `onFilterChange`   | Filters change (status, search, reviewer, projectType, dateRange) |
| `onSortChange`     | Sort field or direction changes                                   |

## Expected User Flows

### Flow 1: Browse and Search

1. User signs in and lands on the Estimate List
2. Summary stats show at the top
3. User types "Banking" in the search input
4. Table filters to matching estimates
5. **Outcome:** Filtered list displayed with result count

### Flow 2: Filter by Status, Estimator, Type, and Date Range

1. User clicks the "Status" dropdown and selects "In Review"
2. User clicks the "Estimator" dropdown and selects a reviewer
3. User clicks the "Type" dropdown and selects "Web App"
4. User clicks "Date Range" and enters From/To dates in the popover
5. User clicks "Clear all" to reset
6. **Outcome:** Filters applied and cleared correctly

### Flow 3: Navigate to Estimate

1. User clicks on an estimate row
2. Navigation fires based on the estimate's status
3. **Outcome:** User navigated to the appropriate section (PRD Ingestion for drafts, AI Engine for ai_generated, etc.)

### Flow 4: Delete with Confirmation

1. User clicks the three-dot menu on a row
2. User clicks "Delete"
3. Button changes to "Confirm delete" with red highlight
4. User clicks "Confirm delete"
5. **Outcome:** onDelete callback fires with estimate ID

## Empty States

- **No estimates:** Centered empty state with icon, "No estimates yet" heading, and guidance to create first estimate
- **No search results:** "Showing 0 of X estimates" text

## Testing

See `product-plan/sections/estimate-list/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/estimate-list/README.md` — Feature overview
- `product-plan/sections/estimate-list/tests.md` — UI behavior test specs
- `product-plan/sections/estimate-list/components/` — React components
- `product-plan/sections/estimate-list/types.ts` — TypeScript interfaces
- `product-plan/sections/estimate-list/sample-data.json` — Test data
- `product-plan/sections/estimate-list/*.png` — Visual references

## Done When

- [ ] Stats bar renders with correct summary metrics
- [ ] Table displays all estimates with correct status badges
- [ ] Type column shows project type badge (or dash for null) between Client and Status
- [ ] Status badges use correct colors (draft=gray, ai_generated=blue, in_review=amber, finalized=green, archived=stone)
- [ ] Search filters by project name and client name
- [ ] Status dropdown filter works with clear option
- [ ] Estimator dropdown filter works, populated from unique reviewers
- [ ] Type dropdown filter works with all 6 project type options
- [ ] Date Range popover filter works with From/To date inputs
- [ ] Sorting works on project name, hours, and date columns
- [ ] Row click navigates to the correct section based on estimate status
- [ ] Three-dot menu shows correct actions per estimate
- [ ] Delete requires two clicks (initial + confirm)
- [ ] Empty state displays when no estimates exist
- [ ] Responsive: table becomes card list on mobile (< lg breakpoint)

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

| Callback                | Triggered When                                       |
| ----------------------- | ---------------------------------------------------- |
| `onSubmitDetails`       | User submits project name + client name (Step 1)     |
| `onPasteText`           | User pastes PRD text (Step 2)                        |
| `onUploadFile`          | User uploads a file (Step 2)                         |
| `onEditFeature`         | User edits a feature name or description (Step 3)    |
| `onAddFeature`          | User adds a missed feature (Step 3)                  |
| `onRemoveFeature`       | User removes an out-of-scope feature (Step 3)        |
| `onProceedToEstimation` | User confirms and proceeds to AI estimation          |
| `onSaveAsDraft`         | User saves current state as draft (review step only) |
| `onStepChange`          | User navigates between wizard steps                  |
| `onBack`                | User navigates back                                  |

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

# Milestone 5: AI Estimation Engine

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1-4 complete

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

Implement the AI Estimation Engine — a dedicated processing screen followed by a comprehensive estimate detail view with progressive loading.

## Overview

When the user clicks "Proceed to Estimation" in PRD Ingestion, a dedicated processing screen appears with animated status messages while the AI generates the estimate. Once complete, the estimate detail view displays six sections on a single scrollable page with progressive data loading via skeleton shimmers.

**Key Functionality:**

- Dedicated processing screen with animated status messages matching PRD Ingestion style
- Generation order: features -> team -> risks -> comparables -> questions -> summary
- Project summary card with total hours (L/M/H), complexity, duration, effort distribution
- Feature table with expandable rows showing complexity, hours, confidence, assumptions, dependencies
- Team composition recommendation with role mix visualization and reasoning
- Risk assessment table with category, likelihood, impact, mitigation
- Comparable historical projects with similarity scores (or empty state)
- Clarification questions with question text and context (no impact level)

## Components Provided

Copy from `product-plan/sections/ai-estimation-engine/components/`:

- `AIEstimationEngine.tsx` — Main detail page with progressive section reveal
- `EstimationProcessingView.tsx` — Dedicated processing screen with animated status messages and progress bar
- `ProjectSummaryCard.tsx` — Summary metrics card (hours, complexity, duration, effort split)
- `FeatureTable.tsx` — Compact feature table with expandable detail rows
- `TeamRecommendationCard.tsx` — Team size, role mix visualization, and reasoning
- `RiskTable.tsx` — Risk factors with category, likelihood, impact, mitigation
- `ComparableProjectsSection.tsx` — Matched historical projects with similarity scores
- `ClarificationQuestionsSection.tsx` — Numbered question list with context
- `SectionShimmer.tsx` — Skeleton loading placeholder for progressive reveal

## Props Reference

Key interfaces from `types.ts`:

- `Estimate` — The estimate being generated (id, title, status, aiModelVersion)
- `ProjectSummary` — Total hours (L/M/H), complexity, duration, effort distribution
- `EstimateFeature` — Feature with complexity, hours (L/M/H), confidence, assumptions, dependencies
- `TeamRecommendation` — Team size, role mix, seniority notes, specialist needs, reasoning
- `EstimateRisk` — Risk with category, description, likelihood, impact, mitigation
- `ComparableProject` — Historical match with similarity score, hours comparison, key learning
- `ClarificationQuestion` — Question with context (no impact level)

**Callback props:**

| Callback           | Triggered When                                         |
| ------------------ | ------------------------------------------------------ |
| `onStartReview`    | User clicks "Start Review" to begin human review       |
| `onSaveAndClose`   | User clicks "Save & Close" to return to estimates list |
| `onExpandFeature`  | User clicks a feature row to expand details            |
| `onViewComparable` | User clicks a comparable project                       |
| `onBack`           | User navigates back                                    |

## Expected User Flows

### Flow 1: Processing Screen

1. User arrives from PRD Ingestion after clicking "Proceed to Estimation"
2. Dedicated processing screen displays with animated status messages
3. Messages progress: "Generating feature estimates...", "Recommending team composition...", etc.
4. Progress bar fills as steps complete
5. **Outcome:** Processing completes, detail view loads

### Flow 2: Progressive Section Loading

1. Detail view loads with sections in shimmer/loading state
2. Sections reveal progressively as data becomes available
3. User can scroll and read completed sections while others load
4. **Outcome:** Full estimate visible with all 6 sections

### Flow 3: Review Feature Details

1. User clicks a feature row in the feature table
2. Row expands to show description, assumptions, and dependencies
3. User clicks again to collapse
4. **Outcome:** Feature details toggle open/closed

### Flow 4: Start Human Review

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
- `product-plan/sections/ai-estimation-engine/*.png` — Visual references

## Done When

- [ ] Dedicated processing screen displays with animated status messages during generation
- [ ] Processing screen matches PRD Ingestion style (Sparkles icon, progress bar, step indicators)
- [ ] Progressive loading reveals sections as AI generates them
- [ ] Project summary shows total hours, complexity, duration, effort split
- [ ] Feature table renders with expandable rows
- [ ] Complexity badges use correct color coding (simple=green, moderate=amber, complex=orange, very_complex=red)
- [ ] Team recommendation displays with role mix visualization
- [ ] Risk table shows all risk factors with severity indicators
- [ ] Comparable projects display (or empty state if none)
- [ ] Clarification questions listed with question text and context (no impact level)
- [ ] "Start Review" disabled during generation, enabled when complete
- [ ] "Save & Close" works
- [ ] Responsive: tables collapse to cards on mobile

# Milestone 6: Human Review Workspace

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1-5 complete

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

Implement the Human Review Workspace — feature-by-feature review with mandatory reasoning for every adjustment, plus a finalize confirmation modal.

## Overview

An estimator reviews the AI-generated estimate one feature at a time. Each feature can be accepted, adjusted, split, merged, added, or removed — with mandatory reasoning for changes. A progress bar tracks completion, and the "Finalize" button enables once all features are reviewed. After features, the reviewer edits risks, team composition, sets confidence, and adds notes. Clicking "Finalize" shows a confirmation modal before locking the estimate.

**Key Functionality:**

- Feature-by-feature focused review with prev/next navigation
- Accept (one-click), Adjust (hours/complexity + reasoning), Split, Merge, Add, Remove actions
- Progress bar showing X/N features reviewed with action-specific color badges
- Estimate-level review: risks (add/remove/edit), team, confidence, context notes
- Delta summary comparing AI vs. human totals
- Finalize shows confirmation modal (since it locks the estimate); confirming records all changes and transitions to Estimate Output

## Components Provided

Copy from `product-plan/sections/human-review-workspace/components/`:

- `HumanReviewWorkspace.tsx` — Full review workspace with header, feature review, estimate-level sections, and finalize confirmation modal
- `FeatureReviewCard.tsx` — Single feature view with AI values, action buttons, and adjustment forms
- `ReviewProgressBar.tsx` — Visual progress indicator with clickable feature dots showing action badges

## Props Reference

Key interfaces from `types.ts`:

- `ReviewEstimate` — Estimate in review with reviewer info, confidence, and context notes
- `ReviewFeature` — Feature with AI values + human adjustments (reviewAction, humanHours, humanReasoning, splitInto)
- `SplitFeature` — Sub-feature created from splitting
- `ReviewRisk` — Editable risk with human notes and isModified flag
- `ReviewTeamRecommendation` — AI + human team recommendation side by side

**Callback props:**

| Callback                                    | Triggered When                                            |
| ------------------------------------------- | --------------------------------------------------------- |
| `onAcceptFeature`                           | Reviewer accepts AI estimate as-is                        |
| `onAdjustFeature`                           | Reviewer changes hours/complexity with reasoning          |
| `onSplitFeature`                            | Reviewer splits feature into sub-features                 |
| `onMergeFeature`                            | Reviewer merges two features                              |
| `onAddFeature`                              | Reviewer adds a new feature                               |
| `onRemoveFeature`                           | Reviewer removes feature as out of scope                  |
| `onNavigateFeature`                         | Reviewer jumps to a specific feature                      |
| `onNextFeature` / `onPrevFeature`           | Navigate between features                                 |
| `onEditRisk` / `onAddRisk` / `onRemoveRisk` | Risk modifications                                        |
| `onEditTeam`                                | Team recommendation changes                               |
| `onSetConfidence`                           | Set overall confidence (high/medium/low)                  |
| `onUpdateNotes`                             | Update context notes                                      |
| `onSaveProgress`                            | Save and continue later                                   |
| `onFinalize`                                | Finalize review (called after user confirms in the modal) |

## Expected User Flows

### Flow 1: Accept a Feature

1. Reviewer sees the current feature with AI estimate values
2. Reviewer clicks "Accept"
3. Progress bar updates, auto-advances to next feature
4. **Outcome:** Feature marked as accepted, no changes recorded

### Flow 2: Adjust a Feature

1. Reviewer clicks "Adjust" to open the adjustment form
2. Reviewer sees AI values alongside input fields for comparison
3. Reviewer changes complexity and/or hour values
4. Reviewer types mandatory reasoning explaining the change
5. Reviewer clicks "Save Adjustment"
6. **Outcome:** Human values recorded alongside AI values with reasoning

### Flow 3: Finalize Estimate with Confirmation

1. All features have been reviewed (progress bar full)
2. Estimate-level section appears with delta summary, risks, team, confidence, notes
3. Reviewer sets overall confidence and adds context notes
4. Reviewer clicks "Finalize"
5. Confirmation modal appears showing AI Total, Your Total, and Delta
6. Modal warns that the estimate will be locked and cannot be edited
7. Reviewer clicks "Confirm & Finalize"
8. **Outcome:** Estimate locked, transitions to Estimate Output

## Testing

See `product-plan/sections/human-review-workspace/tests.md` for UI behavior test specs.

## Files to Reference

- `product-plan/sections/human-review-workspace/README.md` — Feature overview
- `product-plan/sections/human-review-workspace/tests.md` — UI behavior test specs
- `product-plan/sections/human-review-workspace/components/` — React components
- `product-plan/sections/human-review-workspace/types.ts` — TypeScript interfaces
- `product-plan/sections/human-review-workspace/sample-data.json` — Test data
- `product-plan/sections/human-review-workspace/*.png` — Visual references

## Done When

- [ ] Feature-by-feature view with prev/next navigation works
- [ ] Accept action marks feature without requiring reasoning
- [ ] Adjust form shows AI values alongside input fields with mandatory reasoning
- [ ] Split and Remove actions work with reasoning
- [ ] Progress bar updates accurately with action-specific color badges
- [ ] "Finalize" button enables only when all features reviewed
- [ ] Clicking "Finalize" opens a confirmation modal (does NOT immediately finalize)
- [ ] Confirmation modal shows AI Total, Your Total, and Delta
- [ ] "Confirm & Finalize" in modal triggers onFinalize callback
- [ ] Modal can be dismissed via Cancel, X button, or backdrop click
- [ ] Delta summary shows AI vs. human hour totals
- [ ] Risks can be added, edited, and removed
- [ ] Team recommendation is editable
- [ ] Overall confidence selector works
- [ ] Context notes save correctly
- [ ] Responsive on tablet and mobile

# Milestone 7: Estimate Output

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1–6 complete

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

| Callback       | Triggered When                                 |
| -------------- | ---------------------------------------------- |
| `onToggleView` | User switches between Internal and Client tabs |
| `onExportPdf`  | User clicks Export PDF                         |
| `onBack`       | User navigates back                            |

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

# Milestone 8: Historical Project Database

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1-7 complete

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

Implement the Historical Project Database — a searchable archive of past Ravn projects powering comparable project recommendations.

## Overview

Users browse a sortable table of past projects with search, filtering, and detail views. Projects include project type, start/end dates, estimated-vs-actual hours, tech stack, team composition, features built, lessons learned, and tags. This data feeds the comparable projects section in the AI Estimation Engine.

**Key Functionality:**

- Sortable project table with columns: name, client, type, tech stack, est. hours, actual hours, accuracy %, end date
- End Date column shows formatted date or "Present" for ongoing projects (null endDate)
- Search by name, client, or keyword
- Filter by tags, tech stack, accuracy range, and size/complexity (estimated hours range)
- Slide-out drawer for full project details
- Add/edit project modal form
- Accuracy color coding (green within 10%, amber 10-25%, red 25%+)
- Null-safe endDate sorting (Present = most recent)

## Components Provided

Copy from `product-plan/sections/historical-project-database/components/`:

- `HistoricalProjectDatabase.tsx` — Main page with table, drawer, and modal orchestration
- `FilterBar.tsx` — Search input and filter controls
- `ProjectTable.tsx` — Sortable project table
- `ProjectDrawer.tsx` — Slide-out detail panel
- `ProjectFormModal.tsx` — Add/edit project form

## Props Reference

Key interfaces from `types.ts`:

- `HistoricalProject` — Full project record with all fields
- `ProjectType` — Union type: "web_app" | "mobile_app" | "api" | "data_pipeline" | "integration" | "other"
- `ProjectFeature` — A feature built in a project (id, name)
- `ProjectFilters` — Active filter state (search, tags, techStack, accuracyRange, hoursRange)
- `SortState` — Active sort column and direction

**Callback props:**

| Callback         | Triggered When                       |
| ---------------- | ------------------------------------ |
| `onSearch`       | User types in search input           |
| `onFilter`       | User changes any filter              |
| `onViewProject`  | User clicks a project row            |
| `onAddProject`   | User submits the add project form    |
| `onEditProject`  | User submits the edit project form   |
| `onSort`         | User clicks a sortable column header |
| `onClearFilters` | User clicks "Clear All Filters"      |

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
3. User sees start date – end date (or "Present"), project type badge, metrics, tech stack, features, challenges, lessons learned
4. **Outcome:** Full project context visible

### Flow 3: Add a New Project

1. User clicks "Add Project" button
2. Modal form opens with all fields
3. User fills in all fields
4. User clicks "Add Project"
5. **Outcome:** New project appears in the table

### Flow 4: Filter by Size (Hours Range)

1. User clicks the "Size" filter button
2. Popover opens with Min/Max hours inputs
3. User sets a range to filter by estimated hours
4. **Outcome:** Table shows only projects within the hours range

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
- `product-plan/sections/historical-project-database/*.png` — Visual references

## Done When

- [ ] Project table renders with all columns
- [ ] End Date column shows formatted date or "Present" for null endDate
- [ ] Sorting works on all sortable columns
- [ ] Search filters projects by name, client, keyword
- [ ] Tag, tech, accuracy range, and size (hours range) filters work
- [ ] Accuracy color coding displays correctly
- [ ] Slide-out drawer shows full project details
- [ ] Add project modal form validates and saves
- [ ] Edit project works from the drawer
- [ ] Empty state shows when no projects exist
- [ ] Responsive: table becomes card list on mobile, drawer becomes full-screen

# Milestone 9: Calibration Dashboard

> **Provide alongside:** `product-overview.md`
> **Prerequisites:** Milestones 1-8 complete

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

| Callback            | Triggered When                            |
| ------------------- | ----------------------------------------- |
| `onEnterActuals`    | User submits actual hours for an estimate |
| `onTabChange`       | User switches between dashboard tabs      |
| `onDateRangeChange` | User changes the date range filter        |
| `onExport`          | User clicks export button                 |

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

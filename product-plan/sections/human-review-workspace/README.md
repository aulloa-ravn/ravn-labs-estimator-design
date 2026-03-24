# Human Review Workspace

## Overview

The Human Review Workspace is where an estimator reviews and adjusts the AI-generated estimate feature-by-feature. Each feature is presented one at a time in a focused view with actions to accept, adjust, split, merge, add, or remove — with mandatory reasoning for every change. Beyond features, the reviewer can edit risks, team composition, and add overall notes before finalizing.

## User Flows

- Reviewer enters from the AI Estimation Engine via "Start Review" — the estimate transitions to `in_review` status
- Features are presented one at a time with prev/next navigation; the reviewer must act on each before finalizing
- For each feature, the reviewer can: Accept (no changes), Adjust (change hours and/or complexity), Split (break into multiple), Merge (combine with another), Add (new feature), or Remove (mark out of scope)
- Every action except Accept requires a mandatory reasoning note
- A progress bar shows X/N features reviewed; the "Finalize" button enables once all are reviewed
- After completing feature review, the reviewer can edit risks (add/remove/modify), adjust team recommendation, set overall confidence, and add context notes
- Clicking "Finalize" shows a confirmation modal (since it locks the estimate); confirming records all changes and transitions to the Estimate Output section
- Reviewer can "Save Progress" at any time and return later

## Design Decisions

- Focused single-feature view reduces cognitive load during review
- Mandatory reasoning creates organizational learning and audit trail
- AI estimate values displayed alongside adjustment inputs for easy comparison
- Progress bar with action badges (accept=green, adjust=amber, split=violet, remove=red) provides at-a-glance status
- Finalize confirmation modal prevents accidental locking — shows delta summary (AI total vs. human total) before committing
- Accept is one-click (no reasoning needed) to speed up obvious approvals

## Data Shapes

**Entities:** ReviewEstimate, ReviewFeature, SplitFeature, ReviewRisk, ReviewTeamRecommendation

## Visual Reference

Screenshots:
- `human-review-workspace.png` — Feature review with action buttons
- `human-review-risks.png` — Risk editing section
- `human-review-team.png` — Team recommendation section
- `human-review-confidence.png` — Confidence and notes section
- `human-review-finalize-modal.png` — Finalize confirmation modal

## Components Provided

- `HumanReviewWorkspace` — Full workspace with header, progress, feature review, estimate-level sections, and finalize confirmation modal
- `FeatureReviewCard` — Single feature view with AI values, action buttons, and inline forms
- `ReviewProgressBar` — Visual progress with clickable feature indicators showing action badges

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onAcceptFeature` | Reviewer accepts AI estimate as-is |
| `onAdjustFeature` | Reviewer adjusts hours/complexity with reasoning |
| `onSplitFeature` | Reviewer splits into sub-features |
| `onMergeFeature` | Reviewer merges two features |
| `onAddFeature` | Reviewer adds a new feature |
| `onRemoveFeature` | Reviewer removes as out of scope with reasoning |
| `onNavigateFeature` | Reviewer jumps to specific feature |
| `onNextFeature` / `onPrevFeature` | Navigate between features |
| `onEditRisk` / `onAddRisk` / `onRemoveRisk` | Risk modifications |
| `onEditTeam` | Team recommendation changes |
| `onSetConfidence` | Set overall confidence |
| `onUpdateNotes` | Update context notes |
| `onSaveProgress` | Save and continue later |
| `onFinalize` | Finalize review (shows confirmation modal, then locks) |
| `onBack` | Navigate back |

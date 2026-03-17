# Human Review Workspace

## Overview

The Human Review Workspace is where an estimator reviews and adjusts the AI-generated estimate feature-by-feature. Each feature is presented one at a time in a focused view with actions to accept, adjust, split, merge, add, or remove — with mandatory reasoning for every change. Beyond features, the reviewer can edit risks, team composition, and add overall notes before finalizing.

## User Flows

- Reviewer enters from AI Estimation Engine via "Start Review"
- Features presented one at a time with prev/next navigation
- For each feature: Accept, Adjust (hours/complexity + reasoning), Split, Remove
- Progress bar tracks reviewed features
- After all features: review risks, team, set confidence, add notes
- "Finalize" locks the estimate and transitions to Estimate Output

## Design Decisions

- Single-feature focus reduces cognitive load during review
- Mandatory reasoning creates organizational learning and audit trail
- AI estimate values displayed alongside adjustment inputs for easy comparison
- Progress bar with feature navigation enables non-linear review
- Delta summary before finalization shows total impact of changes
- Accept is one-click (no reasoning needed) to speed up obvious approvals

## Data Shapes

**Entities:** ReviewEstimate, ReviewFeature, SplitFeature, ReviewRisk, ReviewTeamRecommendation

## Visual Reference

See `screenshot.png` files in `product/sections/human-review-workspace/` for the target UI design.

## Components Provided

- `HumanReviewWorkspace` — Full workspace with header, progress, feature review, and estimate-level sections
- `FeatureReviewCard` — Single feature view with AI values, action buttons, and inline forms
- `ReviewProgressBar` — Visual progress with clickable feature indicators

## Callback Props

| Callback | Triggered When |
|----------|---------------|
| `onAcceptFeature` | Reviewer accepts AI estimate |
| `onAdjustFeature` | Reviewer adjusts hours/complexity with reasoning |
| `onSplitFeature` | Reviewer splits into sub-features |
| `onRemoveFeature` | Reviewer removes as out of scope |
| `onNavigateFeature` | Reviewer jumps to specific feature |
| `onNextFeature` / `onPrevFeature` | Navigate between features |
| `onEditRisk` / `onAddRisk` / `onRemoveRisk` | Risk modifications |
| `onEditTeam` | Team recommendation changes |
| `onSetConfidence` | Set overall confidence |
| `onUpdateNotes` | Update context notes |
| `onSaveProgress` | Save and continue later |
| `onFinalize` | Lock and proceed to output |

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

| Callback | Triggered When |
|----------|---------------|
| `onAcceptFeature` | Reviewer accepts AI estimate as-is |
| `onAdjustFeature` | Reviewer changes hours/complexity with reasoning |
| `onSplitFeature` | Reviewer splits feature into sub-features |
| `onMergeFeature` | Reviewer merges two features |
| `onAddFeature` | Reviewer adds a new feature |
| `onRemoveFeature` | Reviewer removes feature as out of scope |
| `onNavigateFeature` | Reviewer jumps to a specific feature |
| `onNextFeature` / `onPrevFeature` | Navigate between features |
| `onEditRisk` / `onAddRisk` / `onRemoveRisk` | Risk modifications |
| `onEditTeam` | Team recommendation changes |
| `onSetConfidence` | Set overall confidence (high/medium/low) |
| `onUpdateNotes` | Update context notes |
| `onSaveProgress` | Save and continue later |
| `onFinalize` | Finalize review (called after user confirms in the modal) |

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

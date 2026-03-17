# UI Data Shapes

These types define the shape of data that the UI components expect to receive as props. They represent the **frontend contract** — what the components need to render correctly.

How you model, store, and fetch this data on the backend is an implementation decision. You may combine, split, or extend these types to fit your architecture.

## Entities

- **SignInError** — An error from a failed SSO attempt with code, message, and description (used in: user-sign-in)
- **SignInState** — Current sign-in page state: idle, loading, or error (used in: user-sign-in)
- **Branding** — Product branding content for the sign-in page (used in: user-sign-in)
- **DraftEstimate** — An estimate in draft state during PRD ingestion (used in: prd-ingestion)
- **ExtractedFeature** — A feature extracted from a PRD by AI parsing (used in: prd-ingestion)
- **TechnicalConstraint** — A technical constraint identified in the PRD (used in: prd-ingestion)
- **Ambiguity** — An ambiguous point in the PRD that needs clarification (used in: prd-ingestion)
- **ImplicitRequirement** — A requirement implied but not stated in the PRD (used in: prd-ingestion)
- **ParsedResult** — The complete parsed output from AI PRD processing (used in: prd-ingestion)
- **Estimate** — An estimate with AI-generated data (used in: ai-estimation-engine)
- **ProjectSummary** — Project-level summary metrics from AI estimation (used in: ai-estimation-engine)
- **EstimateFeature** — A feature with AI sizing data (used in: ai-estimation-engine)
- **TeamRecommendation** — Recommended team composition (used in: ai-estimation-engine)
- **EstimateRisk** — A risk factor for an estimate (used in: ai-estimation-engine)
- **ComparableProject** — A similar historical project match (used in: ai-estimation-engine)
- **ClarificationQuestion** — An AI-surfaced question that affects the estimate (used in: ai-estimation-engine)
- **ReviewEstimate** — An estimate during human review phase (used in: human-review-workspace)
- **ReviewFeature** — A feature with both AI and human review data (used in: human-review-workspace)
- **SplitFeature** — A sub-feature created when splitting during review (used in: human-review-workspace)
- **ReviewRisk** — An editable risk during review (used in: human-review-workspace)
- **ReviewTeamRecommendation** — Editable team recommendation during review (used in: human-review-workspace)
- **FinalizedEstimate** — A completed, finalized estimate (used in: estimate-output)
- **OutputFeature** — A feature in the finalized output with final hours (used in: estimate-output)
- **RemovedFeature** — A feature removed during review (used in: estimate-output)
- **OutputRisk** — A risk with client-facing description (used in: estimate-output)
- **OutputComparable** — A comparable project reference in output (used in: estimate-output)
- **OutputAssumption** — A key assumption listed in the estimate (used in: estimate-output)
- **OutputExclusion** — An explicit exclusion from scope (used in: estimate-output)
- **OutputTimeline** — A timeline phase in the estimate (used in: estimate-output)
- **HistoricalProject** — A past Ravn project record (used in: historical-project-database)
- **ProjectFeature** — A feature built in a historical project (used in: historical-project-database)
- **CalibrationSummary** — Top-level KPI metrics for calibration (used in: calibration-dashboard)
- **AccuracyDataPoint** — A monthly AI accuracy data point (used in: calibration-dashboard)
- **AICalibrationData** — AI calibration tab data (used in: calibration-dashboard)
- **HumanCalibrationData** — Human calibration tab data (used in: calibration-dashboard)
- **OrgInsights** — Organizational insights data (used in: calibration-dashboard)
- **AILearning** — An AI learning derived from past corrections (used in: calibration-dashboard)
- **PendingActual** — An estimate awaiting actual hours entry (used in: calibration-dashboard)
- **CalibrationEntry** — A completed calibration record (used in: calibration-dashboard)

## Per-Section Types

Each section includes its own `types.ts` with the full interface definitions:

- `sections/user-sign-in/types.ts`
- `sections/prd-ingestion/types.ts`
- `sections/ai-estimation-engine/types.ts`
- `sections/human-review-workspace/types.ts`
- `sections/estimate-output/types.ts`
- `sections/historical-project-database/types.ts`
- `sections/calibration-dashboard/types.ts`

## Combined Reference

See `overview.ts` for all entity types aggregated in one file.

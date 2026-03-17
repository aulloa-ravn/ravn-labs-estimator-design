# Data Shape

## Entities

### User
A Ravn employee who uses the system. Authenticated via WorkOS AuthKit with a role that determines their permissions (partner, senior engineer, engineer, or viewer).

### Estimate
A project estimation created from a PRD. Tracks the full lifecycle from draft through AI generation, human review, and finalization. Contains the raw PRD content and its parsed structure.

### EstimateFeature
A discrete feature identified within an estimate, holding both the AI's sizing (complexity, hour range, confidence, assumptions) and the human reviewer's adjustments with reasoning.

### EstimateRisk
A risk factor identified for an estimate — either by the AI or added by a human reviewer. Includes category, likelihood, impact, and mitigation strategy with optional human adjustments.

### EstimateTeamRecommendation
The recommended team composition for an estimate, including team size, role mix, seniority needs, and specialist requirements — with both AI and human versions.

### EstimateQuestion
A clarification question surfaced by the AI that would significantly affect the estimate if answered. Can be answered over time and linked to impact on sizing.

### EstimateComparable
A link between a new estimate and a similar historical project, with a similarity score, reasoning, and which features are comparable.

### HistoricalProject
A past Ravn project record containing name, description, tech stack, team composition, estimated-vs-actual hours, features built, challenges, lessons learned, and searchable tags. Embedded for vector similarity search.

### CalibrationEntry
A record comparing an estimate's predicted hours to the actual hours after project completion, with per-feature breakdowns and variance explanations.

### AILearning
A captured insight derived from adjustment patterns and calibration data (e.g., "Stripe integrations take 1.4x initial estimates") that can be injected into future AI prompts.

## Relationships

- User creates many Estimate
- User reviews many Estimate
- Estimate has many EstimateFeature
- Estimate has many EstimateRisk
- Estimate has one EstimateTeamRecommendation
- Estimate has many EstimateQuestion
- Estimate has many EstimateComparable
- EstimateComparable references one HistoricalProject
- Estimate has many CalibrationEntry
- HistoricalProject has many CalibrationEntry
- AILearning is derived from many Estimate

# Data Shape

## Entities

### User
A Ravn employee who interacts with the system. Has a role (partner, senior engineer, engineer, or viewer) that determines permissions — partners and senior engineers can create and review estimates, while engineers can practice and viewers can read.

### Estimate
The core artifact — a structured project estimation created from a PRD. Progresses through statuses (draft, AI-generated, in review, finalized, archived) and contains the parsed PRD content, AI-generated analysis, human adjustments, and overall confidence rating.

### EstimateFeature
An individual feature within an estimate, identified either by AI extraction or human addition. Carries dual tracks of data: the AI's complexity rating, hour range, and confidence alongside the human reviewer's adjustments and reasoning.

### EstimateRisk
A potential risk that could affect the estimate, categorized as scope, technical, dependency, team, or timeline. Includes AI-assessed likelihood and impact with mitigation suggestions, plus human overrides with reasoning.

### EstimateTeamRecommendation
The recommended team composition for an estimate — team size, role mix, seniority needs, and specialist requirements. Tracks both the AI recommendation and human adjustments with reasoning.

### EstimateQuestion
A clarification question surfaced by the AI about ambiguities in the PRD that significantly affect sizing. Can be answered by the reviewer, with notes on how the answer impacts the estimate.

### EstimateComparable
A link between an estimate and a historical project that the system identified as similar, with a similarity score and reasoning about what makes them comparable.

### HistoricalProject
A record of a past Ravn project including description, tech stack, team composition, estimated vs. actual hours, features built, challenges, and lessons learned. Embedded as a vector for similarity search.

### CalibrationEntry
A record comparing what was estimated to what actually happened after a project completes — tracking accuracy ratio, per-feature variance, and notes explaining why the estimate was over or under.

### AILearning
A distilled insight derived from calibration data and human adjustment patterns — e.g., "Stripe integrations take 1.4x initial estimates." Fed back into future AI prompts when active and above a confidence threshold.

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

# The Estimator

## Description
An AI-augmented project scoping tool for Ravn where Claude generates a structured first-pass estimate from a PRD, a senior engineer validates and adjusts it with documented reasoning, and the system captures the delta to improve over time — building Ravn's collective estimation intelligence through the "AI proposes, human disposes, system learns" loop.

## Problems & Solutions

### Problem 1: Inconsistent Estimates Across the Organization
Partner A quotes 800 hours while Partner B quotes 1,200 for similar work because knowledge lives in individual heads. The Estimator provides a shared AI-generated baseline that standardizes the starting point, while capturing human reasoning to build a "Ravn way" of estimating.

### Problem 2: No Learning From Past Estimates
Estimate-vs-actual data is scattered across spreadsheets, Jira, and memories — so the same mistakes repeat. The Estimator tracks accuracy over time, stores adjustment reasons, and feeds learnings back into future AI estimates through a calibration feedback loop.

### Problem 3: Estimation Takes Too Long
A proper estimate takes 4–8 hours of senior engineer time for opportunities that may not close. The AI generates a comprehensive first-pass (features, hours, risks, team, comparables) in under 60 seconds, letting the human focus on judgment calls rather than mechanical breakdown.

### Problem 4: Junior Engineers Can't Practice Estimation
Estimation requires years of pattern recognition with no structured learning path. The system captures senior reasoning on every adjustment, creating a knowledge base juniors can learn from — and eventually a practice mode where they can estimate and compare against senior reviews.

## Key Features
- PRD ingestion and AI parsing (PDF, DOCX, paste, URL, structured form)
- AI first-pass estimation with feature breakdown, hour ranges, complexity ratings, and confidence levels
- Team composition and seniority recommendations
- Risk assessment with likelihood, impact, and mitigation suggestions
- Comparable project search powered by historical project database and vector similarity
- AI-generated clarification questions for ambiguous requirements
- Human review UI with mandatory reasoning for every adjustment (accept, adjust, split, merge, add, remove)
- Dual output generation — internal version (full detail) and client-facing version (clean proposal)
- Export as web view, PDF, Markdown, or clipboard
- Calibration dashboard tracking AI accuracy, human bias, and organizational estimation patterns
- Historical project database with seeded Ravn projects for cold start

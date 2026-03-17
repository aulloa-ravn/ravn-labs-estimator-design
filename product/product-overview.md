# The Estimator

## Description
The Estimator is an AI-augmented project scoping tool for Ravn where Claude generates a structured first-pass estimate from a PRD, a senior engineer validates and adjusts it with documented reasoning, and the system captures the delta to build organizational estimation intelligence over time.

## Problems & Solutions

### Problem 1: Inconsistent Estimates Across the Organization
Partners use different mental models, assumptions, and risk tolerances — leading to wildly different quotes for similar work. The Estimator provides a standardized AI-generated baseline that anchors every estimate to the same starting point, creating a shared "Ravn way" of estimating.

### Problem 2: No Learning from Past Estimates
Estimate-vs-actual data is scattered across tools and memories, so the same mistakes repeat. The Estimator captures every human adjustment with a written reason, tracks estimate accuracy over time, and feeds learnings back into future AI prompts.

### Problem 3: Estimation Takes Too Long
A proper estimate requires 4-8 hours of senior engineer time reading PRDs, breaking down features, and sizing work. The Estimator generates a comprehensive first-pass in under 60 seconds, letting seniors focus only on judgment calls.

### Problem 4: Junior Engineers Can't Practice Estimation
Estimation requires years of pattern recognition with no structured learning path. The Estimator lets juniors practice by comparing their estimates to senior reviews and studying the reasoning behind adjustments.

## Key Features
- SSO sign-in via WorkOS AuthKit with role-based access (partner, senior engineer, engineer, viewer)
- PRD ingestion via upload, paste, or URL with AI-powered parsing and feature extraction
- AI first-pass estimation with complexity ratings, hour ranges, confidence levels, and assumptions
- Team composition and risk assessment recommendations
- Human review UI with mandatory reasoning for every adjustment
- Comparable project search powered by a historical project database
- Estimate output in internal and client-ready versions (web view, PDF, Markdown)
- Calibration dashboard tracking AI accuracy, human bias, and organizational patterns
- AI learnings feedback loop that improves estimates over time

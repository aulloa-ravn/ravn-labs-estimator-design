# Labs PRD: The Estimator

:::info
**Target Application:** New Application
**Status:** Open for Draft
**Sprint Cycle:** March 2026
**Partner Owner:** [Partner Name]
:::

---

## 1. The Deal (Roster & Budget)

*Before reading the specs, understand the commitment.*

*   **Roster Size:** 2 Developers
*   **Role Composition:** 1 Full-Stack (Backend-leaning, AI integrations + data modeling), 1 Full-Stack (Frontend-leaning, estimation UI + dashboards)
*   **Slot Value:** 10,000 GB (per person)
*   **Total Max Bounty:** 20,000 GB
*   **Green Light Goal:** Working demo where a Partner uploads a real PRD, the AI generates a structured estimate (complexity rating, hour ranges per feature, suggested team composition, risk factors, comparable past projects), a senior engineer reviews and adjusts the estimate with reasoning, the system captures the delta between AI and human judgment, and over time shows calibration metrics proving the AI is learning from corrections — demonstrating the full "AI proposes, human disposes, system learns" loop.

---

## 2. The Vision

> **[Link to 2-Minute Vision Video (Loom/Vimeo)]**
> *Watch this first. The Partner explains the "Why" and the user pain point.*

### The Problem

**Estimation is the hardest problem in software development.** And at Ravn, we do it constantly — every new client engagement, every SOW, every sprint planning session. We're always answering: "How long will this take? How much will it cost? What could go wrong?"

Here's what's broken:

**1. Estimates are inconsistent across the organization.**
*   Partner A quotes 800 hours for a project. Partner B quotes 1,200 hours for something similar. Neither is wrong — they're just using different mental models, different assumptions, different risk tolerances.
*   There's no shared "Ravn way" of estimating. Knowledge lives in individual heads.

**2. We don't learn from our estimates.**
*   We estimate a project at 600 hours. It takes 900. What went wrong? Did we miss scope? Underestimate complexity? Hit unexpected technical debt?
*   That learning dies. The next similar project, we make the same mistakes.
*   We have years of project data — estimates vs. actuals — but it's scattered across spreadsheets, Jira, and people's memories. It's not systematized.

**3. Estimation takes too long.**
*   A proper estimate for a medium project requires: reading the PRD, breaking down features, sizing each one, identifying risks, thinking about team composition, comparing to past projects.
*   That's 4-8 hours of senior engineer time. For a sales opportunity that might not close.
*   So we rush estimates, or we don't estimate at all until we've already committed.

**4. Junior engineers can't estimate — but we need them to learn.**
*   Estimation is a skill that takes years to develop. You need pattern recognition from dozens of projects.
*   We can't have juniors estimate client work. But if they never estimate, they never learn.
*   There's no safe way to practice estimation and get feedback.

**The opportunity:**

AI can read a PRD and generate a first-pass estimate in minutes. It won't be perfect — but it doesn't need to be. It needs to be a *starting point* that a senior engineer can validate, adjust, and improve.

The magic happens when we capture *why* the human adjusted the AI's estimate. That feedback loop makes the AI better over time — and builds an institutional knowledge base of "how Ravn estimates."

### The Solution (The "One-Liner")

The Estimator is an AI-enhanced project scoping tool where you feed in a PRD, the AI generates a structured first-pass estimate (complexity, hours, team, risks, comparables), a senior engineer validates and adjusts with reasoning, and the system learns from the delta — building Ravn's collective estimation intelligence over time.

---

## 3. Scope of Work (The MVP)

*We are building a Demo, not a Ferrari. Focus on these core functional requirements.*

### Must-Have Features (The "Green Light" Requirements)

**Feature A: PRD Ingestion & Parsing**

Users upload a PRD or feature spec in various formats:
*   **Document upload:** PDF, DOCX, or Markdown file
*   **Paste text:** Copy/paste the PRD content directly
*   **URL:** Link to a Google Doc, Notion page, or Confluence page (fetch and parse)
*   **Structured input:** Fill out a form with: Project name, description, feature list, technical constraints, timeline expectations

The system uses Claude to parse the document and extract:
*   **Project overview:** What is being built? For whom? Why?
*   **Feature list:** Discrete features/requirements (the system should identify these even if not explicitly listed)
*   **Technical constraints:** Specified tech stack, integrations, security requirements, compliance needs
*   **Ambiguities:** Questions the PRD doesn't answer that affect estimation ("Does 'user authentication' mean email/password only, or SSO, or both?")
*   **Implicit requirements:** Things not stated but probably needed ("If there's a user dashboard, there's probably user settings")

Output: A structured **Estimation Request** that the AI and humans will work from.

**Feature B: AI First-Pass Estimation**

For each Estimation Request, the AI generates a comprehensive first-pass estimate:

**B1: Feature Breakdown & Sizing**

For each identified feature:
*   **Feature name and description** (clarified from PRD)
*   **Complexity rating:** Simple / Moderate / Complex / Very Complex
*   **Hour range:** Low estimate, likely estimate, high estimate (e.g., 8 / 16 / 32 hours)
*   **Confidence level:** High / Medium / Low (how confident is the AI in this estimate?)
*   **Key assumptions:** What the AI assumed to arrive at this estimate
*   **Dependencies:** Other features this depends on, or that depend on this

Complexity definitions (configurable, but defaults):
*   **Simple:** Standard CRUD, basic UI, well-understood patterns. 4-16 hours.
*   **Moderate:** Business logic, integrations with documented APIs, moderate UI complexity. 16-40 hours.
*   **Complex:** Significant business logic, multiple integrations, real-time features, complex state management. 40-80 hours.
*   **Very Complex:** Novel algorithms, ML/AI integration, complex security, high-performance requirements. 80+ hours.

**B2: Project-Level Summary**

*   **Total hour range:** Sum of feature estimates (low / likely / high)
*   **Overall complexity rating:** Based on feature mix and dependencies
*   **Suggested duration:** "At 2 engineers, this is likely 6-8 weeks"
*   **Effort distribution:** % frontend / % backend / % infrastructure / % testing

**B3: Team Composition Recommendation**

Based on the feature breakdown:
*   **Recommended team size:** Number of engineers
*   **Role mix:** Frontend-heavy, backend-heavy, full-stack, or specialist needs
*   **Seniority mix:** "This needs at least 1 senior engineer due to [complex integration]"
*   **Specialist needs:** "Consider adding a DevOps engineer for the infrastructure work"

**B4: Risk Assessment**

Identify potential risks that could blow up the estimate:
*   **Scope risks:** Ambiguous requirements, likely scope creep areas
*   **Technical risks:** Unproven technologies, complex integrations, performance concerns
*   **Dependency risks:** External APIs, third-party services, client-side dependencies
*   **Team risks:** Specialized knowledge required, learning curve
*   **Timeline risks:** Aggressive deadlines, parallel workstreams, client availability

For each risk:
*   Description
*   Likelihood: Low / Medium / High
*   Impact: Low / Medium / High (on timeline/budget)
*   Mitigation suggestion

**B5: Comparable Projects (RAG from Ravn History)**

Search Ravn's historical project database for similar work:
*   **Project name and client** (anonymized if needed)
*   **Similarity score:** How comparable is this project?
*   **What was estimated vs. actual:** "Estimated 400 hours, took 520 hours"
*   **Key learnings:** "Integration with [X] took 2x longer than expected"
*   **Relevant for:** Which features/aspects of the current estimate

This requires a historical project database (see Feature E). If the database is empty (cold start), the AI should note "No comparable projects found" and suggest building the database.

**B6: Questions for Clarification**

Things the AI couldn't determine from the PRD that would significantly affect the estimate:
*   "Does the admin dashboard need real-time updates, or is polling acceptable?"
*   "What's the expected data volume? 1,000 users or 100,000?"
*   "Is multi-tenancy required, or is this single-tenant?"
*   "What's the authentication requirement? Email/password? SSO? Both?"

These should be surfaced prominently — they're blockers for a confident estimate.

**Feature C: Human Review & Adjustment**

A senior engineer (the "Estimator") reviews the AI's first pass and makes adjustments:

**C1: Feature-Level Adjustments**

For each feature, the reviewer can:
*   **Accept:** AI estimate is reasonable, no changes
*   **Adjust:** Change the hour range and/or complexity rating
*   **Split:** Break a feature into multiple smaller features
*   **Merge:** Combine features that should be estimated together
*   **Add:** Add a feature the AI missed
*   **Remove:** Remove something that's not actually in scope

**Critical: Every adjustment requires a reason.**
*   "Increased from 16 to 32 hours because this integration has no documented API — we'll need to reverse-engineer it."
*   "Reduced from Complex to Moderate — we've built this exact pattern 3 times before."
*   "Added 'email notification system' — PRD mentions alerts but AI didn't break this out."

These reasons are the training data that makes the system smarter.

**C2: Risk Adjustments**

Reviewer can:
*   Adjust likelihood/impact of AI-identified risks
*   Add risks the AI missed
*   Remove risks that aren't relevant
*   Add mitigation strategies

**C3: Team Composition Adjustments**

Reviewer can modify the AI's team recommendation with reasoning.

**C4: Override Confidence**

Reviewer sets an overall confidence level for the final estimate:
*   **High confidence:** "I've done this before, this estimate is solid"
*   **Medium confidence:** "Reasonable estimate, but some unknowns remain"
*   **Low confidence:** "Significant unknowns — this estimate could be way off"

**C5: Add Context Notes**

Free-form notes for future reference:
*   "Client is technically sophisticated — they'll review PRs and give feedback"
*   "Similar to Project X, but with a more complex data model"
*   "Watch out for their legacy API — it's poorly documented"

**Feature D: Estimate Output & Export**

Generate a polished estimate document:

**Internal Version (for Ravn):**
*   Full feature breakdown with hour ranges
*   Risk assessment with mitigations
*   Team recommendation
*   Comparable projects
*   AI vs. Human adjustments (what changed and why)
*   Confidence level and caveats

**Client Version (for SOW/Proposal):**
*   Cleaner presentation (no internal notes)
*   Feature list with descriptions
*   Total hour/cost range
*   Timeline estimate
*   Key assumptions and exclusions
*   Risk factors (client-appropriate framing)

**Export formats:**
*   Web view (shareable link)
*   PDF export
*   Markdown export (for inclusion in other docs)
*   Copy to clipboard (structured text)

**Feature E: Historical Project Database**

Build a database of past Ravn projects to power the "comparable projects" feature:

**Project Record includes:**
*   Project name and client (can be anonymized)
*   Project type / category (Web app, Mobile app, API, Data pipeline, etc.)
*   Tech stack used
*   Team size and composition
*   Original estimate (hours)
*   Actual hours spent
*   Estimate accuracy: (Actual / Estimate) — was it under or over?
*   Key features / capabilities built
*   Major challenges encountered
*   Lessons learned
*   Tags for searchability (e.g., "Stripe integration", "multi-tenant", "real-time")

**Data entry:**
*   Manual entry for past projects (backfill)
*   Ideally, integrate with time tracking / project management to auto-populate actuals
*   After a project completes, prompt for a "retrospective" entry

**Search & Retrieval:**
*   Vector search (embed project descriptions, search by similarity to new PRD)
*   Tag-based filtering
*   Tech stack filtering
*   Complexity/size filtering

**Cold Start Strategy:**
*   Seed with 10-20 past Ravn projects manually
*   The system improves as more projects are added
*   Even without historical data, the AI estimation still works — it just can't cite comparables

**Feature F: Calibration & Learning Dashboard**

Track how well the AI (and humans) estimate over time:

**F1: Estimate vs. Actual Tracking**

When a project completes:
*   Enter actual hours spent (total and per-feature if available)
*   System calculates: Estimate accuracy, variance, which features were over/under

**F2: AI Calibration Metrics**

*   **AI accuracy over time:** How close are AI first-pass estimates to actuals?
*   **Adjustment rate:** How often do humans adjust AI estimates? By how much?
*   **Adjustment patterns:** What does the AI consistently get wrong? ("AI underestimates integrations by 40%")
*   **Improvement trend:** Is the AI getting better as we feed it more data?

**F3: Human Calibration Metrics**

*   **Estimator accuracy:** Track individual reviewers' estimate accuracy over time
*   **Optimism/pessimism bias:** Does this person consistently over or underestimate?
*   **Category strengths:** "Sarah is most accurate on backend estimates; Mike is best at frontend"

**F4: Organizational Insights**

*   **Ravn-wide accuracy:** How accurate are our estimates as a company?
*   **Common miss patterns:** What do we consistently get wrong?
*   **Risk factor accuracy:** Which risks actually materialized?
*   **Category benchmarks:** "React frontend features take us 1.3x our estimates on average"

**F5: Feedback Loop to AI**

The adjustment reasons and actual outcomes should feed back into the AI's context:
*   "When estimating Stripe integrations, note that Ravn projects historically take 1.4x the initial estimate"
*   "Previous reviewer feedback: 'AI underestimates testing time for complex business logic'"

This could be implemented as:
*   A "learnings" document that's included in the AI prompt
*   Fine-tuning (out of scope for MVP, but the data enables it later)
*   RAG over past estimates and corrections

**Feature G: Estimation Workspace**

A clean UI for the full estimation workflow:

**G1: New Estimate Flow**
1.  Upload/paste PRD
2.  AI parses and extracts structure
3.  User confirms/adjusts extracted features
4.  AI generates first-pass estimate
5.  Reviewer adjusts with reasoning
6.  Generate output document

**G2: Estimate List**
*   All estimates created (draft, in review, finalized)
*   Filterable by: project type, date, estimator, status
*   Quick stats: total estimates, average accuracy

**G3: Single Estimate View**
*   Side-by-side: PRD content | AI estimate | Human adjustments
*   Diff view: What changed between AI and final?
*   Timeline: When was it created, reviewed, finalized?
*   Outcome tracking: Link to actual project, enter actuals

**G4: Project Database View**
*   Searchable list of historical projects
*   Add/edit project records
*   View project details and lessons learned

**G5: Calibration Dashboard**
*   Charts showing accuracy over time
*   Leaderboard of estimator accuracy (gamification optional)
*   AI improvement metrics
*   Export data for deeper analysis

---

### User Stories

**Partners & Sales:**
*   As a **Partner**, I want to get a rough estimate in minutes (not hours), so that I can respond to sales opportunities quickly.
*   As a **Partner**, I want to see comparable past projects, so that I can reference them in client conversations.
*   As a **Partner**, I want a client-ready estimate document, so that I don't have to reformat everything for proposals.

**Senior Engineers (Estimators):**
*   As a **Senior Engineer**, I want the AI to do the tedious breakdown work, so that I can focus on judgment calls.
*   As a **Senior Engineer**, I want to record *why* I'm adjusting an estimate, so that my reasoning is captured for the team.
*   As a **Senior Engineer**, I want to see how accurate my past estimates were, so that I can calibrate my own judgment.
*   As a **Senior Engineer**, I want to see what the AI consistently gets wrong, so that I know where to be skeptical.

**Junior Engineers:**
*   As a **Junior Engineer**, I want to practice estimating and compare my estimates to seniors', so that I can learn.
*   As a **Junior Engineer**, I want to see the reasoning behind estimate adjustments, so that I understand how experienced people think.

**Delivery Managers:**
*   As a **Delivery Manager**, I want to track estimate vs. actual across projects, so that I can identify systemic issues.
*   As a **Delivery Manager**, I want to know which types of projects we consistently underestimate, so that we can add appropriate buffers.

**Leadership:**
*   As a **Ravn Leader**, I want organizational data on estimation accuracy, so that I can improve our pricing and planning.
*   As a **Ravn Leader**, I want to build institutional knowledge about estimation, so that it doesn't live in individual heads.

---

## 4. Boundaries (Out of Scope)

*To stay focused, the following are explicitly out of scope:*

*   **Project management.** This is an estimation tool, not a PM tool. We don't track tasks, sprints, or progress.
*   **Time tracking.** We don't capture hours worked. Actuals are entered manually or imported.
*   **Resource allocation / scheduling.** We recommend team composition, but we don't assign people or manage calendars.
*   **Contract/SOW generation.** We output estimates, not legal documents.
*   **Client-facing portal.** Clients don't log in. They receive estimate documents via PDF or shared link.
*   **Jira/Linear integration.** Out of scope for MVP. Future version could import tickets for more granular tracking.
*   **Fine-tuning the AI model.** We collect the data that would enable fine-tuning, but actual model training is out of scope.
*   **Multi-currency / international pricing.** USD and hours only.

---

## 5. Technical Constraints & Assets

*   **Repo:** New Repo (monorepo: `/apps/web`, `/apps/api`, `/packages/shared`)
*   **Design Assets:** ShadCN + Ravn Design System. The UI should feel like a professional internal tool — clean, information-dense, fast. Reference Linear or Notion for UX patterns.
*   **Database:** PostgreSQL. Core entities: estimates, features, adjustments, projects, calibration_data.
*   **Authentication:** WorkOS AuthKit. All users are Ravn employees (no external access for MVP).
*   **Document Parsing:**
    *   PDF: `pdf-parse` or Anthropic's native PDF support
    *   DOCX: `mammoth` or similar
    *   Google Docs: Google Docs API (OAuth)
    *   Notion: Notion API (OAuth)
    *   Markdown: Native parsing
*   **AI Integration:** Claude API (Sonnet for speed, Opus for complex analysis if needed)
    *   PRD parsing and feature extraction
    *   First-pass estimation with reasoning
    *   Comparable project search (embed + retrieve)
    *   Risk identification
    *   Question generation
*   **Vector Search:** For comparable project retrieval
    *   Use Anthropic's embeddings or OpenAI embeddings
    *   Store in pgvector (Postgres extension) or Pinecone
    *   Embed: project descriptions, feature lists, lessons learned
*   **PDF Generation:** `@react-pdf/renderer` for estimate exports
*   **Hosting:** Vercel + Railway/Render + Neon/Supabase

---

## 6. Definition of Done (Demo Day Criteria)

*To receive the "Green Light" and unlock the Goldbacks, the live demo must successfully show:*

**PRD Ingestion:**
1.  User uploads a real PRD (PDF or paste text) — ideally a past Ravn project for comparison.
2.  System parses the PRD and extracts: project overview, feature list (8+ features), technical constraints, ambiguities.
3.  User can review and adjust the extracted structure before estimation.

**AI First-Pass Estimation:**
4.  AI generates a complete first-pass estimate in under 60 seconds.
5.  Each feature has: complexity rating, hour range (low/likely/high), confidence level, key assumptions.
6.  Project summary shows: total hours, suggested duration, effort distribution.
7.  Team composition recommendation with reasoning.
8.  Risk assessment with 5+ identified risks (likelihood, impact, mitigation).
9.  At least 2 comparable past projects surfaced (requires seeded project database).
10. Questions for clarification surfaced (3+ ambiguities identified).

**Human Review:**
11. Senior engineer reviews the AI estimate and makes adjustments to 3+ features.
12. Each adjustment includes a written reason explaining the change.
13. Engineer adds 1 risk the AI missed.
14. Engineer adjusts team composition with reasoning.
15. Engineer sets overall confidence level and adds context notes.

**Output Generation:**
16. System generates a polished estimate document (internal version).
17. System generates a client-ready version (cleaner, no internal notes).
18. Estimate is exportable as PDF.

**Learning Loop:**
19. Dashboard shows: total estimates created, average adjustment rate (AI → Human delta).
20. For a completed past project: user enters actual hours, system calculates accuracy.
21. Calibration view shows: AI accuracy trend, common adjustment patterns.
22. The adjustment reasons are stored and could be retrieved for future context.

**The Meta-Demonstration:**
23. Show the same PRD estimated twice — once by the AI alone, once with human review. Highlight the value added by the human (risks caught, assumptions challenged, experience applied).
24. Show how the system captures *why* humans disagree with AI, building organizational knowledge.

**Bonus Criteria (Exceptional Demo):**
*   Google Docs or Notion integration for PRD import
*   "Practice mode" where junior engineers estimate and compare to senior review
*   Estimator leaderboard showing accuracy by person
*   AI incorporates learnings from past adjustments in its reasoning ("Based on Ravn's history, I'm increasing integration estimates by 30%")
*   Side-by-side comparison of two estimates for similar projects

---

## 7. Data Model (Reference)

```
users
├── id (uuid, PK)
├── workos_user_id (unique)
├── email
├── name
├── role (enum: partner, senior_engineer, engineer, viewer)
├── created_at

estimates
├── id (uuid, PK)
├── title
├── client_name (nullable)
├── status (enum: draft, ai_generated, in_review, finalized, archived)
├── prd_source_type (enum: upload, paste, google_doc, notion, manual)
├── prd_content (text — raw content)
├── prd_parsed (jsonb — structured extraction)
├── ai_estimate_generated_at
├── ai_model_version (string)
├── reviewer_user_id (FK, nullable)
├── reviewed_at
├── overall_confidence (enum: high, medium, low)
├── context_notes (text)
├── created_by_user_id (FK)
├── created_at
├── updated_at

estimate_features
├── id (uuid, PK)
├── estimate_id (FK)
├── name
├── description
├── source (enum: ai_extracted, human_added)
├── ai_complexity (enum: simple, moderate, complex, very_complex)
├── ai_hours_low
├── ai_hours_likely
├── ai_hours_high
├── ai_confidence (enum: high, medium, low)
├── ai_assumptions (text)
├── ai_dependencies (jsonb — array of feature IDs)
├── human_complexity (nullable)
├── human_hours_low (nullable)
├── human_hours_likely (nullable)
├── human_hours_high (nullable)
├── human_adjustment_reason (text, nullable)
├── status (enum: active, removed, merged)
├── sort_order

estimate_risks
├── id (uuid, PK)
├── estimate_id (FK)
├── source (enum: ai_identified, human_added)
├── category (enum: scope, technical, dependency, team, timeline)
├── description
├── ai_likelihood (enum: low, medium, high)
├── ai_impact (enum: low, medium, high)
├── ai_mitigation (text)
├── human_likelihood (nullable)
├── human_impact (nullable)
├── human_mitigation (nullable)
├── human_adjustment_reason (text, nullable)

estimate_team_recommendations
├── id (uuid, PK)
├── estimate_id (FK)
├── ai_team_size
├── ai_role_mix (jsonb — {frontend: 1, backend: 2, etc.})
├── ai_seniority_notes (text)
├── ai_specialist_needs (text)
├── ai_reasoning (text)
├── human_team_size (nullable)
├── human_role_mix (jsonb, nullable)
├── human_adjustment_reason (text, nullable)

estimate_questions
├── id (uuid, PK)
├── estimate_id (FK)
├── question (text)
├── context (text — why this matters for the estimate)
├── answer (text, nullable — if answered)
├── answered_at
├── impact_if_answered (text, nullable)

estimate_comparables
├── id (uuid, PK)
├── estimate_id (FK)
├── project_id (FK)
├── similarity_score (decimal)
├── similarity_reasoning (text)
├── relevant_features (jsonb — which features are comparable)

historical_projects
├── id (uuid, PK)
├── name
├── client_name (nullable, can be anonymized)
├── description (text)
├── project_type (enum: web_app, mobile_app, api, data_pipeline, integration, other)
├── tech_stack (jsonb — array of technologies)
├── team_size
├── team_composition (jsonb)
├── estimated_hours
├── actual_hours (nullable — entered post-completion)
├── estimate_accuracy (decimal, nullable — actual/estimated)
├── start_date
├── end_date (nullable)
├── duration_weeks (nullable)
├── features_built (jsonb — array of feature descriptions)
├── challenges_encountered (text)
├── lessons_learned (text)
├── tags (jsonb — array of searchable tags)
├── embedding (vector — for similarity search)
├── created_by_user_id (FK)
├── created_at
├── updated_at

calibration_entries
├── id (uuid, PK)
├── estimate_id (FK)
├── project_id (FK, nullable — linked if project created from estimate)
├── estimated_hours_total
├── actual_hours_total
├── accuracy_ratio (decimal)
├── feature_level_actuals (jsonb, nullable — per-feature if available)
├── variance_notes (text — explanation of why it was over/under)
├── entered_by_user_id (FK)
├── entered_at

ai_learnings
├── id (uuid, PK)
├── category (enum: complexity, integration, frontend, backend, testing, timeline, team)
├── learning (text — e.g., "Stripe integrations take 1.4x initial estimates")
├── source_estimate_ids (jsonb — which estimates this learning came from)
├── confidence (decimal — how confident are we in this learning)
├── active (boolean — is this learning currently used in prompts)
├── created_at
├── updated_at
```

---

## 8. Competitive Reference

**There's no direct competitor doing exactly this.** Most estimation tools are either:

*   **Planning poker / team estimation tools** (PlanITpoker, Scrumpy) — Facilitate team discussions, don't generate estimates
*   **Project management tools with estimation** (Jira, Linear) — Track estimates but don't help create them
*   **AI code assistants** (GitHub Copilot, Cursor) — Help write code, don't estimate projects

**Relevant references:**

*   **Estimating books/frameworks:** "Software Estimation: Demystifying the Black Art" by Steve McConnell. Classic techniques we should encode: PERT (3-point estimation), reference class forecasting, decomposition.
*   **AI-assisted analysis tools:** How Notion AI, ChatGPT, and Claude handle document analysis. We're applying that to a specific domain (estimation).
*   **Calibration training:** Superforecasting techniques. The idea that you can get better at prediction by tracking accuracy and adjusting.
*   **Linear's project estimation UX:** Clean, fast, keyboard-driven. Good reference for the estimation input UI.

**Our unique angle:** The combination of:
1.  AI-generated first-pass (speed)
2.  Human validation with required reasoning (quality)
3.  Calibration feedback loop (improvement over time)
4.  Organizational knowledge capture (institutional memory)

Nobody else is building the "AI proposes, human disposes, system learns" loop for project estimation.

---

## 9. Prioritization Guidance

*This PRD is aggressive. Here's how to prioritize:*

**Must ship for Green Light (Priority 1):**
- PRD upload/paste and AI parsing
- AI first-pass estimation (features, hours, complexity, confidence)
- Team composition recommendation
- Risk identification (AI-generated)
- Human review UI with adjustment + reasoning capture
- Estimate output (web view)
- Basic historical project database (manual entry, 10 seeded projects)
- Basic comparable project search

**Ship if possible (Priority 2):**
- PDF export of estimates
- Client-ready vs. internal version toggle
- Questions for clarification (AI-generated)
- Calibration tracking (estimate vs. actual entry)
- Calibration dashboard (accuracy metrics over time)
- Google Docs integration for PRD import
- Vector search for comparable projects (not just keyword)

**Stretch / impressive (Priority 3):**
- Notion integration
- AI learnings feedback loop (incorporate past corrections into prompts)
- Estimator accuracy leaderboard
- Practice mode for junior engineers
- Diff view (AI estimate vs. final)
- Jira/Linear integration for actuals import
- Export to Google Slides

**The best teams will ship P1 + most of P2. Exceptional teams will touch P3.**

---

## 10. The Pitch (Why This Matters)

**This tool embodies a thesis about AI in professional services.**

The future isn't "AI replaces engineers." It's "AI makes engineers 10x more effective at judgment work."

Estimation is pure judgment. It requires:
*   Reading and understanding requirements
*   Breaking down complexity
*   Pattern-matching to past experience
*   Identifying risks and unknowns
*   Calibrating confidence

AI can do the mechanical parts fast: parse the document, break down features, generate hour ranges based on patterns. But AI lacks:
*   Ravn-specific context ("We've built this exact thing before")
*   Client-specific knowledge ("This client's legacy API is a nightmare")
*   Gut-feel risk detection ("Something about this feels off")
*   Accountability ("I'm putting my name on this estimate")

**The Estimator is a human-AI collaboration tool.** The AI does the first 80% in minutes. The human does the crucial 20% — the judgment, the context, the accountability. Together, they're faster AND better than either alone.

**The meta-skill we're teaching Ravn:**

How to use AI as a thinking partner for judgment calls, not just a code generator.

*   The AI proposes; the human disposes.
*   The human explains their reasoning; the system captures it.
*   Over time, the AI gets better — and so do the humans.
*   Institutional knowledge accumulates instead of walking out the door.

**If this works, it's a template for dozens of other judgment-heavy processes:**
*   Technical architecture decisions
*   Code review
*   Hiring assessments
*   Client communication
*   Risk assessment

The Estimator is the first instantiation of "AI-augmented judgment" at Ravn. It won't be the last.

---

## 11. Seeding the Historical Project Database

For the comparable projects feature to work, we need to seed the database with past Ravn projects. Here's the cold-start plan:

**Phase 1: Manual Entry (Pre-Demo)**
*   Identify 15-20 representative past projects across different types (web app, mobile, API, integration)
*   For each, enter: name, description, tech stack, team size, estimated hours, actual hours, key features, lessons learned
*   Tag each project with searchable keywords (e.g., "Stripe", "multi-tenant", "real-time", "React Native")
*   Generate embeddings for similarity search

**Phase 2: Ongoing Capture (Post-Launch)**
*   When a project completes, prompt the team to enter a retrospective
*   Auto-create project record from estimates that convert to real projects
*   Integrate with time tracking (future) to auto-populate actuals

**The database gets more valuable over time.** Early estimates will have fewer comparables. That's fine — the AI estimation still works, it just can't cite references. As the database grows, the comparable feature becomes increasingly powerful.

**Suggested projects to seed (representative Ravn work):**
1.  Internal dashboard (React + Node)
2.  Mobile app (React Native)
3.  API integration project
4.  Data pipeline / ETL
5.  E-commerce site
6.  Multi-tenant SaaS
7.  Real-time collaboration feature
8.  Payment integration (Stripe)
9.  Authentication / SSO implementation
10. Legacy system modernization
11. AI/ML feature integration
12. DevOps / infrastructure project
13. Design system implementation
14. Analytics dashboard
15. Third-party API integration (complex)

For each, document: what was estimated, what actually happened, what we learned. This historical data is the secret sauce.

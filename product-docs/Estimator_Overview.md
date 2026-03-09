# The Estimator — Project Overview

## Executive Summary

The Estimator is an AI-augmented project scoping tool designed for Ravn, a software consultancy. It addresses a universal pain point in software development: **estimation is inconsistent, slow, non-cumulative, and siloed in senior engineers' heads.**

The core thesis is **"AI proposes, human disposes, system learns"** — Claude generates a structured first-pass estimate from a PRD, a senior engineer validates and adjusts it with documented reasoning, and the system captures the delta to improve over time. The result is faster estimates, organizational knowledge capture, and a calibration feedback loop that benefits both the AI and human estimators.

**Team:** 2 full-stack developers (1 backend-leaning, 1 frontend-leaning)
**Budget:** 20,000 GB total (10,000 per developer)
**Stack:** Vite + React / NestJS + Prisma ORM + GraphQL / PostgreSQL / Claude API / pgvector

---

## Problem Space

The PRD identifies four core problems that compound each other:

| Problem                       | Impact                                                          | Current State                                                 |
| ----------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------- |
| **Inconsistent estimates**    | Partner A quotes 800h, Partner B quotes 1,200h for similar work | No shared methodology; knowledge lives in individual heads    |
| **No learning from outcomes** | Same mistakes repeated across projects                          | Estimate-vs-actual data scattered across tools and memories   |
| **Estimation is slow**        | 4–8 hours of senior engineer time per medium project            | Estimates are rushed or skipped for uncommitted opportunities |
| **Juniors can't practice**    | No safe environment for developing estimation skills            | Years of pattern recognition required with no structured path |

---

## Solution Architecture

### High-Level System Flow

```mermaid
flowchart LR
    subgraph Ingest ["Feature A: PRD Ingestion"]
        A1[PDF / DOCX Upload]
        A2[Paste Text]
        A3[URL - Google Doc / Notion]
        A4[Structured Form]
    end

    subgraph AI ["Feature B: AI First-Pass"]
        B[Claude API]
        B1[Feature Breakdown & Sizing]
        B2[Project Summary]
        B3[Team Composition]
        B4[Risk Assessment]
        B5[Comparable Projects]
        B6[Clarification Questions]
    end

    subgraph Human ["Feature C: Human Review"]
        C1[Adjust Features + Reasoning]
        C2[Adjust Risks]
        C3[Adjust Team]
        C4[Set Confidence]
        C5[Add Context Notes]
    end

    subgraph Output ["Feature D: Output"]
        D1[Internal Version]
        D2[Client Version]
        D3[PDF / MD / Web Link]
    end

    subgraph Data ["Feature E: Historical DB"]
        E1[(PostgreSQL + pgvector)]
    end

    subgraph Calibration ["Feature F: Calibration"]
        F1[AI Accuracy Metrics]
        F2[Human Bias Tracking]
        F3[Org Insights]
    end

    A1 & A2 & A3 & A4 --> B
    B --> B1 & B2 & B3 & B4 & B5 & B6
    E1 -.->|Comparable Projects| B5
    B1 & B2 & B3 & B4 & B5 & B6 --> C1 & C2 & C3 & C4 & C5
    C1 & C2 & C3 & C4 & C5 --> D1 & D2 & D3
    D1 & D2 & D3 -->|Actuals entered post-project| Calibration
    Calibration -->|Learnings fed back| AI
    Human -->|Delta captured| E1
```

### The Core Learning Loop

```mermaid
flowchart TD
    PRD([PRD Uploaded]) --> AI_EST[AI First-Pass Estimate]
    LEARN[(AI Learnings DB)] -.->|Past corrections\nenrich prompt| AI_EST
    AI_EST --> REVIEW[Human Review +\nAdjustment with Reasoning]
    REVIEW -->|Delta captured| DELTA[(Adjustment Reasons\nStored)]
    REVIEW --> FINAL[Finalized Estimate]
    FINAL --> EXEC[Project Executes]
    EXEC --> ACTUALS[Actuals Entered\n- Hours per feature\n- Variance notes]
    ACTUALS --> CALIBRATE[Calibration\nCalculated]
    CALIBRATE --> LEARN
    DELTA --> LEARN

    style PRD fill:#4f46e5,color:#fff
    style LEARN fill:#f59e0b,color:#000
    style DELTA fill:#f59e0b,color:#000
    style CALIBRATE fill:#10b981,color:#fff
```

---

## Feature Breakdown

### Feature A: PRD Ingestion & Parsing

**Purpose:** Accept project requirements in any format and produce a structured "Estimation Request" for downstream processing.

**Input channels:** PDF upload, DOCX upload, Markdown file, pasted text, URL (Google Doc / Notion / Confluence), or a structured form.

**Claude extracts:**

- Project overview (what, for whom, why)
- Discrete feature list (even if not explicitly enumerated in the PRD)
- Technical constraints (stack, integrations, security, compliance)
- Ambiguities — questions the PRD doesn't answer that affect sizing
- Implicit requirements — unstated but likely needs (e.g., "if there's a dashboard, there's probably a settings page")

**Key design consideration:** The user must be able to review and adjust the extracted structure _before_ the AI estimates. This prevents garbage-in-garbage-out.

---

### Feature B: AI First-Pass Estimation

This is the heart of the tool. Claude generates a comprehensive estimate across six dimensions:

```mermaid
block-beta
    columns 3

    block:left:2
        columns 2
        B1["B1: Feature Breakdown\n• Name / description\n• Complexity rating\n• Hour range (L/M/H)\n• Confidence level\n• Assumptions\n• Dependencies"]
        B2["B2: Project Summary\n• Total hours (range)\n• Overall complexity\n• Suggested duration\n• Effort distribution\n(FE/BE/Infra/Test)"]
        B4["B4: Risk Assessment\n• Scope risks\n• Technical risks\n• Dependency risks\n• Team risks\n• Timeline risks\n(likelihood + impact + mitigation)"]
        B3["B3: Team Composition\n• Team size\n• Role mix\n• Seniority needs\n• Specialist needs"]
    end

    block:right:1
        columns 1
        B5["B5: Comparable Projects\n(RAG via pgvector)\n• Similar past projects\n• Estimate vs actual\n• Key learnings"]
        B6["B6: Clarification Qs\n• Ambiguities that\nblock confident sizing"]
    end
```

**Complexity scale (configurable defaults):**

| Rating       | Description                                                        | Hour Range |
| ------------ | ------------------------------------------------------------------ | ---------- |
| Simple       | Standard CRUD, basic UI, well-understood patterns                  | 4–16h      |
| Moderate     | Business logic, documented API integrations, moderate UI           | 16–40h     |
| Complex      | Significant logic, multiple integrations, real-time, complex state | 40–80h     |
| Very Complex | Novel algorithms, ML/AI, complex security, high-perf requirements  | 80+h       |

---

### Feature C: Human Review & Adjustment

**This is where institutional knowledge gets captured.** Every adjustment requires a written reason — this is non-negotiable by design.

**Actions per feature:**

| Action | What It Does                          | Reason Required?         |
| ------ | ------------------------------------- | ------------------------ |
| Accept | Confirm AI estimate as-is             | No                       |
| Adjust | Change hours and/or complexity        | Yes — explain why        |
| Split  | Break one feature into multiple       | Yes — describe breakdown |
| Merge  | Combine features for joint estimation | Yes — explain coupling   |
| Add    | Add a feature the AI missed           | Yes — why it's needed    |
| Remove | Remove something out of scope         | Yes — why excluded       |

**Additional review capabilities:** risk adjustments, team composition changes, overall confidence rating (high/medium/low), and free-form context notes about client/project specifics.

---

### Feature D: Estimate Output & Export

Two versions of the estimate document:

**Internal (for Ravn):** Full feature breakdown, risk assessment, comparable projects, AI-vs-human deltas with reasoning, confidence level, all context notes.

**Client-facing (for SOW/Proposal):** Clean presentation with feature descriptions, total hour/cost range, timeline, key assumptions and exclusions, and client-appropriate risk framing. No internal notes.

**Export formats:** Web view (shareable link), PDF, Markdown, clipboard copy.

---

### Feature E: Historical Project Database

Powers the "comparable projects" feature through a searchable archive of past Ravn engagements.

**Per project record:** Name, client (anonymizable), type, tech stack, team size/composition, estimated vs. actual hours, accuracy ratio, features built, challenges, lessons learned, and searchable tags.

**Search mechanisms:** Vector similarity search (pgvector embeddings over project descriptions), tag-based filtering, tech stack filtering, and complexity/size filtering.

**Cold start plan:** Seed with 15–20 representative past projects across categories (web app, mobile, API, data pipeline, e-commerce, SaaS, etc.) before demo day.

---

### Feature F: Calibration & Learning Dashboard

Tracks estimation accuracy across three levels:

```mermaid
flowchart TD
    subgraph F1 ["F1: Data Foundation"]
        ACT[Estimate vs. Actual Tracking]
    end

    subgraph F2 ["F2: AI Calibration"]
        AI_ACC[AI accuracy over time]
        ADJ_RATE[Adjustment rate & patterns]
        IMPROVE[Improvement trend]
    end

    subgraph F3 ["F3: Human Calibration"]
        H_ACC[Per-estimator accuracy]
        BIAS[Optimism / pessimism bias]
        STRENGTHS[Category strengths]
    end

    subgraph F4 ["F4: Organizational Insights"]
        ORG[Ravn-wide accuracy]
        MISS[Common miss patterns]
        BENCH[Category benchmarks]
    end

    subgraph F5 ["F5: Feedback Loop"]
        LEARN[(ai_learnings table)]
    end

    ACT --> F2 & F3 & F4
    F2 & F3 & F4 --> LEARN
    LEARN -.->|Injected into\nfuture AI prompts| AI_ACC

    style LEARN fill:#f59e0b,color:#000
```

---

### Feature G: Estimation Workspace (UI)

```mermaid
flowchart LR
    subgraph Nav ["App Navigation"]
        direction TB
        G1[New Estimate]
        G2[Estimate List]
        G3[Estimate Detail]
        G4[Project Database]
        G5[Calibration Dashboard]
    end

    subgraph G1Flow ["G1: New Estimate Flow"]
        direction LR
        S1[Upload / Paste PRD] --> S2[AI Parses & Extracts]
        S2 --> S3[User Confirms Structure]
        S3 --> S4[AI Generates Estimate]
        S4 --> S5[Human Reviews & Adjusts]
        S5 --> S6[Finalize & Export]
    end

    G1 --> G1Flow
```

---

## Data Model Overview

```mermaid
erDiagram
    users ||--o{ estimates : "creates / reviews"
    users ||--o{ historical_projects : creates
    users ||--o{ calibration_entries : enters

    estimates ||--o{ estimate_features : contains
    estimates ||--o{ estimate_risks : contains
    estimates ||--|| estimate_team_recommendations : has
    estimates ||--o{ estimate_questions : contains
    estimates ||--o{ estimate_comparables : references
    estimates ||--o{ calibration_entries : tracked_by

    historical_projects ||--o{ estimate_comparables : "matched to"
    historical_projects ||--o{ calibration_entries : linked_to

    ai_learnings }o--o{ estimates : "derived from"

    users {
        uuid id PK
        string workos_user_id UK
        string email
        string name
        enum role "partner | senior_engineer | engineer | viewer"
    }

    estimates {
        uuid id PK
        string title
        string client_name
        enum status "draft | ai_generated | in_review | finalized | archived"
        enum prd_source_type "upload | paste | google_doc | notion | manual"
        text prd_content
        jsonb prd_parsed
        uuid reviewer_user_id FK
        enum overall_confidence "high | medium | low"
        text context_notes
    }

    estimate_features {
        uuid id PK
        uuid estimate_id FK
        string name
        text description
        enum source "ai_extracted | human_added"
        enum ai_complexity "simple | moderate | complex | very_complex"
        int ai_hours_low
        int ai_hours_likely
        int ai_hours_high
        enum ai_confidence "high | medium | low"
        text human_adjustment_reason
    }

    estimate_risks {
        uuid id PK
        uuid estimate_id FK
        enum source "ai_identified | human_added"
        enum category "scope | technical | dependency | team | timeline"
        text description
        enum ai_likelihood "low | medium | high"
        enum ai_impact "low | medium | high"
        text human_adjustment_reason
    }

    estimate_team_recommendations {
        uuid id PK
        uuid estimate_id FK
        int ai_team_size
        jsonb ai_role_mix
        text ai_reasoning
        int human_team_size
        text human_adjustment_reason
    }

    estimate_questions {
        uuid id PK
        uuid estimate_id FK
        text question
        text context
        text answer
    }

    estimate_comparables {
        uuid id PK
        uuid estimate_id FK
        uuid project_id FK
        decimal similarity_score
        text similarity_reasoning
    }

    historical_projects {
        uuid id PK
        string name
        text description
        enum project_type "web_app | mobile_app | api | data_pipeline | other"
        jsonb tech_stack
        int estimated_hours
        int actual_hours
        decimal estimate_accuracy
        jsonb features_built
        text lessons_learned
        vector embedding
    }

    calibration_entries {
        uuid id PK
        uuid estimate_id FK
        uuid project_id FK
        int estimated_hours_total
        int actual_hours_total
        decimal accuracy_ratio
        text variance_notes
    }

    ai_learnings {
        uuid id PK
        enum category "complexity | integration | frontend | backend | testing | timeline | team"
        text learning
        decimal confidence
        boolean active
    }
```

---

## Priority & Scope

### Priority 1 — Must Ship (Green Light)

- PRD upload/paste + AI parsing
- AI first-pass estimation (features, hours, complexity, confidence)
- Team composition recommendation
- AI-generated risk identification
- Human review UI with adjustment + mandatory reasoning
- Estimate output (web view)
- Basic historical project DB (manual entry, ~10 seeded projects)
- Basic comparable project search

### Priority 2 — Ship If Possible

- PDF export
- Client-ready vs. internal version toggle
- AI-generated clarification questions
- Calibration tracking (estimate vs. actual entry)
- Calibration dashboard with accuracy metrics
- Google Docs integration for PRD import
- Vector search for comparables (upgrade from keyword)

### Priority 3 — Stretch / Impressive

- Notion integration
- AI learnings feedback loop (corrections → prompt context)
- Estimator accuracy leaderboard
- Practice mode for juniors
- Diff view (AI vs. final estimate)
- Jira/Linear integration for actuals import

---

## Tech Stack Summary

| Layer          | Technology                                                                                     |
| -------------- | ---------------------------------------------------------------------------------------------- |
| Frontend       | React + TanStack Router + ShadCN + Tailwind CSS + Ravn Design System + Apollo Client (GraphQL) |
| Backend        | NestJS (Modules, Controllers, Services) + Prisma ORM + GraphQL                                 |
| Database       | PostgreSQL (Supabase)                                                                          |
| Vector search  | pgvector extension                                                                             |
| Auth           | WorkOS AuthKit (Ravn employees only)                                                           |
| AI             | Claude API (Sonnet for speed, Opus for complex analysis)                                       |
| Doc parsing    | pdf-parse, mammoth (DOCX), Google Docs API, Notion API                                         |
| PDF export     | @react-pdf/renderer                                                                            |
| Hosting        | Vercel (frontend) + Railway/Render (API/NestJS) + Supabase (DB)                                |
| Repo structure | Monorepo: `/apps/web`, `/apps/api`, `/packages/shared`                                         |

---

## Demo Day Success Criteria

The demo must walk through the complete loop end-to-end:

1. **Ingest** a real PRD → system extracts 8+ features, constraints, and ambiguities
2. **AI generates** a full estimate in under 60 seconds (features, hours, risks, team, comparables, questions)
3. **Human reviews** and adjusts 3+ features with written reasoning, adds a missed risk, adjusts team composition
4. **System outputs** both an internal and client-ready estimate document (PDF exportable)
5. **Calibration view** shows adjustment rate, and for a completed past project, displays estimate-vs-actual accuracy
6. **Meta-demonstration:** The same PRD estimated with AI-only vs. AI+human, highlighting the value of human judgment

**Bonus targets:** Google Docs/Notion import, junior practice mode, estimator leaderboard, AI incorporating past learnings in its reasoning.

---

## What Makes This Different

There is no direct competitor combining all four of these elements:

1. **AI-generated first-pass** — speed (minutes, not hours)
2. **Human validation with mandatory reasoning** — quality and accountability
3. **Calibration feedback loop** — improvement over time for both AI and humans
4. **Organizational knowledge capture** — institutional memory that doesn't walk out the door

The broader thesis: this is a template for "AI-augmented judgment" that could extend to architecture decisions, code review, hiring assessments, and risk evaluation. The Estimator is the first instantiation of that pattern at Ravn.

# Chapter 25 Diagrams: Building Your Professional Identity and Personal Brand

This file pairs the chapter's **2 standalone architectural SVG diagrams** (ready for direct web and print publishing) with **3 web-renderable Mermaid diagrams** illustrating the shift from static resumes to a living, human-voiced reputation engine.

---

## Standalone Architectural SVG Diagrams

1. **Four-Layer Professional Identity Architecture** (`1120×620`):  
   `./diagrams/ch25-professional-identity-architecture.svg`  
   *Maps the bottom-up build from Bedrock (Core Philosophy & Values) through Distinctive Strengths and the Positioning Statement lens to the three-channel Public Surface (LinkedIn Discovery, Personal Hub Site, Essays & Field Notes).*

2. **Static PDF Resume vs. Living Reputation Engine (2026 Reality)** (`1120×620`):  
   `./diagrams/ch25-resume-vs-reputation-flywheel.svg`  
   *Contrasts the zero-sum ATS application queue (291 apps/hire, ~8,200 LinkedIn applications/min, 80% AI-resume detection, 61% post-interview ghosting) against a compounding reputation flywheel that answers what 85% of employers want: seeing who you really are.*

---

## Mermaid Diagram 1: The Four-Layer Identity Stack (Bottom-Up Build Flow)

```mermaid
flowchart TD
    L1["Layer 1: Core Philosophy & Values (Capability Stack L5)"]
    L2["Layer 2: Distinctive Strengths (Domain Context + AI Amplification + Human Judgment)"]
    L3["Layer 3: Positioning Statement (Who You Help + Hard Problem + Distinctive Method)"]

    L1 --> L2
    L2 --> L3

    L3 --> C1["Channel A: LinkedIn Discovery (Headline, Story, Generous Comments)"]
    L3 --> C2["Channel B: Owned Personal Hub (One-Page Site, Flagship Proofs, Contact)"]
    L3 --> C3["Channel C: Essays & Field Notes (Process-First Writing, Calm Teardowns)"]

    C1 --> T["Compounding Earned Trust (Flywheel Stages 4 & 5)"]
    C2 --> T
    C3 --> T
    T --> O["Inbound Opportunities & Bridge to Ch. 26 Portfolio Career (Flywheel Stage 6)"]
```

---

## Mermaid Diagram 2: How a Recruiter or Hiring Manager Discovers You in 2026

```mermaid
sequenceDiagram
    participant C as "Candidate (Quiet Builder)"
    participant P as "Public Surface (LinkedIn + Personal Hub + Essays)"
    participant R as "Recruiter / AI Discovery Tool"
    participant H as "Hiring Manager"

    C->>P: Publishes concise weekly process note & updates one-page hub
    R->>P: Searches skills & reviews verifiable human-voiced thinking
    Note over R,P: 59% of recruiters say AI surfaces skills they would have missed
    R->>H: Shares candidate hub + 2 short essays instead of cold PDF alone
    H->>P: Reads positioning statement & 1 teardown (sees how candidate thinks)
    Note over H: Answers what 85% of employers want: who the candidate really is
    H->>C: Sends warm, specific interview invitation (bypasses 291-app queue)
    C->>H: Enters conversation with pre-built credibility & calm clarity
```

---

## Mermaid Diagram 3: The 2026 Hiring Signal Crisis (Verified Benchmarks)

```mermaid
xychart-beta
    title "2026 Hiring Signal Crisis: Why Plain Resumes Lose Trust (%)"
    x-axis ["Recruiters Adding AI", "Employers Turning Away Real Talent", "Employers Changed Hiring", "Employers Want Real Identity", "Managers Spot AI Resumes", "Job Seekers Ghosted"]
    y-axis "Share of Respondents (%)" 0 --> 100
    bar [93, 90, 86, 85, 80, 61]
```

> **Verified Data Sources for Chart 3:** LinkedIn Economic Graph / Future of Talent (2026: **93%** of recruiters plan to increase AI use); Greenhouse *2026 Future of Hiring Employer & Candidate Reports* (Nov 2026: **90%** of U.S. employers believe they accidentally turned away real candidates; **86%** changed their hiring process; **85%** want applications to reveal more about who candidates actually are; **61%** of job seekers have been ghosted after an interview); Resume Genius / Novoresume (2026: **80%** of U.S. hiring managers say they can often tell when a resume was AI-written).

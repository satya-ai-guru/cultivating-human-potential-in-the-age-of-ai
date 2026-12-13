# Chapter 26 Diagrams: The Portfolio Career — Show What You Can Actually Do

This file pairs the chapter's **2 standalone architectural SVG diagrams** (ready for direct web and print publishing) with **3 web-renderable Mermaid diagrams** illustrating the shift from unverified resume claims to a living, inspectable portfolio of real-world proof.

---

## Standalone Architectural SVG Diagrams

1. **The Five-Tier Proof Pyramid: From Static Claim to Verified Outcome** (`1120×620`):  
   `./diagrams/ch26-proof-pyramid-claim-to-outcome.svg`  
   *Maps the five-rung hierarchy of career evidence—from Tier 1 unverified resume bullets trapped inside the 291-applicant flood up to Tier 5 live artifacts paired with 3-minute walkthrough videos and measurable business outcomes.*

2. **The Living Portfolio Architecture: Five Modular Building Blocks** (`1120×620`):  
   `./diagrams/ch26-living-portfolio-architecture.svg`  
   *Details the five reusable modules inside every flagship portfolio entry (Real Problem Statement → AI-Powered Prototype/Repo → 3-Minute Walkthrough Video → Case Study & Lessons Learned → Measurable Impact) connected to a quarterly Permanent Beta loop with dedicated pathways for college students and NDA-bound mid-career professionals.*

---

## Mermaid Diagram 1: The Modular Living Portfolio Lifecycle (Permanent Beta)

```mermaid
flowchart LR
    P["1. Real Problem Statement (Constraints & Human Friction)"]
    B["2. AI-Powered Prototype / Repo (Working Tool or Synthetic Mirror)"]
    V["3. 3-Min Walkthrough Video (Human Voice, Live Run, Trade-Offs)"]
    C["4. Case Study & Lessons Learned (Process, Failures, Guardrails)"]
    M["5. Measurable Impact (Time Saved, Error Drop, Pilot Value)"]
    Q["Quarterly Permanent Beta Refresh (Archive Older Work & Upgrade Flagships)"]

    P --> B
    B --> V
    V --> C
    C --> M
    M --> Q
    Q --> P
```

---

## Mermaid Diagram 2: How a Living Portfolio Defeats the 2026 Hiring Trust Collapse

```mermaid
sequenceDiagram
    participant B as "Builder (Student / Switcher / Pro)"
    participant LP as "Living Portfolio (GitHub + Hub + 3-Min Demo)"
    participant R as "Recruiter / Talent Screen"
    participant HM as "Hiring Manager"

    B->>LP: Publishes real-problem prototype, NDA-safe case study & 3-min video
    B->>R: Shares concise application linking directly to flagship proof
    R->>LP: Watches first 60 seconds of video & inspects README / outcome metrics
    Note over R,LP: Immediately clears 90% AI-fake suspicion without extra tests
    R->>HM: Forwards portfolio link + 2-line impact summary
    HM->>LP: Reviews trade-offs, lessons learned & live artifact before scheduling
    HM->>B: Opens interview on deep problem-solving instead of basic screening
    Note over B,HM: Bridges directly into Ch. 27 interview walkthroughs
```

---

## Mermaid Diagram 3: The 2026 Evidence Shift — Why Proof Beats Claims (%)

```mermaid
xychart-beta
    title "2026 Hiring Evidence Shift: Trust Collapse vs. Skills Proof (%)"
    x-axis ["Turned Away Real Talent", "Want Deeper Candidate Signal", "Caught AI Screener Gaming", "AI Resumes Fabricate Claims", "Skills-Based Entry Hiring", "Harder to Find Talent", "Rely on Work Samples 2030"]
    y-axis "Share of Respondents (%)" 0 --> 100
    bar [90, 85, 81, 75, 70, 66, 48]
```

> **Verified Data Sources for Chart 3:** Greenhouse *2026 Future of Hiring Employer & Candidate Reports* (Nov 2026: **90%** of U.S. employers believe they accidentally turned away real candidates; **85%** want applications to reveal more about candidates; **81%** caught candidates trying to game AI screeners); Novoresume (2026: **74.8%**—rounded to 75% on chart—of candidates who let AI write most/all of their resume fabricated claims, 3× the 24.6% rate of human-written resumes); NACE *Job Outlook 2026* (**70%** of employers use skills-based hiring for entry-level hires, up from 65%); LinkedIn Economic Graph (2025–2026: **66%** of recruiters say qualified talent is harder to find); World Economic Forum *Future of Jobs Report 2025* (**48%** of employers expect to rely on skills assessments and work samples through 2030).

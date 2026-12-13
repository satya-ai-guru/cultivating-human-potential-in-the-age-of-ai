# Chapter 27 Visual Architecture & Mermaid Diagrams

This companion file contains three web-ready Mermaid diagrams and references to the two standalone architectural SVG diagrams accompanying **Chapter 27: Getting Hired — Becoming Discoverable, Credible, and Memorable**.

- Standalone SVG 1: [`diagrams/ch27-cold-funnel-vs-discoverable-flywheel.svg`](./diagrams/ch27-cold-funnel-vs-discoverable-flywheel.svg)
- Standalone SVG 2: [`diagrams/ch27-ethical-ai-job-search-workflow.svg`](./diagrams/ch27-ethical-ai-job-search-workflow.svg)

---

## Diagram 1: The 2026 Hiring Odds Shift (Cold Apply vs. Warm Referral Funnel)

Contrasts the empirical conversion mechanics of high-volume cold portal applications (Ashby 2026; Greenhouse 2026) against warm, proof-backed referrals (SHRM/ERIN 2025).

```mermaid
flowchart LR
    subgraph COLD["Cold Portal Application Funnel (291:1)"]
        C1["291 Cold Applications"] --> C2["ATS & AI Noise Filter (90% Fear Missing Real Talent)"]
        C2 --> C3["3.6%-4.7% Reach Interview (19-Day Wait)"]
        C3 --> C4["61% Ghosted After Interview"]
        C4 --> C5["1 Hire (Exhaustion & Invisibility)"]
    end

    subgraph WARM["Warm Referral + Proof Brief Engine (10:1)"]
        W1["10 Warm Referrals"] --> W2["8 Respond"]
        W2 --> W3["6 Apply With 1-Page Proof Brief"]
        W3 --> W4["4 Reach Live Interview"]
        W4 --> W5["1 Hired (Post-Interview Conversion Above 2021)"]
    end

    COLD -. "Bypass Noise via Evidence & Relationships" .-> WARM
```

---

## Diagram 2: The Ethical AI Job-Search & Interview Dialogue Sequence

Illustrates how a candidate pairs ethical AI preparation with human judgment across target research, warm outreach, live AI voice/video screens, and human panel walkthroughs—converting a conversation into either an offer or a newly scoped opportunity.

```mermaid
sequenceDiagram
    actor Candidate as Candidate (Human Judgment)
    participant AI as AI Co-Intelligence Partner
    participant Leader as Hiring Leader / Connector
    participant Panel as AI Screen & Human Panel

    Candidate->>AI: Synthesize public filings, product gaps & customer reviews
    AI-->>Candidate: Cited pain-point map & open strategic questions
    Candidate->>Candidate: Author 1-Page Company Problem Brief & live proof artifact
    Candidate->>AI: Stress-test assumptions & cut jargon (zero fabrication)
    AI-->>Candidate: Sharp critique & counter-questions
    Candidate->>Leader: Send 5-sentence human note + 1-Page Problem Brief
    Leader-->>Candidate: Warm reply & direct interview invitation
    Candidate->>Panel: Complete Voice AI screen & walk through live portfolio trade-offs
    Panel-->>Candidate: High-trust dialogue (only 7% let AI decide; humans decide)
    Candidate->>Leader: Deliver 24-hour synthesis memo & 30-60-90 day value proposal
    Leader-->>Candidate: Offer extended (or custom role scoped around solved bottleneck)
```

---

## Diagram 3: The Discoverable–Credible–Memorable Opportunity Loop

Shows how Chapter 27 closes **Part V (*Reinventing Your Career in the Age of AI*)** and hands off directly into **Part VI (*Build in Public: Making Your Capabilities Visible*)**.

```mermaid
flowchart TD
    A["1. Identify Right Opportunities (Mission, Pain & Growth Fit)"] --> B["2. Research Real Organizational Problems"]
    B --> C["3. Build Proof Artifact & 1-Page Problem Brief (Evidence Over Credentials)"]
    C --> D["4. Build Genuine Relationships With Decision-Makers"]
    D --> E["5. Demonstrate Live Thinking in Interviews"]
    E --> F{"Outcome Path"}
    F -- "Role Match" --> G["Direct Hire With High-Trust Day-1 Momentum"]
    F -- "Unadvertised Need" --> H["Created Opportunity / Custom-Scoped Role"]
    F -- "Timing Not Yet Right" --> I["Publish Generalized Learnings in Public (Part VI)"]
    I --> J["Compounding Visibility & Inbound Opportunities"]
    J --> D
```

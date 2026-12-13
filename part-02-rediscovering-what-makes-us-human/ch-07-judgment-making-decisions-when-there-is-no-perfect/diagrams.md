# Chapter 7 Visual Diagrams & Architectural Maps

**Chapter 7:** *Judgment: Making Decisions When There Is No Perfect Answer*  
**Part II:** Rediscovering What Makes Us Human

This companion visual guide houses Chapter 7's publication-grade standalone SVG architectural diagrams and three Mermaid schematics. All visuals follow the book's unified palette: Midnight Navy (`#0F1E36`), Ocean Teal (`#0D9488`), Warm Amber Gold (`#D97706`), Muted Coral (`#E05A47`), Slate Gray (`#475569`), and Warm Cream (`#FAF8F5`).

---

## Standalone SVG Diagram 1: AI Prediction Engine vs. Human Judgment Core

![AI Prediction Engine vs. Human Judgment Core](./diagrams/ch07-prediction-vs-judgment.svg)

**Source File:** `./diagrams/ch07-prediction-vs-judgment.svg` (`1120 × 620`)  
**Editorial Purpose:** Operationalizes the *Prediction Machines* (Agrawal, Gans & Goldfarb) economic split alongside the empirical warning signs from HBS/BCG (`-19 pts` outside-frontier accuracy drop) and Microsoft Research/CMU (`β = −0.69` blind-trust scrutiny drop). Shows how cheap AI prediction passes through a **Calibrated Trust Gate** into the **Human Judgment Core** (values, second-order effects, uncertainty hygiene, accountability) to drive **Accountable Action** and continuous feedback calibration.

---

## Standalone SVG Diagram 2: The 5-Step Decision Calibration Loop

![The 5-Step Decision Calibration Loop](./diagrams/ch07-decision-calibration-loop.svg)

**Source File:** `./diagrams/ch07-decision-calibration-loop.svg` (`1120 × 620`)  
**Editorial Purpose:** Synthesizes Suzy Welch's 10-10-10 rule, Annie Duke's probabilistic betting and anti-"resulting" discipline, Gary Klein's `+30%` prospective-hindsight premortem, and Daniel Kahneman's noise-hygiene journaling into one repeatable five-step loop anchoring **Capability Stack Level 4 (Human Judgment)** and **Opportunity Flywheel Stage 2 (Think)**.

---

## Mermaid Diagram 1: Information Gathering vs. Decision-Making Matrix

Illustrates how to avoid both reckless guessing (acting with blind spots) and AI-fueled analysis paralysis (endless gathering without owning a trade-off):

```mermaid
flowchart TB
    START["Consequential Crossroads<br/><i>Incomplete Data · Competing Priorities</i>"] --> Q1{"Will one more fact<br/>genuinely change my call?"}

    Q1 -->|"YES (Targeted Gap)"| GATHER["Focused Primary Verification<br/><i>Check denominators, primary sources,<br/>base rates &amp; hidden constraints</i>"]
    GATHER --> Q2{"Is this choice<br/>hard to reverse?"}

    Q1 -->|"NO (Diminishing Returns)"| TRAP["Stop Gathering:<br/>Exit Analysis Paralysis<br/><i>More AI summaries only feed<br/>confirmation bias</i>"]
    TRAP --> Q2

    Q2 -->|"Reversible (Two-Way Door)"| FAST["Commit Quickly &amp; Test<br/><i>Time-box experiment,<br/>set clear 30-day review</i>"]
    Q2 -->|"Irreversible (One-Way Door)"| RIGOR["Run Full Calibration Protocol<br/><i>10-10-10 · Probability Bets ·<br/>30%-Boost Premortem · Decision Log</i>"]

    FAST --> OWN["Accountable Action +<br/>Process Audit"]
    RIGOR --> OWN

    style START fill:#0F1E36,stroke:#D97706,color:#FFFFFF,stroke-width:2px
    style Q1 fill:#FAF8F5,stroke:#0F1E36,color:#0F1E36,stroke-width:2px
    style Q2 fill:#FAF8F5,stroke:#0F1E36,color:#0F1E36,stroke-width:2px
    style GATHER fill:#0D9488,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style TRAP fill:#E05A47,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style FAST fill:#475569,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style RIGOR fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style OWN fill:#0F1E36,stroke:#0D9488,color:#FFFFFF,stroke-width:2px
```

---

## Mermaid Diagram 2: The 10-10-10 & Second-Order Ripple Cascade

Compares short-term System 1 shortcuts against disciplined long-term second-order judgment across 10 minutes, 10 months, and 10 years:

```mermaid
flowchart LR
    subgraph SHORT["FIRST-ORDER SHORTCUT (SYSTEM 1 RELIEF)"]
        direction TB
        S0["Choice: Chase Immediate Reward<br/><i>e.g., Higher-pay stagnant job or<br/>unverified Friday code release</i>"]
        S1["<b>10 Minutes:</b><br/>Instant applause or relief"]
        S2["<b>10 Months:</b><br/>Hidden rocks surface:<br/>skill stagnation or outages"]
        S3["<b>10 Years:</b><br/>Compounding fragility &amp;<br/>eroded trust/optionality"]
        S0 --> S1 --> S2 --> S3
    end

    subgraph LONG["SECOND-ORDER JUDGMENT (CALIBRATED HORIZON)"]
        direction TB
        L0["Choice: Protect Durable Value<br/><i>e.g., High-growth apprenticeship or<br/>sandboxed demo + reliable fix</i>"]
        L1["<b>10 Minutes:</b><br/>Short-term friction or<br/>tough honest conversation"]
        L2["<b>10 Months:</b><br/>Steeper capability stack &amp;<br/>proven operational trust"]
        L3["<b>10 Years:</b><br/>Compounding reputation,<br/>agency &amp; career leverage"]
        L0 --> L1 --> L2 --> L3
    end

    style SHORT fill:#FAF8F5,stroke:#E05A47,color:#0F1E36,stroke-width:2px
    style LONG fill:#FAF8F5,stroke:#0D9488,color:#0F1E36,stroke-width:2px
    style S0 fill:#475569,stroke:#0F1E36,color:#FFFFFF
    style S1 fill:#D97706,stroke:#0F1E36,color:#FFFFFF
    style S2 fill:#E05A47,stroke:#0F1E36,color:#FFFFFF
    style S3 fill:#0F1E36,stroke:#E05A47,color:#FFFFFF
    style L0 fill:#0F1E36,stroke:#0D9488,color:#FFFFFF
    style L1 fill:#475569,stroke:#0F1E36,color:#FFFFFF
    style L2 fill:#0D9488,stroke:#0F1E36,color:#FFFFFF
    style L3 fill:#D97706,stroke:#0F1E36,color:#FFFFFF
```

---

## Mermaid Diagram 3: Calibrated AI Trust & Verification Protocol

A practical triage flow translating the HBS/BCG (`-19 pts`) and Microsoft Research/CMU (`β = −0.69`) findings into daily workflow rules:

```mermaid
flowchart LR
    AI["AI Prediction / Synthesis Output"] --> CHECK{"Stakes &amp; Frontier Check"}

    CHECK -->|"Low Stakes · Easily Verified<br/>(Inside Frontier)"| LEVERAGE["<b>TRUST &amp; ACCELERATE</b><br/>Use AI for rapid options,<br/>formatting &amp; first drafts"]
    CHECK -->|"High Stakes · Conflicting Context<br/>or Causal Claim (Outside Frontier)"| CHALLENGE["<b>CHALLENGE &amp; AUDIT</b><br/>1. Check primary sources<br/>2. Run AI Red-Team prompt<br/>3. Verify missing denominators"]

    LEVERAGE --> LOG["Log Override / Trust Call<br/>in Decision Journal"]
    CHALLENGE --> HUMAN["Human Owns Payoff &amp;<br/>Accountable Final Call"]
    HUMAN --> LOG

    style AI fill:#0D9488,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style CHECK fill:#FAF8F5,stroke:#0F1E36,color:#0F1E36,stroke-width:2px
    style LEVERAGE fill:#475569,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style CHALLENGE fill:#E05A47,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style HUMAN fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style LOG fill:#0F1E36,stroke:#D97706,color:#FFFFFF,stroke-width:2px
```

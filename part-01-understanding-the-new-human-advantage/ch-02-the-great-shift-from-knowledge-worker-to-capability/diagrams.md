# Chapter 2 Visual Diagrams & Architectural Maps

**Chapter 2:** *The Great Shift: From Knowledge Worker to Capability Creator*  
**Part I:** Understanding the New Human Advantage

This companion visual guide houses the chapter's publication-grade standalone SVG illustrations and interactive Mermaid schematics. All visuals follow the book's unified brand palette: Midnight Navy (`#0F1E36`), Ocean Teal (`#0D9488`), Warm Amber Gold (`#D97706`), Muted Coral (`#E05A47`), Slate Gray (`#475569`), and Warm Cream (`#FAF8F5`).

---

## Standalone SVG Diagram 1: The Five-Dimension Shift from Knowledge Worker to Capability Creator

![From Legacy Knowledge Worker to AI-Native Capability Creator](./diagrams/ch02-knowledge-to-capability-shift.svg)

**Source File:** `./diagrams/ch02-knowledge-to-capability-shift.svg` (`1120 × 620`)  
**Editorial Purpose:** Makes the structural transformation tangible across five career-defining dimensions—Value Source, Work Unit, Credential Signal, Team Leverage, and Career Moat—so students and seasoned professionals alike can audit where their current habits still sit in the legacy task era.

---

## Standalone SVG Diagram 2: Navigating the Jagged Technological Frontier

![Navigating the Jagged Technological Frontier](./diagrams/ch02-jagged-frontier-workflow.svg)

**Source File:** `./diagrams/ch02-jagged-frontier-workflow.svg` (`1120 × 620`)  
**Editorial Purpose:** Translates the landmark Harvard Business School / BCG *Organization Science* (2026) findings into an immediate operating map—contrasting Inside-Frontier delegation gains (`+12.2%` tasks, `25.1%` faster, `+40%` quality) against Outside-Frontier over-reliance risk (`-19 percentage points` accuracy) alongside the two effective human-AI collaboration modes (**Centaur** vs. **Cyborg**).

---

## Mermaid Diagram 1: From Assigned Tasks to Outcome Architecture

```mermaid
flowchart TB
    subgraph OLD["LEGACY KNOWLEDGE WORKER MODEL (TASK EXECUTION)"]
        direction LR
        T1["Manager Assigns<br/>Narrow Spec"] --> T2["Individual Executes<br/>Manual Subtask"]
        T2 --> T3["Handoff Across<br/>Functional Silos"]
        T3 --> T4["Value Measured by<br/>Hours & Credentials"]
    end

    subgraph NEW["AI-NATIVE CAPABILITY CREATOR MODEL (OUTCOME ARCHITECTURE)"]
        direction LR
        C1["Human Identifies &<br/>Frames High-Value Problem"] --> C2["Human Maps<br/>Jagged Frontier"]
        C2 --> C3["AI Orchestration<br/>Amplifies Execution"]
        C3 --> C4["Human Judgment Audits<br/>Quality, Context & Ethics"]
        C4 --> C5["Visible Shipped Outcome<br/>& Measurable Proof"]
        C5 -.->|"Feedback Compounds Capability"| C1
    end

    OLD ==>|"The Great Shift"| NEW

    style OLD fill:#FAF8F5,stroke:#E05A47,color:#0F1E36,stroke-width:2px
    style NEW fill:#FAF8F5,stroke:#0D9488,color:#0F1E36,stroke-width:2px
    style T1 fill:#475569,stroke:#0F1E36,color:#FFFFFF
    style T2 fill:#475569,stroke:#0F1E36,color:#FFFFFF
    style T3 fill:#475569,stroke:#0F1E36,color:#FFFFFF
    style T4 fill:#E05A47,stroke:#0F1E36,color:#FFFFFF
    style C1 fill:#D97706,stroke:#0F1E36,color:#FFFFFF
    style C2 fill:#0F1E36,stroke:#D97706,color:#FFFFFF
    style C3 fill:#0D9488,stroke:#0F1E36,color:#FFFFFF
    style C4 fill:#0F1E36,stroke:#0D9488,color:#FFFFFF
    style C5 fill:#D97706,stroke:#0F1E36,color:#FFFFFF
```

---

## Mermaid Diagram 2: The Cybernetic Teammate Effect (Collapsing Functional Silos)

Based on the Harvard Business School / Procter & Gamble field experiment (*The Cybernetic Teammate*, Dell'Acqua et al., HBS 2025 / *Organization Science* June 2026):

```mermaid
flowchart LR
    subgraph LEGACY["TRADITIONAL TEAM STRUCTURE (NO AI)"]
        direction TB
        RD["R&D Specialist<br/><i>Deep Technical Focus</i>"] --> T_OUT["2-Person Cross-Functional<br/>Human Team Output"]
        COM["Commercial Specialist<br/><i>Deep Market Focus</i>"] --> T_OUT
    end

    subgraph CYBER["CYBERNETIC TEAMMATE STRUCTURE (HUMAN + AI)"]
        direction TB
        SOLO_RD["1 R&D Specialist<br/>+ AI Teammate"] --> BAL["Balanced Technical +<br/>Commercial Innovation<br/><i>(Matches 2-Person Team)</i>"]
        SOLO_COM["1 Commercial Specialist<br/>+ AI Teammate"] --> BAL
    end

    T_OUT -.->|"Performance Parity"| BAL

    style LEGACY fill:#FAF8F5,stroke:#475569,color:#0F1E36,stroke-width:2px
    style CYBER fill:#FAF8F5,stroke:#0D9488,color:#0F1E36,stroke-width:2px
    style RD fill:#475569,stroke:#0F1E36,color:#FFFFFF
    style COM fill:#475569,stroke:#0F1E36,color:#FFFFFF
    style T_OUT fill:#0F1E36,stroke:#475569,color:#FFFFFF
    style SOLO_RD fill:#0D9488,stroke:#0F1E36,color:#FFFFFF
    style SOLO_COM fill:#0D9488,stroke:#0F1E36,color:#FFFFFF
    style BAL fill:#D97706,stroke:#0F1E36,color:#FFFFFF
```

---

## Mermaid Diagram 3: The Consumer-to-Creator Progression Ladder

```mermaid
flowchart LR
    S1["<b>STAGE 1: PASSIVE CONSUMER</b><br/>Uses AI as a faster search box<br/>Copies first draft uncritically<br/><i>High risk of commodity output</i>"]
    S2["<b>STAGE 2: TACTICAL PROMPTER</b><br/>Uses templates for emails, notes<br/>Saves time on isolated tasks<br/><i>Faster execution, same ceiling</i>"]
    S3["<b>STAGE 3: WORKFLOW ORCHESTRATOR</b><br/>Applies Centaur &amp; Cyborg modes<br/>Verifies outside-frontier judgment<br/><i>Cross-functional solo leverage</i>"]
    S4["<b>STAGE 4: CAPABILITY CREATOR</b><br/>Frames original problems<br/>Ships live systems &amp; public proof<br/><i>Compounding career moat</i>"]

    S1 -->|"Add Critical Verification"| S2
    S2 -->|"Shift from Tasks to Systems"| S3
    S3 -->|"Ship Visible Outcomes"| S4

    style S1 fill:#E05A47,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style S2 fill:#475569,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style S3 fill:#0D9488,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style S4 fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
```

# Chapter 3 Visual Architecture & Diagrams

> **Visual System Tokens:** Midnight Navy `#0F1E36` · Ocean Teal `#0D9488` · Warm Amber Gold `#D97706` · Muted Coral `#E05A47` · Slate Gray `#475569` · Warm Cream `#FAF8F5`

---

## 1. Publication-Grade Standalone SVG Diagrams

### Diagram 1: The Roots-and-Leaves Skill Durability Model
**File:** `./diagrams/ch03-roots-and-leaves-skill-model.svg` (`1120 × 620`)  
**Teaching Purpose:** Separates high-churn perishable tools (~2.5-year half-life) from semi-durable domain craft (5–10 years) and compounding human roots (10–30+ years), removing identity fear when tools change.

![The Roots-and-Leaves Skill Durability Model](./diagrams/ch03-roots-and-leaves-skill-model.svg)

---

### Diagram 2: The Personal Learning & Experimentation Loop
**File:** `./diagrams/ch03-personal-learning-system.svg` (`1120 × 620`)  
**Teaching Purpose:** Translates "lifelong learning" from an abstract slogan into a concrete 5-stage operating loop with an explicit daily, weekly, biweekly, and quarterly cadence.

![The Personal Learning & Experimentation Loop](./diagrams/ch03-personal-learning-system.svg)

---

## 2. Mermaid Conceptual Diagrams (Interactive Web & Print Reference)

### Mermaid Diagram A: Ego-Defense Traps vs. Scientist Mode (Adam Grant Rethinking Cycle)

```mermaid
flowchart TB
    TRIG["<b>DISRUPTION TRIGGER</b><br/>New AI tool, role shift, or contradicting evidence"] --> CHOICE{"How do you frame<br/>your identity?"}

    CHOICE -->|"Tied to what I<br/>already know"| EGO["<b>EGO-DEFENSE TRAPS (Fixed Mindset)</b>"]
    CHOICE -->|"Tied to how fast<br/>I learn & adapt"| SCI["<b>SCIENTIST MODE (Confident Humility)</b>"]

    subgraph TRAPS["Rigid Response Loops"]
        direction LR
        P1["<b>Preacher Mode</b><br/>Defend sacred<br/>legacy playbook"]
        P2["<b>Prosecutor Mode</b><br/>Hunt flaws to prove<br/>new tech is hype"]
        P3["<b>Politician Mode</b><br/>Seek peer validation<br/>over truth"]
    end

    EGO --> TRAPS --> FRAG["<b>Outcome:</b> Fragility, blind spots,<br/>and sudden career obsolescence"]

    subgraph LOOP["Rethinking & Unlearning Loop"]
        direction LR
        S1["<b>1. Hypothesize</b><br/>'What might I be<br/>wrong about?'"] --> S2["<b>2. Micro-Test</b><br/>Run bounded 2-week<br/>experiment"]
        S2 --> S3["<b>3. Unlearn & Update</b><br/>Retire weak tactics,<br/>keep deep roots"]
    end

    SCI --> LOOP --> VEL["<b>Outcome:</b> Compounding learning velocity<br/>& calm navigation of uncertainty"]

    style TRIG fill:#0F1E36,stroke:#D97706,color:#FFFFFF,stroke-width:2px
    style EGO fill:#E05A47,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style P1 fill:#FFF1F2,stroke:#E05A47,color:#0F1E36
    style P2 fill:#FFF1F2,stroke:#E05A47,color:#0F1E36
    style P3 fill:#FFF1F2,stroke:#E05A47,color:#0F1E36
    style FRAG fill:#334155,stroke:#E05A47,color:#FFFFFF
    style SCI fill:#0D9488,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style S1 fill:#F0FDFA,stroke:#0D9488,color:#0F1E36
    style S2 fill:#F0FDFA,stroke:#0D9488,color:#0F1E36
    style S3 fill:#F0FDFA,stroke:#0D9488,color:#0F1E36
    style VEL fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
```

---

### Mermaid Diagram B: The Obsolete 3-Stage Career vs. The Multi-Stage Reinvention Portfolio (Gratton & Scott)

```mermaid
flowchart LR
    subgraph OLD["OBSOLETE 20TH-CENTURY 3-STAGE SCRIPT"]
        direction LR
        O1["<b>Stage 1: Education</b><br/>Ages 18–22<br/>Front-load one major"] --> O2["<b>Stage 2: Single Career</b><br/>Ages 22–65<br/>Defend static specialty"] --> O3["<b>Stage 3: Retirement</b><br/>Age 65+<br/>Hard stop"]
    end

    subgraph NEW["MODERN MULTI-STAGE REINVENTION PORTFOLIO"]
        direction LR
        N1["<b>Launchpad</b><br/>Foundational roots +<br/>early experiments"] --> N2["<b>Chapter 1 Craft</b><br/>Deep domain build +<br/>AI leverage"] --> N3["<b>Intentional Pivot</b><br/>Unlearn leaves,<br/>re-graft new skills"] --> N4["<b>Chapter 2 Hybrid</b><br/>Cross-domain synthesis +<br/>leadership / venture"] --> N5["<b>Continuous Renewal</b><br/>Portfolio work, mentoring<br/>& lifelong creation"]
    end

    ASSETS["<b>Powered by Transformational Assets:</b><br/>Self-Knowledge · Diverse Open Networks · Personal Learning System"]
    ASSETS -.-> N1
    ASSETS -.-> N3
    ASSETS -.-> N5

    style O1 fill:#475569,stroke:#0F1E36,color:#FFFFFF
    style O2 fill:#475569,stroke:#0F1E36,color:#FFFFFF
    style O3 fill:#475569,stroke:#0F1E36,color:#FFFFFF
    style N1 fill:#0F1E36,stroke:#D97706,color:#FFFFFF
    style N2 fill:#1E3A5F,stroke:#0D9488,color:#FFFFFF
    style N3 fill:#D97706,stroke:#0F1E36,color:#FFFFFF
    style N4 fill:#0D9488,stroke:#0F1E36,color:#FFFFFF
    style N5 fill:#0F1E36,stroke:#0D9488,color:#FFFFFF
    style ASSETS fill:#FAF8F5,stroke:#D97706,color:#0F1E36,stroke-width:2px
```

---

### Mermaid Diagram C: How Compounding Curiosity & Personal Learning Plug Into Signature Framework 2

```mermaid
flowchart LR
    C1["<b>Curiosity Node A</b><br/>Core Craft / Major"] --> SYNTH["<b>COMBINATORIAL<br/>INSIGHT</b><br/>Rare cross-domain<br/>point of view"]
    C2["<b>Curiosity Node B</b><br/>Adjacent Discipline"] --> SYNTH
    C3["<b>Curiosity Node C</b><br/>Hands-On AI<br/>Micro-Experiments"] --> SYNTH

    SYNTH --> FW2_L["<b>Flywheel Stage 1: LEARN</b><br/>Faster pattern recognition"]
    FW2_L --> FW2_B["<b>Stage 2–3: THINK & BUILD</b><br/>Original prototypes &<br/>v1 → v2 iterations"]
    FW2_B --> FW2_D["<b>Stage 4–5: DEMONSTRATE<br/>& CONNECT</b><br/>Visible learning velocity"]
    FW2_D --> FW2_O["<b>Stage 6: CREATE<br/>OPPORTUNITIES</b><br/>Custom roles & trust"]
    FW2_O --> FW2_I["<b>Stage 7: IMPROVE</b><br/>Unlearn & feed new<br/>questions back"]
    FW2_I --> C3

    style C1 fill:#0F1E36,stroke:#0D9488,color:#FFFFFF
    style C2 fill:#1E3A5F,stroke:#0D9488,color:#FFFFFF
    style C3 fill:#0D9488,stroke:#0F1E36,color:#FFFFFF
    style SYNTH fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style FW2_L fill:#FAF8F5,stroke:#0F1E36,color:#0F1E36
    style FW2_B fill:#FAF8F5,stroke:#0D9488,color:#0F1E36
    style FW2_D fill:#FAF8F5,stroke:#D97706,color:#0F1E36
    style FW2_O fill:#0F1E36,stroke:#D97706,color:#FFFFFF
    style FW2_I fill:#E05A47,stroke:#0F1E36,color:#FFFFFF
```

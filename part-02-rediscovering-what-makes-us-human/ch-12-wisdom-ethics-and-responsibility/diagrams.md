# Chapter 12 Visual Diagrams & Architectural Maps

**Chapter 12:** *Wisdom, Ethics, and Responsibility*  
**Part II:** Rediscovering What Makes Us Human

This companion visual guide houses Chapter 12's two publication-grade standalone SVG architectural diagrams and three Mermaid schematics. All visuals adhere to the book's unified palette: Midnight Navy (`#0F1E36`), Ocean Teal (`#0D9488`), Warm Amber Gold (`#D97706`), Muted Coral (`#E05A47`), Slate Gray (`#475569`), and Warm Cream (`#FAF8F5`).

---

## Standalone SVG Diagram 1: The Automation Boundary Matrix

![The Automation Boundary Matrix classifying work across Reversibility and Moral Impact into four zones from Automate Freely to Sacred Human-Only Zone](./diagrams/ch12-automation-boundary-matrix.svg)

**Source File:** `./diagrams/ch12-automation-boundary-matrix.svg` (`1120 × 620`)  
**Editorial Purpose:** Operationalizes Chapter 12's core discipline—*knowing what should not be automated*—by mapping **Reversibility & Consequence Stakes** (horizontal axis) against **Moral & Human Dignity Impact** (vertical axis). Classifies everyday academic, hiring, and engineering workflows across four clear tiers (**Zone 1: Automate Freely** → **Zone 2: Automate with Audit** → **Zone 3: Human-in-the-Loop Co-Decision** → **Zone 4: Sacred Human-Only Zone — Never Automate**), anchored in the 1979 IBM Accountability Principle, UNESCO's 194-nation standard, and the Stanford HAI 2026 Responsible AI surge (`362 incidents`, `+55% YoY`).

---

## Standalone SVG Diagram 2: The Five-Pillar Responsible AI & Personal Wisdom Compass

![The Five-Pillar Responsible AI and Personal Wisdom Compass anchored around Aristotle's Phronesis and UNESCO Human Oversight](./diagrams/ch12-five-pillar-ethics-compass.svg)

**Source File:** `./diagrams/ch12-five-pillar-ethics-compass.svg` (`1120 × 620`)  
**Editorial Purpose:** Anchors **Capability Stack Levels 4–5 (Human Judgment & Vision/Purpose)** around a central golden-navy core of **Aristotle's *Phronesis* (Practical Wisdom)** and **UNESCO Human Oversight**, radiating outward to five daily commitments: **Human Dignity First** (Bob Chapman), **Fairness & Non-Bias** (Shannon Vallor's Mirror), **Privacy & Consent** (OECD/NIST), **Transparency & Trust** (UNESCO), and **Human Accountability** (IBM 1979).

---

## Mermaid Diagram 1: Intelligence (*Techne*) vs. Practical Wisdom (*Phronesis*) Flow

Illustrates why raw computational optimization must pass through human ethical deliberation before touching human lives:

```mermaid
flowchart LR
    AI["AI Engine (Techne)<br/><i>Speed · Pattern Matching ·<br/>Objective Optimization</i>"] --> MIRROR{"Shannon Vallor's<br/>Wisdom Mirror<br/><i>What blind spots or harms<br/>are reflected here?</i>"}

    MIRROR -->|"Unchecked Shortcut<br/>(Efficiency Alone)"| TRAP["Diffused Accountability<br/><i>Bias · Privacy Erosion ·<br/>Human Dignity Lost</i>"]
    TRAP --> INCIDENT["Rising Harm<br/><i>Stanford HAI 2026:<br/>362 Incidents (+55% YoY)</i>"]

    MIRROR -->|"Human Phronesis<br/>(Aristotle + UNESCO)"| CHECK["5-Pillar Wisdom Gate<br/><i>Dignity · Fairness · Privacy ·<br/>Transparency · Accountability</i>"]
    CHECK --> STEWARD["Responsible Human Action<br/><i>Named Owner · Explainable Call ·<br/>Enduring Trust</i>"]

    style AI fill:#0D9488,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style MIRROR fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style TRAP fill:#E05A47,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style INCIDENT fill:#0F1E36,stroke:#E05A47,color:#FFFFFF,stroke-width:2px
    style CHECK fill:#FAF8F5,stroke:#0F1E36,color:#0F1E36,stroke-width:2px
    style STEWARD fill:#0F1E36,stroke:#0D9488,color:#FFFFFF,stroke-width:2px
```

---

## Mermaid Diagram 2: The 5-Minute Consequence & Dignity Audit Pipeline

A repeatable pre-flight ethical gate before submitting academic work, adopting automated screening, or shipping a product feature:

```mermaid
flowchart TB
    START["Proposed Task, Feature, or AI Delegation"] --> Q1{"1. Sunlight Test<br/><i>Would affected people trust<br/>how AI was used here?</i>"}
    Q1 -->|"NO"| FIX1["Redesign Transparently<br/><i>Add disclosure, consent, or<br/>switch to human authorship</i>"]
    Q1 -->|"YES"| Q2{"2. Vulnerable-Stakeholder<br/>&amp; Bias Audit<br/><i>Are non-traditional groups<br/>silently penalized?</i>"}

    Q2 -->|"RISK FOUND"| FIX2["Audit Rejected Pool &amp; Proxies<br/><i>Remove biased weights;<br/>insert human review</i>"]
    Q2 -->|"FAIR"| Q3{"3. Reversibility &amp; Dignity Check<br/><i>Are stakes life-altering or<br/>morally irreversible?</i>"}

    Q3 -->|"YES (Zone 4)"| SACRED["Keep in Sacred Human-Only Zone<br/><i>Named human decides, explains,<br/>and owns accountability (IBM 1979)</i>"]
    Q3 -->|"NO (Zones 1–3)"| OWNER{"4. Ownership Test<br/><i>Will a named human sign off<br/>with a live appeal path?</i>"}

    OWNER -->|"YES"| SHIP["Proceed Responsibly + Monitor Drift"]
    OWNER -->|"NO"| FIX1

    style START fill:#0F1E36,stroke:#D97706,color:#FFFFFF,stroke-width:2px
    style Q1 fill:#FAF8F5,stroke:#0F1E36,color:#0F1E36,stroke-width:2px
    style Q2 fill:#FAF8F5,stroke:#0F1E36,color:#0F1E36,stroke-width:2px
    style Q3 fill:#FAF8F5,stroke:#0F1E36,color:#0F1E36,stroke-width:2px
    style OWNER fill:#FAF8F5,stroke:#0F1E36,color:#0F1E36,stroke-width:2px
    style FIX1 fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style FIX2 fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style SACRED fill:#E05A47,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style SHIP fill:#0D9488,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
```

---

## Mermaid Diagram 3: Personal AI Ethics Charter & Responsible Relationship Loop

Shows how written personal principles prevent deadline drift and compound principled character across university, job search, and leadership:

```mermaid
flowchart LR
    C1["1. Write Personal<br/>AI Ethics Charter<br/><i>Authorship · Privacy ·<br/>Zone 4 Red Lines · Courage</i>"] --> C2["2. Use AI as<br/>Ethical Red-Teamer<br/><i>Surface blind spots &amp;<br/>unseen stakeholders</i>"]
    C2 --> C3["3. Enforce Boundary<br/>Under Pressure<br/><i>Protect human dignity<br/>over shallow speed</i>"]
    C3 --> C4["4. Demonstrate<br/>Visible Integrity<br/><i>AI Disclosure Notes &amp;<br/>Consequence Memos</i>"]
    C4 --> C5["5. Semi-Annual<br/>Mirror Reflection<br/><i>Update charter as AI<br/>capabilities evolve</i>"]
    C5 --> C1

    style C1 fill:#0F1E36,stroke:#D97706,color:#FFFFFF,stroke-width:2px
    style C2 fill:#0D9488,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style C3 fill:#E05A47,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style C4 fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style C5 fill:#475569,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
```

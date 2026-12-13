# Chapter 37 — Diagrams & Visual Architecture

**Chapter:** Chapter 37: The 90-Day Human + AI Transformation Challenge  
**Part VIII:** Your Personal Human + AI Development Roadmap  
**Palette:** Midnight Navy (`#0F1E36`), Ocean Teal (`#0D9488`), Warm Amber (`#D97706`), Muted Coral (`#E05A47`), Slate (`#475569`), Warm Cream (`#FAF8F5`).

---

## Standalone Architectural SVG Diagrams

### 1. The 90-Day Three-Phase Transformation Architecture
- **File:** [`diagrams/ch37-90-day-three-phase-roadmap.svg`](./diagrams/ch37-90-day-three-phase-roadmap.svg)
- **Dimensions:** `1120 × 620`
- **Purpose:** Maps the complete 90-day sprint directly onto **The Opportunity Flywheel** and **The Human-AI Capability Stack (L1–L5)**: **Phase 1 (Days 1–30: Learn & Develop → Flywheel Stages 1–2)**, **Phase 2 (Days 31–60: Build & Experiment → Flywheel Stage 3)**, and **Phase 3 (Days 61–90: Publish & Demonstrate → Flywheel Stages 4–6)**, anchored along a bottom timeline runway highlighting **Lally et al.'s (2009) Day-66 median habit automaticity threshold** (range 18–254 days) and the bridge from Chapter 36 (*Capability Map*) into Chapter 38 (*Personal Operating System*).

### 2. The Zero-Burnout Sprint Engine: Daily Cadence, If–Then Triggers & Small Wins
- **File:** [`diagrams/ch37-weekly-sprint-cadence-if-then.svg`](./diagrams/ch37-weekly-sprint-cadence-if-then.svg)
- **Dimensions:** `1120 × 620`
- **Purpose:** Visualizes the realistic **45-minute daily sprint cadence** (`0–10 min Human-First Framing → 10–35 min Deep AI-Amplified Practice/Build → 35–45 min Reflect & Queue`) supported by three evidence-backed execution engines: **Gollwitzer & Sheeran's (2006) If–Then implementation triggers** (`94 studies, 8,000+ participants, d = 0.65`), **Amabile & Kramer's (2011) Friday Small-Win Checkpoint** (countering setbacks that hit **2–3× harder**), and **Lally et al.'s (2009) "Never Miss Twice" + 10-Minute Minimum Viable Day recovery protocol**.

---

## Mermaid Diagrams (Web-Ready)

### Diagram 1: 1-to-1 Choreography of the 90-Day Sprint With The Opportunity Flywheel (`flowchart LR`)

```mermaid
flowchart LR
    C36["Ch. 36 Baseline<br/>(Personal Capability Map)"]
    P1["Phase 1: Days 1-30<br/>(Learn & Develop)<br/>Flywheel 1-2 · Stack L1 & L3"]
    P2["Phase 2: Days 31-60<br/>(Build & Experiment)<br/>Flywheel 3 · Stack L2 & L4"]
    P3["Phase 3: Days 61-90<br/>(Publish & Demonstrate)<br/>Flywheel 4-6 · Stack L4 & L5"]
    C38["Ch. 38 Continuity<br/>(Lifelong Personal OS)"]

    C36 --> P1
    P1 -- "4 Critiques + 1 Problem Brief" --> P2
    P2 -- "Working Prototype + Decision Log" --> P3
    P3 -- "Portfolio + 3-Min Demo + Article" --> C38
    P3 -. "New community feedback fuels next 90-day cycle" .-> P1
```

### Diagram 2: Weekly Human + AI Sprint Execution & Accountability Loop (`sequenceDiagram`)

```mermaid
sequenceDiagram
    participant Human as "Human Builder (45 Min/Day)"
    participant Trigger as "If-Then Anchor Cue"
    participant AI as "AI Co-Intelligence Partner"
    participant Peer as "Peer / Community Circle"

    Trigger->>Human: Anchor cue fires (coffee, library, commute end)
    Human->>Human: Min 0-10: Form question or hypothesis before AI
    Human->>AI: Min 10-35: Stress-test thinking, build workflow, or draft
    AI-->>Human: Rapid options, critiques & code/prototype drafts
    Human->>Human: Min 35-45: Apply L4 judgment, log 3-line win & queue next step
    Human->>Peer: Friday Small-Win Check-in: share 1 shipped artifact
    Peer-->>Human: Encouragement, grounded critique & next-week energy
```

### Diagram 3: Habit Automaticity Runway — Why 90 Days Outperforms 21-Day Myths (`xychart-beta`)

```mermaid
xychart-beta
    title "Habit Formation Science vs. Sprint Design (Lally et al. 2009, UCL)"
    x-axis ["Popular 21-Day Myth", "Fastest Observed (Lally 2009)", "Phase 1 End (Day 30)", "Phase 2 End (Day 60)", "Median Automaticity (Lally 2009)", "Full Transformation Sprint (Day 90)"]
    y-axis "Days" 0 --> 100
    bar [21, 18, 30, 60, 66, 90]
```

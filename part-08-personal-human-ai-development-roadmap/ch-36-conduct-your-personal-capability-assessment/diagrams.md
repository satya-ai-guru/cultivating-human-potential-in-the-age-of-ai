# Chapter 36 — Diagrams & Visual Architecture

**Chapter:** Chapter 36: Conduct Your Personal Capability Assessment  
**Part VIII:** Your Personal Human + AI Development Roadmap  
**Palette:** Midnight Navy (`#0F1E36`), Ocean Teal (`#0D9488`), Warm Amber (`#D97706`), Muted Coral (`#E05A47`), Slate (`#475569`), Warm Cream (`#FAF8F5`).

---

## Standalone Architectural SVG Diagrams

### 1. The 6-Dimension Personal Capability Map Radar
- **File:** [`diagrams/ch36-six-dimension-capability-radar.svg`](./diagrams/ch36-six-dimension-capability-radar.svg)
- **Dimensions:** `1120 × 620`
- **Purpose:** Visualizes the hexagonal **6-Axis Personal Capability Map** covering Knowledge & Skills, Critical Thinking & Judgment, Creativity & Curiosity, AI Proficiency, Communication & Relationships, and Professional Visibility. Plots an illustrative evidence-anchored baseline (`18.0 / 30`) against a realistic 90-Day Target (`24.4 / 30`), highlights the top 2 highest-leverage growth vectors in muted coral, defines the **Evidence-Anchored 1–5 Scale** (no gut vibes), and anchors the **SRE Baseline Telemetry Principle**.

### 2. The 4-Step Anti-Bias Self-Assessment Pipeline
- **File:** [`diagrams/ch36-evidence-calibrated-assessment-workflow.svg`](./diagrams/ch36-evidence-calibrated-assessment-workflow.svg)
- **Dimensions:** `1120 × 620`
- **Purpose:** Maps the four operational steps that eliminate both overconfidence and imposter syndrome: **Step 01 Gather Artifact Evidence** → **Step 02 Score 6 Domains on 1–5 Scale** → **Step 03 2-Peer & AI Blind-Spot Check** → **Step 04 Select Top 2 Gaps for 90-Day Plan**. Contrasts why gut-feeling self-ratings fail (Kruger & Dunning 1999 Study 4; LinkedIn 2026 **81%** AI adoption vs. **~80%** feeling unprepared and **15.9×** skill-verified pool expansion) against why calibrated telemetry unlocks upside (WEF 2025 **39%–40%** skill shift & **59%** upskilling; Microsoft 2026 **19%** Frontier sweet spot).

---

## Mermaid Diagrams (Web-Ready)

### Diagram 1: From Purpose Compass (Ch. 35) to Personal Baseline & 90-Day Plan (Ch. 37) (`flowchart LR`)

```mermaid
flowchart LR
    C35["Ch. 35: Level 5 Vision & Purpose<br/>(Direction & Values Charter)"]
    EVID["Step 1: Artifact Evidence Audit<br/>(Last 90 Days of Real Outputs)"]
    MAP["Step 2: 6-Domain Capability Map<br/>(30-Point Baseline Radar)"]
    CAL["Step 3: 2-Peer & AI Calibration<br/>(Counter Overconfidence & Imposter Doubt)"]
    SWOT["Step 4: SWOT & Top 2 Leverage Gaps<br/>(Focus Over Overwhelm)"]
    C37["Ch. 37: 90-Day Transformation Challenge<br/>(Days 1-30 / 31-60 / 61-90)"]

    C35 --> EVID
    EVID --> MAP
    MAP --> CAL
    CAL --> SWOT
    SWOT --> C37
    C37 -. "Quarterly Re-Audit & Recalibration" .-> EVID
```

### Diagram 2: Triangulated Anti-Bias Calibration Loop (`sequenceDiagram`)

```mermaid
sequenceDiagram
    participant You as "Builder / Learner"
    participant Artifacts as "90-Day Artifact Folder"
    participant AI as "AI Calibration Auditor"
    participant Peers as "2 Trusted Peers (Mentor + Colleague)"
    participant Map as "Personal Capability Map"

    You->>Artifacts: Gather 3-5 concrete outputs (memos, code, projects, links)
    Artifacts-->>You: Enforce rule (No tangible artifact = cap domain score at 2)
    You->>AI: Submit draft 6-domain scores + artifact evidence for stress-test
    AI-->>You: Flag unsupported claims & hidden strengths you under-scored
    You->>Peers: Request 2-minute check (1 unseen strength + 1 highest-leverage gap)
    Peers-->>You: Provide honest external signal (breaks Dunning-Kruger & imposter fog)
    You->>Map: Lock calibrated baseline & select Top 2 gaps for Ch. 37
```

### Diagram 3: Global Capability & Readiness Benchmarks Driving Personal Audits (`xychart-beta`)

```mermaid
xychart-beta
    title "Why Evidence-Anchored Capability Audits Matter Now (2025-2026 Benchmarks)"
    x-axis ["Frontier AI Sweet Spot (Microsoft 2026)", "Core Skills Shifting by 2030 (WEF 2025)", "Workforce Upskilling by 2030 (WEF 2025)", "Job Seekers Feeling Unprepared (LinkedIn 2026)", "Job Seekers Using/Planning AI (LinkedIn 2026)"]
    y-axis "Percentage (%)" 0 --> 100
    bar [19, 40, 59, 80, 81]
```

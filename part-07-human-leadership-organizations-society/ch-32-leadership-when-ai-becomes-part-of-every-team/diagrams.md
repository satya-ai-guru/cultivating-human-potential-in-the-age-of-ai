# Chapter 32 — Visual Diagrams & Architecture Guide

**Chapter:** Chapter 32: Leadership When AI Becomes Part of Every Team  
**Part VII:** Human Leadership, Organizations, and Society  
**Unified Palette:** Midnight Navy (`#0F1E36`), Ocean Teal (`#0D9488`), Warm Amber (`#D97706`), Muted Coral (`#E05A47`), Slate (`#475569`), Warm Cream (`#FAF8F5`).

---

## Standalone Architectural SVG Diagrams

1. **`diagrams/ch32-task-management-vs-outcome-stewardship.svg`** (`1120×620`)  
   Side-by-side leadership transformation contrasting the Industrial *"Span of Control"* Task Manager with the AI-Native *"Span of Care"* Outcome Steward across five operational dimensions, anchored by verified 2026 empirical benchmarks (70%+ manager engagement variance, 8.7× AI transformation multiplier, 19% Frontier sweet spot).
2. **`diagrams/ch32-human-vs-agent-delegation-matrix.svg`** (`1120×620`)  
   Four-zone Decision & Delegation Matrix mapping *Relational Depth & Contextual Judgment* against *Ambiguity, Ethical Stakes & Human Consequence* (Automate to AI Agent, Co-Pilot Human+Agent, Human-Led with AI Support, Strictly Human Stewardship), anchored by Non-Delegable Human Accountability and Psychological Safety.

---

## Mermaid Diagrams for Web & Interactive Publishing

### Diagram 1 — The Span-of-Care Hybrid Team Operating Loop (`flowchart TD`)

Shows how an AI-native leader defines clear outcomes, routes work cleanly across the four delegation zones, applies calibrated verification, and reinforces psychological safety through blameless learning.

```mermaid
flowchart TD
    A["1. Define Human Outcome & Ethical Guardrails (L5 Vision & Purpose)"] --> B["2. Triage Work by Consequence & Relational Depth (L4 Judgment)"]
    B --> C1["Zone 1: Automate to AI Agent (Routine & Auditable)"]
    B --> C2["Zone 2: Co-Pilot Human + Agent (Synthesis & Modeling)"]
    B --> C3["Zone 3: Human-Led with AI Support (High-Stakes Sign-Off)"]
    B --> C4["Zone 4: Strictly Human Stewardship (Care, Coaching & Crisis)"]

    C1 --> D["3. Telemetry Audit & Drift Check"]
    C2 --> E["3. Critical Challenge & Source Verification (L3 Depth)"]
    C3 --> F["3. Named Human Approval & Audit Trail"]
    C4 --> G["3. Direct Human Presence & Empathy"]

    D --> H["4. Blameless AI Review & Safe Experimentation (Edmondson)"]
    E --> H
    F --> H
    G --> H

    H --> I["5. Named Human Accountability & Care Check-In (Span of Care)"]
    I --> A
```

---

### Diagram 2 — Psychological Safety & Calibrated Trust Workflow During an AI Failure (`sequenceDiagram`)

Illustrates the difference between hiding an agent hallucination under fear versus surfacing it safely inside a psychologically safe, blameless hybrid team.

```mermaid
sequenceDiagram
    participant Agent as AI Research / Ops Agent
    participant Member as Team Member (Human Owner)
    participant Leader as Span-of-Care Leader
    participant Team as Hybrid Team Ritual

    Leader->>Member: Set the stage ("AI agents drift; flag surprises early without blame")
    Member->>Agent: Delegate bounded Zone 2 draft + request source citations
    Agent-->>Member: Returns fluent analysis with subtle fabricated edge case
    Member->>Member: Applies L3 Critical Verification & catches discrepancy
    Member->>Leader: Invites check ("Agent missed regulatory constraint X; pausing release")
    Leader->>Member: Responds productively ("Thank you for catching this before customers felt it")
    Leader->>Team: Hosts 15-minute Blameless AI Post-Mortem
    Team->>Agent: Tightens prompt guardrails & verification checklist
    Team-->>Leader: Shared trust grows; team alignment moves toward Frontier sweet spot
```

---

### Diagram 3 — The 2022–2025 Engagement Decline vs. Manager Stewardship Impact (`xychart-beta`)

Visualizes verified Gallup State of the Global Workplace 2026 trends showing both overall global employee engagement and manager engagement falling steadily from 2022 to 2025—highlighting why supporting managers as human stewards is the decisive bottleneck in AI-era organizations.

```mermaid
xychart-beta
    title "Global Employee vs. Manager Engagement Decline (Gallup 2026 Report, %)"
    x-axis ["2022", "2024", "2025"]
    y-axis "Engaged (%)" 0 --> 35
    bar [23, 21, 20]
    line [31, 27, 22]
```

*Chart Key (Gallup State of the Global Workplace 2026): Bars represent Global Employee Engagement (`23%` in 2022 → `21%` in 2024 → `20%` in 2025, costing `$10T` in lost productivity). Line represents Global Manager Engagement (`31%` in 2022 → `27%` in 2024 → `22%` in 2025), even though managers account for at least `70%` of team engagement variance and drive an `8.7×` AI transformation multiplier when actively supporting AI adoption.*

# Chapter 20 Visual Diagrams & Architectural Maps

**Chapter 20:** *From AI User to AI Orchestrator*  
**Part IV:** Becoming an AI-Amplified Individual

This companion visual guide houses Chapter 20's two publication-grade standalone SVG architectural diagrams and three Mermaid schematics. All visuals follow the book's unified palette: Midnight Navy (`#0F1E36`), Ocean Teal (`#0D9488`), Warm Amber Gold (`#D97706`), Muted Coral (`#E05A47`), Slate Gray (`#475569`), and Warm Cream (`#FAF8F5`).

---

## Standalone SVG Diagram 1: The Orchestrator–Worker–Verifier Graph

![Complete Multi-Agent Orchestration Architecture showing Human Director Vision and Spec flowing through Task Decomposition, Isolated Parallel Specialist Agents with Tools and Scoped Memory, an Independent Adversarial Verifier Agent, a Human Approval and Escalation Gate, and Repeatable Logged Outcomes](./diagrams/ch20-multi-agent-orchestration-architecture.svg)

**Source File:** `./diagrams/ch20-multi-agent-orchestration-architecture.svg` (`1120 × 620`)  
**Editorial Purpose:** Operationalizes **Capability Stack Level 2 (*AI Orchestration*)**, **Level 3 (*Systems & Problem Thinking*)**, and **Level 4 (*Human Judgment*)** alongside **Anthropic's composable multi-agent architecture (2024–2026)** and **Satya Gunampalli's enterprise SRE mindset**. Demonstrates how a Human Director converts vision into explicit specs, decomposes complex work across isolated parallel specialist agents (Researcher, Builder, Analyst) equipped with least-privilege tools and clean external memory, routes every artifact through an **Independent Adversarial Verifier** (eliminating self-preferential bias), pauses at a **Human Approval & Escalation Gate** (enforcing the **IBM 1979 accountability rule**), and logs telemetry into **Flywheel Stage 7 (*Improve*)**.

---

## Standalone SVG Diagram 2: The Autonomy Slider & Agent Failure Modes

![Dual-panel diagram showing on the left Andrej Karpathy's Autonomy Slider from Manual Execution to Multi-Agent Team with Human Escalation Boundaries, and on the right Three Agent Failure Modes (Agentic Laziness, Self-Preferential Bias, and Goal Drift) with SRE-Grade Mitigations](./diagrams/ch20-autonomy-slider-and-failure-modes.svg)

**Source File:** `./diagrams/ch20-autonomy-slider-and-failure-modes.svg` (`1120 × 620`)  
**Editorial Purpose:** Pairs **Andrej Karpathy's Autonomy Slider** (YC AI Startup School, June 2025)—progressing deliberately from *Manual Execution* and *Prompted Assistant* through *Deterministic Workflow* and *Supervised Agent* up to *Multi-Agent Team*, separated by an explicit **Human Escalation & Approval Boundary**—with **Anthropic's three documented agent failure modes** (*Agentic Laziness*, *Self-Preferential Bias*, and *Goal Drift*) and their concrete **SRE-grade mitigations** (sprint contracts, clean-context adversarial verifiers, external state files, step caps, and circuit breakers). Anchored in the **McKinsey State of AI 2026** gap (`89%` organizational AI usage vs. `37%` EBIT impact).

---

## Mermaid Diagram 1: Choosing the Right Level — Prompt vs. Workflow vs. Multi-Agent Team

Applies **Anthropic's (*Building Effective Agents*, Dec 2024)** cardinal rule—*start with the simplest composable pattern and dial autonomy upward only when deterministic paths fall short*:

```mermaid
flowchart TD
    Q1{"Can deterministic code<br/>or a single clean prompt<br/>solve this reliably?"}
    Q1 -->|"Yes"| A1["<b>L1–L2: Code or Prompted Assistant</b><br/>Lowest latency, lowest cost,<br/>100% predictable"]
    Q1 -->|"No"| Q2{"Are the steps known<br/>in advance (fixed sequence,<br/>routing, or parallel split)?"}
    Q2 -->|"Yes"| A2["<b>L3: Deterministic Workflow</b><br/>Predefined code paths:<br/>Chaining · Routing · Parallelization"]
    Q2 -->|"No"| Q3{"Does the task require<br/>dynamic tool exploration<br/>across unpredictable steps?"}
    Q3 -->|"Yes — Single Domain"| A3["<b>L4: Supervised Agent</b><br/>Bounded tool loop + step cap +<br/>Human Approval Gate on writes"]
    Q3 -->|"Yes — Parallel Subtasks<br/>&amp; High Verification Stakes"| A4["<b>L5: Multi-Agent Team</b><br/>Orchestrator + Isolated Specialists +<br/>Adversarial Verifier + SRE Telemetry"]

    style A1 fill:#475569,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style A2 fill:#0D9488,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style A3 fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style A4 fill:#0F1E36,stroke:#D97706,color:#FFFFFF,stroke-width:2px
    style Q1 fill:#FAF8F5,stroke:#0F1E36,color:#0F1E36,stroke-width:1.5px
    style Q2 fill:#FAF8F5,stroke:#0F1E36,color:#0F1E36,stroke-width:1.5px
    style Q3 fill:#FAF8F5,stroke:#0F1E36,color:#0F1E36,stroke-width:1.5px
```

---

## Mermaid Diagram 2: The Adversarial Generator–Verifier Harness (Stopping Self-Preferential Bias)

Models **Anthropic's 2025–2026 long-running harness architecture**: separating generation from skeptical evaluation with a pre-agreed contract, clean verifier context, and a hard retry circuit breaker:

```mermaid
flowchart LR
    H["<b>Human Director</b><br/>Objective + Constraints +<br/>Acceptance Contract"] --> G["<b>Generator Agent</b><br/>Executes subtask in sandbox;<br/>writes artifacts to external state"]
    G --> V["<b>Independent Verifier Agent</b><br/>Fresh clean context · Skeptical rubric<br/>Runs tests, checks sources &amp; edge cases"]
    V --> D{"Passes ALL<br/>Objective Criteria?"}
    D -->|"No (Retries &lt; 3)"| F["<b>Structured Defect Report</b><br/>Exact failing checks &amp; evidence"]
    F --> G
    D -->|"No (Retry Cap Hit)"| E["<b>Circuit Breaker Escalation</b><br/>Pause run &amp; alert Human Director"]
    D -->|"Yes"| A["<b>Human Approval Gate</b><br/>Concise diff + eval scorecard<br/>for accountable sign-off"]

    style H fill:#0F1E36,stroke:#D97706,color:#FFFFFF,stroke-width:2px
    style G fill:#0D9488,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style V fill:#E05A47,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style F fill:#FFF5F3,stroke:#E05A47,color:#0F1E36,stroke-width:1.5px
    style E fill:#991B1B,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style A fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style D fill:#FAF8F5,stroke:#0F1E36,color:#0F1E36,stroke-width:1.5px
```

---

## Mermaid Diagram 3: The Human Escalation & Decision Ownership Protocol (IBM 1979 Rule)

Operationalizes **IBM's 1979 accountability principle** (*"A computer can never be held accountable, therefore a computer must never make a management decision"*) inside everyday agent pipelines:

```mermaid
flowchart TB
    ACT["<b>Agent Proposes Action</b><br/>Tool Call · Message · Edit · Deployment"] --> REV{"Is the action<br/>REVERSIBLE &amp; LOW-RISK?<br/><i>(e.g., draft, read query, local test)</i>"}
    REV -->|"Yes"| AUTO["<b>Autonomous Execution</b><br/>Run within sandbox &amp; budget cap;<br/>record full trace log"]
    REV -->|"No — Irreversible or<br/>High-Stakes Impact"| GATE["<b>MANDATORY HUMAN GATE</b><br/><i>External send · Spend · Hiring · Policy · Prod Write</i>"]
    GATE --> DEC{"Human Director<br/>Decision"}
    DEC -->|"Approve"| EXEC["<b>Authorized Execution</b><br/>Named human owner logged in audit trail"]
    DEC -->|"Edit / Reject"| FB["<b>Flywheel Stage 7 Feedback</b><br/>Update spec, prompt, tool scope,<br/>or eval rubric permanently"]
    AUTO --> FB
    EXEC --> FB

    style ACT fill:#1E3A5F,stroke:#0D9488,color:#FFFFFF,stroke-width:2px
    style AUTO fill:#0D9488,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style GATE fill:#E05A47,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style EXEC fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style FB fill:#0F1E36,stroke:#D97706,color:#FFFFFF,stroke-width:2px
    style REV fill:#FAF8F5,stroke:#0F1E36,color:#0F1E36,stroke-width:1.5px
    style DEC fill:#FAF8F5,stroke:#0F1E36,color:#0F1E36,stroke-width:1.5px
```

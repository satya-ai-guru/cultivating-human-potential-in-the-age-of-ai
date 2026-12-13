# Chapter 18 Visual Diagrams & Architectural Maps

**Chapter 18:** *AI Literacy: Understanding the Technology That Is Changing Everything*  
**Part IV:** Becoming an AI-Amplified Individual

This companion visual guide houses Chapter 18's two publication-grade standalone SVG architectural diagrams and three Mermaid schematics. All visuals follow the book's unified palette: Midnight Navy (`#0F1E36`), Ocean Teal (`#0D9488`), Warm Amber Gold (`#D97706`), Muted Coral (`#E05A47`), Slate Gray (`#475569`), and Warm Cream (`#FAF8F5`).

---

## Standalone SVG Diagram 1: From Deterministic Code to Agentic AI (4-Tier Architecture Evolution)

![Four-Tier Technical Architecture Evolution from Deterministic Automation to Core LLM Probabilistic Prediction to RAG Grounded Knowledge to Multimodal and Agentic Tool-Using Systems, showing strengths and failure modes at each tier](./diagrams/ch18-traditional-vs-genai-rag-agents.svg)

**Source File:** `./diagrams/ch18-traditional-vs-genai-rag-agents.svg` (`1120 × 620`)  
**Editorial Purpose:** Demystifies the modern AI stack into four crisp conceptual tiers—**Tier 1: Deterministic Automation** (fixed `IF/ELSE` code), **Tier 2: Core LLM Prediction** (Karpathy's CPU + Context RAM probabilistic token prediction), **Tier 3: RAG Grounded Knowledge** (retrieving live governed documents into context), and **Tier 4: Multimodal & Agentic AI** (vision/audio perception plus Anthropic's distinction between predefined **Workflows** and dynamic **Agents**). Grounds each tier with verified empirical failure modes, including **Stanford RegLab & HAI's (*Journal of Empirical Legal Studies*, 2025)** finding that specialized RAG still hallucinates `17%–34%` of the time (vs. `69%–88%` for ungrounded LLMs).

---

## Standalone SVG Diagram 2: Model Selection Trade-Off Triangle & 4-Tier Data Privacy Red-Line Matrix

![Dual-Panel Decision Guide showing the Model Selection Trade-Off Triangle balancing Speed and Cost against Reasoning Depth and Context and Privacy on the left, and the 4-Tier Data Privacy and Security Red-Line Zones from Public to Restricted PII on the right](./diagrams/ch18-model-selection-and-privacy-matrix.svg)

**Source File:** `./diagrams/ch18-model-selection-and-privacy-matrix.svg` (`1120 × 620`)  
**Editorial Purpose:** Equips students, job seekers, and enterprise teams with two immediate decision tools. The left panel maps the **Model Selection Trade-Off Triangle** (*Reasoning Depth* vs. *Speed & Low Cost* vs. *Context & Privacy*), backed by **Stanford HAI AI Index 2025–2026** economics (`280×+` inference cost compression; `9×–900×/yr` price drops; open-weight vs. closed gap narrowing `8.0% → 1.7%`). The right panel establishes the **4-Tier Data Privacy & Security Red-Line Zones** (**Public → Internal → Confidential → Restricted / PII**), grounded in Stanford HAI 2026's jump in documented AI incidents (`233 → 362`).

---

## Mermaid Diagram 1: Karpathy's LLM-as-OS Mental Model & Retrieval Precision vs. Noise

Illustrates **Andrej Karpathy's** CPU/RAM analogy alongside **ByteByteGo's 2026 Context Engineering** insight: filling finite context memory ("RAM") with clean, high-signal retrieved facts produces grounded clarity, whereas "dumb RAG" dumps distractors that degrade reasoning:

```mermaid
flowchart LR
    subgraph GOOD["PRECISION CONTEXT ENGINEERING (HIGH SIGNAL)"]
        Q1["User Task &amp; Goal"] --> R1["Curated Hybrid Retrieval<br/><i>Top-K current, verified chunks</i>"]
        R1 --> RAM1["<b>FINITE CONTEXT WINDOW (RAM)</b><br/>Clear instructions +<br/>3–5 high-signal excerpts"]
        RAM1 --> CPU1["<b>LLM KERNEL (CPU)</b><br/>Focused attention &amp;<br/>probabilistic synthesis"]
        CPU1 --> OUT1["Grounded, Cited Draft<br/><i>Ready for Human Check</i>"]
    end

    subgraph BAD["DUMB RAG / CONTEXT NOISE TRAP"]
        Q2["Same User Task"] --> R2["Unfiltered Bulk Dump<br/><i>400 stale &amp; conflicting pages</i>"]
        R2 --> RAM2["<b>POLLUTED CONTEXT (RAM)</b><br/>Key facts buried in<br/>irrelevant distractors"]
        RAM2 --> CPU2["<b>LLM KERNEL (CPU)</b><br/>Diluted attention &amp;<br/>context rot"]
        CPU2 --> OUT2["Confident Misgrounding<br/><i>Plausible but wrong output</i>"]
    end

    style Q1 fill:#0F1E36,stroke:#0D9488,color:#FFFFFF,stroke-width:2px
    style R1 fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style RAM1 fill:#0D9488,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style CPU1 fill:#0F1E36,stroke:#D97706,color:#FFFFFF,stroke-width:2px
    style OUT1 fill:#0F766E,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style Q2 fill:#475569,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style R2 fill:#64748B,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style RAM2 fill:#E05A47,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style CPU2 fill:#991B1B,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style OUT2 fill:#7F1D1D,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
```

---

## Mermaid Diagram 2: Anthropic's Architectural Simplicity Escalation Ladder

Operationalizes **Anthropic's (*Building Effective Agents*, Dec 2024)** rule—*"finding the simplest solution possible, and only increasing complexity when needed"*—helping builders choose cleanly between deterministic code, single-call RAG, structured workflows, and autonomous agents:

```mermaid
flowchart TB
    START["<b>START: DEFINE THE REAL PROBLEM &amp; DATA PRIVACY ZONE</b>"] --> D1{"Can explicit rules or<br/>SQL solve it reliably?"}
    D1 -->|"YES"| T1["<b>TIER 1: DETERMINISTIC CODE / RPA</b><br/>100% predictable · Near-zero cost"]
    D1 -->|"NO (Messy language/media)"| D2{"Does it need live, private,<br/>or cited external facts?"}
    D2 -->|"NO"| T2["<b>TIER 2: SINGLE-CALL LLM</b><br/>Prompting + clear examples"]
    D2 -->|"YES"| D3{"Are the multi-step paths<br/>predictable in advance?"}
    D3 -->|"YES (Single lookup)"| T3["<b>TIER 3: AUGMENTED LLM + PRECISION RAG</b><br/>Curated retrieval + citation check"]
    D3 -->|"YES (Multi-step fixed)"| T4A["<b>TIER 4A: AGENTIC WORKFLOW</b><br/>Predefined code paths + tool calls"]
    D3 -->|"NO (Open-ended / dynamic)"| T4B["<b>TIER 4B: AUTONOMOUS AGENT</b><br/>Dynamic planning + guardrails + human approval"]

    style START fill:#0F1E36,stroke:#D97706,color:#FFFFFF,stroke-width:2px
    style T1 fill:#475569,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style T2 fill:#1E3A5F,stroke:#0D9488,color:#FFFFFF,stroke-width:2px
    style T3 fill:#0D9488,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style T4A fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style T4B fill:#E05A47,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
```

---

## Mermaid Diagram 3: Enterprise Tiered Model-Routing & Privacy Gate Pipeline

Models the architecture used by high-performing teams (such as Vignette C's logistics engineering team) to beat the "one giant expensive model for everything" trap—combining **Zone 1–4 privacy enforcement**, **tiered routing**, and **Level 4 Human Judgment**:

```mermaid
flowchart LR
    IN["Incoming Request"] --> PRIV["<b>PRIVACY &amp; PII GATE</b><br/>Classify Zone 1–4 &amp;<br/>Redact Zone 4 PII"]
    PRIV -->|"Zone 4 Blocked"| HUMAN_ONLY["Keep Off Public AI /<br/>Human-Only Review"]
    PRIV -->|"Safe / Cleared"| ROUTER["<b>LIGHTWEIGHT INTENT ROUTER</b><br/><i>Sub-second triage</i>"]

    ROUTER -->|"35% Exact Lookup"| M1["Deterministic API / DB<br/><i>$0 LLM cost · 50ms</i>"]
    ROUTER -->|"45% Routine Summary"| M2["Fast Compact Model<br/><i>10× cheaper · 0.8s</i>"]
    ROUTER -->|"10% Policy / Docs"| M3["RAG + Balanced Model<br/><i>Grounded citations</i>"]
    ROUTER -->|"10% Complex Exception"| M4["Frontier Reasoning Model<br/><i>Deep multi-step logic</i>"]

    M1 --> VERIFY["<b>VERIFICATION &amp; HUMAN GATE</b><br/>Audit high-stakes outputs<br/>before external action"]
    M2 --> VERIFY
    M3 --> VERIFY
    M4 --> VERIFY

    style IN fill:#0F1E36,stroke:#D97706,color:#FFFFFF,stroke-width:2px
    style PRIV fill:#E05A47,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style HUMAN_ONLY fill:#7F1D1D,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style ROUTER fill:#0F1E36,stroke:#0D9488,color:#FFFFFF,stroke-width:2px
    style M1 fill:#475569,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style M2 fill:#0D9488,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style M3 fill:#1E3A5F,stroke:#0D9488,color:#FFFFFF,stroke-width:2px
    style M4 fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style VERIFY fill:#0F1E36,stroke:#2DD4BF,color:#FFFFFF,stroke-width:2px
```

# Chapter 1 Visual Architecture & Diagrams

**Chapter:** 1. The World Is Changing Faster Than Our Mental Models  
**Part I:** Understanding the New Human Advantage  
**Visual System:** Midnight Navy (`#0F1E36`), Ocean Teal (`#0D9488`), Warm Amber (`#D97706`), Muted Coral (`#E05A47`), Slate Gray (`#475569`), Warm Cream (`#FAF8F5`)

---

## Standalone Publication-Grade SVG Diagrams

### Diagram 1.1 — Four Economic Eras: How Scarcity & Career Advantage Shift

![Four Economic Eras: How Scarcity and Career Advantage Shift](./diagrams/ch01-four-economic-eras.svg)

**Editorial Role:** Traces the structural shift from the Agrarian, Industrial, and Knowledge Economies into the emerging Human + AI Capability Era. Designed to make visible why career assumptions forged in Era 03 (credentials, recall, narrow specialization) lose pricing power in Era 04 (problem framing, judgment, taste, AI orchestration, and public proof).

---

### Diagram 1.2 — The Abundance–Scarcity Shift in the Age of AI

![The Abundance-Scarcity Shift in the Age of AI](./diagrams/ch01-abundance-scarcity-matrix.svg)

**Editorial Role:** Operationalizes the chapter's central question (*"If knowledge and execution become abundant, what becomes scarce and valuable?"*) through six paired economic migrations grounded in Agrawal, Gans, and Goldfarb's economics of cheap prediction and rising human complements.

---

## Interactive Mermaid Diagrams (Website & Manuscript Ready)

### Diagram 1.3 — The Mental-Model Lag Loop (And How Unlearning Breaks It)

```mermaid
flowchart LR
    A["<b>1. Technological Shift</b><br/>280x cheaper AI inference,<br/>autonomous agents, 88% org adoption"] --> B["<b>2. Legacy Mental Model</b><br/>'Get a degree, memorize domain rules,<br/>polish resume, wait to be picked'"]
    B --> C["<b>3. Market Friction</b><br/>Commoditized output, crowded queues,<br/>quiet career stagnation"]
    C --> D{"<b>Response Choice</b>"}
    D -->|"Superficial Adaptation"| E["<b>Red Queen Trap</b><br/>Type faster inside an obsolete<br/>role using the same AI prompts<br/>as everyone else"]
    E --> C
    D -->|"Fundamental Reinvention"| F["<b>Mental-Model Upgrade</b><br/>Learn → Unlearn → Relearn<br/>Shift upward to judgment, agency,<br/>orchestration &amp; public proof"]
    F --> G["<b>Compounding Advantage</b><br/>Capability Creator identity<br/>&amp; durable career leverage"]

    style A fill:#0D9488,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style B fill:#475569,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style C fill:#E05A47,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style D fill:#FAF8F5,stroke:#0F1E36,color:#0F1E36,stroke-width:2px
    style E fill:#334155,stroke:#E05A47,color:#FFFFFF,stroke-width:2px
    style F fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style G fill:#0F1E36,stroke:#D97706,color:#FFFFFF,stroke-width:2px
```

---

### Diagram 1.4 — Adapting to Technology vs. Fundamentally Reinventing Yourself

```mermaid
flowchart TB
    ROOT["<b>Same AI Tools Available to Everyone</b><br/>Generative models + coding &amp; research agents"]

    subgraph ADAPT["PATH A: ADAPTING TO TECHNOLOGY (Incremental)"]
        direction TB
        A1["Bolt AI onto existing tasks<br/><i>Summarize faster, draft emails quicker</i>"]
        A2["Keep legacy identity intact<br/><i>'I am a narrow specialist who executes tickets'</i>"]
        A3["Compete on speed &amp; volume<br/><i>Easily matched by next model release</i>"]
        A1 --> A2 --> A3
    end

    subgraph REINVENT["PATH B: FUNDAMENTALLY REINVENTING YOURSELF (Transformational)"]
        direction TB
        R1["Redesign the workflow &amp; question<br/><i>Automate routine steps; expand problem scope</i>"]
        R2["Climb the Human + AI Capability Stack<br/><i>Invest freed hours in taste, judgment, empathy &amp; systems</i>"]
        R3["Shift from credential claims to visible proof<br/><i>Ship working prototypes, teardowns &amp; real outcomes</i>"]
        R1 --> R2 --> R3
    end

    ROOT --> A1
    ROOT --> R1

    style ROOT fill:#0F1E36,stroke:#0D9488,color:#FFFFFF,stroke-width:2px
    style A1 fill:#475569,stroke:#0F1E36,color:#FFFFFF
    style A2 fill:#475569,stroke:#0F1E36,color:#FFFFFF
    style A3 fill:#E05A47,stroke:#0F1E36,color:#FFFFFF
    style R1 fill:#0D9488,stroke:#0F1E36,color:#FFFFFF
    style R2 fill:#D97706,stroke:#0F1E36,color:#FFFFFF
    style R3 fill:#0F1E36,stroke:#D97706,color:#FFFFFF
```

---

### Diagram 1.5 — How Upgraded Mental Models Ignite the Capability-to-Opportunity Flywheel

```mermaid
flowchart LR
    MM["<b>Upgraded Mental Model</b><br/><i>Abundant intelligence →<br/>Scarce human judgment &amp; agency</i>"] --> S1
    S1["<b>1. LEARN</b><br/>First principles &amp;<br/>AI literacy"] --> S2["<b>2. THINK</b><br/>Sharp framing,<br/>taste &amp; critique"]
    S2 --> S3["<b>3. BUILD</b><br/>Human + AI<br/>working solutions"]
    S3 --> S4["<b>4. DEMONSTRATE</b><br/>Public proof:<br/>demos, repos, cases"]
    S4 --> S5["<b>5. CONNECT</b><br/>Value-first<br/>relationships"]
    S5 --> S6["<b>6. CREATE<br/>OPPORTUNITIES</b><br/>Roles, clients,<br/>ventures"]
    S6 --> S7["<b>7. IMPROVE</b><br/>Real-world feedback<br/>upgrades model"]
    S7 --> S1

    style MM fill:#FAF8F5,stroke:#D97706,color:#0F1E36,stroke-width:2.5px
    style S1 fill:#0F1E36,stroke:#D97706,color:#FFFFFF,stroke-width:2px
    style S2 fill:#1E3A5F,stroke:#0D9488,color:#FFFFFF,stroke-width:2px
    style S3 fill:#0D9488,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style S4 fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style S5 fill:#E05A47,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style S6 fill:#0F1E36,stroke:#0D9488,color:#FFFFFF,stroke-width:2px
    style S7 fill:#334155,stroke:#D97706,color:#FFFFFF,stroke-width:2px
```

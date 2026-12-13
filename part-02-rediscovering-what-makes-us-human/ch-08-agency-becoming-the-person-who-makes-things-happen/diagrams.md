# Chapter 8 Diagrams: Agency — Becoming the Person Who Makes Things Happen

This visual companion gathers the two publication-grade standalone SVG architectural diagrams and three Mermaid system diagrams supporting **Chapter 8: Agency: Becoming the Person Who Makes Things Happen**. Every diagram adheres to the unified brand palette of *Cultivating Human Potential in the Age of AI* (Midnight Navy `#0F1E36`, Ocean Teal `#0D9488`, Warm Amber Gold `#D97706`, Muted Coral `#E05A47`, Slate Gray `#475569`, and Warm Cream `#FAF8F5`).

---

## Visual 1: Low-Agency Reactive Mode vs. High-Agency Creator Mode (SVG)

![Low-Agency Reactive Mode vs. High-Agency Creator Mode across 5 dimensions: Trigger, Friction Response, Information Use, Career Strategy, and AI Leverage](./diagrams/ch08-passive-vs-high-agency.svg)

**How to Read This Comparison:**
Most people do not lack intelligence or ambition; they operate inside an inherited default setting that George Mack calls low agency—waiting for a syllabus, manager, or recruiter to validate the next move. This 5-dimension map translates abstract agency into five concrete, observable behaviors: what triggers action, how you respond to a "no," how you consume information, how you pursue opportunities, and whether AI becomes a crutch for passivity or an engine for permissionless creation.

---

## Visual 2: The Action-First Self-Efficacy Flywheel (SVG)

![The Action-First Self-Efficacy Flywheel grounded in Albert Bandura's Self-Efficacy Theory: Spot Friction, 48-Hour Small Ship, Real-World Feedback, Mastery Evidence, Expanded Agency, and Bigger Arena](./diagrams/ch08-action-to-efficacy-engine.svg)

**How to Read This Flywheel:**
Conventional self-help tells students and job seekers to *feel confident first* and act second. Albert Bandura's landmark 1977 Self-Efficacy Theory proves the exact reverse: **mastery experiences**—completing a small, real-world challenge—are the single strongest builder of durable confidence. When AI compresses Step 2 (*48-Hour Small Ship*) from weeks into hours, an individual can run ten times as many mastery loops per year, compounding internal locus of control and earning entry into bigger arenas.

---

## Visual 3: Breaking Out of Learned Helplessness Into the Hope Circuit (Mermaid)

```mermaid
flowchart LR
    subgraph TRAP["LEARNED HELPLESSNESS SPIRAL (Seligman, 1973)"]
        direction TB
        L1["<b>Repeated Rejection / Rigid Rules</b><br/>200 silent job portals or<br/>rigid rubric-only schooling"]
        L2["<b>External Locus Belief</b><br/><i>'Nothing I do changes the outcome'</i><br/>(Rotter, 1966)"]
        L3["<b>Pre-Emptive Shrinking</b><br/>Stops attempting even when<br/>new doors open nearby"]
        L1 --> L2 --> L3 --> L1
    end

    INTERUPT(["<b>48-HOUR MICRO-SHIP</b><br/>Small, Controllable Action<br/>Without Waiting for Permission"])

    subgraph HOPE["THE HOPE CIRCUIT &amp; HIGH-AGENCY ENGINE"]
        direction TB
        H1["<b>Direct Mastery Experience</b><br/>Ships working fix or prototype<br/>(Bandura, 1977)"]
        H2["<b>Internal Locus Shift</b><br/><i>'I can route around walls'</i>"]
        H3["<b>High-Agency Environment</b><br/>Builder peers &amp; feedback loops<br/>compound initiative"]
        H1 --> H2 --> H3 --> H1
    end

    TRAP --> INTERUPT --> HOPE

    style L1 fill:#475569,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style L2 fill:#E05A47,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style L3 fill:#334155,stroke:#E05A47,color:#FFFFFF,stroke-width:2px
    style INTERUPT fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style H1 fill:#0D9488,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style H2 fill:#0F1E36,stroke:#D97706,color:#FFFFFF,stroke-width:2px
    style H3 fill:#0F1E36,stroke:#0D9488,color:#FFFFFF,stroke-width:2px
```

---

## Visual 4: The Permissionless Experiment Pipeline (Ideas → Experiments → Proof) (Mermaid)

```mermaid
flowchart LR
    A["<b>1. Friction Radar</b><br/>Capture 1 real annoyance<br/>at campus, work, or in<br/>a target company"] --> B["<b>2. Scoped Hypothesis</b><br/>Shrink the idea to a<br/>48-hour testable slice"]
    B --> C["<b>3. AI Studio Sprint</b><br/>Use AI to scaffold data,<br/>wireframe, or code while<br/>owning every decision"]
    C --> D["<b>4. Human Reality Test</b><br/>Put the working v0.1 in<br/>front of 3 real people<br/>for candid feedback"]
    D --> E["<b>5. Public Proof Artifact</b><br/>Publish a 2-minute demo,<br/>teardown, or case note<br/>that invites opportunity"]
    E -.->|"Tightens taste &amp;<br/>sparks bigger problems"| A

    style A fill:#0F1E36,stroke:#D97706,color:#FFFFFF,stroke-width:2px
    style B fill:#1E3A5F,stroke:#0D9488,color:#FFFFFF,stroke-width:2px
    style C fill:#0D9488,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style D fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style E fill:#0F1E36,stroke:#0D9488,color:#FFFFFF,stroke-width:2px
```

---

## Visual 5: Agency Inside the Book's Two Signature Frameworks (Mermaid)

```mermaid
flowchart TB
    subgraph STACK["SIGNATURE FRAMEWORK 1: CAPABILITY STACK"]
        L5["<b>LEVEL 5: VISION &amp; PURPOSE (Imagine &amp; Direct)</b><br/>Personal Agency · Initiative · Choosing Problems Worth Solving"]
        L4["<b>LEVEL 4: HUMAN JUDGMENT (Evaluate &amp; Decide)</b><br/>Conscientiousness · Ethics · Distinguishing Real vs. Imaginary Rules"]
        L2["<b>LEVEL 2: AI ORCHESTRATION (Amplify &amp; Create)</b><br/>Collapsing Idea-to-Prototype Latency Without Surrendering Ownership"]
        L5 --> L4 --> L2
    end

    subgraph FLYWHEEL["SIGNATURE FRAMEWORK 2: OPPORTUNITY FLYWHEEL"]
        F3["<b>Stage 3: Build</b><br/>Permissionless 48-hour<br/>experiments"]
        F4["<b>Stage 4: Demonstrate</b><br/>Unsolicited proof of work<br/>&amp; live demos"]
        F6["<b>Stage 6: Create Opportunities</b><br/>Bypassing crowded queues to<br/>generate roles &amp; partnerships"]
        F3 --> F4 --> F6
    end

    STACK ==>|"Agency turns potential into motion"| FLYWHEEL

    style L5 fill:#D97706,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style L4 fill:#0F1E36,stroke:#D97706,color:#FFFFFF,stroke-width:2px
    style L2 fill:#0D9488,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style F3 fill:#0D9488,stroke:#0F1E36,color:#FFFFFF,stroke-width:2px
    style F4 fill:#1E3A5F,stroke:#D97706,color:#FFFFFF,stroke-width:2px
    style F6 fill:#0F1E36,stroke:#0D9488,color:#FFFFFF,stroke-width:2px
```

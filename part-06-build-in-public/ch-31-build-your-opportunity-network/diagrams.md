# Chapter 31 — Diagrams & Visual Architecture

**Chapter:** Chapter 31: Build Your Opportunity Network  
**Part VI:** Build in Public: Making Your Capabilities Visible  
**Palette:** Midnight Navy (`#0F1E36`), Ocean Teal (`#0D9488`), Warm Amber (`#D97706`), Muted Coral (`#E05A47`), Slate (`#475569`), Warm Cream (`#FAF8F5`).

---

## Standalone Architectural SVG Diagrams

### 1. Weak-Ties Opportunity Network Topology
- **File:** [`diagrams/ch31-weak-ties-opportunity-topology.svg`](./diagrams/ch31-weak-ties-opportunity-topology.svg)
- **Dimensions:** `1120 × 620`
- **Purpose:** Visualizes the causal findings of the 2022 *Science* MIT/Harvard/Stanford/LinkedIn five-year field experiment (20M+ users, 2B connections, 600K jobs)—contrasting redundant inner strong ties against the moderately weak bridge-tie sweet spot (~10 mutual connections) and mapping the four contribution-first channels that cultivate them (Professional Communities, Open-Source Projects, Builder Collaborations, and Bidirectional Mentoring).

### 2. The Visibility-to-Opportunity Engine (Part VI Capstone)
- **File:** [`diagrams/ch31-visibility-to-opportunity-engine.svg`](./diagrams/ch31-visibility-to-opportunity-engine.svg)
- **Dimensions:** `1120 × 620`
- **Purpose:** Shows how Part VI's public assets (Chapters 28–30) flow through private human trust channels (89% dark-social sharing, Edelman-LinkedIn 2026) and contribution-first relationships (Chapter 31) to convert into 10:1 warm referrals and unposted opportunities—completing **The Opportunity Flywheel (Stages 4 → 5 → 6)** and bridging into **Part VII (Chapter 32)**.

---

## Mermaid Diagrams (Web-Ready)

### Diagram 1: Completing Part VI — From Digital Identity to Opportunity Creation (`flowchart LR`)

```mermaid
flowchart LR
    C28["Ch. 28: Digital Identity Hub<br/>(Owned site, clear positioning)"]
    C29["Ch. 29: Working Demos<br/>(Prototypes, 180s videos, ADRs)"]
    C30["Ch. 30: Thought Leadership<br/>(Original frameworks & field notes)"]
    DS["Private Trust Channels<br/>(89% shared in DMs, Slack, meetings)"]
    C31["Ch. 31: Opportunity Network<br/>(Open source, guilds, mentoring, collabs)"]
    OPP["Stage 6: Created Opportunities<br/>(10:1 warm referrals & unposted roles)"]
    P7["Part VII Bridge: Ch. 32<br/>(Leadership When AI Joins Every Team)"]

    C28 --> DS
    C29 --> DS
    C30 --> DS
    DS --> C31
    C31 --> OPP
    OPP --> P7
    OPP -. "Sparks deeper learning & new builds (Stages 1-3)" .-> C28
```

### Diagram 2: Anatomy of a Contribution-First Relationship (`sequenceDiagram`)

```mermaid
sequenceDiagram
    participant You as "Builder / Learner (You)"
    participant Comm as "Open-Source Repo or Peer Guild"
    participant Bridge as "Moderately Weak Tie (~10 Mutuals)"
    participant Leader as "Hiring Leader / Founder"

    You->>Comm: Submit helpful docs PR, issue triage, or workflow teardown
    Comm-->>Bridge: Maintainer or peer notices clarity & follow-through
    You->>Bridge: Send 4-sentence curiosity note (zero pitch, genuine gratitude)
    Bridge-->>You: Warm reply + candid context on current team bottlenecks
    You->>Comm: Publish refined walkthrough & lessons learned in public
    Bridge->>Leader: Privately forwards your work in team Slack / DM (89% dark social)
    Leader->>You: Invites you to solve an unposted problem or join an advisory sprint
    You->>Leader: Walk through live trade-offs & honest unknowns
    Leader-->>You: Warm 10:1 referral or newly scoped opportunity
```

### Diagram 3: Relationship Maturity State Machine (`stateDiagram-v2`)

```mermaid
stateDiagram-v2
    [*] --> ColdStranger: "Zero shared context"
    ColdStranger --> CuriousObserver: "Follow problem space & learn community norms"
    CuriousObserver --> CredibleContributor: "Ship docs PR, answer threads, or share honest demo"
    CredibleContributor --> TrustedBridgeTie: "Consistent low-ego dialogue & mutual help (~10 mutuals)"
    TrustedBridgeTie --> OpportunityPartner: "Private vouching, co-building, or bidirectional mentoring"
    OpportunityPartner --> CredibleContributor: "Keep digging the well without keeping score"

    note right of CredibleContributor
        Shawn "swyx" Wang:
        "You can learn so much on the internet
        for the low, low price of your ego."
    end note

    note right of TrustedBridgeTie
        Adam Grant "Otherish Giver" Zone:
        Generous contribution + healthy boundaries.
        Never devolve into automated "human spam."
    end note
```

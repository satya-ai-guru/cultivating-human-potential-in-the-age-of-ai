# Chapter 28 Visual Architecture & Mermaid Diagrams

This companion file contains three web-ready Mermaid diagrams and references to the two standalone architectural SVG diagrams accompanying **Chapter 28: Your Digital Identity Is Your New Professional Infrastructure**.

- Standalone SVG 1: [`diagrams/ch28-hub-and-spoke-digital-infrastructure.svg`](./diagrams/ch28-hub-and-spoke-digital-infrastructure.svg)
- Standalone SVG 2: [`diagrams/ch28-static-profile-vs-living-record.svg`](./diagrams/ch28-static-profile-vs-living-record.svg)

---

## Diagram 1: Hub-and-Spoke Career Infrastructure Architecture

Illustrates the resilient architectural pattern at the heart of Chapter 28: owning a canonical personal website hub at the center while connecting LinkedIn, GitHub, YouTube, and Search/AI discovery as bidirectional spokes.

```mermaid
flowchart LR
    subgraph SPOKES_LEFT["Discovery & Voice Spokes"]
        LI["LinkedIn (Professional Network & Feed Distribution)"]
        YT["YouTube & Talks (Walkthroughs, Voice & Presentations)"]
    end

    subgraph HUB["Owned Personal Website Hub (yourname.com)"]
        H1["1. Bio & Clear Positioning"]
        H2["2. Portfolio Architecture (3-5 Flagship Case Studies)"]
        H3["3. Articles & Deep Essays"]
        H4["4. Videos, Talks & Slide Decks"]
        H5["5. Evolution Log (/now & Changelog)"]
        H1 --- H2 --- H3 --- H4 --- H5
    end

    subgraph SPOKES_RIGHT["Proof & Discovery Spokes"]
        GH["GitHub (225M+ Builders, Code & Open Docs)"]
        AI["Search & AI Discovery (Google, AI Summaries & Dark Social)"]
    end

    LI <--> HUB
    YT <--> HUB
    HUB <--> GH
    HUB <--> AI
```

---

## Diagram 2: Dual Human + AI Discovery & "Dark Social" Sharing Sequence

Maps how a decision-maker, recruiter, or AI answer engine evaluates your public footprint today—showing why permanent, bookmarkable personal URLs win across the 89% of shares that happen in private channels (Edelman-LinkedIn 2026) and the 94% of buyers validating AI summaries against trusted human sources (Forrester 2026).

```mermaid
sequenceDiagram
    actor Recruiter as Recruiter / Hiring Leader
    participant AI as AI Search & Summary Engine
    participant Spoke as Spoke (LinkedIn / GitHub / YouTube)
    participant Hub as Owned Personal Website (yourname.com)
    actor Team as Internal Hiring Committee (Dark Social)

    Recruiter->>Spoke: Discovers post, pinned repo, or 3-minute walkthrough
    Spoke->>Hub: Clicks canonical link to flagship project or essay
    Recruiter->>AI: Summarizes candidate's public work (84% of decision-makers)
    AI->>Hub: Reads clean headings, positioning & structured case studies
    AI-->>Recruiter: Accurate summary pointing back to original human source
    Recruiter->>Hub: Validates authenticity, voice & trade-offs directly (94% validate)
    Recruiter->>Team: Shares permanent URL in Slack, Teams, DM, or email (89% dark social)
    Team->>Hub: Inspects proof & evolution log without login walls
    Team-->>Recruiter: High-trust consensus to open direct conversation
```

---

## Diagram 3: The Resilient Digital Evolution Loop (Opening Part VI)

Shows how owning your digital identity converts the *Opportunity Flywheel* into a compounding record of professional evolution—bridging from Chapter 27 (*Getting Hired*) and setting up Chapter 29 (*The Art of Demonstrating Your Work*).

```mermaid
flowchart TD
    A["1. Own Your Foundation (Domain + Static Personal Website)"] --> B["2. Clarify Bio & Positioning (Problem Focus Over Job Titles)"]
    B --> C["3. Architect Your Portfolio (Projects, Essays, Videos & Decks)"]
    C --> D["4. Connect Bidirectional Spokes (LinkedIn, GitHub, YouTube)"]
    D --> E["5. Optimize for Human + AI Searchability (Clean URLs & Structure)"]
    E --> F["6. Maintain Authentic Voice (Reject Generic AI Slop)"]
    F --> G["7. Log Professional Evolution (/now Page & Dated Milestones)"]
    G --> H{"Compounding Outcome"}
    H -- "Inbound Discovery" --> I["Peers, Mentors & Decision-Makers Find You Directly"]
    H -- "Deepen Proof Craft" --> J["Chapter 29: The Art of Demonstrating Your Work"]
    I --> C
```

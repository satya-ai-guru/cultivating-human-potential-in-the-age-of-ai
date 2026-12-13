# Chapter 29 Visual Architecture & Mermaid Diagrams

This companion file contains three web-ready Mermaid diagrams and references to the two standalone architectural SVG diagrams accompanying **Chapter 29: The Art of Demonstrating Your Work**.

- Standalone SVG 1: [`diagrams/ch29-five-layer-demonstration-stack.svg`](./diagrams/ch29-five-layer-demonstration-stack.svg)
- Standalone SVG 2: [`diagrams/ch29-three-minute-demo-storyboard.svg`](./diagrams/ch29-three-minute-demo-storyboard.svg)

---

## Diagram 1: From Raw AI Output to High-Trust Proof (The Five-Layer Escalation)

Shows why abundant AI-generated code and slide decks no longer differentiate in 2026 (GitHub Octoverse 2026: 40%+ PRs start as AI drafts; 34.3B commits), and how stacking five demonstration layers builds unmistakable trust across **The Human-AI Capability Stack**.

```mermaid
flowchart TD
    RAW["Raw AI Code Dump or Resume Claim (Abundant in 2026: 34.3B Commits, 40%+ AI-Drafted PRs)"] --> GAP{"Can a Busy Decision-Maker Verify Real Judgment?"}
    GAP -- "No: Unverified Volume" --> NOISE["Filtered Out as Synthetic Noise (81% Caught Faking Skills)"]
    GAP -- "Yes: Build the 5-Layer Proof Stack" --> L1["Layer 1: Live Working Prototype (L1-L2 AI Literacy & Orchestration)"]
    L1 --> L2["Layer 2: 3-Minute Video Walkthrough (Human Ownership & Clarity)"]
    L2 --> L3["Layer 3: Before-and-After Outcome Metrics (Quantified Real-World Value)"]
    L3 --> L4["Layer 4: Architecture & Code Documentation (L3 Cognitive Depth & Reproducibility)"]
    L4 --> L5["Layer 5: Decisions, Trade-Offs & Lessons Learned (L4 Human Judgment & L5 Vision)"]
    L5 --> TRUST["High-Trust Proof (56% of Decision-Makers Trust Real-World Challenge Clarity)"]
```

---

## Diagram 2: The 180-Second Project Demonstration & Feedback Sequence

Maps how a builder (student, engineer, or operations practitioner) prepares, records, publishes, and iterates on a 3-minute walkthrough with an AI Co-Intelligence partner and real human reviewers—powering **Stage 4 (Demonstrate)** into **Stage 5 (Connect)** of **The Opportunity Flywheel**.

```mermaid
sequenceDiagram
    actor Builder as Builder (Human Judgment)
    participant AI as AI Co-Intelligence Partner
    participant Repo as Public Repo, Sandbox & Video
    participant Audience as Peers, Hiring Leaders & Clients

    Builder->>Builder: Capture real Before baseline (time, errors, friction)
    Builder->>Repo: Deploy working prototype & clean README with architecture diagram
    Builder->>AI: Critique storyboard & strip jargon from 180-second outline
    AI-->>Builder: Tightened 6-beat pacing & skeptical reviewer questions
    Builder->>Repo: Record 3-minute live screen-and-voice walkthrough (real inputs + trade-offs)
    Builder->>Audience: Publish case study with Before-to-After delta & honest V1 lessons
    Audience-->>Builder: Inspect live tool, verify judgment & ask substantive questions
    Builder->>Repo: Log V2 improvements & Architecture Decision Record updates
    Audience-->>Builder: Warm trust, referrals, interviews & collaborative opportunities
```

---

## Diagram 3: The Empirical Shift From Claims to Demonstrated Proof (2025–2026)

Visualizes key verified 2025–2026 benchmarks explaining why showing work outperforms telling—comparing employer skepticism toward unverified claims against decision-maker preference for real-world demonstration and skills-based evidence.

```mermaid
xychart-beta
    title "Why Showing Beats Telling: Verified 2025-2026 Proof Signals (%)"
    x-axis ["Caught Fake Claims (Greenhouse)", "Skills-Based Entry Hiring (NACE)", "Trust Real Problem Clarity (Edelman)", "Work Samples by 2030 (WEF)", "PRs Starting as AI Drafts (GitHub)", "Trust Feature Boasts (Edelman)"]
    y-axis "Percentage (%)" 0 --> 100
    bar [81, 70, 56, 48, 40, 14]
```

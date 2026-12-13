# Appendix L: GitHub Portfolio Checklist

*Stand out above the flood of AI-agent pull requests and auto-generated code dumps by showcasing architectural judgment, crisp documentation, and verifiable engineering craft.*

| Field | Details |
|---|---|
| **Linked Chapters** | Chapters 21, 26, 28, 29, 31 |
| **Capability Stack Layers** | L2: AI Orchestration · L3: Cognitive Depth · L4: Human Judgment |
| **Opportunity Flywheel Stages** | 3. Build · 4. Demonstrate · 5. Connect |
| **Estimated Completion Time** | 60 minutes to audit profile and upgrade 1 flagship repo; 2–3 hours for all 6 pins |
| **Recommended Cadence** | Monthly README hygiene check; full 6-pin curation refresh every 90 days |

![GitHub High-Signal Portfolio Blueprint: Profile README, 6 Pinned-Repo Selection Rules, High-Signal Project README Template, and Anti-Agent-Spam OSS Checklist](./diagram.svg)
*Figure L.1 — The High-Signal GitHub Portfolio Blueprint: separating human architectural judgment and clean documentation from AI-agent commit inflation.*

---

## Why This Tool Matters

In Chapters 21, 26, 28, 29, and 31, we confronted a structural shift in technical proof. According to **GitHub Octoverse 2026** (October 28, 2026), developers pushed **34.3 billion commits** and **1.3 billion merged pull requests** across **225 million+ accounts** in twelve months—and **over 40% of GitHub pull requests in September 2026 started as an AI agent's draft** (up from 17% in March 2026), with agent-configured repositories averaging **8× as many commits**.

Green commit squares and raw PR totals no longer prove engineering skill; autonomous agents generate boilerplate effortlessly, and open-source maintainers are fatigued by unreviewed "drive-by AI PRs." In this noise-saturated landscape, **human judgment, clear problem framing, architecture diagrams, honest trade-offs, reproducible tests, and respectful collaboration** stand out unmistakably. This checklist transforms your GitHub from a cluttered code attic into a high-trust engineering showcase.

---

## How to Use It by Audience

- **College Students:** Unpin raw homework folders and tutorial clones. Upgrade two strong capstones or campus tools with live demo GIFs, 2-minute setup steps, and honest trade-offs—serving the **70%** of entry-level employers using skills-based hiring (**NACE 2026**).
- **Job Seekers & Career Switchers:** **Three to six thoroughly documented repos** beat fifty half-finished forks. Include at least one automation, data pipeline, or evaluation harness linking your prior domain judgment to technical execution.
- **Experienced Professionals:** If daily work sits in private enterprise repos, curate **sanitized utilities, reference architectures, Synthetic Mirror repos (Appendix M), or thoughtful open-source PRs**—proving architectural depth with zero employer IP exposure.

---

## Copy-Paste Fillable Worksheet: High-Signal GitHub Portfolio Audit

Copy this checklist into Notion, Obsidian, Google Docs, or print it out before sharing your GitHub link.

### Part 1: Profile README Blueprint (`username/username` Repository)

Keep your Profile README under **200 words** and scannable in 10 seconds—zero blinking trophy widgets, vanity counters, or 40-icon badge walls.

- [ ] **Clean Identity Header:** Real name, warm headshot (matching LinkedIn & owned hub), crisp bio (`[Craft] · Building [Domain] tools with [Core Stack]`), and direct URL to your personal hub (Appendix K).
- [ ] **3-Line Builder Mission:** Plain-English statement of the problems you care about solving in your own voice.
- [ ] **Flagship Quick-Index Table:** Direct links to your top 3 projects with 1-sentence outcomes.
- [ ] **Current Build / Learning Focus:** 2 concise bullets naming active experiments or study areas.
- [ ] **Calm Contact Strip:** Owned website, LinkedIn, and preferred email or Discussions handle.

### Part 2: The 6 Pinned-Repo Selection Rules

Treat GitHub's **six pinned slots** like curated gallery wall space—every slot must earn its keep.

| Pin Slot | Portfolio Role | Selection Rule & Quality Gate | Your Repo | Ready? |
|---|---|---|---|---|
| **Pin 1** | **Flagship End-to-End Build** | Solves a real problem input-to-output; live URL or demo GIF. | `______________` | [ ] |
| **Pin 2** | **Domain / Data / AI Workflow** | Shows structured orchestration or clean data engineering—not a thin prompt wrapper. | `______________` | [ ] |
| **Pin 3** | **Testing & Eval Harness** | Demonstrates reliability discipline: automated tests, edge checks, or observability. | `______________` | [ ] |
| **Pin 4** | **Synthetic Mirror / Architecture** | Clean public pattern showcasing system design, ADRs, or runbooks. | `______________` | [ ] |
| **Pin 5** | **Reusable Utility / Template** | Sharp CLI, library, or starter others can clone and run in under 2 minutes. | `______________` | [ ] |
| **Pin 6** | **Curated Study / OSS Index** | Technical benchmark, teardown, or index of verified open-source contributions. | `______________` | [ ] |

**Mandatory Pruning:**
- [ ] Unpin untouched forks, bootcamp clone-alongs, and default-README repos.
- [ ] Every pinned repo has a concise **Description**, 3–5 **Topics**, a valid **License** (`MIT`/`Apache-2.0`), and zero committed secrets.

### Part 3: The 5-Section High-Signal Project README Template

```markdown
# [Project Name] — [1-Line Outcome Subtitle]

> **Problem:** [2–3 sentences: who feels this bottleneck and why existing options fell short.]

## 1. Live Demo & Visual Proof
- **Live App:** [URL]  |  **3-Min Walkthrough Video:** [URL]
- ![15-second demo GIF showing real inputs and outputs](./docs/demo.gif)

## 2. Architecture & System Flow
- ![Architecture diagram](./docs/architecture.svg)
- **Flow:** [3–4 bullets explaining data movement, core modules, and verification checks.]

## 3. Trade-Offs & Human–AI Boundary
| Decision | Choice | Rejected Alternative | Human Judgment Rationale |
|---|---|---|---|
| Stack / Data | `[Choice]` | `[Alternative]` | `[Cost, latency, or simplicity constraint]` |
| AI Boundary | `[Where AI helped]` | `[Where AI was restricted]` | `[How outputs were verified/tested]` |

## 4. Reproducible Setup (< 2 Minutes)
1. Install: `git clone ... && ...`
2. Run sample: `[single command on synthetic data]`
3. Verify tests: `[pytest / npm test / go test]`

## 5. Limitations & Next Iteration
- [1 honest current limitation + 1 planned improvement.]
```

### Part 4: Open-Source First-Contribution Checklist (Anti-Agent-PR-Noise Standard)

Because AI agents now draft over 40% of GitHub PRs, maintainers immediately close noisy, untested submissions. Follow this human-first protocol:

- [ ] **Read `CONTRIBUTING.md` & Recent Merged PRs First:** Match repository conventions, commit format, and AI-disclosure rules.
- [ ] **Fix Real Maintainer Pain:** Target a reproducible bug, missing edge-case test, broken setup doc, or active `good first issue`—never unsolicited mass refactors.
- [ ] **Verify Locally & Understand Every Line:** Run full tests and linters locally; never submit AI-drafted code you cannot defend from memory.
- [ ] **Write a Human-Verified PR Summary:** State linked issue, concise root cause, exact verification commands/screenshots, and transparent AI disclosure if applicable.
- [ ] **Keep Scope Tight & Welcome Critique:** One focused change per PR; treat review feedback as free mentorship (Chapter 29's *"low, low price of your ego"*).

---

## Worked Example: Tariq's High-Signal Pin Upgrade (`civic-transit-delay-auditor`)

*Context:* **Tariq**, a CS junior, archived four unnamed homework repos (`cs301-hw4`), trimmed his Profile README to 140 words, and rebuilt his flagship pin **`civic-transit-delay-auditor`**:

- **Problem Header:** *"Municipal GTFS feeds silently drop late-night records, hiding 20+ minute wait spikes for evening commuters. This tool ingests public GTFS feeds, flags silent gaps, and outputs a verified reliability report."*
- **Visual Proof:** Embedded a 12-second GIF showing raw GTFS ingestion into an anomaly chart plus a link to his 180-second demo video (Appendix N).
- **Trade-Offs & AI Boundary:** Explained choosing SQLite + Python over a cloud warehouse (*zero hosting cost for small cities*), disclosed AI assistance for initial parser scaffolding, and highlighted **14 manual unit tests** added after catching an AI midnight-rollover bug (`25:15:00` GTFS format).
- **First OSS Contribution:** Submitted a focused 28-line PR adding a post-midnight timestamp test and doc note to an open-source GTFS Python library—merged in 48 hours.

---

## Two Ethical AI Co-Intelligence Prompts

### Prompt 1: Staff Engineer README & Signal Audit (L3 + L4)
> "Act as a staff engineer scanning my pinned GitHub repo for 60 seconds. Here is my `README.md`: `[paste README]`. Tell me: (1) whether this reads like genuine human engineering or generic AI boilerplate, (2) where problem framing, architecture, or setup steps fail, and (3) two specific trade-offs or failure modes I should add. Critique only."

### Prompt 2: Anti-Noise Open-Source PR Hygiene Review (L2 + L4)
> "Act as an open-source maintainer guarding against noisy AI-generated PRs. Review my linked issue, diff summary, and draft PR description: `[paste details]`. Flag scope creep, missing edge-case verification, or robotic phrasing I should tighten into crisp human prose."

---

## Future Website Interactive Tool Spec

- **Tool Name:** GitHub High-Signal Portfolio & README Auditor
- **Tool Type:** `github-portfolio-auditor`
- **User Inputs:** Public GitHub username or pasted Profile README, 6 pinned repo cards, flagship `README.md`, and interactive 6-Pin & Anti-Noise OSS checklists.
- **Computed Outputs:** Portfolio Signal Score (`0–100`) across Profile Clarity, 6-Pin Diversity, 5-Pillar README Completeness, and Anti-Noise Hygiene; missing-pillar diagnostics; ready-to-copy README & PR templates.
- **Export Formats:** Copy-ready `README.md` scaffolds, Markdown audit report, and 1-page PDF GitHub Portfolio Scorecard.

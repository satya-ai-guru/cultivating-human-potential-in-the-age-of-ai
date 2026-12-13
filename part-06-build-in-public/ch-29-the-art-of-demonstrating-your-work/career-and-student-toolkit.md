# Chapter 29 Career & Student Toolkit: The Art of Demonstrating Your Work

**Part VI:** Build in Public: Making Your Capabilities Visible  
**Author:** Satya Gunampalli  
**Purpose:** Practical templates, step-by-step blueprints, AI Co-Intelligence prompts, a 7-day execution sprint, a maturity rubric, and an interactive web widget specification to turn invisible effort into unmistakable, high-trust proof.

---

## 1. College Student Blueprint: Turning a Capstone or Lab Into a 3-Minute Demo + README

Most university assignments die inside a closed LMS portal the minute grades post. With **70% of employers using skills-based hiring for entry-level roles (NACE 2026)** and **48% planning to rely on work samples through 2030 (WEF 2025)**, converting two or three strong class projects into inspectable demonstrations puts you miles ahead of resume adjectives.

### Step-by-Step Conversion Checklist (90-Minute Weekend Sprint)
1. **Sanitize & De-Jargon the Problem (15 min):** Strip out *"CS 340 Lab 4"* or *"ME 412 Homework 7."* Rename the repository after the real-world problem it solves (e.g., `cnc-shop-changeover-scheduler` or `campus-clinic-wait-time-simulator`). Ensure zero proprietary datasets or restricted course exam solutions are uploaded; use public or synthetic data.
2. **Deploy One Clickable Entry Point (20 min):** Publish a live sandbox (Streamlit, Hugging Face Spaces, GitHub Pages, Vercel, Observable, Colab notebook with sample CSV preloaded, or a clean interactive Notion/Airtable template for non-CS majors). Rule: *A busy hiring manager should see it work in two clicks without installing five dependencies.*
3. **Write a Scannable "Glass Workshop" README (20 min):** Structure your `README.md` in five short blocks:
   - **One-Sentence Problem & Audience** (Who hurts today?)
   - **3-Minute Walkthrough Video Thumbnail/Link** (Right at the top!)
   - **Before → After Quantified Result Table** (Exact baseline, new metric, sample size, and test caveats)
   - **1-Diagram System Architecture & Quickstart** (Single Mermaid flowchart + 3-line setup command)
   - **Decisions, Trade-Offs & What Broke in V1** (3 candid bullets proving **Level 4 Human Judgment**)
4. **Record the 180-Second Video Walkthrough (25 min):** Use Loom, OBS, or Zoom local recording at **125% screen zoom** with a quiet room and clear mic. Follow the 6 beats:
   - `0:00–0:25` Problem Hook (plain English, no long bio)
   - `0:25–0:50` Before State (show the slow/messy manual baseline)
   - `0:50–1:40` Live Demo (run a real input live—never slide screenshots)
   - `1:40–2:20` Architecture & Trade-Offs (show 1 diagram + explain one design choice)
   - `2:20–2:45` Quantified Outcome (Before → After delta + scope boundary)
   - `2:45–3:00` Honest Lesson & Repo Link (one V1 bug + invite feedback)
5. **Pin to Your Digital Infrastructure (10 min):** Embed the video and live link inside your personal hub from Chapter 28, pin the repository on GitHub, and write a brief, generous "what I learned" post explaining one mistake that taught you something useful.

---

## 2. Job-Seeker & Career-Switcher Playbook: Before-and-After Case Study & Trade-Off Log

Whether you are an engineer, analyst, marketer, teacher, or operations leader, **56% of decision-makers trust clear understanding of real-world challenges** versus only **14% who trust feature boasts** (Edelman–LinkedIn 2026). Use this dual template to turn any real improvement—technical or non-technical—into a one-page executive case study.

### Template A: The One-Page Before-and-After Case Study
> **Project Title:** *(Action + Real-World Outcome — e.g., "Cutting Weekly Lead Reconciliation Time by 91% With Guardrailed Automation")*  
> **Live Artifact / Prototype URL:** `[Link]` | **3-Minute Walkthrough Video:** `[Link]` | **Source / Template:** `[Link]`
>
> **1. The Operational Bottleneck ("Before")**  
> - *Who felt the pain:* [Role/Team/Customer]  
> - *Baseline metrics:* [Hours per week / Error rate % / Latency / Cost / Drop-off %]  
> - *Why existing fixes failed:* [1–2 honest sentences]
>
> **2. The Solution & Live Mechanics ("After")**  
> - *Core architecture / workflow:* [3-step plain-English summary + 1 clean diagram]  
> - *Where AI helped vs. where human judgment stayed in control:* [Explicit boundary]
>
> **3. Quantified Before-and-After Transformation**  
> | Dimension | Before Baseline | After Prototype | Measured Delta | Scope & Caveats |
> | :--- | :--- | :--- | :--- | :--- |
> | Cycle Time | e.g., 5.5 hrs/wk | 28 min/wk | -91.5% | 12 sanitized event batches |
> | Error / Duplicate Rate | e.g., 12.4% | 0.9% | -11.5 pts | Excludes malformed phone ext. |
> | Speed to Action | e.g., 38 hrs | < 2 hrs | -94.7% | Mon–Fri business hours |
>
> **4. What Broke in Version 1 & Next Iteration (V2)**  
> - *V1 Failure Mode:* [Specific edge case that failed during testing]  
> - *How I fixed it:* [Concrete engineering or workflow guardrail]  
> - *What I would verify first at scale:* [1–2 production readiness checks]

### Template B: The Compact Architecture Decision & Trade-Off Log (Mini-ADR)
Attach this short table to every repository, portfolio page, or operations blueprint so reviewers can inspect your **Level 4 Human Judgment** in sixty seconds:

| Decision Point | Option Chosen | Serious Alternative Rejected | Why We Rejected It (Trade-Off) | Verification / Guardrail Added |
| :--- | :--- | :--- | :--- | :--- |
| e.g., Alert Grouping | Deterministic topology + 15s window | Pure LLM log summarizer | Unpredictable latency & hallucinated root cause under outage spikes | Replay benchmark across 50 synthetic failure scenarios |
| e.g., Duplicate Merge | Auto-flag + human approval for enterprise domains | Full auto-merge on domain match | V1 wrongly merged two regional subsidiaries sharing a parent domain | Human-in-the-loop review queue for >$25K accounts |

---

## 3. Three Copy-Paste AI Co-Intelligence Prompts

Use AI ethically as a **skeptical editor, storyboard coach, and documentation reviewer**—never to invent fake metrics or write hollow buzzword prose.

### Prompt 1: The 180-Second Demo Storyboard Architect
```text
Act as a demanding, humane Staff Engineer and Hiring Manager who has only 3 minutes between meetings to inspect my project.

Here are my raw notes on what I built, the real problem it solves, my messy "Before" baseline, my actual measured "After" numbers (with caveats), and one mistake from Version 1:
[PASTE YOUR RAW NOTES HERE]

Help me design a tight 6-beat 180-second video storyboard:
- 0:00–0:25 Problem Hook (plain English, zero buzzwords)
- 0:25–0:50 Before State (what to show on screen)
- 0:50–1:40 Live Working Demo (exact sequence of live inputs/outputs)
- 1:40–2:20 Architecture & Trade-Offs (one design decision + AI verification guardrail)
- 2:20–2:45 Quantified Outcome (Before -> After delta + honest scope limit)
- 2:45–3:00 Honest V1 Lesson & Repo Call-to-Action

Rules:
1. Do NOT invent or inflate any metric I did not provide. Flag any missing baseline numbers I need to measure myself.
2. Write speaking bullet cues (not a robotic word-for-word teleprompter script) so I sound natural and human.
3. Identify the single weakest claim a skeptical senior reviewer would challenge first.
```

### Prompt 2: The README & Architecture Audit Partner
```text
Act as an open-source maintainer and technical reviewer inspecting my project repository for the first time.

Below is my current README draft and folder structure:
[PASTE README AND DIRECTORY TREE HERE]

Audit this repository against the Five-Layer Proof Demonstration Stack:
1. Clarity in 15 Seconds: Can a non-specialist immediately see what problem this solves and how to try it live?
2. Reproducibility Gaps: List any missing setup assumptions, environment variables, or sample-data steps that would block someone from running it cleanly.
3. AI-Dump Red Flags: Highlight any generic, boilerplate phrasing that sounds like an unedited AI agent draft rather than human ownership.
4. Missing Judgment Signals: Suggest 3 specific questions I should answer in a "Decisions, Trade-Offs & Lessons Learned" section based on my architecture.

Keep feedback direct, structured, and constructive. Do not rewrite my authentic voice into corporate jargon.
```

### Prompt 3: The Skeptical Trade-Off & Post-Mortem Stress-Tester
```text
Act as a Principal Architect conducting a respectful live design review of my project case study.

Here is my project summary, design choices, and Before-and-After metrics:
[PASTE CASE STUDY DRAFT HERE]

Grill me with 5 tough, fair questions—one focused on each area:
1. Baseline validity (How do I know the Before-to-After gain isn't cherry-picked?)
2. Failure modes (What breaks first at 10× load or with malformed inputs?)
3. Alternative architecture (Why didn't I choose a simpler or cheaper approach?)
4. AI safety/verification (If AI was used in the workflow, how are hallucinations or drift caught?)
5. Human adoption (Why would a busy teammate actually trust and use this?)

After listing the 5 questions, wait for my answers—do not answer them for me. Once I reply, help me distill my honest answers into a crisp 5-row Mini-ADR table.
```

---

## 4. The 7-Day "Glass Workshop" Micro-Challenge

Ship one complete, five-layer project demonstration in seven focused 30–45 minute sessions:

- **Day 1 — Pick One Real Bottleneck & Measure "Before":** Select one completed project, lab, or recurring operational headache. Capture concrete baseline evidence (screenshot of messy workflow, stopwatch timing, error count, or latency log).
- **Day 2 — Make It Runnable Without Friction:** Deploy a live prototype link, interactive notebook, public template, or one-command local sandbox preloaded with sanitized sample data.
- **Day 3 — Draw One Clean Architecture Diagram:** Sketch the exact data or workflow path (Input → Processing/AI Boundary → Human Check → Output) in Mermaid or a clean single-page SVG.
- **Day 4 — Write the Quantified Case Study & Mini-ADR:** Fill out Template A and at least 3 rows of Template B, naming one Version 1 mistake and what it taught you.
- **Day 5 — Storyboard & Dry-Run the 3-Minute Tour:** Use Prompt 1 to map your 6 beats onto sticky notes beside your monitor. Do one timed 180-second dry run aloud—cut anything that pushes past 3:10.
- **Day 6 — Record One Calm, Unscripted Take:** Zoom screen to 125%, close noisy tabs, test mic audio for 10 seconds, and record the walkthrough in one or two takes. Ship clarity over Hollywood perfection.
- **Day 7 — Publish, Link & Invite Feedback:** Embed the video at the top of your README and personal hub (Chapter 28), publish a short "here is what broke and what I learned" reflection, and share it directly with two peers or mentors for candid critique.

---

## 5. Self-Assessment: Demonstration Maturity Rubric (Levels 1–5)

Rate your top flagship portfolio project honestly across each level to see your next highest-leverage upgrade:

| Level | Stage Name | Observable Indicators | Primary Upgrade Action |
| :---: | :--- | :--- | :--- |
| **1** | **Claim-Only (Invisible)** | Skills exist only as resume bullets, grades, or slide summaries; no inspectable artifact or live link exists. | Build and publish a single runnable prototype or sanitized workflow template. |
| **2** | **Raw Code / File Dump** | GitHub repo or folder exists, but lacks a clear README, live preview, sample data, or problem context—indistinguishable from an AI agent dump. | Add a plain-English problem statement, 1-command quickstart, and one architecture diagram. |
| **3** | **Clear Live Walkthrough** | Working prototype is paired with a crisp ≤3-minute screen-and-voice video demonstrating real inputs and execution. | Capture concrete Before-and-After baseline metrics with clear test scope. |
| **4** | **Quantified Transformation** | Live demo + video + documented Before→After impact table (time, errors, cost, latency) + clean documentation others can reproduce. | Add a candid Mini-ADR documenting rejected alternatives and what broke in Version 1. |
| **5** | **Glass Workshop Mastery** | All 5 layers present—live prototype, 180-second video, quantified delta, reproducible docs, and honest trade-offs/lessons—sparking inbound peer dialogue and trust. | Generalize your hard-won lessons into original essays and frameworks (Chapter 30). |

---

## 6. Future Website Interactive Widget Specification

### Widget Name: **3-Minute Project Demo Storyboard & Outcome Quantifier**
- **Slug / Placement:** Embedded interactive companion tool on the Chapter 29 web page (`part-06/ch-29-demonstrating-work`).
- **Core Purpose:** Helps students, job seekers, and builders convert rough project notes into a timed 6-beat 180-second video storyboard, a formatted Before-and-After impact table, and a ready-to-paste `README.md` demonstration block in under five minutes.
- **Interactive Modules:**
  1. **Track Selector:** Toggle between *Student Capstone / Lab*, *Technical / SRE / Data Build*, and *Non-Technical Ops / Business Workflow* (dynamically adapts example placeholders and metric units).
  2. **6-Beat Time-Budget Sliders (Total Locked to 180s):** Visual proportional timeline bar (`0:00 → 3:00`) mirroring `ch29-three-minute-demo-storyboard.svg`, allowing users to enter 1–2 bullet cues per beat with a live speaking-pace word counter (~135–150 words/min warning if overcrowded).
  3. **Before-and-After Outcome Calculator:** Structured inputs for Baseline Metric, New Metric, Unit (hours, %, ms, $), and Sample Size/Caveat—automatically computing percentage delta and generating an honest, caveated Markdown table.
  4. **Mini-ADR Trade-Off Builder:** Three guided fields (*Decision Made*, *Alternative Rejected & Why*, *What Broke in Version 1*) that score the user's **Demonstration Maturity Level (1–5)** in real time based on how many of the Five Layers are populated.
  5. **One-Click Export Suite:** Copy formatted `README.md` Proof Section, download printable Teleprompter Cue Card (`.md`/`.pdf`), or export a structured JSON snapshot for the user's personal portfolio site.
- **Visual & Accessibility Standards:** Built in the book's unified palette (`#0F1E36`, `#0D9488`, `#D97706`, `#E05A47`, `#475569`, `#FAF8F5`), zero backend storage required (100% client-side privacy so users can draft safely), full keyboard navigation, and WCAG AA contrast compliance.

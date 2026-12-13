# Appendix M: Project Case Study Template

*Turn raw projects and confidential workplace wins into transparent, seven-part proof artifacts showcasing human judgment, measurable outcomes, and NDA-safe architectural clarity.*

| Field | Details |
|---|---|
| **Linked Chapters** | Chapters 26, 27, 29 |
| **Capability Stack Layers** | L2: AI Orchestration · L3: Cognitive Depth · L4: Human Judgment |
| **Opportunity Flywheel Stages** | 2. Think Critically · 3. Build · 4. Demonstrate |
| **Estimated Completion Time** | 60–90 minutes per flagship case study; 30 minutes for NDA-Safe review |
| **Recommended Cadence** | Publish 1 high-signal case study per quarter (3–4 flagship studies/year) |

![Seven-Section High-Signal Project Case Study Skeleton paired with NDA-Safe Anonymization and Synthetic Mirror Rules](./diagram.svg)
*Figure M.1 — The 7-Section High-Signal Case Study Skeleton & NDA-Safe Synthetic Mirror Shield: proving capability with transparent AI–human boundaries and zero confidential leaks.*

---

## Why This Tool Matters

In Chapters 26, 27, and 29, we saw why vague resume claims have lost credibility. According to the **Greenhouse Future of Hiring Report** (November 2026), **81%** of employers have caught candidates fabricating skills or gaming AI screeners. Simultaneously, the **2026 Edelman–LinkedIn B2B Thought Leadership Impact Report** (November 2026) found that **56%** of decision-makers cite *showing a clear understanding of real-world problems* as the #1 trust builder—four times higher than capability boasts (**14%**)—while **48%** of employers expect to rely on work samples through 2030 (**World Economic Forum, 2025**).

A structured case study bridges that gap cleanly. Instead of claiming *"improved operations with AI,"* it walks reviewers through the messy baseline, rejected choices, exact AI–human boundaries, measured outcomes, and v1 post-mortem lessons. For corporate professionals under NDAs, the **Anonymization & Synthetic Mirror Rules** below let you demonstrate real mastery ethically with zero proprietary leakage.

---

## How to Use It by Audience

- **College Students:** Convert one capstone, lab investigation, or campus operations build into a 7-section case study on your owned hub (Appendix K). Emphasize **Section 2 (Baseline)** and **Section 6 (Post-Mortem)** to prove disciplined measurement and self-correction.
- **Job Seekers & Career Switchers:** Use **Section 1 (Context)** and **Section 4 (AI–Human Split)** to show transferable domain judgment catching edge cases that naive automation missed; pair with a 3-minute demo (Appendix N).
- **Experienced Professionals:** Apply all six **NDA-Safe Anonymization & Synthetic Mirror Rules** before drafting. Abstract employer context, use relative ratios or synthetic datasets, and spotlight architectural reasoning rather than proprietary figures.

---

## Copy-Paste Fillable Worksheet: 7-Section Case Study & NDA-Safe Shield

Copy this template into Notion, Obsidian, Google Docs, or your website's `/portfolio` folder. Aim for **800–1,200 crisp words** plus one diagram and one Before/After table.

### Part 1: The 7-Section High-Signal Case Study Skeleton

| Section | Core Question Answered | Fill-In Prompts | Done? |
|---|---|---|---|
| **1. Context & Problem** | *Who hurt, and why did it matter?* | **Stakeholder:** `______________________________`<br>**Concrete Bottleneck:** `_____________________`<br>**Constraints (cost/compliance/time):** `_____` | [ ] |
| **2. Baseline Before-State** | *What was the measured starting reality?* | **Baseline Metric(s):** `______________________`<br>**Sample Size / Window:** `____________________`<br>**Sanitized Before Visual:** `_________________` | [ ] |
| **3. Architecture & Decisions** | *How did you design it, and what did you reject?* | **System Flow:** `_____________________________`<br>**Decision 1 & Rejected Option:** `___________`<br>**Decision 2 & Rejected Option:** `___________` | [ ] |
| **4. AI–Human Split** | *Where did AI assist vs. human judgment lead?* | **AI Handled (L1–L2):** `_____________________`<br>**Human Owned / Overrode (L3–L4):** `_________`<br>**Verification Gate:** `_______________________` | [ ] |
| **5. Quantified After-State** | *What measurably changed, within what scope?* | **Before → After Table:** `___________________`<br>**Measurement Period & Caveats:** `___________` | [ ] |
| **6. Honest Trade-Offs & Post-Mortem** | *What broke in v1, and what limits remain?* | **v1 Failure Mode Caught:** `_________________`<br>**Accepted Trade-Off:** `______________________`<br>**Next v2 Improvement:** `____________________` | [ ] |
| **7. Reusable Artifact** | *What can readers inspect or reuse today?* | **Public Asset Link (repo/CSV/rubric):** `____`<br>**2-Min Reuse Note:** `_______________________` | [ ] |

### Part 2: NDA-Safe Anonymization & Synthetic Mirror Rules (Corporate Workers)

Run every workplace-inspired study through these **six non-negotiable gates**:

- [ ] **Rule 1 — Strip Identifying Metadata:** Remove employer/client names (unless approved in writing), internal codenames, handles, URLs, and proprietary UI screenshots. Use neutral descriptors (*"a regional healthcare network"*).
- [ ] **Rule 2 — Zero Proprietary Code, Schemas, or Prompts:** Never copy internal code, database schemas, confidential prompts, or pricing logic. Document only generalized, industry-standard patterns.
- [ ] **Rule 3 — Use Relative Ratios & Ranges:** When raw revenue or volume is confidential, report verified relative impact (*"cut weekly reconciliation ~65%, from ~6 hrs to ~2 hrs across a 4-person team"*).
- [ ] **Rule 4 — Build a "Synthetic Mirror" (Gold Standard):** Recreate the **same architectural pattern** in a personal repo on personal hardware using **100% public or synthetically generated dummy data**. Reviewers inspect real working code with zero IP overlap.
- [ ] **Rule 5 — Respect Employment & IP Policies:** Build off-hours on personal devices and follow employer open-source/communications rules. When uncertain, ask Legal/Comms—or keep sensitive detail for private live interviews while publishing only the generalized framework.
- [ ] **Rule 6 — The "Front-Page Manager" Test:** If your manager, CISO, and general counsel read this tomorrow, would they be proud and 100% comfortable? If any doubt lingers, abstract further.

---

## Worked Example: Priya's NDA-Safe Case Study (Synthetic Mirror)

*Context:* **Priya**, a financial operations manager at a regulated enterprise, built a personal **Synthetic Mirror** using 500 synthetically generated vendor invoices—zero employer ERP data.

- **1. Context & Problem:** Mid-market AP teams lose hours triaging mismatched PO invoices, especially ambiguous tax variances where rigid rules trigger false alarms.
- **2. Baseline Before-State:** On a 500-invoice synthetic benchmark mirroring real error distributions, manual spreadsheet review took **4.2 hours** with an **11% missed-exception rate**.
- **3. Architecture & Decisions:** Built a deterministic Python validation layer first (exact PO/amount/duplicate checks), routing *only* ambiguous free-text notes to a structured LLM classifier. Rejected an "all-LLM agent" pipeline because arithmetic errors break auditability.
- **4. AI–Human Split:** **AI** clustered messy vendor notes into 5 exception tags; **Human Judgment** wrote all deterministic accounting rules, set a `<0.85` confidence auto-escalation threshold, and audited 100% of high-dollar flags.
- **5. Quantified After-State:** Benchmark triage dropped **68%** (4.2 hrs → 1.3 hrs); caught-exception accuracy rose from **89% to 98.4%** across the 500-invoice synthetic set.
- **6. Honest Trade-Offs & Post-Mortem:** v1 misclassified multi-currency credit memos when the parser stripped minus signs—fixed via explicit schema tests. Remaining limit: requires human recalibration when tax rules change.
- **7. Reusable Artifact:** Public Synthetic Mirror GitHub repo with synthetic CSV generator, deterministic ruleset, evaluation script, and 1-page AP Triage Rubric.

---

## Two Ethical AI Co-Intelligence Prompts

### Prompt 1: Skeptical Director Rigor Audit (L3 + L4)
> "Act as a skeptical hiring director reviewing my draft 7-section case study: `[paste draft]`. Flag: (1) any claim missing a baseline, sample size, or caveat, (2) whether my AI–Human Split clearly shows what *I* verified versus what AI drafted, and (3) one deeper trade-off or failure mode to strengthen realism."

### Prompt 2: NDA-Safe Confidentiality Scrub (L4 + L5)
> "Review my draft case study strictly as a security and legal reviewer checking for accidental confidentiality leaks: `[paste already-sanitized draft]`. Flag any phrase that could indirectly identify an employer, client, internal schema, or sensitive commercial metric, and suggest safer generalized or Synthetic Mirror phrasing."

---

## Future Website Interactive Tool Spec

- **Tool Name:** 7-Section Case Study & Synthetic Mirror Builder
- **Tool Type:** `project-case-study-builder`
- **User Inputs:** Guided 7-section structured form (Baseline/After metrics, Rejected Decisions, AI–Human Split, v1 Post-Mortem) plus Corporate/NDA-Safe Mode toggle activating the 6-rule Confidentiality checklist.
- **Computed Outputs:** Evidence Rigor Score (`0–100`), auto-formatted Before/After Impact Card, AI–Human Boundary Table, and Pre-Publish Confidentiality Red-Flag Report.
- **Export Formats:** Clean Markdown for personal hubs/GitHub, executive 2-page PDF case study, and JSON archive.

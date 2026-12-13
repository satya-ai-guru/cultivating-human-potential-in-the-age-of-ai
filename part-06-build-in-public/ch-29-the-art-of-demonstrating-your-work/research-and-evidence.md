# Chapter 29 Research & Evidence Dossier: The Art of Demonstrating Your Work

**Part VI:** Build in Public: Making Your Capabilities Visible  
**Author:** Satya Gunampalli  
**Scope:** Verified 2024–2026 empirical evidence on AI-driven output inflation, decision-maker trust signals, skills-based work verification, verbatim attributed practitioner quotes, three multi-disciplinary case vignettes, and source bibliography.

---

## 1. Core Thesis & Empirical Landscape (2024–2026)

When AI agents can generate thousands of lines of code, polished decks, and keyword-stuffed resumes on command, **raw output volume loses its signaling power**. Trust migrates from *telling* (credentials, adjectives, unverified code dumps) to *showing* (live working prototypes, concise explanatory videos, quantified before-and-after transformations, reproducible documentation, and candid trade-off analysis).

### Verified Empirical Evidence Table

| Source & Date | Verified Finding | Strategic Implication for Chapter 29 |
| :--- | :--- | :--- |
| **GitHub Octoverse 2026** (October 28, 2026) | **34.3 billion commits**, **17.9 billion pushes**, and **1.3 billion merged pull requests** in 12 months across **225 million+ developers**—more code pushed than in the prior two years combined. | Code volume alone has become commoditized noise; simply linking a busy GitHub contribution graph no longer proves architectural ownership or engineering judgment. |
| **GitHub Octoverse 2026** (October 28, 2026) | **Over 40% of GitHub pull requests** in September 2026 started as an AI agent's draft (up sharply from **17%** in March 2026); repositories with agent configuration files averaged **8× as many commits**. | When agents draft over two-fifths of pull requests, human differentiation lives in *explaining* architecture, verification boundaries, trade-offs, and live system behavior. |
| **Edelman–LinkedIn B2B Thought Leadership Impact Report (2026)** (November 2026) | **56%** of decision-makers cite *showing a clear understanding of their real-world challenges* as the #1 trust builder—compared with only **14%** who cite product or feature boasts (a 4× trust gap). | Demonstrations that open with a real human bottleneck and a messy "Before" baseline build four times more credibility than self-congratulatory feature lists. |
| **Edelman–LinkedIn B2B Thought Leadership Impact Report (2024–2025 Baselines)** | **73%** of decision-makers (2024 baseline) and **64%** of "hidden buyers" (2025) trust substantive proof of competence far more than traditional promotional or marketing collateral. | Decision-makers evaluate candidates, consultants, and peers silently before ever making contact; public working demos and documented case studies persuade the room you aren't yet in. |
| **Greenhouse Future of Hiring Report** (November 2026) | **81%** of employers have already caught candidates fabricating skills or gaming AI screeners. | Because claim inflation has eroded resume trust, verifiable live walkthroughs, reproducible repos, and honest post-mortems act as immediate authenticity filters. |
| **NACE Job Outlook 2026** (2026) | **70%** of employers now use **skills-based hiring** for entry-level hires. | College students and recent graduates win by converting static class labs and capstones into inspectable demos, READMEs, and 3-minute walkthroughs rather than relying on GPA or coursework titles alone. |
| **World Economic Forum (WEF) Future of Jobs Report 2025** (2025) | **48%** of employers expect to use **work samples and skills assessments** through 2030. | Building the habit of demonstrating work publicly prepares practitioners directly for the dominant evaluation model of the next half-decade. |

---

## 2. Verified Verbatim Quotes (Attributed & Fact-Checked)

Every quote below is verified verbatim from its primary publication or recorded transcript:

1. **Austin Kleon** (*Show Your Work!: 10 Ways to Share Your Creativity and Get Discovered*, Workman Publishing, 2014):
   - *"Think process, not product."*
   - *"Teach what you know."*
   - *"Share something small every day."*
   - **Chapter relevance:** Reframes demonstration from intimidating self-promotion into generous documentation of works-in-progress, micro-lessons, and transparent craft.

2. **Kent C. Dodds** (*Chats with Kent*, Episode 01/12 with Shawn Wang, 2019):
   - *"Write the blog post for the thing that you were learning last week that you wish existed when you were trying to learn it."*
   - **Chapter relevance:** Dissolves impostor syndrome for students and career switchers—you do not need twenty years of seniority to create a deeply valuable walkthrough; being one step ahead makes your explanation clearer and more empathetic.

3. **Shawn "swyx" Wang** (*Learn in Public* / *Chats with Kent*, Episode 01/12, 2019):
   - *"You can learn so much on the internet for the low, low price of your ego."*
   - **Chapter relevance:** Anchors the humility ethos—sharing a working prototype, an Architecture Decision Record, and what broke in Version 1 invites constructive correction that accelerates mastery far faster than polishing in secret.

---

## 3. Three Detailed Practitioner Case Vignettes

*Note: These composite practitioner case vignettes synthesize observed patterns across university engineering capstones, enterprise SRE/analytics teams, and business operations workflows.*

### Vignette 1: The College Mechanical & Industrial Engineering Student (3-Minute Before-and-After Workflow Demo)
- **Profile:** **Arjun**, a junior mechanical and industrial engineering student applying for summer manufacturing-systems internships with zero prior corporate internships.
- **The Initial Trap ("Telling"):** His resume listed *"Proficient in Python, CAD, Lean Six Sigma, and simulation modeling."* Across forty applications, he received zero callbacks—his coursework sounded indistinguishable from hundreds of peers.
- **The Demonstration Shift ("Showing"):** Instead of burying his campus machine-shop scheduling lab inside a PDF grade report, Arjun converted it into a five-layer public demonstration:
  1. **Before Baseline:** Recorded 20 seconds of the real campus shop's whiteboard-and-spreadsheet job queue, where manual CNC changeover sequencing caused 19% spindle idle time across a 14-job weekly test set.
  2. **Working Prototype:** Built a clean Python/Streamlit scheduling sandbox using open synthetic shop-floor data so any reviewer could upload a CSV of parts and toggle changeover weights live.
  3. **3-Minute Video Walkthrough:** Recorded a single 2-minute-52-second screen-and-voice video following the 6-beat storyboard—opening with the idle-time bottleneck, running a real 14-job CSV live, and zooming into the bottleneck shift.
  4. **Documentation & Trade-Offs:** Published a concise GitHub README with one Mermaid data-flow diagram and a short section explaining why he rejected a black-box neural optimizer in favor of an explainable heuristic rule engine that shop machinists could override when rush repairs arrived.
  5. **Quantified Outcome:** Simulated idle time dropped from **19.2% to 11.4%** (**40.6% relative reduction**, reclaiming ~3.1 hours per 40-hour shop week) across the 14-job benchmark, with explicit caveats about untested tooling wear.
- **Result:** Arjun attached the 3-minute walkthrough link and live sandbox to three targeted outreach notes to plant engineering managers. Two responded within 72 hours; during his technical screen, the manager spent twenty minutes testing edge cases inside Arjun's live app and offered him a summer Process Engineering internship.

### Vignette 2: The Mid-Career SRE & Data Analyst (Architecture Decision Record + Live Sandbox Walkthrough)
- **Profile:** **Elena**, a nine-year Site Reliability Engineer and observability data analyst aiming to transition from firefighting tickets into a Principal Reliability Architect role.
- **The Initial Trap ("Telling"):** Her promotion packets and external profiles relied on high-level slide decks claiming *"Improved incident response and reduced alert fatigue across distributed microservices."* Senior staff engineers remained unconvinced because slides hide operational edge cases—and because AI tools can now draft generic Terraform and alert rules effortlessly.
- **The Demonstration Shift ("Showing"):** Stripping out all proprietary employer data, Elena built an open-source **Synthetic Incident Triage Sandbox** using realistic generated OpenTelemetry logs and paired it with a rigorous **Architecture Decision Record (`ADR-004`)**:
  1. **Live Working Sandbox:** Deployed a containerized local demo (`docker compose up`) plus a hosted read-only telemetry dashboard where visitors could replay a simulated database connection-pool cascade.
  2. **Honest Trade-Off Log (ADR):** Explicitly documented three options considered for alert deduplication—pure LLM log summarization (rejected due to latency spikes and hallucinated root causes during noisy outages), rigid static thresholds (rejected due to seasonal false positives), and a deterministic dependency-graph correlator paired with bounded AI runbook drafting (selected).
  3. **What Broke in Version 1:** Candidly walked through how her first correlation window (`60 seconds`) accidentally merged two unrelated payment timeouts, forcing her to introduce service-topology grouping and a `15-second` sliding window.
  4. **Quantified Before-and-After (Synthetic Replay Benchmark):** Across 50 replayed multi-service outage scenarios, noisy pages dropped from **42 alerts per incident to 3 grouped root-cause alerts (-93%)**, and median time-to-initial-triage fell from **24 minutes to 6.5 minutes (-73%)**.
  5. **3-Minute Architectural Walkthrough:** Recorded a calm 3-minute terminal-and-architecture tour showing the replay failing, the deduplicator firing, and the exact trade-offs in `ADR-004`.
- **Result:** Shared on her personal site and LinkedIn, the walkthrough attracted substantive comments from two principal SREs at cloud-infrastructure firms. One invited her to present the pattern to his reliability guild, which led directly to a Staff Reliability Architect offer—skipping the initial take-home coding screen because her live repo and ADR already answered every architectural question.

### Vignette 3: The Non-Technical Marketing & Operations Specialist (Messy Spreadsheet to Quantified Case Study)
- **Profile:** **Camila**, a six-year regional marketing and events operations coordinator pivoting toward Revenue Operations (RevOps) without a computer science degree.
- **The Initial Trap ("Telling"):** Camila feared she had "nothing to put on GitHub" because she was not a software engineer. Her resume merely listed *"Managed webinar leads, CRM uploads, and campaign reporting."*
- **The Demonstration Shift ("Showing"):** Applying **The Five-Layer Proof Demonstration Stack** to an everyday business bottleneck—reconciling messy post-event attendee exports from four registration platforms before handing leads to sales—Camila built a clean, non-code-heavy demonstration using sanitized mock data:
  1. **Before State:** Screenshotted the real pain—four inconsistent CSV formats with broken phone formatting, duplicate emails, and missing UTM attribution that previously took **5.5 hours every Monday** to clean manually and still leaked **~12% duplicate or misrouted leads**.
  2. **Working Prototype:** Built a transparent no-code/low-code pipeline (Airtable + Make automation + structured AI normalization step with deterministic validation rules) that anyone could copy via a public template link.
  3. **Quantified Before-and-After Case Study:** Published a crisp 900-word visual case study documenting the shift across 12 weekly event batches (sanitized benchmark): weekly prep fell from **5.5 hours to 28 minutes (-91.5%)**, CRM duplicate rate fell from **12.4% to 0.9%**, and speed-to-first-sales-follow-up improved from **38 hours to under 2 hours**.
  4. **Decisions, Guardrails & Lessons Learned:** Explained why she placed a **human approval checkpoint** before auto-merging enterprise domain accounts (after Version 1 mistakenly merged two regional subsidiaries sharing a parent email domain) and why she constrained AI strictly to company-name normalization rather than lead-scoring judgment.
  5. **2-Minute-45-Second Walkthrough Video:** Showed a messy mock CSV dropping into the intake folder and emerging cleanly validated in the CRM table in real time.
- **Result:** Camila's case study became the centerpiece of her personal portfolio hub (built in Chapter 28). A VP of Growth Operations told her during her final interview: *"Half our applicants claim they 'optimize funnels'—you were the only person who showed me a live duplicate-handling guardrail and told me where Version 1 went wrong."* She secured a RevOps Manager role with a 28% compensation increase.

---

## 4. Verified Source Bibliography

1. **GitHub Octoverse 2026** (October 28, 2026): *Octoverse: Commits and pushes reach new highs in 2026 as developers build with agents.*  
   - Primary blog report: https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/  
   - Secondary coverage & synthesis: https://smartters.in/blog/octoverse-2026-tech-stack  
   - Developer summary: https://daily.dev/posts/JvQCxzJkc
2. **Edelman & LinkedIn (November 2026)**: *2026 B2B Thought Leadership Impact Report* (plus 2024–2025 longitudinal baselines).  
   - Primary report: https://www.edelman.com/expertise/Business-Marketing/2026-b2b-thought-leadership-report  
   - Statistical summary: https://meetsona.ai/blog/thought-leadership-statistics/
3. **Greenhouse (November 2026)**: *Nine in Ten Employers Believe They've Turned Away Real Candidates as AI Floods Job Applications* (Future of Hiring Report).  
   - Primary release: https://www.greenhouse.com/newsroom/nine-in-ten-employers-believe-theyve-turned-away-real-candidates-as-ai-floods-job-applications
4. **National Association of Colleges and Employers (NACE, 2026)**: *Job Outlook 2026* (70% of employers using skills-based hiring for entry-level hires).
5. **World Economic Forum (WEF, 2025)**: *The Future of Jobs Report 2025* (48% of employers expecting to use work samples and skills assessments through 2030).
6. **Austin Kleon (2014)**: *Show Your Work!: 10 Ways to Share Your Creativity and Get Discovered*, Workman Publishing.
7. **Kent C. Dodds & Shawn "swyx" Wang (2019)**: *You Can Learn a Lot for the Low Price of Your Ego* (*Chats with Kent*, Season 1, Episode 12; *Learn in Public*).  
   - Primary transcript & audio page: https://kentcdodds.com/chats/01/12/you-can-learn-a-lot-for-the-low-price-of-your-ego-with-shawn-wang

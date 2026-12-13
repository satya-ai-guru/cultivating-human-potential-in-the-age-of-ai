# Chapter 19 Research & Evidence Dossier

**Chapter 19:** *The Art of Working With AI*  
**Part IV:** Becoming an AI-Amplified Individual  
**Book:** *Cultivating Human Potential in the Age of AI* by Satya Gunampalli

This research dossier compiles the verified empirical field experiments, practitioner frameworks, cognitive-science findings, verbatim quotations, applied case vignettes, and primary URL citations grounding Chapter 19.

---

## 1. Verified Evidence Summary Table

| # | Pillar / Theme | Source & Year | Verified Core Finding / Principle | Application in Chapter 19 |
|---|---|---|---|---|
| 1 | **Context Engineering Over Prompt Engineering** | Tobi Lütke, CEO of Shopify (June 19, 2025) | Named **context engineering** as the true core skill of working with LLMs: *"The art of providing all the context for the task to be plausibly solvable by an LLM."* | Chapter epigraph, Section 1 conceptual anchor, and SVG Diagram 1 footer. |
| 2 | **LLM-as-OS & Working Memory Curation** | Andrej Karpathy (June 2025; synthesized via LangChain, July 2025) | Defined context engineering as *"the delicate art and science of filling the context window with just the right information for the next step,"* framing the LLM as **CPU** and the context window as **finite RAM**. | Section 1 mental model, SVG Diagram 1 (*The 5-Element Context Engineering Stack*), and Mermaid Diagram 1. |
| 3 | **Attention Budget & Context Rot** | Anthropic Applied AI Team, *Effective Context Engineering for AI Agents* (Sept 29, 2025) | Formalized context engineering as *"the natural evolution of prompt engineering"*—curating five context inputs (system prompt, user input, conversation history, tool results, retrieved knowledge) against a finite **attention budget** where bloated context triggers **context rot**. | Section 1 architecture, SVG Diagram 1 (Right Panel), and context-reset habit in Sections 4–5. |
| 4 | **The Jagged Technological Frontier (Centaurs vs. Cyborgs)** | Fabrizio Dell'Acqua, Edward McFowland III, Ethan Mollick, Hila Lifshitz-Assaf, Karim R. Lakhani et al. (HBS / BCG, *Organization Science*, March 2026) | Randomized field experiment with **758 BCG consultants across 18 realistic tasks**: inside the frontier, AI drove **+12.2% more tasks**, **25.1% faster** speed, and **+40% higher quality**; outside the frontier, blind adoption caused a **−19 percentage point** accuracy drop. Identified **Centaur** (strategic delegation) and **Cyborg** (continuous integration) styles. | Section 2 empirical core, SVG Diagram 2 (*6-Stage Co-Intelligence Loop*), Mermaid Diagram 2, and David's case study. |
| 5 | **The Cybernetic Teammate & Silo Breakdown** | Fabrizio Dell'Acqua, Charles Ayoubi, Hila Lifshitz-Assaf, Raffaella Sadun, Ethan Mollick, Karim R. Lakhani et al. (HBS / P&G, Working Paper 25-043, 2025 / *Organization Science*, 2026) | Field experiment with **776 Procter & Gamble professionals**: individuals collaborating with AI matched the performance of **two-person non-AI teams**, broke down **R&D vs. Commercial silos**, and lifted idea generation—while human judgment retained decisive value in evaluative selection. | Section 2 benchmark, SVG Diagram 2 anchor bar, and five-domain collaboration framework. |
| 6 | **Four Rules of Co-Intelligence** | Ethan Mollick, *Co-Intelligence: Living and Working with AI* (Portfolio/Penguin, 2024) | Articulated four durable collaborative principles: (1) *Always invite AI to the table*; (2) *Be the human in the loop*; (3) *Treat AI like a person (but tell it what kind of person to be)*; (4) *Assume this is the worst AI you will ever use*. | Section 2 collaborative posture and Section 4 iterative studio ethos. |
| 7 | **Unengaged Trust Erodes Critical Scrutiny** | Hao-Ping (Hank) Lee, Advait Sarkar, Lev Tankelevitch, Ian Drosos, Sean Rintel, Richard Banks, Nicholas Wilson (Microsoft Research & Carnegie Mellon University, ACM CHI 2025) | Survey of knowledge workers demonstrated that higher unengaged confidence/trust in generative AI significantly reduces critical thinking effort (**`β = −0.69`**), whereas domain self-confidence strengthens critical verification. | Section 2 warning, Section 4 4-Gate Review Reflex, SVG Diagram 2 (Stage 4), and Mermaid Diagram 3. |

---

## 2. Deep Source Analyses

### 2.1 Tobi Lütke & Andrej Karpathy — The Shift From Prompting to Context Engineering (June 2025)
In June 2025, an industry-wide mental-model reset unfolded within a single week. On June 19, 2025, Shopify CEO **Tobi Lütke** argued that *"prompt engineering"* misleads people into thinking success comes from clever wordsmithing rather than information design, favoring **context engineering**—providing all the context required for a task to be plausibly solvable. Six days later, former Tesla AI Director and OpenAI co-founder **Andrej Karpathy** seconded the term, defining it as filling the context window with *"just the right information for the next step."*

Karpathy's **LLM-as-OS** analogy clarifies why lazy one-line prompts fail: the LLM functions like a **CPU** (stateless reasoning processor) and its context window functions like **finite RAM** (working memory). No matter how elegantly a command is phrased, the processor cannot compute accurately if the right files, constraints, schemas, and examples are missing from working memory—or if working memory is choked with irrelevant noise.

### 2.2 Anthropic Applied AI Team — *Effective Context Engineering for AI Agents* (September 29, 2025)
Anthropic formalized this practitioner insight into an engineering discipline, calling context engineering *"the natural evolution of prompt engineering."* Every token supplied to a model—across **system prompt, user input, conversation history, tool results, and retrieved knowledge**—competes for a finite **attention budget**. Because transformer attention pairs tokens across sequence length, overly long or cluttered histories induce **context rot**: recall and reasoning precision degrade steadily well before the theoretical maximum window is exhausted. Anthropic recommends three practical remedies that map directly to everyday human-AI work:
1. **High-signal curation:** Supply *"the smallest set of high-signal tokens that maximize the likelihood of your desired outcome."*
2. **Compaction:** Periodically summarize locked-in decisions and discard stale dead ends before starting a clean window.
3. **Structured decomposition & isolation:** Break complex multi-step tasks into scoped subtasks with clean contexts rather than running one bloated marathon thread.

### 2.3 Harvard Business School & BCG — *Navigating the Jagged Technological Frontier* (Dell'Acqua et al., *Organization Science*, March 2026)
Conducted with **758 management consultants at Boston Consulting Group** across **18 realistic consulting tasks**, this preregistered randomized field experiment established the foundational empirical map of human-AI knowledge work:
- **Inside the frontier:** Consultants with AI completed **12.2% more tasks**, finished **25.1% faster**, and delivered outputs scored **40% higher in quality** by human evaluators—with lower-baseline performers gaining the largest uplift.
- **Outside the frontier:** On a strategic diagnostic intentionally designed beyond the model's reliable synthesis boundary, consultants who blindly followed AI's persuasive but erroneous recommendation scored **19 percentage points lower** than peers without AI.
- **Two winning human operating modes:** Top collaborators did not treat AI uniformly. **Centaurs** divided labor cleanly across the frontier (human framing and verification; AI subtask execution), while **Cyborgs** integrated AI continuously inside each subtask with active, real-time human steering.

### 2.4 Harvard Business School & P&G — *The Cybernetic Teammate* (Dell'Acqua, Ayoubi, Lifshitz-Assaf, Sadun, Mollick, Lakhani, 2025/2026)
In a field experiment involving **776 R&D and commercial professionals at Procter & Gamble** solving real product-innovation challenges, researchers compared solo humans, two-person human teams, solo humans with AI, and two-person teams with AI:
- **Individual amplification:** Solo professionals working with AI matched the performance of **two-person teams working without AI**.
- **Cross-functional silo busting:** AI enabled R&D scientists to produce commercially grounded solutions and commercial managers to craft technically viable concepts—bridging traditional functional divides.
- **Complementary human advantage:** Decomposing the innovation funnel showed that while AI lifts idea generation upward, **human judgment retains decisive value in evaluative selection**—aligning directly with **Capability Stack Level 2 + Level 4**.

### 2.5 Ethan Mollick — *Co-Intelligence: Living and Working with AI* (2024)
Wharton professor **Ethan Mollick** translated experimental findings into four accessible rules for everyday practitioners: (1) *Always invite AI to the table* (map the jagged frontier through hands-on experimentation); (2) *Be the human in the loop* (own truth, ethics, and taste); (3) *Treat AI like a person, but tell it what kind of person to be* (supply explicit persona, audience, and context); and (4) *Assume this is the worst AI you will ever use* (invest in durable collaborative judgment rather than fragile syntax tricks).

### 2.6 Microsoft Research & Carnegie Mellon University — *The Impact of Generative AI on Critical Thinking* (Lee et al., ACM CHI 2025)
Surveying **319 knowledge workers** across **936 real-world generative AI work episodes**, Microsoft Research and CMU quantified the hidden danger of fluent AI outputs: higher **unengaged confidence/trust in AI** predicted significantly lower self-reported critical thinking effort (**`β = −0.69`**). Conversely, higher confidence in one's *own* domain expertise predicted *stronger* critical engagement and verification. The takeaway for Chapter 19 is unmistakable: **validation and adversarial review must be designed into the workflow, never left to willpower.**

---

## 3. Verified Verbatim Quotes (6 Exact Citations)

1. **Tobi Lütke — Defining Context Engineering (June 19, 2025):**  
   > *"I much prefer the term 'context engineering' over 'prompt engineering'. It describes the core skill much better. The art of providing all the context for the task to be plausibly solvable by an LLM."*  
   **Source:** Tobi Lütke (CEO of Shopify), public post on X (`@tobi`), June 19, 2025.

2. **Andrej Karpathy — Context Window as Working Memory (June 2025):**  
   > *"Context engineering is the delicate art and science of filling the context window with just the right information for the next step."*  
   **Source:** Andrej Karpathy, public post on X (`@karpathy`), June 25, 2025; cited in LangChain, *Context Engineering for Agents* (July 2, 2025).

3. **Anthropic Applied AI Team — High-Signal Context Curation (September 29, 2025):**  
   > *"Context engineering is the art and science of curating what will go into the limited context window from that constantly evolving universe of possible information."*  
   **Source:** Anthropic Applied AI Team, *Effective Context Engineering for AI Agents*, https://www.anthropic.com/research/effective-context-engineering-for-ai-agents (September 29, 2025).

4. **Fabrizio Dell'Acqua et al. — The Jagged Technological Frontier (March 2026):**  
   > *"Our research suggests that this feature of LLMs as used by humans creates a 'jagged frontier,' where tasks that appear to be of similar difficulty are performed better or worse by humans using AI."*  
   **Source:** Fabrizio Dell'Acqua, Edward McFowland III, Ethan Mollick, Hila Lifshitz-Assaf, Katherine Kellogg, Saran Rajendran, Lisa Krayer, François Candelon, and Karim R. Lakhani, *Navigating the Jagged Technological Frontier: Field Experimental Evidence of the Effects of Artificial Intelligence on Knowledge Worker Productivity and Quality*, *Organization Science* (March 2026).

5. **Fabrizio Dell'Acqua, Charles Ayoubi, Hila Lifshitz-Assaf, Raffaella Sadun, Ethan Mollick & Karim R. Lakhani — Human Evaluative Judgment (2026):**  
   > *"AI primarily enhances the quality of generated ideas, shifting the distribution of creative output upward, whereas human judgment retains value in evaluative selection."*  
   **Source:** *The Cybernetic Teammate: A Field Experiment on Generative AI and Teamwork*, *Organization Science* (June 2026), DOI `10.1287/orsc.2025.20702`.

6. **Ethan Mollick — Why Humans Must Stay in the Loop (2024):**  
   > *"The AI is better than a lot of people in a lot of jobs, but not at their whole job, right? And so, whatever you're best at, you're almost certainly better than the AI is."*  
   **Source:** Ethan Mollick, *Co-Intelligence: An AI Masterclass with Ethan Mollick*, Stanford Graduate School of Business Insights (June 11, 2024), https://www.gsb.stanford.edu/insights/co-intelligence-ai-masterclass-ethan-mollick.

---

## 4. Applied Case Vignettes (Aligned With Chapter 19)

### Vignette A: Rohan — College Student Moving From One-Line Prompts to 5-Element Context Briefs (Research & Coding)
- **Before:** Pasted raw econometrics assignments into a single prompt, suffering fabricated academic citations and silent row-dropping bugs in generated Python regression code.
- **Transformation:** Decomposed the project into source-grounded synthesis → plain-English cleaning plan → modular code + unit checks. Enforced strict grounding guardrails (*"cite exact PDF page numbers only; flag missing data as NOT IN SOURCE"*) and operated in **Centaur mode**.
- **Outcome:** Eliminated hallucinations, cut debugging time in half, caught a genuine multicollinearity issue before submission, and mastered every line of code.

### Vignette B: Maya — Job Seeker Building a Reusable 4-Stage Career Workflow
- **Before:** Sent fifty generic AI-generated applications per week using one-shot resume/cover-letter prompts; received almost no callbacks because every draft sounded hollow and interchangeable.
- **Transformation:** Built a saved Markdown **Career Workflow Library**: (1) Company Context Brief extracting real bottlenecks from public filings and product changelogs, (2) Impact-Ledger authentic tailoring with strict anti-cliché rules, (3) adversarial VP mock interviews, and (4) post-interview template iteration (**Flywheel Stage 7: *Improve***).
- **Outcome:** Shifted to twelve deeply researched targets, earning four final-round interview loops and two strong RevOps offers.

### Vignette C: David — Marketing & Analytics Lead Running a 4-Round Centaur/Cyborg Studio Cadence
- **Before:** Team produced interchangeable one-shot campaign briefs and landing pages by pasting raw analytics exports into chat without decomposition or verification.
- **Transformation:** Installed a 4-round studio loop across research, analysis, writing, and design: Round 1 Centaur cohort analysis with explicit statistical caveats → Round 2 Cyborg multi-angle positioning rewrite → Round 3 wireframe & hierarchy critique with human designer → Round 4 fresh-window hostile-buyer audit (eliminating context rot).
- **Outcome:** Measurable lift in campaign conversion and sharp reduction in factual rework prior to launch.

---

## 5. Primary Source Bibliography (Verified URLs)

1. **Anthropic Applied AI Team (2025).** *Effective Context Engineering for AI Agents.* Anthropic Research (September 29, 2025). https://www.anthropic.com/research/effective-context-engineering-for-ai-agents
2. **LangChain (2025).** *Context Engineering for Agents* (synthesizing Andrej Karpathy's LLM-as-OS CPU/RAM model and context-curation strategies, July 2, 2025). https://www.langchain.com/blog/context-engineering-for-agents
3. **Dell'Acqua, F., McFowland III, E., Mollick, E., Lifshitz-Assaf, H., Kellogg, K., Rajendran, S., Krayer, L., Candelon, F., & Lakhani, K. R. (2026).** *Navigating the Jagged Technological Frontier: Field Experimental Evidence of the Effects of Artificial Intelligence on Knowledge Worker Productivity and Quality.* *Organization Science* (March 2026). DOI: https://pubsonline.informs.org/doi/10.1287/orsc.2025.21838 | HBS PDF: https://www.hbs.edu/ris/Publication%20Files/dell-acqua-et-al-2026-navigating-the-jagged-technological-frontier_5c589c8c-fbb5-458f-b285-c944746cd717.pdf
4. **Dell'Acqua, F., Ayoubi, C., Lifshitz-Assaf, H., Sadun, R., Mollick, E., & Lakhani, K. R. (2025/2026).** *The Cybernetic Teammate: A Field Experiment on Generative AI Reshaping Teamwork and Expertise.* Harvard Business School Working Paper No. 25-043 (March 2025) & *Organization Science* (June 2026). https://www.hbs.edu/faculty/Pages/item.aspx?num=67197 | DOI: https://pubsonline.informs.org/doi/10.1287/orsc.2025.20702 | HBS AI Institute Summary: https://aiinstitute.hbs.edu/the-cybernetic-teammate-how-ai-is-reshaping-collaboration-and-expertise-in-the-workplace/
5. **Lee, H.-P., Sarkar, A., Tankelevitch, L., Drosos, I., Rintel, S., Banks, R., & Wilson, N. (2025).** *The Impact of Generative AI on Critical Thinking: Self-Reported Reductions in Cognitive Effort and Confidence Effects From a Survey of Knowledge Workers.* ACM CHI 2025 (Microsoft Research & Carnegie Mellon University). https://www.microsoft.com/en-us/research/publication/the-impact-of-generative-ai-on-critical-thinking-self-reported-reductions-in-cognitive-effort-and-confidence-effects-from-a-survey-of-knowledge-workers/ | PDF: https://www.microsoft.com/en-us/research/wp-content/uploads/2025/01/lee_2025_ai_critical_thinking_survey.pdf
6. **Mollick, E. (2024).** *Co-Intelligence: Living and Working with AI.* Portfolio / Penguin Random House. Companion masterclass & four rules summary via Stanford Graduate School of Business Insights (June 11, 2024): https://www.gsb.stanford.edu/insights/co-intelligence-ai-masterclass-ethan-mollick
7. **Lütke, T. (June 19, 2025) & Karpathy, A. (June 25, 2025).** Foundational public statements defining *Context Engineering* over *Prompt Engineering*, archived and analyzed in *Context Engineering* community reference & *Context Engineering for Agents* (LangChain, 2025): https://www.langchain.com/blog/context-engineering-for-agents

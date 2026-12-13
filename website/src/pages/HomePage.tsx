import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, ChevronDown, ChevronUp, Compass, Layers } from 'lucide-react';
import { useBook } from '../context/BookContext';

interface PathwayItem {
  id: string;
  label: string;
  headline: string;
  description: string;
  ctaLabel: string;
  ctaRoute: string;
  steps: { ref: string; title: string; why: string; route: string }[];
}

const READER_PATHWAYS: PathwayItem[] = [
  {
    id: 'student',
    label: 'College Students',
    headline: 'Turn your degree into undeniable proof before graduation',
    description:
      'Move beyond passive lectures and memorization. Use AI as a Socratic study partner, convert semester projects into public case studies, and build a living portfolio that outshines generic resumes.',
    ctaLabel: 'Launch 90-Day Semester Sprint',
    ctaRoute: '/studio?tool=sprint',
    steps: [
      {
        ref: 'Ch. 33',
        title: 'Rethinking Education: Create, Not Just Consume',
        why: 'Avoid cognitive outsourcing and turn any class into a builder studio.',
        route: '/chapter/ch-33-rethinking-education-preparing-people-to-create-not',
      },
      {
        ref: 'Ch. 9 & Ch. 10',
        title: 'Curiosity & Critical Thinking With AI',
        why: 'Ask sharper questions and verify AI claims rather than memorizing outputs.',
        route: '/chapter/ch-09-curiosity-and-the-art-of-asking-better-questions',
      },
      {
        ref: 'Ch. 26',
        title: 'The Portfolio Career: Show What You Can Do',
        why: 'Transform coursework and labs into live demos and 3-minute walkthroughs.',
        route: '/chapter/ch-26-the-portfolio-career-show-what-you-can-actually-do',
      },
      {
        ref: 'Appendix L & N',
        title: 'GitHub Portfolio & 3-Min Demo Storyboard',
        why: 'Copy-paste checklists to ship your first employer-ready project.',
        route: '/appendix/appendix-l-github-portfolio-checklist',
      },
    ],
  },
  {
    id: 'seeker',
    label: 'Job Seekers & Switchers',
    headline: 'Escape the 291-applicant cold portal and become discoverable',
    description:
      'In an era where automated applications flood hiring queues, credibility comes from outcomes, warm relationships, ethical AI preparation, and a 1-page Company Problem Brief.',
    ctaLabel: 'Build Your Positioning & Problem Brief',
    ctaRoute: '/studio?tool=positioning',
    steps: [
      {
        ref: 'Ch. 23',
        title: 'The New Career Equation: Skills, Capabilities & Outcomes',
        why: 'Reframe your value beyond rigid job titles into measurable outcomes.',
        route: '/chapter/ch-23-the-new-career-equation-skills-capabilities-and-outcomes',
      },
      {
        ref: 'Ch. 24',
        title: 'Reinventing Yourself to Future Relevance',
        why: 'Run low-stakes "possible selves" experiments and counter experience or age bias.',
        route: '/chapter/ch-24-reinventing-yourself-from-existing-expertise-to-future',
      },
      {
        ref: 'Ch. 27',
        title: 'Getting Hired: Discoverable, Credible & Memorable',
        why: 'Shift from 291:1 cold applications to 10:1 warm referrals and live portfolio proof.',
        route: '/chapter/ch-27-getting-hired-becoming-discoverable-credible-and',
      },
      {
        ref: 'Appendix Q',
        title: 'Interview Storytelling & Evidence Framework',
        why: 'Prepare S.T.A.R.L. proof stories and a 1-Page Company Problem Brief.',
        route: '/appendix/appendix-q-interview-storytelling-and-evidence-framework',
      },
    ],
  },
  {
    id: 'professional',
    label: 'Mid-Career Professionals',
    headline: 'Pair decades of domain judgment with AI orchestration',
    description:
      'Your hard-won institutional judgment, taste, and relationships are appreciating assets. Learn to orchestrate AI workflows, build reusable intellectual assets, and ship in public.',
    ctaLabel: 'Take the 6-Axis Capability Assessment',
    ctaRoute: '/studio?tool=assessment',
    steps: [
      {
        ref: 'Ch. 6 & Ch. 7',
        title: 'Taste & Judgment When There Is No Perfect Answer',
        why: 'Sharpen the human discernment machines cannot replicate.',
        route: '/chapter/ch-07-judgment-making-decisions-when-there-is-no-perfect',
      },
      {
        ref: 'Ch. 20 & Ch. 22',
        title: 'From AI User to Orchestrator & Personal AI OS',
        why: 'Design a calm 5-module operating system without subscription bloat.',
        route: '/chapter/ch-22-personal-productivity-and-the-one-person-enterprise',
      },
      {
        ref: 'Ch. 28 & Ch. 30',
        title: 'Owned Digital Hub & Genuine Thought Leadership',
        why: 'Publish original frameworks that survive AI summarization and avoid slop.',
        route: '/chapter/ch-30-thought-leadership-develop-and-share-your-ideas',
      },
      {
        ref: 'Ch. 38 & Appendix S',
        title: 'Lifelong Growth OS & Monthly Capability Review',
        why: 'Install a 60-minute monthly review that compounds for decades.',
        route: '/chapter/ch-38-build-your-personal-operating-system-for-lifelong-growth',
      },
    ],
  },
  {
    id: 'leader',
    label: 'Leaders & Educators',
    headline: 'Lead human-agent teams with a span of care, not control',
    description:
      'Redesign organizations and classrooms around human dignity, psychological safety, clear human-vs-agent delegation, workflow-embedded reskilling, and measurable human impact.',
    ctaLabel: 'Explore the 100-Point Purpose Scorecard',
    ctaRoute: '/studio?tool=scorecard',
    steps: [
      {
        ref: 'Ch. 12',
        title: 'Wisdom, Ethics, and Responsibility',
        why: 'Keep human accountability non-delegable in every automated workflow.',
        route: '/chapter/ch-12-wisdom-ethics-and-responsibility',
      },
      {
        ref: 'Ch. 32',
        title: 'Leadership When AI Becomes Part of Every Team',
        why: 'Apply Bob Chapman’s Truly Human Leadership and blameless experimentation.',
        route: '/chapter/ch-32-leadership-when-ai-becomes-part-of-every-team',
      },
      {
        ref: 'Ch. 34',
        title: 'The Future of Work & the Human-AI Organization',
        why: 'Move from legacy pyramids to high-agency human-AI pods and shared prosperity.',
        route: '/chapter/ch-34-the-future-of-work-and-the-human-ai-organization',
      },
      {
        ref: 'Ch. 35',
        title: 'Purpose: What Do We Want to Do With Our Capabilities?',
        why: 'Measure success by the lives you touch across generations.',
        route: '/chapter/ch-35-purpose-what-do-we-want-to-do-with-our-capabilities',
      },
    ],
  },
];

const STACK_LAYERS = [
  {
    level: 'Level 5',
    name: 'Vision & Purpose',
    tag: 'The Compass',
    summary:
      'Choosing meaningful problems, anchoring work in human dignity, mentoring across generations, and measuring success by the lives you touch.',
    chapters: [4, 12, 35, 39],
  },
  {
    level: 'Level 4',
    name: 'Human Judgment',
    tag: 'Discernment & Taste',
    summary:
      'Recognizing excellence, weighing trade-offs under ambiguity, holding ethical accountability, and knowing what deserves to exist.',
    chapters: [6, 7, 14, 15, 32],
  },
  {
    level: 'Level 3',
    name: 'Cognitive Depth',
    tag: 'Original Thinking',
    summary:
      'Systems thinking, critical inquiry, curiosity, creativity, communication clarity, and emotional resilience when conditions shift.',
    chapters: [5, 8, 9, 10, 11, 13, 16, 17],
  },
  {
    level: 'Level 2',
    name: 'AI Orchestration',
    tag: 'Building Leverage',
    summary:
      'Designing multi-step workflows, coordinating AI agents with quality gates, building working prototypes, and running a calm Personal AI OS.',
    chapters: [19, 20, 21, 22, 34],
  },
  {
    level: 'Level 1',
    name: 'AI Literacy',
    tag: 'Foundational Fluency',
    summary:
      'Understanding how models reason, where the jagged frontier breaks, how to spot hallucinations, and how to learn continuously.',
    chapters: [1, 2, 3, 18, 33, 36],
  },
];

const FLYWHEEL_STAGES = [
  {
    num: '01',
    name: 'Learn Deeply',
    summary: 'Replace passive memorization with active inquiry, Socratic AI tutoring, and deliberate practice.',
    chapters: [3, 5, 9, 18, 33],
  },
  {
    num: '02',
    name: 'Think Critically',
    summary: 'Interrogate assumptions, apply taste and systems thinking, and make accountable decisions.',
    chapters: [6, 7, 10, 12, 17],
  },
  {
    num: '03',
    name: 'Build',
    summary: 'Turn ideas into working prototypes, workflows, case studies, and reusable intellectual assets.',
    chapters: [8, 11, 20, 21, 22, 37],
  },
  {
    num: '04',
    name: 'Demonstrate',
    summary: 'Show working proof through portfolios, 3-minute demo videos, clean code, and original essays.',
    chapters: [13, 25, 26, 28, 29, 30],
  },
  {
    num: '05',
    name: 'Connect',
    summary: 'Cultivate contribution-first relationships, moderately weak bridge ties, and bidirectional mentorship.',
    chapters: [14, 15, 31, 32],
  },
  {
    num: '06',
    name: 'Create Opportunities',
    summary: 'Become discoverable, bypass cold hiring queues, invent roles, and open doors for others.',
    chapters: [23, 24, 27, 35, 39],
  },
];

export const HomePage: React.FC = () => {
  const { data, completedChapters, lastVisitedRoute, getChapterByNumber } = useBook();
  const [activePathwayId, setActivePathwayId] = useState<string>('student');
  const [activeStackIdx, setActiveStackIdx] = useState<number>(0);
  const [activeFlywheelIdx, setActiveFlywheelIdx] = useState<number>(0);
  const [expandedParts, setExpandedParts] = useState<number[]>([1, 5, 8]);
  const [partFilter, setPartFilter] = useState<'all' | 'unread' | 'completed'>('all');

  if (!data) return null;

  const activePathway = READER_PATHWAYS.find((p) => p.id === activePathwayId) || READER_PATHWAYS[0];
  const activeStack = STACK_LAYERS[activeStackIdx];
  const activeFlywheel = FLYWHEEL_STAGES[activeFlywheelIdx];

  const togglePart = (partNumber: number) => {
    setExpandedParts((prev) =>
      prev.includes(partNumber) ? prev.filter((n) => n !== partNumber) : [...prev, partNumber]
    );
  };

  const expandAllParts = () => setExpandedParts(data.parts.map((p) => p.partNumber));
  const collapseAllParts = () => setExpandedParts([]);

  return (
    <main>
      {/* Editorial Hero */}
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <p className="hero__kicker">Interactive Digital Edition &amp; Action Studio · By {data.book.author}</p>
            <h1 className="hero__title">{data.book.title}</h1>
            <p className="hero__subtitle">{data.book.subtitle}. {data.book.tagline}.</p>

            <div className="hero__actions">
              <Link
                to={lastVisitedRoute || '/chapter/ch-01-the-world-is-changing-faster-than-our-mental-models'}
                className="btn btn--primary"
                id="hero-cta-read"
              >
                <BookOpen size={17} />
                {lastVisitedRoute ? 'Continue Reading' : 'Start Reading · Chapter 1'}
              </Link>
              <Link to="/studio?tool=assessment" className="btn btn--teal" id="hero-cta-studio">
                <Compass size={17} />
                Take Capability Assessment
              </Link>
              <Link to="/front-matter/author-note" className="btn btn--secondary" id="hero-cta-author">
                Read Author&apos;s Note
              </Link>
            </div>

            <div className="hero__metrics">
              <div>
                <div className="hero-metric__value">{data.book.stats.chapters}</div>
                <div className="hero-metric__label">Chapters across {data.book.stats.parts} Parts</div>
              </div>
              <div>
                <div className="hero-metric__value">{data.book.stats.appendices}</div>
                <div className="hero-metric__label">Copy-Paste Appendices (A–T)</div>
              </div>
              <div>
                <div className="hero-metric__value">{Math.round(data.book.stats.totalWords / 1000)}k+</div>
                <div className="hero-metric__label">Words of Narrative, Research &amp; Toolkits</div>
              </div>
              <div>
                <div className="hero-metric__value">4</div>
                <div className="hero-metric__label">Live Interactive Action Tools</div>
              </div>
            </div>
          </div>

          <figure className="hero__artwork" style={{ margin: 0 }}>
            <img
              src="/book-content/00-front-matter/images/fw01-human-ai-capability-stack.jpg"
              alt="Editorial illustration of The Human + AI Capability Stack"
            />
            <figcaption className="hero__artwork-caption">
              <span>
                <strong>Signature Framework 1:</strong> The Human + AI Capability Stack
              </span>
              <Link
                to="/front-matter/framework-1-capability-stack"
                style={{ color: 'var(--teal-dark)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                Explore <ArrowRight size={14} />
              </Link>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Audience-Tailored Reader Pathways */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Tailored Starting Points</p>
            <h2>Choose your reading and action pathway</h2>
            <p>
              Whether you are preparing for your first role out of college, reinventing a twenty-year career,
              or leading a hybrid human-agent team, start with the chapters and worksheets built for your stage.
            </p>
          </div>

          <div className="pathway-tabs" role="tablist" aria-label="Reader pathways">
            {READER_PATHWAYS.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={activePathwayId === p.id}
                id={`pathway-tab-${p.id}`}
                className={`pathway-tab ${activePathwayId === p.id ? 'is-active' : ''}`}
                onClick={() => setActivePathwayId(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="pathway-panel" role="tabpanel">
            <div className="pathway-panel__summary">
              <p className="eyebrow eyebrow--amber">{activePathway.label} Track</p>
              <h3>{activePathway.headline}</h3>
              <p>{activePathway.description}</p>
              <Link to={activePathway.ctaRoute} className="btn btn--primary">
                {activePathway.ctaLabel}
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="pathway-steps">
              {activePathway.steps.map((step) => (
                <Link key={step.route} to={step.route} className="pathway-step">
                  <div>
                    <div className="pathway-step__num">{step.ref}</div>
                    <div className="pathway-step__title">{step.title}</div>
                    <div className="pathway-step__why">{step.why}</div>
                  </div>
                  <ArrowRight size={16} color="#0D9488" style={{ flexShrink: 0, marginTop: 4 }} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dual Interactive Signature Frameworks */}
      <section className="section section--alt" id="frameworks">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Two Signature Frameworks</p>
            <h2>Understand the architecture behind the entire book</h2>
            <p>
              Every chapter, research dossier, and worksheet maps onto two interlocking systems: what you
              cultivate inside yourself (the Capability Stack) and how you turn it into real-world opportunity
              (the Opportunity Flywheel). Click any layer or stage to jump directly into its chapters.
            </p>
          </div>

          <div className="frameworks-grid">
            {/* Framework 1: Capability Stack */}
            <div className="framework-box">
              <div className="framework-box__head">
                <div>
                  <p className="eyebrow" style={{ marginBottom: 4 }}>Signature Framework 1</p>
                  <h3>The Human + AI Capability Stack</h3>
                  <p>As AI accelerates the lower layers, human value compounds at the top.</p>
                </div>
                <Link to="/front-matter/framework-1-capability-stack" className="btn btn--ghost btn--sm">
                  Full Guide <ArrowRight size={14} />
                </Link>
              </div>

              <div className="stack-layers">
                {STACK_LAYERS.map((layer, idx) => (
                  <button
                    key={layer.level}
                    type="button"
                    id={`stack-layer-${idx}`}
                    className={`stack-layer-btn ${activeStackIdx === idx ? 'is-active' : ''}`}
                    onClick={() => setActiveStackIdx(idx)}
                  >
                    <span>
                      <span className="stack-layer-btn__level">{layer.level}</span>
                      <span className="stack-layer-btn__name">{layer.name}</span>
                    </span>
                    <span className="stack-layer-btn__tag">{layer.tag}</span>
                  </button>
                ))}
              </div>

              <div className="framework-detail">
                <h4>
                  {activeStack.level}: {activeStack.name}
                </h4>
                <p>{activeStack.summary}</p>
                <div className="chip-row">
                  {activeStack.chapters.map((chNum) => {
                    const ch = getChapterByNumber(chNum);
                    if (!ch) return null;
                    return (
                      <Link key={chNum} to={`/chapter/${ch.slug}`} className="chapter-chip">
                        Ch. {ch.chapterNumber}: {ch.title.split(':')[0]}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Framework 2: Opportunity Flywheel */}
            <div className="framework-box">
              <div className="framework-box__head">
                <div>
                  <p className="eyebrow eyebrow--amber" style={{ marginBottom: 4 }}>Signature Framework 2</p>
                  <h3>The Opportunity Flywheel</h3>
                  <p>Six compounding stages turning capability into discoverable career momentum.</p>
                </div>
                <Link to="/front-matter/framework-2-opportunity-flywheel" className="btn btn--ghost btn--sm">
                  Full Guide <ArrowRight size={14} />
                </Link>
              </div>

              <div className="flywheel-stages">
                {FLYWHEEL_STAGES.map((stage, idx) => (
                  <button
                    key={stage.num}
                    type="button"
                    id={`flywheel-stage-${idx}`}
                    className={`stack-layer-btn ${activeFlywheelIdx === idx ? 'is-active' : ''}`}
                    onClick={() => setActiveFlywheelIdx(idx)}
                  >
                    <span>
                      <span className="stack-layer-btn__level">{stage.num}</span>
                      <span className="stack-layer-btn__name">{stage.name}</span>
                    </span>
                  </button>
                ))}
              </div>

              <div className="framework-detail">
                <h4>
                  Stage {activeFlywheel.num}: {activeFlywheel.name}
                </h4>
                <p>{activeFlywheel.summary}</p>
                <div className="chip-row">
                  {activeFlywheel.chapters.map((chNum) => {
                    const ch = getChapterByNumber(chNum);
                    if (!ch) return null;
                    return (
                      <Link key={chNum} to={`/chapter/${ch.slug}`} className="chapter-chip">
                        Ch. {ch.chapterNumber}: {ch.title.split(':')[0]}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Action Studio Preview */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow eyebrow--amber">From Reading to Action</p>
            <h2>Turn the book&apos;s frameworks into your personal plan</h2>
            <p>
              Do not just highlight paragraphs—act on them immediately inside the built-in Action Studio.
              Every interactive worksheet saves automatically in your browser and exports cleanly to Markdown or print.
            </p>
          </div>

          <div className="studio-preview-grid">
            <Link to="/studio?tool=assessment" className="studio-card">
              <div>
                <span className="studio-card__tag">CHAPTER 36 · APPENDIX A</span>
                <h3>6-Axis Personal Capability Assessment</h3>
                <p>
                  Score your six evidence-anchored domains (1–5), inspect your live hexagonal radar chart,
                  and pinpoint the Top 2 leverage gaps that will lift your entire career stack.
                </p>
              </div>
              <span style={{ color: 'var(--teal-dark)', fontWeight: 600, fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                Run Live Assessment <ArrowRight size={15} />
              </span>
            </Link>

            <Link to="/studio?tool=sprint" className="studio-card">
              <div>
                <span className="studio-card__tag">CHAPTER 37 · APPENDIX H</span>
                <h3>90-Day Human + AI Transformation Sprint</h3>
                <p>
                  Plan your Gollwitzer If–Then triggers and track 12 weeks across Learn, Build, and Publish—crossing
                  the 66-day habit threshold into shipped public proof.
                </p>
              </div>
              <span style={{ color: 'var(--teal-dark)', fontWeight: 600, fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                Open 90-Day Planner <ArrowRight size={15} />
              </span>
            </Link>

            <Link to="/studio?tool=positioning" className="studio-card">
              <div>
                <span className="studio-card__tag">CHAPTERS 23, 25, 27 · APPENDIX I</span>
                <h3>Positioning &amp; 1-Page Problem Brief Builder</h3>
                <p>
                  Transform your skills and domain judgment into a sharp LinkedIn headline, 60-word narrative bio,
                  and employer-specific 1-Page Company Problem Brief.
                </p>
              </div>
              <span style={{ color: 'var(--teal-dark)', fontWeight: 600, fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                Draft Positioning Statement <ArrowRight size={15} />
              </span>
            </Link>

            <Link to="/studio?tool=scorecard" className="studio-card">
              <div>
                <span className="studio-card__tag">CHAPTERS 35, 38, 39 · APPENDIX T</span>
                <h3>100-Point Scorecard &amp; Next 1,000 Days Manifesto</h3>
                <p>
                  Measure Capability Stack, Opportunity Flywheel, and Lives Touched across Day 1 to Day 1,000,
                  and draft your personal letter to your future self.
                </p>
              </div>
              <span style={{ color: 'var(--teal-dark)', fontWeight: 600, fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                Open Master Scorecard <ArrowRight size={15} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Complete 8-Part, 39-Chapter Book Map */}
      <section className="section section--paper" id="book-map">
        <div className="container">
          <div className="parts-filter-bar">
            <div className="section-header" style={{ marginBottom: 0 }}>
              <p className="eyebrow">Complete Table of Contents</p>
              <h2>All 8 Parts &amp; 39 Chapters</h2>
              <p>
                Every chapter includes a 3–5 page narrative, verified research dossier, editorial illustrations,
                architectural SVG &amp; Mermaid diagrams, and a student/career action toolkit.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button
                type="button"
                className={`filter-pill ${partFilter === 'all' ? 'is-active' : ''}`}
                onClick={() => setPartFilter('all')}
              >
                All ({data.book.stats.chapters})
              </button>
              <button
                type="button"
                className={`filter-pill ${partFilter === 'unread' ? 'is-active' : ''}`}
                onClick={() => setPartFilter('unread')}
              >
                Unread ({data.book.stats.chapters - completedChapters.length})
              </button>
              <button
                type="button"
                className={`filter-pill ${partFilter === 'completed' ? 'is-active' : ''}`}
                onClick={() => setPartFilter('completed')}
              >
                Completed ({completedChapters.length})
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={expandAllParts}>
                Expand All
              </button>
              <button type="button" className="btn btn--ghost btn--sm" onClick={collapseAllParts}>
                Collapse All
              </button>
            </div>
          </div>

          <div className="parts-accordion">
            {data.parts.map((part) => {
              const isExpanded = expandedParts.includes(part.partNumber);
              const filteredChapters = part.chapters.filter((ch) => {
                if (partFilter === 'completed') return completedChapters.includes(ch.chapterNumber);
                if (partFilter === 'unread') return !completedChapters.includes(ch.chapterNumber);
                return true;
              });
              const partDone = part.chapters.filter((c) => completedChapters.includes(c.chapterNumber)).length;

              return (
                <div key={part.partNumber} className="part-card">
                  <button
                    type="button"
                    className="part-card__header"
                    onClick={() => togglePart(part.partNumber)}
                    aria-expanded={isExpanded}
                  >
                    <div>
                      <div className="part-card__num">
                        Part {part.roman} · Chapters {part.chapters[0]?.chapterNumber}–
                        {part.chapters[part.chapters.length - 1]?.chapterNumber}
                      </div>
                      <h3 className="part-card__title">{part.title}</h3>
                      <p className="part-card__tagline">{part.tagline}</p>
                    </div>
                    <div className="part-card__meta">
                      <span>
                        {partDone}/{part.chapters.length} read
                      </span>
                      {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="part-chapters-grid">
                      {filteredChapters.length === 0 ? (
                        <p style={{ color: 'var(--slate-light)', fontSize: '0.9rem', margin: '12px 0' }}>
                          No chapters match the current filter in Part {part.roman}.
                        </p>
                      ) : (
                        filteredChapters.map((ch) => {
                          const isDone = completedChapters.includes(ch.chapterNumber);
                          return (
                            <Link key={ch.slug} to={`/chapter/${ch.slug}`} className="chapter-tile">
                              <div>
                                <div className="chapter-tile__top">
                                  <span className="chapter-tile__num">CHAPTER {String(ch.chapterNumber).padStart(2, '0')}</span>
                                  {isDone && (
                                    <span className="chapter-tile__done">
                                      <CheckCircle2 size={12} /> Read
                                    </span>
                                  )}
                                </div>
                                <h4 className="chapter-tile__title">{ch.title}</h4>
                                <p className="chapter-tile__question">
                                  {ch.centralQuestion || ch.subtitle}
                                </p>
                              </div>
                              <div className="chapter-tile__footer">
                                <span>{ch.readingTimeMinutes} min read · {ch.wordCount.toLocaleString()} words</span>
                                <span style={{ color: 'var(--teal-dark)', fontWeight: 600 }}>Open →</span>
                              </div>
                            </Link>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div
            style={{
              marginTop: 32,
              padding: '24px 28px',
              borderRadius: 'var(--radius-lg)',
              background: 'var(--cream)',
              border: '1px solid var(--border)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div>
              <p className="eyebrow" style={{ marginBottom: 4 }}>Practical Appendices A–T</p>
              <h3 style={{ fontFamily: 'var(--font-display)', margin: '0 0 4px', fontSize: '1.3rem' }}>
                20 downloadable worksheets, scorecards, prompt kits &amp; visual cheat sheets
              </h3>
              <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--slate)' }}>
                Pair any chapter with its matching fillable template and `1120×620` architectural reference diagram.
              </p>
            </div>
            <Link to="/appendices" className="btn btn--primary">
              <Layers size={16} />
              Browse Appendices A–T
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

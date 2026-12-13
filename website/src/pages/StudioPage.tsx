import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, Copy, Download, Printer, RotateCcw } from 'lucide-react';
import { useBook } from '../context/BookContext';

type StudioTool = 'assessment' | 'sprint' | 'positioning' | 'scorecard';

function loadSaved<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function downloadMarkdown(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/* ============================================================================
   TOOL 1: 6-Axis Personal Capability Assessment & Live SVG Radar
   ============================================================================ */
interface DomainConfig {
  id: string;
  label: string;
  shortLabel: string;
  evidenceHint: string;
  chapters: number[];
  appendixSlug: string;
  appendixLabel: string;
}

const CAPABILITY_DOMAINS: DomainConfig[] = [
  {
    id: 'knowledge',
    label: 'Knowledge & Domain Craft',
    shortLabel: 'Domain Craft',
    evidenceHint: 'Deep vertical expertise + ability to transfer skills across boundaries (Ch. 23–24).',
    chapters: [2, 23, 24],
    appendixSlug: 'appendix-b-personal-skills-inventory-and-gap-analysis',
    appendixLabel: 'Appendix B',
  },
  {
    id: 'judgment',
    label: 'Critical Thinking & Judgment',
    shortLabel: 'Judgment',
    evidenceHint: 'Verifying AI outputs, weighing ambiguity, and making accountable calls (Ch. 6, 7, 10).',
    chapters: [6, 7, 10],
    appendixSlug: 'appendix-d-critical-thinking-and-decision-making-framework',
    appendixLabel: 'Appendix D',
  },
  {
    id: 'creativity',
    label: 'Creativity & Curiosity',
    shortLabel: 'Creativity',
    evidenceHint: 'Asking sharper questions, original framing, and shipping novel solutions (Ch. 9, 11).',
    chapters: [9, 11, 30],
    appendixSlug: 'appendix-c-taste-and-judgment-development-exercises',
    appendixLabel: 'Appendix C',
  },
  {
    id: 'ai',
    label: 'AI Proficiency & Orchestration',
    shortLabel: 'AI Leverage',
    evidenceHint: 'Moving from casual chat prompts to quality-gated workflows & prototypes (Ch. 18–22).',
    chapters: [18, 20, 21, 22],
    appendixSlug: 'appendix-g-personal-ai-workflow-builder',
    appendixLabel: 'Appendix G',
  },
  {
    id: 'relationships',
    label: 'Communication & Relationships',
    shortLabel: 'Relationships',
    evidenceHint: 'Clarity, empathy, trust-building, and contribution-first networks (Ch. 13–15, 31).',
    chapters: [13, 14, 15, 31],
    appendixSlug: 'appendix-p-professional-networking-strategy',
    appendixLabel: 'Appendix P',
  },
  {
    id: 'visibility',
    label: 'Professional Visibility & Proof',
    shortLabel: 'Visibility',
    evidenceHint: 'Owned personal hub, live portfolio demos, and searchable proof of work (Ch. 25–29).',
    chapters: [25, 26, 28, 29],
    appendixSlug: 'appendix-k-personal-website-and-portfolio-template',
    appendixLabel: 'Appendix K',
  },
];

const DEFAULT_SCORES: Record<string, number> = {
  knowledge: 3,
  judgment: 3,
  creativity: 3,
  ai: 2,
  relationships: 3,
  visibility: 2,
};

const AssessmentTool: React.FC = () => {
  const { getChapterByNumber } = useBook();
  const [scores, setScores] = useState<Record<string, number>>(() =>
    loadSaved('chpai_studio_assessment_v1', DEFAULT_SCORES)
  );
  const [notes, setNotes] = useState<Record<string, string>>(() =>
    loadSaved('chpai_studio_assessment_notes_v1', {})
  );

  useEffect(() => {
    try {
      localStorage.setItem('chpai_studio_assessment_v1', JSON.stringify(scores));
      localStorage.setItem('chpai_studio_assessment_notes_v1', JSON.stringify(notes));
    } catch {}
  }, [scores, notes]);

  const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);

  const sortedGaps = useMemo(() => {
    return [...CAPABILITY_DOMAINS].sort((a, b) => (scores[a.id] || 1) - (scores[b.id] || 1));
  }, [scores]);

  const top2Gaps = sortedGaps.slice(0, 2);

  // Hexagonal SVG Radar Math
  const cx = 200;
  const cy = 190;
  const maxR = 132;
  const pointFor = (idx: number, val: number) => {
    const angle = (-Math.PI / 2) + (idx * 2 * Math.PI) / 6;
    const r = (val / 5) * maxR;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  };

  const baselinePolygon = CAPABILITY_DOMAINS.map((d, i) => pointFor(i, scores[d.id] || 1).join(',')).join(' ');
  const targetPolygon = CAPABILITY_DOMAINS.map((d, i) => {
    const targetVal = top2Gaps.some((g) => g.id === d.id)
      ? Math.min(5, (scores[d.id] || 1) + 2)
      : Math.min(5, (scores[d.id] || 1) + 1);
    return pointFor(i, targetVal).join(',');
  }).join(' ');

  const exportReport = () => {
    const lines = [
      '# My Personal Capability Assessment (Chapter 36 & Appendix A)',
      '',
      `**Date:** ${new Date().toISOString().slice(0, 10)}`,
      `**Total Telemetry Score:** ${totalScore} / 30`,
      '',
      '## Domain Scores & Evidence',
      ...CAPABILITY_DOMAINS.map(
        (d) => `- **${d.label}:** ${scores[d.id]}/5 — Evidence: ${notes[d.id] || '(add 90-day artifact)'}`
      ),
      '',
      '## Top 2 Leverage Gaps (Max-2 Rule for Next 90 Days)',
      ...top2Gaps.map((g, i) => `${i + 1}. **${g.label}** (Current: ${scores[g.id]}/5) — Study Ch. ${g.chapters.join(', ')} & ${g.appendixLabel}`),
      '',
    ];
    downloadMarkdown('personal-capability-assessment.md', lines.join('\n'));
  };

  return (
    <div className="studio-split">
      <div>
        <p className="eyebrow">Chapter 36 · Appendix A</p>
        <h2 style={{ fontFamily: 'var(--font-display)', margin: '0 0 8px', fontSize: '1.65rem' }}>
          6-Axis Personal Capability Assessment
        </h2>
        <p style={{ color: 'var(--slate)', margin: '0 0 20px', fontSize: '0.94rem' }}>
          Score each domain from 1 (Early / Unproven) to 5 (Demonstrated &amp; Compounding). Anchor every score above 2
          in a real artifact from the last 90 days.
        </p>

        {CAPABILITY_DOMAINS.map((domain) => (
          <div key={domain.id} className="slider-row">
            <div className="slider-row__head">
              <label htmlFor={`slider-${domain.id}`} className="slider-row__title">
                {domain.label}
              </label>
              <span className="slider-row__score">{scores[domain.id]} / 5</span>
            </div>
            <input
              id={`slider-${domain.id}`}
              type="range"
              min={1}
              max={5}
              step={1}
              value={scores[domain.id]}
              onChange={(e) => setScores((prev) => ({ ...prev, [domain.id]: Number(e.target.value) }))}
            />
            <div className="slider-row__hint">{domain.evidenceHint}</div>
            <input
              type="text"
              placeholder="Optional: cite your concrete artifact from the last 90 days..."
              value={notes[domain.id] || ''}
              onChange={(e) => setNotes((prev) => ({ ...prev, [domain.id]: e.target.value }))}
              style={{
                marginTop: 8,
                width: '100%',
                padding: '6px 10px',
                borderRadius: 6,
                border: '1px solid var(--border)',
                fontSize: '0.82rem',
                background: 'var(--paper)',
              }}
            />
          </div>
        ))}

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
          <button type="button" className="btn btn--primary btn--sm" onClick={exportReport}>
            <Download size={14} /> Export Markdown Map
          </button>
          <button type="button" className="btn btn--secondary btn--sm" onClick={() => window.print()}>
            <Printer size={14} /> Print
          </button>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => {
              setScores(DEFAULT_SCORES);
              setNotes({});
            }}
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      <div className="output-sheet">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
          <h3 style={{ margin: 0 }}>Live Capability Radar</h3>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--navy)' }}>
            {totalScore} / 30 pts
          </span>
        </div>

        <svg viewBox="0 0 400 380" style={{ width: '100%', maxWidth: 400, margin: '0 auto 16px' }} role="img" aria-label="Six-axis personal capability radar chart">
          {[1, 2, 3, 4, 5].map((ring) => (
            <polygon
              key={ring}
              points={CAPABILITY_DOMAINS.map((_, i) => pointFor(i, ring).join(',')).join(' ')}
              fill={ring === 5 ? '#FFFFFF' : 'none'}
              stroke="#CBD5E1"
              strokeWidth={ring === 5 ? 1.5 : 1}
            />
          ))}
          {CAPABILITY_DOMAINS.map((d, i) => {
            const [x2, y2] = pointFor(i, 5);
            const [lx, ly] = pointFor(i, 5.85);
            return (
              <g key={d.id}>
                <line x1={cx} y1={cy} x2={x2} y2={y2} stroke="#CBD5E1" strokeWidth="1" />
                <text
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="11.5"
                  fontWeight="600"
                  fill="#0F1E36"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {d.shortLabel}
                </text>
              </g>
            );
          })}
          <polygon
            points={targetPolygon}
            fill="rgba(217, 119, 6, 0.14)"
            stroke="#D97706"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <polygon points={baselinePolygon} fill="rgba(13, 148, 136, 0.25)" stroke="#0D9488" strokeWidth="2.5" />
          {CAPABILITY_DOMAINS.map((d, i) => {
            const [px, py] = pointFor(i, scores[d.id] || 1);
            return <circle key={d.id} cx={px} cy={py} r="4.5" fill="#0F1E36" stroke="#FAF8F5" strokeWidth="1.5" />;
          })}
        </svg>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 18, fontSize: '0.8rem', marginBottom: 20, color: 'var(--slate)' }}>
          <span>
            <span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: 2, background: '#0D9488', marginRight: 6 }} />
            Current Baseline
          </span>
          <span>
            <span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: 2, background: '#D97706', marginRight: 6 }} />
            90-Day Target
          </span>
        </div>

        <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--amber-dark)', margin: '0 0 10px' }}>
          Your Top 2 Leverage Gaps (Max-2 Rule)
        </h4>
        <div style={{ display: 'grid', gap: 10 }}>
          {top2Gaps.map((gap, idx) => (
            <div
              key={gap.id}
              style={{
                padding: '13px 15px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--paper)',
                border: '1px solid var(--border)',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--navy)', marginBottom: 6 }}>
                #{idx + 1}: {gap.label} ({scores[gap.id]}/5)
              </div>
              <div className="chip-row">
                {gap.chapters.map((chNum) => {
                  const ch = getChapterByNumber(chNum);
                  return ch ? (
                    <Link key={chNum} to={`/chapter/${ch.slug}`} className="chapter-chip" style={{ fontSize: '0.75rem' }}>
                      Ch. {ch.chapterNumber}
                    </Link>
                  ) : null;
                })}
                <Link
                  to={`/appendix/${gap.appendixSlug}`}
                  className="chapter-chip"
                  style={{ fontSize: '0.75rem', background: 'var(--teal-soft)', borderColor: 'transparent', color: 'var(--teal-dark)' }}
                >
                  {gap.appendixLabel} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   TOOL 2: 90-Day Human + AI Transformation Sprint Planner
   ============================================================================ */
interface SprintTask {
  id: string;
  week: string;
  phase: 1 | 2 | 3;
  text: string;
}

const SPRINT_TASKS: SprintTask[] = [
  { id: 'w1', week: 'Week 1', phase: 1, text: 'Complete 6-Axis Capability Assessment and pick Top 2 leverage gaps (Ch. 36).' },
  { id: 'w2', week: 'Week 2', phase: 1, text: 'Study 3 exemplary pieces of craft in your field and log why they work (Taste Log, Ch. 6).' },
  { id: 'w3', week: 'Week 3', phase: 1, text: 'Practice Socratic AI questioning and run a 5-Gate verification audit on an AI analysis (Ch. 9–10).' },
  { id: 'w4', week: 'Week 4', phase: 1, text: 'Write your own synthesis memo on a real industry problem without outsourcing the thesis (Ch. 18–19).' },
  { id: 'w5', week: 'Week 5', phase: 2, text: 'Design one calm, repeatable AI-assisted workflow with a clear human quality gate (Ch. 20, 22).' },
  { id: 'w6', week: 'Week 6', phase: 2, text: 'Scope a real-world problem and ship a v0.1 working prototype, script, or tool (Ch. 21).' },
  { id: 'w7', week: 'Week 7', phase: 2, text: 'Stress-test your build with 2 peers or users and document decisions & trade-offs (Ch. 26, 29).' },
  { id: 'w8', week: 'Week 8', phase: 2, text: 'Refine prototype and quantify before-and-after outcomes (cross Day 66 habit automaticity!).' },
  { id: 'w9', week: 'Week 9', phase: 3, text: 'Launch or refresh your owned personal hub / portfolio & clean GitHub README (Ch. 28, App. K–L).' },
  { id: 'w10', week: 'Week 10', phase: 3, text: 'Record a crisp 3-minute walkthrough demo video using the 6-beat storyboard (Ch. 29, App. N).' },
  { id: 'w11', week: 'Week 11', phase: 3, text: 'Publish one original human-voiced article or case study sharing lessons learned (Ch. 30, App. M).' },
  { id: 'w12', week: 'Week 12', phase: 3, text: 'Share your artifact with 5 warm contacts or a target decision-maker with a 1-Page Problem Brief (Ch. 27, 31).' },
];

const SprintPlannerTool: React.FC = () => {
  const [checked, setChecked] = useState<Record<string, boolean>>(() =>
    loadSaved('chpai_studio_sprint_checks_v1', {})
  );
  const [ifCue, setIfCue] = useState<string>(() =>
    loadSaved('chpai_studio_sprint_cue_v1', 'I finish my morning coffee at 7:30 AM on weekdays')
  );
  const [thenAction, setThenAction] = useState<string>(() =>
    loadSaved('chpai_studio_sprint_action_v1', 'I will spend 45 distraction-free minutes on this week’s sprint deliverable')
  );
  const [mvdRule, setMvdRule] = useState<string>(() =>
    loadSaved('chpai_studio_sprint_mvd_v1', 'On chaotic days, I log 10 minutes of reading or one bullet in my Idea Journal—never miss twice')
  );

  useEffect(() => {
    try {
      localStorage.setItem('chpai_studio_sprint_checks_v1', JSON.stringify(checked));
      localStorage.setItem('chpai_studio_sprint_cue_v1', JSON.stringify(ifCue));
      localStorage.setItem('chpai_studio_sprint_action_v1', JSON.stringify(thenAction));
      localStorage.setItem('chpai_studio_sprint_mvd_v1', JSON.stringify(mvdRule));
    } catch {}
  }, [checked, ifCue, thenAction, mvdRule]);

  const completedCount = SPRINT_TASKS.filter((t) => checked[t.id]).length;
  const pct = Math.round((completedCount / SPRINT_TASKS.length) * 100);

  const exportSprint = () => {
    const lines = [
      '# My 90-Day Human + AI Transformation Sprint (Chapter 37 & Appendix H)',
      '',
      `## Gollwitzer If–Then Implementation Intention`,
      `- **IF** ${ifCue}, **THEN** ${thenAction}.`,
      `- **10-Min Minimum Viable Day (MVD):** ${mvdRule}`,
      '',
      `## 12-Week Progress (${completedCount}/12 · ${pct}%)`,
      ...SPRINT_TASKS.map((t) => `- [${checked[t.id] ? 'x' : ' '}] **${t.week} (Phase ${t.phase}):** ${t.text}`),
    ];
    downloadMarkdown('90-day-transformation-sprint.md', lines.join('\n'));
  };

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, marginBottom: 24 }}>
        <div>
          <p className="eyebrow">Chapter 37 · Appendix H</p>
          <h2 style={{ fontFamily: 'var(--font-display)', margin: '0 0 6px', fontSize: '1.65rem' }}>
            90-Day Human + AI Transformation Sprint
          </h2>
          <p style={{ margin: 0, color: 'var(--slate)', fontSize: '0.94rem' }}>
            Built on Phillippa Lally&apos;s 66-day habit automaticity curve and Gollwitzer&apos;s If–Then planning (d = 0.65).
          </p>
        </div>
        <div style={{ minWidth: 220 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', fontWeight: 700, marginBottom: 6 }}>
            <span>Sprint Progress</span>
            <span style={{ color: 'var(--teal-dark)', fontFamily: 'var(--font-mono)' }}>
              {completedCount}/12 weeks ({pct}%)
            </span>
          </div>
          <div style={{ height: 8, background: 'var(--cream-deep)', borderRadius: 99, overflow: 'hidden' }}>
            <div style={{ width: `${pct}%`, height: '100%', background: 'var(--teal)', transition: 'width 200ms ease' }} />
          </div>
        </div>
      </div>

      <div className="output-sheet" style={{ marginBottom: 24 }}>
        <h3>1. Lock In Your Implementation Intention (Gollwitzer If–Then Rule)</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          <div className="field-group" style={{ marginBottom: 0 }}>
            <label htmlFor="sprint-if">IF (Daily Environmental Cue)...</label>
            <input id="sprint-if" type="text" value={ifCue} onChange={(e) => setIfCue(e.target.value)} />
          </div>
          <div className="field-group" style={{ marginBottom: 0 }}>
            <label htmlFor="sprint-then">THEN (45-Minute Deep Block)...</label>
            <input id="sprint-then" type="text" value={thenAction} onChange={(e) => setThenAction(e.target.value)} />
          </div>
          <div className="field-group" style={{ marginBottom: 0 }}>
            <label htmlFor="sprint-mvd">10-Minute Minimum Viable Day (Never Miss Twice)</label>
            <input id="sprint-mvd" type="text" value={mvdRule} onChange={(e) => setMvdRule(e.target.value)} />
          </div>
        </div>
      </div>

      {[
        { phase: 1 as const, title: 'Phase 1 (Days 1–30): Learn & Develop', badge: 'Flywheel Stages 1–2' },
        { phase: 2 as const, title: 'Phase 2 (Days 31–60): Build & Experiment', badge: 'Flywheel Stage 3 · Day 66 Automaticity' },
        { phase: 3 as const, title: 'Phase 3 (Days 61–90): Publish & Demonstrate', badge: 'Flywheel Stages 4–6' },
      ].map((p) => (
        <div key={p.phase} className="sprint-phase">
          <div className="sprint-phase__head">
            <h3>{p.title}</h3>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--teal-dark)', fontWeight: 600 }}>
              {p.badge}
            </span>
          </div>
          <div className="sprint-task-list">
            {SPRINT_TASKS.filter((t) => t.phase === p.phase).map((task) => {
              const isDone = !!checked[task.id];
              return (
                <label key={task.id} className={`sprint-task ${isDone ? 'is-done' : ''}`}>
                  <input
                    type="checkbox"
                    checked={isDone}
                    onChange={() => setChecked((prev) => ({ ...prev, [task.id]: !prev[task.id] }))}
                    style={{ marginTop: 3, accentColor: 'var(--teal)' }}
                  />
                  <span>
                    <strong>{task.week}:</strong> {task.text}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      ))}

      <div style={{ display: 'flex', gap: 10 }}>
        <button type="button" className="btn btn--primary btn--sm" onClick={exportSprint}>
          <Download size={14} /> Export 90-Day Plan (.md)
        </button>
        <button type="button" className="btn btn--secondary btn--sm" onClick={() => window.print()}>
          <Printer size={14} /> Print
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
   TOOL 3: Outcomes-First Positioning & 1-Page Problem Brief Builder
   ============================================================================ */
interface PositioningState {
  roleOrTrack: string;
  audience: string;
  problem: string;
  humanCraft: string;
  aiMultiplier: string;
  proofOutcome: string;
  targetOrg: string;
}

const DEFAULT_POS: PositioningState = {
  roleOrTrack: 'Operations & Analytics Builder',
  audience: 'regional healthcare & logistics teams',
  problem: 'manual intake bottlenecks and fragile reporting cycles',
  humanCraft: '10 years of frontline workflow empathy and systems judgment',
  aiMultiplier: 'human-in-the-loop AI verification workflows and rapid Python prototypes',
  proofOutcome: 'cut weekly triage hours by 42% with zero compliance regressions',
  targetOrg: 'Acme Health Systems',
};

const PositioningTool: React.FC = () => {
  const [form, setForm] = useState<PositioningState>(() =>
    loadSaved('chpai_studio_positioning_v1', DEFAULT_POS)
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('chpai_studio_positioning_v1', JSON.stringify(form));
    } catch {}
  }, [form]);

  const headline = `${form.roleOrTrack} | Helping ${form.audience} eliminate ${form.problem} through ${form.humanCraft} + AI orchestration`;
  const bio = `I help ${form.audience} solve ${form.problem}. Rather than treating AI as a shortcut, I pair ${form.humanCraft} with ${form.aiMultiplier}. Most recently, I ${form.proofOutcome}. You can inspect my working prototypes, architecture trade-offs, and 3-minute walkthrough demos directly in my portfolio.`;
  const briefMarkdown = `# 1-Page Problem Brief for ${form.targetOrg}\n\n**Prepared by:** ${form.roleOrTrack}\n\n## 1. The Operational Friction Observed\n${form.audience} frequently lose momentum to ${form.problem}.\n\n## 2. Proposed Human + AI Approach\nCombine ${form.humanCraft} with ${form.aiMultiplier}—keeping clear human review gates on every high-stakes decision.\n\n## 3. Verifiable Track Record\nIn a comparable project, this approach ${form.proofOutcome}.\n\n## 4. 30-Day Low-Risk Pilot Idea for ${form.targetOrg}\nRun a single scoped workflow pilot with transparent before/after metrics and a documented handoff guide.\n`;

  const copyAll = () => {
    const full = `LINKEDIN HEADLINE:\n${headline}\n\n60-WORD BIO:\n${bio}\n\n${briefMarkdown}`;
    navigator.clipboard?.writeText(full).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="studio-split">
      <div>
        <p className="eyebrow">Chapters 23, 25, 27 · Appendix I</p>
        <h2 style={{ fontFamily: 'var(--font-display)', margin: '0 0 8px', fontSize: '1.65rem' }}>
          Positioning &amp; 1-Page Problem Brief Builder
        </h2>
        <p style={{ color: 'var(--slate)', margin: '0 0 20px', fontSize: '0.94rem' }}>
          Replace vague job titles and AI buzzwords with an unmistakable value equation rooted in real outcomes.
        </p>

        <div className="field-group">
          <label htmlFor="pos-role">Your Capability Identity (Beyond Old Title)</label>
          <input
            id="pos-role"
            type="text"
            value={form.roleOrTrack}
            onChange={(e) => setForm({ ...form, roleOrTrack: e.target.value })}
          />
        </div>
        <div className="field-group">
          <label htmlFor="pos-aud">Who You Serve (Teams / Industry)</label>
          <input
            id="pos-aud"
            type="text"
            value={form.audience}
            onChange={(e) => setForm({ ...form, audience: e.target.value })}
          />
        </div>
        <div className="field-group">
          <label htmlFor="pos-prob">Costly Problem You Solve</label>
          <input
            id="pos-prob"
            type="text"
            value={form.problem}
            onChange={(e) => setForm({ ...form, problem: e.target.value })}
          />
        </div>
        <div className="field-group">
          <label htmlFor="pos-human">Your Vertical Human Depth (Judgment / Domain)</label>
          <input
            id="pos-human"
            type="text"
            value={form.humanCraft}
            onChange={(e) => setForm({ ...form, humanCraft: e.target.value })}
          />
        </div>
        <div className="field-group">
          <label htmlFor="pos-ai">Your AI Multiplier</label>
          <input
            id="pos-ai"
            type="text"
            value={form.aiMultiplier}
            onChange={(e) => setForm({ ...form, aiMultiplier: e.target.value })}
          />
        </div>
        <div className="field-group">
          <label htmlFor="pos-proof">Concrete Quantified Outcome / Artifact Proof</label>
          <input
            id="pos-proof"
            type="text"
            value={form.proofOutcome}
            onChange={(e) => setForm({ ...form, proofOutcome: e.target.value })}
          />
        </div>
        <div className="field-group">
          <label htmlFor="pos-org">Target Company or Team (for 1-Page Problem Brief)</label>
          <input
            id="pos-org"
            type="text"
            value={form.targetOrg}
            onChange={(e) => setForm({ ...form, targetOrg: e.target.value })}
          />
        </div>
      </div>

      <div className="output-sheet">
        <h3>Live Generated Assets</h3>

        <div style={{ marginBottom: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: 700, color: 'var(--teal-dark)', marginBottom: 6 }}>
            <span>LINKEDIN OUTCOME HEADLINE</span>
            <span>{headline.length} / 220 chars</span>
          </div>
          <div style={{ padding: 14, background: 'var(--paper)', borderRadius: 8, border: '1px solid var(--border)', fontWeight: 600, fontSize: '0.94rem' }}>
            {headline}
          </div>
        </div>

        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--amber-dark)', marginBottom: 6 }}>
            60-WORD NARRATIVE BIO (ABOUT / PERSONAL HUB)
          </div>
          <div style={{ padding: 14, background: 'var(--paper)', borderRadius: 8, border: '1px solid var(--border)', fontSize: '0.92rem', lineHeight: 1.6 }}>
            {bio}
          </div>
        </div>

        <div style={{ marginBottom: 18 }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>
            1-PAGE COMPANY PROBLEM BRIEF DRAFT
          </div>
          <pre
            style={{
              margin: 0,
              padding: 14,
              background: 'var(--navy)',
              color: '#f1f5f9',
              borderRadius: 8,
              fontSize: '0.8rem',
              lineHeight: 1.55,
              whiteSpace: 'pre-wrap',
            }}
          >
            {briefMarkdown}
          </pre>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button type="button" className="btn btn--primary btn--sm" onClick={copyAll}>
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied All!' : 'Copy All Assets'}
          </button>
          <button
            type="button"
            className="btn btn--secondary btn--sm"
            onClick={() => downloadMarkdown('positioning-and-problem-brief.md', `# Positioning Kit\n\n## Headline\n${headline}\n\n## Bio\n${bio}\n\n${briefMarkdown}`)}
          >
            <Download size={14} /> Download .md
          </button>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   TOOL 4: 100-Point Personal Development & Next 1,000 Days Scorecard
   ============================================================================ */
interface ScorecardState {
  horizon: 'Day 1 Baseline' | 'Day 90' | 'Day 365' | 'Day 1,000';
  capabilityStack: number; // out of 35
  opportunityFlywheel: number; // out of 35
  livesTouched: number; // out of 30
  manifesto: string;
}

const DEFAULT_SCORECARD: ScorecardState = {
  horizon: 'Day 1 Baseline',
  capabilityStack: 18,
  opportunityFlywheel: 14,
  livesTouched: 16,
  manifesto:
    'Over the next 1,000 days, I will stop defining myself by past job titles, practice beginner’s mind every week, build tools that solve genuine human problems, and open doors for at least three people climbing behind me.',
};

const ScorecardTool: React.FC = () => {
  const [sc, setSc] = useState<ScorecardState>(() =>
    loadSaved('chpai_studio_scorecard_v1', DEFAULT_SCORECARD)
  );

  useEffect(() => {
    try {
      localStorage.setItem('chpai_studio_scorecard_v1', JSON.stringify(sc));
    } catch {}
  }, [sc]);

  const total = sc.capabilityStack + sc.opportunityFlywheel + sc.livesTouched;
  const band =
    total >= 80
      ? 'Compounding Builder & Mentor'
      : total >= 60
      ? 'Visible AI-Amplified Practitioner'
      : total >= 40
      ? 'Emerging Capability Creator'
      : 'Foundation & Calibration Stage';

  const exportScorecard = () => {
    const md = `# 100-Point Personal Development & Next 1,000 Days Scorecard\n\n- **Horizon:** ${sc.horizon}\n- **Total Score:** ${total} / 100 (${band})\n- **Human-AI Capability Stack:** ${sc.capabilityStack} / 35\n- **Opportunity Flywheel Proof:** ${sc.opportunityFlywheel} / 35\n- **Purpose & Lives Touched:** ${sc.livesTouched} / 30\n\n## My Next 1,000 Days Manifesto\n${sc.manifesto}\n`;
    downloadMarkdown('personal-development-scorecard.md', md);
  };

  return (
    <div className="studio-split">
      <div>
        <p className="eyebrow eyebrow--amber">Chapters 35, 38, 39 · Appendix T</p>
        <h2 style={{ fontFamily: 'var(--font-display)', margin: '0 0 8px', fontSize: '1.65rem' }}>
          100-Point Scorecard &amp; Next 1,000 Days Manifesto
        </h2>
        <p style={{ color: 'var(--slate)', margin: '0 0 20px', fontSize: '0.94rem' }}>
          Combine capability, shipped proof, and Bob Chapman&apos;s Truly Human measure: how your work touches the lives of people.
        </p>

        <div className="field-group">
          <label htmlFor="sc-horizon">Tracking Horizon</label>
          <select
            id="sc-horizon"
            value={sc.horizon}
            onChange={(e) => setSc({ ...sc, horizon: e.target.value as ScorecardState['horizon'] })}
          >
            <option value="Day 1 Baseline">Day 1 Baseline</option>
            <option value="Day 90">Day 90 Checkpoint</option>
            <option value="Day 365">Day 365 Annual Review</option>
            <option value="Day 1,000">Day 1,000 Horizon</option>
          </select>
        </div>

        <div className="slider-row">
          <div className="slider-row__head">
            <label htmlFor="sc-stack" className="slider-row__title">
              1. Human + AI Capability Stack (L1–L5)
            </label>
            <span className="slider-row__score">{sc.capabilityStack} / 35</span>
          </div>
          <input
            id="sc-stack"
            type="range"
            min={0}
            max={35}
            value={sc.capabilityStack}
            onChange={(e) => setSc({ ...sc, capabilityStack: Number(e.target.value) })}
          />
          <div className="slider-row__hint">Weight L3 Cognitive Depth, L4 Human Judgment, and L5 Vision highest (25 of 35 pts).</div>
        </div>

        <div className="slider-row">
          <div className="slider-row__head">
            <label htmlFor="sc-flywheel" className="slider-row__title">
              2. Opportunity Flywheel Shipped Proof (Stages 1–6)
            </label>
            <span className="slider-row__score">{sc.opportunityFlywheel} / 35</span>
          </div>
          <input
            id="sc-flywheel"
            type="range"
            min={0}
            max={35}
            value={sc.opportunityFlywheel}
            onChange={(e) => setSc({ ...sc, opportunityFlywheel: Number(e.target.value) })}
          />
          <div className="slider-row__hint">Working prototypes, demos, public essays, and contribution-first relationships.</div>
        </div>

        <div className="slider-row">
          <div className="slider-row__head">
            <label htmlFor="sc-purpose" className="slider-row__title">
              3. Purpose, Integrity &amp; Lives Touched
            </label>
            <span className="slider-row__score">{sc.livesTouched} / 30</span>
          </div>
          <input
            id="sc-purpose"
            type="range"
            min={0}
            max={30}
            value={sc.livesTouched}
            onChange={(e) => setSc({ ...sc, livesTouched: Number(e.target.value) })}
          />
          <div className="slider-row__hint">Mentorship, generosity, ethical stewardship, and opening doors for the next generation.</div>
        </div>

        <div className="field-group" style={{ marginTop: 16 }}>
          <label htmlFor="sc-manifesto">Letter to Your 1,000-Day Future Self</label>
          <textarea
            id="sc-manifesto"
            rows={4}
            value={sc.manifesto}
            onChange={(e) => setSc({ ...sc, manifesto: e.target.value })}
          />
        </div>
      </div>

      <div className="output-sheet">
        <p className="eyebrow" style={{ marginBottom: 4 }}>{sc.horizon}</p>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 8 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', fontWeight: 700, lineHeight: 1, color: 'var(--navy)' }}>
            {total}
          </span>
          <span style={{ fontSize: '1.1rem', color: 'var(--slate-light)' }}>/ 100</span>
        </div>
        <p style={{ margin: '0 0 20px', fontWeight: 700, color: 'var(--teal-dark)' }}>{band}</p>

        {[
          { label: 'Capability Stack', val: sc.capabilityStack, max: 35, color: '#0F1E36' },
          { label: 'Opportunity Flywheel', val: sc.opportunityFlywheel, max: 35, color: '#0D9488' },
          { label: 'Purpose & Lives Touched', val: sc.livesTouched, max: 30, color: '#D97706' },
        ].map((bar) => (
          <div key={bar.label} style={{ marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: 5 }}>
              <span style={{ fontWeight: 600 }}>{bar.label}</span>
              <span style={{ fontFamily: 'var(--font-mono)' }}>
                {bar.val}/{bar.max}
              </span>
            </div>
            <div style={{ height: 9, background: 'var(--paper)', borderRadius: 99, overflow: 'hidden', border: '1px solid var(--border)' }}>
              <div style={{ width: `${(bar.val / bar.max) * 100}%`, height: '100%', background: bar.color }} />
            </div>
          </div>
        ))}

        <blockquote
          style={{
            margin: '24px 0',
            padding: '16px 20px',
            background: 'var(--paper)',
            borderLeft: '4px solid var(--amber)',
            borderRadius: '0 8px 8px 0',
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: '0.96rem',
            color: 'var(--navy)',
          }}
        >
          &ldquo;{sc.manifesto}&rdquo;
        </blockquote>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button type="button" className="btn btn--primary btn--sm" onClick={exportScorecard}>
            <Download size={14} /> Export Manifesto &amp; Scorecard
          </button>
          <button type="button" className="btn btn--secondary btn--sm" onClick={() => window.print()}>
            <Printer size={14} /> Print
          </button>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   Main StudioPage Container
   ============================================================================ */
export const StudioPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const raw = searchParams.get('tool') as StudioTool | null;
  const activeTool: StudioTool =
    raw && ['assessment', 'sprint', 'positioning', 'scorecard'].includes(raw) ? raw : 'assessment';

  useEffect(() => {
    document.title = 'Interactive Action Studio — Cultivating Human Potential in the Age of AI';
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const selectTool = (t: StudioTool) => setSearchParams({ tool: t });

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow eyebrow--amber">Interactive Action Studio</p>
          <h1>Put the Book Into Practice Today</h1>
          <p>
            Four live, browser-saved interactive tools distilled directly from the book&apos;s frameworks and appendices.
            Your entries stay private on your device and export cleanly to Markdown or print.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 12 }}>
        <div className="container">
          <div className="studio-nav no-print" role="tablist" aria-label="Action Studio tools">
            <button
              type="button"
              role="tab"
              id="studio-tab-assessment"
              aria-selected={activeTool === 'assessment'}
              className={`studio-nav__btn ${activeTool === 'assessment' ? 'is-active' : ''}`}
              onClick={() => selectTool('assessment')}
            >
              <div className="studio-nav__num">TOOL 01 · CH. 36</div>
              <div className="studio-nav__title">6-Axis Capability Radar</div>
            </button>
            <button
              type="button"
              role="tab"
              id="studio-tab-sprint"
              aria-selected={activeTool === 'sprint'}
              className={`studio-nav__btn ${activeTool === 'sprint' ? 'is-active' : ''}`}
              onClick={() => selectTool('sprint')}
            >
              <div className="studio-nav__num">TOOL 02 · CH. 37</div>
              <div className="studio-nav__title">90-Day Sprint Planner</div>
            </button>
            <button
              type="button"
              role="tab"
              id="studio-tab-positioning"
              aria-selected={activeTool === 'positioning'}
              className={`studio-nav__btn ${activeTool === 'positioning' ? 'is-active' : ''}`}
              onClick={() => selectTool('positioning')}
            >
              <div className="studio-nav__num">TOOL 03 · CH. 23–27</div>
              <div className="studio-nav__title">Positioning &amp; Problem Brief</div>
            </button>
            <button
              type="button"
              role="tab"
              id="studio-tab-scorecard"
              aria-selected={activeTool === 'scorecard'}
              className={`studio-nav__btn ${activeTool === 'scorecard' ? 'is-active' : ''}`}
              onClick={() => selectTool('scorecard')}
            >
              <div className="studio-nav__num">TOOL 04 · CH. 35–39</div>
              <div className="studio-nav__title">100-Point &amp; 1,000-Day Scorecard</div>
            </button>
          </div>

          <div className="studio-workspace">
            {activeTool === 'assessment' && <AssessmentTool />}
            {activeTool === 'sprint' && <SprintPlannerTool />}
            {activeTool === 'positioning' && <PositioningTool />}
            {activeTool === 'scorecard' && <ScorecardTool />}
          </div>
        </div>
      </section>
    </main>
  );
};

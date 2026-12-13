import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Search } from 'lucide-react';
import { useBook } from '../context/BookContext';

const CATEGORIES = [
  'All',
  'Assess & Think',
  'AI Workflows & Sprint',
  'Brand & Portfolio',
  'Network, Hire & Sustain',
];

export const AppendicesPage: React.FC = () => {
  const { data } = useBook();
  const [category, setCategory] = useState('All');
  const [filterText, setFilterText] = useState('');

  const filtered = useMemo(() => {
    if (!data) return [];
    const q = filterText.trim().toLowerCase();
    return data.appendices.filter((app) => {
      const catOk = category === 'All' || app.category === category;
      const textOk =
        !q ||
        app.title.toLowerCase().includes(q) ||
        `appendix ${app.letter.toLowerCase()}`.includes(q) ||
        app.category.toLowerCase().includes(q) ||
        app.linkedChapters.some((c) => `ch ${c}`.includes(q) || String(c) === q);
      return catOk && textOk;
    });
  }, [data, category, filterText]);

  if (!data) return null;

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Practical Appendices A–T</p>
          <h1>20 Field-Ready Templates, Checklists &amp; Scorecards</h1>
          <p>
            Every appendix pairs a crisp visual reference diagram with copy-paste fillable Markdown worksheets,
            realistic worked examples, audience tracks for students and professionals, and ethical AI prompts.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 32 }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 14,
              marginBottom: 24,
            }}
          >
            <div className="filter-pills" style={{ margin: 0 }}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${category === cat ? 'is-active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: 'var(--paper)',
                border: '1px solid var(--border-strong)',
                borderRadius: 'var(--radius-sm)',
                padding: '7px 12px',
                minWidth: 250,
              }}
            >
              <Search size={15} color="#64748b" />
              <input
                type="text"
                placeholder="Filter appendices (e.g. GitHub, 90-day)..."
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                style={{
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontSize: '0.88rem',
                  width: '100%',
                  color: 'var(--navy)',
                }}
              />
            </div>
          </div>

          <div className="appendices-grid">
            {filtered.map((app) => (
              <Link key={app.letter} to={`/appendix/${app.slug}`} className="appendix-card">
                <div className="appendix-card__thumb">
                  <img src={app.diagramUrl} alt={`Appendix ${app.letter}: ${app.title} diagram`} loading="lazy" />
                </div>
                <div className="appendix-card__body">
                  <div className="appendix-card__meta">
                    <span className="appendix-card__letter">APPENDIX {app.letter}</span>
                    <span className="appendix-card__cat">{app.category}</span>
                  </div>
                  <h3>{app.title}</h3>
                  <div className="chip-row" style={{ marginTop: 4 }}>
                    {app.linkedChapters.slice(0, 4).map((chNum) => (
                      <span key={chNum} className="chapter-chip" style={{ fontSize: '0.73rem' }}>
                        Ch. {chNum}
                      </span>
                    ))}
                  </div>
                  <div
                    style={{
                      marginTop: 'auto',
                      paddingTop: 12,
                      borderTop: '1px solid var(--border)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.82rem',
                      color: 'var(--slate-light)',
                    }}
                  >
                    <span>~{app.estimatedMinutes} min worksheet · {app.wordCount.toLocaleString()} words</span>
                    <span style={{ color: 'var(--teal-dark)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      Open <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div
            style={{
              marginTop: 40,
              padding: '24px 28px',
              background: 'var(--navy)',
              color: 'var(--cream)',
              borderRadius: 'var(--radius-lg)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div>
              <h3 style={{ fontFamily: 'var(--font-display)', margin: '0 0 6px', fontSize: '1.35rem' }}>
                Want to run the flagship tools interactively right now?
              </h3>
              <p style={{ margin: 0, color: '#cbd5e1', fontSize: '0.94rem' }}>
                Try the live 6-Axis Radar Assessment, 90-Day Sprint Planner, Positioning Builder, and 100-Point Scorecard in the Action Studio.
              </p>
            </div>
            <Link to="/studio" className="btn btn--teal">
              <Compass size={16} />
              Launch Action Studio
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

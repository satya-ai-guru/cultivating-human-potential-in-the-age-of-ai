import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, CheckCircle2, Compass, X } from 'lucide-react';
import { useBook } from '../context/BookContext';

export const ProgressDrawer: React.FC = () => {
  const {
    data,
    allChapters,
    completedChapters,
    bookmarkedRoutes,
    lastVisitedRoute,
    progressOpen,
    setProgressOpen,
    toggleBookmark,
  } = useBook();

  if (!progressOpen || !data) return null;

  const pct = Math.round((completedChapters.length / Math.max(allChapters.length, 1)) * 100);
  const nextUnread = allChapters.find((c) => !completedChapters.includes(c.chapterNumber)) || allChapters[0];

  const resolveBookmarkLabel = (route: string) => {
    const ch = allChapters.find((c) => `/chapter/${c.slug}` === route);
    if (ch) return `Ch. ${ch.chapterNumber}: ${ch.title}`;
    const app = data.appendices.find((a) => `/appendix/${a.slug}` === route);
    if (app) return `Appendix ${app.letter}: ${app.title}`;
    const fm = data.frontMatter.find((f) => `/front-matter/${f.slug}` === route);
    if (fm) return fm.title;
    return route;
  };

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Your reading progress and bookmarks"
      onClick={() => setProgressOpen(false)}
    >
      <aside className="progress-drawer" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', margin: 0, fontSize: '1.3rem' }}>
            Your Reading Journey
          </h3>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => setProgressOpen(false)}
            aria-label="Close progress drawer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="output-sheet">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
            <span style={{ fontWeight: 700, fontSize: '0.92rem' }}>Book Completion</span>
            <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--teal-dark)', fontWeight: 700 }}>
              {completedChapters.length} / {allChapters.length} ({pct}%)
            </span>
          </div>
          <div
            style={{
              height: 8,
              borderRadius: 99,
              background: 'var(--cream-deep)',
              overflow: 'hidden',
              marginBottom: 14,
            }}
          >
            <div style={{ width: `${pct}%`, height: '100%', background: 'var(--teal)', transition: 'width 250ms ease' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {lastVisitedRoute && (
              <Link
                to={lastVisitedRoute}
                className="btn btn--primary btn--sm"
                onClick={() => setProgressOpen(false)}
              >
                Resume Last Page
              </Link>
            )}
            {nextUnread && (
              <Link
                to={`/chapter/${nextUnread.slug}`}
                className="btn btn--secondary btn--sm"
                onClick={() => setProgressOpen(false)}
              >
                Next Unread: Ch. {nextUnread.chapterNumber}
              </Link>
            )}
          </div>
        </div>

        <div>
          <h4 style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--slate-light)', margin: '0 0 10px' }}>
            <Bookmark size={13} style={{ display: 'inline', marginRight: 6 }} />
            Saved Bookmarks ({bookmarkedRoutes.length})
          </h4>
          {bookmarkedRoutes.length === 0 ? (
            <p style={{ fontSize: '0.86rem', color: 'var(--slate-light)', margin: 0 }}>
              Bookmark any chapter or appendix while reading to build your personal quick-reference shelf.
            </p>
          ) : (
            <div style={{ display: 'grid', gap: 8 }}>
              {bookmarkedRoutes.map((route) => (
                <div
                  key={route}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    padding: '9px 12px',
                    background: 'var(--cream)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <Link
                    to={route}
                    style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--navy)' }}
                    onClick={() => setProgressOpen(false)}
                  >
                    {resolveBookmarkLabel(route)}
                  </Link>
                  <button
                    type="button"
                    className="btn btn--ghost btn--sm"
                    onClick={() => toggleBookmark(route)}
                    aria-label="Remove bookmark"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h4 style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--slate-light)', margin: '0 0 10px' }}>
            <CheckCircle2 size={13} style={{ display: 'inline', marginRight: 6 }} />
            Progress by Part
          </h4>
          <div style={{ display: 'grid', gap: 8 }}>
            {data.parts.map((part) => {
              const doneCount = part.chapters.filter((c) => completedChapters.includes(c.chapterNumber)).length;
              return (
                <div
                  key={part.partNumber}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.84rem',
                    padding: '6px 0',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  <span style={{ color: 'var(--navy)', fontWeight: 500 }}>
                    Part {part.roman}: {part.title}
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', color: doneCount === part.chapters.length ? 'var(--teal-dark)' : 'var(--slate-light)' }}>
                    {doneCount}/{part.chapters.length}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <Link
          to="/studio"
          className="btn btn--teal"
          style={{ marginTop: 'auto' }}
          onClick={() => setProgressOpen(false)}
        >
          <Compass size={16} />
          Open Interactive Action Studio
        </Link>
      </aside>
    </div>
  );
};

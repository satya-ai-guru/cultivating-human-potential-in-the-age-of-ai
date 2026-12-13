import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Bookmark, Download, Printer } from 'lucide-react';
import { useBook } from '../context/BookContext';
import { MarkdownRenderer } from '../components/MarkdownRenderer';

export const AppendixDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data, bookmarkedRoutes, toggleBookmark, setLastVisitedRoute, getChapterByNumber } = useBook();
  const [markdown, setMarkdown] = useState('');
  const [loading, setLoading] = useState(true);

  const app = data?.appendices.find((a) => a.slug === slug);
  const currentRoute = app ? `/appendix/${app.slug}` : '/appendices';

  useEffect(() => {
    if (!app) return;
    setLastVisitedRoute(currentRoute);
    document.title = `Appendix ${app.letter}: ${app.title} — Cultivating Human Potential in the Age of AI`;
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    let active = true;
    setLoading(true);
    fetch(app.guideUrl)
      .then((res) => res.text())
      .then((txt) => {
        if (active) {
          setMarkdown(txt);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setMarkdown('Unable to load appendix worksheet.');
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [app, currentRoute, setLastVisitedRoute]);

  if (!data || !app) {
    return (
      <div className="container section">
        <h2>Appendix not found</h2>
        <Link to="/appendices" className="btn btn--primary">
          Back to Appendices A–T
        </Link>
      </div>
    );
  }

  const idx = data.appendices.findIndex((a) => a.slug === app.slug);
  const prevApp = idx > 0 ? data.appendices[idx - 1] : null;
  const nextApp = idx < data.appendices.length - 1 ? data.appendices[idx + 1] : null;
  const isBookmarked = bookmarkedRoutes.includes(currentRoute);

  const handleDownloadMarkdown = () => {
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Appendix-${app.letter}-${app.slug}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main>
      <section className="page-hero">
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="reader-breadcrumb">
            <Link to="/">Book Home</Link>
            <span>/</span>
            <Link to="/appendices">Appendices A–T</Link>
            <span>/</span>
            <span>Appendix {app.letter}</span>
          </div>

          <h1>
            Appendix {app.letter}: {app.title}
          </h1>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 14,
              marginTop: 18,
            }}
          >
            <div className="chip-row">
              <span className="chapter-chip" style={{ background: 'var(--teal-soft)', borderColor: 'transparent', color: 'var(--teal-dark)' }}>
                {app.category}
              </span>
              {app.linkedChapters.map((chNum) => {
                const ch = getChapterByNumber(chNum);
                return ch ? (
                  <Link key={chNum} to={`/chapter/${ch.slug}`} className="chapter-chip">
                    Ch. {ch.chapterNumber}: {ch.title.split(':')[0]}
                  </Link>
                ) : null;
              })}
            </div>

            <div className="reader-controls no-print">
              <button type="button" className="control-btn" onClick={handleDownloadMarkdown}>
                <Download size={14} /> Download .md
              </button>
              <button type="button" className="control-btn" onClick={() => window.print()}>
                <Printer size={14} /> Print
              </button>
              <button
                type="button"
                className={`control-btn ${isBookmarked ? 'is-active' : ''}`}
                onClick={() => toggleBookmark(currentRoute)}
              >
                <Bookmark size={14} /> {isBookmarked ? 'Saved' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--paper" style={{ paddingTop: 40 }}>
        <div className="container" style={{ maxWidth: 840 }}>
          {loading ? (
            <p style={{ color: 'var(--slate-light)' }}>Loading worksheet...</p>
          ) : (
            <MarkdownRenderer
              markdown={markdown}
              baseAssetUrl={`/book-content/${app.path}`}
              storageKey={`app_${app.letter}`}
            />
          )}

          <nav className="chapter-pager no-print" aria-label="Appendix pagination">
            {prevApp ? (
              <Link to={`/appendix/${prevApp.slug}`} className="pager-link">
                <span className="pager-link__dir">← Appendix {prevApp.letter}</span>
                <span className="pager-link__title">{prevApp.title}</span>
              </Link>
            ) : (
              <Link to="/appendices" className="pager-link">
                <span className="pager-link__dir">← All Appendices</span>
                <span className="pager-link__title">Practical Appendices A–T</span>
              </Link>
            )}
            {nextApp ? (
              <Link to={`/appendix/${nextApp.slug}`} className="pager-link pager-link--next">
                <span className="pager-link__dir">Appendix {nextApp.letter} →</span>
                <span className="pager-link__title">{nextApp.title}</span>
              </Link>
            ) : (
              <Link to="/studio" className="pager-link pager-link--next">
                <span className="pager-link__dir">Act Now →</span>
                <span className="pager-link__title">Open Interactive Action Studio</span>
              </Link>
            )}
          </nav>
        </div>
      </section>
    </main>
  );
};

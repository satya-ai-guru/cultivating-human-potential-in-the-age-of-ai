import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  Image as ImageIcon,
  Layers,
  Wrench,
  X,
} from 'lucide-react';
import { useBook } from '../context/BookContext';
import { MarkdownRenderer, type TocHeading } from '../components/MarkdownRenderer';

type ChapterTab = 'narrative' | 'research' | 'visuals' | 'toolkit';

export const ChapterPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    data,
    allChapters,
    completedChapters,
    bookmarkedRoutes,
    preferences,
    updatePreferences,
    toggleChapterComplete,
    toggleBookmark,
    setLastVisitedRoute,
    getChapterBySlug,
  } = useBook();

  const tabParam = (searchParams.get('tab') as ChapterTab) || 'narrative';
  const activeTab: ChapterTab = ['narrative', 'research', 'visuals', 'toolkit'].includes(tabParam)
    ? tabParam
    : 'narrative';

  const [markdown, setMarkdown] = useState<string>('');
  const [loadingDoc, setLoadingDoc] = useState<boolean>(true);
  const [headings, setHeadings] = useState<TocHeading[]>([]);
  const [scrollPct, setScrollPct] = useState<number>(0);
  const [galleryLightbox, setGalleryLightbox] = useState<{ url: string; label: string } | null>(null);

  const chapter = slug ? getChapterBySlug(slug) : allChapters[0];
  const currentRoute = chapter ? `/chapter/${chapter.slug}` : '/chapter';

  // Record last visited route & page title
  useEffect(() => {
    if (!chapter) return;
    setLastVisitedRoute(currentRoute);
    document.title = `Ch. ${chapter.chapterNumber}: ${chapter.title} — Cultivating Human Potential in the Age of AI`;
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [chapter, currentRoute, activeTab, setLastVisitedRoute]);

  // Fetch markdown for current tab
  useEffect(() => {
    if (!chapter) return;
    let active = true;
    setLoadingDoc(true);
    const url =
      activeTab === 'narrative'
        ? chapter.files.narrative
        : activeTab === 'research'
        ? chapter.files.research
        : activeTab === 'visuals'
        ? chapter.files.diagrams
        : chapter.files.toolkit;

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error('Unable to load chapter document');
        return res.text();
      })
      .then((txt) => {
        if (active) {
          setMarkdown(txt);
          setLoadingDoc(false);
        }
      })
      .catch(() => {
        if (active) {
          setMarkdown('Unable to load this section right now.');
          setLoadingDoc(false);
        }
      });

    return () => {
      active = false;
    };
  }, [chapter, activeTab]);

  // Reading scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollPct(0);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100))));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleHeadings = useCallback((h: TocHeading[]) => {
    setHeadings(h);
  }, []);

  const linkedAppendices = useMemo(() => {
    if (!data || !chapter) return [];
    return data.appendices.filter((a) => a.linkedChapters.includes(chapter.chapterNumber));
  }, [data, chapter]);

  if (!data || !chapter) {
    return (
      <div className="container section">
        <h2>Chapter not found</h2>
        <Link to="/" className="btn btn--primary">
          Return to Book Overview
        </Link>
      </div>
    );
  }

  const chapterIndex = allChapters.findIndex((c) => c.slug === chapter.slug);
  const prevChapter = chapterIndex > 0 ? allChapters[chapterIndex - 1] : null;
  const nextChapter = chapterIndex < allChapters.length - 1 ? allChapters[chapterIndex + 1] : null;
  const isCompleted = completedChapters.includes(chapter.chapterNumber);
  const isBookmarked = bookmarkedRoutes.includes(currentRoute);

  const proseClass = [
    preferences.fontFamily === 'sans' ? 'prose--sans' : '',
    preferences.fontSize === 'sm' ? 'prose--sm' : preferences.fontSize === 'lg' ? 'prose--lg' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const setTab = (tab: ChapterTab) => {
    setSearchParams(tab === 'narrative' ? {} : { tab });
  };

  return (
    <>
      <div className="reading-progress-track" aria-hidden="true">
        <div className="reading-progress-bar" style={{ width: `${scrollPct}%` }} />
      </div>

      <div className="reader-shell">
        {/* Left Sidebar: Full 8-Part TOC */}
        <aside className="reader-sidebar" aria-label="Book table of contents">
          <div style={{ marginBottom: 14, padding: '0 10px' }}>
            <Link
              to="/front-matter/author-note"
              style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--teal-dark)' }}
            >
              ← Front Matter &amp; Frameworks
            </Link>
          </div>
          {data.parts.map((part) => (
            <div key={part.partNumber} className="reader-sidebar__part">
              <div className="reader-sidebar__part-label">
                Part {part.roman} · {part.title}
              </div>
              {part.chapters.map((ch) => {
                const active = ch.slug === chapter.slug;
                const done = completedChapters.includes(ch.chapterNumber);
                return (
                  <Link
                    key={ch.slug}
                    to={`/chapter/${ch.slug}`}
                    className={`reader-sidebar__link ${active ? 'is-active' : ''}`}
                  >
                    <span className="reader-sidebar__ch-num">
                      {String(ch.chapterNumber).padStart(2, '0')}
                    </span>
                    <span style={{ flex: 1 }}>{ch.title}</span>
                    {done && (
                      <CheckCircle2
                        size={13}
                        color={active ? '#5EEAD4' : '#0D9488'}
                        style={{ flexShrink: 0, marginTop: 2 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </aside>

        {/* Center Editorial Canvas */}
        <article className="reader-main">
          <header className="reader-header">
            <div className="reader-breadcrumb">
              <Link to="/">Book Home</Link>
              <span>/</span>
              <span>
                Part {chapter.partRoman}: {chapter.partTitle}
              </span>
              <span>/</span>
              <span>Chapter {chapter.chapterNumber}</span>
            </div>

            <h1>{chapter.title}</h1>
            {chapter.subtitle && <p className="reader-header__subtitle">{chapter.subtitle}</p>}

            <div className="reader-meta-bar">
              <div className="reader-meta-group">
                <span>{chapter.readingTimeMinutes} min narrative</span>
                <span>·</span>
                <span>{chapter.wordCount.toLocaleString()} words</span>
                <span>·</span>
                <span>{chapter.totalPackageWords.toLocaleString()} full package</span>
              </div>

              <div className="reader-controls no-print">
                <button
                  type="button"
                  className="control-btn"
                  title="Switch Serif / Sans typography"
                  onClick={() =>
                    updatePreferences({
                      fontFamily: preferences.fontFamily === 'serif' ? 'sans' : 'serif',
                    })
                  }
                >
                  {preferences.fontFamily === 'serif' ? 'Serif' : 'Sans'}
                </button>
                <button
                  type="button"
                  className="control-btn"
                  title="Cycle text size"
                  onClick={() =>
                    updatePreferences({
                      fontSize:
                        preferences.fontSize === 'sm'
                          ? 'md'
                          : preferences.fontSize === 'md'
                          ? 'lg'
                          : 'sm',
                    })
                  }
                >
                  Aa ({preferences.fontSize.toUpperCase()})
                </button>
                <button
                  type="button"
                  id="btn-bookmark-chapter"
                  className={`control-btn ${isBookmarked ? 'is-active' : ''}`}
                  onClick={() => toggleBookmark(currentRoute)}
                >
                  <Bookmark size={13} />
                  {isBookmarked ? 'Saved' : 'Save'}
                </button>
                <button
                  type="button"
                  id="btn-complete-chapter"
                  className={`control-btn ${isCompleted ? 'is-active' : ''}`}
                  onClick={() => toggleChapterComplete(chapter.chapterNumber)}
                >
                  <CheckCircle2 size={13} />
                  {isCompleted ? 'Completed' : 'Mark Read'}
                </button>
              </div>
            </div>

            {chapter.featuredQuote && (
              <blockquote
                style={{
                  margin: '0 0 24px',
                  padding: '16px 22px',
                  background: 'var(--cream)',
                  borderLeft: '4px solid var(--amber)',
                  borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                }}
              >
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontStyle: 'italic',
                    fontSize: '1.05rem',
                    margin: '0 0 6px',
                    color: 'var(--navy)',
                  }}
                >
                  &ldquo;{chapter.featuredQuote.text}&rdquo;
                </p>
                <footer style={{ fontSize: '0.82rem', color: 'var(--slate)' }}>
                  — <strong>{chapter.featuredQuote.author}</strong>, {chapter.featuredQuote.source}
                </footer>
              </blockquote>
            )}
          </header>

          {/* 4-Tab Chapter Suite Switcher */}
          <div className="chapter-tabs no-print" role="tablist" aria-label="Chapter resources">
            <button
              type="button"
              role="tab"
              id="tab-narrative"
              aria-selected={activeTab === 'narrative'}
              className={`chapter-tab ${activeTab === 'narrative' ? 'is-active' : ''}`}
              onClick={() => setTab('narrative')}
            >
              <BookOpen size={15} />
              Narrative
            </button>
            <button
              type="button"
              role="tab"
              id="tab-research"
              aria-selected={activeTab === 'research'}
              className={`chapter-tab ${activeTab === 'research' ? 'is-active' : ''}`}
              onClick={() => setTab('research')}
            >
              <FlaskConical size={15} />
              Research &amp; Evidence
            </button>
            <button
              type="button"
              role="tab"
              id="tab-visuals"
              aria-selected={activeTab === 'visuals'}
              className={`chapter-tab ${activeTab === 'visuals' ? 'is-active' : ''}`}
              onClick={() => setTab('visuals')}
            >
              <ImageIcon size={15} />
              Visuals &amp; Diagrams
            </button>
            <button
              type="button"
              role="tab"
              id="tab-toolkit"
              aria-selected={activeTab === 'toolkit'}
              className={`chapter-tab ${activeTab === 'toolkit' ? 'is-active' : ''}`}
              onClick={() => setTab('toolkit')}
            >
              <Wrench size={15} />
              Action Toolkit
            </button>
          </div>

          {/* Visuals Gallery Header inside Visuals Tab */}
          {activeTab === 'visuals' && (
            <div className="visuals-gallery" style={{ marginBottom: 40 }}>
              {chapter.visuals.illustrations.map((img) => (
                <figure key={img.url} className="visual-figure" style={{ margin: 0 }}>
                  <img
                    src={img.url}
                    alt={img.label}
                    onClick={() => setGalleryLightbox({ url: img.url, label: img.label })}
                  />
                  <figcaption className="visual-figure__bar">
                    <span className="visual-figure__title">{img.label}</span>
                    <span className="visual-figure__kind">{img.kind} · Click to zoom</span>
                  </figcaption>
                </figure>
              ))}
              {chapter.visuals.diagrams.map((diag) => (
                <figure key={diag.url} className="visual-figure" style={{ margin: 0 }}>
                  <img
                    src={diag.url}
                    alt={diag.label}
                    onClick={() => setGalleryLightbox({ url: diag.url, label: diag.label })}
                  />
                  <figcaption className="visual-figure__bar">
                    <span className="visual-figure__title">{diag.label}</span>
                    <span className="visual-figure__kind">Architectural SVG · Click to zoom</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {/* Markdown Body */}
          {loadingDoc ? (
            <div style={{ maxWidth: 760, margin: '48px auto', color: 'var(--slate-light)' }}>
              Loading chapter content...
            </div>
          ) : (
            <MarkdownRenderer
              markdown={markdown}
              baseAssetUrl={`/book-content/${chapter.path}`}
              storageKey={`${chapter.slug}_${activeTab}`}
              className={proseClass}
              onHeadingsExtracted={handleHeadings}
            />
          )}

          {/* Chapter Completion CTA + Prev/Next Pager */}
          <div
            className="no-print"
            style={{
              maxWidth: 760,
              margin: '44px auto 0',
              padding: '20px 24px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--cream)',
              border: '1px solid var(--border)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 14,
            }}
          >
            <div>
              <strong style={{ display: 'block', fontSize: '0.96rem', color: 'var(--navy)' }}>
                {isCompleted ? 'You completed Chapter ' + chapter.chapterNumber : 'Finished this chapter?'}
              </strong>
              <span style={{ fontSize: '0.86rem', color: 'var(--slate)' }}>
                Try the Action Toolkit tab or jump to the next chapter to keep your momentum going.
              </span>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              {activeTab !== 'toolkit' && (
                <button type="button" className="btn btn--secondary btn--sm" onClick={() => setTab('toolkit')}>
                  <Wrench size={14} /> Open Toolkit
                </button>
              )}
              <button
                type="button"
                className={`btn btn--sm ${isCompleted ? 'btn--teal' : 'btn--primary'}`}
                onClick={() => toggleChapterComplete(chapter.chapterNumber)}
              >
                <CheckCircle2 size={14} />
                {isCompleted ? 'Completed' : 'Mark Chapter Complete'}
              </button>
            </div>
          </div>

          <nav className="chapter-pager no-print" aria-label="Chapter pagination">
            {prevChapter ? (
              <Link to={`/chapter/${prevChapter.slug}`} className="pager-link">
                <span className="pager-link__dir">← Previous · Ch. {prevChapter.chapterNumber}</span>
                <span className="pager-link__title">{prevChapter.title}</span>
              </Link>
            ) : (
              <Link to="/front-matter/central-thesis" className="pager-link">
                <span className="pager-link__dir">← Front Matter</span>
                <span className="pager-link__title">Central Thesis &amp; Frameworks</span>
              </Link>
            )}

            {nextChapter ? (
              <Link to={`/chapter/${nextChapter.slug}`} className="pager-link pager-link--next">
                <span className="pager-link__dir">Next · Ch. {nextChapter.chapterNumber} →</span>
                <span className="pager-link__title">{nextChapter.title}</span>
              </Link>
            ) : (
              <Link to="/appendices" className="pager-link pager-link--next">
                <span className="pager-link__dir">Continue to Appendices →</span>
                <span className="pager-link__title">Practical Appendices A–T</span>
              </Link>
            )}
          </nav>
        </article>

        {/* Right Outline Column */}
        <aside className="reader-outline" aria-label="On this page">
          {headings.length > 0 && (
            <>
              <p className="reader-outline__heading">On This Page</p>
              <ul className="reader-outline__list">
                {headings.slice(0, 14).map((h) => (
                  <li key={h.id} style={{ paddingLeft: h.level === 3 ? 10 : 0 }}>
                    <a href={`#${h.id}`} className="reader-outline__link">
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}

          {chapter.keyTakeaways.length > 0 && (
            <div className="outline-card">
              <h4>Key Takeaways</h4>
              <ul>
                {chapter.keyTakeaways.slice(0, 4).map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </div>
          )}

          {(chapter.capabilityStackLayers.length > 0 || chapter.flywheelStages.length > 0) && (
            <div className="outline-card">
              <h4>Book Frameworks</h4>
              <div className="chip-row">
                {chapter.capabilityStackLayers.map((l) => (
                  <span key={l} className="chapter-chip" style={{ fontSize: '0.73rem' }}>
                    {l}
                  </span>
                ))}
                {chapter.flywheelStages.map((s) => (
                  <span
                    key={s}
                    className="chapter-chip"
                    style={{ fontSize: '0.73rem', background: 'var(--amber-soft)', borderColor: 'transparent' }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {linkedAppendices.length > 0 && (
            <div className="outline-card">
              <h4>
                <Layers size={12} style={{ display: 'inline', marginRight: 5 }} />
                Linked Appendices
              </h4>
              <div style={{ display: 'grid', gap: 6 }}>
                {linkedAppendices.map((app) => (
                  <Link
                    key={app.letter}
                    to={`/appendix/${app.slug}`}
                    style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--teal-dark)' }}
                  >
                    Appendix {app.letter}: {app.title} →
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>

      {galleryLightbox && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setGalleryLightbox(null)}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{galleryLightbox.label}</span>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => setGalleryLightbox(null)}
                aria-label="Close lightbox"
              >
                <X size={18} />
              </button>
            </div>
            <img src={galleryLightbox.url} alt={galleryLightbox.label} />
          </div>
        </div>
      )}
    </>
  );
};

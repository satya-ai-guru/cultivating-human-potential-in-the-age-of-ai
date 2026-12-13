import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { useBook } from '../context/BookContext';
import { MarkdownRenderer } from '../components/MarkdownRenderer';

export const FrontMatterPage: React.FC = () => {
  const { docSlug } = useParams<{ docSlug: string }>();
  const { data, setLastVisitedRoute } = useBook();
  const [markdown, setMarkdown] = useState('');
  const [loading, setLoading] = useState(true);

  const doc = data?.frontMatter.find((d) => d.slug === docSlug) || data?.frontMatter[0];

  useEffect(() => {
    if (!doc) return;
    setLastVisitedRoute(`/front-matter/${doc.slug}`);
    document.title = `${doc.title} — Cultivating Human Potential in the Age of AI`;
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });

    let active = true;
    setLoading(true);
    fetch(`/book-content/${doc.path}`)
      .then((res) => res.text())
      .then((txt) => {
        if (active) {
          setMarkdown(txt);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setMarkdown('Unable to load front matter document.');
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [doc, setLastVisitedRoute]);

  if (!data || !doc) return null;

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">Front Matter &amp; Book Foundations</p>
          <h1>{doc.title}</h1>
          <p>{doc.subtitle}</p>

          <div className="filter-pills" style={{ marginBottom: 0 }}>
            {data.frontMatter.map((item) => (
              <Link
                key={item.slug}
                to={`/front-matter/${item.slug}`}
                className={`filter-pill ${item.slug === doc.slug ? 'is-active' : ''}`}
              >
                {item.title.replace(/^Signature Framework \d+:\s*/, '')}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper" style={{ paddingTop: 48 }}>
        <div className="container" style={{ maxWidth: 860 }}>
          {doc.diagramUrl && (
            <figure className="visual-figure" style={{ margin: '0 0 32px' }}>
              <img src={doc.diagramUrl} alt={doc.title} />
              <figcaption className="visual-figure__bar">
                <span className="visual-figure__title">{doc.title}</span>
                <span className="visual-figure__kind">Architectural Reference SVG</span>
              </figcaption>
            </figure>
          )}

          {loading ? (
            <p style={{ color: 'var(--slate-light)' }}>Loading...</p>
          ) : (
            <MarkdownRenderer
              markdown={markdown}
              baseAssetUrl="/book-content/00-front-matter"
              storageKey={`fm_${doc.slug}`}
            />
          )}

          <div
            style={{
              marginTop: 48,
              paddingTop: 28,
              borderTop: '1px solid var(--border)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: 14,
            }}
          >
            <Link to="/studio?tool=assessment" className="btn btn--secondary">
              Take the 6-Axis Assessment
            </Link>
            <Link
              to="/chapter/ch-01-the-world-is-changing-faster-than-our-mental-models"
              className="btn btn--primary"
            >
              <BookOpen size={16} />
              Begin Chapter 1
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

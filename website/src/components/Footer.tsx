import React from 'react';
import { Link } from 'react-router-dom';
import { useBook } from '../context/BookContext';

export const Footer: React.FC = () => {
  const { data } = useBook();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <h3>Cultivating Human Potential in the Age of AI</h3>
            <p style={{ margin: '0 0 12px', fontSize: '0.92rem', lineHeight: 1.6 }}>
              {data?.book.subtitle ||
                'The Human Skills, Judgment, Agency, and Creativity That Will Define Our Future.'}
            </p>
            <p style={{ margin: 0, fontSize: '0.84rem', color: '#94a3b8' }}>
              By {data?.book.author || 'Satya Gunampalli'} · Powered live from{' '}
              <code style={{ color: '#e2e8f0', background: 'rgba(255,255,255,0.08)', padding: '2px 6px', borderRadius: '4px' }}>
                book-manifest.json
              </code>
            </p>
          </div>

          <div>
            <h4>Start Reading</h4>
            <ul>
              <li>
                <Link to="/front-matter/author-note">Author&apos;s Note</Link>
              </li>
              <li>
                <Link to="/front-matter/central-thesis">Central Thesis</Link>
              </li>
              <li>
                <Link to="/front-matter/framework-1-capability-stack">Framework 1: Capability Stack</Link>
              </li>
              <li>
                <Link to="/front-matter/framework-2-opportunity-flywheel">Framework 2: Opportunity Flywheel</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Interactive Action Studio</h4>
            <ul>
              <li>
                <Link to="/studio?tool=assessment">6-Axis Capability Assessment</Link>
              </li>
              <li>
                <Link to="/studio?tool=sprint">90-Day Transformation Sprint</Link>
              </li>
              <li>
                <Link to="/studio?tool=positioning">Positioning &amp; Problem Brief</Link>
              </li>
              <li>
                <Link to="/studio?tool=scorecard">100-Point &amp; 1,000-Day Scorecard</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Practical Resources</h4>
            <ul>
              <li>
                <Link to="/appendices">All 20 Appendices (A–T)</Link>
              </li>
              <li>
                <Link to="/chapter/ch-23-the-new-career-equation-skills-capabilities-and-outcomes">
                  Part V: Career Reinvention
                </Link>
              </li>
              <li>
                <Link to="/chapter/ch-28-your-digital-identity-is-your-new-professional">
                  Part VI: Build in Public
                </Link>
              </li>
              <li>
                <Link to="/chapter/ch-36-conduct-your-personal-capability-assessment">
                  Part VIII: Personal Roadmap
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>
            {data
              ? `${data.book.stats.parts} Parts · ${data.book.stats.chapters} Chapters · ${data.book.stats.appendices} Practical Appendices · ${data.book.stats.totalWords.toLocaleString()} Total Words`
              : '8 Parts · 39 Chapters · 20 Practical Appendices'}
          </span>
          <span>Progress, checkboxes, and studio worksheets save locally in your browser.</span>
        </div>
      </div>
    </footer>
  );
};

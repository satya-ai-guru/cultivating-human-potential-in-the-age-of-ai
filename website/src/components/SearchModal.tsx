import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useBook } from '../context/BookContext';

export const SearchModal: React.FC = () => {
  const { data, searchOpen, setSearchOpen } = useBook();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [searchOpen]);

  const results = useMemo(() => {
    if (!data) return [];
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      // Show top tools + Ch 1, Ch 23, Ch 36, Appendix A as helpful defaults
      return data.searchIndex.filter(
        (item) =>
          item.type === 'tool' ||
          item.id === 'fm-author-note' ||
          item.id === 'ch-1' ||
          item.id === 'ch-23' ||
          item.id === 'ch-36' ||
          item.id === 'app-A'
      );
    }
    const tokens = trimmed.split(/\s+/);
    return data.searchIndex
      .filter((item) => tokens.every((tok) => item.keywords.includes(tok)))
      .slice(0, 18);
  }, [data, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!searchOpen) return null;

  const handleSelect = (route: string) => {
    setSearchOpen(false);
    navigate(route);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      handleSelect(results[selectedIndex].route);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Search the book"
      onClick={() => setSearchOpen(false)}
    >
      <div className="search-modal" onClick={(e) => e.stopPropagation()} onKeyDown={onKeyDown}>
        <div className="search-modal__input-wrap">
          <Search size={18} color="#475569" />
          <input
            ref={inputRef}
            id="global-search-input"
            type="text"
            className="search-modal__input"
            placeholder="Search chapters, concepts, quotes, appendices, or tools..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
          >
            <X size={16} />
          </button>
        </div>

        <div className="search-modal__results">
          {results.length === 0 ? (
            <div style={{ padding: '28px 18px', textAlign: 'center', color: 'var(--slate-light)' }}>
              No matches for &ldquo;{query}&rdquo;. Try &ldquo;judgment&rdquo;, &ldquo;portfolio&rdquo;,
              &ldquo;LinkedIn&rdquo;, &ldquo;90-day&rdquo;, or &ldquo;radar&rdquo;.
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`search-item ${idx === selectedIndex ? 'is-selected' : ''}`}
                onClick={() => handleSelect(item.route)}
                onMouseEnter={() => setSelectedIndex(idx)}
              >
                <span className="search-item__badge">{item.badge}</span>
                <span className="search-item__title">{item.title}</span>
                {item.subtitle && <span className="search-item__sub">{item.subtitle}</span>}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

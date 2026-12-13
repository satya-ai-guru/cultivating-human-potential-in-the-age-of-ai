import React, { useEffect, useMemo, useRef, useState } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import mermaid from 'mermaid';
import { X } from 'lucide-react';

export interface TocHeading {
  id: string;
  text: string;
  level: number;
}

interface MarkdownRendererProps {
  markdown: string;
  baseAssetUrl: string;
  storageKey: string;
  className?: string;
  onHeadingsExtracted?: (headings: TocHeading[]) => void;
}

let mermaidInitialized = false;
function initMermaidOnce() {
  if (mermaidInitialized) return;
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: 'loose',
    theme: 'base',
    themeVariables: {
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      primaryColor: '#E6F5F3',
      primaryTextColor: '#0F1E36',
      primaryBorderColor: '#0D9488',
      lineColor: '#475569',
      secondaryColor: '#FEF4E4',
      tertiaryColor: '#FAF8F5',
      background: '#FAF8F5',
      mainBkg: '#FFFFFF',
      nodeBorder: '#0F1E36',
      clusterBkg: '#F2EDE4',
      clusterBorder: '#CBD5E1',
      titleColor: '#0F1E36',
      edgeLabelBackground: '#FAF8F5',
    },
  });
  mermaidInitialized = true;
}

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–');
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 64);
}

function resolveRelativeUrl(src: string, baseAssetUrl: string): string {
  if (!src || /^https?:\/\//i.test(src) || src.startsWith('/') || src.startsWith('data:')) {
    return src;
  }
  const cleanRel = src.replace(/^\.\//, '');
  const cleanBase = baseAssetUrl.replace(/\/$/, '');
  return `${cleanBase}/${cleanRel}`;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({
  markdown,
  baseAssetUrl,
  storageKey,
  className = '',
  onHeadingsExtracted,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lightboxImg, setLightboxImg] = useState<{ src: string; alt: string } | null>(null);

  const { sanitizedHtml, headings } = useMemo(() => {
    const extracted: TocHeading[] = [];
    const usedIds = new Set<string>();

    const renderer = new marked.Renderer();

    renderer.heading = function ({ tokens, depth }) {
      const htmlText = this.parser.parseInline(tokens);
      const plainText = decodeHtmlEntities(htmlText.replace(/<[^>]+>/g, ''));
      let id = slugifyHeading(plainText) || `sec-${extracted.length + 1}`;
      if (usedIds.has(id)) {
        let idx = 2;
        while (usedIds.has(`${id}-${idx}`)) idx += 1;
        id = `${id}-${idx}`;
      }
      usedIds.add(id);
      if (depth === 2 || depth === 3) {
        extracted.push({ id, text: plainText, level: depth });
      }
      return `<h${depth} id="${id}">${htmlText}</h${depth}>\n`;
    };

    renderer.image = function ({ href, title, text }) {
      const resolved = resolveRelativeUrl(href || '', baseAssetUrl);
      const safeAlt = (text || '').replace(/"/g, '&quot;');
      const titleAttr = title ? ` title="${title.replace(/"/g, '&quot;')}"` : '';
      return `<img src="${resolved}" alt="${safeAlt}"${titleAttr} loading="lazy" />`;
    };

    renderer.code = function ({ text, lang }) {
      const language = (lang || '').trim().toLowerCase();
      if (language === 'mermaid') {
        const encoded = encodeURIComponent(text);
        return `<div class="mermaid-block" data-mermaid="${encoded}"><pre style="margin:0;background:transparent;color:#475569;padding:0;font-size:0.8rem;">Rendering diagram...</pre></div>\n`;
      }
      const escaped = text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      return `<pre data-copyable="true"><code class="language-${language || 'text'}">${escaped}</code></pre>\n`;
    };

    const rawHtml = marked.parse(markdown || '', {
      gfm: true,
      breaks: false,
      renderer,
    }) as string;

    const clean = DOMPurify.sanitize(rawHtml, {
      ADD_ATTR: ['data-mermaid', 'data-copyable', 'target', 'rel', 'loading'],
      ADD_TAGS: ['input'],
    });

    return { sanitizedHtml: clean, headings: extracted };
  }, [markdown, baseAssetUrl]);

  useEffect(() => {
    onHeadingsExtracted?.(headings);
  }, [headings, onHeadingsExtracted]);

  // Post-render enhancements: Mermaid rendering, Copy buttons, Interactive Checkboxes, Lightbox clicks
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    let cancelled = false;
    initMermaidOnce();

    // 1. Render Mermaid diagrams
    const mermaidEls = Array.from(root.querySelectorAll<HTMLElement>('.mermaid-block[data-mermaid]'));
    mermaidEls.forEach(async (el, idx) => {
      const code = decodeURIComponent(el.getAttribute('data-mermaid') || '');
      if (!code.trim()) return;
      try {
        const uniqueId = `mmd_${storageKey.replace(/[^a-zA-Z0-9]/g, '_')}_${idx}_${Date.now()}`;
        const { svg } = await mermaid.render(uniqueId, code);
        if (!cancelled) {
          el.innerHTML = svg;
        }
      } catch {
        if (!cancelled) {
          el.innerHTML = `<pre style="margin:0;background:transparent;color:#475569;padding:0;font-size:0.82rem;white-space:pre-wrap;">${code
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')}</pre>`;
        }
      }
    });

    // 2. Inject Copy buttons on code / prompt blocks
    const preEls = Array.from(root.querySelectorAll<HTMLElement>('pre[data-copyable="true"]'));
    preEls.forEach((pre) => {
      if (pre.querySelector('.copy-code-btn')) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'copy-code-btn';
      btn.textContent = 'Copy';
      btn.addEventListener('click', () => {
        const text = pre.querySelector('code')?.textContent || '';
        navigator.clipboard?.writeText(text).then(() => {
          btn.textContent = 'Copied!';
          setTimeout(() => {
            btn.textContent = 'Copy';
          }, 1600);
        });
      });
      pre.appendChild(btn);
    });

    // 3. Enable & persist Markdown task checkboxes (including literal [ ] inside worksheet tables & inline `[ ]` code badges)
    const inlineCheckboxCodes = Array.from(root.querySelectorAll<HTMLElement>('code')).filter(
      (c) => c.parentElement?.tagName !== 'PRE' && ['[ ]', '[x]', '[X]', '☐', '☑'].includes((c.textContent || '').trim())
    );
    inlineCheckboxCodes.forEach((codeEl) => {
      const txt = (codeEl.textContent || '').trim();
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = txt === '[x]' || txt === '[X]' || txt === '☑';
      input.setAttribute('aria-label', 'Worksheet checkbox');
      input.style.verticalAlign = 'middle';
      input.style.marginRight = '4px';
      codeEl.replaceWith(input);
    });

    const tableCells = Array.from(root.querySelectorAll<HTMLElement>('td'));
    tableCells.forEach((td) => {
      if (td.querySelector('input[type="checkbox"]')) return;
      const trimmed = (td.textContent || '').trim();
      if (trimmed === '[ ]' || trimmed === '☐') {
        td.innerHTML = '<input type="checkbox" aria-label="Checklist item" />';
      } else if (trimmed === '[x]' || trimmed === '[X]' || trimmed === '☑') {
        td.innerHTML = '<input type="checkbox" checked aria-label="Checklist item" />';
      }
    });

    let savedChecks: Record<string, boolean> = {};
    try {
      savedChecks = JSON.parse(localStorage.getItem(`chpai_checks_${storageKey}`) || '{}');
    } catch {}

    const checkboxes = Array.from(root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'));
    checkboxes.forEach((box, idx) => {
      box.disabled = false;
      if (box.parentElement?.tagName === 'LI') {
        box.parentElement.classList.add('task-list-item');
      }
      const key = `cb_${idx}`;
      if (typeof savedChecks[key] === 'boolean') {
        box.checked = savedChecks[key];
      }
      box.addEventListener('change', () => {
        savedChecks[key] = box.checked;
        try {
          localStorage.setItem(`chpai_checks_${storageKey}`, JSON.stringify(savedChecks));
        } catch {}
      });
    });

    // 4. Open external links in new tab cleanly
    const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('a[href^="http"]'));
    links.forEach((a) => {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
    });

    // 5. Lightbox zoom on images & SVGs
    const imgs = Array.from(root.querySelectorAll<HTMLImageElement>('img'));
    const onImgClick = (e: Event) => {
      const target = e.currentTarget as HTMLImageElement;
      setLightboxImg({ src: target.src, alt: target.alt || 'Book figure' });
    };
    imgs.forEach((img) => img.addEventListener('click', onImgClick));

    return () => {
      cancelled = true;
      imgs.forEach((img) => img.removeEventListener('click', onImgClick));
    };
  }, [sanitizedHtml, storageKey]);

  return (
    <>
      <div
        ref={containerRef}
        className={`prose ${className}`}
        dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
      />

      {lightboxImg && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded figure view"
          onClick={() => setLightboxImg(null)}
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--navy)' }}>
                {lightboxImg.alt}
              </span>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => setLightboxImg(null)}
                aria-label="Close figure lightbox"
              >
                <X size={18} />
              </button>
            </div>
            <img src={lightboxImg.src} alt={lightboxImg.alt} />
          </div>
        </div>
      )}
    </>
  );
};

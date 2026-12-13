import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { ChapterEntry, ReaderPreferences, SiteIndex } from '../types/book';

interface BookContextValue {
  data: SiteIndex | null;
  loading: boolean;
  error: string | null;
  allChapters: ChapterEntry[];
  completedChapters: number[];
  bookmarkedRoutes: string[];
  lastVisitedRoute: string | null;
  preferences: ReaderPreferences;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  progressOpen: boolean;
  setProgressOpen: (open: boolean) => void;
  toggleChapterComplete: (chapterNumber: number) => void;
  toggleBookmark: (route: string) => void;
  setLastVisitedRoute: (route: string) => void;
  updatePreferences: (partial: Partial<ReaderPreferences>) => void;
  getChapterBySlug: (slug: string) => ChapterEntry | undefined;
  getChapterByNumber: (num: number) => ChapterEntry | undefined;
}

const STORAGE_COMPLETED = 'chpai_completed_chapters_v1';
const STORAGE_BOOKMARKS = 'chpai_bookmarks_v1';
const STORAGE_PREFS = 'chpai_reader_prefs_v1';
const STORAGE_LAST_ROUTE = 'chpai_last_route_v1';

const defaultPrefs: ReaderPreferences = {
  fontSize: 'md',
  fontFamily: 'serif',
  audienceLens: 'all',
};

const BookContext = createContext<BookContextValue | undefined>(undefined);

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const BookProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<SiteIndex | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [progressOpen, setProgressOpen] = useState(false);

  const [completedChapters, setCompletedChapters] = useState<number[]>(() =>
    readJson<number[]>(STORAGE_COMPLETED, [])
  );
  const [bookmarkedRoutes, setBookmarkedRoutes] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_BOOKMARKS, [])
  );
  const [preferences, setPreferences] = useState<ReaderPreferences>(() =>
    readJson<ReaderPreferences>(STORAGE_PREFS, defaultPrefs)
  );
  const [lastVisitedRoute, setLastVisitedRouteState] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_LAST_ROUTE);
    } catch {
      return null;
    }
  });

  useEffect(() => {
    let active = true;
    fetch('/data/site-index.json')
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load book index (${res.status})`);
        return res.json() as Promise<SiteIndex>;
      })
      .then((json) => {
        if (active) {
          setData(json);
          setLoading(false);
        }
      })
      .catch((err: Error) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  // Global Cmd/Ctrl + K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setProgressOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const allChapters = useMemo(() => {
    if (!data) return [];
    return data.parts.flatMap((p) => p.chapters);
  }, [data]);

  const toggleChapterComplete = (chapterNumber: number) => {
    setCompletedChapters((prev) => {
      const next = prev.includes(chapterNumber)
        ? prev.filter((n) => n !== chapterNumber)
        : [...prev, chapterNumber].sort((a, b) => a - b);
      try {
        localStorage.setItem(STORAGE_COMPLETED, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const toggleBookmark = (route: string) => {
    setBookmarkedRoutes((prev) => {
      const next = prev.includes(route) ? prev.filter((r) => r !== route) : [...prev, route];
      try {
        localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const setLastVisitedRoute = (route: string) => {
    setLastVisitedRouteState(route);
    try {
      localStorage.setItem(STORAGE_LAST_ROUTE, route);
    } catch {}
  };

  const updatePreferences = (partial: Partial<ReaderPreferences>) => {
    setPreferences((prev) => {
      const next = { ...prev, ...partial };
      try {
        localStorage.setItem(STORAGE_PREFS, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const getChapterBySlug = (slug: string) => allChapters.find((c) => c.slug === slug);
  const getChapterByNumber = (num: number) => allChapters.find((c) => c.chapterNumber === num);

  return (
    <BookContext.Provider
      value={{
        data,
        loading,
        error,
        allChapters,
        completedChapters,
        bookmarkedRoutes,
        lastVisitedRoute,
        preferences,
        searchOpen,
        setSearchOpen,
        progressOpen,
        setProgressOpen,
        toggleChapterComplete,
        toggleBookmark,
        setLastVisitedRoute,
        updatePreferences,
        getChapterBySlug,
        getChapterByNumber,
      }}
    >
      {children}
    </BookContext.Provider>
  );
};

export function useBook(): BookContextValue {
  const ctx = useContext(BookContext);
  if (!ctx) throw new Error('useBook must be used within BookProvider');
  return ctx;
}

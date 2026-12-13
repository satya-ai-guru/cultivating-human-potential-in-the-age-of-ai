import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { BookProvider, useBook } from './context/BookContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { ProgressDrawer } from './components/ProgressDrawer';
import { HomePage } from './pages/HomePage';
import { ChapterPage } from './pages/ChapterPage';
import { FrontMatterPage } from './pages/FrontMatterPage';
import { AppendicesPage } from './pages/AppendicesPage';
import { AppendixDetailPage } from './pages/AppendixDetailPage';
import { StudioPage } from './pages/StudioPage';

const AppShell: React.FC = () => {
  const { loading, error } = useBook();

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: 'var(--cream)' }}>
        <div style={{ textAlign: 'center' }}>
          <img src="/favicon.svg" alt="" style={{ width: 42, height: 42, margin: '0 auto 14px' }} />
          <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--navy)', margin: 0 }}>
            Loading Cultivating Human Potential in the Age of AI...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24 }}>
        <div style={{ maxWidth: 480, textAlign: 'center' }}>
          <h2>Unable to load book-manifest index</h2>
          <p style={{ color: 'var(--slate)' }}>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/chapter/:slug" element={<ChapterPage />} />
          <Route path="/front-matter/:docSlug" element={<FrontMatterPage />} />
          <Route path="/appendices" element={<AppendicesPage />} />
          <Route path="/appendix/:slug" element={<AppendixDetailPage />} />
          <Route path="/studio" element={<StudioPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
      <SearchModal />
      <ProgressDrawer />
    </div>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <BookProvider>
        <AppShell />
      </BookProvider>
    </BrowserRouter>
  );
}

export default App;

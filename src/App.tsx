import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { CaseStudy } from './pages/CaseStudy';
import { CV } from './pages/CV';
import { ContextualNav } from './components/ContextualNav';
import { ThemeProvider } from './contexts/ThemeContext';

/** Routes and page chrome, shared by the browser app and the build-time prerender. */
export function AppContent() {
  return (
    <>
      {/* Skip to content link for accessibility */}
      <a href="#hero" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cv" element={<CV />} />
        <Route path="/case-study/:id" element={<CaseStudy />} />
      </Routes>
      <ContextualNav />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  );
}

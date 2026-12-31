import React, { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';

import { ThemeProvider } from './context/ThemeContext';
import FloatingAppBar from './components/FloatingAppBar';
import ThemeToggle from './components/ThemeToggle';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';

import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Work from './pages/Work';
import Resume from './pages/Resume';
import Contact from './pages/Contact';
import ProjectDetails from './pages/ProjectDetails';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AppRoutes() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-[var(--accent-ink)] relative transition-colors duration-300">
      <div aria-hidden="true" className="grain-overlay" />
      <ScrollProgress />
      <CustomCursor />

      {/* Fixed Top-Right Theme Switch Button with smooth entrance transition */}
      <motion.div
        initial={{ opacity: 0, y: -14, scale: 0.86 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-4 right-4 sm:top-5 sm:right-6 z-50"
      >
        <ThemeToggle className="shadow-[0_10px_28px_-8px_rgba(0,0,0,0.8)] backdrop-blur-md" />
      </motion.div>

      <main className={`flex-1 w-full ${isHome ? '' : 'pb-24 sm:pb-28'}`}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/playground" element={<Navigate to="/skills" replace />} />
            <Route path="/work" element={<Work />} />
            <Route path="/work/:slug" element={<ProjectDetails />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </main>

      <FloatingAppBar />
      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollToTop />
          <AppRoutes />
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}

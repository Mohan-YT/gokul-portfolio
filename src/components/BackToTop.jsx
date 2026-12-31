import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { isOcean } = useTheme();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleClick}
          initial={{ opacity: 0, y: 16, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.85 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Scroll back to top"
          className={`group fixed bottom-[88px] right-4 sm:bottom-[94px] sm:right-6 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#171717]/90 border border-[var(--border-mid)] text-[var(--accent-ink)] backdrop-blur-md flex items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.6)] transition-all duration-300 ${
            isOcean
              ? 'hover:bg-[linear-gradient(180deg,#00101B_0%,#032A4A_28%,#054377_52%,#2567A3_76%,#4591D4_91%,#7EB0DC_100%)] hover:text-[#DCEBF7] hover:border-[#7EB0DC] hover:shadow-[0_10px_24px_-6px_rgba(69,145,212,0.48)]'
              : 'hover:bg-[#F5F1E8] hover:text-[#0A0A0A]'
          }`}
        >
          <ArrowUp
            size={18}
            className="transition-transform duration-300 group-hover:-translate-y-0.5"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Briefcase,
  FileText,
  Home,
  Layers,
  Mail,
  User,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useTheme } from '../context/ThemeContext';

const ICON_MAP = {
  '/': Home,
  '/about': User,
  '/skills': Layers,
  '/work': Briefcase,
  '/resume': FileText,
  '/contact': Mail,
};

/**
 * Instagram-inspired bottom floating app bar.
 * - Tablet & Desktop: Icon + text label.
 * - Mobile: Icons only with crisp active indicator dot.
 * - Scroll behavior: Hides smoothly while actively scrolling, reappears when the page stands still.
 */
export default function FloatingAppBar() {
  const { isOcean } = useTheme();
  const location = useLocation();
  const [visible, setVisible] = useState(true);
  const idleTimerRef = useRef(null);
  const interactingRef = useRef(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    setVisible(true);
    lastScrollYRef.current = window.scrollY;
  }, [location.pathname]);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = Math.abs(currentY - lastScrollYRef.current);
      lastScrollYRef.current = currentY;

      if (delta < 2) return;

      if (!interactingRef.current) {
        setVisible(false);
      }

      if (idleTimerRef.current) {
        window.clearTimeout(idleTimerRef.current);
      }

      idleTimerRef.current = window.setTimeout(() => {
        setVisible(true);
      }, 280);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (idleTimerRef.current) {
        window.clearTimeout(idleTimerRef.current);
      }
    };
  }, []);

  const handleInteractionStart = () => {
    interactingRef.current = true;
    if (idleTimerRef.current) {
      window.clearTimeout(idleTimerRef.current);
    }
    setVisible(true);
  };

  const handleInteractionEnd = () => {
    interactingRef.current = false;
  };

  const isRouteActive = (itemPath) => {
    if (itemPath === '/') return location.pathname === '/';
    if (itemPath === '/work') return location.pathname === '/work' || location.pathname.startsWith('/work/');
    return location.pathname === itemPath;
  };

  return (
    <div className="fixed inset-x-0 bottom-3.5 sm:bottom-5 z-50 px-3 sm:px-6 flex justify-center pointer-events-none">
      <motion.nav
        aria-label="Primary app navigation"
        initial={{ y: 28, opacity: 0 }}
        animate={{
          y: visible ? 0 : 108,
          opacity: visible ? 1 : 0,
          scale: visible ? 1 : 0.96,
        }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        onMouseEnter={handleInteractionStart}
        onMouseLeave={handleInteractionEnd}
        onFocus={handleInteractionStart}
        onBlur={handleInteractionEnd}
        className={`${
          visible ? 'pointer-events-auto' : 'pointer-events-none'
        } relative w-full max-w-[440px] md:max-w-[710px] lg:max-w-[760px] rounded-[24px] sm:rounded-[28px] p-1.5 sm:p-2 backdrop-blur-xl transition-colors duration-400 border ${
          isOcean
            ? 'bg-[#0B1117]/92 border-[rgba(69,145,212,0.42)] shadow-[0_18px_46px_-12px_rgba(0,0,0,0.92),0_10px_28px_-10px_rgba(69,145,212,0.34),inset_0_1px_0_rgba(126,176,220,0.28)]'
            : 'bg-[#121212]/90 border-[rgba(245,241,232,0.22)] shadow-[0_18px_46px_-12px_rgba(0,0,0,0.88),0_8px_24px_-10px_rgba(245,241,232,0.12),inset_0_1px_0_rgba(245,241,232,0.14)]'
        }`}
      >
        <ul className="grid grid-cols-6 items-center gap-0.5 sm:gap-1">
          {SITE_CONFIG.navItems.map((item) => {
            const Icon = ICON_MAP[item.path] || Home;
            const active = isRouteActive(item.path);

            return (
              <li key={item.path} className="relative flex justify-center">
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  aria-label={item.label}
                  title={item.label}
                  className="relative w-full focus-visible:outline-offset-[-2px] rounded-[18px] sm:rounded-[20px]"
                >
                  <motion.span
                    whileTap={{ scale: 0.9 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className={`relative z-10 flex items-center justify-center md:gap-2 min-h-[46px] md:min-h-[46px] px-1 md:px-3 lg:px-4 rounded-[18px] sm:rounded-[20px] transition-colors duration-300 ${
                      active
                        ? isOcean
                          ? 'text-[#DCEBF7]'
                          : 'text-[#F5F1E8]'
                        : isOcean
                        ? 'text-[#89B1D4] hover:text-[#DCEBF7]'
                        : 'text-[#A7A39B] hover:text-[#F5F1E8]'
                    }`}
                  >
                    {/* Shared sliding active highlight (Instagram/iOS tab bar feel) */}
                    {active && (
                      <motion.span
                        layoutId="floating-appbar-active"
                        aria-hidden="true"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 34,
                        }}
                        className={`absolute inset-0 -z-10 rounded-[18px] sm:rounded-[20px] border ${
                          isOcean
                            ? 'bg-[linear-gradient(180deg,#00101B_0%,#032A4A_28%,#054377_52%,#2567A3_76%,#4591D4_91%,#7EB0DC_100%)] border-[rgba(126,176,220,0.58)] shadow-[0_6px_18px_-6px_rgba(69,145,212,0.48)]'
                            : 'bg-[rgba(245,241,232,0.14)] border-[rgba(245,241,232,0.28)] shadow-[0_6px_16px_-8px_rgba(245,241,232,0.22)]'
                        }`}
                      />
                    )}

                    <span className="relative flex flex-col items-center justify-center">
                      <Icon
                        size={20}
                        strokeWidth={active ? 2.3 : 1.75}
                        className="w-[20px] h-[20px] md:w-[17px] md:h-[17px] lg:w-[18px] lg:h-[18px] shrink-0 transition-transform duration-200"
                      />
                      {/* Mobile-only subtle Instagram active dot beneath icon */}
                      <span
                        aria-hidden="true"
                        className={`md:hidden mt-1 h-1 rounded-full transition-all duration-300 ${
                          active
                            ? isOcean
                              ? 'w-1 bg-[#DCEBF7] opacity-100'
                              : 'w-1 bg-[#F5F1E8] opacity-100'
                            : 'w-0 bg-transparent opacity-0'
                        }`}
                      />
                    </span>

                    {/* Label visible on Tablet & Desktop only */}
                    <span className="hidden md:inline text-[12.5px] lg:text-[13.5px] font-semibold tracking-[0.01em] whitespace-nowrap">
                      {item.label}
                    </span>
                  </motion.span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </motion.nav>
    </div>
  );
}

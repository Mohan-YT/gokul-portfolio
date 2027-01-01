import React, { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

// Phones and tablets: switch in one step (no snapshot, overlay or color blend)
const TOUCH_QUERY = "(hover: none), (pointer: coarse)";

// The CSS class covers everything inside <html>; the inline style covers <html>
function setTransitionsOff(off) {
  const root = document.documentElement;
  root.classList.toggle("theme-switching", off);
  root.style.transition = off ? "none" : "";
}

/**
 * Modern animated theme switch icon fixed at the top-right corner.
 * Morphs smoothly between the Warm White orb and the Ocean Blue gradient droplet orb.
 */
export default function ThemeToggle({ className = "" }) {
  const { isOcean, toggleTheme } = useTheme();
  const [rippleKey, setRippleKey] = useState(0);

  const transitionRef = useRef(null);

  const handleToggle = () => {
    const root = document.documentElement;
    const applyTheme = () => {
      setRippleKey((prev) => prev + 1);
      toggleTheme();
    };

    // Touch devices and older browsers: every color changes in the same frame
    if (
      !document.startViewTransition ||
      window.matchMedia(TOUCH_QUERY).matches
    ) {
      setTransitionsOff(true);
      flushSync(applyTheme);
      void root.offsetWidth; // compute the new colors while they are still off
      // Turn transitions back on only after the new colors are on screen
      requestAnimationFrame(() =>
        requestAnimationFrame(() => setTransitionsOff(false)),
      );
      return;
    }

    setTransitionsOff(true);
    const transition = document.startViewTransition(() => {
      // flushSync makes React update the page before the new snapshot is taken
      flushSync(applyTheme);
    });
    transitionRef.current = transition;

    // A quick second tap skips the first transition; that is expected
    transition.ready.catch(() => {});
    transition.finished.finally(() => {
      if (transitionRef.current === transition) {
        setTransitionsOff(false);
      }
    });
  };

  return (
    <motion.button
      type="button"
      onClick={handleToggle}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.9 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      aria-label={
        isOcean
          ? "Switch to classic warm white theme"
          : "Switch to ocean blue gradient theme"
      }
      aria-pressed={isOcean}
      title={
        isOcean
          ? "Theme: Ocean Gradient (click for Warm White)"
          : "Theme: Warm White (click for Ocean Gradient)"
      }
      className={`group relative inline-flex items-center justify-center w-11 h-11 rounded-full shrink-0 overflow-hidden transition-all duration-400 focus-visible:outline-offset-2 ${
        isOcean
          ? "bg-[#051B2C]/90 border border-[rgba(175,208,237,0.5)] shadow-[0_0_22px_-4px_rgba(69,145,212,0.55)] hover:border-[#AFD0ED]"
          : "bg-[#141414] border border-[rgba(245,241,232,0.24)] shadow-[0_0_16px_-6px_rgba(245,241,232,0.3)] hover:border-[rgba(245,241,232,0.65)]"
      } ${className}`}
    >
      {/* Subtle one-shot pulse ring on toggle */}
      <AnimatePresence mode="popLayout">
        {rippleKey > 0 && (
          <motion.span
            key={rippleKey}
            aria-hidden="true"
            initial={{ scale: 0.35, opacity: 0.85 }}
            animate={{ scale: 2.3, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background: isOcean
                ? "radial-gradient(circle, rgba(175,208,237,0.75) 0%, rgba(69,145,212,0.25) 55%, transparent 75%)"
                : "radial-gradient(circle, rgba(245,241,232,0.7) 0%, rgba(245,241,232,0.2) 55%, transparent 75%)",
            }}
          />
        )}
      </AnimatePresence>

      {/* Soft ambient sheen inside button */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: isOcean
            ? "linear-gradient(180deg, rgba(0,16,27,0.2) 0%, rgba(69,145,212,0.22) 60%, rgba(255,255,255,0.24) 100%)"
            : "radial-gradient(circle at 50% 0%, rgba(245,241,232,0.2), transparent 72%)",
        }}
      />

      {/* Animated Morphing Icon */}
      <div className="relative z-10 w-5 h-5 flex items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {isOcean ? (
            <motion.svg
              key="ocean-icon"
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="none"
              aria-hidden="true"
              initial={{ rotate: -110, scale: 0.35, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 110, scale: 0.35, opacity: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              <defs>
                <linearGradient
                  id="oceanToggleGrad"
                  x1="12"
                  y1="2"
                  x2="12"
                  y2="22"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#00101B" />
                  <stop offset="28%" stopColor="#032A4A" />
                  <stop offset="52%" stopColor="#054377" />
                  <stop offset="76%" stopColor="#2567A3" />
                  <stop offset="91%" stopColor="#4591D4" />
                  <stop offset="100%" stopColor="#7EB0DC" />
                </linearGradient>
              </defs>
              {/* Sleek ocean droplet filled with smooth blue gradient */}
              <path
                d="M12 2.4C12 2.4 5.2 10.1 5.2 14.8C5.2 18.6 8.2 21.6 12 21.6C15.8 21.6 18.8 18.6 18.8 14.8C18.8 10.1 12 2.4 12 2.4Z"
                fill="url(#oceanToggleGrad)"
                stroke="#AFD0ED"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              {/* Crisp curved reflection highlight */}
              <path
                d="M9.4 14.6C9.4 16.2 10.3 17.5 11.7 18"
                stroke="#00101B"
                strokeOpacity="0.45"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <circle
                cx="15.1"
                cy="11.2"
                r="1"
                fill="#DCEBF7"
                fillOpacity="0.85"
              />
            </motion.svg>
          ) : (
            <motion.svg
              key="warm-icon"
              viewBox="0 0 24 24"
              width="19"
              height="19"
              fill="none"
              aria-hidden="true"
              initial={{ rotate: 110, scale: 0.35, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -110, scale: 0.35, opacity: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Split editorial contrast orb symbolizing Warm White ↔ Ocean Gradient */}
              <defs>
                <linearGradient
                  id="miniOceanPreview"
                  x1="12"
                  y1="3"
                  x2="12"
                  y2="21"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#00101B" />
                  <stop offset="30%" stopColor="#054377" />
                  <stop offset="55%" stopColor="#4591D4" />
                  <stop offset="75%" stopColor="#AFD0ED" />
                  <stop offset="100%" stopColor="#FFFFFF" />
                </linearGradient>
                <clipPath id="rightHalfClip">
                  <rect x="12" y="0" width="12" height="24" />
                </clipPath>
              </defs>
              <circle cx="12" cy="12" r="7.4" fill="#F5F1E8" />
              <circle
                cx="12"
                cy="12"
                r="7.4"
                fill="url(#miniOceanPreview)"
                clipPath="url(#rightHalfClip)"
              />
              <circle
                cx="12"
                cy="12"
                r="7.4"
                stroke="#F5F1E8"
                strokeWidth="1.35"
              />
              <path
                d="M12 2.2V3.8M12 20.2V21.8M2.2 12H3.8M20.2 12H21.8"
                stroke="#F5F1E8"
                strokeWidth="1.4"
                strokeLinecap="round"
                opacity="0.78"
              />
            </motion.svg>
          )}
        </AnimatePresence>
      </div>
    </motion.button>
  );
}

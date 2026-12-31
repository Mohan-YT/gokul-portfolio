import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

/**
 * Desktop-only custom cursor adapting smoothly to Warm White and Ocean Gradient themes.
 */
export default function CustomCursor() {
  const { isOcean } = useTheme();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorMode, setCursorMode] = useState('default');
  const [cursorLabel, setCursorLabel] = useState('');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mq.matches || reduced.matches) {
      setEnabled(false);
      document.body.classList.remove('has-custom-cursor');
      return;
    }

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleLeaveWindow = () => setVisible(false);
    const handleEnterWindow = () => setVisible(true);

    const handleOver = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;

      const labeled = target.closest('[data-cursor-label]');
      if (labeled) {
        setCursorMode('project');
        setCursorLabel(labeled.getAttribute('data-cursor-label') || 'VIEW PROJECT ↗');
        return;
      }

      const interactive = target.closest('a, button, [role="button"], input, textarea');
      if (interactive) {
        setCursorMode('pointer');
        setCursorLabel('');
        return;
      }

      setCursorMode('default');
      setCursorLabel('');
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeaveWindow);
    document.addEventListener('mouseenter', handleEnterWindow);
    document.addEventListener('mouseover', handleOver);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeaveWindow);
      document.removeEventListener('mouseenter', handleEnterWindow);
      document.removeEventListener('mouseover', handleOver);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled) return null;

  const isProject = cursorMode === 'project';
  const isPointer = cursorMode === 'pointer';

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ x: mouseX, y: mouseY }}
        animate={{
          opacity: visible && !isProject ? 1 : 0,
          scale: isPointer ? 0.5 : 1,
        }}
        transition={{ duration: 0.18 }}
        className={`pointer-events-none fixed top-0 left-0 z-[999] -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full ${
          isOcean ? 'bg-[#AFD0ED] shadow-[0_0_10px_#4591D4]' : 'bg-[#F5F1E8] mix-blend-difference'
        }`}
      />

      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          background: isProject
            ? isOcean
              ? 'linear-gradient(180deg, #00101B 0%, #032A4A 28%, #054377 52%, #2567A3 76%, #4591D4 91%, #7EB0DC 100%)'
              : 'rgba(245, 241, 232, 0.96)'
            : isPointer
            ? isOcean
              ? 'rgba(69, 145, 212, 0.16)'
              : 'rgba(245, 241, 232, 0.1)'
            : 'rgba(245, 241, 232, 0)',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isProject ? 138 : isPointer ? 54 : 34,
          height: isProject ? 40 : isPointer ? 54 : 34,
          borderColor: isProject
            ? isOcean
              ? 'rgba(126, 176, 220, 0.78)'
              : 'rgba(245, 241, 232, 1)'
            : isPointer
            ? isOcean
              ? 'rgba(126, 176, 220, 0.72)'
              : 'rgba(245, 241, 232, 0.7)'
            : isOcean
            ? 'rgba(69, 145, 212, 0.5)'
            : 'rgba(245, 241, 232, 0.42)',
        }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed top-0 left-0 z-[998] -translate-x-1/2 -translate-y-1/2 rounded-full border flex items-center justify-center backdrop-blur-[2px]"
      >
        {isProject && (
          <span
            className={`text-[10px] font-bold uppercase tracking-[0.14em] whitespace-nowrap ${
              isOcean ? 'text-[#DCEBF7] drop-shadow-[0_1px_4px_rgba(0,16,27,0.75)]' : 'text-[#0A0A0A]'
            }`}
          >
            {cursorLabel}
          </span>
        )}
      </motion.div>
    </>
  );
}

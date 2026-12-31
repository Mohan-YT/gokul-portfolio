import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  Image as ImageIcon,
  Laptop,
  Lightbulb,
  MessageSquareHeart,
  MousePointerClick,
  Smile,
  Sparkles,
  Target,
} from "lucide-react";
import { PROJECTS } from "../data/projects";
import { SITE_CONFIG } from "../data/siteConfig";
import FlowerLogo from "../components/FlowerLogo";
import ProjectCard from "../components/ProjectCard";
import SkillsShowcase from "../components/SkillsShowcase";
import ContactBanner from "../components/ContactBanner";
import PageTransition from "../components/PageTransition";

// Letter composition mimicking the reference's alternating solid condensed + outlined bubble styling
const TOP_LETTERS = [
  { char: "H", style: "solid", rot: -16, arcY: 26, flatRot: -2 },
  { char: "e", style: "outline", rot: -10, arcY: -6, flatRot: 2 },
  { char: "l", style: "solid", rot: -4, arcY: -32, flatRot: -1 },
  { char: "l", style: "solid", rot: 2, arcY: -38, flatRot: 1 },
  { char: "o", style: "solid", rot: 8, arcY: -24, flatRot: -2 },
  { char: "\u00A0", style: "space", rot: 0, arcY: 0, flatRot: 0 },
  { char: "I", style: "solid", rot: 14, arcY: -12, flatRot: 2 },
  { char: "’", style: "solid", rot: 16, arcY: -20, flatRot: -4 },
  { char: "m", style: "outline", rot: 18, arcY: 22, flatRot: 2 },
];

const BOTTOM_LETTERS = [
  { char: "G", style: "outline", rot: -16, arcY: -18, flatRot: -3 },
  { char: "o", style: "solid", rot: -8, arcY: 22, flatRot: 2 },
  { char: "k", style: "solid", rot: 0, arcY: 34, flatRot: -1 },
  { char: "u", style: "outline", rot: 8, arcY: 24, flatRot: 2 },
  { char: "l", style: "solid", rot: 14, arcY: -16, flatRot: -2 },
];

function HeroStage() {
  const stageRef = useRef(null);
  const [bloomed, setBloomed] = useState(false);

  // Mouse parallax for the central flower
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const flowerMouseX = useSpring(rawMouseX, { stiffness: 120, damping: 20 });
  const flowerMouseY = useSpring(rawMouseY, { stiffness: 120, damping: 20 });

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });

  // Auto-bloom playfully after the entrance letters settle, and intensify slightly with scroll
  useEffect(() => {
    const timer = setTimeout(() => setBloomed(true), 1050);
    return () => clearTimeout(timer);
  }, []);

  const scrollTopShift = useTransform(scrollYProgress, [0, 0.7], [0, -28]);
  const scrollBottomShift = useTransform(scrollYProgress, [0, 0.7], [0, 34]);
  const flowerScrollRotate = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const flowerScrollScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1, 1.08, 0.92],
  );

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    rawMouseX.set(((e.clientX - cx) / rect.width) * 26);
    rawMouseY.set(((e.clientY - cy) / rect.height) * 22);
  };

  const handleMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  const handleToggleBloom = () => {
    setBloomed((prev) => !prev);
  };

  return (
    <section
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleToggleBloom}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleToggleBloom();
        }
      }}
      aria-label="Hello I'm Gokul — tap to toggle cute anime boy mascot animation"
      aria-pressed={bloomed}
      data-cursor-label={bloomed ? "TAP TO HIDE" : "TAP TO SHOW"}
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden px-4 sm:px-8 pt-10 pb-28 cursor-pointer focus-visible:outline-offset-[-6px]"
    >
      {/* Subtle ambient glow behind hero centerpiece */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(78vw,680px)] h-[min(78vw,680px)] rounded-full opacity-[0.1]"
        style={{
          background:
            "radial-gradient(circle, var(--glow-strong) 0%, var(--glow-mid) 45%, transparent 72%)",
        }}
      />

      {/* Subtle 4-point anime sparkle accent beside the hero */}
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0, rotate: -20 }}
        animate={{ opacity: 0.92, scale: 1, rotate: 8 }}
        transition={{ delay: 1.15, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="hidden sm:flex absolute right-[9%] md:right-[13%] top-[43%] text-[var(--accent-stroke)] animate-gentle-float"
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 1.5 C13 7.5 16.5 11 22.5 12 C16.5 13 13 16.5 12 22.5 C11 16.5 7.5 13 1.5 12 C7.5 11 11 7.5 12 1.5 Z" />
        </svg>
      </motion.span>

      {/* Interactive hero typography & smiling anime boy mascot — tap to fold/bloom repeatedly */}
      <div className="relative z-10 w-full max-w-[1200px] mx-auto flex flex-col items-center justify-center select-none">
        {/* Top Word Line: Hello I'm */}
        <motion.h1
          style={{ y: scrollTopShift }}
          aria-label="Hello, I'm Gokul"
          className="flex flex-col items-center justify-center w-full"
        >
          <span
            className="flex items-center justify-center flex-nowrap leading-none transition-all duration-[820ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              gap: bloomed
                ? "clamp(0.18rem, 0.9vw, 0.8rem)"
                : "clamp(0.08rem, 0.4vw, 0.35rem)",
            }}
          >
            {TOP_LETTERS.map((item, i) =>
              item.style === "space" ? (
                <span
                  key={`top-space-${i}`}
                  className="w-[clamp(0.9rem,3.4vw,3.2rem)]"
                />
              ) : (
                <motion.span
                  key={`top-${i}`}
                  initial={{
                    opacity: 0,
                    y: 46,
                    rotate: item.flatRot - 6,
                    scale: 0.88,
                  }}
                  animate={{
                    opacity: 1,
                    y: bloomed ? item.arcY * 0.82 : 0,
                    rotate: bloomed ? item.rot : item.flatRot,
                    scale: 1,
                  }}
                  transition={{
                    opacity: { delay: 0.06 * i, duration: 0.55 },
                    scale: {
                      delay: 0.06 * i,
                      duration: 0.65,
                      ease: [0.22, 1, 0.36, 1],
                    },
                    y: {
                      delay: 0.025 * i,
                      duration: 0.85,
                      ease: [0.22, 1, 0.36, 1],
                    },
                    rotate: {
                      delay: 0.025 * i,
                      duration: 0.85,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                  className={
                    item.style === "outline"
                      ? "inline-block font-puppy-bubble text-[clamp(2.85rem,11.6vw,5.2rem)] md:text-[clamp(4.8rem,10vw,7.4rem)] lg:text-[clamp(6.8rem,12vw,10.2rem)] leading-[0.86] text-stroke-puppy"
                      : "inline-block font-puppy-solid text-[clamp(2.9rem,11.8vw,5.3rem)] md:text-[clamp(4.9rem,10.2vw,7.5rem)] lg:text-[clamp(7rem,12.2vw,10.4rem)] leading-[0.86] theme-hero-text"
                  }
                >
                  {item.char}
                </motion.span>
              ),
            )}
          </span>

          {/* Center Blooming Smiling Cute Anime Boy Face */}
          <motion.div
            style={{
              x: flowerMouseX,
              y: flowerMouseY,
              rotate: flowerScrollRotate,
              scale: flowerScrollScale,
            }}
            className={`relative z-20 flex items-center justify-center transition-all duration-[820ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              bloomed
                ? "h-[clamp(96px,24vw,138px)] md:h-[clamp(132px,19vw,178px)] lg:h-[clamp(160px,18vw,216px)] -my-[clamp(2px,0.7vw,12px)] opacity-100"
                : "h-0 my-[clamp(6px,1.2vw,16px)] opacity-0"
            }`}
          >
            <motion.div
              initial={{ scale: 0.18, rotate: -26 }}
              animate={{
                scale: bloomed ? 1 : 0.18,
                rotate: bloomed ? 0 : -26,
                opacity: bloomed ? 1 : 0,
              }}
              whileHover={{ scale: 1.09, rotate: 6 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-center justify-center rounded-full"
            >
              <div className="animate-gentle-float">
                <FlowerLogo
                  size={210}
                  className="w-[clamp(94px,24vw,136px)] h-[clamp(94px,24vw,136px)] md:w-[clamp(130px,18vw,176px)] md:h-[clamp(130px,18vw,176px)] lg:w-[clamp(160px,18vw,210px)] lg:h-[clamp(160px,18vw,210px)]"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Bottom Word Line: Gokul */}
          <motion.span
            style={{ y: scrollBottomShift }}
            className="flex items-center justify-center flex-nowrap leading-none"
          >
            {BOTTOM_LETTERS.map((item, i) => (
              <motion.span
                key={`bot-${i}`}
                initial={{
                  opacity: 0,
                  y: 54,
                  rotate: item.flatRot + 6,
                  scale: 0.88,
                }}
                animate={{
                  opacity: 1,
                  y: bloomed ? item.arcY * 0.78 : 0,
                  rotate: bloomed ? item.rot : item.flatRot,
                  scale: 1,
                }}
                transition={{
                  opacity: { delay: 0.32 + 0.065 * i, duration: 0.55 },
                  scale: {
                    delay: 0.32 + 0.065 * i,
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  y: {
                    delay: 0.03 * i,
                    duration: 0.85,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  rotate: {
                    delay: 0.03 * i,
                    duration: 0.85,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }}
                className={
                  item.style === "outline"
                    ? "inline-block font-puppy-bubble text-[clamp(3.3rem,14vw,6rem)] md:text-[clamp(5.6rem,11.5vw,8.6rem)] lg:text-[clamp(7.6rem,14vw,11.6rem)] leading-[0.84] text-stroke-puppy mx-[clamp(0.05rem,0.4vw,0.35rem)]"
                    : "inline-block font-puppy-solid text-[clamp(3.35rem,14.2vw,6.1rem)] md:text-[clamp(5.7rem,11.8vw,8.8rem)] lg:text-[clamp(7.8rem,14.2vw,11.8rem)] leading-[0.84] theme-hero-text mx-[clamp(0.05rem,0.4vw,0.35rem)]"
                }
              >
                {item.char}
              </motion.span>
            ))}
          </motion.span>
        </motion.h1>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute bottom-24 sm:bottom-28 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <div className="w-[1px] h-10 bg-[var(--border-subtle)] overflow-hidden">
          <div className="w-full h-full theme-accent-fill animate-scroll-line" />
        </div>
        <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[var(--text-secondary)] whitespace-nowrap">
          Scroll to explore
        </span>
      </motion.div>
    </section>
  );
}

function InlineAccentIcon({ Icon, label }) {
  return (
    <span
      title={label}
      aria-hidden="true"
      className="inline-flex items-center justify-center align-middle mx-1.5 sm:mx-2 w-[0.95em] h-[0.95em] rounded-full border border-[var(--border-mid)] bg-[#171717] text-[var(--accent-stroke)] -translate-y-[0.06em] transition-colors duration-300"
    >
      <Icon className="w-[0.52em] h-[0.52em]" strokeWidth={2} />
    </span>
  );
}

function IntroSection() {
  const [hoveringLink, setHoveringLink] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const previewX = useMotionValue(0);
  const previewY = useMotionValue(0);
  const smoothX = useSpring(previewX, { stiffness: 200, damping: 24 });
  const smoothY = useSpring(previewY, { stiffness: 200, damping: 24 });

  const handleLinkMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    previewX.set(e.clientX - rect.left - rect.width / 2);
    previewY.set(e.clientY - rect.top - rect.height / 2);
  };

  return (
    <section className="relative py-16 sm:py-22 md:py-24 lg:py-40 px-4 sm:px-6 md:px-8 lg:px-14 border-t border-[var(--border-subtle)]">
      <div className="mx-auto max-w-[1040px] text-center">
        <motion.p
          initial={{ opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className=" font-bold text-[clamp(1.16rem,4.6vw,1.65rem)] md:text-[clamp(1.85rem,3.3vw,2.35rem)] lg:text-[clamp(2.3rem,3.6vw,2.95rem)] leading-[1.38] md:leading-[1.34] tracking-[-0.02em] text-[var(--text-secondary)] text-balance"
        >
          I’m an aspiring UI/UX designer who enjoys turning ideas
          <InlineAccentIcon Icon={Lightbulb} label="Ideas" />
          into intuitive digital experiences and
          <InlineAccentIcon Icon={ImageIcon} label="Visuals" />
          engaging interfaces. I’m passionate about
          <InlineAccentIcon Icon={Sparkles} label="Craft" />
          learning design principles and exploring creative tools to build
          <InlineAccentIcon Icon={Smile} label="Joy" />
          simple, enjoyable experiences. Whether it&apos;s an app or a website,
          <InlineAccentIcon Icon={Laptop} label="Digital" />
          I focus on understanding user needs and creating thoughtful designs.
          <InlineAccentIcon Icon={MessageSquareHeart} label="Empathy" />
          I aim to make every interaction
          <InlineAccentIcon Icon={MousePointerClick} label="Interaction" />
          intuitive and meaningful.
          <InlineAccentIcon Icon={Target} label="Purpose" />
        </motion.p>

        {/* "More about me ↗" interactive portrait reveal link (desktop hover + mobile hover/tap/inline preview) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ delay: 0.15, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 sm:mt-12 lg:mt-16 flex justify-center"
        >
          <div
            className="relative inline-flex items-center justify-center gap-3"
            onMouseEnter={() => setHoveringLink(true)}
            onMouseLeave={() => {
              setHoveringLink(false);
              previewX.set(0);
              previewY.set(0);
            }}
            onMouseMove={handleLinkMove}
            onTouchStart={() => setHoveringLink(true)}
          >
            <Link
              to="/about"
              className="group relative z-10 inline-flex items-center gap-2 sm:gap-3 font-display text-[clamp(1.65rem,6.6vw,2.4rem)] md:text-[clamp(2.4rem,4.4vw,3.1rem)] lg:text-[clamp(2.8rem,4.6vw,3.8rem)] leading-none tracking-[-0.01em] theme-heading-text transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.045]"
            >
              <span>More about me</span>
              <ArrowUpRight
                className="w-[0.82em] h-[0.82em] text-[var(--accent-stroke)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5 group-hover:-translate-y-1.5"
                strokeWidth={2.4}
              />
            </Link>

            {/* Small portrait badge always accessible beside link on mobile */}
            <motion.div
              aria-hidden="true"
              animate={{
                scale: hoveringLink ? 1.08 : 1,
                rotate: hoveringLink ? 6 : -3,
              }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="sm:hidden shrink-0 w-12 h-14 rounded-[12px] overflow-hidden border border-[var(--border-strong)] bg-[#171717] shadow-[0_10px_24px_rgba(0,0,0,0.75)]"
            >
              {!imgFailed ? (
                <img
                  src={SITE_CONFIG.profileImage}
                  alt=""
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#171717] font-display text-sm text-[var(--accent-ink)]">
                  G
                </div>
              )}
            </motion.div>

            {/* Smooth floating portrait preview card on tablet/desktop hover */}
            <motion.div
              aria-hidden="true"
              style={{ x: smoothX, y: smoothY }}
              animate={{
                opacity: hoveringLink ? 1 : 0,
                scale: hoveringLink ? 1 : 0.72,
                rotate: hoveringLink ? 5 : -4,
              }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none hidden sm:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 ml-28 md:ml-32 lg:ml-36 -mt-10 lg:-mt-12 w-24 h-30 md:w-28 md:h-36 lg:w-36 lg:h-44 rounded-[18px] lg:rounded-[22px] overflow-hidden border border-[var(--border-strong)] bg-[#171717] shadow-[0_24px_60px_rgba(0,0,0,0.8)]"
            >
              {!imgFailed ? (
                <img
                  src={SITE_CONFIG.profileImage}
                  alt=""
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-[#171717] font-display text-2xl text-[var(--accent-ink)]">
                  {SITE_CONFIG.name}
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturedProjectsSection() {
  return (
    <section
      aria-label="Featured projects"
      className="relative py-14 sm:py-20 lg:py-28 px-4 sm:px-6 md:px-8 lg:px-14 border-t border-[var(--border-subtle)]"
    >
      <div className="mx-auto max-w-[1440px] flex flex-col md:grid md:grid-cols-[minmax(175px,30%)_1fr] lg:grid-cols-[minmax(220px,34%)_1fr] gap-8 md:gap-7 lg:gap-10 items-stretch md:items-start">
        {/* Left Sticky Column on Tablet/Desktop; Top block on Mobile */}
        <div className="md:sticky md:top-24 lg:top-32 flex flex-col items-start">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(2.5rem,9vw,3.4rem)] md:text-[clamp(3rem,5.2vw,4.2rem)] lg:text-[clamp(4rem,6vw,5.4rem)] leading-[0.92] tracking-[-0.015em] theme-heading-text"
          >
            Projects
          </motion.h2>
          <p className="mt-2.5 md:mt-4 text-[13.5px] md:text-[14px] lg:text-[15px] leading-relaxed text-[var(--text-secondary)] max-w-[30ch]">
            Selected case studies exploring digital products, calm interfaces,
            and visual storytelling.
          </p>
          <Link
            to="/work"
            className="group mt-5 md:mt-8 inline-flex items-center gap-2 text-[11px] lg:text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-ink)] pb-1.5 border-b border-[var(--border-mid)] hover:border-[var(--accent-stroke)] transition-colors"
          >
            <span>Explore all projects</span>
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Right Overlapping Stacked Project Cards (sticky stacking active on mobile, tablet & desktop) */}
        <div className="flex flex-col gap-6 sm:gap-8 md:gap-12 lg:gap-16 pb-6 md:pb-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              stacked={true}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const AMBIENT_DROPS = [
  {
    id: "center",
    left: "50%",
    top: "44%",
    size: 780,
    duration: "6.8s",
    delays: ["0s", "-4.9s", "-3s"],
  },
  {
    id: "left",
    left: "18%",
    top: "26%",
    size: 460,
    duration: "7.6s",
    delays: ["-6.4s", "-4s"],
  },
  {
    id: "right",
    left: "84%",
    top: "72%",
    size: 540,
    duration: "8.2s",
    delays: ["-5.8s", "-3.1s"],
  },
];

function WaterDropBackground() {
  const [clickRipples, setClickRipples] = useState([]);

  useEffect(() => {
    const timers = new Set();

    const handlePointerDown = (e) => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const id = `${Date.now()}-${Math.random()}`;

      setClickRipples((prev) => [
        ...prev.slice(-5),
        {
          id,
          x: e.clientX,
          y: e.clientY,
        },
      ]);

      const timer = window.setTimeout(() => {
        setClickRipples((prev) =>
          prev.filter((item) => item.id !== id)
        );

        timers.delete(timer);
      }, 3200);

      timers.add(timer);
    };

    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Original subtle background illumination */}
      <div
        className="absolute inset-0 opacity-75"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 42%, var(--ripple-pool) 0%, var(--ripple-pool-mid) 46%, transparent 78%)",
        }}
      />

      {/* Continuous original water-drop animation */}
      {AMBIENT_DROPS.map((drop) => (
        <React.Fragment key={drop.id}>
          {drop.delays.map((delay, idx) => (
            <React.Fragment key={`${drop.id}-${idx}`}>
              <span
                className="water-ripple-ring"
                style={{
                  left: drop.left,
                  top: drop.top,
                  width: `${drop.size}px`,
                  height: `${drop.size}px`,
                  "--ripple-duration": drop.duration,
                  "--ripple-delay": delay,
                }}
              />

              {idx === 0 && (
                <span
                  className="water-ripple-core"
                  style={{
                    left: drop.left,
                    top: drop.top,
                    width: `${Math.round(drop.size * 0.24)}px`,
                    height: `${Math.round(drop.size * 0.24)}px`,
                    "--ripple-duration": drop.duration,
                    "--ripple-delay": delay,
                  }}
                />
              )}
            </React.Fragment>
          ))}
        </React.Fragment>
      ))}

      {/* Interactive click/tap water ripple */}
      {clickRipples.map((ripple) => (
        <React.Fragment key={ripple.id}>
          <span
            className="water-ripple-core water-ripple-once"
            style={{
              left: `${ripple.x}px`,
              top: `${ripple.y}px`,
              width: "120px",
              height: "120px",
              "--ripple-duration": "2.4s",
              "--ripple-delay": "0s",
            }}
          />

          <span
            className="water-ripple-ring water-ripple-once"
            style={{
              left: `${ripple.x}px`,
              top: `${ripple.y}px`,
              width: "360px",
              height: "360px",
              "--ripple-duration": "2.6s",
              "--ripple-delay": "0s",
            }}
          />

          <span
            className="water-ripple-ring water-ripple-once"
            style={{
              left: `${ripple.x}px`,
              top: `${ripple.y}px`,
              width: "260px",
              height: "260px",
              "--ripple-duration": "2.8s",
              "--ripple-delay": "0.18s",
            }}
          />
        </React.Fragment>
      ))}
    </div>
  );
}


export default function Home() {
  return (
    <PageTransition>
      <WaterDropBackground />

      <div className="relative z-10">
        <HeroStage />
        <IntroSection />
        <SkillsShowcase embedded={true} />
        <FeaturedProjectsSection />
        <ContactBanner />
      </div>
    </PageTransition>
  );
}

import React, { useSyncExternalStore, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SKILL_CARDS } from "../data/skills";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribePointer(callback) {
  const query = window.matchMedia(FINE_POINTER_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getFinePointer() {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getServerFinePointer() {
  return false;
}

const FILTER_TABS = ["All", "Design Tools", "Visual Craft", "Prototyping"];

/**
 * Modern editorial Skills & Tools showcase crafted in deep black (#0A0A0A) and warm white (#F5F1E8).
 * Desktop: 2-column Bento + sticky Spotlight panel.
 * Tablet: Same 2-column desktop structure scaled down proportionally.
 * Mobile: Clean 2-cards-per-row grid with compact sizing + Spotlight below.
 */
export default function SkillsShowcase({ embedded = false }) {
  const canHover = useSyncExternalStore(
    subscribePointer,
    getFinePointer,
    getServerFinePointer,
  );
  const reduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeSkillId, setActiveSkillId] = useState(SKILL_CARDS[0].id);

  const visibleSkills =
    activeFilter === "All"
      ? SKILL_CARDS
      : SKILL_CARDS.filter((skill) => skill.group === activeFilter);

  const activeSkill =
    visibleSkills.find((s) => s.id === activeSkillId) ||
    visibleSkills[0] ||
    SKILL_CARDS[0];

  const HeadingTag = embedded ? motion.h2 : motion.h1;

  // Tab-switch animation: old cards shrink out, new cards scale in one by one
  const gridVariants = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.055 },
    },
    exit: {
      opacity: 0,
      ...(reduceMotion ? {} : { scale: 0.94, y: -8 }),
      transition: { duration: 0.2, ease: [0.4, 0, 1, 1] },
    },
  };

  const cardVariants = {
    hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.82, y: 24 },
    show: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="skills"
      aria-label="Skills and tools"
      className={`relative z-10 px-4 sm:px-6 md:px-8 lg:px-14 ${
        embedded
          ? "py-14 sm:py-20 lg:py-32 border-t border-[var(--border-subtle)]"
          : "pt-10 sm:pt-16 lg:pt-24 pb-16 sm:pb-24 lg:pb-28"
      }`}
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header Row: Keep side-by-side desktop structure on Tablet too */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 lg:gap-10 pb-8 sm:pb-10 lg:pb-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[var(--text-secondary)] mb-2.5 sm:mb-4"
            >
              Creative Toolkit · {SKILL_CARDS.length} Core Disciplines
            </motion.p>

            <HeadingTag
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.8rem,11vw,4.2rem)] md:text-[clamp(3.6rem,7vw,5.2rem)] lg:text-[clamp(5rem,10vw,8.4rem)] leading-[0.88] tracking-[-0.02em] theme-heading-text"
            >
              SKILLS{" "}
              <span className="font-bubble font-extrabold text-stroke-warm-thick">
                &amp; TOOLS.
              </span>
            </HeadingTag>
          </div>

          <div className="flex flex-col items-start md:items-end gap-4 max-w-[40ch]">
            <p className="text-[13px] sm:text-[14px] lg:text-[16px] leading-relaxed text-[var(--text-secondary)] md:text-right">
              The design tools and skills I’m exploring to understand user
              needs, solve everyday problems, and create intuitive, visually
              appealing experiences for websites and apps.
            </p>

            {/* Interactive Category Filter Buttons */}
            <div
              role="tablist"
              aria-label="Filter skills by discipline"
              className="flex flex-wrap gap-1.5 sm:gap-2 md:justify-end"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(tab)}
                    className={`px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-lg text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all duration-300 border ${
                      isSelected
                        ? "theme-btn-primary"
                        : "bg-[#111111] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--accent-ink)] hover:border-[var(--border-strong)]"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Bento Showcase: Desktop 2-col preserved on Tablet, 2-cards-per-row on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-[1.35fr_0.65fr] xl:grid-cols-[1.45fr_0.55fr] gap-4 md:gap-5 lg:gap-8 items-start">
          {/* Interactive Skill Cards Grid: 2 columns on mobile, 2/3 on tablet, 3 on desktop */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeFilter}
              variants={gridVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5 md:gap-4 lg:gap-5"
            >
              {visibleSkills.map((skill) => {
                const isActive = activeSkill.id === skill.id;

                const isWide =
                  activeFilter === "All" && skill.id === "graphic-designing";

                return (
                  <motion.div
                    key={skill.id}
                    variants={cardVariants}
                    className={isWide ? "col-span-2 lg:col-span-3" : ""}
                  >
                    <motion.button
                      type="button"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      whileHover={
                        canHover && !reduceMotion
                          ? {
                              y: -5,
                              rotate: skill.rotation * 0.6,
                              transition: {
                                duration: 0.25,
                                ease: [0.22, 1, 0.36, 1],
                              },
                            }
                          : undefined
                      }
                      aria-pressed={isActive}
                      onClick={() => setActiveSkillId(skill.id)}
                      onPointerEnter={(e) => {
                        if (
                          e.pointerType === "mouse" &&
                          window.matchMedia("(hover: hover)").matches
                        ) {
                          setActiveSkillId(skill.id);
                        }
                      }}
                      className={`project-card-shell group text-left
          rounded-[18px] md:rounded-[22px] lg:rounded-[26px]
          p-3.5 sm:p-4 md:p-5 lg:p-7
          flex flex-col justify-between
          min-h-[146px] sm:min-h-[172px]
          md:min-h-[188px] lg:min-h-[235px]
          h-full w-full
          ${isActive ? "border-[var(--border-strong)] bg-[#191919]" : ""}`}
                    >
                      <span
                        aria-hidden="true"
                        className="project-card-glow"
                        style={
                          isActive
                            ? { height: "60%", opacity: 0.85 }
                            : undefined
                        }
                      />

                      <span
                        aria-hidden="true"
                        className="project-card-rim"
                        style={
                          isActive
                            ? { opacity: 0.95, transform: "scaleX(1)" }
                            : undefined
                        }
                      />

                      <div className="relative z-10 flex items-start justify-between gap-2 w-full">
                        <span className="text-[10px] tracking-[0.14em] text-[var(--text-secondary)]">
                          {skill.number}
                          <span className="hidden sm:inline">
                            {" · "}
                            {skill.group}
                          </span>
                        </span>

                        <span
                          className={`font-bubble font-extrabold
              text-[1.65rem] sm:text-[2.1rem]
              lg:text-[3.3rem] leading-[0.82]
              ${
                isActive ? "text-[var(--accent-ink)]" : "text-stroke-warm-thin"
              }`}
                        >
                          {skill.monogram}
                        </span>
                      </div>

                      <div className="relative z-10 mt-4 sm:mt-6 lg:mt-8">
                        <h3 className="font-display text-[1.2rem] sm:text-[1.45rem] md:text-[1.65rem] lg:text-[2.45rem] leading-[0.96] text-[var(--accent-ink)]">
                          {skill.name}
                        </h3>

                        <p className="mt-1 sm:mt-2 text-[11px] sm:text-xs lg:text-sm text-[var(--text-secondary)] leading-snug line-clamp-2">
                          {skill.tagline}
                        </p>
                      </div>
                    </motion.button>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
          {/* Sticky Live Spotlight Panel */}
          <div className="md:sticky md:top-24 lg:top-28 rounded-[22px] lg:rounded-[30px] border border-[var(--border-mid)] bg-[#111111] p-5 sm:p-6 lg:p-9 min-h-[240px] md:min-h-[300px] lg:min-h-[340px] flex flex-col justify-between overflow-hidden relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 w-60 h-60 rounded-full opacity-35"
              style={{
                background:
                  "radial-gradient(circle, var(--glow-strong) 0%, var(--glow-mid) 38%, transparent 72%)",
              }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSkill.id}
                initial={reduceMotion ? false : { opacity: 0.7, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 1 } : { opacity: 0.7, y: -5 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.18,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative z-10 flex flex-col h-full justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-3.5 lg:pb-5 border-b border-[var(--border-subtle)]">
                    <span className="text-[10px] lg:text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                      Selected Tool · {activeSkill.number}
                    </span>
                    <span className="text-[10px] lg:text-xs text-[var(--text-muted)]">
                      {activeSkill.group}
                    </span>
                  </div>

                  <div className="mt-4 lg:mt-7 flex items-baseline gap-3 lg:gap-4">
                    <span className="font-bubble font-extrabold text-4xl md:text-5xl lg:text-6xl leading-none text-stroke-warm">
                      {activeSkill.monogram}
                    </span>
                    <h3 className="font-display text-[1.75rem] md:text-[2rem] lg:text-[2.8rem] leading-[0.95] theme-heading-text">
                      {activeSkill.name}
                    </h3>
                  </div>

                  <p className="mt-3.5 lg:mt-5 text-[13.5px] md:text-[14px] lg:text-[16px] leading-[1.6] lg:leading-[1.68] text-[var(--text-secondary)]">
                    {activeSkill.description}
                  </p>
                </div>

                <div className="mt-5 lg:mt-8 pt-4 lg:pt-6 border-t border-[var(--border-subtle)]">
                  <p className="text-[10px] lg:text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] mb-2.5 lg:mb-3">
                    Key Applications
                  </p>
                  <div className="grid grid-cols-2 gap-y-2 gap-x-3 text-[12px] lg:text-sm text-[var(--accent-ink)]">
                    {activeSkill.focus.map((point) => (
                      <div key={point} className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full theme-accent-fill opacity-80 shrink-0"
                        />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

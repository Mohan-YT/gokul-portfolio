import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import PageTransition from '../components/PageTransition';

const CATEGORIES = ['All', ...Array.from(new Set(PROJECTS.map((p) => p.category)))];

export default function Work() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <PageTransition>
      <section className="relative pt-10 sm:pt-14 md:pt-16 lg:pt-24 pb-16 sm:pb-20 lg:pb-24 px-4 sm:px-6 md:px-8 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col md:grid md:grid-cols-[minmax(185px,33%)_1fr] lg:grid-cols-[minmax(240px,35%)_1fr] gap-8 md:gap-7 lg:gap-10 items-stretch md:items-start">
            {/* Sticky Editorial Heading Column on Tablet & Desktop; Top header on Mobile */}
            <div className="md:sticky md:top-24 lg:top-28 flex flex-col items-start">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[var(--text-secondary)] mb-2.5 sm:mb-4"
              >
                Selected Case Studies
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(2.8rem,11vw,4rem)] md:text-[clamp(3.3rem,6vw,4.5rem)] lg:text-[clamp(4.4rem,7vw,6.2rem)] leading-[0.9] tracking-[-0.015em] theme-heading-text"
              >
                PROJECTS
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.65 }}
                className="mt-3 md:mt-5 text-[13.5px] md:text-[13.5px] lg:text-[15px] leading-relaxed text-[var(--text-secondary)] max-w-[32ch]"
              >
                Hover each card to explore the luminous preview state, and click through to read the editable case study breakdown.
              </motion.p>

              {/* Functional Interactive Filter Bar */}
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="mt-5 md:mt-7 lg:mt-8 flex flex-wrap gap-1.5 lg:gap-2"
              >
                {CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`px-2.5 py-1.5 lg:px-3.5 lg:py-2 rounded-lg text-[11px] lg:text-xs font-semibold whitespace-nowrap transition-all duration-300 border ${
                        isActive
                          ? 'theme-btn-primary'
                          : 'bg-[#111111] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--accent-ink)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              <p className="mt-3.5 md:mt-5 lg:mt-6 text-[11px] lg:text-xs text-[var(--text-muted)]">
                Showing {filtered.length} of {PROJECTS.length} projects
              </p>
            </div>

            {/* Right Overlapping Rotated Card Stack (sticky scroll animation active on Mobile, Tablet & Desktop) */}
            <div className="flex flex-col gap-6 sm:gap-9 md:gap-14 lg:gap-20 pb-8 lg:pb-10">
              {filtered.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  stacked={true}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

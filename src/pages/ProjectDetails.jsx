import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import PageTransition from '../components/PageTransition';

export default function ProjectDetails() {
  const { slug } = useParams();
  const [imgFailed, setImgFailed] = useState(false);

  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;

  if (!project) {
    return (
      <PageTransition>
        <section className="min-h-[65vh] flex flex-col items-center justify-center px-5 text-center">
          <h1 className="font-display text-6xl theme-heading-text">Project not found.</h1>
          <p className="mt-4 text-[var(--text-secondary)]">
            This case study link doesn&apos;t match an active project in your portfolio data.
          </p>
          <Link
            to="/work"
            className="theme-btn-primary mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-full border text-sm font-semibold"
          >
            <ArrowLeft size={16} /> Back to Work
          </Link>
        </section>
      </PageTransition>
    );
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <PageTransition>
      <article className="pt-12 sm:pt-20 pb-20 px-5 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1200px]">
          {/* Back link */}
          <Link
            to="/work"
            className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-secondary)] hover:text-[var(--accent-ink)] transition-colors mb-10"
          >
            <ArrowLeft
              size={15}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            <span>All Projects</span>
          </Link>

          {/* Header */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-8 items-end pb-12 border-b border-[var(--border-subtle)]">
            <div>
              <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)] mb-4">
                <span>Case Study {project.number}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(3.6rem,9vw,7.4rem)] leading-[0.9] tracking-[-0.02em] theme-heading-text"
              >
                {project.title}
              </motion.h1>
            </div>
            <p className="text-[18px] sm:text-[21px] leading-[1.45] text-[var(--text-body-soft)] lg:pb-2">
              {project.shortDescription}
            </p>
          </div>

          {/* Metadata Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-8 border-b border-[var(--border-subtle)] text-sm">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)] mb-1.5">
                Role
              </p>
              <p className="text-[var(--accent-ink)]">{project.role}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)] mb-1.5">
                Format
              </p>
              <p className="text-[var(--accent-ink)]">{project.accentLabel}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)] mb-1.5">
                Timeline
              </p>
              <p className="text-[var(--accent-ink)]">{project.year}</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)] mb-1.5">
                Tools
              </p>
              <p className="text-[var(--accent-ink)]">{project.tools.join(' · ')}</p>
            </div>
          </div>

          {/* Hero Showcase Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 rounded-[28px] sm:rounded-[36px] overflow-hidden border border-[var(--border-mid)] bg-[#171717] aspect-[16/10]"
          >
            {!imgFailed ? (
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-display text-4xl text-[#F5F1E8]">
                {project.title}
              </div>
            )}
          </motion.div>

          {/* Editorial Content Sections */}
          <div className="mt-20 space-y-20">
            {/* Overview & Problem */}
            <div className="grid grid-cols-1 md:grid-cols-[0.42fr_0.58fr] gap-8 pb-16 border-b border-[var(--border-subtle)]">
              <h2 className="font-display text-3xl sm:text-4xl theme-heading-text">Overview</h2>
              <div className="space-y-5 text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-body-soft)] max-w-[65ch]">
                <p>{project.overview}</p>
                <div className="pt-4">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-2">
                    Problem Statement
                  </h3>
                  <p className="text-[var(--text-secondary)]">{project.problemStatement}</p>
                </div>
              </div>
            </div>

            {/* Goals */}
            <div className="grid grid-cols-1 md:grid-cols-[0.42fr_0.58fr] gap-8 pb-16 border-b border-[var(--border-subtle)]">
              <h2 className="font-display text-3xl sm:text-4xl theme-heading-text">Goals</h2>
              <ul className="space-y-5">
                {project.goals.map((goal, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-4 text-[16px] sm:text-[17px] leading-relaxed text-[var(--text-body-soft)]"
                  >
                    <span className="font-display text-xl text-[var(--text-secondary)] leading-none pt-1">
                      0{idx + 1}
                    </span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Design Process */}
            <div className="grid grid-cols-1 md:grid-cols-[0.42fr_0.58fr] gap-8 pb-16 border-b border-[var(--border-subtle)]">
              <h2 className="font-display text-3xl sm:text-4xl theme-heading-text">
                Design Process
              </h2>
              <div className="divide-y divide-[var(--border-subtle)]">
                {project.process.map((step, idx) => (
                  <motion.div
                    key={step.phase}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: idx * 0.06, duration: 0.55 }}
                    className="py-6 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-baseline justify-between gap-4 mb-2">
                      <h3 className="font-bubble font-bold text-xl text-[var(--accent-ink)]">
                        {step.phase}
                      </h3>
                      <span className="text-xs text-[var(--text-muted)]">Phase 0{idx + 1}</span>
                    </div>
                    <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">{step.detail}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Final Design & Outcome */}
            <div className="grid grid-cols-1 md:grid-cols-[0.42fr_0.58fr] gap-8">
              <h2 className="font-display text-3xl sm:text-4xl theme-heading-text">
                Outcome &amp; Learning
              </h2>
              <div className="space-y-5 text-[16px] sm:text-[17px] leading-[1.7] text-[var(--text-body-soft)] max-w-[65ch]">
                <p>{project.finalDesignNote}</p>
                <p className="text-[var(--text-secondary)]">{project.outcome}</p>
              </div>
            </div>
          </div>

          {/* Next Project Link */}
          <div className="mt-24 pt-12 border-t border-[var(--border-mid)] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)] mb-2">
                Next Case Study
              </p>
              <Link
                to={`/work/${nextProject.slug}`}
                data-cursor-label="VIEW NEXT ↗"
                className="group inline-flex items-center gap-4 font-display text-[clamp(2.8rem,6.5vw,5rem)] leading-none theme-heading-text hover:opacity-85 transition-opacity"
              >
                <span>{nextProject.title}</span>
                <ArrowUpRight className="w-[0.75em] h-[0.75em] text-[var(--accent-stroke)] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>

            <Link
              to="/work"
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)] hover:text-[var(--accent-ink)] transition-colors pb-2"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </article>
    </PageTransition>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

/**
 * Editorial overlapping Project Card inspired by the reference site.
 * Features sticky overlapping scroll animation on Desktop, Tablet, AND Mobile
 * with responsive scaled card & typography sizing plus the 82% luminous warm-white hover glow.
 */
export default function ProjectCard({
  project,
  index = 0,
  stacked = true,
  className = '',
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const rotation = project.rotation ?? 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 46, rotate: rotation * 1.35 }}
      whileInView={{ opacity: 1, y: 0, rotate: rotation }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.74,
        delay: Math.min(index * 0.08, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`${
        stacked ? 'project-sticky-card' : 'relative'
      } transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2.5 hover:z-30 ${className}`}
      style={
        stacked
          ? {
              '--sticky-top-mobile': `${78 + index * 16}px`,
              '--sticky-top-tablet': `${94 + index * 22}px`,
              '--sticky-top-desktop': `${108 + index * 28}px`,
              zIndex: index + 2,
            }
          : undefined
      }
    >
      <Link
        to={`/work/${project.slug}`}
        data-cursor-label="VIEW PROJECT ↗"
        className="project-card-shell group block rounded-[22px] md:rounded-[28px] lg:rounded-[34px] p-3.5 sm:p-4 md:p-5 lg:p-7 focus-visible:outline-offset-4"
      >
        {/* Bottom-to-top 82% warm-white luminous gradient hover layer */}
        <span aria-hidden="true" className="project-card-glow" />
        {/* Soft glowing rim along bottom edge */}
        <span aria-hidden="true" className="project-card-rim" />

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-[1.08fr_0.92fr] gap-3.5 sm:gap-4 md:gap-5 lg:gap-8 items-stretch">
          {/* Left: Rounded Project Image */}
          <div className="relative overflow-hidden rounded-[16px] md:rounded-[20px] lg:rounded-[24px] bg-[#101010] aspect-[16/10] sm:aspect-[1/0.95] border border-[var(--border-subtle)]">
            {!imgFailed ? (
              <img
                src={project.image}
                alt={project.imageAlt}
                loading={index === 0 ? 'eager' : 'lazy'}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="project-card-image w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#1b1b1b] to-[#0f0f0f] text-center">
                <span className="font-display text-2xl md:text-3xl text-[var(--accent-ink)]">
                  {project.title}
                </span>
                <span className="mt-1.5 text-[10px] md:text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  {project.category}
                </span>
              </div>
            )}
          </div>

          {/* Right: Project Title, Metadata & Description */}
          <div className="flex flex-col justify-between py-0.5 md:py-1.5 pr-0.5">
            <div>
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-[clamp(1.85rem,5vw,2.3rem)] md:text-[clamp(2rem,3.6vw,2.75rem)] lg:text-[clamp(2.4rem,4.2vw,3.55rem)] leading-[0.94] tracking-[-0.01em] text-[var(--accent-ink)]">
                  {project.title}
                </h3>
                <span className="project-card-arrow shrink-0 mt-0.5 w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 rounded-full border border-[var(--border-mid)] flex items-center justify-center text-[var(--accent-ink)] bg-[#0A0A0A]/40">
                  <ArrowUpRight className="w-4 h-4 lg:w-[18px] lg:h-[18px]" />
                </span>
              </div>

              <div className="mt-2 flex items-center gap-2 text-[11px] md:text-xs text-[var(--text-secondary)]">
                <span>{project.number}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
              </div>
            </div>

            <div className="mt-4 sm:mt-6 lg:mt-12">
              <p className="text-[13.5px] sm:text-[14px] md:text-[15px] lg:text-[19px] leading-[1.4] text-[var(--text-body-soft)] font-normal max-w-[28ch]">
                {project.shortDescription}
              </p>
              <div className="mt-3 sm:mt-4 lg:mt-5 inline-flex items-center gap-1.5 lg:gap-2 text-[10px] sm:text-[11px] lg:text-xs font-medium uppercase tracking-[0.16em] text-[var(--accent-ink)]/85 group-hover:text-[var(--accent-ink)] transition-colors">
                <span>Read Case Study</span>
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

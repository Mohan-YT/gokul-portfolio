import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Palette,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { RESUME_TIMELINE, SKILLS } from '../data/skills';
import { SITE_CONFIG } from '../data/siteConfig';
import { useTheme } from '../context/ThemeContext';
import PageTransition from '../components/PageTransition';

const RESUME_STRENGTHS = [
  'User-centered thinking & clear interface flows',
  'Expressive typography & editorial visual hierarchy',
  'Interactive prototyping & smooth motion storytelling',
  'Consistent component & layout design systems',
];

export default function Resume() {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const { isOcean } = useTheme();

  return (
    <PageTransition>
      <section className="pt-10 sm:pt-14 md:pt-16 lg:pt-24 pb-16 sm:pb-20 lg:pb-24 px-4 sm:px-6 md:px-8 lg:px-14">
        <div className="mx-auto max-w-[1160px]">
          {/* Page Header + View Resume Button (side-by-side on Tablet & Desktop) */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 lg:gap-10 pb-8 sm:pb-10 lg:pb-12 border-b border-[var(--border-subtle)]">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[var(--text-secondary)] mb-2.5 sm:mb-4"
              >
                Curriculum Vitae · Fresher Profile
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(2.5rem,10vw,3.6rem)] md:text-[clamp(3.3rem,6.5vw,4.8rem)] lg:text-[clamp(4.6rem,8vw,6.8rem)] leading-[0.9] tracking-[-0.02em] theme-heading-text text-balance"
              >
                THE JOURNEY{' '}
                <span className="font-bubble font-extrabold text-stroke-warm">SO FAR.</span>
              </motion.h1>
            </div>

            <div className="flex flex-col items-start md:items-end gap-2.5 shrink-0">
              <a
                href={SITE_CONFIG.resumeFilePath}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-btn-primary group inline-flex items-center gap-2.5 lg:gap-3 px-5 py-3 lg:px-7 lg:py-4 rounded-full border text-xs lg:text-sm font-bold tracking-[0.06em] uppercase hover:scale-[1.03] whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4 lg:w-[17px] lg:h-[17px]" />
                <span>View Resume</span>
                <ArrowUpRight className="w-4 h-4 lg:w-[17px] lg:h-[17px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Real Canva-Style Editorial Resume Sheet — 2-col preserved on Tablet scaled down */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
            aria-label={`${SITE_CONFIG.name} Fresher Resume`}
            className="mt-8 sm:mt-10 lg:mt-14 rounded-[20px] sm:rounded-[24px] lg:rounded-[32px] overflow-hidden border border-[var(--border-mid)] shadow-[0_36px_90px_-24px_rgba(0,0,0,0.92),0_18px_50px_-24px_var(--glow-soft)] grid grid-cols-1 md:grid-cols-[0.36fr_0.64fr]"
          >
            {/* Left Canva Sidebar Column */}
            <aside className="bg-[#111111] text-[var(--accent-ink)] p-5 sm:p-7 lg:p-10 flex flex-col justify-between gap-7 lg:gap-10 border-b md:border-b-0 md:border-r border-[var(--border-subtle)]">
              <div className="space-y-6 lg:space-y-9">
                {/* Editorial Portrait */}
                <div className="w-28 h-32 sm:w-32 sm:h-36 lg:w-40 lg:h-48 mx-auto md:mx-0 rounded-[16px] lg:rounded-[22px] overflow-hidden border border-[var(--border-mid)] bg-[#171717]">
                  {!portraitFailed ? (
                    <img
                      src={SITE_CONFIG.profileImage}
                      alt={`${SITE_CONFIG.name} portrait`}
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-display text-2xl lg:text-3xl text-[var(--accent-ink)]">
                      {SITE_CONFIG.name}
                    </div>
                  )}
                </div>

                {/* Contact Block */}
                <div>
                  <h2 className="font-display text-base lg:text-xl tracking-[0.06em] text-[var(--accent-ink)] pb-1.5 lg:pb-2 mb-3 lg:mb-4 border-b border-[var(--border-subtle)]">
                    CONTACT
                  </h2>
                  <ul className="space-y-2 lg:space-y-3 text-[12px] lg:text-[13.5px] text-[var(--text-body-soft)]">
                    <li className="flex items-start gap-2 break-all">
                      <Mail size={14} className="shrink-0 mt-0.5 text-[var(--text-secondary)]" />
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="hover:text-[var(--accent-ink)] transition-colors"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </li>
                    <li className="flex items-start gap-2">
                      <MapPin size={14} className="shrink-0 mt-0.5 text-[var(--text-secondary)]" />
                      <span>{SITE_CONFIG.location}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Linkedin size={14} className="shrink-0 mt-0.5 text-[var(--text-secondary)]" />
                      <a
                        href={SITE_CONFIG.social.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-[var(--accent-ink)] transition-colors"
                      >
                        LinkedIn Profile
                      </a>
                    </li>
                    <li className="flex items-start gap-2">
                      <Palette size={14} className="shrink-0 mt-0.5 text-[var(--text-secondary)]" />
                      <a
                        href={SITE_CONFIG.social.behance}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-[var(--accent-ink)] transition-colors"
                      >
                        Behance Portfolio
                      </a>
                    </li>
                    <li className="flex items-start gap-2">
                      <Instagram size={14} className="shrink-0 mt-0.5 text-[var(--text-secondary)]" />
                      <a
                        href={SITE_CONFIG.social.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-[var(--accent-ink)] transition-colors"
                      >
                        Instagram
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Skills Block inside Resume Sheet */}
                <div>
                  <h2 className="font-display text-base lg:text-xl tracking-[0.06em] text-[var(--accent-ink)] pb-1.5 lg:pb-2 mb-3 lg:mb-4 border-b border-[var(--border-subtle)]">
                    SKILLS
                  </h2>
                  <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-3 gap-y-2 lg:gap-y-2.5 text-[12px] lg:text-[14px] text-[var(--text-body-soft)]">
                    {SKILLS.map((skill) => (
                      <li key={skill} className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full theme-accent-fill opacity-80 shrink-0"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Design Strengths */}
                <div>
                  <h2 className="font-display text-base lg:text-xl tracking-[0.06em] text-[var(--accent-ink)] pb-1.5 lg:pb-2 mb-3 lg:mb-4 border-b border-[var(--border-subtle)]">
                    STRENGTHS
                  </h2>
                  <ul className="space-y-1.5 lg:space-y-2.5 text-[12px] lg:text-[13px] leading-relaxed text-[var(--text-secondary)]">
                    {RESUME_STRENGTHS.map((strength) => (
                      <li key={strength}>{strength}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 lg:pt-6 border-t border-[var(--border-subtle)] text-[10px] lg:text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                {SITE_CONFIG.availability}
              </div>
            </aside>

            {/* Right Canva Main Paper Column — Warm White in Theme 1; Clean Dark Slate + Ocean Gradient Shadow in Theme 2 */}
            <div className="theme-resume-paper p-5 sm:p-7 md:p-8 lg:p-14 flex flex-col gap-6 md:gap-8 lg:gap-10">
              {/* Name & Role Header */}
              <header
                className={`pb-5 lg:pb-8 border-b-2 ${
                  isOcean ? 'border-[rgba(69,145,212,0.45)]' : 'border-[#0A0A0A]'
                }`}
              >
                <h2
                  className={`font-display text-[clamp(2.4rem,9vw,3.3rem)] md:text-[clamp(3rem,5.2vw,3.8rem)] lg:text-[4.8rem] leading-[0.88] tracking-[-0.02em] ${
                    isOcean ? 'theme-heading-text' : 'text-[#0A0A0A]'
                  }`}
                >
                  {SITE_CONFIG.fullName.toUpperCase()}
                </h2>
                <p
                  className={`mt-2 lg:mt-3 font-bubble font-bold text-[15px] md:text-[17px] lg:text-xl ${
                    isOcean ? 'text-[#C7DDF0]' : 'text-[#0A0A0A]/80'
                  }`}
                >
                  {SITE_CONFIG.role}
                </p>
              </header>

              {/* Profile Summary */}
              <section>
                <h3
                  className={`font-display text-lg md:text-xl lg:text-2xl tracking-[0.04em] mb-2 lg:mb-3 ${
                    isOcean ? 'theme-heading-text' : 'text-[#0A0A0A]'
                  }`}
                >
                  PROFILE
                </h3>
                <p
                  className={`text-[13px] md:text-[13.5px] lg:text-[15px] leading-[1.65] lg:leading-[1.7] ${
                    isOcean ? 'text-[#C7DDF0]' : 'text-[#0A0A0A]/80'
                  }`}
                >
                  {SITE_CONFIG.tagline} {RESUME_TIMELINE.summary}
                </p>
              </section>

              {/* Selected Portfolio Projects */}
              <section>
                <h3
                  className={`font-display text-lg md:text-xl lg:text-2xl tracking-[0.04em] pb-1.5 lg:pb-2 mb-4 lg:mb-5 border-b ${
                    isOcean
                      ? 'theme-heading-text border-[rgba(69,145,212,0.28)]'
                      : 'text-[#0A0A0A] border-[#0A0A0A]/15'
                  }`}
                >
                  SELECTED PROJECTS
                </h3>
                <div className="space-y-4 lg:space-y-6">
                  {PROJECTS.map((project) => (
                    <div
                      key={project.id}
                      className={`pb-3.5 lg:pb-5 last:pb-0 border-b last:border-b-0 ${
                        isOcean ? 'border-[rgba(69,145,212,0.18)]' : 'border-[#0A0A0A]/10'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-1.5">
                        <h4
                          className={`font-bubble font-extrabold text-[15px] lg:text-lg ${
                            isOcean ? 'text-[#4E96D6]' : 'text-[#0A0A0A]'
                          }`}
                        >
                          {project.number}. {project.title}
                        </h4>
                        <span
                          className={`text-[9.5px] lg:text-[11px] font-semibold uppercase tracking-[0.14em] ${
                            isOcean ? 'text-[#89B1D4]' : 'text-[#0A0A0A]/55'
                          }`}
                        >
                          {project.category} · {project.role}
                        </span>
                      </div>
                      <p
                        className={`mt-1 lg:mt-1.5 text-[12.5px] lg:text-[14px] leading-relaxed ${
                          isOcean ? 'text-[#C7DDF0]' : 'text-[#0A0A0A]/78'
                        }`}
                      >
                        {project.shortDescription}
                      </p>
                      <p
                        className={`mt-1 text-[11px] lg:text-[12px] ${
                          isOcean ? 'text-[#6A93B5]' : 'text-[#0A0A0A]/55'
                        }`}
                      >
                        Tools: {project.tools.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education */}
              <section>
                <h3
                  className={`font-display text-lg md:text-xl lg:text-2xl tracking-[0.04em] pb-1.5 lg:pb-2 mb-3.5 lg:mb-5 border-b ${
                    isOcean
                      ? 'theme-heading-text border-[rgba(69,145,212,0.28)]'
                      : 'text-[#0A0A0A] border-[#0A0A0A]/15'
                  }`}
                >
                  EDUCATION
                </h3>
                <div className="space-y-4">
                  {RESUME_TIMELINE.education.map((edu, idx) => (
                    <div key={`${edu.title}-${idx}`}>
                      <div className="flex flex-wrap items-baseline justify-between gap-1.5">
                        <h4
                          className={`font-bubble font-bold text-[14.5px] lg:text-[17px] ${
                            isOcean ? 'text-[#4E96D6]' : 'text-[#0A0A0A]'
                          }`}
                        >
                          {edu.title}
                        </h4>
                        <span
                          className={`text-[10.5px] lg:text-[12px] font-semibold uppercase tracking-[0.12em] ${
                            isOcean ? 'text-[#89B1D4]' : 'text-[#0A0A0A]/55'
                          }`}
                        >
                          {edu.period}
                        </span>
                      </div>
                      <p
                        className={`text-[12.5px] lg:text-[14px] font-medium mt-0.5 ${
                          isOcean ? 'text-[#C7DDF0]' : 'text-[#0A0A0A]/75'
                        }`}
                      >
                        {edu.organization}
                      </p>
                      <p
                        className={`mt-1 text-[12px] lg:text-[13.5px] leading-relaxed ${
                          isOcean ? 'text-[#89B1D4]' : 'text-[#0A0A0A]/65'
                        }`}
                      >
                        {edu.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Languages / Link */}
              <section
                className={`pt-3.5 lg:pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] lg:text-[13px] ${
                  isOcean
                    ? 'border-[rgba(69,145,212,0.28)] text-[#C7DDF0]'
                    : 'border-[#0A0A0A]/15 text-[#0A0A0A]/70'
                }`}
              >
                <div>
                  <span
                    className={`font-semibold uppercase tracking-[0.14em] mr-2 ${
                      isOcean ? 'text-[#89B1D4]' : 'text-[#0A0A0A]/50'
                    }`}
                  >
                    Languages:
                  </span>
                  <span>Tamil</span>, {" "}
                  <span>English</span>
                </div>
                <a
                  href={SITE_CONFIG.resumeFilePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 font-semibold underline underline-offset-4 hover:opacity-75 transition-opacity ${
                    isOcean ? 'text-[#4E96D6]' : 'text-[#0A0A0A]'
                  }`}
                >
                  <span>Open full PDF resume</span>
                  <ArrowUpRight size={13} />
                </a>
              </section>
            </div>
          </motion.article>
        </div>
      </section>
    </PageTransition>
  );
}

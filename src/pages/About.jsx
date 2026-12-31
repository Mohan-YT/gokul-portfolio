import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ABOUT_CONTENT, SKILLS } from '../data/skills';
import { SITE_CONFIG } from '../data/siteConfig';
import SectionHeading from '../components/SectionHeading';
import PageTransition from '../components/PageTransition';

export default function About() {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <PageTransition>
      {/* Section 1: About Hero */}
      <section className="pt-10 sm:pt-14 md:pt-16 lg:pt-24 pb-10 sm:pb-14 md:pb-16 lg:pb-24 px-4 sm:px-6 md:px-8 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[var(--text-secondary)] mb-3 sm:mb-5"
          >
            About {SITE_CONFIG.name}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(3rem,12vw,4.5rem)] md:text-[clamp(4.4rem,9vw,6.4rem)] lg:text-[clamp(6rem,10.5vw,9.2rem)] leading-[0.88] tracking-[-0.02em] theme-heading-text"
          >
            HELLO <span className="font-bubble font-extrabold text-stroke-warm-thick">AGAIN.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.65 }}
            className="mt-5 sm:mt-6 lg:mt-8 text-[clamp(1.05rem,4vw,1.35rem)] md:text-[clamp(1.25rem,2.2vw,1.6rem)] lg:text-[1.9rem] leading-[1.38] text-[var(--text-body-soft)] max-w-[36ch]"
          >
            {ABOUT_CONTENT.subtitle}
          </motion.p>
        </div>
      </section>

      {/* Section 2: Profile & Biography — Desktop 2-col preserved on Tablet, clean compact stack on Mobile */}
      <section className="py-10 sm:py-14 md:py-16 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-14 border-t border-[var(--border-subtle)] ">
        <div className="mx-auto max-w-[1440px] grid grid-cols-1 md:grid-cols-[0.82fr_1.18fr] lg:grid-cols-[0.55fr_1.15fr] gap-8 md:gap-9 lg:gap-16 items-start">
          {/* Left: Editorial Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="group relative rounded-[22px] md:rounded-[26px] lg:rounded-[30px] overflow-hidden border border-[var(--border-mid)] bg-[#171717] aspect-[3/4] max-w-[260px] mx-auto md:mx-0 md:max-w-[360px] lg:max-w-[520px] w-full"
          >
            {!portraitError ? (
              <img
                src={SITE_CONFIG.profileImage}
                alt={`Editorial portrait of ${SITE_CONFIG.name}`}
                referrerPolicy="no-referrer"
                onError={() => setPortraitError(true)}
                className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-display text-4xl lg:text-5xl text-[var(--accent-ink)]">
                {SITE_CONFIG.name}
              </div>
            )}
          </motion.div>

          {/* Right: Biography */}
          <div className="flex flex-col justify-start h-full">
            <div className="space-y-4 sm:space-y-5 lg:space-y-6 text-[14.5px] sm:text-[15.5px] md:text-[15.5px] lg:text-[19px] leading-[1.64] lg:leading-[1.68] text-[var(--text-body-soft)] max-w-[60ch]">
              {ABOUT_CONTENT.bioParagraphs.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.08, duration: 0.65 }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Tools & Skills */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-28 px-4 sm:px-6 md:px-8 lg:px-14 border-t border-[var(--border-subtle)]">
        <div className="mx-auto max-w-[1440px]">
          <SectionHeading
            kicker="Editable Toolkit"
            className="mb-7 sm:mb-9 lg:mb-12"
          >
            TOOLS &amp; SKILLS
          </SectionHeading>

          <div className="flex flex-wrap gap-x-4 sm:gap-x-6 lg:gap-x-8 gap-y-3 sm:gap-y-4 lg:gap-y-5 items-baseline">
            {SKILLS.map((skill, idx) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.03, duration: 0.5 }}
                className="group inline-flex items-baseline gap-2.5 sm:gap-3 cursor-default"
              >
                <span className="font-display text-[clamp(1.45rem,6vw,2.2rem)] md:text-[clamp(2rem,3.6vw,2.7rem)] lg:text-[clamp(2.8rem,4.6vw,3.6rem)] leading-[1.02] text-[var(--text-secondary)] transition-all duration-300 group-hover:text-[var(--accent-ink)] group-hover:-translate-y-0.5">
                  {skill}
                </span>
                {idx < SKILLS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="text-[var(--text-muted)]/55 font-body text-base sm:text-xl lg:text-2xl select-none"
                  >
                    /
                  </span>
                )}
              </motion.span>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Instagram,
  Linkedin,
  Mail,
  Palette,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useTheme } from '../context/ThemeContext';
import FlowerLogo from '../components/FlowerLogo';
import PageTransition from '../components/PageTransition';

const CONTACT_CARDS = [
  {
    id: 'email',
    icon: Mail,
    label: 'Direct',
    heading: 'DROP ME AN EMAIL',
    description: SITE_CONFIG.email,
    cta: 'SEND AN EMAIL',
    href: `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(SITE_CONFIG.emailSubject)}`,
    external: false,
  },
  {
    id: 'linkedin',
    icon: Linkedin,
    label: 'Professional',
    heading: "LET'S CONNECT",
    description: 'Reach out about product design collaborations, roles, or conversations.',
    cta: 'CONNECT ON LINKEDIN',
    href: SITE_CONFIG.social.linkedin,
    external: true,
  },
  {
    id: 'behance',
    icon: Palette,
    label: 'Showcase',
    heading: 'EXPLORE MY WORK',
    description: 'Browse full visual presentations, layouts, and case study archives.',
    cta: 'VIEW BEHANCE',
    href: SITE_CONFIG.social.behance,
    external: true,
  },
  {
    id: 'instagram',
    icon: Instagram,
    label: 'Process',
    heading: 'FOLLOW MY JOURNEY',
    description: 'Snapshots of visual experiments, sketches, and everyday inspiration.',
    cta: 'VISIT INSTAGRAM',
    href: SITE_CONFIG.social.instagram,
    external: true,
  },
];

export default function Contact() {
  const { isOcean } = useTheme();

  return (
    <PageTransition>
      <section className="pt-10 sm:pt-14 md:pt-16 lg:pt-24 pb-16 sm:pb-20 px-4 sm:px-6 md:px-8 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          {/* Asymmetric Two-Column Contact Layout (preserved on Tablet scaled down) */}
          <div className="grid grid-cols-1 md:grid-cols-[0.86fr_1.14fr] lg:grid-cols-[0.92fr_1.08fr] gap-8 md:gap-8 lg:gap-16 items-start">
            {/* Left Side: Oversized Typography + Decorative Orbiting Graphic */}
            <div className="md:sticky md:top-24 lg:top-28 flex flex-col justify-between">
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[var(--text-secondary)] mb-3 sm:mb-5 lg:mb-6"
                >
                  {SITE_CONFIG.availability}
                </motion.p>

                <motion.h1
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-[clamp(3.2rem,13vw,4.8rem)] md:text-[clamp(4rem,8vw,6.2rem)] lg:text-[clamp(5.6rem,11vw,9.4rem)] leading-[0.86] tracking-[-0.025em] theme-heading-text"
                >
                  LET&apos;S{' '}
                  <span className="font-bubble font-extrabold text-stroke-warm-thick">
                    TALK.
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.14, duration: 0.65 }}
                  className="mt-4 sm:mt-6 lg:mt-7 font-display text-[clamp(1.2rem,4.4vw,1.6rem)] md:text-[clamp(1.35rem,2.4vw,1.75rem)] lg:text-[2.2rem] leading-[1.08] tracking-wide text-[var(--text-body-soft)] max-w-[20ch]"
                >
                  GOOD THINGS START WITH A CONVERSATION.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22, duration: 0.65 }}
                  className="mt-3 sm:mt-4 lg:mt-5 text-[13.5px] md:text-[14px] lg:text-[16px] leading-relaxed text-[var(--text-secondary)] max-w-[42ch]"
                >
                  No rigid forms or waiting rooms. Pick the channel that feels most natural and drop a note — whether it&apos;s a project idea, a studio opportunity, or just saying hi.
                </motion.p>
              </div>

              {/* Playful animated decorative emblem */}
              <div className="mt-7 md:mt-10 lg:mt-16 flex items-center gap-4 lg:gap-6">
                <div className="relative w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 flex items-center justify-center shrink-0">
                  <div className="absolute inset-0 rounded-full border border-dashed border-[var(--border-mid)] animate-slow-spin-reverse" />
                  <div className="animate-gentle-float">
                    <FlowerLogo
                      size={68}
                      className="w-12 h-12 md:w-14 md:h-14 lg:w-[68px] lg:h-[68px]"
                    />
                  </div>
                </div>
                <div className="text-[11px] lg:text-xs leading-relaxed text-[var(--text-muted)]">
                  <p className="text-[var(--accent-ink)] font-medium">Gokul Nath.S</p>
                  <p className="mt-0.5">{SITE_CONFIG.location}</p>
                </div>
              </div>
            </div>

            {/* Right Side: Four Interactive Contact Cards (2 per row on Mobile, single column stack on Tablet/Desktop) */}
            <div className="grid grid-cols-2 md:grid-cols-1 gap-3 md:gap-4 lg:gap-5">
              {CONTACT_CARDS.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <motion.a
                    key={card.id}
                    href={card.href}
                    target={card.external ? '_blank' : undefined}
                    rel={card.external ? 'noreferrer' : undefined}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.08 + idx * 0.07,
                      duration: 0.6,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="contact-card-surface group block rounded-[18px] md:rounded-[24px] lg:rounded-[28px] p-4 sm:p-5 md:p-5 lg:p-9"
                  >
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-3.5 md:gap-4 lg:gap-6 h-full">
                      <div className="flex flex-col md:flex-row md:items-start gap-3 md:gap-4 lg:gap-5">
                        <div
                          className={`shrink-0 w-9 h-9 md:w-11 md:h-11 lg:w-13 lg:h-13 rounded-xl lg:rounded-2xl border border-[var(--border-mid)] bg-[#111111] flex items-center justify-center text-[var(--accent-ink)] transition-all duration-400 group-hover:rotate-12 group-hover:scale-105 ${
                            isOcean
                              ? 'group-hover:bg-[linear-gradient(180deg,#00101B_0%,#032A4A_28%,#054377_52%,#2567A3_76%,#4591D4_91%,#7EB0DC_100%)] group-hover:text-[#DCEBF7] group-hover:border-[#7EB0DC] group-hover:shadow-[0_10px_22px_-6px_rgba(69,145,212,0.48)]'
                              : 'group-hover:bg-[#F5F1E8] group-hover:text-[#0A0A0A]'
                          }`}
                        >
                          <Icon className="w-4 h-4 md:w-5 md:h-5 lg:w-[22px] lg:h-[22px]" strokeWidth={1.9} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[9.5px] md:text-[10.5px] lg:text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)] mb-1 lg:mb-1.5">
                            {card.label}
                          </p>
                          <h2 className="font-display text-[1.15rem] sm:text-[1.4rem] md:text-[1.6rem] lg:text-[2.45rem] leading-[0.98] text-[var(--accent-ink)]">
                            {card.heading}
                          </h2>
                          <p className="mt-1.5 lg:mt-2.5 text-[11px] sm:text-[12.5px] md:text-[13.5px] lg:text-[15px] text-[var(--text-secondary)] max-w-[38ch] break-words line-clamp-2 md:line-clamp-none">
                            {card.description}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 self-start md:self-center inline-flex items-center gap-1.5 lg:gap-2 text-[9.5px] sm:text-[11px] lg:text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-ink)] pb-0.5 lg:pb-1 border-b border-[var(--border-mid)] group-hover:border-[var(--accent-stroke)] transition-colors whitespace-nowrap mt-auto md:mt-0">
                        <span className="truncate max-w-[115px] sm:max-w-none">{card.cta}</span>
                        <ArrowUpRight
                          className="w-3 h-3 lg:w-[15px] lg:h-[15px] shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </div>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Bottom Creative Contact Statement */}
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
            className="mt-16 sm:mt-22 md:mt-24 lg:mt-36 pt-12 sm:pt-14 lg:pt-20 border-t border-[var(--border-subtle)] flex flex-col md:flex-row items-center justify-between gap-8 md:gap-10 lg:gap-12"
          >
            <h2 className="font-display text-[clamp(2.2rem,8.5vw,3.4rem)] md:text-[clamp(2.8rem,5.5vw,4.2rem)] lg:text-[clamp(4rem,7vw,5.8rem)] leading-[0.92] tracking-[-0.02em] theme-heading-text text-center md:text-left max-w-[14ch]">
              YOUR NEXT BIG IDEA{' '}
              <span className="font-bubble font-extrabold text-stroke-warm">
                STARTS HERE.
              </span>
            </h2>

            {/* Right Side: Vertical Social Circles (Instagram, LinkedIn, WhatsApp) above Say Hello button */}
            <div className="shrink-0 flex flex-col items-center gap-4 lg:gap-5">
              <div
                aria-label="Direct social links"
                className="flex flex-col items-center justify-center gap-2.5 lg:gap-3.5"
              >
                <a
                  href={SITE_CONFIG.social.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  title="Instagram"
                  className={`group w-10 h-10 lg:w-12 lg:h-12 rounded-full border border-[var(--border-mid)] bg-[#111111] text-[var(--accent-ink)] flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 ${
                    isOcean
                      ? 'hover:bg-[linear-gradient(180deg,#00101B_0%,#032A4A_28%,#054377_52%,#2567A3_76%,#4591D4_91%,#7EB0DC_100%)] hover:text-[#DCEBF7] hover:border-[#7EB0DC] hover:shadow-[0_10px_24px_-8px_rgba(69,145,212,0.5)]'
                      : 'hover:bg-[#F5F1E8] hover:text-[#0A0A0A] hover:border-[#F5F1E8] hover:shadow-[0_12px_28px_-10px_rgba(245,241,232,0.28)]'
                  }`}
                >
                  <Instagram
                    className="w-4 h-4 lg:w-[19px] lg:h-[19px] transition-transform duration-300 group-hover:scale-110"
                    strokeWidth={1.9}
                  />
                </a>

                <a
                  href={SITE_CONFIG.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className={`group w-10 h-10 lg:w-12 lg:h-12 rounded-full border border-[var(--border-mid)] bg-[#111111] text-[var(--accent-ink)] flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 ${
                    isOcean
                      ? 'hover:bg-[linear-gradient(180deg,#00101B_0%,#032A4A_28%,#054377_52%,#2567A3_76%,#4591D4_91%,#7EB0DC_100%)] hover:text-[#DCEBF7] hover:border-[#7EB0DC] hover:shadow-[0_10px_24px_-8px_rgba(69,145,212,0.5)]'
                      : 'hover:bg-[#F5F1E8] hover:text-[#0A0A0A] hover:border-[#F5F1E8] hover:shadow-[0_12px_28px_-10px_rgba(245,241,232,0.28)]'
                  }`}
                >
                  <Linkedin
                    className="w-4 h-4 lg:w-[19px] lg:h-[19px] transition-transform duration-300 group-hover:scale-110"
                    strokeWidth={1.9}
                  />
                </a>

                <a
                  href={SITE_CONFIG.social.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  title="WhatsApp"
                  className={`group w-10 h-10 lg:w-12 lg:h-12 rounded-full border border-[var(--border-mid)] bg-[#111111] text-[var(--accent-ink)] flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 ${
                    isOcean
                      ? 'hover:bg-[linear-gradient(180deg,#00101B_0%,#032A4A_28%,#054377_52%,#2567A3_76%,#4591D4_91%,#7EB0DC_100%)] hover:text-[#DCEBF7] hover:border-[#7EB0DC] hover:shadow-[0_10px_24px_-8px_rgba(69,145,212,0.5)]'
                      : 'hover:bg-[#F5F1E8] hover:text-[#0A0A0A] hover:border-[#F5F1E8] hover:shadow-[0_12px_28px_-10px_rgba(245,241,232,0.28)]'
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="w-4 h-4 lg:w-[19px] lg:h-[19px] transition-transform duration-300 group-hover:scale-110"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    <path
                      d="M9.6 9.1c.2-.3.5-.3.7-.3h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.4.4c-.1.1-.2.3-.1.5.4.8 1.2 1.6 2 2 .2.1.4 0 .5-.1l.4-.4c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.4.8-.5.3-1.2.4-2 .2-1.2-.3-2.5-1.1-3.6-2.2-1.1-1.1-1.9-2.4-2.2-3.6-.2-.8-.1-1.5.2-2z"
                      strokeWidth="1.35"
                    />
                  </svg>
                </a>
              </div>

              {/* Large animated circular Say Hello graphic */}
              <a
                href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                  SITE_CONFIG.emailSubject
                )}`}
                aria-label="Send an email to start a conversation"
                className="group relative shrink-0 w-36 h-36 md:w-44 md:h-44 lg:w-56 lg:h-56 flex items-center justify-center rounded-full border border-[var(--border-mid)] hover:border-[var(--accent-stroke)] transition-colors duration-500"
              >
                <svg
                  viewBox="0 0 200 200"
                  className="absolute inset-0 w-full h-full animate-slow-spin"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="contactCirclePath"
                      d="M 100, 100 m -74, 0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
                    />
                  </defs>
                  <text
                    fill={isOcean ? '#4E96D6' : '#F5F1E8'}
                    fontSize="11.5"
                    fontWeight="600"
                    letterSpacing="3.4"
                    className="uppercase"
                  >
                    <textPath href="#contactCirclePath">
                      LET&apos;S CREATE · SAY HELLO · COLLABORATE ·
                    </textPath>
                  </text>
                </svg>
                <div className="theme-btn-primary w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-full border flex items-center justify-center group-hover:scale-110">
                  <ArrowUpRight className="w-6 h-6 lg:w-[30px] lg:h-[30px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Linkedin } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { useTheme } from '../context/ThemeContext';

function WhatsAppIcon({ size = 19, className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path
        d="M9.6 9.1c.2-.3.5-.3.7-.3h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.4.4c-.1.1-.2.3-.1.5.4.8 1.2 1.6 2 2 .2.1.4 0 .5-.1l.4-.4c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.4.8-.5.3-1.2.4-2 .2-1.2-.3-2.5-1.1-3.6-2.2-1.1-1.1-1.9-2.4-2.2-3.6-.2-.8-.1-1.5.2-2z"
        strokeWidth="1.35"
      />
    </svg>
  );
}

/**
 * Minimal rounded contact banner rendered directly after the Projects section.
 * Warm theme: solid #F5F1E8 surface.
 * Ocean theme: deep black surface with ocean-gradient shadow/glow, 95% blue / 5% white heading,
 * and ocean-gradient Say Hi button + social hover buttons.
 */
export default function ContactBanner() {
  const { isOcean } = useTheme();

  const socials = [
    {
      label: 'Instagram',
      href: SITE_CONFIG.social.instagram,
      Icon: Instagram,
    },
    {
      label: 'LinkedIn',
      href: SITE_CONFIG.social.linkedin,
      Icon: Linkedin,
    },
    {
      label: 'WhatsApp',
      href: SITE_CONFIG.social.whatsapp,
      Icon: WhatsAppIcon,
    },
  ];

  return (
    <section
      aria-label="Get in touch"
      className={`theme-banner-surface relative z-10 w-full mt-14 sm:mt-20 rounded-t-[28px] sm:rounded-t-[36px] lg:rounded-t-[52px] overflow-hidden ${
        isOcean ? 'border-t border-[rgba(69,145,212,0.38)]' : ''
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14 pt-10 pb-28 sm:pt-16 sm:pb-32 lg:pt-24 lg:pb-36 relative z-10">
        <div className="flex flex-row items-end justify-between gap-4 sm:gap-8 lg:gap-12">
          {/* Left: Oversized Heading (95% blue / 5% white solid color in Ocean theme) */}
          <div className="max-w-3xl self-start">
            <p
              className={`text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-2.5 sm:mb-4 lg:mb-5 ${
                isOcean ? 'text-[#89B1D4]' : 'text-[#0A0A0A]/60'
              }`}
            >
              Have an idea in mind?
            </p>
            <h2
              className={`font-display text-[clamp(2.2rem,8.5vw,4.4rem)] md:text-[clamp(3.6rem,7.8vw,5.4rem)] lg:text-[clamp(4.5rem,9vw,8.2rem)] leading-[0.88] tracking-[-0.02em] text-balance ${
                isOcean ? 'theme-heading-text' : 'text-[#0A0A0A]'
              }`}
            >
              LET&apos;S MAKE SOMETHING GREAT.
            </h2>
          </div>

          {/* Right Side End: Vertical Social Circles right-aligned to the Say Hi Button end */}
          <div className="shrink-0 flex flex-col items-end gap-3 sm:gap-4 lg:gap-5">
            <div
              aria-label="Social links"
              className="flex flex-col items-end gap-2 sm:gap-2.5 lg:gap-3"
            >
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className={`group w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full border flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 ${
                    isOcean
                      ? 'border-[rgba(69,145,212,0.45)] bg-[#111820] text-[#4E96D6] hover:text-[#DCEBF7] hover:border-[#7EB0DC] hover:bg-[linear-gradient(180deg,#00101B_0%,#032A4A_28%,#054377_52%,#2567A3_76%,#4591D4_91%,#7EB0DC_100%)] hover:shadow-[0_10px_22px_-6px_rgba(69,145,212,0.48)]'
                      : 'border-[#0A0A0A]/25 bg-transparent text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#F5F1E8] hover:border-[#0A0A0A]'
                  }`}
                >
                  <Icon
                    size={16}
                    strokeWidth={1.9}
                    className="w-4 h-4 lg:w-[19px] lg:h-[19px] transition-transform duration-300 group-hover:scale-110"
                  />
                </a>
              ))}
            </div>

            <Link
              to="/contact"
              className={`group shrink-0 inline-flex items-center gap-2 sm:gap-2.5 lg:gap-3 px-4 py-2.5 sm:px-5 sm:py-3 lg:px-7 lg:py-4 rounded-full text-xs sm:text-[13px] lg:text-sm font-semibold tracking-[0.04em] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03] whitespace-nowrap ${
                isOcean
                  ? 'theme-btn-primary border'
                  : 'bg-[#0A0A0A] text-[#F5F1E8]'
              }`}
            >
              <span>Say Hi</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-[18px] lg:h-[18px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

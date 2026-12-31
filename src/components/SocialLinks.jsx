import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export default function SocialLinks({ className = '' }) {
  const items = [
    { label: 'LinkedIn', href: SITE_CONFIG.social.linkedin },
    { label: 'Behance', href: SITE_CONFIG.social.behance },
    { label: 'Instagram', href: SITE_CONFIG.social.instagram },
    { label: 'Email', href: `mailto:${SITE_CONFIG.email}` },
  ];

  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${className}`}>
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target={item.label === 'Email' ? undefined : '_blank'}
          rel={item.label === 'Email' ? undefined : 'noreferrer'}
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#A7A39B] hover:text-[#F5F1E8] transition-colors duration-300"
        >
          <span>{item.label}</span>
          <ArrowUpRight
            size={14}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      ))}
    </div>
  );
}

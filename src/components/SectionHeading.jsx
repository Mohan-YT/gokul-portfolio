import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({
  children,
  kicker,
  className = '',
  as = 'h2',
}) {
  const Tag = motion[as] || motion.h2;

  return (
    <div className={className}>
      {kicker && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)] mb-3"
        >
          {kicker}
        </motion.p>
      )}
      <Tag
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.94] tracking-[-0.015em] theme-heading-text text-balance"
      >
        {children}
      </Tag>
    </div>
  );
}

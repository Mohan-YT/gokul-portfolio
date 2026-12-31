import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import FlowerLogo from '../components/FlowerLogo';
import PageTransition from '../components/PageTransition';

export default function NotFound() {
  return (
    <PageTransition>
      <section className="min-h-[70vh] flex flex-col items-center justify-center px-5 text-center">
        <div className="animate-gentle-float mb-6">
          <FlowerLogo size={72} outlined={true} />
        </div>
        <h1 className="font-display text-[clamp(5rem,18vw,11rem)] leading-none theme-heading-text">
          404
        </h1>
        <p className="mt-4 text-lg text-[var(--text-secondary)] max-w-[38ch]">
          That page wandered off the canvas. Let&apos;s head back to the main portfolio.
        </p>
        <Link
          to="/"
          className="theme-btn-primary mt-9 inline-flex items-center gap-2 px-7 py-3.5 rounded-full border text-sm font-semibold hover:opacity-90"
        >
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>
      </section>
    </PageTransition>
  );
}

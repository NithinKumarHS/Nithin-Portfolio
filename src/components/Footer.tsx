import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="no-print border-t border-white/[0.08] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <div className="flex items-center gap-3 text-sm text-zinc-400">
          <span className="font-display font-semibold text-white">
            Nithin <span className="text-sky-400">Kumar</span> S
          </span>
          <span className="text-zinc-700">|</span>
          <span>&copy; 2026 All rights reserved.</span>
        </div>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-sky-400/40 hover:text-white"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
      <p className="sr-only">{PROFILE.summary}</p>
    </footer>
  );
};

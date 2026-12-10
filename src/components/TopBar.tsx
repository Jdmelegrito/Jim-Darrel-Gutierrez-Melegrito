import React from 'react';
import { EXECUTIVE_PROFILE } from '../data/portfolioData';

interface TopBarProps {
  onOpenContactDrawer: () => void;
  onOpenResumeModal: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  onOpenContactDrawer,
  onOpenResumeModal,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#0B0B0E]/90 backdrop-blur-md border-b border-[#D4AF37]/15 no-print">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-[#F5F5F7] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
        >
          {EXECUTIVE_PROFILE.name}
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#F5F5F7]/75"
        >
          <a
            href="#experience"
            className="hover:text-[#D4AF37] hover:underline underline-offset-8 decoration-[#D4AF37]/60 transition-colors whitespace-nowrap shrink-0"
          >
            Experience
          </a>
          <a
            href="#projects"
            className="hover:text-[#D4AF37] hover:underline underline-offset-8 decoration-[#D4AF37]/60 transition-colors whitespace-nowrap shrink-0"
          >
            Projects
          </a>
          <a
            href="#competencies"
            className="hover:text-[#D4AF37] hover:underline underline-offset-8 decoration-[#D4AF37]/60 transition-colors whitespace-nowrap shrink-0"
          >
            Competencies
          </a>
          <a
            href="#credentials"
            className="hover:text-[#D4AF37] hover:underline underline-offset-8 decoration-[#D4AF37]/60 transition-colors whitespace-nowrap shrink-0"
          >
            Credentials
          </a>
          <button
            type="button"
            onClick={onOpenResumeModal}
            className="hover:text-[#D4AF37] hover:underline underline-offset-8 decoration-[#D4AF37]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Resume
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenContactDrawer}
            className="px-4 py-2 text-xs font-semibold text-[#F5F5F7] bg-[#8B1E24] hover:bg-[#B91C1C] border border-[#D4AF37]/30 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            Get in Touch
          </button>
        </div>
      </div>
    </header>
  );
};

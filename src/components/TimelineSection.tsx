import React from 'react';
import {
  CAREER_TIMELINE,
  ROLE_TRACKS,
  RoleTrackId,
} from '../data/portfolioData';
import { filterTimelineByTrack } from '../utils/portfolioLogic';

interface TimelineSectionProps {
  activeTrackId: RoleTrackId;
  onSelectTrack: (trackId: RoleTrackId) => void;
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({
  activeTrackId,
  onSelectTrack,
}) => {
  const visibleEntries = filterTimelineByTrack(activeTrackId, CAREER_TIMELINE);
  const activeTrackObj =
    ROLE_TRACKS.find((t) => t.id === activeTrackId) ?? ROLE_TRACKS[0];

  return (
    <section
      id="experience"
      className="py-16 md:py-24 border-b border-[#D4AF37]/15"
    >
      <div className="max-w-7xl mx-auto px-6 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
              <span>01. Career & Entrepreneurial Timeline</span>
              <span aria-hidden="true">·</span>
              <span>2018 – Present</span>
            </div>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold text-[#F5F5F7]"
              style={{ textWrap: 'balance' }}
            >
              Industrial Engineering, Technical Sales & Independent Venture
              History
            </h2>
          </div>

          {activeTrackId !== 'all' && (
            <div className="flex items-center gap-3">
              <span className="text-xs text-[#F5F5F7]/70">
                Filtered by:{' '}
                <strong className="text-[#D4AF37]">
                  {activeTrackObj.shortLabel}
                </strong>
              </span>
              <button
                type="button"
                onClick={() => onSelectTrack('all')}
                className="px-3 py-1.5 text-xs font-medium text-[#F5F5F7] bg-[#141419] hover:bg-[#8B1E24] border border-[#D4AF37]/30 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Show All 5 Positions
              </button>
            </div>
          )}
        </div>

        {/* Timeline Entries List */}
        <div className="space-y-8">
          {visibleEntries.map((entry) => {
            return (
              <article
                key={entry.id}
                className="p-6 sm:p-8 rounded-2xl bg-[#141419] border border-white/10 hover:border-[#D4AF37]/35 transition-colors space-y-6"
              >
                {/* Header Row: Index, Role, Organization & Dates (Unboxed metadata) */}
                <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-2 pb-4 border-b border-white/10">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#D4AF37]">
                      <span className="font-mono-num font-semibold">
                        {entry.index}.
                      </span>
                      <span>{entry.organization}</span>
                      {entry.location && (
                        <>
                          <span aria-hidden="true" className="text-white/30">
                            ·
                          </span>
                          <span className="text-[#F5F5F7]/65">
                            {entry.location}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F5F5F7]">
                      {entry.role} —{' '}
                      <span className="font-editorial italic font-semibold text-[#D4AF37]">
                        {entry.organization}
                      </span>
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm font-mono-num text-[#D4AF37] shrink-0">
                    {entry.period}
                  </p>
                </div>

                {/* Optional Summary Lead */}
                {entry.summary && (
                  <p className="text-sm sm:text-base text-[#F5F5F7]/90 leading-relaxed font-medium">
                    {entry.summary}
                  </p>
                )}

                {/* Specialized Sub-Tracks for Independent Multi-Role Specialist & Entrepreneur */}
                {entry.subTracks && entry.subTracks.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                    {entry.subTracks.map((sub, subIdx) => {
                      const isSubHighlighted =
                        activeTrackId === 'all' ||
                        sub.roleTrack === activeTrackId;
                      return (
                        <div
                          key={sub.id}
                          className={`p-5 rounded-xl border transition-colors ${
                            isSubHighlighted
                              ? 'bg-[#0B0B0E]/90 border-[#D4AF37]/35'
                              : 'bg-[#0B0B0E]/40 border-white/5 opacity-60'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-xs font-mono-num text-[#D4AF37]">
                              Track 0{subIdx + 1}
                            </span>
                            {activeTrackId !== 'all' &&
                              sub.roleTrack === activeTrackId && (
                                <span className="text-xs font-medium text-[#D4AF37]">
                                  Active Filter Match
                                </span>
                              )}
                          </div>
                          <h4 className="font-display text-base font-semibold text-[#F5F5F7] mb-2">
                            {sub.title}
                          </h4>
                          <p className="text-sm text-[#F5F5F7]/80 leading-relaxed">
                            {sub.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  /* Standard Responsibility Bullets */
                  <ul className="space-y-3 text-sm sm:text-base text-[#F5F5F7]/85 leading-relaxed">
                    {entry.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="font-mono-num text-xs text-[#D4AF37] mt-1 shrink-0"
                        >
                          0{idx + 1}.
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

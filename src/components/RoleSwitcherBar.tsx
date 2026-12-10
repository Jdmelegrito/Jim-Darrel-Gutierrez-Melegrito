import React from 'react';
import { ROLE_TRACKS, RoleTrackId } from '../data/portfolioData';

interface RoleSwitcherBarProps {
  activeTrackId: RoleTrackId;
  onSelectTrack: (trackId: RoleTrackId) => void;
  matchingTimelineCount: number;
  matchingProjectCount: number;
}

export const RoleSwitcherBar: React.FC<RoleSwitcherBarProps> = ({
  activeTrackId,
  onSelectTrack,
  matchingTimelineCount,
  matchingProjectCount,
}) => {
  return (
    <section
      id="role-switcher"
      aria-label="Role-Filterable Experience and Capabilities Switcher"
      className="bg-[#141419]/95 border-b border-[#D4AF37]/20 py-7 no-print"
    >
      <div className="max-w-7xl mx-auto px-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#D4AF37]">
              Interactive Capability Lens
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F5F5F7] mt-0.5">
              Filter Profile by Role & Specialization Track
            </h2>
          </div>
          <p className="text-xs text-[#F5F5F7]/70 font-mono-num">
            Showing {matchingTimelineCount} experience milestone
            {matchingTimelineCount === 1 ? '' : 's'} · {matchingProjectCount}{' '}
            featured project{matchingProjectCount === 1 ? '' : 's'}
          </p>
        </div>

        {/* Interactive Role Switcher Segmented Controls */}
        <div
          role="tablist"
          aria-label="Select Role Track"
          className="flex flex-wrap items-center gap-2 pt-1"
        >
          {ROLE_TRACKS.map((track, idx) => {
            const isSelected = activeTrackId === track.id;
            return (
              <button
                key={track.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => onSelectTrack(track.id)}
                className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[#8B1E24] text-[#F5F5F7] border-[#D4AF37] shadow-sm'
                    : 'bg-[#0B0B0E] text-[#F5F5F7]/75 border-white/10 hover:border-[#D4AF37]/40 hover:text-[#F5F5F7]'
                }`}
              >
                <span className="font-mono-num text-[#D4AF37] mr-1.5">
                  0{idx + 1}.
                </span>
                <span>{track.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

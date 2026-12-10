import React from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  CAREER_TIMELINE,
  CERTIFICATIONS,
  CHARACTER_REFERENCES,
  EXECUTIVE_PROFILE,
  FEATURED_PROJECTS,
  ROLE_TRACKS,
  RoleTrackId,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import {
  filterCertificationsByTrack,
  filterProjects,
  filterTimelineByTrack,
  getOrderedSkillCategories,
  getRoleTrackById,
} from '../utils/portfolioLogic';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeTrackId: RoleTrackId;
  onSelectTrack: (trackId: RoleTrackId) => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
  activeTrackId,
  onSelectTrack,
}) => {
  if (!isOpen) return null;

  const activeTrack = getRoleTrackById(activeTrackId);
  const timelineEntries = filterTimelineByTrack(activeTrackId, CAREER_TIMELINE);
  const projects = filterProjects(activeTrackId, 'All', FEATURED_PROJECTS);
  const skillCategories = getOrderedSkillCategories(
    activeTrackId,
    activeTrackId !== 'all',
    SKILL_CATEGORIES
  );
  const certifications = filterCertificationsByTrack(
    activeTrackId,
    CERTIFICATIONS
  );

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadTextResume = () => {
    const lines: string[] = [
      `${EXECUTIVE_PROFILE.name.toUpperCase()}`,
      `${EXECUTIVE_PROFILE.headline}`,
      `Locations: ${EXECUTIVE_PROFILE.locationLine}`,
      `Contact: ${EXECUTIVE_PROFILE.email} | ${EXECUTIVE_PROFILE.phoneLine}`,
      `Active Profile Filter: ${activeTrack.label}`,
      '',
      'EXECUTIVE SUMMARY',
      EXECUTIVE_PROFILE.subheadline,
      activeTrack.executivePitch,
      '',
      'CAREER & ENTREPRENEURIAL TIMELINE',
      ...timelineEntries.flatMap((entry) => {
        const subLines = entry.subTracks
          ? entry.subTracks.map((s) => `  * ${s.title}: ${s.description}`)
          : entry.bullets.map((b) => `  - ${b}`);
        return [
          `${entry.role} — ${entry.organization} (${entry.period})`,
          ...(entry.summary ? [`  ${entry.summary}`] : []),
          ...subLines,
          '',
        ];
      }),
      'FEATURED DIGITAL & SYSTEMS PROJECTS',
      ...projects.map(
        (p) => `- ${p.title} (${p.category}): ${p.shortSummary} [${p.outcomeMetric}]`
      ),
      '',
      'SKILLS & COMPETENCIES',
      ...skillCategories.map(
        (c) => `- ${c.title}: ${c.skills.map((s) => s.name).join(', ')}`
      ),
      '',
      'EDUCATION',
      `${EXECUTIVE_PROFILE.education.degree} — ${EXECUTIVE_PROFILE.education.institution} (${EXECUTIVE_PROFILE.education.period})`,
      '',
      'KEY CERTIFICATIONS',
      ...certifications.map((c) => `- ${c.title} (${c.date})`),
      '',
      'CHARACTER REFERENCES',
      ...CHARACTER_REFERENCES.map(
        (r) => `- ${r.name} — ${r.title}, ${r.organization} | ${r.phone}`
      ),
    ];

    const blob = new Blob([lines.join('\n')], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Jim_Darrel_Melegrito_Resume_${activeTrackId}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="printable-resume-title"
      className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl bg-[#141419] border border-[#D4AF37]/40 shadow-2xl overflow-hidden my-6 print-only-sheet"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar (Hidden when printing) */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 bg-[#0B0B0E] border-b border-white/10 no-print">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-[#D4AF37]">
              Printable Resume Summary View
            </span>
            <select
              aria-label="Filter resume view by role track"
              value={activeTrackId}
              onChange={(e) => onSelectTrack(e.target.value as RoleTrackId)}
              className="px-2.5 py-1 text-xs rounded bg-[#141419] border border-[#D4AF37]/30 text-[#F5F5F7]"
            >
              {ROLE_TRACKS.map((t) => (
                <option key={t.id} value={t.id}>
                  Lens: {t.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadTextResume}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#D4AF37] bg-[#141419] hover:bg-white/10 border border-[#D4AF37]/30 rounded-lg transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Summary (.txt)</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-[#F5F5F7] bg-[#8B1E24] hover:bg-[#B91C1C] border border-[#D4AF37]/40 rounded-lg transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume view"
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#F5F5F7]/75 hover:text-[#F5F5F7] bg-white/5 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Content */}
        <div className="p-8 sm:p-10 space-y-8 text-sm">
          {/* Resume Header */}
          <div className="border-b border-[#D4AF37]/40 pb-6 space-y-2">
            <h2
              id="printable-resume-title"
              className="font-display text-3xl font-bold text-[#F5F5F7]"
            >
              {EXECUTIVE_PROFILE.name}
            </h2>
            <p className="text-xs sm:text-sm font-medium text-[#D4AF37]">
              {EXECUTIVE_PROFILE.headline}
            </p>
            <p className="text-xs text-[#F5F5F7]/75 font-mono-num">
              {EXECUTIVE_PROFILE.locationLine} · {EXECUTIVE_PROFILE.email} ·{' '}
              {EXECUTIVE_PROFILE.phoneLine}
            </p>
            <p className="text-xs sm:text-sm text-[#F5F5F7]/85 pt-2 leading-relaxed">
              {EXECUTIVE_PROFILE.subheadline}
            </p>
          </div>

          {/* Career Timeline */}
          <div className="space-y-4">
            <h3 className="font-display text-sm font-bold tracking-wide text-[#D4AF37] border-b border-white/10 pb-1.5">
              Career & Entrepreneurial Experience ({timelineEntries.length})
            </h3>
            <div className="space-y-5">
              {timelineEntries.map((entry) => (
                <div key={entry.id} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-base font-bold text-[#F5F5F7]">
                      {entry.role} — {entry.organization}
                    </h4>
                    <span className="text-xs font-mono-num text-[#D4AF37]">
                      {entry.period}
                    </span>
                  </div>
                  {entry.summary && (
                    <p className="text-xs text-[#F5F5F7]/85">{entry.summary}</p>
                  )}
                  {entry.subTracks ? (
                    <ul className="space-y-1 text-xs text-[#F5F5F7]/80 pl-3">
                      {entry.subTracks.map((sub) => (
                        <li key={sub.id}>
                          <strong className="text-[#F5F5F7]">
                            {sub.title}:
                          </strong>{' '}
                          {sub.description}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul className="space-y-1 text-xs text-[#F5F5F7]/80 pl-3">
                      {entry.bullets.map((b, i) => (
                        <li key={i}>• {b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Featured Systems & Projects */}
          <div className="space-y-3">
            <h3 className="font-display text-sm font-bold tracking-wide text-[#D4AF37] border-b border-white/10 pb-1.5">
              Featured Digital & Systems Projects
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {projects.map((proj) => (
                <div key={proj.id} className="text-xs space-y-0.5">
                  <p className="font-semibold text-[#F5F5F7]">
                    {proj.title}{' '}
                    <span className="text-[#D4AF37] font-normal">
                      ({proj.category})
                    </span>
                  </p>
                  <p className="text-[#F5F5F7]/75">{proj.shortSummary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills & Competencies */}
          <div className="space-y-3">
            <h3 className="font-display text-sm font-bold tracking-wide text-[#D4AF37] border-b border-white/10 pb-1.5">
              Core Skills & Competencies Matrix
            </h3>
            <div className="space-y-2 text-xs">
              {skillCategories.map((cat) => (
                <p key={cat.id} className="text-[#F5F5F7]/80">
                  <strong className="text-[#F5F5F7]">{cat.title}:</strong>{' '}
                  {cat.skills.map((s) => s.name).join(' · ')}
                </p>
              ))}
            </div>
          </div>

          {/* Education, Certifications & Character References */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-white/10 text-xs">
            <div className="space-y-2">
              <h3 className="font-display text-sm font-bold text-[#D4AF37]">
                Education & Character References
              </h3>
              <p className="text-[#F5F5F7]">
                <strong>{EXECUTIVE_PROFILE.education.degree}</strong> —{' '}
                {EXECUTIVE_PROFILE.education.institution} (
                {EXECUTIVE_PROFILE.education.period})
              </p>
              <div className="pt-2 space-y-1.5">
                {CHARACTER_REFERENCES.map((ref) => (
                  <p key={ref.id} className="text-[#F5F5F7]/80">
                    <strong className="text-[#F5F5F7]">{ref.name}</strong> —{' '}
                    {ref.title}, {ref.organization} | {ref.phone}
                  </p>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-sm font-bold text-[#D4AF37]">
                Key Certifications
              </h3>
              <ul className="space-y-1 text-[#F5F5F7]/80">
                {certifications.map((cert) => (
                  <li key={cert.id}>
                    • {cert.title} ({cert.date})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { ProjectCaseStudy } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onInquireProject: (project: ProjectCaseStudy) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onInquireProject,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-2xl bg-[#141419] border border-[#D4AF37]/40 shadow-2xl overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#0B0B0E] border-b border-white/10">
          <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
            <span className="font-mono-num">CASE STUDY {project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study modal"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#F5F5F7]/80 hover:text-[#D4AF37] bg-white/5 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
          >
            <span>Close</span>
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Optional Banner Image */}
        {project.imageUrl && (
          <div className="relative h-56 sm:h-72 w-full bg-[#0B0B0E] border-b border-white/10 overflow-hidden">
            <img
              src={project.imageUrl}
              alt={project.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141419] via-transparent to-transparent" />
          </div>
        )}

        {/* Case Study Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#D4AF37]">
              {project.clientContext}
            </p>
            <h2
              id="case-study-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-[#F5F5F7]"
            >
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-[#F5F5F7]/85 leading-relaxed">
              {project.shortSummary}
            </p>
          </div>

          {/* Challenge & Outcome Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            <div className="p-5 rounded-xl bg-[#0B0B0E] border border-white/10 space-y-2">
              <h3 className="font-display text-sm font-semibold text-[#D4AF37]">
                Operational & Business Challenge
              </h3>
              <p className="text-sm text-[#F5F5F7]/80 leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#0B0B0E] border border-[#D4AF37]/30 space-y-2">
              <h3 className="font-display text-sm font-semibold text-[#D4AF37]">
                Verified Operational Impact
              </h3>
              <p className="font-display text-base font-semibold text-[#F5F5F7] leading-snug">
                {project.outcomeMetric}
              </p>
              <p className="text-xs text-[#F5F5F7]/65 pt-1">
                Stack: {project.techStack.join(' · ')}
              </p>
            </div>
          </div>

          {/* System Architecture & Engineering Solution */}
          <div className="space-y-3">
            <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
              Architecture & Implementation Highlights
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F5F5F7]/85">
              {project.architectureAndSolution.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="font-mono-num text-xs text-[#D4AF37] mt-0.5 shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Deliverables */}
          <div className="space-y-3 pt-2 border-t border-white/10">
            <h3 className="font-display text-sm font-semibold text-[#D4AF37]">
              Delivered Modules & Assets
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.deliverables.map((deliv) => (
                <div
                  key={deliv}
                  className="p-3.5 rounded-lg bg-[#0B0B0E] border border-white/10 flex items-start gap-2.5 text-xs text-[#F5F5F7]/90"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>{deliv}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Modal Footer Actions */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-[#F5F5F7]/75 hover:text-[#F5F5F7] bg-white/5 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            >
              Back to Project Showcase
            </button>

            <button
              type="button"
              onClick={() => onInquireProject(project)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#F5F5F7] bg-[#8B1E24] hover:bg-[#B91C1C] border border-[#D4AF37]/40 rounded-lg transition-colors cursor-pointer"
            >
              <span>Inquire About a Similar System</span>
              <ArrowUpRight className="w-4 h-4 text-[#D4AF37]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

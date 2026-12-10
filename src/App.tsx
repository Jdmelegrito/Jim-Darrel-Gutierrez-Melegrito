import React, { useEffect, useState } from 'react';
import { FileText, Mail, MapPin, Phone } from 'lucide-react';
import {
  CAREER_TIMELINE,
  EXECUTIVE_PROFILE,
  FEATURED_PROJECTS,
  ProjectCaseStudy,
  RoleTrackId,
} from './data/portfolioData';
import {
  SavedInquiry,
  filterProjects,
  filterTimelineByTrack,
  getRoleTrackById,
} from './utils/portfolioLogic';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { RoleSwitcherBar } from './components/RoleSwitcherBar';
import { TimelineSection } from './components/TimelineSection';
import { ProjectShowcase } from './components/ProjectShowcase';
import { ProjectModal } from './components/ProjectModal';
import { SkillsMatrixSection } from './components/SkillsMatrixSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactDrawer } from './components/ContactDrawer';
import { ResumeModal } from './components/ResumeModal';

const INQUIRIES_STORAGE_KEY = 'jdm_portfolio_inquiries_v1';

export default function App() {
  const [activeTrackId, setActiveTrackId] = useState<RoleTrackId>('all');
  const [selectedProject, setSelectedProject] =
    useState<ProjectCaseStudy | null>(null);
  const [isContactDrawerOpen, setIsContactDrawerOpen] =
    useState<boolean>(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState<boolean>(false);
  const [prefilledSubject, setPrefilledSubject] = useState<string | undefined>(
    undefined
  );
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedInquiries(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSaveInquiry = (inquiry: SavedInquiry) => {
    setSavedInquiries((prev) => {
      const next = [inquiry, ...prev];
      try {
        localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const activeTrack = getRoleTrackById(activeTrackId);
  const matchingTimelineCount = filterTimelineByTrack(
    activeTrackId,
    CAREER_TIMELINE
  ).length;
  const matchingProjectCount = filterProjects(
    activeTrackId,
    'All',
    FEATURED_PROJECTS
  ).length;

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInquireFromProject = (project: ProjectCaseStudy) => {
    setSelectedProject(null);
    setPrefilledSubject(project.title);
    setIsContactDrawerOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0E] text-[#F5F5F7] flex flex-col">
      {/* 3-Zone Top Bar Contract */}
      <TopBar
        onOpenContactDrawer={() => {
          setPrefilledSubject(undefined);
          setIsContactDrawerOpen(true);
        }}
        onOpenResumeModal={() => setIsResumeModalOpen(true)}
      />

      <main className="flex-1">
        {/* Executive Split-Screen Hero + 4-Column Metrics Row */}
        <HeroSection
          activeTrack={activeTrack}
          onExploreProjects={() => scrollToElement('projects')}
          onScrollToRoleFilter={() => scrollToElement('role-switcher')}
          onOpenContactDrawer={() => {
            setPrefilledSubject(undefined);
            setIsContactDrawerOpen(true);
          }}
          onOpenResumeModal={() => setIsResumeModalOpen(true)}
        />

        {/* Role-Filterable Experience & Capabilities Switcher (6 Tracks) */}
        <RoleSwitcherBar
          activeTrackId={activeTrackId}
          onSelectTrack={(trackId) => setActiveTrackId(trackId)}
          matchingTimelineCount={matchingTimelineCount}
          matchingProjectCount={matchingProjectCount}
        />

        {/* Career & Entrepreneurial Timeline */}
        <TimelineSection
          activeTrackId={activeTrackId}
          onSelectTrack={(trackId) => setActiveTrackId(trackId)}
        />

        {/* Featured Digital & Systems Projects Showcase */}
        <ProjectShowcase
          activeTrackId={activeTrackId}
          onSelectProject={(project) => setSelectedProject(project)}
          onResetTrackFilter={() => setActiveTrackId('all')}
        />

        {/* Categorized Skills & Competencies Matrix */}
        <SkillsMatrixSection activeTrackId={activeTrackId} />

        {/* Education, Certifications & Character References */}
        <CredentialsSection activeTrackId={activeTrackId} />
      </main>

      {/* Executive Footer with Direct Contact & Printable Resume Triggers */}
      <footer className="bg-[#141419] border-t border-[#D4AF37]/20 py-14 no-print">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div className="space-y-2 max-w-2xl">
              <p className="font-display text-2xl font-bold text-[#F5F5F7]">
                {EXECUTIVE_PROFILE.name}
              </p>
              <p className="text-xs sm:text-sm text-[#D4AF37]">
                {EXECUTIVE_PROFILE.headline}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#F5F5F7]/70 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{EXECUTIVE_PROFILE.locationLine}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5 font-mono-num">
                  <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{EXECUTIVE_PROFILE.email}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5 font-mono-num">
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{EXECUTIVE_PROFILE.phoneLine}</span>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setPrefilledSubject(undefined);
                  setIsContactDrawerOpen(true);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F5F5F7] bg-[#8B1E24] hover:bg-[#B91C1C] border border-[#D4AF37]/40 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4 text-[#D4AF37]" />
                <span>Open Direct Contact & Inquiry Drawer</span>
              </button>

              <button
                type="button"
                onClick={() => setIsResumeModalOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#D4AF37] bg-[#0B0B0E] hover:bg-white/5 border border-[#D4AF37]/30 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <FileText className="w-4 h-4" />
                <span>Printable Resume Summary</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5F5F7]/55">
            <p>
              © {new Date().getFullYear()} {EXECUTIVE_PROFILE.name}. All rights
              reserved.
            </p>
            <p>
              B.S. Computer Engineering · Industrial Instrumentation · Full-Stack
              Web & AI Systems
            </p>
          </div>
        </div>
      </footer>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquireProject={handleInquireFromProject}
      />

      {/* Direct Contact & Inquiry Drawer */}
      <ContactDrawer
        isOpen={isContactDrawerOpen}
        onClose={() => setIsContactDrawerOpen(false)}
        defaultRoleTrack={activeTrackId}
        prefilledSubject={prefilledSubject}
        onOpenResumeModal={() => setIsResumeModalOpen(true)}
        savedInquiries={savedInquiries}
        onSaveInquiry={handleSaveInquiry}
      />

      {/* Printable / Downloadable Executive Resume Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
        activeTrackId={activeTrackId}
        onSelectTrack={(trackId) => setActiveTrackId(trackId)}
      />
    </div>
  );
}

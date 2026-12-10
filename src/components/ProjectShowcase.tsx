import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  ProjectCaseStudy,
  RoleTrackId,
} from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';

interface ProjectShowcaseProps {
  activeTrackId: RoleTrackId;
  onSelectProject: (project: ProjectCaseStudy) => void;
  onResetTrackFilter: () => void;
}

const PROJECT_CATEGORIES = [
  'All',
  'Full-Stack Web App',
  'Healthcare / Booking Portal',
  'F&B Commerce System',
  'Clean Energy Web Platform',
  'Hospitality Web Apps',
  'Membership Portal',
  'Workflow & CRM Systems',
];

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  activeTrackId,
  onSelectProject,
  onResetTrackFilter,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects = filterProjects(
    activeTrackId,
    selectedCategory,
    FEATURED_PROJECTS
  );

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="projects"
      className="py-16 md:py-24 border-b border-[#D4AF37]/15"
    >
      <div className="max-w-7xl mx-auto px-6 space-y-10">
        {/* Section Heading & Category Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
              <span>02. Featured Digital & Systems Projects</span>
              <span aria-hidden="true">·</span>
              <span>Interactive Case Studies</span>
            </div>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold text-[#F5F5F7]"
              style={{ textWrap: 'balance' }}
            >
              Commercial Web Platforms, Booking Engines & AI Workflow Suites
            </h2>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#8B1E24] text-[#F5F5F7] border-[#D4AF37]'
                      : 'bg-[#141419] text-[#F5F5F7]/70 border-white/10 hover:text-[#F5F5F7] hover:border-[#D4AF37]/40'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State if a specific Role Track + Category combination has 0 items */}
        {filteredProjects.length === 0 ? (
          <div className="p-10 rounded-2xl bg-[#141419] border border-white/10 text-center space-y-4">
            <p className="font-display text-lg font-semibold text-[#F5F5F7]">
              No projects match the combined Role Track and Category filter.
            </p>
            <p className="text-sm text-[#F5F5F7]/70">
              Reset the category or role filter to explore all 7 commercial web
              and automation case studies.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  onResetTrackFilter();
                }}
                className="px-4 py-2 text-xs font-semibold text-[#F5F5F7] bg-[#8B1E24] hover:bg-[#B91C1C] border border-[#D4AF37]/40 rounded-lg transition-colors cursor-pointer"
              >
                Show All 7 Projects
              </button>
            </div>
          </div>
        ) : (
          /* Editorial Bento Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProjects.map((project) => {
              const isWide =
                project.featuredSpan &&
                filteredProjects.length >= 3 &&
                selectedCategory === 'All';

              return (
                <article
                  key={project.id}
                  className={`group rounded-2xl bg-[#141419] border border-white/10 hover:border-[#D4AF37]/50 transition-colors overflow-hidden flex flex-col justify-between ${
                    isWide ? 'lg:col-span-2' : 'col-span-1'
                  }`}
                >
                  {/* Visual Media / Architectural Schematic Slot */}
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-[#0B0B0E] border-b border-white/10">
                    {project.imageUrl && !failedImages[project.id] ? (
                      <img
                        src={project.imageUrl}
                        alt={`${project.title} — ${project.category}`}
                        referrerPolicy="no-referrer"
                        onError={() => handleImageError(project.id)}
                        className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-200"
                      />
                    ) : project.schematicType === 'b2b-automation' ? (
                      /* Bespoke Architectural Schematic SVG for B2B Automation & Visual Suites */
                      <div className="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-[#1C1013] via-[#141419] to-[#0B0B0E]">
                        <div className="flex items-center justify-between text-xs font-mono-num text-[#D4AF37]">
                          <span>WORKFLOW PIPELINE ARCHITECTURE</span>
                          <span>+30% ENGAGEMENT LIFT</span>
                        </div>
                        <svg
                          viewBox="0 0 520 150"
                          className="w-full h-32"
                          aria-label="n8n, Claude, Base44, Salesforce, GoHighLevel, and Notion automation pipeline schematic"
                        >
                          <defs>
                            <linearGradient
                              id="goldLine"
                              x1="0%"
                              y1="0%"
                              x2="100%"
                              y2="0%"
                            >
                              <stop offset="0%" stopColor="#8B1E24" />
                              <stop offset="50%" stopColor="#D4AF37" />
                              <stop offset="100%" stopColor="#8B1E24" />
                            </linearGradient>
                          </defs>
                          {/* Connecting Lines */}
                          <line
                            x1="85"
                            y1="75"
                            x2="435"
                            y2="75"
                            stroke="url(#goldLine)"
                            strokeWidth="2"
                            strokeDasharray="5 4"
                          />
                          {/* Node 1: Lead Capture / Base44 */}
                          <rect
                            x="14"
                            y="40"
                            width="95"
                            height="70"
                            rx="10"
                            fill="#0B0B0E"
                            stroke="#D4AF37"
                            strokeWidth="1.5"
                          />
                          <text
                            x="61"
                            y="70"
                            textAnchor="middle"
                            fill="#F5F5F7"
                            fontSize="11"
                            fontWeight="600"
                          >
                            Base44 / Web
                          </text>
                          <text
                            x="61"
                            y="88"
                            textAnchor="middle"
                            fill="#D4AF37"
                            fontSize="9"
                          >
                            Inbound Triggers
                          </text>

                          {/* Node 2: n8n + Claude AI */}
                          <rect
                            x="145"
                            y="32"
                            width="110"
                            height="86"
                            rx="12"
                            fill="#8B1E24"
                            fillOpacity="0.35"
                            stroke="#D4AF37"
                            strokeWidth="1.5"
                          />
                          <text
                            x="200"
                            y="68"
                            textAnchor="middle"
                            fill="#F5F5F7"
                            fontSize="12"
                            fontWeight="700"
                          >
                            n8n + Claude
                          </text>
                          <text
                            x="200"
                            y="86"
                            textAnchor="middle"
                            fill="#D4AF37"
                            fontSize="9"
                          >
                            AI Lead Routing
                          </text>

                          {/* Node 3: Salesforce / GHL */}
                          <rect
                            x="290"
                            y="40"
                            width="100"
                            height="70"
                            rx="10"
                            fill="#0B0B0E"
                            stroke="#D4AF37"
                            strokeWidth="1.5"
                          />
                          <text
                            x="340"
                            y="70"
                            textAnchor="middle"
                            fill="#F5F5F7"
                            fontSize="11"
                            fontWeight="600"
                          >
                            Salesforce / GHL
                          </text>
                          <text
                            x="340"
                            y="88"
                            textAnchor="middle"
                            fill="#D4AF37"
                            fontSize="9"
                          >
                            CRM Sync
                          </text>

                          {/* Node 4: Notion + 50+ Decks */}
                          <rect
                            x="418"
                            y="40"
                            width="90"
                            height="70"
                            rx="10"
                            fill="#0B0B0E"
                            stroke="#D4AF37"
                            strokeWidth="1.5"
                          />
                          <text
                            x="463"
                            y="70"
                            textAnchor="middle"
                            fill="#F5F5F7"
                            fontSize="11"
                            fontWeight="600"
                          >
                            Notion + Decks
                          </text>
                          <text
                            x="463"
                            y="88"
                            textAnchor="middle"
                            fill="#D4AF37"
                            fontSize="9"
                          >
                            50+ Visual Suites
                          </text>
                        </svg>
                        <div className="text-xs text-[#F5F5F7]/70 flex items-center justify-between">
                          <span>n8n · Claude · Base44</span>
                          <span>Salesforce · GoHighLevel · Notion</span>
                        </div>
                      </div>
                    ) : (
                      /* Bespoke Architectural Schematic SVG for Atleta Fitness Center */
                      <div className="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-[#191316] via-[#141419] to-[#0B0B0E]">
                        <div className="flex items-center justify-between text-xs font-mono-num text-[#D4AF37]">
                          <span>ATLETA FITNESS CENTER</span>
                          <span>MEMBERSHIP PORTAL UI</span>
                        </div>
                        <svg
                          viewBox="0 0 360 130"
                          className="w-full h-28"
                          aria-label="Atleta Fitness Center membership tier showcase and inquiry schematic"
                        >
                          <rect
                            x="12"
                            y="18"
                            width="102"
                            height="94"
                            rx="8"
                            fill="#0B0B0E"
                            stroke="#FFFFFF"
                            strokeOpacity="0.18"
                          />
                          <text
                            x="63"
                            y="44"
                            textAnchor="middle"
                            fill="#F5F5F7"
                            fontSize="10"
                            fontWeight="600"
                          >
                            MONTHLY PASS
                          </text>
                          <text
                            x="63"
                            y="68"
                            textAnchor="middle"
                            fill="#D4AF37"
                            fontSize="13"
                            fontWeight="700"
                          >
                            Flex Access
                          </text>
                          <text
                            x="63"
                            y="90"
                            textAnchor="middle"
                            fill="#F5F5F7"
                            fillOpacity="0.6"
                            fontSize="9"
                          >
                            Full Gym Floor
                          </text>

                          <rect
                            x="128"
                            y="10"
                            width="104"
                            height="110"
                            rx="10"
                            fill="#8B1E24"
                            fillOpacity="0.35"
                            stroke="#D4AF37"
                            strokeWidth="1.5"
                          />
                          <text
                            x="180"
                            y="38"
                            textAnchor="middle"
                            fill="#D4AF37"
                            fontSize="10"
                            fontWeight="700"
                          >
                            ELITE ANNUAL
                          </text>
                          <text
                            x="180"
                            y="65"
                            textAnchor="middle"
                            fill="#F5F5F7"
                            fontSize="14"
                            fontWeight="700"
                          >
                            All-Inclusive
                          </text>
                          <text
                            x="180"
                            y="88"
                            textAnchor="middle"
                            fill="#D4AF37"
                            fontSize="9"
                          >
                            1-on-1 Coaching
                          </text>

                          <rect
                            x="246"
                            y="18"
                            width="102"
                            height="94"
                            rx="8"
                            fill="#0B0B0E"
                            stroke="#FFFFFF"
                            strokeOpacity="0.18"
                          />
                          <text
                            x="297"
                            y="44"
                            textAnchor="middle"
                            fill="#F5F5F7"
                            fontSize="10"
                            fontWeight="600"
                          >
                            INQUIRY PORTAL
                          </text>
                          <text
                            x="297"
                            y="68"
                            textAnchor="middle"
                            fill="#D4AF37"
                            fontSize="13"
                            fontWeight="700"
                          >
                            24/7 Intake
                          </text>
                          <text
                            x="297"
                            y="90"
                            textAnchor="middle"
                            fill="#F5F5F7"
                            fillOpacity="0.6"
                            fontSize="9"
                          >
                            Instant Trial Pass
                          </text>
                        </svg>
                        <div className="text-xs text-[#F5F5F7]/70 flex items-center justify-between">
                          <span>Membership Tiers · Coach Directory</span>
                          <span>Member Inquiry Portal</span>
                        </div>
                      </div>
                    )}

                    {/* Measured Gradient Overlay for Index & Category Kicker */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141419] via-[#141419]/65 to-transparent px-6 pt-10 pb-3">
                      <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
                        <span className="font-mono-num font-semibold">
                          {project.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Body: Unboxed Metadata & Description */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <h3 className="font-display text-xl font-bold text-[#F5F5F7] group-hover:text-[#D4AF37] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#F5F5F7]/80 leading-relaxed">
                        {project.shortSummary}
                      </p>
                      <p className="text-xs text-[#D4AF37]/90 pt-1">
                        Outcome: {project.outcomeMetric}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                      {/* Unboxed tech stack text with · separators */}
                      <p className="text-xs text-[#F5F5F7]/60 truncate">
                        {project.techStack.slice(0, 3).join(' · ')}
                      </p>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        aria-label={`Inspect case study for ${project.title}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] hover:text-[#F5F5F7] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

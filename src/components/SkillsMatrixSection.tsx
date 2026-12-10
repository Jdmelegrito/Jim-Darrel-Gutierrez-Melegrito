import React, { useState } from 'react';
import {
  RoleTrackId,
  SKILL_CATEGORIES,
} from '../data/portfolioData';
import { getOrderedSkillCategories } from '../utils/portfolioLogic';

interface SkillsMatrixSectionProps {
  activeTrackId: RoleTrackId;
}

export const SkillsMatrixSection: React.FC<SkillsMatrixSectionProps> = ({
  activeTrackId,
}) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');

  const orderedCategories = getOrderedSkillCategories(
    activeTrackId,
    false,
    SKILL_CATEGORIES
  );

  const visibleCategories =
    selectedCategoryId === 'all'
      ? orderedCategories
      : orderedCategories.filter((c) => c.id === selectedCategoryId);

  return (
    <section
      id="competencies"
      className="py-16 md:py-24 border-b border-[#D4AF37]/15"
    >
      <div className="max-w-7xl mx-auto px-6 space-y-10">
        {/* Header & Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
              <span>03. Skills & Competencies Matrix</span>
              <span aria-hidden="true">·</span>
              <span>5 Core Capability Domains</span>
            </div>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold text-[#F5F5F7]"
              style={{ textWrap: 'balance' }}
            >
              Technical Sales, Software & AI, Digital Operations, Plant Systems
              & Kennel Management
            </h2>
          </div>

          {/* Interactive Category Switcher Tabs */}
          <div
            role="tablist"
            aria-label="Filter competencies by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              role="tab"
              type="button"
              aria-selected={selectedCategoryId === 'all'}
              onClick={() => setSelectedCategoryId('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedCategoryId === 'all'
                  ? 'bg-[#8B1E24] text-[#F5F5F7] border-[#D4AF37]'
                  : 'bg-[#141419] text-[#F5F5F7]/70 border-white/10 hover:text-[#F5F5F7] hover:border-[#D4AF37]/40'
              }`}
            >
              All 5 Categories
            </button>
            {SKILL_CATEGORIES.map((category) => {
              const isSelected = selectedCategoryId === category.id;
              return (
                <button
                  key={category.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategoryId(category.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#8B1E24] text-[#F5F5F7] border-[#D4AF37]'
                      : 'bg-[#141419] text-[#F5F5F7]/70 border-white/10 hover:text-[#F5F5F7] hover:border-[#D4AF37]/40'
                  }`}
                >
                  {category.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Categorized Competency Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {visibleCategories.map((category, catIdx) => {
            const matchesActiveTrack =
              activeTrackId === 'all' ||
              category.tracks.includes(activeTrackId);

            return (
              <div
                key={category.id}
                className={`p-6 sm:p-8 rounded-2xl bg-[#141419] border transition-colors space-y-6 ${
                  matchesActiveTrack
                    ? 'border-[#D4AF37]/35'
                    : 'border-white/10 opacity-75'
                } ${
                  visibleCategories.length === 1 ||
                  (visibleCategories.length === 5 && catIdx === 0)
                    ? 'lg:col-span-2'
                    : ''
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-white/10">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
                      <span className="font-mono-num">
                        Domain 0{catIdx + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{category.skills.length} Core Competencies</span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#F5F5F7] mt-1">
                      {category.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F5F5F7]/70 mt-0.5">
                      {category.subtitle}
                    </p>
                  </div>

                  {activeTrackId !== 'all' && matchesActiveTrack && (
                    <span className="text-xs font-medium text-[#D4AF37] shrink-0">
                      Highlighted for Active Role Track
                    </span>
                  )}
                </div>

                {/* Unboxed Editorial Skill Matrix Items */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  {category.skills.map((skill, skillIdx) => {
                    const isSkillTrackMatch =
                      activeTrackId === 'all' ||
                      skill.tracks.includes(activeTrackId);

                    return (
                      <div
                        key={skill.name}
                        className={`pb-3 border-b border-white/10 flex flex-col justify-between ${
                          isSkillTrackMatch ? 'opacity-100' : 'opacity-55'
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-display text-sm sm:text-base font-semibold text-[#F5F5F7]">
                            {skill.name}
                          </span>
                          <span className="font-mono-num text-xs text-[#D4AF37]">
                            0{skillIdx + 1}
                          </span>
                        </div>
                        <p className="text-xs text-[#F5F5F7]/70 mt-1 leading-relaxed">
                          {skill.context}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { Award, Check, Copy, GraduationCap, Phone, UserCheck } from 'lucide-react';
import {
  CERTIFICATIONS,
  CHARACTER_REFERENCES,
  EXECUTIVE_PROFILE,
  RoleTrackId,
} from '../data/portfolioData';

interface CredentialsSectionProps {
  activeTrackId: RoleTrackId;
}

export const CredentialsSection: React.FC<CredentialsSectionProps> = ({
  activeTrackId,
}) => {
  const [copiedPhoneId, setCopiedPhoneId] = useState<string | null>(null);

  const handleCopyReferencePhone = async (id: string, phone: string) => {
    try {
      await navigator.clipboard.writeText(phone);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = phone;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedPhoneId(id);
    setTimeout(() => {
      setCopiedPhoneId((prev) => (prev === id ? null : prev));
    }, 2000);
  };

  return (
    <section
      id="credentials"
      className="py-16 md:py-24 border-b border-[#D4AF37]/15"
    >
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        {/* Section Heading */}
        <div className="pb-6 border-b border-white/10 space-y-2">
          <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
            <span>04. Education, Certifications & References</span>
            <span aria-hidden="true">·</span>
            <span>Academic & Industrial Credentials</span>
          </div>
          <h2
            className="font-display text-2xl sm:text-3xl font-bold text-[#F5F5F7]"
            style={{ textWrap: 'balance' }}
          >
            Academic Foundation, Technical Certifications & Executive Character
            References
          </h2>
        </div>

        {/* 2-Column Layout: Left = Education + Character References, Right = 6 Key Certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Academic Degree & Character References */}
          <div className="lg:col-span-5 space-y-7">
            {/* Education Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#141419] border border-[#D4AF37]/35 space-y-4">
              <div className="flex items-center justify-between text-xs text-[#D4AF37]">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <GraduationCap className="w-4 h-4" />
                  <span>Academic Degree</span>
                </span>
                <span className="font-mono-num">
                  {EXECUTIVE_PROFILE.education.period}
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display text-xl font-bold text-[#F5F5F7]">
                  {EXECUTIVE_PROFILE.education.degree}
                </h3>
                <p className="font-editorial italic text-lg text-[#D4AF37]">
                  {EXECUTIVE_PROFILE.education.institution}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-[#F5F5F7]/75 leading-relaxed pt-2 border-t border-white/10">
                Comprehensive foundation in digital systems architecture,
                microprocessors, industrial automation, electrical & motor
                control design, and software engineering.
              </p>
            </div>

            {/* Character References Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#141419] border border-white/10 space-y-5">
              <div className="flex items-center justify-between text-xs text-[#D4AF37] pb-3 border-b border-white/10">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <UserCheck className="w-4 h-4" />
                  <span>Character References</span>
                </span>
                <span>East Pacific Star Bottlers Phils., Inc.</span>
              </div>

              <div className="space-y-5">
                {CHARACTER_REFERENCES.map((ref) => (
                  <div
                    key={ref.id}
                    className="pb-4 last:pb-0 border-b last:border-b-0 border-white/10 space-y-2"
                  >
                    <div>
                      <h4 className="font-display text-base font-bold text-[#F5F5F7]">
                        {ref.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#D4AF37]">
                        {ref.title} — {ref.organization}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono-num text-[#F5F5F7]/85">
                        <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>{ref.phone}</span>
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          handleCopyReferencePhone(ref.id, ref.phone)
                        }
                        aria-label={`Copy phone number for ${ref.name}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded bg-white/5 hover:bg-white/10 text-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {copiedPhoneId === ref.id ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy Number</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: 6 Key Certifications */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#141419] border border-white/10 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
                <Award className="w-4 h-4" />
                <span className="font-semibold">
                  Key Technical & Digital Operations Certifications
                </span>
              </div>
              <span className="text-xs font-mono-num text-[#F5F5F7]/60">
                2020 – 2025
              </span>
            </div>

            <div className="divide-y divide-white/10">
              {CERTIFICATIONS.map((cert, idx) => {
                const isHighlighted =
                  activeTrackId === 'all' ||
                  cert.tracks.includes(activeTrackId);

                return (
                  <div
                    key={cert.id}
                    className={`py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 transition-opacity ${
                      isHighlighted ? 'opacity-100' : 'opacity-55'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
                        <span className="font-mono-num">0{idx + 1}.</span>
                        <span>{cert.issuerOrFocus}</span>
                      </div>
                      <h4 className="font-display text-base font-semibold text-[#F5F5F7]">
                        {cert.title}
                      </h4>
                    </div>

                    <span className="text-xs font-mono-num text-[#D4AF37] shrink-0">
                      {cert.date}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

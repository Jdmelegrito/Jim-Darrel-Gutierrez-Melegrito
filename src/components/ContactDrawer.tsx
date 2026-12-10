import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Mail,
  MapPin,
  Phone,
  Send,
  X,
} from 'lucide-react';
import {
  EXECUTIVE_PROFILE,
  ROLE_TRACKS,
  RoleTrackId,
} from '../data/portfolioData';
import {
  InquirySubmissionInput,
  SavedInquiry,
  getRoleTrackById,
  validateInquiryForm,
} from '../utils/portfolioLogic';

interface ContactDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  defaultRoleTrack: RoleTrackId;
  prefilledSubject?: string;
  onOpenResumeModal: () => void;
  savedInquiries: SavedInquiry[];
  onSaveInquiry: (inquiry: SavedInquiry) => void;
}

const ENGAGEMENT_TYPES = [
  'Technical Quotation / Industrial Supply Inquiry',
  'Full-Stack Web App / AI Workflow Build',
  'Full-Time or Contract Role Opportunity',
  'B2B Sales / Non-Voice VA Retainer',
  'Canine Breeding & Kennel Inquiry',
];

export const ContactDrawer: React.FC<ContactDrawerProps> = ({
  isOpen,
  onClose,
  defaultRoleTrack,
  prefilledSubject,
  onOpenResumeModal,
  savedInquiries,
  onSaveInquiry,
}) => {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [companyOrLocation, setCompanyOrLocation] = useState('');
  const [selectedRoleTrack, setSelectedRoleTrack] =
    useState<RoleTrackId>(defaultRoleTrack);
  const [engagementType, setEngagementType] = useState<string>(
    ENGAGEMENT_TYPES[0]
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<
    Partial<Record<keyof InquirySubmissionInput, string>>
  >({});
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    setSelectedRoleTrack(defaultRoleTrack);
  }, [defaultRoleTrack]);

  useEffect(() => {
    if (prefilledSubject) {
      setMessage(
        `Hello Jim, I would like to discuss a project similar to "${prefilledSubject}". `
      );
    }
  }, [prefilledSubject]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const input: InquirySubmissionInput = {
      senderName,
      senderEmail,
      companyOrLocation,
      selectedRoleTrack,
      engagementType,
      message,
    };

    const validation = validateInquiryForm(input);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmittedNotice(null);
      return;
    }

    setErrors({});
    const trackMeta = getRoleTrackById(selectedRoleTrack);
    const newInquiry: SavedInquiry = {
      ...input,
      id: `inq-${Date.now()}`,
      submittedAtIso: new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      roleTrackLabel: trackMeta.label,
    };

    onSaveInquiry(newInquiry);
    setSubmittedNotice(
      `Inquiry logged for ${trackMeta.shortLabel}. You can also dispatch immediately via email or WhatsApp/SMS below.`
    );
    setSenderName('');
    setSenderEmail('');
    setCompanyOrLocation('');
    setMessage('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm no-print"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl bg-[#141419] border-l border-[#D4AF37]/35 h-full overflow-y-auto p-6 sm:p-8 flex flex-col justify-between space-y-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-6">
          {/* Drawer Header */}
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
            <div>
              <p className="text-xs font-medium text-[#D4AF37]">
                Direct Executive Channel
              </p>
              <h2
                id="contact-drawer-title"
                className="font-display text-2xl font-bold text-[#F5F5F7] mt-0.5"
              >
                Direct Contact & Role Inquiry
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact drawer"
              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#F5F5F7]/80 hover:text-[#D4AF37] bg-white/5 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Direct Copy-to-Clipboard Cards */}
          <div className="p-4 rounded-xl bg-[#0B0B0E] border border-white/10 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#F5F5F7]">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="font-mono-num">{EXECUTIVE_PROFILE.email}</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopyText('drawer-email', EXECUTIVE_PROFILE.email)
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded bg-white/5 hover:bg-white/10 text-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedKey === 'drawer-email' ? (
                  <>
                    <Check className="w-3 h-3" />
                    <span>Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {EXECUTIVE_PROFILE.phones.map((phone, idx) => (
              <div
                key={phone}
                className="flex items-center justify-between gap-2 pt-2 border-t border-white/10"
              >
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#F5F5F7]">
                  <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span className="font-mono-num">{phone}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyText(`drawer-phone-${idx}`, phone)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded bg-white/5 hover:bg-white/10 text-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedKey === `drawer-phone-${idx}` ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy Phone</span>
                    </>
                  )}
                </button>
              </div>
            ))}

            <div className="flex items-center gap-2 pt-2 border-t border-white/10 text-xs text-[#F5F5F7]/70">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span>{EXECUTIVE_PROFILE.locationLine}</span>
            </div>
          </div>

          {/* Printable Resume Quick Switch */}
          <div className="p-4 rounded-xl bg-[#8B1E24]/20 border border-[#D4AF37]/30 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#D4AF37]">
                Executive Resume Dossier
              </p>
              <p className="text-xs text-[#F5F5F7]/80 mt-0.5">
                Open printable/downloadable resume summary view.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenResumeModal();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#F5F5F7] bg-[#8B1E24] hover:bg-[#B91C1C] border border-[#D4AF37]/40 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <FileText className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>View Printable Resume</span>
            </button>
          </div>

          {/* Working Contact & Role Inquiry Form */}
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
              Send a Direct Role or Service Inquiry
            </h3>

            {submittedNotice && (
              <div
                role="status"
                className="p-4 rounded-xl bg-[#0B0B0E] border border-[#D4AF37] text-xs sm:text-sm text-[#F5F5F7] flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{submittedNotice}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block text-xs font-medium text-[#F5F5F7]/85 mb-1.5"
                >
                  Your Name *
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Engr. / Recruiter / Client Name"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B0B0E] border border-white/15 text-[#F5F5F7] placeholder:text-[#F5F5F7]/35 focus:outline-none focus:border-[#D4AF37]"
                />
                {errors.senderName && (
                  <p className="text-xs text-[#F87171] mt-1">
                    {errors.senderName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="inquiry-email"
                  className="block text-xs font-medium text-[#F5F5F7]/85 mb-1.5"
                >
                  Your Email *
                </label>
                <input
                  id="inquiry-email"
                  type="email"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B0B0E] border border-white/15 text-[#F5F5F7] placeholder:text-[#F5F5F7]/35 focus:outline-none focus:border-[#D4AF37]"
                />
                {errors.senderEmail && (
                  <p className="text-xs text-[#F87171] mt-1">
                    {errors.senderEmail}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="inquiry-company"
                className="block text-xs font-medium text-[#F5F5F7]/85 mb-1.5"
              >
                Organization / Location (Optional)
              </label>
              <input
                id="inquiry-company"
                type="text"
                value={companyOrLocation}
                onChange={(e) => setCompanyOrLocation(e.target.value)}
                placeholder="Company Name or City"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B0B0E] border border-white/15 text-[#F5F5F7] placeholder:text-[#F5F5F7]/35 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label
                htmlFor="inquiry-role-track"
                className="block text-xs font-medium text-[#F5F5F7]/85 mb-1.5"
              >
                Target Role / Service Track
              </label>
              <select
                id="inquiry-role-track"
                value={selectedRoleTrack}
                onChange={(e) =>
                  setSelectedRoleTrack(e.target.value as RoleTrackId)
                }
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B0B0E] border border-white/15 text-[#F5F5F7] focus:outline-none focus:border-[#D4AF37]"
              >
                {ROLE_TRACKS.map((track) => (
                  <option key={track.id} value={track.id}>
                    {track.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="inquiry-engagement"
                className="block text-xs font-medium text-[#F5F5F7]/85 mb-1.5"
              >
                Engagement Nature
              </label>
              <select
                id="inquiry-engagement"
                value={engagementType}
                onChange={(e) => setEngagementType(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B0B0E] border border-white/15 text-[#F5F5F7] focus:outline-none focus:border-[#D4AF37]"
              >
                {ENGAGEMENT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="inquiry-message"
                className="block text-xs font-medium text-[#F5F5F7]/85 mb-1.5"
              >
                Project Scope, Technical Specifications, or Role Details *
              </label>
              <textarea
                id="inquiry-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your instrumentation requirements, web/AI automation scope, or role details..."
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#0B0B0E] border border-white/15 text-[#F5F5F7] placeholder:text-[#F5F5F7]/35 focus:outline-none focus:border-[#D4AF37]"
              />
              {errors.message && (
                <p className="text-xs text-[#F87171] mt-1">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#F5F5F7] bg-[#8B1E24] hover:bg-[#B91C1C] border border-[#D4AF37]/40 rounded-lg transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4 text-[#D4AF37]" />
              <span>Submit Inquiry</span>
            </button>
          </form>

          {/* Session Inquiry Log */}
          {savedInquiries.length > 0 && (
            <div className="pt-4 border-t border-white/10 space-y-3">
              <p className="text-xs font-semibold text-[#D4AF37]">
                Recent Inquiries Logged ({savedInquiries.length})
              </p>
              <div className="space-y-2.5">
                {savedInquiries.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-lg bg-[#0B0B0E] border border-white/10 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between text-[#D4AF37]">
                      <span className="font-semibold">{item.senderName}</span>
                      <span className="font-mono-num text-[#F5F5F7]/50">
                        {item.submittedAtIso}
                      </span>
                    </div>
                    <p className="text-[#F5F5F7]/75">
                      Track: {item.roleTrackLabel} · {item.engagementType}
                    </p>
                    <p className="text-[#F5F5F7]/90 pt-1">{item.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

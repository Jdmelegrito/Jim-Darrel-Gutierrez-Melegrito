import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Camera,
  Check,
  Copy,
  FileText,
  Filter,
  Mail,
  MapPin,
  Phone,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  EXECUTIVE_PROFILE,
  RoleTrack,
} from '../data/portfolioData';

const CUSTOM_PORTRAIT_STORAGE_KEY = 'jdm_custom_portrait_v1';

interface HeroSectionProps {
  activeTrack: RoleTrack;
  onExploreProjects: () => void;
  onScrollToRoleFilter: () => void;
  onOpenContactDrawer: () => void;
  onOpenResumeModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeTrack,
  onExploreProjects,
  onScrollToRoleFilter,
  onOpenContactDrawer,
  onOpenResumeModal,
}) => {
  const [imgSrc, setImgSrc] = useState<string>(
    EXECUTIVE_PROFILE.portraitPrimary
  );
  const [imgFailed, setImgFailed] = useState<boolean>(false);
  const [isDraggingOver, setIsDraggingOver] = useState<boolean>(false);
  const [uploadStatusMsg, setUploadStatusMsg] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(
    null
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      const savedPortrait = localStorage.getItem(CUSTOM_PORTRAIT_STORAGE_KEY);
      if (savedPortrait) {
        setImgSrc(savedPortrait);
        setImgFailed(false);
      }
    } catch {
      // ignore storage access issues
    }
  }, []);

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback copy if clipboard permission is restricted in iframe
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedField(field);
    setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 2200);
  };

  const handlePortraitError = () => {
    setImgFailed(true);
  };

  const processPortraitFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setUploadStatusMsg('Please select a valid image file (PNG, JPG, WEBP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!dataUrl) return;

      setImgSrc(dataUrl);
      setImgFailed(false);

      try {
        localStorage.setItem(CUSTOM_PORTRAIT_STORAGE_KEY, dataUrl);
      } catch {
        // If image exceeds localStorage quota, still persist via server endpoint
      }

      try {
        const res = await fetch('/api/upload-portrait', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dataUrl }),
        });
        if (res.ok) {
          setUploadStatusMsg('Your studio portrait has been saved to /portrait.png');
        } else {
          setUploadStatusMsg('Your studio portrait has been loaded in this browser.');
        }
      } catch {
        setUploadStatusMsg('Your studio portrait has been loaded in this browser.');
      }

      setTimeout(() => {
        setUploadStatusMsg(null);
      }, 4000);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processPortraitFile(file);
    }
    e.target.value = '';
  };

  const handleRemovePortrait = async () => {
    try {
      localStorage.removeItem(CUSTOM_PORTRAIT_STORAGE_KEY);
    } catch {
      // ignore
    }
    try {
      await fetch('/api/upload-portrait', { method: 'DELETE' });
    } catch {
      // ignore
    }
    setImgFailed(true);
    setUploadStatusMsg('Portrait removed. Upload your photo anytime.');
    setTimeout(() => {
      setUploadStatusMsg(null);
    }, 3000);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#D4AF37]/15 pt-10 pb-14 md:pt-16 md:pb-20"
    >
      {/* Subtle Crimson & Gold Radial Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-1/4 h-[460px] w-[460px] rounded-full bg-[#8B1E24]/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-32 h-[360px] w-[360px] rounded-full bg-[#D4AF37]/8 blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* 2-Column Editorial Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Executive Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-7">
            <div className="space-y-5">
              {/* Unboxed Editorial Metadata Kicker */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#D4AF37] tracking-wide">
                <span>{EXECUTIVE_PROFILE.degreeTag}</span>
                <span aria-hidden="true" className="text-[#F5F5F7]/35">
                  ·
                </span>
                <span className="text-[#F5F5F7]/75">
                  Active Lens: {activeTrack.label}
                </span>
              </div>

              {/* Primary Name & Executive Multi-Role Headline */}
              <div className="space-y-3">
                <h1
                  className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-[#F5F5F7] leading-[1.08]"
                  style={{ textWrap: 'balance' }}
                >
                  {EXECUTIVE_PROFILE.name}
                </h1>

                <div className="h-px w-24 bg-gradient-to-r from-[#D4AF37] via-[#8B1E24] to-transparent" />

                <p className="font-editorial italic text-xl sm:text-2xl text-[#D4AF37] leading-snug">
                  {EXECUTIVE_PROFILE.headline}
                </p>
              </div>

              {/* Subheadline */}
              <p className="text-base sm:text-[1.05rem] text-[#F5F5F7]/85 leading-relaxed max-w-2xl">
                {EXECUTIVE_PROFILE.subheadline}
              </p>

              {/* Dynamic Role Track Executive Brief */}
              <div className="p-5 rounded-xl bg-[#141419]/90 border border-[#D4AF37]/20 space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#D4AF37]">
                  <span className="font-semibold">
                    Executive Focus — {activeTrack.shortLabel}
                  </span>
                  <span className="text-[#F5F5F7]/50 font-mono-num">
                    2018 – Present
                  </span>
                </div>
                <p className="text-sm text-[#F5F5F7]/80 leading-relaxed">
                  {activeTrack.executivePitch}
                </p>
              </div>
            </div>

            {/* Locations, Direct Contact Copy Controls & Primary CTAs */}
            <div className="space-y-6 pt-2">
              {/* Unboxed Location & Contact Bar with Copy Buttons */}
              <div className="space-y-2.5 text-xs sm:text-sm text-[#F5F5F7]/80 border-t border-b border-white/10 py-4">
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{EXECUTIVE_PROFILE.locationLine}</span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <a
                      href={`mailto:${EXECUTIVE_PROFILE.email}`}
                      className="hover:text-[#D4AF37] transition-colors font-mono-num"
                    >
                      {EXECUTIVE_PROFILE.email}
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(EXECUTIVE_PROFILE.email, 'email')
                      }
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded bg-white/5 hover:bg-white/10 text-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>

                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                    <span className="font-mono-num">
                      {EXECUTIVE_PROFILE.phoneLine}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(EXECUTIVE_PROFILE.phoneLine, 'phone')
                      }
                      aria-label="Copy phone numbers"
                      className="inline-flex items-center gap-1 px-2 py-1 text-xs rounded bg-white/5 hover:bg-white/10 text-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* 3 Requested CTAs + Printable Resume trigger */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onExploreProjects}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#F5F5F7] bg-[#8B1E24] hover:bg-[#B91C1C] border border-[#D4AF37]/40 rounded-lg shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Explore Projects</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D4AF37]" />
                </button>

                <button
                  type="button"
                  onClick={onScrollToRoleFilter}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#F5F5F7] bg-[#141419] hover:bg-[#1E1E26] border border-[#D4AF37]/35 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Filter className="w-4 h-4 text-[#D4AF37]" />
                  <span>Filter by Role</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenContactDrawer}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#D4AF37] bg-[#141419]/80 hover:bg-[#8B1E24]/25 border border-[#D4AF37]/25 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" />
                  <span>Get in Touch</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenResumeModal}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#F5F5F7]/75 hover:text-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <FileText className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Printable Resume View</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Framed Editorial Studio Portrait Card with Direct Photo Upload */}
          <div className="lg:col-span-5 flex flex-col">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              aria-label="Upload your studio portrait photo"
              className="hidden"
            />

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingOver(true);
              }}
              onDragLeave={() => setIsDraggingOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDraggingOver(false);
                const droppedFile = e.dataTransfer.files?.[0];
                if (droppedFile) {
                  processPortraitFile(droppedFile);
                }
              }}
              className={`relative flex-1 rounded-2xl bg-[#141419] p-3 sm:p-4 border transition-colors shadow-[0_0_50px_-12px_rgba(139,30,36,0.65)] flex flex-col justify-between overflow-hidden ${
                isDraggingOver
                  ? 'border-[#D4AF37] bg-[#8B1E24]/20'
                  : 'border-[#D4AF37]/35'
              }`}
            >
              <div className="relative w-full h-full min-h-[420px] sm:min-h-[490px] rounded-xl overflow-hidden bg-gradient-to-b from-[#5A1115] via-[#2B090C] to-[#0B0B0E] flex flex-col justify-between">
                {!imgFailed ? (
                  <>
                    <img
                      src={imgSrc}
                      alt="Studio portrait of Jim Darrel G. Melegrito"
                      referrerPolicy="no-referrer"
                      onError={handlePortraitError}
                      className="w-full h-full object-cover object-top"
                    />

                    {/* Top-right Photo Controls when a photo is loaded */}
                    <div className="absolute top-3 right-3 z-10 flex items-center gap-2 no-print">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#F5F5F7] bg-[#0B0B0E]/85 hover:bg-[#8B1E24] border border-[#D4AF37]/40 rounded-lg backdrop-blur-md transition-colors cursor-pointer"
                      >
                        <Camera className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>Change Photo</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleRemovePortrait}
                        aria-label="Remove current portrait photo"
                        className="inline-flex items-center justify-center p-1.5 text-xs text-[#F5F5F7]/80 hover:text-[#F87171] bg-[#0B0B0E]/85 hover:bg-[#0B0B0E] border border-white/15 rounded-lg backdrop-blur-md transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </>
                ) : (
                  /* Editorial Crimson & Gold Studio Monogram + 1-Click Photo Uploader */
                  <div className="w-full h-full flex-1 flex flex-col items-center justify-center p-6 sm:p-8 text-center bg-gradient-to-br from-[#6E1419]/65 via-[#1C0B0E] to-[#0B0B0E]">
                    <div className="w-24 h-24 rounded-full border border-[#D4AF37]/50 bg-[#0B0B0E]/70 flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.2)] mb-5">
                      <span className="font-editorial italic text-4xl font-bold text-[#D4AF37]">
                        JDM
                      </span>
                    </div>

                    <p className="font-display text-lg font-bold text-[#F5F5F7]">
                      {EXECUTIVE_PROFILE.name}
                    </p>
                    <p className="text-xs text-[#D4AF37] mt-1">
                      Executive Studio Portrait Frame
                    </p>

                    <p className="text-xs text-[#F5F5F7]/75 max-w-xs mt-3 leading-relaxed">
                      Upload your studio portrait photo here (or drag & drop your
                      image file). It will automatically save to{' '}
                      <code className="font-mono-num text-[#D4AF37]">
                        /portrait.png
                      </code>{' '}
                      and display in this frame.
                    </p>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F5F5F7] bg-[#8B1E24] hover:bg-[#B91C1C] border border-[#D4AF37]/50 rounded-lg shadow-md transition-colors cursor-pointer whitespace-nowrap shrink-0 no-print"
                    >
                      <Upload className="w-4 h-4 text-[#D4AF37]" />
                      <span>Upload Your Studio Portrait</span>
                    </button>
                  </div>
                )}

                {uploadStatusMsg && (
                  <div
                    role="status"
                    className="absolute top-3 left-3 right-3 z-20 px-3.5 py-2 rounded-lg bg-[#0B0B0E]/95 border border-[#D4AF37] text-xs text-[#D4AF37] text-center shadow-lg"
                  >
                    {uploadStatusMsg}
                  </div>
                )}

                {/* Measured Gradient Scrim for Portrait Monograph Caption */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0B0E] via-[#0B0B0E]/80 to-transparent p-5 pt-14 pointer-events-none">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="font-display text-sm font-semibold text-[#F5F5F7]">
                        {EXECUTIVE_PROFILE.name}
                      </p>
                      <p className="text-xs text-[#D4AF37] mt-0.5">
                        Computer Engineer · Technical Sales & AI Systems Builder
                      </p>
                    </div>
                    <span className="text-xs font-mono-num text-[#F5F5F7]/65 shrink-0">
                      PH · MNL / ISA
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Executive Metrics Row Below Hero Split */}
        <div className="mt-10 pt-8 border-t border-[#D4AF37]/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activeTrack.primaryMetrics.map((metric, idx) => (
            <div
              key={metric.label}
              className="p-5 rounded-xl bg-[#141419] border border-white/10 flex flex-col justify-between"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display text-2xl sm:text-3xl font-bold text-[#D4AF37] font-mono-num">
                  {metric.value}
                </span>
                <span className="text-xs font-mono-num text-[#F5F5F7]/40">
                  0{idx + 1}
                </span>
              </div>
              <div className="mt-2">
                <p className="text-sm font-semibold text-[#F5F5F7]">
                  {metric.label}
                </p>
                <p className="text-xs text-[#F5F5F7]/65 mt-1 leading-relaxed">
                  {metric.context}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

import {
  CAREER_TIMELINE,
  CERTIFICATIONS,
  FEATURED_PROJECTS,
  ROLE_TRACKS,
  RoleTrack,
  RoleTrackId,
  SKILL_CATEGORIES,
  SkillCategory,
  TimelineEntry,
  ProjectCaseStudy,
  CertificationItem,
} from '../data/portfolioData';

export interface InquirySubmissionInput {
  senderName: string;
  senderEmail: string;
  companyOrLocation: string;
  selectedRoleTrack: RoleTrackId;
  engagementType: string;
  message: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquirySubmissionInput, string>>;
}

export interface SavedInquiry extends InquirySubmissionInput {
  id: string;
  submittedAtIso: string;
  roleTrackLabel: string;
}

/**
 * Returns the active RoleTrack metadata object for a given track ID.
 */
export function getRoleTrackById(trackId: RoleTrackId): RoleTrack {
  return (
    ROLE_TRACKS.find((track) => track.id === trackId) ?? ROLE_TRACKS[0]
  );
}

/**
 * Filters career timeline entries by role track.
 * For the Independent Multi-Role Specialist entry, also indicates which sub-tracks match.
 */
export function filterTimelineByTrack(
  trackId: RoleTrackId,
  entries: TimelineEntry[] = CAREER_TIMELINE
): TimelineEntry[] {
  if (trackId === 'all') {
    return entries;
  }
  return entries.filter((entry) => entry.tracks.includes(trackId));
}

/**
 * Filters featured projects by role track and optional search/category filter.
 */
export function filterProjects(
  trackId: RoleTrackId,
  categoryFilter: string = 'All',
  projects: ProjectCaseStudy[] = FEATURED_PROJECTS
): ProjectCaseStudy[] {
  return projects.filter((project) => {
    const matchesTrack =
      trackId === 'all' || project.tracks.includes(trackId);
    const matchesCategory =
      categoryFilter === 'All' || project.category === categoryFilter;
    return matchesTrack && matchesCategory;
  });
}

/**
 * Orders and filters skill categories so categories relevant to the selected role track appear first
 * or are filtered when requested.
 */
export function getOrderedSkillCategories(
  trackId: RoleTrackId,
  onlyMatchingTrack: boolean = false,
  categories: SkillCategory[] = SKILL_CATEGORIES
): SkillCategory[] {
  if (trackId === 'all') {
    return categories;
  }
  if (onlyMatchingTrack) {
    return categories.filter((cat) => cat.tracks.includes(trackId));
  }
  const matching = categories.filter((cat) => cat.tracks.includes(trackId));
  const remaining = categories.filter((cat) => !cat.tracks.includes(trackId));
  return [...matching, ...remaining];
}

/**
 * Filters certifications by role track.
 */
export function filterCertificationsByTrack(
  trackId: RoleTrackId,
  certifications: CertificationItem[] = CERTIFICATIONS
): CertificationItem[] {
  if (trackId === 'all') {
    return certifications;
  }
  return certifications.filter((cert) => cert.tracks.includes(trackId));
}

/**
 * Validates direct contact / inquiry drawer form inputs without silent fallbacks.
 */
export function validateInquiryForm(
  input: InquirySubmissionInput
): InquiryValidationResult {
  const errors: Partial<Record<keyof InquirySubmissionInput, string>> = {};

  const trimmedName = input.senderName.trim();
  if (!trimmedName) {
    errors.senderName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.senderName = 'Name must be at least 2 characters.';
  }

  const trimmedEmail = input.senderEmail.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail) {
    errors.senderEmail = 'Please enter your email address.';
  } else if (!emailPattern.test(trimmedEmail)) {
    errors.senderEmail = 'Please enter a valid email address.';
  }

  const trimmedMessage = input.message.trim();
  if (!trimmedMessage) {
    errors.message = 'Please include a brief project or role inquiry message.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Message must be at least 10 characters long.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export type SectionId =
  | 'home'
  | 'projects'
  | 'skills'
  | 'experience'
  | 'credentials'
  | 'studio';

export interface ProfileInfo {
  name: string;
  headline: string;
  tagline: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  photoUrl: string;
  resumeUrl: string;
  availability: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  period: string;
  role: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  category: 'AI & Full Stack' | 'Full Stack' | 'Backend' | 'Mobile & Edge' | string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  mode: string;
  association?: string;
  highlights: string[];
  certificateId?: string;
  issuedDate?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  score: string;
  location: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  credentialId: string;
  issuedDate: string;
  category: string;
  verifyUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  date: string;
  issuer: string;
  description: string;
  badge: string;
}

export interface PortfolioData {
  profile: ProfileInfo;
  skills: SkillGroup[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
}

export type ThemeId =
  | 'atelier-cream'
  | 'botanical-mint'
  | 'cerulean-sketch'
  | 'lavender-paper'
  | 'sunlit-apricot';

export interface ThemePalette {
  id: ThemeId;
  name: string;
  subtitle: string;
  swatches: [string, string, string];
  vars: {
    '--bg-canvas': string;
    '--bg-surface': string;
    '--bg-elevated': string;
    '--bg-tint': string;
    '--bg-wash-1': string;
    '--bg-wash-2': string;
    '--ink-primary': string;
    '--ink-secondary': string;
    '--ink-muted': string;
    '--border-subtle': string;
    '--border-strong': string;
    '--accent-primary': string;
    '--accent-secondary': string;
    '--accent-soft': string;
    '--accent-soft-2': string;
    '--art-stroke': string;
  };
}

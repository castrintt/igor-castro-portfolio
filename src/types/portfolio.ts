export type Locale = 'pt' | 'en';

export interface LocalizedText {
  pt: string;
  en: string;
}

export type ProjectDomain =
  | 'HealthTech'
  | 'FinTech'
  | 'AgTech'
  | 'Industry'
  | 'Enterprise'
  | 'Retail';

export type WeightCategory =
  | 'fullstack'
  | 'architecture-security'
  | 'mobile-agtech'
  | 'testing-qa';

export interface ProjectQuest {
  id: string;
  title: LocalizedText;
  company: string;
  period: LocalizedText;
  domain: ProjectDomain;
  summary: LocalizedText;
  impactMetric: LocalizedText | null;
  stack: string[];
  weightCategory: WeightCategory;
  featured: boolean;
  externalUrl?: string;
  previewImage?: string | LocalizedText;
  projectOverview: LocalizedText;
  igorRole: LocalizedText;
}

export type MiddleEarthRealmId =
  | 'gondor'
  | 'erebor'
  | 'rohan'
  | 'rivendell'
  | 'shire';

export interface MiddleEarthRealm {
  id: MiddleEarthRealmId;
  name: LocalizedText;
  epithet: LocalizedText;
  coordinates: string;
  mapPosition: {
    readonly xPercent: number;
    readonly yPercent: number;
  };
}

export interface JourneyMilestone {
  id: string;
  realm: MiddleEarthRealm;
  role: LocalizedText;
  company: string;
  location: LocalizedText;
  period: LocalizedText;
  highlights: {
    pt: string[];
    en: string[];
  };
  stack: string[];
  isCurrent: boolean;
}

export type TechnicalWeightGroupId =
  | 'languages-frontend'
  | 'backend-data'
  | 'security-compliance'
  | 'qa-ai-gates';

export interface TechnicalWeightItem {
  name: string;
  proof: LocalizedText;
  level: 'core' | 'specialized';
}

export interface TechnicalWeightGroup {
  id: TechnicalWeightGroupId;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: TechnicalWeightItem[];
}

export interface ProfileIdentity {
  name: string;
  role: LocalizedText;
  location: LocalizedText;
  education: LocalizedText;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  cvPaths: {
    pt: string;
    en: string;
  };
}

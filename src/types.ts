export type PageRoute =
  | 'home'
  | 'portfolio'
  | 'process'
  | 'services'
  | 'about'
  | 'contact';

export type ProjectCategory =
  | 'all'
  | 'fashion'
  | 'interactive'
  | 'saas'
  | 'spatial';

export type LegalModalType =
  | 'privacy'
  | 'terms'
  | 'security'
  | 'cookies'
  | null;

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  categories: Exclude<ProjectCategory, 'all'>[];
  quote: string;
  description: string;
  location: string;
  year: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  techStack: string[];
  serviceType: string;
  metrics: { label: string; value: string }[];
  challenge: string;
  outcome: string;
  liveUrl: string;
  featured?: boolean;
  colSpanClass: string;
}

export interface ServicePillar {
  id: string;
  number: string;
  title: string;
  description: string;
  startingPrice: string;
  typicalSprint: string;
  deliverables: string[];
  formValue: string;
}

export interface ProcessStage {
  number: string;
  badge: string;
  timeline: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  badge: string;
  bio: string;
  focus: string;
  hub: string;
  image: string;
  imageAlt: string;
}

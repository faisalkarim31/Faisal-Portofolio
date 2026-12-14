export type SkillCategory = 'All' | 'Languages' | 'Frameworks' | 'Tools' | 'AI Tools';

export interface SkillItem {
  id: string;
  name: string;
  category: 'Languages' | 'Frameworks' | 'Tools' | 'AI Tools';
  highlight: string;
}

export interface EngineeringChallenge {
  title: string;
  challenge: string;
  solution: string;
}

export interface PerformanceBenchmark {
  label: string;
  before: string;
  after: string;
  note: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline?: string;
  description: string;
  overviewLead?: string;
  fullOverview: string;
  image: string;
  category: string;
  techStack: string[];
  metrics: string;
  featured: boolean;
  liveUrl?: string;
  demoUrl?: string;
  demoDisabledReason?: string;
  githubUrl?: string;
  keyFeatures: string[];
  // Rich Case Study Details for Full Dedicated Page
  clientOrContext: string;
  timeline: string;
  roleInProject: string;
  problemStatement: string;
  solutionOverview: string;
  architectureHighlights: string[];
  engineeringChallenges: EngineeringChallenge[];
  performanceBenchmarks: PerformanceBenchmark[];
  codeSnippet?: {
    title: string;
    language: string;
    code: string;
  };
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  companyLocation: string;
  workMode: 'Remote' | 'Hybrid' | 'Onsite' | 'Hybrid / Remote';
  summary: string;
  achievements: string[];
  technologies: string[];
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  username: string;
  icon: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'SaaS & B2B' | 'Fintech' | 'AI SaaS' | 'CMS & Maintenance';
  displayCategory: string;
  description: string;
  role: string;
  features: string[];
  techStack: string[];
  image: string;
  link?: string;
  metrics?: string;
  isFeatured?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  points?: string[];
}

export interface SkillGauge {
  name: string;
  percentage: number;
  label: string;
  icon?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  type: string;
  responsibilities: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  timeline: string;
  details: string;
}

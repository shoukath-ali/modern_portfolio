/**
 * Portfolio Data Types
 * Centralized type definitions for the entire application
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: 'data_science' | 'data_eng' | 'genai' | 'web';
  github?: string;
  image?: string;
}

export interface SkillCategory {
  icon: string;
  items: string[];
}

export interface Skills {
  [category: string]: SkillCategory;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  credlyId?: string;
  link?: string;
  badge?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  achievements?: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  link: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  availability: string;
  experience: string;
}

export interface SocialLink {
  name: 'GitHub' | 'LinkedIn' | 'Medium' | 'Email';
  url: string;
  icon: 'github' | 'linkedin' | 'medium' | 'email';
}

export interface NavLink {
  label: string;
  href: string;
  ariaLabel?: string;
}

export interface PersonalInfo {
  firstName: string;
  lastName: string;
  title: string;
  subtitle: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  socials: SocialLink[];
}

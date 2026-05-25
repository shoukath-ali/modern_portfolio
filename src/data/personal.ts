/**
 * Personal Information
 * Core personal and professional data
 */

import type { PersonalInfo, SocialLink, NavLink } from '@/types';

export const personalInfo: PersonalInfo = {
  firstName: 'Ali',
  lastName: '',
  title: 'AI/Data/Software — building reliable Data, BI, AI and scalable systems',
  subtitle: 'Building scalable data systems, GenAI solutions, and intelligent architectures',
  bio: 'Experienced data engineer and AI architect with proven expertise in designing and implementing scalable data systems, GenAI solutions, and intelligent architectures. Passionate about leveraging data and AI to solve complex business problems.',
  email: 'shoukath.job@gmail.com',
  phone: '+1 (415) 610-8027',
  location: 'United States',
  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/shoukath-ali',
      icon: 'github',
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/shoukath777',
      icon: 'linkedin',
    },
    {
      name: 'Medium',
      url: 'https://medium.com/@heyshoukath',
      icon: 'medium',
    },
    {
      name: 'Email',
      url: 'mailto:shoukath.job@gmail.com',
      icon: 'email',
    },
  ],
};

export const navigationLinks: NavLink[] = [
  { label: 'About', href: '#about', ariaLabel: 'Go to about section' },
  { label: 'Portfolio', href: '#portfolio', ariaLabel: 'Go to portfolio section' },
  { label: 'Contact', href: '#contact', ariaLabel: 'Go to contact section' },
];

export const socialLinks = personalInfo.socials;

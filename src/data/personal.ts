/**
 * Personal Information
 * Core personal and professional data
 */

import type { PersonalInfo, SocialLink, NavLink } from '@/types';

export const personalInfo: PersonalInfo = {
  firstName: 'Shoukath',
  lastName: 'Ali',
  title: 'DATA ENGINEER & AI ARCHITECT',
  subtitle: 'Building scalable data systems, GenAI solutions, and intelligent architectures',
  bio: 'Experienced data engineer and AI architect with proven expertise in designing and implementing scalable data systems, GenAI solutions, and intelligent architectures. Passionate about leveraging data and AI to solve complex business problems.',
  email: 'heyshoukath@gmail.com',
  phone: '+1 (930) 444-0530',
  location: 'United States',
  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/shoukath-ali',
      icon: 'github',
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/shoukath-ali-b6650576',
      icon: 'linkedin',
    },
    {
      name: 'Medium',
      url: 'https://medium.com/@heyshoukath',
      icon: 'medium',
    },
    {
      name: 'Email',
      url: 'mailto:heyshoukath@gmail.com',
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

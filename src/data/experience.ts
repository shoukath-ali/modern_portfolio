/**
 * Experience Data
 * Professional work experience and background
 */

import type { Experience } from '@/types';

export const experiences: Experience[] = [
  {
    id: '1',
    role: 'Senior Data Engineer',
    company: 'Tech Company XYZ',
    period: '2022 - Present',
    description: 'Leading data engineering initiatives and mentoring junior team members',
    achievements: [
      'Designed and implemented scalable data pipelines',
      'Reduced data processing time by 40%',
      'Mentored 5+ junior engineers',
    ],
  },
  {
    id: '2',
    role: 'Data Engineer',
    company: 'Previous Company',
    period: '2020 - 2022',
    description: 'Developed and maintained data infrastructure',
    achievements: [
      'Built ETL pipelines processing 1TB+ daily',
      'Implemented cost optimization reducing spend by 30%',
      'Improved data quality metrics to 99.9%',
    ],
  },
  {
    id: '3',
    role: 'Junior Data Analyst',
    company: 'First Company',
    period: '2019 - 2020',
    description: 'Analyzed business data and created insights',
    achievements: [
      'Delivered 50+ analytical reports',
      'Developed automated dashboards',
      'Trained team on analytics best practices',
    ],
  },
];

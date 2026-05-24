'use client';

import React from 'react';
import styles from './ExperienceSection.module.css';

interface Experience {
  id: number;
  date: string;
  title: string;
  company: string;
  description: string;
  highlights: string[];
}

const experiences: Experience[] = [
  {
    id: 1,
    date: 'Aug 2023 - Present',
    title: 'Master of Science in Data Science',
    company: 'Indiana University Bloomington',
    description:
      'Advanced studies in Data Science with focus on Big Data, ML, and GenAI applications.',
    highlights: [
      'Specialized in Databricks, PySpark, and Cloud Data Engineering',
      'Led multiple data science projects with real-world impact',
      'Building expertise in Big Data Pipeline Development and Data Modeling',
    ],
  },
  {
    id: 2,
    date: '2020 - 2023',
    title: 'Data Engineer & AI Engineer',
    company: 'Multiple Organizations',
    description:
      'Developed end-to-end data solutions and AI/ML systems in production environments.',
    highlights: [
      'Built scalable data pipelines reducing analysis time by 40%',
      'Implemented ML models and GenAI solutions',
      'Optimized cloud infrastructure across AWS, Azure, and GCP',
    ],
  },
  {
    id: 3,
    date: 'Jun 2017 - May 2021',
    title: 'Bachelors in Computer Science & Engineering',
    company: 'National Institute of Technology, Patna',
    description:
      'Comprehensive computer science education with focus on data structures and algorithms.',
    highlights: [
      '30+ projects completed across various domains',
      '20+ accomplishments in academic and technical competitions',
      'Active in Data Science Club, ACM-SCIMOD, and GCP Developer Community',
    ],
  },
  {
    id: 4,
    date: 'Present',
    title: 'Technical Leadership & Community',
    company: 'Open Source & Industry',
    description:
      'Contributing to open-source projects, mentoring aspiring engineers, and publishing technical content.',
    highlights: [
      'Published articles on Medium about Data Engineering and AI topics',
      '4k+ professional network in tech industry',
      'Multiple cloud certifications: Microsoft, Oracle, and Databricks platforms',
    ],
  },
];

export const ExperienceSection: React.FC = () => {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Professional Experience</h2>
          <p className={styles.subtitle}>My career journey and key achievements</p>
        </div>

        <div className={styles.timeline}>
          {experiences.map((exp) => (
            <div key={exp.id} className={styles.timelineItem}>
              <div className={styles.timelineMarker}></div>
              <div className={styles.timelineContent}>
                <div className={styles.date}>{exp.date}</div>
                <h3 className={styles.experienceTitle}>{exp.title}</h3>
                <p className={styles.company}>{exp.company}</p>
                <p className={styles.description}>{exp.description}</p>
                <ul className={styles.highlights}>
                  {exp.highlights.map((highlight, idx) => (
                    <li key={idx}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;

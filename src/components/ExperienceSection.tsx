'use client';

import React from 'react';
import styles from './ExperienceSection.module.css';

const education = [
  {
    id: 1,
    date: 'Aug 2023 – May 2025',
    degree: 'M.S. in Data Science',
    focus: 'Big Data & AI',
    school: 'Indiana University Bloomington',
    highlights: [
      'Specialized in Databricks, PySpark, and Cloud Data Engineering',
      'Big Data pipeline development, ML, and GenAI applications',
      'Active in research projects with real-world industry impact',
    ],
  },
  {
    id: 2,
    date: 'Jun 2017 – May 2021',
    degree: 'B.Tech, Computer Science & Engineering',
    focus: '',
    school: 'National Institute of Technology (NIT), Patna',
    highlights: [
      '30+ projects across data structures, algorithms, and systems',
      'Active in Data Science Club, ACM-SCIMOD, GCP Developer Community',
      '20+ accomplishments in academic and technical competitions',
    ],
  },
];

const experience = [
  {
    id: 1,
    date: 'Dec 2025 – Present',
    role: 'AI / Backend Engineer',
    company: 'Crowd Doing',
    location: 'Remote, CA',
    highlights: [
      'Architected full-stack GenAI apps on AWS (Bedrock + Lambda + ECS Fargate) with OpenWebUI for real-time LLM inference; owned end-to-end deployment behind API Gateway.',
      'Built LLMOps evaluation framework (Arize Phoenix, LLM-as-Judge) monitoring output quality and hallucination risk; prompt versioning + token optimization cut inference cost ~20%.',
      'Integrated MCP servers as callable tools in agentic workflows; reusable automation pipelines standardized deliverables across 3 internal teams.',
    ],
  },
  {
    id: 2,
    date: 'Jun – Aug 2025',
    role: 'Fleet Analytics & AI Optimization Intern',
    company: 'Blackwood Solutions',
    location: 'Bloomington, IN',
    highlights: [
      'Built Python backend on GCP (Cloud Run + Pub/Sub) for real-time fleet routing platform processing thousands of decisions/day; async architecture reduced peak P95 latency.',
      'Integrated Vertex AI (Gemini) + ML inference into REST APIs; fleet efficiency up 60% and estimated fuel costs down ~15% on validation set.',
      'Developed real-time analytics dashboards cutting reporting latency 35%; translated data outputs into actionable routing decisions with operations stakeholders.',
    ],
  },
  {
    id: 3,
    date: 'Nov 2022 – Jun 2023',
    role: 'Trainee Engineer – I',
    company: 'Bharat Electronics Limited (BEL)',
    location: 'Vizag, India',
    highlights: [
      'Engineered multiclass anomaly detection models via Flask REST APIs on air-gapped infrastructure; ~1M events/day with 20% accuracy gain and 30% lower maintenance costs.',
      'Built time series forecasting service (ARIMA/SARIMA/SARIMAX) for 5-minute operational data; improved decision accuracy 15% and enabled real-time reporting dashboards.',
      'Produced statistical analysis and A/B testing reports reducing error rates 25% via stratified sampling; findings directly shaped product and process decisions.',
    ],
  },
  {
    id: 4,
    date: 'Jun 2021 – Jul 2022',
    role: 'Associate Software Developer',
    company: 'Double Edge Consulting (BCS Technology)',
    location: 'Haryana, India',
    highlights: [
      'Built ZeroShotBot, an NLP-powered AI chatbot using word embeddings, clustering, and LSTM; improved response accuracy 20% over baseline rule-based systems.',
      'Deployed real-time OLAP analytics dashboard integrating live data feeds and interactive visualizations; improved data accessibility and decision speed 25%.',
      'Automated data workflows and reporting pipelines in Python + SQL on Databricks; boosted ETL processing efficiency 30% and eliminated manual reporting bottlenecks.',
    ],
  },
];

export const ExperienceSection: React.FC = () => {
  return (
    <div className={`${styles.section} w-full`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Experience & Education</h2>
          <p className={styles.subtitle}>Career journey and academic background</p>
        </div>

        <div className={styles.columns}>
          {/* Left: Education */}
          <div className={styles.column}>
            <div className={styles.columnHeader}>
              <span className={styles.columnIcon}>🎓</span>
              <h3 className={styles.columnTitle}>Education</h3>
            </div>
            <div className={styles.timeline}>
              {education.map((edu) => (
                <div key={edu.id} className={styles.timelineItem}>
                  <div className={styles.timelineDot} />
                  <div className={styles.card}>
                    <span className={styles.date}>{edu.date}</span>
                    <h4 className={styles.role}>{edu.degree}</h4>
                    {edu.focus && <span className={styles.focus}>{edu.focus}</span>}
                    <p className={styles.company}>{edu.school}</p>
                    <ul className={styles.highlights}>
                      {edu.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.divider} />

          {/* Right: Experience */}
          <div className={styles.column}>
            <div className={styles.columnHeader}>
              <span className={styles.columnIcon}>💼</span>
              <h3 className={styles.columnTitle}>Professional Experience</h3>
            </div>
            <div className={styles.timeline}>
              {experience.map((exp) => (
                <div key={exp.id} className={styles.timelineItem}>
                  <div className={styles.timelineDot} />
                  <div className={styles.card}>
                    <span className={styles.date}>{exp.date}</span>
                    <h4 className={styles.role}>{exp.role}</h4>
                    <p className={styles.company}>
                      {exp.company}
                      <span className={styles.location}> · {exp.location}</span>
                    </p>
                    <ul className={styles.highlights}>
                      {exp.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperienceSection;

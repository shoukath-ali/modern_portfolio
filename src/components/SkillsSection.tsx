'use client';

import React from 'react';
import styles from './SkillsSection.module.css';

const skills = {
  'Languages & Frameworks': {
    icon: '💻',
    items: ['Python', 'PySpark', 'SQL', 'C++', 'R', 'FastAPI', 'Flask', 'Scala'],
  },
  'Data & Databases': {
    icon: '🗄️',
    items: ['PostgreSQL', 'MySQL', 'Snowflake', 'MongoDB', 'Neo4j', 'Databricks', 'Apache Spark', 'Delta Lake'],
  },
  'Cloud & Data Engineering': {
    icon: '☁️',
    items: ['AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Apache Airflow', 'Kafka', 'HDFS'],
  },
  'AI/ML & GenAI': {
    icon: '🤖',
    items: ['Machine Learning', 'GenAI', 'LLM', 'LangChain', 'OpenAI', 'RAG', 'Prompt Engineering', 'PyTorch'],
  },
};

export const SkillsSection: React.FC = () => {
  return (
    <div className={`${styles.section} w-full`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            <span className={styles.icon}>🛠️</span> Skills & Expertise
          </h2>
          <p className={styles.subtitle}>
            Technical capabilities and tools mastery
          </p>
        </div>

        <div className={styles.grid}>
          {Object.entries(skills).map(([category, { icon, items }]) => (
            <div key={category} className={styles.skillCard}>
              <div className={styles.cardHeader}>
                <span className={styles.categoryIcon}>{icon}</span>
                <h3 className={styles.categoryTitle}>{category}</h3>
              </div>
              <div className={styles.skillsList}>
                {items.map((skill) => (
                  <div key={skill} className={styles.skillItem}>
                    <span className={styles.skillBadge}>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillsSection;

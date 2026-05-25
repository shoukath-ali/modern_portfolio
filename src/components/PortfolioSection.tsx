'use client';

import React, { useState, useMemo } from 'react';
import styles from './PortfolioSection.module.css';

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: 'data_science' | 'data_eng' | 'genai' | 'web';
  github?: string;
  image?: string;
}

interface PortfolioSectionProps {
  projects?: Project[];
}

const defaultProjects: Project[] = [
  {
    id: '1',
    title: 'Seed Classification using SparkML',
    description:
      'Developed a robust data pipeline using PySpark and Pandas to process and analyze 2,500 sunflower seed dataset with advanced feature engineering.',
    tags: ['PySpark', 'Python', 'ML Classification'],
    category: 'data_science',
    github: 'https://github.com/shoukath-ali/Seed_SparkMLClassification_Analysis',
  },
  {
    id: '2',
    title: 'End-to-End Retail Analytics',
    description:
      'Scalable analytics solution using Datalakes, PySpark, Spark SQL, and PowerBI that boosted analytics workflow by 30%.',
    tags: ['Databricks', 'PySpark', 'PowerBI', 'SQL'],
    category: 'data_eng',
    github: 'https://github.com/shoukath-ali/retail-data-eng',
  },
  {
    id: '3',
    title: 'Boston Housing Analytics',
    description:
      'Performed regression analysis to evaluate employment center proximity impact on housing values with statistical significance.',
    tags: ['Python', 'Statistical Analysis', 'ML'],
    category: 'data_science',
    github: 'https://github.com/shoukath-ali/Boston-Housing-Analysis',
  },
  {
    id: '4',
    title: 'Lending Club Analytics',
    description:
      'Scalable data solution using HDFS, PySpark reducing risk analysis time by 40% and operational costs by 30%.',
    tags: ['Hadoop', 'PySpark', 'Big Data', 'Analytics'],
    category: 'data_eng',
    github: 'https://github.com/shoukath-ali/Lending-Club-Analytics',
  },
  {
    id: '5',
    title: 'Vehicle Data Architecture',
    description:
      'Led end-to-end development of a data-driven platform using SQL and ER diagrams achieving 100% deployment success.',
    tags: ['SQL', 'Data Engineering', 'Architecture'],
    category: 'data_eng',
    github: 'https://github.com/shoukath-ali/usedcars',
  },
  {
    id: '6',
    title: 'Reddit Data Analytics',
    description:
      'Analyzed Reddit posts and comments using hybrid model combining topic modeling (LDA) with LLMs (BERT, GPT) improving contextual analysis by 30%.',
    tags: ['GenAI', 'LLM', 'NLP', 'Data Analytics'],
    category: 'genai',
    github: 'https://github.com/shoukath-ali/Data-mining_reddit_final_project',
  },
  {
    id: '7',
    title: 'Home Credit Default Risk',
    description:
      'Comprehensive data analysis and predictive modeling including feature engineering and ML models (XGBoost, SVM) for credit risk assessment.',
    tags: ['Python', 'XGBoost', 'ML', 'Finance'],
    category: 'data_science',
    github: 'https://github.com/shoukath-ali/Home-Credit-Analysis',
  },
  {
    id: '8',
    title: 'SpaceX Failure Analysis',
    description:
      'End-to-end data analysis and predictive modeling achieving 87% accuracy using Decision Tree model with feature engineering and interactive visualizations.',
    tags: ['Python', 'Decision Trees', 'Data Visualization'],
    category: 'data_science',
    github: 'https://github.com/shoukath-ali/Spacex_IBM_DS_Capstone',
  },
  {
    id: '9',
    title: 'MNIST Handwritten Digit Recognition',
    description:
      'Developed a neural network model for handwritten digit recognition using MNIST dataset focusing on understanding neural networks and tensors.',
    tags: ['Deep Learning', 'Neural Networks', 'Python'],
    category: 'genai',
    github: 'https://github.com/shoukath-ali/MNIST-Hand-written-digit-recognition',
  },
  {
    id: '10',
    title: 'Customer Churn Data Visualization',
    description:
      'Created enterprise-wide data visualization report using PowerBI applying advanced data modeling techniques for actionable insights.',
    tags: ['PowerBI', 'BI', 'Data Visualization'],
    category: 'data_science',
    github: 'https://github.com/shoukath-ali/customer_churn_powerBI',
  },
  {
    id: '11',
    title: 'Covid Visualization Live Dashboard',
    description:
      'Created interactive geospatial visualization dashboard for COVID-19 data including live web scraping and statistical measures.',
    tags: ['Python', 'Dashboard', 'Data Visualization'],
    category: 'web',
    github: 'https://github.com/shoukath-ali/Covid-Dashboard-India',
  },
  {
    id: '12',
    title: 'Health Care Blockchain System',
    description:
      'Designed a blockchain-based EHR system for secure patient data access and prescription management with smart contracts and IoT integrations.',
    tags: ['Blockchain', 'Smart Contracts', 'Healthcare'],
    category: 'web',
    github: '#',
  },
];

type CategoryType = 'all' | 'data_science' | 'data_eng' | 'genai' | 'web';
type ProjectCategory = 'data_science' | 'data_eng' | 'genai' | 'web';

const categoryLabels: Record<ProjectCategory, string> = {
  data_science: 'Data Science',
  data_eng: 'Data Engineering',
  genai: 'GenAI & ML',
  web: 'Web & Other',
};

const categoryIcons: Record<ProjectCategory, string> = {
  data_science: '📊',
  data_eng: '⚙️',
  genai: '🤖',
  web: '🌐',
};

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ 
  projects = defaultProjects 
}) => {
  const [activeFilter, setActiveFilter] = useState<CategoryType>('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    return projects.filter(p => p.category === activeFilter);
  }, [activeFilter, projects]);

  const projectsByCategory = useMemo(() => {
    const grouped: Record<string, Project[]> = {};
    const categories: CategoryType[] = ['data_science', 'data_eng', 'genai', 'web'];
    
    categories.forEach(cat => {
      grouped[cat] = projects.filter(p => p.category === cat);
    });
    
    return grouped;
  }, [projects]);

  return (
    <div className={`${styles.section} w-full`} id="portfolio">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            <span className={styles.iconBig}>🎯</span> Portfolio
          </h2>
          <p className={styles.subtitle}>
            Explore a selection of projects crafted with precision
          </p>
        </div>

        {/* Filter Buttons */}
        <div className={styles.filterButtons}>
          <button
            className={`${styles.filterBtn} ${activeFilter === 'all' ? styles.active : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            All Projects
          </button>
          <button
            className={`${styles.filterBtn} ${activeFilter === 'data_science' ? styles.active : ''}`}
            onClick={() => setActiveFilter('data_science')}
          >
            📊 Data Science
          </button>
          <button
            className={`${styles.filterBtn} ${activeFilter === 'data_eng' ? styles.active : ''}`}
            onClick={() => setActiveFilter('data_eng')}
          >
            ⚙️ Data Engineering
          </button>
          <button
            className={`${styles.filterBtn} ${activeFilter === 'genai' ? styles.active : ''}`}
            onClick={() => setActiveFilter('genai')}
          >
            🤖 GenAI & ML
          </button>
          <button
            className={`${styles.filterBtn} ${activeFilter === 'web' ? styles.active : ''}`}
            onClick={() => setActiveFilter('web')}
          >
            🌐 Web & Other
          </button>
        </div>

        {/* Grouped Projects Display */}
        {activeFilter === 'all' ? (
          // Show all projects grouped by category
          Object.entries(projectsByCategory).map(([category, categoryProjects]) => 
            categoryProjects.length > 0 && (
              <div key={category} className={styles.categoryGroup}>
                <div className={styles.categoryHeader}>
                  <h3 className={styles.categoryTitle}>
                    {categoryIcons[category as ProjectCategory]} {categoryLabels[category as ProjectCategory]}
                  </h3>
                </div>
                <div className={styles.grid}>
                  {categoryProjects.map((project) => (
                    <a
                      key={project.id}
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.card}
                    >
                      <div className={styles.cardContent}>
                        <h4 className={styles.cardTitle}>{project.title}</h4>
                        <p className={styles.cardDescription}>{project.description}</p>
                        <div className={styles.tags}>
                          {project.tags.map((tag) => (
                            <span key={tag} className={styles.tag}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className={styles.cardFooter}>
                        <span className={styles.linkText}>View on GitHub →</span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )
          )
        ) : (
          // Show filtered projects
          <div className={styles.grid}>
            {filteredProjects.map((project) => (
              <a
                key={project.id}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.card}
              >
                <div className={styles.cardContent}>
                  <h4 className={styles.cardTitle}>{project.title}</h4>
                  <p className={styles.cardDescription}>{project.description}</p>
                  <div className={styles.tags}>
                    {project.tags.map((tag) => (
                      <span key={tag} className={styles.tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className={styles.cardFooter}>
                  <span className={styles.linkText}>View on GitHub →</span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PortfolioSection;

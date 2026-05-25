'use client';

import React, { useEffect } from 'react';
import styles from './CertificationsSection.module.css';

interface Certification {
  id: string;
  title: string;
  issuer: string;
  credlyId?: string;
  link?: string;
  badge?: string;
}

const certifications: Certification[] = [
  {
    id: '1',
    title: 'Microsoft Cloud Fundamentals',
    issuer: 'Microsoft',
    credlyId: 'a667e35c-4f28-4a89-8392-e4494302b3c0',
    badge: 'microsoft'
  },
  {
    id: '2',
    title: 'Microsoft Cloud Data Fundamentals',
    issuer: 'Microsoft',
    credlyId: 'a77ba7f8-acdc-4245-9086-fa410025beb8',
    badge: 'microsoft'
  },
  {
    id: '3',
    title: 'IBM Data Science',
    issuer: 'IBM',
    credlyId: '8d3a9e06-18ee-4351-898a-252ec4cc8ee7',
    badge: 'ibm'
  },
  {
    id: '4',
    title: 'Machine Learning Professional',
    issuer: 'Coursera',
    link: 'https://coursera.org/share/234adf0a2d69c81d39b8bad8adca1dbb',
    badge: 'coursera'
  },
  {
    id: '5',
    title: 'Oracle GenAI Professional',
    issuer: 'Oracle',
    link: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=E25679E90B2514594528C9A4A887AC16F34C9501E0C85A9F416AB1AAF809EFBF',
    badge: 'oracle'
  },
  {
    id: '6',
    title: 'SAS BI',
    issuer: 'SAS',
    credlyId: '789b968f-a12f-4cb1-aed1-fed37ed98c71',
    badge: 'sas'
  },
  {
    id: '7',
    title: 'GCP Databricks Platform Architect',
    issuer: 'Databricks',
    link: 'https://credentials.databricks.com/9d852b28-18c4-42ef-b73a-64c753f20eea#acc.EkbMgDHG',
    badge: 'databricks'
  },
  {
    id: '8',
    title: 'Azure Databricks Platform Architect',
    issuer: 'Databricks',
    link: 'https://credentials.databricks.com/7154dcdf-9070-4a95-9589-f0bc42a763f3#acc.DI9qMcTd',
    badge: 'databricks'
  },
  {
    id: '9',
    title: 'AWS Databricks Platform Architect',
    issuer: 'Databricks',
    link: 'https://credentials.databricks.com/d66f6b0a-abe4-4631-9329-4637656164aa#acc.7xLMfelK',
    badge: 'databricks'
  },
  {
    id: '10',
    title: 'Databricks Generative AI Fundamentals',
    issuer: 'Databricks',
    link: 'https://credentials.databricks.com/ec815eb3-b9ae-489f-8c53-b9f2637e3f72#acc.rTHjExbP',
    badge: 'databricks'
  }
];

export const CertificationsSection: React.FC = () => {
  useEffect(() => {
    // Load Credly embed script for badges
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.async = true;
    script.src = 'https://cdn.credly.com/assets/utilities/embed.js';
    document.body.appendChild(script);
    
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className={`${styles.section} w-full`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>🏆 My Badges</h2>
          <p className={styles.subtitle}>
            Professional certifications and achievements
          </p>
        </div>

        <div className={styles.badgesGrid}>
          {certifications.map((cert) => (
            <div key={cert.id} className={styles.badgeCard}>
              {cert.credlyId ? (
                <div className={styles.credlyEmbed}>
                  <div 
                    data-iframe-width="150" 
                    data-iframe-height="270" 
                    data-share-badge-id={cert.credlyId}
                    data-share-badge-host="https://www.credly.com"
                  ></div>
                </div>
              ) : (
                <>
                  <div className={styles.badgeIcon}>
                    {cert.badge === 'microsoft' && '☁️'}
                    {cert.badge === 'ibm' && '🟦'}
                    {cert.badge === 'coursera' && '📚'}
                    {cert.badge === 'oracle' && '⚙️'}
                    {cert.badge === 'sas' && '📊'}
                    {cert.badge === 'databricks' && '🔷'}
                  </div>
                  <h4 className={styles.badgeTitle}>{cert.title}</h4>
                  <p className={styles.badgeIssuer}>{cert.issuer}</p>
                  {cert.link && (
                    <a 
                      href={cert.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={styles.badgeLink}
                    >
                      View Badge →
                    </a>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CertificationsSection;

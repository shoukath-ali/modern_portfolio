'use client';

import React from 'react';
import styles from './SectionHeader.module.css';

interface SectionHeaderProps {
  title: string;
  icon?: string;
  subtitle?: string;
  id?: string;
}

/**
 * Reusable Section Header Component
 * Used for consistent section title styling across all sections
 */
export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, icon, subtitle, id }) => {
  return (
    <div className={styles.header} id={id}>
      <h2 className={styles.title}>
        {icon && <span className={styles.icon}>{icon}</span>}
        {title}
      </h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
};

export default SectionHeader;

'use client';

import React from 'react';
import styles from './Section.module.css';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  noMaxWidth?: boolean;
}

/**
 * Reusable Section Wrapper Component
 * Provides consistent section styling and spacing
 */
export const Section: React.FC<SectionProps> = ({
  children,
  id,
  className = '',
  noMaxWidth = false,
}) => {
  return (
    <section className={`${styles.section} ${className}`} id={id}>
      <div className={`${styles.container} ${noMaxWidth ? styles.noMaxWidth : ''}`}>
        {children}
      </div>
    </section>
  );
};

export default Section;

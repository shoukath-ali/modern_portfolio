'use client';

import React from 'react';
import styles from './SlideshowNav.module.css';

const SLIDE_LABELS = ['Hero', 'About', 'Portfolio', 'Skills', 'Experience', 'Certs', 'Blog', 'Contact'];

interface SlideshowNavProps {
  onNext: () => void;
  onPrev: () => void;
  onGoToSlide: (index: number) => void;
  currentSlide: number;
  totalSlides: number;
  showHelpText?: boolean;
}

export const SlideshowNav: React.FC<SlideshowNavProps> = ({
  onNext,
  onPrev,
  onGoToSlide,
  currentSlide,
  totalSlides,
  showHelpText = false,
}) => {
  return (
    <>
      {/* Left arrow — previous */}
      <button
        className={`${styles.arrow} ${styles.prev} ${currentSlide === 0 ? styles.disabled : ''}`}
        onClick={onPrev}
        aria-label="Previous section"
        disabled={currentSlide === 0}
        title="Previous section (← or ↑)"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      {/* Right arrow — next */}
      <button
        className={`${styles.arrow} ${styles.next} ${currentSlide === totalSlides - 1 ? styles.disabled : ''}`}
        onClick={onNext}
        aria-label="Next section"
        disabled={currentSlide === totalSlides - 1}
        title="Next section (→ or ↓)"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      {/* Progress dots */}
      <div className={styles.progressContainer}>
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${index === currentSlide ? styles.active : ''}`}
            onClick={() => onGoToSlide(index)}
            aria-label={`Go to ${SLIDE_LABELS[index] ?? `slide ${index + 1}`}`}
            title={SLIDE_LABELS[index] ?? `Slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className={styles.slideCounter}>
        <span className={styles.current}>{String(currentSlide + 1).padStart(2, '0')}</span>
        <span className={styles.separator}>/</span>
        <span className={styles.total}>{String(totalSlides).padStart(2, '0')}</span>
      </div>

      {/* Help tooltip — hero only, 5 s */}
      {showHelpText && (
        <div className={styles.helpTooltip}>
          <p className={styles.helpText}>
            Use <span className={styles.kbd}>↑↓</span> or <span className={styles.kbd}>←→</span> or scroll to navigate
          </p>
        </div>
      )}
    </>
  );
};

export default SlideshowNav;

'use client';

import { useEffect, useState, useCallback, useRef } from 'react';

interface UseSlideshowProps {
  totalSlides: number;
  onSlideChange?: (index: number) => void;
}

const TRANSITION_DURATION = 420; // ms — must match CSS animation in globals.css
const SLIDE_SWAP_AT = 180;       // ms — when overlay is fully opaque, swap the slide
const HARD_SCROLL_THRESHOLD = 60; // deltaY that counts as a "hard scroll"
const SCROLL_COOLDOWN = 700;      // ms between hard-scroll triggers

export const useSlideshow = ({ totalSlides, onSlideChange }: UseSlideshowProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const isTransitioningRef = useRef(false);
  const lastScrollTime = useRef(0);
  // keep a stable ref to the latest currentSlide for the wheel handler
  const currentSlideRef = useRef(0);

  useEffect(() => {
    currentSlideRef.current = currentSlide;
  }, [currentSlide]);

  const goToSlide = useCallback((index: number) => {
    if (isTransitioningRef.current) return;

    const newIndex = Math.max(0, Math.min(index, totalSlides - 1));
    if (newIndex === currentSlideRef.current) return;

    isTransitioningRef.current = true;
    setIsTransitioning(true);

    // Mid-transition: swap the active slide while overlay is opaque
    setTimeout(() => {
      setCurrentSlide(newIndex);
      onSlideChange?.(newIndex);

      // Reset scroll position of the new section
      const el = document.querySelector(`[data-slide="${newIndex}"]`) as HTMLElement | null;
      if (el) el.scrollTop = 0;
    }, SLIDE_SWAP_AT);

    // End of transition: remove overlay
    setTimeout(() => {
      setIsTransitioning(false);
      isTransitioningRef.current = false;
    }, TRANSITION_DURATION);
  }, [totalSlides, onSlideChange]);

  const nextSlide = useCallback(() => {
    goToSlide(currentSlideRef.current + 1);
  }, [goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(currentSlideRef.current - 1);
  }, [goToSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Hard-scroll navigation — only fires on large deltaY with a cooldown
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < HARD_SCROLL_THRESHOLD) return;

      const now = Date.now();
      if (now - lastScrollTime.current < SCROLL_COOLDOWN) return;
      lastScrollTime.current = now;

      if (e.deltaY > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [nextSlide, prevSlide]);

  return { currentSlide, totalSlides, nextSlide, prevSlide, goToSlide, isTransitioning };
};

export const useScrollPosition = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return scrollY;
};

export const useScrollLock = ({ isLocked }: { isLocked: boolean }) => {
  useEffect(() => {
    if (isLocked) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    } else {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
    };
  }, [isLocked]);
};

export const useSwipeNavigation = (
  onSwipeLeft: () => void,
  onSwipeRight: () => void,
  onSwipeUp: () => void,
  onSwipeDown: () => void
) => {
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const minSwipeDistance = 50;

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (e.changedTouches.length === 0) return;
    const deltaX = touchStartX.current - e.changedTouches[0].clientX;
    const deltaY = touchStartY.current - e.changedTouches[0].clientY;

    if (Math.abs(deltaX) > minSwipeDistance && Math.abs(deltaY) < minSwipeDistance / 2) {
      deltaX > 0 ? onSwipeLeft() : onSwipeRight();
    }
    if (Math.abs(deltaY) > minSwipeDistance && Math.abs(deltaX) < minSwipeDistance / 2) {
      deltaY > 0 ? onSwipeUp() : onSwipeDown();
    }
  };

  useEffect(() => {
    const el = document.documentElement;
    el.addEventListener('touchstart', handleTouchStart, { passive: true });
    el.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchend', handleTouchEnd);
    };
  }, [onSwipeLeft, onSwipeRight, onSwipeUp, onSwipeDown]);
};

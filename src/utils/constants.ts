/**
 * Application Constants
 * Shared constants across the application
 */

export const SITE_CONFIG = {
  title: 'Ali - AI/Data/Software Engineer',
  description: 'Portfolio showcasing data engineering, BI, AI and scalable systems',
  author: 'Ali',
  ogImage: '/og-image.png',
  twitterHandle: '@shoukath_ali',
} as const;

export const ANIMATION_TIMINGS = {
  fade: 1.2,
  pulse: 0.6,
  slide: 0.3,
} as const;

export const BREAKPOINTS = {
  xs: 0,
  sm: 480,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

export const COLORS = {
  primary: '#dc3545',
  primaryDark: '#c41f3a',
  background: '#000000',
  foreground: '#f5f5f5',
  textLight: '#b0b0b0',
  border: '#1a1a1a',
  accentBlue: '#17a2b8',
} as const;

export const SCROLL_BEHAVIOR = {
  smooth: 'smooth',
  auto: 'auto',
} as const;

export const DEBOUNCE_DELAY = 300;
export const THROTTLE_DELAY = 300;

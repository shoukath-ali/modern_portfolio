/**
 * Helper Utilities
 * Common utility functions used throughout the app
 */

/**
 * Debounce function to prevent excessive function calls
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout | null = null;

  return (...args: Parameters<T>) => {
    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

/**
 * Throttle function to limit function calls
 */
export function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean = false;

  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Smooth scroll to element
 */
export function smoothScrollToElement(
  elementId: string,
  behavior: ScrollBehavior = 'smooth'
): void {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior });
  }
}

/**
 * Format year range
 */
export function formatYearRange(startYear: number, endYear?: number): string {
  if (endYear) {
    return `${startYear} - ${endYear}`;
  }
  return `${startYear} - Present`;
}

/**
 * Group array by property
 */
export function groupBy<T, K extends PropertyKey>(
  array: T[],
  key: (item: T) => K
): Record<K, T[]> {
  return array.reduce(
    (groups, item) => {
      const groupKey = key(item);
      if (!groups[groupKey]) {
        groups[groupKey] = [];
      }
      groups[groupKey].push(item);
      return groups;
    },
    {} as Record<K, T[]>
  );
}

/**
 * Filter array by multiple properties
 */
export function filterByMultiple<T>(
  array: T[],
  filters: Partial<Record<keyof T, T[keyof T]>>
): T[] {
  return array.filter((item) =>
    Object.entries(filters).every(([key, value]) => item[key as keyof T] === value)
  );
}

/**
 * Safe JSON parse
 */
export function safeJsonParse<T>(json: string, fallback: T): T {
  try {
    return JSON.parse(json) as T;
  } catch {
    return fallback;
  }
}

/**
 * Check if string is valid URL
 */
export function isValidUrl(string: string): boolean {
  try {
    new URL(string);
    return true;
  } catch {
    return false;
  }
}

/**
 * Capitalize first letter
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Convert kebab-case to Title Case
 */
export function kebabToTitleCase(str: string): string {
  return str
    .split('-')
    .map((word) => capitalize(word))
    .join(' ');
}

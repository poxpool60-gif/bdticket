/**
 * Lazy Loading Utilities
 * Optimizes performance by deferring component loading and image loading
 */

/**
 * Lazy load images with Intersection Observer
 */
export function useLazyImage(
  imageSrc: string,
  placeholderSrc?: string,
): { src: string; loading: boolean } {
  const [src, setSrc] = React.useState(placeholderSrc || imageSrc);
  const [loading, setLoading] = React.useState(!placeholderSrc);
  const imgRef = React.useRef<HTMLImageElement>(null);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && imgRef.current) {
            const img = new Image();
            img.onload = () => {
              setSrc(imageSrc);
              setLoading(false);
              observer.unobserve(entry.target);
            };
            img.onerror = () => {
              setLoading(false);
            };
            img.src = imageSrc;
          }
        });
      },
      { rootMargin: "50px" },
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [imageSrc]);

  return { src, loading };
}

/**
 * Debounced function to reduce rapid API calls
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number,
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Request idle callback polyfill with fallback
 */
export function scheduleIdleTask(callback: () => void) {
  if ("requestIdleCallback" in window) {
    requestIdleCallback(callback);
  } else {
    setTimeout(callback, 1);
  }
}

/**
 * Dynamic component loading with React.lazy
 */
export const lazyLoadComponent = (
  importStatement: () => Promise<{ default: React.ComponentType<any> }>,
) => {
  return React.lazy(importStatement);
};

/**
 * Prefetch data in the background
 */
export function prefetchData(url: string) {
  if ("requestIdleCallback" in window) {
    requestIdleCallback(() => {
      fetch(url, { priority: "low" as any }).catch(() => {
        // Silently fail for prefetch
      });
    });
  }
}

import React from "react";

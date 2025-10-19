/**
 * Performance Monitoring & Optimization Utility
 * Tracks and optimizes application performance metrics
 */

export interface PerformanceMetrics {
  navigationTiming: {
    domContentLoaded: number;
    pageLoadComplete: number;
    firstPaint: number;
    firstContentfulPaint: number;
  };
  memoryUsage?: {
    usedJSHeapSize: number;
    totalJSHeapSize: number;
    jsHeapSizeLimit: number;
  };
  timestamps: {
    componentMountTime: Map<string, number>;
    navigationStartTime: Map<string, number>;
  };
}

class PerformanceMonitor {
  private static instance: PerformanceMonitor;
  private metrics: PerformanceMetrics;
  private observers: Map<string, PerformanceObserver> = new Map();

  private constructor() {
    this.metrics = {
      navigationTiming: {
        domContentLoaded: 0,
        pageLoadComplete: 0,
        firstPaint: 0,
        firstContentfulPaint: 0,
      },
      timestamps: {
        componentMountTime: new Map(),
        navigationStartTime: new Map(),
      },
    };
    this.initializeMetrics();
  }

  static getInstance(): PerformanceMonitor {
    if (!PerformanceMonitor.instance) {
      PerformanceMonitor.instance = new PerformanceMonitor();
    }
    return PerformanceMonitor.instance;
  }

  /**
   * Initialize performance monitoring
   */
  private initializeMetrics(): void {
    if (typeof window === "undefined" || !window.performance) {
      return;
    }

    // Monitor DOM Content Loaded
    document.addEventListener("DOMContentLoaded", () => {
      this.metrics.navigationTiming.domContentLoaded = performance.now();
    });

    // Monitor page load complete
    window.addEventListener("load", () => {
      this.metrics.navigationTiming.pageLoadComplete = performance.now();
    });

    // Monitor First Paint and First Contentful Paint
    if ("PerformanceObserver" in window) {
      try {
        const paintObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach((entry) => {
            if (entry.name === "first-paint") {
              this.metrics.navigationTiming.firstPaint = entry.startTime;
            } else if (entry.name === "first-contentful-paint") {
              this.metrics.navigationTiming.firstContentfulPaint =
                entry.startTime;
            }
          });
        });
        paintObserver.observe({ entryTypes: ["paint"] });
        this.observers.set("paint", paintObserver);
      } catch (e) {
        console.warn("Paint Observer not supported:", e);
      }
    }
  }

  /**
   * Track component mount time
   */
  trackComponentMount(componentName: string): void {
    this.metrics.timestamps.componentMountTime.set(
      componentName,
      performance.now(),
    );
  }

  /**
   * Track route navigation time
   */
  trackNavigation(routeName: string): void {
    this.metrics.timestamps.navigationStartTime.set(
      routeName,
      performance.now(),
    );
  }

  /**
   * Get component render time
   */
  getComponentRenderTime(componentName: string): number {
    const startTime =
      this.metrics.timestamps.componentMountTime.get(componentName);
    return startTime ? performance.now() - startTime : 0;
  }

  /**
   * Get navigation time
   */
  getNavigationTime(routeName: string): number {
    const startTime =
      this.metrics.timestamps.navigationStartTime.get(routeName);
    return startTime ? performance.now() - startTime : 0;
  }

  /**
   * Get memory usage (if available)
   */
  getMemoryUsage(): PerformanceMetrics["memoryUsage"] | null {
    if ((performance as any).memory) {
      const memory = (performance as any).memory;
      return {
        usedJSHeapSize: memory.usedJSHeapSize,
        totalJSHeapSize: memory.totalJSHeapSize,
        jsHeapSizeLimit: memory.jsHeapSizeLimit,
      };
    }
    return null;
  }

  /**
   * Log performance metrics to console (dev mode only)
   */
  logMetrics(): void {
    if (process.env.NODE_ENV !== "development") return;

    console.group("⚡ Performance Metrics");
    console.log("Navigation Timing:", this.metrics.navigationTiming);
    console.log(
      "Component Mount Times:",
      Object.fromEntries(this.metrics.timestamps.componentMountTime),
    );
    console.log(
      "Navigation Times:",
      Object.fromEntries(this.metrics.timestamps.navigationStartTime),
    );

    const memory = this.getMemoryUsage();
    if (memory) {
      console.log("Memory Usage:", memory);
    }
    console.groupEnd();
  }

  /**
   * Mark performance event
   */
  mark(name: string): void {
    if (typeof window !== "undefined" && window.performance.mark) {
      window.performance.mark(name);
    }
  }

  /**
   * Measure performance between two marks
   */
  measure(name: string, startMark: string, endMark: string): void {
    if (typeof window !== "undefined" && window.performance.measure) {
      try {
        window.performance.measure(name, startMark, endMark);
      } catch (e) {
        console.warn("Performance measure failed:", e);
      }
    }
  }

  /**
   * Clear all performance marks and measures
   */
  clearMarks(): void {
    if (typeof window !== "undefined" && window.performance) {
      window.performance.clearMarks();
      window.performance.clearMeasures();
    }
  }

  /**
   * Get Long Task observer (for identifying long tasks blocking main thread)
   */
  observeLongTasks(callback: (duration: number) => void): void {
    if ("PerformanceObserver" in window) {
      try {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach((entry) => {
            callback((entry as any).duration);
            if (process.env.NODE_ENV === "development") {
              console.warn(
                `⚠️ Long task detected: ${(entry as any).duration}ms`,
              );
            }
          });
        });
        observer.observe({ entryTypes: ["longtask"] });
        this.observers.set("longtask", observer);
      } catch (e) {
        console.warn("Long Task Observer not supported:", e);
      }
    }
  }

  /**
   * Cleanup observers
   */
  cleanup(): void {
    this.observers.forEach((observer) => {
      observer.disconnect();
    });
    this.observers.clear();
  }
}

export const performanceMonitor = PerformanceMonitor.getInstance();

/**
 * Debounce function for performance-critical operations
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number,
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null;

  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => {
      func(...args);
    }, wait);
  };
};

/**
 * Throttle function for performance-critical operations
 */
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number,
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean = false;

  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
};

/**
 * Request idle callback with fallback
 */
export const requestIdleCallback = (
  callback: () => void,
  timeout?: number,
): number => {
  if (typeof window !== "undefined" && "requestIdleCallback" in window) {
    return window.requestIdleCallback(callback, { timeout });
  }

  // Fallback to setTimeout
  return window.setTimeout(callback, timeout || 1000) as unknown as number;
};

/**
 * Cancel idle callback with fallback
 */
export const cancelIdleCallback = (id: number): void => {
  if (typeof window !== "undefined" && "cancelIdleCallback" in window) {
    window.cancelIdleCallback(id);
  } else {
    clearTimeout(id);
  }
};

/**
 * Optimize bundle loading
 */
export const optimizeBundleLoading = (): void => {
  if (typeof window !== "undefined") {
    // Use async for non-critical scripts
    const scripts = document.querySelectorAll('script[data-async="true"]');
    scripts.forEach((script) => {
      script.setAttribute("async", "true");
    });

    // Defer non-critical scripts
    const deferredScripts = document.querySelectorAll(
      'script[data-defer="true"]',
    );
    deferredScripts.forEach((script) => {
      script.setAttribute("defer", "true");
    });
  }
};

/**
 * Monitor Core Web Vitals
 */
export interface CoreWebVitals {
  lcp?: number; // Largest Contentful Paint
  fid?: number; // First Input Delay
  cls?: number; // Cumulative Layout Shift
}

export const observeCoreWebVitals = (
  callback: (vitals: CoreWebVitals) => void,
): void => {
  const vitals: CoreWebVitals = {};

  // LCP
  if ("PerformanceObserver" in window) {
    try {
      const lcpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        const lastEntry = entries[entries.length - 1];
        vitals.lcp = lastEntry.renderTime || lastEntry.loadTime;
      });
      lcpObserver.observe({ entryTypes: ["largest-contentful-paint"] });
    } catch (e) {
      console.warn("LCP Observer not supported:", e);
    }

    // CLS
    try {
      const clsObserver = new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
          if (!(entry as any).hadRecentInput) {
            vitals.cls = (vitals.cls || 0) + (entry as any).value;
          }
        }
      });
      clsObserver.observe({ entryTypes: ["layout-shift"] });
    } catch (e) {
      console.warn("CLS Observer not supported:", e);
    }
  }

  // FID (First Input Delay)
  document.addEventListener("pointerdown", () => {
    const now = performance.now();
    // Mark input time
    if (window.performance.mark) {
      window.performance.mark(`fid-input-${now}`);
    }
  });

  // Send vitals after page becomes idle
  requestIdleCallback(() => {
    callback(vitals);
  }, 5000);
};

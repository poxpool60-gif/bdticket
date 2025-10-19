/**
 * Mobile Optimization Utilities - Centralized Export
 * 
 * This module provides all mobile-related utilities for building
 * responsive, performant applications.
 */

// Image optimization utilities
export {
  generateSrcSet,
  generatePictureSource,
  optimizeImage,
  getResponsiveImageDimensions,
  preloadImage,
  prefetchImages,
  getOptimalImageFormat,
  createBlurHash,
  getImageQualityPreset,
  getQualityValue,
  type OptimizedImageProps,
} from '../image-optimization';

// Performance monitoring utilities
export {
  performanceMonitor,
  debounce,
  throttle,
  requestIdleCallback,
  cancelIdleCallback,
  optimizeBundleLoading,
  observeCoreWebVitals,
  type CoreWebVitals,
  type PerformanceMetrics,
} from '../performance-monitor';

// Browser compatibility utilities
export {
  detectBrowserCapabilities,
  supportsWebGL,
  supportsWebP,
  supportsLazyLoading,
  supportsReduceMotion,
  supportsHighContrast,
  supportsDarkMode,
  supportsTouchEvents,
  supportsVibration,
  supportsClipboardAPI,
  supportsMediaDevices,
  getUserAgentInfo,
  getBrowserVersion,
  getDeviceInfo,
  getConnectionInfo,
  getScreenInfo,
  isStandaloneApp,
  hasCapability,
  logBrowserCapabilities,
  getOptimalImageFormat as getOptimalImageFormatCompat,
  requestIdleCallbackPolyfill,
  cancelIdleCallbackPolyfill,
  type BrowserCapabilities,
} from '../browser-compatibility';

// Mobile layout hooks
export {
  useMobileLayout,
  useTouchDevice,
  usePrefersReducedMotion,
  usePrefersHighContrast,
  usePrefersDarkMode,
  useSavesData,
  useEffectiveConnection,
  useSafeArea,
  useOrientation,
  useMobileDetection,
  BREAKPOINTS,
  type BreakpointKey,
} from '../../hooks/use-mobile-layout';

// Responsive components
export { MobileResponsiveCard } from '../../components/mobile/MobileResponsiveCard';
export { MobileButton } from '../../components/mobile/MobileButton';

/**
 * Mobile utilities initialization
 * Call this on app startup to set up mobile optimizations
 */
export const initializeMobileOptimizations = () => {
  // Log browser capabilities in development
  if (process.env.NODE_ENV === 'development') {
    logBrowserCapabilities();
  }

  // Optimize bundle loading
  optimizeBundleLoading();

  // Monitor Core Web Vitals
  observeCoreWebVitals((vitals) => {
    if (process.env.NODE_ENV === 'development') {
      console.log('Core Web Vitals:', vitals);
    }
  });

  // Set up long task monitoring
  performanceMonitor.observeLongTasks((duration) => {
    if (process.env.NODE_ENV === 'development' && duration > 50) {
      console.warn(`⚠️ Long task detected: ${duration}ms`);
    }
  });
};

/**
 * Get comprehensive mobile optimization report
 */
export const getMobileOptimizationReport = () => {
  return {
    browser: getBrowserVersion(),
    device: getDeviceInfo(),
    capabilities: detectBrowserCapabilities(),
    connection: getConnectionInfo(),
    screen: getScreenInfo(),
    isStandalone: isStandaloneApp(),
    timestamp: new Date().toISOString(),
  };
};

/**
 * Export all utilities as namespace
 */
export const mobile = {
  // Image utilities
  optimizeImage,
  generateSrcSet,
  generatePictureSource,
  preloadImage,
  prefetchImages,
  getImageQualityPreset,

  // Performance utilities
  performanceMonitor,
  debounce,
  throttle,
  requestIdleCallback,
  cancelIdleCallback,
  observeCoreWebVitals,

  // Browser utilities
  detectBrowserCapabilities,
  getBrowserVersion,
  getDeviceInfo,
  getConnectionInfo,
  getScreenInfo,
  hasCapability,
  logBrowserCapabilities,

  // Hooks (as function)
  useMobileLayout,
  useTouchDevice,
  usePrefersReducedMotion,
  useSafeArea,
  useOrientation,

  // Initialization
  initializeMobileOptimizations,
  getMobileOptimizationReport,
};

export default mobile;

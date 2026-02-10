/**
 * Browser Compatibility & Feature Detection Utilities
 * Detects supported features and provides fallbacks
 */

export interface BrowserCapabilities {
  serviceWorker: boolean;
  localStorage: boolean;
  indexedDB: boolean;
  webWorkers: boolean;
  intersectionObserver: boolean;
  mutationObserver: boolean;
  resizeObserver: boolean;
  performanceAPI: boolean;
  webGL: boolean;
  webP: boolean;
  lazyLoading: boolean;
  requestIdleCallback: boolean;
  reduceMotion: boolean;
  highContrast: boolean;
  darkMode: boolean;
  touch: boolean;
  vibration: boolean;
  clipboard: boolean;
  geolocation: boolean;
  notifications: boolean;
  cameraAccess: boolean;
  microphoneAccess: boolean;
}

/**
 * Detect browser capabilities
 */
export const detectBrowserCapabilities = (): BrowserCapabilities => {
  const capabilities: BrowserCapabilities = {
    serviceWorker: "serviceWorker" in navigator,
    localStorage: typeof localStorage !== "undefined",
    indexedDB: !!window.indexedDB,
    webWorkers: typeof Worker !== "undefined",
    intersectionObserver: "IntersectionObserver" in window,
    mutationObserver: "MutationObserver" in window,
    resizeObserver: "ResizeObserver" in window,
    performanceAPI: "performance" in window,
    webGL: supportsWebGL(),
    webP: supportsWebP(),
    lazyLoading: supportsLazyLoading(),
    requestIdleCallback: "requestIdleCallback" in window,
    reduceMotion: supportsReduceMotion(),
    highContrast: supportsHighContrast(),
    darkMode: supportsDarkMode(),
    touch: supportsTouchEvents(),
    vibration: supportsVibration(),
    clipboard: supportsClipboardAPI(),
    geolocation: "geolocation" in navigator,
    notifications: "Notification" in window,
    cameraAccess: supportsMediaDevices("videoinput"),
    microphoneAccess: supportsMediaDevices("audioinput"),
  };

  return capabilities;
};

/**
 * Check if WebGL is supported
 */
export const supportsWebGL = (): boolean => {
  try {
    const canvas = document.createElement("canvas");
    return (
      !!canvas.getContext("webgl") || !!canvas.getContext("experimental-webgl")
    );
  } catch {
    return false;
  }
};

/**
 * Check if WebP image format is supported
 */
export const supportsWebP = (): boolean => {
  try {
    const canvas = document.createElement("canvas");
    return canvas.toDataURL("image/webp").includes("image/webp");
  } catch {
    return false;
  }
};

/**
 * Check if native lazy loading is supported
 */
export const supportsLazyLoading = (): boolean => {
  return "loading" in HTMLImageElement.prototype;
};

/**
 * Check if user prefers reduced motion
 */
export const supportsReduceMotion = (): boolean => {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

/**
 * Check if user prefers high contrast
 */
export const supportsHighContrast = (): boolean => {
  return window.matchMedia("(prefers-contrast: more)").matches;
};

/**
 * Check if user prefers dark mode
 */
export const supportsDarkMode = (): boolean => {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

/**
 * Check if touch events are supported
 */
export const supportsTouchEvents = (): boolean => {
  return (
    typeof window !== "undefined" &&
    (typeof window.ontouchstart !== "undefined" ||
      (navigator.maxTouchPoints && navigator.maxTouchPoints > 0) ||
      (navigator.msMaxTouchPoints && navigator.msMaxTouchPoints > 0))
  );
};

/**
 * Check if vibration API is supported
 */
export const supportsVibration = (): boolean => {
  return !!navigator.vibrate;
};

/**
 * Check if Clipboard API is supported
 */
export const supportsClipboardAPI = (): boolean => {
  return !!navigator.clipboard;
};

/**
 * Check if specific media device is available
 */
export const supportsMediaDevices = (
  type: "videoinput" | "audioinput",
): boolean => {
  if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) {
    return false;
  }

  return navigator.mediaDevices
    .enumerateDevices()
    .then((devices) => {
      return devices.some((device) => device.kind === type);
    })
    .catch(() => false);
};

/**
 * Get user agent information
 */
export const getUserAgentInfo = () => {
  const ua = navigator.userAgent;

  return {
    isMobile: /Mobile|Android|iPhone|iPad|iPod/.test(ua),
    isAndroid: /Android/.test(ua),
    isIOS: /iPhone|iPad|iPod/.test(ua),
    isChrome: /Chrome/.test(ua),
    isFirefox: /Firefox/.test(ua),
    isSafari: /Safari/.test(ua),
    isEdge: /Edg/.test(ua),
    isIE: /Trident|MSIE/.test(ua),
  };
};

/**
 * Get browser version information
 */
export const getBrowserVersion = () => {
  const ua = navigator.userAgent;
  let browserName = "Unknown";
  let versionMatch = null;

  if (ua.indexOf("Chrome") > -1) {
    browserName = "Chrome";
    versionMatch = ua.match(/Chrome\/(\d+)/);
  } else if (ua.indexOf("Safari") > -1) {
    browserName = "Safari";
    versionMatch = ua.match(/Version\/(\d+)/);
  } else if (ua.indexOf("Firefox") > -1) {
    browserName = "Firefox";
    versionMatch = ua.match(/Firefox\/(\d+)/);
  } else if (ua.indexOf("Edge") > -1 || ua.indexOf("Edg") > -1) {
    browserName = "Edge";
    versionMatch = ua.match(/Edg\/(\d+)/);
  } else if (ua.indexOf("MSIE") > -1) {
    browserName = "IE";
    versionMatch = ua.match(/MSIE (\d+)/);
  }

  const version = versionMatch ? parseInt(versionMatch[1]) : 0;

  return {
    name: browserName,
    version,
    ua,
  };
};

/**
 * Get device information
 */
export const getDeviceInfo = () => {
  return {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    languages: navigator.languages,
    cookieEnabled: navigator.cookieEnabled,
    onLine: navigator.onLine,
    maxTouchPoints: navigator.maxTouchPoints || 0,
    hardwareConcurrency: navigator.hardwareConcurrency || 1,
    deviceMemory: (navigator as any).deviceMemory || null,
  };
};

/**
 * Polyfill for requestIdleCallback (if not supported)
 */
export const requestIdleCallbackPolyfill = (
  callback: () => void,
  timeout?: number,
): number => {
  if ("requestIdleCallback" in window) {
    return window.requestIdleCallback(callback, { timeout });
  }

  // Fallback to setTimeout
  return window.setTimeout(callback, timeout || 1000) as unknown as number;
};

/**
 * Polyfill for cancelIdleCallback (if not supported)
 */
export const cancelIdleCallbackPolyfill = (id: number): void => {
  if ("cancelIdleCallback" in window) {
    window.cancelIdleCallback(id);
  } else {
    clearTimeout(id);
  }
};

/**
 * Get current connection information
 */
export const getConnectionInfo = () => {
  const connection =
    (navigator as any).connection ||
    (navigator as any).mozConnection ||
    (navigator as any).webkitConnection;

  if (!connection) {
    return {
      effectiveType: "unknown",
      downlink: null,
      rtt: null,
      saveData: false,
      type: "unknown",
    };
  }

  return {
    effectiveType: connection.effectiveType || "unknown",
    downlink: connection.downlink || null,
    rtt: connection.rtt || null,
    saveData: connection.saveData || false,
    type: connection.type || "unknown",
  };
};

/**
 * Check if app is running in standalone mode (PWA)
 */
export const isStandaloneApp = (): boolean => {
  return (
    (window.navigator as any).standalone === true ||
    window.matchMedia("(display-mode: standalone)").matches
  );
};

/**
 * Get screen information
 */
export const getScreenInfo = () => {
  return {
    width: window.innerWidth,
    height: window.innerHeight,
    orientation:
      window.innerWidth > window.innerHeight ? "landscape" : "portrait",
    pixelRatio: window.devicePixelRatio || 1,
    screenWidth: window.screen.width,
    screenHeight: window.screen.height,
    availWidth: window.screen.availWidth,
    availHeight: window.screen.availHeight,
    colorDepth: window.screen.colorDepth,
  };
};

/**
 * Log browser capabilities to console (for debugging)
 */
export const logBrowserCapabilities = (): void => {
  const capabilities = detectBrowserCapabilities();
  const browser = getBrowserVersion();
  const device = getDeviceInfo();
  const connection = getConnectionInfo();
  const screen = getScreenInfo();

  console.group("🌐 Browser Capabilities");
  console.log("Browser:", browser);
  console.log("Device:", device);
  console.log("Connection:", connection);
  console.log("Screen:", screen);
  console.table(capabilities);
  console.groupEnd();
};

/**
 * Check if specific capability is supported
 */
export const hasCapability = (
  capability: keyof BrowserCapabilities,
): boolean => {
  const capabilities = detectBrowserCapabilities();
  return capabilities[capability];
};

/**
 * Get optimal image format based on browser support
 */
export const getOptimalImageFormat = (): "webp" | "avif" | "jpeg" | "png" => {
  if (supportsWebP()) return "webp";
  return "jpeg";
};

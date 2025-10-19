import { useState, useEffect, useCallback } from "react";

/**
 * Breakpoints for responsive design
 */
export const BREAKPOINTS = {
  mobile: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

export type BreakpointKey = keyof typeof BREAKPOINTS;

/**
 * Hook to detect current breakpoint
 * Returns the current breakpoint and helper functions
 */
export const useMobileLayout = () => {
  const [breakpoint, setBreakpoint] = useState<BreakpointKey>("lg");
  const [windowWidth, setWindowWidth] = useState<number>(
    typeof window !== "undefined" ? window.innerWidth : 1024,
  );

  const getBreakpoint = useCallback((width: number): BreakpointKey => {
    if (width >= BREAKPOINTS["2xl"]) return "2xl";
    if (width >= BREAKPOINTS.xl) return "xl";
    if (width >= BREAKPOINTS.lg) return "lg";
    if (width >= BREAKPOINTS.md) return "md";
    if (width >= BREAKPOINTS.sm) return "sm";
    return "mobile";
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setWindowWidth(width);
      setBreakpoint(getBreakpoint(width));
    };

    // Set initial breakpoint
    setBreakpoint(getBreakpoint(windowWidth));

    // Add resize listener
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [getBreakpoint, windowWidth]);

  return {
    breakpoint,
    windowWidth,
    isMobile: breakpoint === "mobile",
    isSmall: breakpoint === "mobile" || breakpoint === "sm",
    isTablet: breakpoint === "md" || breakpoint === "lg",
    isDesktop: breakpoint === "lg" || breakpoint === "xl",
    isLargeDesktop: breakpoint === "xl" || breakpoint === "2xl",
  };
};

/**
 * Hook to detect touch device
 */
export const useTouchDevice = () => {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const isTouchDevice =
      typeof window !== "undefined" &&
      (typeof window.ontouchstart !== "undefined" ||
        typeof (window as any).ontouchstart !== "undefined" ||
        (navigator.maxTouchPoints && navigator.maxTouchPoints > 0) ||
        (navigator.msMaxTouchPoints && navigator.msMaxTouchPoints > 0));

    setIsTouch(isTouchDevice);
  }, []);

  return isTouch;
};

/**
 * Hook to detect if user prefers reduced motion
 */
export const usePrefersReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return prefersReducedMotion;
};

/**
 * Hook to detect high contrast preference
 */
export const usePrefersHighContrast = () => {
  const [prefersHighContrast, setPrefersHighContrast] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-contrast: more)");
    setPrefersHighContrast(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersHighContrast(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return prefersHighContrast;
};

/**
 * Hook to detect dark mode preference
 */
export const usePrefersDarkMode = () => {
  const [prefersDark, setPrefersDark] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    setPrefersDark(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersDark(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return prefersDark;
};

/**
 * Hook to detect if device saves data
 */
export const useSavesData = () => {
  const [savesData, setSavesData] = useState(false);

  useEffect(() => {
    const saveData = (navigator as any).connection?.saveData;
    setSavesData(saveData || false);
  }, []);

  return savesData;
};

/**
 * Hook to get effective connection type
 */
export const useEffectiveConnection = () => {
  const [effectiveType, setEffectiveType] = useState<
    "4g" | "3g" | "2g" | "slow-2g" | "unknown"
  >("4g");

  useEffect(() => {
    const connection = (navigator as any).connection;
    if (connection) {
      setEffectiveType(connection.effectiveType || "4g");

      const handleChange = () => {
        setEffectiveType(connection.effectiveType || "4g");
      };

      connection.addEventListener("change", handleChange);
      return () => connection.removeEventListener("change", handleChange);
    }
  }, []);

  return effectiveType;
};

/**
 * Hook to handle mobile viewport safe area
 */
export const useSafeArea = () => {
  const [safeArea, setSafeArea] = useState({
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const updateSafeArea = () => {
      const computedStyle = getComputedStyle(document.documentElement);
      setSafeArea({
        top: parseInt(
          computedStyle.getPropertyValue("--safe-area-inset-top") || "0",
        ),
        right: parseInt(
          computedStyle.getPropertyValue("--safe-area-inset-right") || "0",
        ),
        bottom: parseInt(
          computedStyle.getPropertyValue("--safe-area-inset-bottom") || "0",
        ),
        left: parseInt(
          computedStyle.getPropertyValue("--safe-area-inset-left") || "0",
        ),
      });
    };

    updateSafeArea();
    window.addEventListener("orientationchange", updateSafeArea);
    window.addEventListener("resize", updateSafeArea);

    return () => {
      window.removeEventListener("orientationchange", updateSafeArea);
      window.removeEventListener("resize", updateSafeArea);
    };
  }, []);

  return safeArea;
};

/**
 * Hook to handle orientation changes
 */
export const useOrientation = () => {
  const [orientation, setOrientation] = useState<"portrait" | "landscape">(
    "portrait",
  );

  useEffect(() => {
    const handleChange = () => {
      setOrientation(
        window.innerHeight > window.innerWidth ? "portrait" : "landscape",
      );
    };

    handleChange();
    window.addEventListener("orientationchange", handleChange);
    window.addEventListener("resize", handleChange);

    return () => {
      window.removeEventListener("orientationchange", handleChange);
      window.removeEventListener("resize", handleChange);
    };
  }, []);

  return orientation;
};

/**
 * Combined hook for all mobile layout concerns
 */
export const useMobileDetection = () => {
  const layout = useMobileLayout();
  const isTouch = useTouchDevice();
  const prefersReducedMotion = usePrefersReducedMotion();
  const prefersHighContrast = usePrefersHighContrast();
  const prefersDark = usePrefersDarkMode();
  const savesData = useSavesData();
  const effectiveConnection = useEffectiveConnection();
  const safeArea = useSafeArea();
  const orientation = useOrientation();

  return {
    ...layout,
    isTouch,
    prefersReducedMotion,
    prefersHighContrast,
    prefersDark,
    savesData,
    effectiveConnection,
    safeArea,
    orientation,
  };
};

export default useMobileLayout;

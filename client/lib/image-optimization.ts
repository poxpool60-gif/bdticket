/**
 * Image Optimization Utility
 * Handles lazy loading, responsive images, and performance optimization
 */

export interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'auto' | 'sync' | 'async';
}

/**
 * Generate responsive image srcset for different screen sizes
 * @param baseSrc - Base image source
 * @param sizes - Array of size suffixes (e.g., ['@2x', '@3x'])
 * @returns srcset string
 */
export const generateSrcSet = (baseSrc: string, sizes: string[] = ['@2x']): string => {
  const base = baseSrc.split('.')[0];
  const ext = baseSrc.split('.').pop();
  
  const srcsets = [`${baseSrc} 1x`];
  sizes.forEach((size) => {
    srcsets.push(`${base}${size}.${ext} ${size === '@2x' ? '2x' : '3x'}`);
  });
  
  return srcsets.join(', ');
};

/**
 * Generate picture source elements for WebP fallback
 */
export const generatePictureSource = (imagePath: string) => {
  const base = imagePath.split('.')[0];
  return {
    webp: `${base}.webp`,
    fallback: imagePath,
  };
};

/**
 * Optimize image with lazy loading and intersection observer
 */
export const optimizeImage = (img: HTMLImageElement): void => {
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const imgElement = entry.target as HTMLImageElement;
            const dataSrc = imgElement.dataset.src;
            
            if (dataSrc) {
              imgElement.src = dataSrc;
              imgElement.removeAttribute('data-src');
              observer.unobserve(imgElement);
            }
          }
        });
      },
      {
        rootMargin: '50px',
        threshold: 0.01,
      },
    );

    observer.observe(img);
  } else {
    // Fallback for browsers without IntersectionObserver
    const dataSrc = img.dataset.src;
    if (dataSrc) {
      img.src = dataSrc;
    }
  }
};

/**
 * Get responsive image dimensions based on viewport width
 */
export const getResponsiveImageDimensions = (
  mobileWidth: number,
  tabletWidth: number,
  desktopWidth: number,
): { width: number; height: number } => {
  const windowWidth = typeof window !== 'undefined' ? window.innerWidth : 1024;

  if (windowWidth < 640) {
    return { width: mobileWidth, height: Math.round((mobileWidth * 9) / 16) };
  }
  if (windowWidth < 1024) {
    return { width: tabletWidth, height: Math.round((tabletWidth * 9) / 16) };
  }
  return { width: desktopWidth, height: Math.round((desktopWidth * 9) / 16) };
};

/**
 * Preload image for better performance
 */
export const preloadImage = (src: string): void => {
  if (typeof window === 'undefined') return;
  
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'image';
  link.href = src;
  document.head.appendChild(link);
};

/**
 * Prefetch images for next page/section
 */
export const prefetchImages = (imageUrls: string[]): void => {
  if (typeof window === 'undefined') return;
  
  imageUrls.forEach((url) => {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = url;
    document.head.appendChild(link);
  });
};

/**
 * Get image format based on browser support
 */
export const getOptimalImageFormat = (): 'webp' | 'jpeg' => {
  if (typeof window === 'undefined') return 'jpeg';
  
  const canvas = document.createElement('canvas');
  return canvas.toDataURL('image/webp').includes('image/webp') ? 'webp' : 'jpeg';
};

/**
 * Blur image while loading
 */
export const createBlurHash = (imageElement: HTMLImageElement): void => {
  imageElement.style.filter = 'blur(10px)';
  
  imageElement.addEventListener('load', () => {
    imageElement.style.transition = 'filter 0.3s ease-out';
    imageElement.style.filter = 'blur(0px)';
  });
};

/**
 * Image quality preset based on connection speed
 */
export const getImageQualityPreset = (): 'high' | 'medium' | 'low' => {
  if (typeof navigator === 'undefined' || !('connection' in navigator)) {
    return 'high';
  }

  const connection = (navigator as any).connection;
  const effectiveType = connection?.effectiveType || '4g';

  switch (effectiveType) {
    case 'slow-2g':
    case '2g':
      return 'low';
    case '3g':
      return 'medium';
    case '4g':
    default:
      return 'high';
  }
};

/**
 * Get quality value based on preset
 */
export const getQualityValue = (preset: 'high' | 'medium' | 'low'): number => {
  const qualityMap = {
    high: 0.9,
    medium: 0.7,
    low: 0.5,
  };
  return qualityMap[preset];
};

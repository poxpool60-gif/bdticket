# Mobile Performance & Optimization Guidelines

## Overview

This guide documents all mobile optimization techniques, best practices, and performance improvements implemented in BD TicketPro.

---

## 1. Mobile-First Responsive Design

### Viewport & Safe Area

```html
<meta
  name="viewport"
  content="width=device-width, initial-scale=1.0, viewport-fit=cover"
/>
```

**Key Implementations:**

- **Safe Area Support**: Uses `env(safe-area-inset-*)` for notched devices
- **Responsive Breakpoints**:
  - Mobile: 0-639px (single column, full width)
  - Tablet: 640px-1023px (2 columns)
  - Desktop: 1024px+ (3+ columns)
- **Fluid Typography**: `clamp()` function for responsive text sizing

### Mobile Layout Utilities

| Class               | Purpose                | Mobile Behavior                       |
| ------------------- | ---------------------- | ------------------------------------- |
| `.mobile-stack`     | Flex stack that adapts | Column on mobile, row on desktop      |
| `.mobile-form-grid` | Form field layout      | 1 column on mobile, 2-3 on desktop    |
| `.mobile-card-grid` | Card grid layout       | 1 column, auto-fit on desktop         |
| `.responsive-grid`  | Flexible grid system   | Auto-fit columns with min-width 280px |
| `.responsive-flex`  | Flexible layout        | Wraps on mobile with full width       |

### Touch Target Optimization

**Minimum Touch Target**: 44×44px (Apple HIG, Google Material Design standard)

```css
/* Applied globally to interactive elements */
button,
[role="button"],
input[type="submit"] {
  min-height: 44px;
  min-width: 44px;
  padding: 0.75rem;
}
```

---

## 2. Form Optimization for Mobile

### Mobile Input Improvements

```css
/* Prevent zoom on input focus (iOS) */
input,
textarea,
select {
  font-size: 16px !important;
  border-radius: 8px;
  -webkit-appearance: none;
  appearance: none;
}
```

**Key Features:**

- 16px minimum font size (prevents auto-zoom on iOS)
- Custom dropdown styling (no native browser dropdown)
- Touch-friendly padding (0.75rem minimum)
- Improved focus states with ring styling

### Form Layout

```html
<div class="mobile-form-grid">
  <input type="text" />
  <input type="email" />
</div>
```

**Behavior:**

- 1 column on mobile (width < 640px)
- 2 columns on tablet (640px - 1024px)
- 3 columns on desktop (1024px+)
- Automatically adapts gap spacing

---

## 3. Performance Optimizations

### Code Splitting Strategy

**Vite Configuration in `vite.config.ts`:**

```typescript
manualChunks: (id) => {
  if (id.includes("node_modules")) {
    if (id.includes("react") || id.includes("react-dom")) {
      return "vendor-react";
    }
    if (id.includes("react-router")) {
      return "vendor-router";
    }
    // ... more vendor chunks
  }

  if (id.includes("/pages/")) {
    const pageName = id.split("/pages/")[1].split(".")[0];
    return `page-${pageName.toLowerCase()}`;
  }
};
```

**Benefits:**

- Separate vendor bundles (only load what's needed)
- Per-page chunks (lazy load pages)
- Better browser caching (vendor files rarely change)
- Parallel loading (browser can download multiple files)

### Lazy Loading & Code Splitting

```typescript
import { lazy, Suspense } from 'react';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Reports = lazy(() => import('./pages/Reports'));

<Suspense fallback={<LoadingSpinner />}>
  <Dashboard />
</Suspense>
```

### Critical CSS Optimization

**Inline Critical CSS in HTML Head:**

```html
<style>
  /* Critical path CSS only */
  html {
    scroll-behavior: smooth;
  }
  body {
    margin: 0;
    padding: 0;
  }
  #root {
    width: 100%;
  }
</style>
```

**Defer Non-Critical CSS:**

- Tailwind utilities loaded asynchronously
- Animation styles loaded on demand
- Component styles lazy-loaded with components

### Optimize Dependencies

**Included in Vite Optimization:**

```typescript
optimizeDeps: {
  include: [
    "react",
    "react-dom",
    "framer-motion",
    "lucide-react",
    "@radix-ui/react-dialog",
    // ... more critical deps
  ],
  exclude: ["@react-three/fiber"], // Heavy libs not used
}
```

---

## 4. Image Optimization

### Image Utilities

Available in `client/lib/image-optimization.ts`:

```typescript
// Lazy load images
optimizeImage(imgElement);

// Generate responsive srcset
const srcset = generateSrcSet("/image.jpg");

// Get WebP with fallback
const imageFormats = generatePictureSource("/image.jpg");

// Preload critical images
preloadImage("/critical-image.jpg");

// Detect image quality based on connection
const quality = getImageQualityPreset(); // high|medium|low
```

### Image Best Practices

1. **Use WebP with Fallback**

   ```html
   <picture>
     <source srcset="image.webp" type="image/webp" />
     <img src="image.jpg" alt="Description" />
   </picture>
   ```

2. **Responsive Images**

   ```html
   <img
     srcset="small.jpg 640w, medium.jpg 1024w, large.jpg 1280w"
     sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 60vw"
     src="medium.jpg"
     alt="Description"
   />
   ```

3. **Lazy Loading**
   ```html
   <img src="placeholder.jpg" data-src="actual.jpg" loading="lazy" />
   ```

---

## 5. Animation Optimization

### Mobile Animation Adjustments

```css
@media (max-width: 768px) {
  .animate-glow,
  .animate-float {
    animation-duration: 4s; /* Slower on mobile */
  }

  * {
    backface-visibility: hidden; /* Reduce jank */
    perspective: 1000px;
  }
}
```

### Animation Utilities

- **GPU Acceleration**: `will-change: transform` on animated elements
- **Reduced Motion**: All animations respect `prefers-reduced-motion`
- **Transform Only**: Use `transform` and `opacity` instead of `top`, `left`, `width`

---

## 6. Performance Monitoring

### Track Performance Metrics

```typescript
import { performanceMonitor } from "@/lib/performance-monitor";

// Track component mount time
performanceMonitor.trackComponentMount("Dashboard");
const renderTime = performanceMonitor.getComponentRenderTime("Dashboard");

// Log all metrics
performanceMonitor.logMetrics();

// Monitor Core Web Vitals
observeCoreWebVitals((vitals) => {
  console.log("LCP:", vitals.lcp);
  console.log("CLS:", vitals.cls);
});
```

### Debounce & Throttle

```typescript
import { debounce, throttle } from "@/lib/performance-monitor";

// Debounce search input (wait 300ms after user stops typing)
const handleSearch = debounce((term) => {
  performSearch(term);
}, 300);

// Throttle scroll events (max once per 100ms)
const handleScroll = throttle(() => {
  updatePosition();
}, 100);
```

---

## 7. Caching Strategy

### Service Worker Caching

**Implemented in `public/sw.js`:**

| Request Type | Strategy               | Fallback    |
| ------------ | ---------------------- | ----------- |
| API Requests | Network First          | Cache       |
| Images       | Cache First            | Placeholder |
| CSS/JS/Fonts | Stale While Revalidate | Network     |
| HTML Pages   | Network First          | Cache       |

### Browser Caching Headers

```
Cache-Control: public, max-age=31536000, immutable
```

For:

- Versioned JS/CSS files (build generates hash in filename)
- Vendor bundles (rarely change)
- Static images

```
Cache-Control: no-cache, must-revalidate
```

For:

- HTML pages (always check for updates)
- API responses (real-time data)

---

## 8. Network Optimization

### Connection-Aware Optimization

```typescript
// Detect connection speed
const quality = getImageQualityPreset();
// Returns 'high' on 4G, 'medium' on 3G, 'low' on 2G

// Adjust based on connection
const imageQuality = getQualityValue(quality); // 0.9, 0.7, or 0.5
```

### Preconnect & DNS Prefetch

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="dns-prefetch" href="//api.example.com" />
```

---

## 9. Battery & Data Savings

### Reduce Animation on Battery Saver

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none;
    transition: none;
  }
}
```

### Data Saver Support

```typescript
// Reduce quality and disable auto-refresh on data saver
if ((navigator as any).connection?.saveData) {
  disableAutoRefresh = true;
  imageQuality = "low";
}
```

---

## 10. Accessibility & Mobile UX

### Focus Management

```css
*:focus-visible {
  outline: 2px solid hsl(var(--ring));
  outline-offset: 2px;
}
```

### High Contrast Mode

```css
@media (prefers-contrast: high) {
  .luxury-card {
    border: 2px solid hsl(var(--border));
  }
}
```

### Keyboard Navigation

- All interactive elements are keyboard accessible
- Proper tab order maintained
- Focus traps in modals

---

## 11. Testing Checklist

### Mobile Responsiveness

- [ ] Login page responsive (all screen sizes)
- [ ] Dashboard responsive (card layouts adapt)
- [ ] Navigation works on mobile (hamburger menu)
- [ ] Forms are touch-friendly (44px+ targets)
- [ ] Tables scroll horizontally on mobile
- [ ] Text readable without zoom
- [ ] Images load and scale properly
- [ ] Modals don't exceed viewport

### Performance

- [ ] First Contentful Paint < 1.5s
- [ ] Largest Contentful Paint < 2.5s
- [ ] Cumulative Layout Shift < 0.1
- [ ] No console errors on mobile
- [ ] Service Worker caches assets
- [ ] Offline fallback page loads
- [ ] Animations smooth (60fps on mobile)

### Network

- [ ] Works on 3G networks (test with DevTools throttling)
- [ ] Images load lazily below fold
- [ ] API calls use appropriate caching
- [ ] Large lists paginate or virtualize

---

## 12. Common Issues & Solutions

| Issue                     | Cause                | Solution                                |
| ------------------------- | -------------------- | --------------------------------------- |
| Text zooms on input       | Font size < 16px     | Set all inputs to `font-size: 16px`     |
| Layout shift on load      | Unoptimized images   | Use aspect-ratio or explicit dimensions |
| Slow interactions         | Heavy JavaScript     | Code split and lazy load                |
| High battery drain        | Excessive animations | Reduce animation durations              |
| Poor scrolling            | Expensive selectors  | Use `will-change` and `transform`       |
| Flashing unstyled content | Missing critical CSS | Inline critical CSS in HTML head        |

---

## 13. Resources & Tools

- **Lighthouse**: Built-in Chrome DevTools audit
- **WebPageTest**: Detailed waterfall analysis
- **Bundle Analyzer**: `vite-plugin-visualizer`
- **Performance Observer API**: Monitor Core Web Vitals
- **Chrome DevTools**: Network and rendering profiling

---

## 14. Performance Targets

### Target Metrics

- **First Contentful Paint (FCP)**: < 1.8s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Time to Interactive (TTI)**: < 3.8s
- **First Input Delay (FID)**: < 100ms
- **Cumulative Layout Shift (CLS)**: < 0.1
- **Bundle Size**: < 200KB (gzipped)
- **Lighthouse Score**: > 85

### Monitoring

Check performance regularly:

```bash
npm run build  # Generate optimized bundle
# Then run Lighthouse audit in Chrome DevTools
```

---

This guide should serve as reference for maintaining and improving mobile performance as the application evolves.

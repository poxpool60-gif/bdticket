# Mobile-First Development Guide for BD TicketPro

## Overview

This guide explains how to use the mobile optimization utilities and components when building or modifying features in BD TicketPro.

---

## Getting Started with Mobile Utilities

### 1. Initialize Mobile Optimizations in Your App

```typescript
// In App.tsx or main.tsx
import { mobile } from "@/lib/mobile";

useEffect(() => {
  mobile.initializeMobileOptimizations();
}, []);
```

### 2. Import Mobile Hooks in Your Components

```typescript
import { useMobileLayout, useTouchDevice } from '@/hooks/use-mobile-layout';

function MyComponent() {
  const { isMobile, isTablet, isDesktop } = useMobileLayout();
  const isTouch = useTouchDevice();

  return (
    <div>
      {isMobile && <p>Mobile view</p>}
      {isTablet && <p>Tablet view</p>}
      {isDesktop && <p>Desktop view</p>}
      {isTouch && <p>Touch device detected</p>}
    </div>
  );
}
```

---

## Building Responsive Components

### Pattern 1: Using Mobile Utility Classes

```tsx
// Responsive grid that changes column count based on screen size
<div className="mobile-card-grid">
  <Card>Item 1</Card>
  <Card>Item 2</Card>
  <Card>Item 3</Card>
</div>

// Mobile: 1 column
// Tablet: 2 columns
// Desktop: 3 columns
```

### Pattern 2: Using Mobile Responsive Components

```tsx
import { MobileResponsiveCard, MobileButton } from "@/components/mobile";

function MyPage() {
  return (
    <div className="space-y-4">
      <MobileResponsiveCard
        title="Card Title"
        description="Optional description"
        icon="📱"
        variant="primary"
      >
        <p>Card content here</p>
      </MobileResponsiveCard>

      <MobileButton
        fullWidthMobile
        enableHaptic
        icon={<SaveIcon />}
        iconPosition="left"
      >
        Save Changes
      </MobileButton>
    </div>
  );
}
```

### Pattern 3: Using Mobile Layout Hook

```tsx
function ResponsiveList() {
  const { isMobile, isTablet, isDesktop } = useMobileLayout();

  const columns = isMobile ? 1 : isTablet ? 2 : 3;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gap: isMobile ? "0.75rem" : "1rem",
      }}
    >
      {items.map((item) => (
        <Card key={item.id}>{item.name}</Card>
      ))}
    </div>
  );
}
```

---

## Image Optimization

### Lazy Loading Images

```tsx
import { optimizeImage } from "@/lib/mobile";

function ImageGallery() {
  return (
    <img
      data-src="actual-large-image.jpg"
      src="placeholder-small.jpg"
      alt="Description"
      ref={(img) => img && optimizeImage(img)}
      loading="lazy"
    />
  );
}
```

### Responsive Images with Multiple Sizes

```tsx
import { generateSrcSet } from "@/lib/mobile";

function ResponsiveImage() {
  return (
    <img
      srcSet={generateSrcSet("/images/photo.jpg")}
      src="/images/photo.jpg"
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 60vw"
      alt="Responsive image"
    />
  );
}
```

### WebP with Fallback

```tsx
import { generatePictureSource } from "@/lib/mobile";

function ModernImage() {
  const { webp, fallback } = generatePictureSource("/images/photo.jpg");

  return (
    <picture>
      <source srcSet={webp} type="image/webp" />
      <source srcSet={fallback} type="image/jpeg" />
      <img src={fallback} alt="Description" loading="lazy" />
    </picture>
  );
}
```

---

## Performance Monitoring

### Track Component Performance

```tsx
import { performanceMonitor } from "@/lib/mobile";

function DataTable() {
  useEffect(() => {
    performanceMonitor.trackComponentMount("DataTable");

    return () => {
      const renderTime = performanceMonitor.getComponentRenderTime("DataTable");
      console.log(`DataTable rendered in ${renderTime}ms`);
    };
  }, []);

  return <div>/* Table content */</div>;
}
```

### Optimize Frequent Updates

```tsx
import { debounce, throttle } from "@/lib/mobile";

function SearchInput() {
  // Debounce: wait 300ms after user stops typing
  const handleSearch = debounce((term) => {
    apiClient.search(term);
  }, 300);

  // Throttle: max once per 100ms during scroll
  const handleScroll = throttle(() => {
    loadMoreResults();
  }, 100);

  return <input onInput={(e) => handleSearch(e.target.value)} />;
}
```

### Monitor Core Web Vitals

```tsx
import { observeCoreWebVitals } from "@/lib/mobile";

useEffect(() => {
  observeCoreWebVitals((vitals) => {
    console.log("LCP (Largest Contentful Paint):", vitals.lcp);
    console.log("CLS (Cumulative Layout Shift):", vitals.cls);
    console.log("FID (First Input Delay):", vitals.fid);
  });
}, []);
```

---

## Form Optimization

### Mobile-First Form Layout

```tsx
function RegistrationForm() {
  return (
    <form className="space-y-4">
      <div className="mobile-form-grid">
        <input
          type="text"
          placeholder="First Name"
          className="mobile-input-group"
        />
        <input
          type="text"
          placeholder="Last Name"
          className="mobile-input-group"
        />
      </div>

      <input type="email" placeholder="Email" className="mobile-input-group" />

      <select className="mobile-select-wrapper">
        <option>Select Country</option>
      </select>

      <MobileButton fullWidthMobile type="submit">
        Register
      </MobileButton>
    </form>
  );
}
```

### Touch-Friendly Input

```tsx
// Automatically 44px+ with proper spacing
<input type="text" className="touch-target" placeholder="Enter text" />
```

---

## Accessibility Patterns

### Responsive Touch Targets

```tsx
// All these automatically have 44×44px minimum
<button className="touch-target">Tap me</button>
<a href="#" className="touch-target">Link</a>
<input className="touch-target" />
```

### High Contrast Support

```tsx
import { usePrefersHighContrast } from "@/hooks/use-mobile-layout";

function HighContrastAware() {
  const prefersHighContrast = usePrefersHighContrast();

  return (
    <div
      style={{
        border: prefersHighContrast ? "2px solid" : "1px solid",
        color: prefersHighContrast ? "#000" : "#333",
      }}
    >
      Content
    </div>
  );
}
```

### Reduced Motion Support

```tsx
import { usePrefersReducedMotion } from "@/hooks/use-mobile-layout";

function AnimatedComponent() {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      animate={{ x: prefersReducedMotion ? 0 : 100 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
    >
      Animated content
    </motion.div>
  );
}
```

---

## Browser Compatibility

### Check Feature Support

```tsx
import { hasCapability, detectBrowserCapabilities } from "@/lib/mobile";

function FeatureGated() {
  const supportsServiceWorker = hasCapability("serviceWorker");
  const supportsWebP = hasCapability("webP");

  return (
    <div>
      {supportsServiceWorker && <p>Offline mode supported</p>}
      {supportsWebP && <img src="modern.webp" />}
    </div>
  );
}
```

### Log Browser Info (for debugging)

```tsx
import { logBrowserCapabilities } from "@/lib/mobile";

// In development, logs all capabilities to console
useEffect(() => {
  if (process.env.NODE_ENV === "development") {
    logBrowserCapabilities();
  }
}, []);
```

---

## Device Awareness

### Network-Aware Image Quality

```tsx
import { getImageQualityPreset, getQualityValue } from "@/lib/mobile";

function SmartImage() {
  const quality = getImageQualityPreset(); // 'high', 'medium', 'low'
  const qualityValue = getQualityValue(quality); // 0.9, 0.7, 0.5

  return (
    <img src={`/images/photo-${quality}.jpg`} alt="Adaptive quality image" />
  );
}
```

### Connection-Aware Loading

```tsx
import {
  useEffectiveConnection,
  useSavesData,
} from "@/hooks/use-mobile-layout";

function ConnectionAware() {
  const connection = useEffectiveConnection(); // '4g', '3g', '2g'
  const saveData = useSavesData(); // true if user enabled save data

  return (
    <div>
      {connection === "4g" && <p>Loading HD content</p>}
      {connection === "3g" && <p>Loading standard quality</p>}
      {connection === "2g" && <p>Loading minimal content</p>}
      {saveData && <p>Data saving mode enabled</p>}
    </div>
  );
}
```

---

## Mobile Navigation Patterns

### Mobile Menu Support

```tsx
// Already implemented in Layout.tsx
// Mobile: Hamburger menu drawer
// Tablet: Sidebar
// Desktop: Full sidebar

// Use the built-in Layout component:
<Layout>
  <YourPageContent />
</Layout>
```

### Mobile-Friendly Navigation Links

```tsx
function Navigation() {
  return (
    <nav className="space-y-1 sm:space-y-2">
      {navItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className="touch-target block p-2 sm:p-3"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
```

---

## Testing on Mobile

### Chrome DevTools Device Mode

```
1. Press F12 (Open DevTools)
2. Click Device Toolbar icon
3. Select device or custom size (375px for iPhone SE)
4. Rotate to test landscape
5. Network > Slow 3G to test performance
```

### Test Checklist

```markdown
- [ ] Buttons are 44×44px (easy to tap)
- [ ] No horizontal scrolling
- [ ] Text is readable without zoom
- [ ] Forms work smoothly
- [ ] Images load properly
- [ ] Animations are smooth
- [ ] Navigation works on mobile
- [ ] Touch feedback visible
- [ ] No layout shift during load
- [ ] Page loads < 2s on 3G
```

---

## Common Patterns & Best Practices

### Don't Do This ❌

```tsx
// Fixed font sizes
<p style={{ fontSize: '12px' }}>Too small</p>

// Hardcoded breakpoints
{window.innerWidth < 768 && <MobileView />}

// Animations in CSS media query
@media (max-width: 768px) {
  animation: slide 0.1s; // Too fast
}

// No fallback images
<img src="webp-only.webp" />

// Touch target < 44px
<button style={{ width: '30px', height: '30px' }} />
```

### Do This Instead ✅

```tsx
// Responsive font sizes
<p className="responsive-text">Perfect size</p>

// Use hooks for responsive behavior
const { isMobile } = useMobileLayout();
{isMobile && <MobileView />}

// Mobile-friendly animations
@media (max-width: 768px) {
  animation: slide 0.4s; // Slower on mobile
}

// Picture element with fallback
<picture>
  <source srcSet="modern.webp" type="image/webp" />
  <img src="fallback.jpg" />
</picture>

// Touch-friendly size
<button className="touch-target" /> // 44×44px
```

---

## Performance Targets

| Metric       | Target  | Tool       |
| ------------ | ------- | ---------- |
| FCP          | < 1.8s  | Lighthouse |
| LCP          | < 2.5s  | Lighthouse |
| CLS          | < 0.1   | Lighthouse |
| Mobile Score | > 85    | Lighthouse |
| Bundle       | < 200KB | npm build  |

---

## Useful Commands

```bash
# Build and check bundle size
npm run build
ls -lh dist/spa/js/*.js

# Run Lighthouse
# Open DevTools → Lighthouse → Analyze

# Profile performance
# DevTools → Performance → Record → Reload → Stop

# Simulate slow network
# DevTools → Network → Slow 3G
```

---

## Resources

- **MDN Mobile Web**: https://developer.mozilla.org/en-US/docs/Web/Mobile
- **Web.dev Performance**: https://web.dev/performance/
- **Responsive Design**: https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design
- **Lighthouse Documentation**: https://developers.google.com/web/tools/lighthouse

---

## Getting Help

- **Design System**: See `DESIGN_SYSTEM.md`
- **Performance Tips**: See `MOBILE_PERFORMANCE_GUIDE.md`
- **Testing**: See `MOBILE_TESTING_CHECKLIST.md`
- **API Reference**: Check JSDoc comments in utility files

---

This guide should cover all your mobile development needs. Happy coding! 🚀

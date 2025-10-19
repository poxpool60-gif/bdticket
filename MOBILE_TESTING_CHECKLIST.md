# Mobile Testing Checklist for BD TicketPro

## Pre-Testing Setup

### Device Testing Platforms

- **Chrome DevTools** (recommended for development)
- **Firefox Developer Tools** (cross-browser testing)
- **Real devices** (for accurate performance metrics)

### Responsive Breakpoints to Test

- **iPhone SE**: 375×667px
- **iPhone 12/13**: 390×844px
- **iPhone 14 Pro Max**: 430×932px
- **Samsung Galaxy S21**: 360×800px
- **iPad Mini**: 768×1024px
- **iPad Pro**: 1024×1366px

---

## Page-by-Page Testing Checklist

### 1. Login Page ✓

**Desktop (1024px+)**

- [ ] Logo displays correctly
- [ ] Form is centered with proper width
- [ ] Demo credentials box is visible
- [ ] All buttons are clickable
- [ ] Text is readable

**Tablet (640px-1023px)**

- [ ] Form is responsive
- [ ] Demo credentials display properly
- [ ] Buttons have 44px+ tap targets
- [ ] Text size is readable without zoom

**Mobile (0-639px)**

- [ ] Full-width form with proper padding
- [ ] Input fields stack vertically
- [ ] Touch targets are 44×44px minimum
- [ ] "Sign In" button is easy to tap
- [ ] Demo credentials section is scrollable
- [ ] No horizontal scrolling
- [ ] Font size prevents auto-zoom (16px minimum)

**Performance**

- [ ] Page loads < 1.5s on 3G
- [ ] No layout shift during load
- [ ] Smooth animations on mobile
- [ ] Proper preload of Google Fonts

---

### 2. Dashboard Page ✓

**Mobile Layout (0-639px)**

- [ ] Welcome header stacks properly
  - Icon and text on same line
  - Refresh button below or beside header
- [ ] Stats tiles display as single column
- [ ] Card spacing is consistent (gap: 0.75rem)
- [ ] Analytics card content is readable
  - Progress bars visible
  - Metrics display in 1 column
  - Quick stats in stacked format
- [ ] All cards are scrollable if needed
- [ ] No cut-off content

**Tablet (640px-1023px)**

- [ ] Stats tiles display in 2 columns
- [ ] Analytics card spans 2 columns
- [ ] Quick stats card is visible
- [ ] Layout balances content

**Touch & Interaction**

- [ ] Refresh button has 44px+ height
- [ ] Auto-refresh toggle works smoothly
- [ ] All badges and buttons are tappable
- [ ] No accidental taps on adjacent elements

**Performance**

- [ ] Dashboard loads data without blocking UI
- [ ] Stats animate smoothly (60fps)
- [ ] No jank when toggling auto-refresh
- [ ] Lazy load below-fold content

---

### 3. Countries Page

**Mobile Layout**

- [ ] Country list scrolls smoothly
- [ ] Each country card is touch-friendly
- [ ] Card content doesn't overflow
- [ ] Icons are visible and properly sized
- [ ] Search bar is accessible at top

**Touch Targets**

- [ ] Country cards are 44px+ in height
- [ ] Links are 44×44px minimum
- [ ] Action buttons are clearly tappable

**Responsiveness**

- [ ] Single column on mobile
- [ ] 2-3 columns on tablet/desktop
- [ ] Spacing adapts to screen size
- [ ] Text wraps properly

---

### 4. Tickets Page

**Mobile Form & Filters**

- [ ] Search input is full width with 16px font
- [ ] Filter dropdowns display properly (no clipping)
- [ ] All form fields have 44px minimum height
- [ ] Form grid adapts (1 column on mobile)

**Table Display**

- [ ] Table scrolls horizontally on mobile
- [ ] Scrollbar is smooth and easy to use
- [ ] Sticky header stays visible while scrolling
- [ ] Important columns (status, price) visible first

**Action Buttons**

- [ ] View/Book buttons are 44×44px
- [ ] Button spacing prevents misclicks
- [ ] Modal dialogs fit on screen
- [ ] Close button (X) is easy to tap

---

### 5. Bookings Page

**List Display**

- [ ] Booking items display as cards
- [ ] Each card is full-width with padding
- [ ] Card spacing is consistent (0.75rem gap)
- [ ] Status badges are visible and clear

**Expandable Content**

- [ ] Booking details expand smoothly
- [ ] Expanded content doesn't overflow
- [ ] Close animation is smooth
- [ ] No content hidden behind keyboard

**Mobile UX**

- [ ] Search bar is above list
- [ ] Status filters are accessible
- [ ] Action buttons (confirm, cancel) are 44px+
- [ ] Confirmation dialogs fit on screen

---

### 6. Admin Buying Page (If Testing as Admin)

**Form Layout**

- [ ] All form fields stack vertically (mobile)
- [ ] Form adapts to 2 columns on tablet
- [ ] Each input is 16px font (prevents zoom)
- [ ] Labels are visible and associated

**File Upload**

- [ ] File upload button is 44px+ in height
- [ ] File preview displays properly
- [ ] Upload progress is visible

**Table & Charts**

- [ ] Table scrolls horizontally
- [ ] Charts are readable at small sizes
- [ ] Metrics display properly formatted
- [ ] Numbers don't overlap

---

### 7. Navigation (All Pages)

**Mobile Header**

- [ ] Logo visible (no text on very small screens)
- [ ] Hamburger menu is 44×44px
- [ ] Menu icon is clearly visible
- [ ] Notification bell is accessible

**Mobile Menu**

- [ ] Menu opens from left side
- [ ] Menu slides smoothly (animation works)
- [ ] Menu background darkens page
- [ ] Menu items stack vertically
- [ ] Each item is 44px+ in height
- [ ] User info at bottom is visible
- [ ] Close animation is smooth

**Desktop Sidebar**

- [ ] Sidebar doesn't overlay content
- [ ] Icons and labels visible
- [ ] Active route is highlighted
- [ ] Hover effects work smoothly

---

## Performance Testing

### Core Web Vitals (Chrome DevTools > Lighthouse)

```
Target Metrics:
- First Contentful Paint (FCP): < 1.8s ✓
- Largest Contentful Paint (LCP): < 2.5s ✓
- Cumulative Layout Shift (CLS): < 0.1 ✓
- First Input Delay (FID): < 100ms ✓
```

### Mobile Performance Tests

**3G Network (Chrome DevTools)**

1. Open DevTools > Network tab
2. Set throttling to "Slow 3G"
3. Reload page
4. Verify:
   - [ ] Page interactive within 5s
   - [ ] Images load with lazy loading
   - [ ] API calls are cached after first load

**Low-End Device Simulation**

1. Open DevTools > Performance
2. Set CPU throttling to 4x slowdown
3. Reload page
4. Verify:
   - [ ] Animations are smooth (no stuttering)
   - [ ] Interactions feel responsive
   - [ ] No long tasks blocking main thread

---

## Accessibility Testing

### Touch Targets & Spacing

- [ ] All buttons are 44×44px minimum
- [ ] Spacing between buttons prevents misclicks
- [ ] Text is readable (min 16px on mobile)
- [ ] Color contrast is sufficient (4.5:1)

### Keyboard Navigation

- [ ] Tab order is logical
- [ ] Focus indicators are visible
- [ ] All features accessible via keyboard
- [ ] No keyboard traps

### Screen Reader Testing

- [ ] Page structure is semantic
- [ ] Images have alt text
- [ ] Form labels are associated
- [ ] Headings are properly ordered

---

## Animation & Interaction

### Animations

- [ ] Animations are smooth (60fps)
- [ ] No jank during scroll
- [ ] Animations complete quickly on mobile
- [ ] `prefers-reduced-motion` is respected

### Gestures

- [ ] Scroll works smoothly
- [ ] Pull-to-refresh supported (if implemented)
- [ ] Swipe gestures work (if implemented)
- [ ] Touch feedback visible on tap

---

## Network & Caching

### Service Worker

- [ ] Service Worker registers on first load
- [ ] Assets cache properly
- [ ] Offline fallback works
- [ ] Cache updates when needed

### API Caching

- [ ] Repeated requests use cache
- [ ] Real-time data updates when needed
- [ ] No excessive network requests
- [ ] Error states handled gracefully

---

## Browser Compatibility

### iOS Safari

- [ ] Text zoom behaves correctly
- [ ] Fixed header stays visible
- [ ] Modals close properly
- [ ] Inputs don't scroll page unexpectedly

### Chrome Mobile

- [ ] Page renders correctly
- [ ] Smooth scrolling works
- [ ] Safe area respected (notches)
- [ ] Dynamic viewport working

### Firefox Mobile

- [ ] Layout matches Chrome
- [ ] All interactions work
- [ ] Performance acceptable
- [ ] No console errors

---

## Device-Specific Tests

### iPhone (iOS)

- [ ] Safe area insets respected (notch/Dynamic Island)
- [ ] Status bar color matches theme
- [ ] Keyboard doesn't hide important content
- [ ] Web app can be installed to home screen

### Android

- [ ] Gesture navigation doesn't conflict
- [ ] Back button behavior correct
- [ ] Navigation bar color matches theme
- [ ] App manifest displays correctly

---

## Common Issues to Check

| Issue               | How to Test                  | Fix                                    |
| ------------------- | ---------------------------- | -------------------------------------- |
| Text zooms on focus | Tap text input               | Ensure font-size ≥ 16px                |
| Layout shift        | Reload page, watch for jumps | Add explicit dimensions to images      |
| Overflow            | Rotate device                | Check max-width constraints            |
| Slow scroll         | Scroll list with 100+ items  | Implement virtualization or pagination |
| Jank animations     | Check DevTools Performance   | Use transform/opacity only             |
| Poor touch accuracy | Try tapping small buttons    | Increase touch target to 44px+         |

---

## Testing Workflow

### Development Testing (Frequent)

```bash
# 1. Use Chrome DevTools on desktop
# 2. Test at mobile breakpoint (375px width)
# 3. Test at tablet breakpoint (768px width)
# 4. Check console for errors
# 5. Check Network tab for large assets
```

### QA Testing (Before Release)

```bash
# 1. Test on real iPhone and Android device
# 2. Test on slow network (3G throttling)
# 3. Test with DevTools CPU throttling
# 4. Run Lighthouse audit
# 5. Check all 7 pages thoroughly
```

### Performance Testing (Monthly)

```bash
# 1. Run Lighthouse audit
# 2. Check Web Vitals with real data
# 3. Monitor bundle size
# 4. Test load time on different networks
# 5. Profile with DevTools Performance tab
```

---

## Quick Debug Commands

**Check Service Worker Status:**

```javascript
navigator.serviceWorker.getRegistrations().then((registrations) => {
  console.log("Service Workers:", registrations);
});
```

**Clear All Caches:**

```javascript
caches.keys().then((names) => {
  names.forEach((name) => caches.delete(name));
});
```

**Monitor Performance:**

```javascript
import { performanceMonitor } from "@/lib/performance-monitor";
performanceMonitor.logMetrics();
```

**Simulate Slow Network:**

- DevTools > Network tab > Throttling dropdown > "Slow 3G"

**Simulate Slow Device:**

- DevTools > More tools > Performance > Disable JavaScript > Settings > CPU 4x slowdown

---

## Recommended Testing Frequency

- **Every Commit**: Check console, test at 375px width
- **Before Merge**: Full mobile test on real device
- **Weekly**: Performance audit with Lighthouse
- **Monthly**: Deep dive on all devices and networks
- **Before Release**: Complete QA on all pages

---

This checklist ensures BD TicketPro remains mobile-optimized and performant across all devices.

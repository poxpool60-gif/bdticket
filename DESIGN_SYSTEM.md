# BD TicketPro - Design System & Color Theory Documentation

## Color Theory & Palette

### Primary Color Scheme: Warm Luxury Aesthetic

The application uses a sophisticated warm color palette based on **Earth Tones + Luxury Accents** theory.

#### Color Palette

| Element                  | HSL Value    | Hex                      | Purpose                          | Psychology                     |
| ------------------------ | ------------ | ------------------------ | -------------------------------- | ------------------------------ |
| **Primary (Main Brand)** | 40° 45% 35%  | `#8B7F3C` (Earthy Brown) | CTA buttons, active states       | Trustworthy, Premium, Grounded |
| **Background**           | 45° 100% 96% | `#FFFBF3` (Cream)        | Page background                  | Warm, Welcoming, Clean         |
| **Accent Gold**          | N/A          | `#D4AF37`                | Brand highlights, icons          | Luxury, Prestige, Prosperity   |
| **Accent Bronze**        | N/A          | `#CD7F32`                | Secondary highlights             | Elegance, Tradition            |
| **Secondary**            | 42° 30% 92%  | Light Cream              | Alternative buttons, backgrounds | Soft, Non-intrusive            |
| **Dark Text**            | 30° 15% 15%  | `#2A2420` (Nearly Black) | Primary text                     | High contrast, Readable        |
| **Muted**                | 42° 25% 94%  | Soft Gray-Cream          | Disabled states, placeholders    | Neutral, De-emphasized         |
| **Destructive**          | 0° 75% 55%   | Red                      | Error/delete actions             | Danger, Warning, Attention     |

### Color Theory Principles Applied

1. **Monochromatic Warm Base**: Primary background colors (cream, beige) create a cohesive warm foundation
2. **Complementary Luxury Accents**: Gold and bronze add prestige without overwhelming
3. **High Contrast Text**: Dark foreground on light background ensures accessibility (WCAG AA+)
4. **Psychological Impact**:
   - **Warm tones (cream, gold, bronze)**: Invite trust and luxury in financial/travel contexts
   - **Earthy browns**: Represent reliability and tradition (important for travel agencies)
   - **Minimal dark colors**: Keep interface light and premium-feeling
5. **Dark Mode Support**: Inverted values maintain brand while supporting eye comfort

---

## Typography System

### Font Family Selection

| Element       | Font              | Weight     | Purpose                    | Usage                               |
| ------------- | ----------------- | ---------- | -------------------------- | ----------------------------------- |
| **Headings**  | Oswald            | 300-700    | Bold, Modern, Distinctive  | H1-H6, Page titles, Section headers |
| **Body Text** | Montserrat        | 300-700    | Geometric, Clean, Readable | Paragraphs, Descriptions, UI labels |
| **Fallback**  | Arial / Helvetica | Sans-serif | System font                | When web fonts fail to load         |

### Typography Hierarchy

- **H1 (Page Title)**: Oswald 700, 2rem (32px on mobile, 2.5rem on desktop)
- **H2 (Section)**: Oswald 600, 1.5rem (24px mobile, 2rem desktop)
- **H3 (Subsection)**: Oswald 600, 1.25rem (20px)
- **Body Regular**: Montserrat 400, 1rem (16px base)
- **Body Small**: Montserrat 400, 0.875rem (14px)
- **Label**: Montserrat 500, 0.875rem (14px)
- **Caption**: Montserrat 400, 0.75rem (12px)

### Line Height & Spacing

- **Headings**: 1.2 (tight, premium look)
- **Body**: 1.6 (readable, comfortable)
- **Letter Spacing**: Standard (no custom spacing to maintain elegance)

---

## Animation System

### Animation Philosophy

Animations enhance user experience with **subtle, smooth, premium feel** while maintaining performance on mobile devices.

### Animation Catalog

| Animation       | Type                  | Duration | Easing                               | Purpose                      | Mobile Optimization               |
| --------------- | --------------------- | -------- | ------------------------------------ | ---------------------------- | --------------------------------- |
| **Glow**        | Box-shadow loop       | 2s       | ease-in-out                          | Icon/badge emphasis          | Extended to 4s on mobile          |
| **Float**       | Transform Y-axis      | 3s       | ease-in-out                          | Floating decorative elements | -6px to -10px depending on device |
| **Pulse**       | Opacity fade          | Variable | ease-in-out                          | Loading states, attention    | Reduced on mobile                 |
| **FadeIn**      | Opacity + Y-transform | 0.3-0.6s | ease-out                             | Content entry animation      | Reduced on mobile                 |
| **SlideIn**     | Transform X/Y + Scale | 0.4s     | cubic-bezier                         | Modal/drawer entrance        | 0.2s on mobile                    |
| **LuxuryFade**  | Opacity + Scale + Y   | 0.6s     | cubic-bezier(0.4, 0, 0.2, 1)         | Premium content reveal       | Disabled on reduced-motion        |
| **VelvetSlide** | Transform X + Opacity | 0.4s     | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Sidebar/menu slide           | Instant on mobile                 |

### Easing Functions

- **Standard**: `cubic-bezier(0.4, 0, 0.2, 1)` - Professional, balanced
- **Entrance**: `ease-in-out` or custom cubic-bezier - Smooth natural motion
- **Exit**: `ease-out` - Quick, responsive feel

### Performance Optimizations

- **will-change**: Applied to animated elements (transform, opacity)
- **transform-gpu**: Hardware acceleration for smooth animations
- **backface-visibility: hidden**: Reduce jank on mobile
- **Reduced Motion**: All animations respect `prefers-reduced-motion` media query
- **Mobile-Specific**: Animation durations increased on mobile to reduce battery drain

---

## Component Design Patterns

### Card Component (Luxury Card)

**Style**: Multi-layered shadow, gradient background, subtle border

```css
background: linear-gradient(145deg, hsl(var(--card)) 0%, hsl(42 40% 96%) 100%);
box-shadow:
  0 8px 32px rgba(0, 0, 0, 0.08),
  0 4px 16px rgba(0, 0, 0, 0.04),
  inset 0 1px 0 rgba(255, 255, 255, 0.5);
border: 1px solid hsl(var(--border));
backdrop-filter: blur(8px);
```

**Purpose**: Creates depth and premium feel without being overwhelming

### Button Component (Velvet Button)

**Style**: Gradient background, shadow, hover lift effect

```css
background: linear-gradient(
  145deg,
  hsl(var(--primary)) 0%,
  hsl(35 50% 25%) 100%
);
box-shadow:
  0 4px 16px rgba(0, 0, 0, 0.15),
  0 2px 8px rgba(0, 0, 0, 0.1),
  inset 0 1px 0 rgba(255, 255, 255, 0.2);
transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
```

**Hover**: `transform: translateY(-2px)` with enhanced shadow
**Mobile**: Reduced elevation (-1px instead of -2px)

### Text Styling (Velvet Text)

**Effect**: Gradient text overlay with transparency

```css
background: linear-gradient(
  135deg,
  hsl(var(--foreground)) 0%,
  hsl(25 20% 25%) 100%
);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
background-clip: text;
```

**Purpose**: Adds visual interest to headings without color clutter

---

## Responsive Design Strategy

### Breakpoints

- **Mobile**: 0px - 639px (single column, full-width)
- **Tablet**: 640px - 1023px (2 column, optimized spacing)
- **Desktop**: 1024px+ (3+ columns, expanded layouts)
- **Large Desktop**: 1280px+ (max-width constraints)

### Mobile-First Approach

1. Base styles designed for mobile (375px width)
2. Progressive enhancement for larger screens
3. Touch targets: minimum 44px × 44px
4. Safe area support for notched devices

### Key Mobile Optimizations

1. **Text Scaling**: `font-size: clamp()` for fluid typography
2. **Spacing**: `margin/padding: clamp()` for responsive whitespace
3. **Grid System**: `responsive-grid` utility (1fr mobile, auto-fit desktop)
4. **Flex Wrapping**: `responsive-flex` maintains alignment on all sizes
5. **Table Scrolling**: Horizontal scroll with `-webkit-overflow-scrolling: touch`

---

## Accessibility Features

### Color Contrast

- **Text on Background**: 7.5:1 ratio (WCAG AAA standard)
- **Interactive Elements**: 4.5:1 minimum
- **High Contrast Mode**: Enhanced borders and solid backgrounds when enabled

### Motion & Animation

- **Respects prefers-reduced-motion**: All animations disabled for users with motion sensitivity
- **No auto-playing**: Animations only trigger on interaction
- **Focus Indicators**: 2px outline in primary color with 2px offset

### Touch & Interaction

- **Min Touch Target**: 44×44px (Apple Human Interface Guidelines)
- **Button State**: Visual feedback on hover, active, and disabled states
- **Form Labels**: Associated with inputs for screen reader accessibility

---

## Performance Considerations

### CSS Optimization

1. **Critical CSS**: Inline critical styles in HTML head
2. **CSS Splitting**: Separated utility/component styles
3. **Minification**: Automatic in production build
4. **Unused CSS Removal**: Tailwind's purge in build process

### Image Optimization

1. **Responsive Images**: Use `srcset` for multiple resolutions
2. **Modern Formats**: WebP with PNG fallback
3. **Lazy Loading**: Deferred loading for below-fold images
4. **SVG Icons**: Lightweight, scalable Lucide React icons

### Animation Performance

1. **GPU Acceleration**: `will-change` and `transform-gpu`
2. **Reduced Durations on Mobile**: Faster animations consume less battery
3. **Selective Animations**: Only animate truly necessary elements
4. **Paint Prevention**: Use `transform` and `opacity` only (not `margin`, `width`, etc.)

---

## Design Tokens Summary

```typescript
// Core Colors
--primary: 40° 45% 35%        // Brown primary
--background: 45° 100% 96%    // Cream background
--accent: 38° 35% 88%         // Light accent
--luxury-gold: #D4AF37        // Premium highlight
--luxury-bronze: #CD7F32      // Secondary accent

// Spacing (8px base)
0.5rem (4px), 1rem (8px), 1.5rem (12px), 2rem (16px), 4rem (32px)

// Border Radius
0.75rem (12px default)

// Shadows
Small: 0 2px 8px rgba(0,0,0,0.08)
Medium: 0 4px 16px rgba(0,0,0,0.15)
Large: 0 8px 32px rgba(0,0,0,0.2)

// Z-Index Hierarchy
Header: 50 | Mobile Menu: 40 | Modals: 40 | Tooltips: 40 | Default: 0
```

---

## Design System Evolution

This design system is built for:

- **Premium Travel Agency**: Professional, trustworthy aesthetic
- **Global Audience**: Warm colors work across cultures
- **Accessibility**: High contrast, clear hierarchy
- **Performance**: Optimized animations and efficient layouts
- **Scalability**: Token-based system for easy updates

For future updates, maintain these principles while evolving individual components based on user feedback and performance metrics.

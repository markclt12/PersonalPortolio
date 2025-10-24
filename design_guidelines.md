# Portfolio Design Guidelines - Compacted

## Core Principles
Professional sophistication over flashy effects. Progressive disclosure through scroll-triggered animations. Content hierarchy guides narrative while demonstrating technical skill.

---

## Typography

**Fonts:**
- Primary: Inter (headings, UI)
- Code: JetBrains Mono (technical content)
- Body: System font stack

**Scale:**
- Hero: `text-6xl`-`text-8xl`, `font-bold`
- Sections: `text-4xl`-`text-5xl`, `font-semibold`
- Subsections: `text-2xl`-`text-3xl`, `font-semibold`
- Body: `text-base`-`text-lg`, `font-normal`
- Meta: `text-sm`, `font-medium`
- Labels: `text-xs uppercase tracking-wide`

**Rules:** Line-height 1.5-1.6, letter-spacing -0.02em for large headings

---

## Layout & Spacing

**Spacing Scale:** `4, 6, 8, 12, 16, 20, 24`
- Micro (related elements): `space-y-4`, `gap-4`
- Components: `p-6`, `p-8`
- Sections: `py-16`, `py-20`, `py-24`
- Container: `px-6` (mobile), `px-12` (tablet), `px-16` (desktop)

**Grid:**
- Container: `max-w-7xl mx-auto`
- 2-col: `grid-cols-1 md:grid-cols-2 gap-8`-`gap-12`
- 3-col: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`-`gap-8`

**Breakpoints:** Mobile-first, md:768px, lg:1024px, xl:1280px

---

## Sections

### 1. Hero (`min-h-screen`)
- Centered `max-w-4xl`
- Name: Staggered character animation (0.05s delay)
- Title: Fade-up with overshoot
- Contact links: Icon + text, cascade from bottom (0.1s stagger)
- Scroll indicator with bounce
- Background: Full-screen image with overlay OR gradient mesh with grid

### 2. About
- 2-col: Left (40%) heading, Right (60%) content
- Summary: `max-w-prose`
- Stats row: Count-up animation
- Highlights: Animated bullets with icons

### 3. Experience
- Vertical timeline with connecting line (progressive reveal)
- Cards: Glassmorphism, alternate slide left/right
- Content: Company/role, date, bullets (cascade fade), tech badges

### 4. Projects
- Staggered grid layout
- Cards: Screenshot (16:9), title, description, tech icons, links
- Hover: Image zoom (1.05), card lift (`translateY(-8px)`), overlay reveal
- Images: bestoutfitstoday.com, tnuchamu.org in desktop mockups

### 5. Technical Skills
- Categories: Frontend, Backend, Databases, Tools
- 2-col grid (stack mobile)
- Display: Progress bars with fill animation OR icon grid
- Hover: Individual skill highlight

### 6. Soft Skills
- 2-3 col icon + text cards
- Hover: Subtle 3D tilt

### 7. Education
- University card + certification grid
- Timeline for educational journey
- Hover reveals details

### 8. Contact (Footer)
- Centered `max-w-2xl`
- Interactive cards: Email (copy function), phone (click-to-call), social links
- Gradient/pattern background

---

## Navigation

**Fixed Nav:**
- Sticky with `backdrop-blur`
- Logo left, links right
- Active indicator (underline/pill)
- Mobile: Hamburger with slide-in
- Height: `h-16`-`h-20`

**Animation:** Fade on scroll, shrink for compactness

---

## Animations (Framer Motion)

### Scroll Triggers
**Section Reveals:**
- Fade + slide up (`translateY: 30px → 0`)
- Trigger: 20% in viewport
- Duration: 0.6-0.8s ease-out

**Specific Animations:**
- Timeline: Draw top-to-bottom
- Projects: Stagger 0.15s, scale 0.9→1
- Skills: Progress fill from 0
- Images: Subtle parallax

### Hover States
**Cards:**
- `translateY(-8px)`, shadow expand, scale 1.02
- Duration: 0.3s ease-out

**Buttons/Links:**
- Scale 1.05, gradient shift, icon shift right

**Projects:**
- Image scale 1.05, overlay fade, tech pills highlight

**Background:**
- Gradient loop (10-15s), optional floating shapes

---

## Components

### Core
**Card:** `p-6`-`p-8`, `rounded-xl`-`rounded-2xl`, glassmorphism, multi-layer shadow

**Button Sizes:**
- sm: `text-sm px-4 py-2`
- md: `text-base px-6 py-3`
- lg: `text-lg px-8 py-4`

**Variants:** Primary (solid), Secondary (outline), Ghost (text + underline)

**Badge/Pill:** `px-3 py-1`, `text-xs`-`text-sm`, rounded capsule

**Timeline:** Vertical line, circle nodes, branching cards

**Progress:** `h-2`, rounded, animated fill

### Navigation
**NavBar:** Blur backdrop, hover underline, smooth transitions

**NavLink:** `text-sm`-`text-base`, active state visual

---

## Accessibility (WCAG AA)

- Focus states: Visible outline on all interactive elements
- Semantic HTML: `<nav>`, `<section>`, `<article>`
- ARIA labels for icon-only buttons
- Keyboard navigation support
- Color contrast meets AA minimum
- Alt text for all images
- Reduced motion media query to disable animations
- Form labels and error states

---

## Performance

- Lazy load below-fold images
- Intersection Observer (trigger once)
- Debounce scroll events
- CSS transforms for GPU acceleration
- Preload hero image + critical fonts
- SVG icons preferred
- Minimize bundle size

---

## Color System
Use Tailwind defaults with:
- Glassmorphism: Semi-transparent backgrounds with `backdrop-blur`
- Gradients for hero/backgrounds
- Professional palette (primary accent color from existing brand if available)
- Consistent shadow depth system

---

## Images Required

1. **Hero Background:** Developer workspace/abstract geometric pattern/gradient mesh with grid
2. **Project Screenshots:** bestoutfitstoday.com, tnuchamu.org (16:9, desktop mockups)
3. **Icons:** Heroicons/Font Awesome for skills, contacts, timeline nodes

**Placement:** Hero full-screen, projects in cards, icons inline

---

**Implementation Note:** Every animation demonstrates technical capability while maintaining professional restraint. Intentional, polished interactions that impress on first view yet remain comfortable for extended browsing.
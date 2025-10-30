# Design Guidelines: Interactive CV/Portfolio Website

## Design Approach
**Reference-Based Strategy**: Drawing inspiration from modern portfolio platforms (Awwwards, Dribbble featured portfolios, Framer templates) with emphasis on creative personal branding and professional polish. This portfolio requires a balance of personality and professionalism to impress recruiters while showcasing technical capabilities.

## Typography System
- **Primary Font**: Google Fonts - "Inter" or "Poppins" for clean, modern readability
- **Accent Font**: "Space Grotesk" or "DM Sans" for headings and impact
- **Hierarchy**:
  - Hero Name: 3xl-5xl (text-5xl lg:text-6xl xl:text-7xl)
  - Section Headings: 2xl-4xl (text-3xl lg:text-4xl)
  - Subheadings: xl-2xl (text-xl lg:text-2xl)
  - Body Text: base-lg (text-base lg:text-lg)
  - Captions/Labels: sm (text-sm)

## Layout System
**Spacing Units**: Use Tailwind units of 4, 6, 8, 12, 16, 20, and 24 for consistent rhythm
- Section padding: py-16 md:py-24 lg:py-32
- Component spacing: gap-6 to gap-12
- Container max-width: max-w-7xl with px-6 md:px-12
- Content areas: max-w-4xl for text-heavy sections

## Section-Specific Design

### Home/Hero Section
- Full viewport height (min-h-screen) with centered content
- Large professional profile photo (rounded-full, w-48 md:w-64 lg:w-80) with subtle shadow
- Animated entrance: Staggered fade-in for name, tagline, and intro paragraph
- CTA buttons (View Projects, Contact Me) with glass-morphism effect (backdrop-blur)
- Floating scroll indicator at bottom
- **Hero Image**: Large professional headshot, centered and prominent

### About Section
- Two-column layout on desktop (grid-cols-1 lg:grid-cols-2)
- Left: Detailed text content with education timeline
- Right: Visual interest cards for interests/goals with icons
- Timeline component for education with connecting lines and date markers
- Use card components (rounded-2xl, shadow-lg, p-6 to p-8)

### Skills Section
- Multi-column grid for skill categories (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Each skill card contains:
  - Icon from Heroicons at top
  - Skill name (font-semibold, text-lg)
  - Animated progress bar (h-2, rounded-full, transition on scroll)
  - Proficiency percentage
- Stagger animation on scroll-into-view
- Group by categories: Frontend, Backend, Tools, Soft Skills

### Projects Section
- Featured project hero card (full-width, large image, overlay text)
- Grid layout for additional projects (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Project cards include:
  - Screenshot/preview image (aspect-ratio-video, rounded-lg)
  - Project title (text-xl, font-bold)
  - Tech stack badges (inline-flex, gap-2, rounded-full pills)
  - Brief description (3-4 lines)
  - CTA links (Live Demo, GitHub) with icon buttons
- Hover effect: subtle scale transform and shadow increase

### Achievements/Certifications Section
- Masonry-style or bento grid layout for visual interest
- Certificate cards with:
  - Badge/icon representation
  - Title and issuing organization
  - Date earned
  - Optional credential link
- Mix card sizes for hierarchy (some span-2 for featured achievements)
- Subtle border glow effect on hover

### Contact Section
- Split layout (grid-cols-1 lg:grid-cols-2)
- Left: Contact form with floating labels
  - Input fields: Name, Email, Subject, Message
  - Modern form design (border-2, focus:ring-4, rounded-lg)
  - Submit button with loading state animation
- Right: Contact information and social links
  - Email, phone with icons
  - Large social media buttons (LinkedIn, GitHub, Instagram) as icon cards
  - Optional: Embedded location map placeholder
- Social buttons: Large clickable cards (p-6, hover:scale-105 transition)

### Suvidha Foundation Attribution
- Elegant footer bar (py-6, border-t)
- Centered text with subtle emphasis
- Include foundation logo if available
- Additional footer links: Privacy, Terms (optional but professional)

## Component Library

### Navigation
- Sticky header with backdrop blur (sticky top-0 backdrop-blur-md)
- Logo/name on left, navigation links on right
- Mobile: Hamburger menu with smooth slide-in drawer
- Active section indicator with underline animation

### Buttons
- Primary: Solid with rounded-lg, px-8 py-3, font-semibold
- Secondary: Outlined with border-2
- Glass-morphism for hero CTAs (backdrop-blur-md, bg-white/20)
- Icon buttons: Circular (rounded-full, p-3)
- All buttons: transition-all duration-300, hover:scale-105

### Cards
- Base: rounded-2xl, shadow-lg, p-6 to p-8
- Hover: shadow-2xl, subtle translate-y transform
- Border variants for different sections
- Gradient borders for featured items

### Icons
- Use Heroicons (CDN) consistently throughout
- Icon sizes: w-6 h-6 for inline, w-12 h-12 for feature icons
- Social media: w-8 h-8 minimum for touch targets

### Forms
- Floating label pattern
- Input groups with icons
- Validation states (focus rings, error borders)
- Smooth transitions on focus

## Animation Strategy
- **Page Load**: Staggered fade-in for hero elements (delay-100, delay-200, delay-300)
- **Scroll Animations**: Fade-up on scroll for section content (use Intersection Observer)
- **Micro-interactions**:
  - Button hover: scale-105, shadow increase
  - Card hover: translate-y-2, shadow-2xl
  - Skill bars: width animation on scroll
  - Social icons: bounce or rotate on hover
- **Navigation**: Smooth scroll behavior
- Keep animations subtle and purposeful - duration-300 to duration-500

## Responsive Breakpoints
- Mobile: Base styles (< 768px)
- Tablet: md: (768px+)
- Desktop: lg: (1024px+)
- Large Desktop: xl: (1280px+)

## Images
- **Hero Section**: Professional headshot (large, centered, rounded-full)
- **Projects Section**: Project screenshots/mockups for each project card
- **About Section**: Optional secondary photo or illustration
- All images: Optimize for web, lazy loading, aspect-ratio utilities

## Accessibility
- Semantic HTML structure (header, nav, main, section, footer)
- ARIA labels for icon buttons and navigation
- Focus visible states on all interactive elements
- Sufficient contrast ratios for text
- Alt text for all images

This portfolio should feel modern, professional, and memorable - balancing creativity with readability to impress recruiters while demonstrating technical skill through polished execution.
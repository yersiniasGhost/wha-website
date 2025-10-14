# Build Whitehorse Analytics Portfolio Website

## Project Overview
Create a modern, dark-themed portfolio website for Whitehorse Analytics LLC showcasing data science and AI consulting work. The site should have a clean, developer-focused aesthetic with a professional feel.

## Technology Requirements
- **Pure HTML/CSS/JavaScript** (no backend framework needed)
- **Bootstrap 5.3** via CDN for responsive layout
- **Google Fonts:** Inter (body text) and JetBrains Mono (code/headings)
- **Mobile-first responsive design**

## Design System

### Color Palette
```css
--bg-primary: #1a1a1a (dark charcoal background)
--bg-secondary: #2d2d2d (card backgrounds)
--accent: #00d4ff (cyan for highlights/CTAs)
--text-primary: #f8f9fa (off-white text)
--text-secondary: #adb5bd (muted text)
--border: #404040 (subtle borders)
```

### Typography
- **Body:** Inter (400, 500, 600, 700)
- **Headings/Code:** JetBrains Mono (400, 500, 600, 700)
- All headings should use cyan color (#00d4ff)

## Site Structure

Create the following files:
```
/
├── index.html          # Home page
├── about.html          # About page  
├── contact.html        # Contact page
├── css/
│   └── styles.css      # Custom styles
├── js/
│   └── main.js         # JavaScript for interactions
└── images/
    └── (placeholder folder for future images)
```

## Page 1: Home (index.html)

### Structure
1. **Navigation Bar** (sticky, dark background)
   - Logo/brand: "Whitehorse Analytics"
   - Links: Home | About | Projects | Contact
   - Mobile: hamburger menu

2. **Hero Section** (80vh height)
   - Terminal-style window with typewriter animation
   - Display these lines with typing effect:
```
     > whitehorse-analytics --init
     > Loading AI solutions...
     > --expertise: [data-science, machine-learning, analytics]
     > --industries: [energy, fintech, solar]
     > Ready to solve real problems.
```
   - Blinking cursor animation
   - Two CTA buttons below terminal:
     - "View Our Work" (cyan filled button)
     - "Contact Us" (cyan outlined button)

3. **Projects Section** (id="projects")
   - Section heading: "Projects & Case Studies"
   - Bootstrap tabs with 5 categories:
     - Forecasting
     - Optimization
     - Analysis
     - AI/ML
     - Other
   - Grid layout (2 columns on desktop, 1 on mobile)
   - Each project card contains:
     - Project title (JetBrains Mono, cyan)
     - Industry badge (small, cyan border)
     - Metrics section (before/after/impact) with placeholder text
     - Brief description (2-3 sentences) - use Lorem ipsum
     - Tech stack badges (Python, TensorFlow, AWS, etc.)
     - "Learn More ↓" button that expands methodology
     - Hidden methodology section (accordion style)
   
   **Create 2 placeholder projects per tab** with Lorem ipsum content

4. **Footer**
   - Quick links (Home, About, Projects, Contact)
   - Copyright: "© 2024 Whitehorse Analytics LLC"

## Page 2: About (about.html)

### Structure
1. **Same Navigation** (reuse from index.html)

2. **Hero/Opening Section**
   - Large heading: "We Don't Just Use AI — We Build It"
   - Subheading about technical depth (use placeholder text)

3. **What We Do** (3-column grid, stack on mobile)
   - Column 1: Data Science & Analytics (with icon or emoji)
   - Column 2: Machine Learning Solutions
   - Column 3: Real Business Results
   - Each with short description (placeholder)

4. **Technical Capabilities**
   - Section with 3 subsections:
     - **Languages:** Python, R, JavaScript, SQL, Java (as badges)
     - **Frameworks:** TensorFlow, PyTorch, scikit-learn, Pandas (as badges)
     - **Cloud:** AWS, Azure, GCP, Docker (as badges)

5. **Industries Served**
   - Simple list or cards:
     - Energy & Utilities
     - Financial Technology
     - Solar & Renewable Energy
     - [Other placeholder]

6. **Team Section**
   - 2-column grid (1 column on mobile)
   - Team Member 1:
     - Circular placeholder for photo (400x400px gray circle with initials "LF")
     - Name: "Loran Friedrich"
     - Bio: Lorem ipsum placeholder (3-4 sentences)
   - Team Member 2:
     - Circular placeholder for photo (400x400px gray circle with initials "DW")
     - Name: "Daniel Warner"
     - Bio: Lorem ipsum placeholder (3-4 sentences)

7. **Same Footer**

## Page 3: Contact (contact.html)

### Structure
1. **Same Navigation**

2. **Contact Section** (centered, max-width 600px)
   - Heading: "Let's Discuss Your Project"
   - Display contact information:
     - Email: info@whitehorse-analytics.com (clickable mailto:)
     - Placeholder phone: (555) 123-4567
     - LinkedIn links for Loran and Daniel (placeholder URLs)
   - Optional: Simple contact form with fields:
     - Name
     - Email
     - Message
     - Submit button (cyan)

3. **Same Footer**

## CSS Requirements (styles.css)

### Must Include:
- CSS custom properties (variables) for the color system
- Dark background (#1a1a1a) for body
- All Bootstrap overrides for dark theme
- Sticky navigation with transparency/blur effect
- Card hover effects (lift + cyan glow)
- Smooth transitions on all interactive elements
- Responsive grid layouts
- Button styles (primary filled, secondary outlined)
- Badge/tag styles for tech stack
- Terminal window styling
- Typewriter cursor blink animation

### Key Styles:
```css
/* Project cards should lift on hover */
.project-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 212, 255, 0.2);
}

/* Terminal cursor blink */
@keyframes blink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}
```

## JavaScript Requirements (main.js)

### Must Include:
1. **Terminal Typewriter Effect**
   - Type each line character by character
   - Pause between lines
   - Show blinking cursor
   - Start animation on page load

2. **Project Card Accordion**
   - Toggle methodology section visibility
   - Change button text (Learn More ↓ / Show Less ↑)
   - Smooth expand/collapse animation

3. **Navigation Active State**
   - Highlight current page in nav

## Design Guidelines
- **Generous white space** - don't cram content
- **Professional and trustworthy** - clean layouts
- **Developer-focused** - use monospace fonts for technical elements
- **Cutting-edge feel** - modern animations and interactions
- **Mobile-first** - ensure everything works on mobile

## Accessibility
- Semantic HTML (nav, main, section, article, footer)
- Alt text for images (when added)
- Proper heading hierarchy (h1 → h2 → h3)
- Keyboard navigable
- Sufficient color contrast (cyan on dark passes WCAG AA)
- Focus indicators on interactive elements

## Implementation Notes
- Use Bootstrap 5.3 CDN (CSS and JS bundle)
- Use Google Fonts CDN for Inter and JetBrains Mono
- Keep JavaScript vanilla (no jQuery or other libraries needed)
- Make the terminal animation smooth and professional
- All placeholder content should be clearly Lorem ipsum or [PLACEHOLDER]

## What NOT to Include (yet)
- No actual project data (use placeholders)
- No real team photos (use gray circles with initials)
- No backend or form processing (mailto: links are fine)
- No database or CMS
- No complex build tools

## Success Criteria
- Clean, modern dark theme
- Fully responsive (mobile, tablet, desktop)
- Smooth terminal typing animation on hero
- Working project tabs and accordion
- Professional, developer-focused aesthetic
- Fast loading (minimal dependencies)
- Ready for content to be swapped in later

Start with the base HTML structure and navigation, then build out the hero section with terminal animation. Once those are working, move on to the projects section and other pages.
```

---

**How to use this with Claude Code:**

1. Save this as `claude-code-prompt.md` in your project folder
2. Save the other markdown files (`project-spec.md`, `content-placeholders.md`, `components.md`, `styles-guide.md`) in a `docs/` folder
3. Open your project in your IDE with Claude Code
4. Reference this prompt file and ask Claude Code to start building

**Example command to Claude Code:**
```
"Read the claude-code-prompt.md file and begin building the Whitehorse Analytics website. Start with creating the basic file structure, then build the index.html with navigation and hero section."
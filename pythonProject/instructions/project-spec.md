# Whitehorse Analytics Website Specification

## Project Type
Static website (simple HTML/CSS/JS with Bootstrap)

## Technology Stack
- **HTML5** with semantic markup
- **Bootstrap 5.3** (CDN)
- **Vanilla JavaScript** for interactions
- **Google Fonts:** Inter + JetBrains Mono
- **Deployment:** GitHub Pages, Netlify, or Vercel

## Design System

### Colors
- Background: `#1a1a1a` (dark charcoal)
- Accent: `#00d4ff` (cyan)
- Text: `#f8f9fa` (off-white)
- Cards: `#2d2d2d` (lighter charcoal)

### Fonts
- Body: Inter (Google Fonts)
- Code/Headings: JetBrains Mono (Google Fonts)

### Style
- Dark mode professional
- Clean, structured layouts
- Developer-focused aesthetic
- Generous white space

## Site Structure
```
/
├── index.html          # Home with hero + projects
├── about.html          # About page
├── contact.html        # Contact page
├── css/
│   └── styles.css      # Custom styles
├── js/
│   └── main.js         # Interactions
└── images/
    └── [team photos, logos]
```

## Pages

### 1. Home (index.html)
- Navigation bar (sticky)
- Hero section with terminal animation
- Projects section (tabbed)
- Footer

### 2. About (about.html)
- Navigation bar
- Company overview
- Technical capabilities
- Industries served
- Team section (Loran Friedrich, Daniel Warner)
- Footer

### 3. Contact (contact.html)
- Navigation bar
- Contact information or form
- Footer

## Key Features

### Terminal Animation (Hero)
Typewriter effect displaying:
```
> whitehorse-analytics --init
> Loading AI solutions...
> --expertise: [data-science, machine-learning, analytics]
> --industries: [energy, fintech, solar]
> Ready to solve real problems.
```

### Project Tabs
- Forecasting
- Optimization
- Analysis
- AI/ML
- Other

### Project Cards
Each card includes:
- Project title
- Industry badge
- Before/After metrics (flexible format)
- Tech stack tags
- Brief description
- "Learn More" button → expands methodology

## Responsive Design
- Mobile-first approach
- Bootstrap grid system
- Breakpoints: 576px, 768px, 992px, 1200px
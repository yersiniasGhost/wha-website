# CSS Styles Guide

## Base Styles
```css
/* Import Fonts */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');

/* CSS Variables */
:root {
  --bg-primary: #1a1a1a;
  --bg-secondary: #2d2d2d;
  --accent: #00d4ff;
  --text-primary: #f8f9fa;
  --text-secondary: #adb5bd;
  --border: #404040;
  
  --font-body: 'Inter', sans-serif;
  --font-code: 'JetBrains Mono', monospace;
}

/* Base */
body {
  background: var(--bg-primary);
  color: var(--text-primary);
  font-family: var(--font-body);
  line-height: 1.6;
  margin: 0;
  padding: 0;
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-code);
  color: var(--accent);
}

a {
  color: var(--accent);
  text-decoration: none;
  transition: all 0.3s ease;
}

a:hover {
  color: #00b8e6;
}
```

## Component Styles

### Navigation
```css
.navbar {
  background: rgba(26, 26, 26, 0.95) !important;
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
}

.navbar-brand {
  font-family: var(--font-code);
  color: var(--accent) !important;
  font-weight: 700;
  font-size: 1.25rem;
}

.nav-link {
  color: var(--text-secondary) !important;
  font-weight: 500;
  transition: color 0.3s ease;
}

.nav-link:hover,
.nav-link.active {
  color: var(--accent) !important;
}
```

### Hero Section
```css
.hero {
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
}

.terminal-window {
  background: #0d0d0d;
  border: 1px solid var(--accent);
  border-radius: 8px;
  padding: 24px;
  font-family: var(--font-code);
  color: var(--accent);
  max-width: 700px;
  margin: 0 auto 40px;
  box-shadow: 0 8px 32px rgba(0, 212, 255, 0.15);
}

.terminal-line {
  margin-bottom: 8px;
}

.cursor {
  display: inline-block;
  width: 10px;
  height: 20px;
  background: var(--accent);
  animation: blink 530ms infinite;
}

@keyframes blink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}

.hero-buttons {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-primary {
  background: var(--accent);
  color: var(--bg-primary);
  padding: 14px 32px;
  border-radius: 4px;
  font-weight: 600;
  border: none;
}

.btn-primary:hover {
  background: #00b8e6;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 212, 255, 0.4);
}

.btn-secondary {
  background: transparent;
  border: 2px solid var(--accent);
  color: var(--accent);
  padding: 12px 32px;
  border-radius: 4px;
  font-weight: 600;
}

.btn-secondary:hover {
  background: rgba(0, 212, 255, 0.1);
  border-color: #00b8e6;
}
```

### Projects Section
```css
.projects-section {
  padding: 80px 20px;
}

.projects-section h2 {
  text-align: center;
  margin-bottom: 40px;
  font-size: 2.5rem;
}

/* Bootstrap Tab Overrides */
.nav-tabs {
  border-bottom: 2px solid var(--border);
  margin-bottom: 32px;
}

.nav-tabs .nav-link {
  color: var(--text-secondary);
  border: none;
  padding: 12px 24px;
  font-weight: 500;
}

.nav-tabs .nav-link:hover {
  color: var(--accent);
  border-bottom: 2px solid var(--accent);
}

.nav-tabs .nav-link.active {
  color: var(--accent);
  background: transparent;
  border-bottom: 2px solid var(--accent);
}

/* Project Grid */
.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 32px;
}

/* Project Cards */
.project-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 24px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.project-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 212, 255, 0.2);
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
}

.project-header h3 {
  font-size: 1.25rem;
  margin: 0;
}

.industry-badge {
  background: rgba(0, 212, 255, 0.1);
  color: var(--accent);
  border: 1px solid rgba(0, 212, 255, 0.3);
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 0.75rem;
}

.project-metrics {
  margin: 16px 0;
  padding: 16px;
  background: rgba(0, 212, 255, 0.05);
  border-left: 3px solid var(--accent);
  border-radius: 4px;
}

.project-description {
  color: var(--text-secondary);
  margin: 16px 0;
}

.tech-stack {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 16px 0;
}

.tech-badge {
  background: rgba(0, 212, 255, 0.05);
  color: var(--text-secondary);
  border: 1px solid var(--border);
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 0.75rem;
  font-family: var(--font-code);
}

.learn-more-btn {
  width: 100%;
  background: transparent;
  border: 1px solid var(--accent);
  color: var(--accent);
  padding: 10px;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 16px;
}

.learn-more-btn:hover,
.learn-more-btn.active {
  background: rgba(0, 212, 255, 0.1);
}

.methodology-content {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
  color: var(--text-secondary);
}

.methodology-content h4 {
  color: var(--accent);
  font-size: 1rem;
  margin-bottom: 12px;
}
```

### Footer
```css
.footer {
  background: var(--bg-secondary);
  border-top: 1px solid var(--border);
  padding: 40px 20px;
  margin-top: 80px;
  text-align: center;
}

.footer-links {
  display: flex;
  justify-content: center;
  gap: 24px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.footer-links a {
  color: var(--text-secondary);
  font-weight: 500;
}

.footer-links a:hover {
  color: var(--accent);
}

.copyright {
  color: var(--text-secondary);
  font-size: 0.875rem;
  margin: 0;
}
```

## Responsive Adjustments
```css
@media (max-width: 768px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
  
  .hero-buttons {
    flex-direction: column;
    width: 100%;
  }
  
  .btn-primary,
  .btn-secondary {
    width: 100%;
  }
}
```
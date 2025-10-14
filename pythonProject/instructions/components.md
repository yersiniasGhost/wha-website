# Component Specifications

## Navigation Bar

### Requirements
- Sticky to top on scroll
- Dark background (#1a1a1a) with slight transparency
- Logo/brand name: "Whitehorse Analytics"
- Links: Home | About | Projects | Contact
- Active page highlighted in cyan
- Mobile: Collapse to hamburger menu

### HTML Structure
```html
<nav class="navbar navbar-expand-lg navbar-dark sticky-top">
  <div class="container">
    <a class="navbar-brand" href="index.html">Whitehorse Analytics</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
        <li class="nav-item"><a class="nav-link" href="about.html">About</a></li>
        <li class="nav-item"><a class="nav-link" href="#projects">Projects</a></li>
        <li class="nav-item"><a class="nav-link" href="contact.html">Contact</a></li>
      </ul>
    </div>
  </div>
</nav>
```

---

## Hero Section

### Requirements
- Full viewport height or 80vh
- Terminal-style typewriter animation
- Two CTA buttons below terminal
- Dark background with cyan text

### HTML Structure
```html
<section class="hero">
  <div class="container">
    <div class="terminal-window">
      <div id="terminal-content">
        <!-- Text appears via JavaScript -->
      </div>
    </div>
    <div class="hero-buttons">
      <a href="#projects" class="btn btn-primary">View Our Work</a>
      <a href="contact.html" class="btn btn-secondary">Contact Us</a>
    </div>
  </div>
</section>
```

### JavaScript Terminal Animation
```javascript
const terminalLines = [
  '> whitehorse-analytics --init',
  '> Loading AI solutions...',
  '> --expertise: [data-science, machine-learning, analytics]',
  '> --industries: [energy, fintech, solar]',
  '> Ready to solve real problems.'
];

// [IMPLEMENT TYPEWRITER EFFECT HERE]
// Placeholder: Use simple typing animation
```

---

## Projects Section

### Requirements
- Bootstrap tabs for categories
- Grid of project cards (2 columns on desktop)
- Each card expandable for methodology
- Dark cards with cyan accents

### HTML Structure
```html
<section id="projects" class="projects-section">
  <div class="container">
    <h2>Projects & Case Studies</h2>
    
    <!-- Tabs -->
    <ul class="nav nav-tabs" role="tablist">
      <li class="nav-item">
        <button class="nav-link active" data-bs-toggle="tab" data-bs-target="#forecasting">Forecasting</button>
      </li>
      <li class="nav-item">
        <button class="nav-link" data-bs-toggle="tab" data-bs-target="#optimization">Optimization</button>
      </li>
      <li class="nav-item">
        <button class="nav-link" data-bs-toggle="tab" data-bs-target="#analysis">Analysis</button>
      </li>
      <li class="nav-item">
        <button class="nav-link" data-bs-toggle="tab" data-bs-target="#aiml">AI/ML</button>
      </li>
      <li class="nav-item">
        <button class="nav-link" data-bs-toggle="tab" data-bs-target="#other">Other</button>
      </li>
    </ul>
    
    <!-- Tab Content -->
    <div class="tab-content">
      <div class="tab-pane fade show active" id="forecasting">
        <div class="projects-grid">
          
          <!-- Project Card Template -->
          <div class="project-card">
            <div class="project-header">
              <h3>[PROJECT_TITLE]</h3>
              <span class="industry-badge">[PROJECT_INDUSTRY]</span>
            </div>
            
            <div class="project-metrics">
              <p><strong>Before:</strong> [METRICS_BEFORE]</p>
              <p><strong>After:</strong> [METRICS_AFTER]</p>
              <p><strong>Impact:</strong> [METRICS_IMPACT]</p>
            </div>
            
            <p class="project-description">
              [PROJECT_DESCRIPTION]
            </p>
            
            <div class="tech-stack">
              <span class="tech-badge">Python</span>
              <span class="tech-badge">TensorFlow</span>
              <span class="tech-badge">AWS</span>
              <!-- Add more tech badges as needed -->
            </div>
            
            <button class="learn-more-btn" onclick="toggleMethodology(this)">
              Learn More ↓
            </button>
            
            <div class="methodology-content" hidden>
              <h4>Methodology</h4>
              <p>[PROJECT_METHODOLOGY]</p>
            </div>
          </div>
          
          <!-- Repeat for more projects -->
          
        </div>
      </div>
      
      <!-- Repeat tab-pane for other categories -->
      
    </div>
  </div>
</section>
```

### JavaScript for Accordion
```javascript
function toggleMethodology(button) {
  const methodology = button.nextElementSibling;
  const isHidden = methodology.hidden;
  
  methodology.hidden = !isHidden;
  button.textContent = isHidden ? 'Show Less ↑' : 'Learn More ↓';
  button.classList.toggle('active');
}
```

---

## Footer

### HTML Structure
```html
<footer class="footer">
  <div class="container">
    <div class="footer-links">
      <a href="index.html">Home</a>
      <a href="about.html">About</a>
      <a href="#projects">Projects</a>
      <a href="contact.html">Contact</a>
    </div>
    <p class="copyright">
      © 2024 Whitehorse Analytics LLC. All rights reserved.
    </p>
  </div>
</footer>
```
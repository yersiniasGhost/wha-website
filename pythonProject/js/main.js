// Terminal Typewriter Animation
const terminalLines = [
    '> whitehorse-analytics --init',
    '> Loading AI solutions...',
    '> --expertise: [data-science, machine-learning, analytics]',
    '> --industries: [energy, fintech, solar]',
    '> Ready to solve real problems.'
];

let currentLineIndex = 0;
let currentCharIndex = 0;
let isTyping = false;

function typeWriter() {
    if (currentLineIndex < terminalLines.length) {
        const terminalContent = document.getElementById('terminal-content');

        // Create new line if starting a new line
        if (currentCharIndex === 0) {
            const lineDiv = document.createElement('div');
            lineDiv.className = 'terminal-line';
            lineDiv.id = `line-${currentLineIndex}`;
            terminalContent.appendChild(lineDiv);
        }

        const currentLine = document.getElementById(`line-${currentLineIndex}`);
        const fullText = terminalLines[currentLineIndex];

        if (currentCharIndex < fullText.length) {
            // Type one character
            currentLine.textContent = fullText.substring(0, currentCharIndex + 1);
            currentCharIndex++;

            // Random typing speed for more natural feel
            const typingSpeed = Math.random() * 50 + 30;
            setTimeout(typeWriter, typingSpeed);
        } else {
            // Line complete, move to next line after a pause
            currentCharIndex = 0;
            currentLineIndex++;

            if (currentLineIndex < terminalLines.length) {
                setTimeout(typeWriter, 400); // Pause between lines
            } else {
                // All lines complete, add blinking cursor
                addCursor();
            }
        }
    }
}

function addCursor() {
    const terminalContent = document.getElementById('terminal-content');
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    terminalContent.appendChild(cursor);
}

// Start terminal animation when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Small delay before starting animation
    setTimeout(typeWriter, 500);

    // Set active nav link based on current page
    setActiveNavLink();
});

// Toggle Methodology Section (Accordion)
function toggleMethodology(button) {
    const methodology = button.nextElementSibling;
    const isHidden = methodology.hidden;

    // Toggle visibility
    methodology.hidden = !isHidden;

    // Update button text and state
    button.textContent = isHidden ? 'Show Less ↑' : 'Learn More ↓';
    button.classList.toggle('active');

    // Smooth scroll to show expanded content
    if (isHidden) {
        setTimeout(() => {
            methodology.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
    }
}

// Set Active Navigation Link
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');

        // Handle both full page names and hash links
        if (linkPage === currentPage ||
            (currentPage === '' && linkPage === 'index.html') ||
            (currentPage === 'index.html' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');

            // Skip if it's just "#"
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();

                // Calculate offset for sticky navbar
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Add animation to project cards when they come into view
function observeProjectCards() {
    const cards = document.querySelectorAll('.project-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(20px)';

                setTimeout(() => {
                    entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    cards.forEach(card => observer.observe(card));
}

// Initialize card animations after a brief delay
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(observeProjectCards, 1000);
});

// Navbar background opacity on scroll
let lastScroll = 0;
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        navbar.style.background = 'rgba(26, 26, 26, 0.98)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(26, 26, 26, 0.95)';
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// Handle mobile menu close on link click
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Check if we're on mobile (collapse is visible)
            if (window.innerWidth < 992) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                    toggle: false
                });
                bsCollapse.hide();
            }
        });
    });
});

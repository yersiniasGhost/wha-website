// Terminal Typewriter Animation
const terminalLines = [
    '> whitehorse-analytics --init',
    '> Loading AI solutions...',
    '> Data Science That Delivers Results',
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

// Testimonials Carousel
let currentTestimonialIndex = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const totalTestimonials = testimonialCards.length;
let testimonialInterval;

function showTestimonial(index) {
    // Remove active class from all cards and dots
    testimonialCards.forEach(card => card.classList.remove('active'));
    document.querySelectorAll('.testimonial-dots .dot').forEach(dot => dot.classList.remove('active'));

    // Add active class to current card and dot
    if (testimonialCards[index]) {
        testimonialCards[index].classList.add('active');

        // Adjust container height to match active card
        const container = document.querySelector('.testimonials-container');
        if (container) {
            setTimeout(() => {
                const height = testimonialCards[index].offsetHeight;
                container.style.minHeight = height + 'px';
            }, 0);
        }
    }
    if (document.querySelectorAll('.testimonial-dots .dot')[index]) {
        document.querySelectorAll('.testimonial-dots .dot')[index].classList.add('active');
    }

    currentTestimonialIndex = index;
}

function goToTestimonial(index) {
    showTestimonial(index);
    // Reset auto-rotate timer
    clearInterval(testimonialInterval);
    startTestimonialAutoRotate();
}

function nextTestimonial() {
    const nextIndex = (currentTestimonialIndex + 1) % totalTestimonials;
    showTestimonial(nextIndex);
}

function startTestimonialAutoRotate() {
    // Auto-rotate testimonials every 6 seconds
    testimonialInterval = setInterval(nextTestimonial, 6000);
}

// Initialize testimonials carousel if it exists
document.addEventListener('DOMContentLoaded', function() {
    if (testimonialCards.length > 0) {
        // Set initial height based on active card
        const activeCard = document.querySelector('.testimonial-card.active');
        const container = document.querySelector('.testimonials-container');
        if (activeCard && container) {
            setTimeout(() => {
                container.style.minHeight = activeCard.offsetHeight + 'px';
            }, 100);
        }
        startTestimonialAutoRotate();
    }
});

// Animated Metric Counter
function animateValue(element, start, end, duration = 2000) {
    let startTimestamp = null;

    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);

        // Extract the numeric and non-numeric parts
        const text = element.textContent;
        const match = text.match(/(\D*)(\d+\.?\d*)(.*)$/);

        if (match) {
            const prefix = match[1];
            const suffix = match[3];
            const currentValue = Math.floor(progress * (end - start) + start);
            element.textContent = prefix + currentValue + suffix;
        }

        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };

    window.requestAnimationFrame(step);
}

// Observe metrics for animation on scroll
function observeMetrics() {
    const metricsElements = document.querySelectorAll('.project-metrics strong');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const text = entry.target.textContent;
                const match = text.match(/(\D*)(\d+)(.*)$/);

                if (match) {
                    const endValue = parseInt(match[2]);
                    animateValue(entry.target, 0, endValue);
                }

                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    });

    metricsElements.forEach(el => observer.observe(el));
}

// Initialize metrics animation after page load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(observeMetrics, 1500);
});

// Fix Bootstrap tab display on first interaction
document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('[data-bs-toggle="tab"]');

    tabButtons.forEach(button => {
        button.addEventListener('shown.bs.tab', function(e) {
            // Get the target tab pane
            const targetPane = document.querySelector(this.getAttribute('data-bs-target'));

            // Hide all other tab panes
            const allPanes = document.querySelectorAll('.tab-pane');
            allPanes.forEach(pane => {
                if (pane !== targetPane) {
                    pane.classList.remove('show', 'active');
                    pane.style.display = 'none';
                }
            });

            // Ensure target pane is visible
            if (targetPane) {
                targetPane.classList.add('show', 'active');
                targetPane.style.display = 'block';
            }
        });
    });

    // Ensure proper initial state - hide all non-active tabs
    const allPanes = document.querySelectorAll('.tab-pane');
    allPanes.forEach(pane => {
        if (!pane.classList.contains('active')) {
            pane.style.display = 'none';
        }
    });
});

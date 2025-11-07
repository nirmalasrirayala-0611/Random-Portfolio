//  / / DOM Elements
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const menuIcon = document.getElementById('menuIcon');
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');
const currentYearSpan = document.getElementById('currentYear');

// Set current year in footer
if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
}

// Navbar scroll effect
let lastScrollY = window.scrollY;

function handleNavbarScroll() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Throttled scroll handler for better performance
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

window.addEventListener('scroll', throttle(handleNavbarScroll, 16));

// Mobile menu toggle
let isMobileMenuOpen = false;

function toggleMobileMenu() {
    isMobileMenuOpen = !isMobileMenuOpen;
    
    if (isMobileMenuOpen) {
        mobileMenu.classList.add('show');
        mobileMenu.style.display = 'flex';
        menuIcon.className = 'fas fa-times';
    } else {
        mobileMenu.classList.remove('show');
        mobileMenu.style.display = 'none';
        menuIcon.className = 'fas fa-bars';
    }
}

mobileMenuBtn.addEventListener('click', toggleMobileMenu);

// Close mobile menu when clicking on nav links
const mobileNavLinks = mobileMenu.querySelectorAll('.nav-link');
mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (isMobileMenuOpen) {
            toggleMobileMenu();
        }
    });
});

// Smooth scroll to sections
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const offset = sectionId === 'home' ? 0 : 80; // Account for fixed navbar
        const targetPosition = section.offsetTop - offset;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
    
    // Close mobile menu if open
    if (isMobileMenuOpen) {
        toggleMobileMenu();
    }
}

// Make scrollToSection available globally
window.scrollToSection = scrollToSection;

// Active navigation link highlighting
function highlightActiveNavLink() {
    const sections = ['home', 'about', 'projects', 'contact'];
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(sectionId => {
        const section = document.getElementById(sectionId);
        if (section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = sectionId;
            }
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.textContent.toLowerCase() === currentSection) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', throttle(highlightActiveNavLink, 100));

// Form submission
function showToast() {
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 5000);
}

function handleFormSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // Basic validation
    if (!name || !email || !message) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // Simulate form submission (replace with actual API call)
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitButton.disabled = true;
    
    setTimeout(() => {
        // Reset form
        contactForm.reset();
        
        // Reset button
        submitButton.innerHTML = originalText;
        submitButton.disabled = false;
        
        // Show success toast
        showToast();
        
        // In a real application, you would send the data to your server
        console.log('Form submitted:', { name, email, message });
    }, 2000);
}

if (contactForm) {
    contactForm.addEventListener('submit', handleFormSubmit);
}

// Intersection Observer for animations
function createIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll(
        '.service-card, .project-card, .skill-tag, .contact-item'
    );
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });
}

// CSS for animate-in class
const animateInStyle = document.createElement('style');
animateInStyle.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(animateInStyle);

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    createIntersectionObserver();
    
    // Add staggered animation delays
    const serviceCards = document.querySelectorAll('.service-card');
    const projectCards = document.querySelectorAll('.project-card');
    const skillTags = document.querySelectorAll('.skill-tag');
    
    serviceCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
    
    projectCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.15}s`;
    });
    
    skillTags.forEach((tag, index) => {
        tag.style.transitionDelay = `${index * 0.05}s`;
    });
});

// Typing effect for hero subtitle (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Parallax effect for floating elements
function updateParallax() {
    const scrollY = window.scrollY;
    const floating1 = document.querySelector('.floating-1');
    const floating2 = document.querySelector('.floating-2');
    
    if (floating1) {
        floating1.style.transform = `translateY(${scrollY * 0.2}px) rotate(${scrollY * 0.1}deg)`;
    }
    
    if (floating2) {
        floating2.style.transform = `translateY(${scrollY * -0.15}px) rotate(${scrollY * -0.08}deg)`;
    }
}

window.addEventListener('scroll', throttle(updateParallax, 16));

// Keyboard navigation support
document.addEventListener('keydown', (event) => {
    // ESC key closes mobile menu
    if (event.key === 'Escape' && isMobileMenuOpen) {
        toggleMobileMenu();
    }
    
    // Arrow keys for section navigation (optional)
    if (event.ctrlKey || event.metaKey) {
        const sections = ['home', 'about', 'projects', 'contact'];
        const currentHash = window.location.hash.slice(1) || 'home';
        const currentIndex = sections.indexOf(currentHash);
        
        if (event.key === 'ArrowUp' && currentIndex > 0) {
            event.preventDefault();
            scrollToSection(sections[currentIndex - 1]);
        } else if (event.key === 'ArrowDown' && currentIndex < sections.length - 1) {
            event.preventDefault();
            scrollToSection(sections[currentIndex + 1]);
        }
    }
});

// Handle browser back/forward navigation
window.addEventListener('popstate', () => {
    const hash = window.location.hash.slice(1);
    if (hash) {
        scrollToSection(hash);
    }
});

// Update URL hash when scrolling (optional)
let isScrolling = false;
function updateHashOnScroll() {
    if (isScrolling) return;
    
    const sections = ['home', 'about', 'projects', 'contact'];
    const scrollPosition = window.scrollY + 100;
    
    for (const sectionId of sections) {
        const section = document.getElementById(sectionId);
        if (section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                if (window.location.hash !== `#${sectionId}`) {
                    history.replaceState(null, null, `#${sectionId}`);
                }
                break;
            }
        }
    }
}

// window.addEventListener('scroll', throttle(updateHashOnScroll, 200));

// Performance optimization: Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            img.style.transition = 'opacity 0.3s';
            imageObserver.observe(img);
        });
    }
}

// Add loaded class styles
const lazyImageStyle = document.createElement('style');
lazyImageStyle.textContent = `
    img {
        opacity: 0;
    }
    img.loaded {
        opacity: 1;
    }
`;
document.head.appendChild(lazyImageStyle);

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Error handling for images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', () => {
            img.style.display = 'none';
            console.warn(`Failed to load image: ${img.src}`);
        });
        
        img.addEventListener('load', () => {
            img.classList.add('loaded');
        });
    });
});

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Initial navbar state
    handleNavbarScroll();
    
    // Set initial hash if none exists
    if (!window.location.hash) {
        history.replaceState(null, null, '#home');
    }
    
    console.log('Portfolio website initialized successfully!');
});
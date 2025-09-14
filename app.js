// Portfolio Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all functionality
    initNavigation();
    initScrollAnimations();
    initTypingAnimation();
    initSkillBars();
    initContactForm();
    initScrollEffects();
    
    // Navigation functionality
    function initNavigation() {
        const navbar = document.querySelector('.navbar');
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('section[id]');
        
        // Smooth scrolling for navigation links
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
                
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                        toggle: false
                    });
                    bsCollapse.hide();
                }
            });
        });
        
        // Update active navigation link on scroll
        window.addEventListener('scroll', function() {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (pageYOffset >= sectionTop - 150) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + current) {
                    link.classList.add('active');
                }
            });
            
            // Add scrolled class to navbar
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
    
    // Scroll animations
    function initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Trigger skill bar animation
                    if (entry.target.classList.contains('skill-card')) {
                        animateSkillBar(entry.target);
                    }
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        const elementsToObserve = document.querySelectorAll(
            '.skill-card, .project-card, .contact-info-card, .education-card, .about-content'
        );
        
        elementsToObserve.forEach(element => {
            element.classList.add('fade-in');
            observer.observe(element);
        });
    }
    
    // Typing animation for hero section
    function initTypingAnimation() {
        const typingElement = document.querySelector('.typing-text');
        if (!typingElement) return;
        
        const words = [
            '3rd Year B.Tech Computer Science Student',
            'Passionate Developer',
            'Problem Solver',
            'Technology Enthusiast'
        ];
        
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;
        let isTypingActive = true;
        
        function typeText() {
            if (!isTypingActive) return;
            
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typingElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }
            
            if (!isDeleting && charIndex === currentWord.length) {
                setTimeout(() => {
                    isDeleting = true;
                }, 2000);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
            }
            
            setTimeout(typeText, typingSpeed);
        }
        
        // Start typing animation after a delay
        setTimeout(typeText, 1000);
        
        // Pause typing when user scrolls away from hero
        window.addEventListener('scroll', function() {
            const heroSection = document.querySelector('#home');
            const heroRect = heroSection.getBoundingClientRect();
            isTypingActive = heroRect.bottom > 0 && heroRect.top < window.innerHeight;
        });
    }
    
    // Initialize skill progress bars
    function initSkillBars() {
        const skillBars = document.querySelectorAll('.progress-bar');
        
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = '0%';
        });
    }
    
    // Animate skill bar
    function animateSkillBar(skillCard) {
        const progressBar = skillCard.querySelector('.progress-bar');
        if (!progressBar) return;
        
        const targetWidth = progressBar.getAttribute('data-width');
        
        setTimeout(() => {
            progressBar.style.width = targetWidth + '%';
        }, 200);
    }
    
    // Contact form functionality
    function initContactForm() {
        const contactForm = document.getElementById('contactForm');
        if (!contactForm) return;
        
        // Ensure form inputs are functional
        const formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.removeAttribute('readonly');
            input.removeAttribute('disabled');
            
            // Remove any interference with input functionality
            input.addEventListener('focus', function() {
                this.style.pointerEvents = 'auto';
            });
        });
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Get form data
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Clear previous errors
            clearAllErrors();
            
            // Validate form
            if (!validateForm(name, email, subject, message)) {
                return;
            }
            
            // Create mailto link
            const mailtoLink = `mailto:Bondilivaishnavi464@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
            
            // Open email client
            window.open(mailtoLink, '_blank');
            
            // Show success message
            showMessage('Thank you for your message! Your email client should open shortly.', 'success');
            
            // Reset form
            contactForm.reset();
        });
        
        // Real-time validation
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                if (this.value.trim()) {
                    validateField(this);
                }
            });
            
            input.addEventListener('input', function() {
                clearFieldError(this);
            });
        });
    }
    
    // Form validation
    function validateForm(name, email, subject, message) {
        let isValid = true;
        
        // Validate name
        if (name.length < 2) {
            showFieldError('name', 'Name must be at least 2 characters long');
            isValid = false;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showFieldError('email', 'Please enter a valid email address');
            isValid = false;
        }
        
        // Validate subject
        if (subject.length < 5) {
            showFieldError('subject', 'Subject must be at least 5 characters long');
            isValid = false;
        }
        
        // Validate message
        if (message.length < 10) {
            showFieldError('message', 'Message must be at least 10 characters long');
            isValid = false;
        }
        
        return isValid;
    }
    
    // Validate individual field
    function validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        
        clearFieldError(field);
        
        switch (fieldName) {
            case 'name':
                if (value.length < 2) {
                    showFieldError(fieldName, 'Name must be at least 2 characters long');
                    return false;
                }
                break;
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    showFieldError(fieldName, 'Please enter a valid email address');
                    return false;
                }
                break;
            case 'subject':
                if (value.length < 5) {
                    showFieldError(fieldName, 'Subject must be at least 5 characters long');
                    return false;
                }
                break;
            case 'message':
                if (value.length < 10) {
                    showFieldError(fieldName, 'Message must be at least 10 characters long');
                    return false;
                }
                break;
        }
        return true;
    }
    
    // Show field error
    function showFieldError(fieldName, message) {
        const field = document.getElementById(fieldName);
        if (!field) return;
        
        const existingError = field.parentNode.querySelector('.error-message');
        
        if (existingError) {
            existingError.remove();
        }
        
        field.classList.add('is-invalid');
        field.style.borderColor = '#dc3545';
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message text-danger mt-1';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.textContent = message;
        
        field.parentNode.appendChild(errorDiv);
    }
    
    // Clear field error
    function clearFieldError(field) {
        field.classList.remove('is-invalid');
        field.style.borderColor = '';
        const errorMessage = field.parentNode.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }
    
    // Clear all errors
    function clearAllErrors() {
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(error => error.remove());
        
        const invalidFields = document.querySelectorAll('.is-invalid');
        invalidFields.forEach(field => {
            field.classList.remove('is-invalid');
            field.style.borderColor = '';
        });
    }
    
    // Show message
    function showMessage(message, type = 'info') {
        // Remove existing message
        const existingMessage = document.querySelector('.alert-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create message element
        const messageDiv = document.createElement('div');
        messageDiv.className = `alert alert-${type === 'success' ? 'success' : 'danger'} alert-dismissible fade show alert-message`;
        messageDiv.style.position = 'fixed';
        messageDiv.style.top = '100px';
        messageDiv.style.right = '20px';
        messageDiv.style.zIndex = '9999';
        messageDiv.style.minWidth = '300px';
        messageDiv.style.maxWidth = '400px';
        
        messageDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        document.body.appendChild(messageDiv);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.remove();
            }
        }, 5000);
    }
    
    // Scroll effects
    function initScrollEffects() {
        // Smooth scroll for scroll indicator
        const scrollDown = document.querySelector('.scroll-down');
        if (scrollDown) {
            scrollDown.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        }
        
        // Add loading class to elements
        const elementsToLoad = document.querySelectorAll('.hero-content, .about-content, .skill-card, .project-card');
        elementsToLoad.forEach((element, index) => {
            element.style.animationDelay = `${index * 0.1}s`;
            element.classList.add('loading');
        });
        
        // Hero buttons smooth scrolling
        const heroButtons = document.querySelectorAll('.hero-buttons a[href^="#"]');
        heroButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // Parallax effect for hero section
    function initParallaxEffect() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;
        
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const heroHeight = heroSection.offsetHeight;
            
            if (scrolled <= heroHeight) {
                const yPos = -(scrolled * 0.3);
                heroSection.style.transform = `translateY(${yPos}px)`;
            }
        });
    }
    
    // Initialize additional effects after page load
    window.addEventListener('load', function() {
        // Add loaded class to body for any additional animations
        document.body.classList.add('loaded');
        
        // Initialize parallax effect (disabled on mobile for performance)
        if (window.innerWidth > 768) {
            initParallaxEffect();
        }
        
        // Trigger initial scroll event to set active nav
        window.dispatchEvent(new Event('scroll'));
    });
    
    // Utility function to debounce events
    function debounce(func, wait, immediate) {
        let timeout;
        return function executedFunction() {
            const context = this;
            const args = arguments;
            const later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    }
    
    // Handle window resize
    window.addEventListener('resize', debounce(function() {
        const windowWidth = window.innerWidth;
        
        // Adjust animations for mobile
        if (windowWidth <= 768) {
            document.body.classList.add('mobile-view');
        } else {
            document.body.classList.remove('mobile-view');
        }
    }, 250));
    
    // Keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Handle escape key to close mobile menu
        if (e.key === 'Escape') {
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        }
    });
    
    // Add focus management for accessibility
    const skipLink = document.createElement('a');
    skipLink.href = '#about';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link position-absolute';
    skipLink.style.top = '-100px';
    skipLink.style.left = '10px';
    skipLink.style.background = 'var(--color-primary)';
    skipLink.style.color = 'white';
    skipLink.style.padding = '8px 12px';
    skipLink.style.textDecoration = 'none';
    skipLink.style.borderRadius = '4px';
    skipLink.style.zIndex = '10000';
    skipLink.style.transition = 'top 0.3s ease';
    
    skipLink.addEventListener('focus', function() {
        this.style.top = '10px';
    });
    
    skipLink.addEventListener('blur', function() {
        this.style.top = '-100px';
    });
    
    skipLink.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.focus();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Ensure form inputs are working
    setTimeout(() => {
        const formInputs = document.querySelectorAll('#contactForm input, #contactForm textarea');
        formInputs.forEach(input => {
            input.style.pointerEvents = 'auto';
            input.removeAttribute('readonly');
            input.removeAttribute('disabled');
        });
    }, 100);
    
    console.log('Portfolio website initialized successfully!');
});
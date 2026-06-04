document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // 1. MOBILE OVERLAY MENU CONTROLS
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu-link');

    if (mobileToggle && mobileMenuOverlay && mobileMenuClose) {
        // Open overlay
        mobileToggle.addEventListener('click', () => {
            mobileMenuOverlay.classList.add('show');
            document.body.style.overflow = 'hidden'; // Lock background scroll
        });

        // Close overlay
        const closeMenu = () => {
            mobileMenuOverlay.classList.remove('show');
            document.body.style.overflow = ''; // Unlock scroll
        };

        mobileMenuClose.addEventListener('click', closeMenu);

        // Close when clicking any nav link
        mobileMenuLinks.forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }

    // ==========================================================================
    // 2. SCROLL HEADER STYLING & ACTIVE LINK TRACKER (SCROLL-SPY)
    // ==========================================================================
    const header = document.getElementById('main-header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Header scrolled class
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active section link highlighting
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================================================
    // 3. TYPEWRITER EFFECT
    // ==========================================================================
    const typewriterText = document.getElementById('typewriter-text');
    const titles = [
        'Machine Learning Engineer',
        'AIML Developer',
        'Data Scientist',
        'Predictive Analytics Specialist'
    ];
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function handleTypewriter() {
        if (!typewriterText) return;
        
        const currentTitle = titles[titleIndex];
        
        if (isDeleting) {
            typewriterText.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50; // Faster backspacing
        } else {
            typewriterText.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 120; // Typing speed
        }

        // Speed state toggle
        if (!isDeleting && charIndex === currentTitle.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at full string
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            typeSpeed = 500; // Pause at empty
        }

        setTimeout(handleTypewriter, typeSpeed);
    }
    
    if (typewriterText) {
        setTimeout(handleTypewriter, 1000);
    }

    // ==========================================================================
    // 4. CONTACT FORM SUBMISSION
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formSubmitBtn = document.getElementById('form-submit-btn');
    const formSuccess = document.getElementById('form-success');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            formSubmitBtn.disabled = true;
            formSubmitBtn.innerHTML = `Sending... <i class="fa-solid fa-spinner fa-spin ml-2"></i>`;
            
            // Mock server transmission latency
            setTimeout(() => {
                formSubmitBtn.innerHTML = `Message Sent <i class="fa-solid fa-check ml-2"></i>`;
                formSuccess.classList.add('show');
                
                contactForm.reset();
                
                // Clear state after 3 seconds
                setTimeout(() => {
                    formSubmitBtn.disabled = false;
                    formSubmitBtn.innerHTML = `Send Message <i class="fa-solid fa-paper-plane ml-2"></i>`;
                    formSuccess.classList.remove('show');
                }, 4000);
            }, 1200);
        });
    }
});

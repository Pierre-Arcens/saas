/* ==========================================================================
   LIVREXPRESS - INTERACTIVE ACTIONS & MOBILE RESPONSIVE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Mobile Menu Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const menuIcon = navToggle ? navToggle.querySelector('i') : null;

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Toggle hamburger / close icon
            if (menuIcon && typeof lucide !== 'undefined') {
                if (navMenu.classList.contains('active')) {
                    menuIcon.setAttribute('data-lucide', 'x');
                } else {
                    menuIcon.setAttribute('data-lucide', 'menu');
                }
                lucide.createIcons();
            }
        });
    }

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                if (menuIcon) {
                    menuIcon.setAttribute('data-lucide', 'menu');
                    lucide.createIcons();
                }
            }
        });
    });

    // 3. Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 4. Smooth scrolling for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Scroll Active Link Highlight
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + navbar.offsetHeight + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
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

    // 6. Toast helper function
    const showToast = (message, iconName = 'check-circle-2') => {
        const alertBox = document.createElement('div');
        alertBox.style.position = 'fixed';
        alertBox.style.top = '24px';
        alertBox.style.right = '24px';
        alertBox.style.background = '#0052e4';
        alertBox.style.color = '#ffffff';
        alertBox.style.padding = '1rem 2rem';
        alertBox.style.borderRadius = '12px';
        alertBox.style.boxShadow = '0 10px 25px rgba(0, 82, 228, 0.3)';
        alertBox.style.zIndex = '9999';
        alertBox.style.fontWeight = '600';
        alertBox.style.fontFamily = 'system-ui, sans-serif';
        alertBox.style.transition = 'all 0.3s ease';
        alertBox.style.transform = 'translateY(-20px)';
        alertBox.style.opacity = '0';
        
        alertBox.innerHTML = `
            <div style="display:flex; align-items:center; gap:0.5rem;">
                <i data-lucide="${iconName}"></i>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(alertBox);
        
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }

        setTimeout(() => {
            alertBox.style.transform = 'translateY(0)';
            alertBox.style.opacity = '1';
        }, 50);

        setTimeout(() => {
            alertBox.style.transform = 'translateY(-20px)';
            alertBox.style.opacity = '0';
            setTimeout(() => {
                alertBox.remove();
            }, 300);
        }, 4000);
    };

    // 7. Modal management
    const contactModal = document.getElementById('contact-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    const contactForm = document.getElementById('modal-contact-form');
    const contactTriggers = document.querySelectorAll('.btn-contact-trigger');

    if (contactModal && closeBtn && contactForm) {
        const openModal = () => {
            contactModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // block page scroll
        };

        const closeModal = () => {
            contactModal.classList.remove('active');
            document.body.style.overflow = ''; // restore scroll
            contactForm.reset();
        };

        contactTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                openModal();
            });
        });

        closeBtn.addEventListener('click', closeModal);

        contactModal.addEventListener('click', (e) => {
            if (e.target === contactModal) {
                closeModal();
            }
        });

        // Form submit
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('contact-name').value;
            
            // Close modal
            closeModal();
            
            // Show custom success toast
            showToast(`Merci ${name}, votre message a bien été envoyé !`, 'check-circle');
        });
    }

    // 8. Alert for standard CTA actions (excluding contact triggers)
    const ctaButtons = document.querySelectorAll('.btn-cta, .price-cta, .btn-primary, .btn-secondary');
    ctaButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // If it's a contact trigger or a local section anchor link, don't show the standard toast
            if (button.classList.contains('btn-contact-trigger')) return;
            const href = button.getAttribute('href');
            if (href && href.startsWith('#')) return;

            e.preventDefault();
            showToast('Service bientôt disponible à Dakar ! Merci de votre intérêt.');
        });
    });
});

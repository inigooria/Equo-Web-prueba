document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       STICKY HEADER
       ========================================= */
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* =========================================
       MOBILE MENU TOGGLE
       ========================================= */
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        const icon = mobileBtn.querySelector('i');
        if (mobileMenu.classList.contains('active')) {
            icon.classList.replace('ph-list', 'ph-x');
        } else {
            icon.classList.replace('ph-x', 'ph-list');
        }
    });

    // Close menu when clicking a link
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileBtn.querySelector('i').classList.replace('ph-x', 'ph-list');
        });
    });

    /* =========================================
       FAQ ACCORDION
       ========================================= */
    const accordions = document.querySelectorAll('.accordion-item');

    accordions.forEach(acc => {
        const header = acc.querySelector('.accordion-header');
        header.addEventListener('click', () => {
            // Close all others
            accordions.forEach(otherAcc => {
                if (otherAcc !== acc) {
                    otherAcc.classList.remove('active');
                    otherAcc.querySelector('.accordion-content').style.maxHeight = null;
                }
            });

            // Toggle current
            acc.classList.toggle('active');
            const content = acc.querySelector('.accordion-content');
            
            if (acc.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
            }
        });
    });

    /* =========================================
       SCROLL ANIMATION (Intersection Observer)
       ========================================= */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-up');
    animatedElements.forEach(el => observer.observe(el));

    /* =========================================
       FORM SUBMISSION SIMULATION
       ========================================= */
    const form = document.getElementById('demoForm');
    const formSuccess = document.getElementById('formSuccess');
    const submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Anti-spam check
        const honeypot = form.querySelector('input[name="website_url"]').value;
        if (honeypot !== "") {
            return; // Spam detected silently ignore
        }

        // Simulate API call
        submitBtn.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Enviando...';
        submitBtn.disabled = true;

        setTimeout(() => {
            form.reset();
            submitBtn.innerHTML = 'Solicitar demo';
            submitBtn.disabled = false;
            formSuccess.style.display = 'block';
            
            // Hide success message after 5 seconds
            setTimeout(() => {
                formSuccess.style.display = 'none';
            }, 5000);
        }, 1500);
    });

});

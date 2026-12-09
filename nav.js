document.addEventListener('DOMContentLoaded', () => {
    // Mobile navigation drawer toggle
    const toggleBtn = document.querySelector('.nav-toggle');
    const navMenu = document.getElementById('primary-navigation');
    const backdrop = document.querySelector('.nav-backdrop');

    if (toggleBtn && navMenu) {
        const setMenuState = (isOpen) => {
            toggleBtn.setAttribute('aria-expanded', String(isOpen));
            navMenu.classList.toggle('is-open', isOpen);
            if (backdrop) {
                backdrop.classList.toggle('is-open', isOpen);
            }
        };

        toggleBtn.addEventListener('click', () => {
            const isCurrentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
            setMenuState(!isCurrentlyOpen);
        });

        if (backdrop) {
            backdrop.addEventListener('click', () => setMenuState(false));
        }

        navMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => setMenuState(false));
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
                setMenuState(false);
                toggleBtn.focus();
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                setMenuState(false);
            }
        });
    }

    // Smooth scroll-triggered reveal animations
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        return;
    }

    const revealTargets = [];

    // Hero & page header elements (light stagger)
    const heroItems = document.querySelectorAll('.hero-content > *, .hero-visual, .page-header > *');
    heroItems.forEach((el, index) => {
        revealTargets.push({ el, delay: Math.min(index, 4) * 90 });
    });

    // Section headers & standalone blocks
    const blockSelectors = [
        '.section-header',
        '.section-footer-cta',
        '.split-text',
        '.comparison-wrapper',
        '.redirect-box',
        '.contact-wrapper'
    ];
    document.querySelectorAll(blockSelectors.join(', ')).forEach((el) => {
        revealTargets.push({ el, delay: 0 });
    });

    // Grid cards & list items with 80ms-100ms stagger per group
    const groupSelectors = [
        '.work-grid .work-card',
        '.pricing-grid .pricing-card',
        '.matrix-grid .matrix-card',
        '.bullets-list li'
    ];
    groupSelectors.forEach((selector) => {
        document.querySelectorAll(selector).forEach((el, index) => {
            const staggerIndex = selector.includes('matrix-card') ? index % 3 : index;
            revealTargets.push({ el, delay: Math.min(staggerIndex, 4) * 95 });
        });
    });

    const uniqueTargets = new Set();
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const target = entry.target;
            target.classList.add('is-visible');

            // Clear stagger delay once revealed so hover transitions remain instant
            const delayMs = parseInt(target.dataset.revealDelay || '0', 10);
            window.setTimeout(() => {
                target.style.transitionDelay = '0ms';
            }, delayMs + 650);

            obs.unobserve(target);
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px'
    });

    revealTargets.forEach(({ el, delay }) => {
        if (uniqueTargets.has(el)) return;
        uniqueTargets.add(el);
        el.classList.add('reveal-item');
        el.dataset.revealDelay = String(delay);
        if (delay > 0) {
            el.style.transitionDelay = `${delay}ms`;
        }
        observer.observe(el);
    });
});

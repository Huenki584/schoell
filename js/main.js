/* ========================================
   MAIN.JS — Core JavaScript
   Navigation, Scroll Animations, Utilities
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ===== MOBILE NAVIGATION =====
    const toggle = document.querySelector('.navbar__toggle');
    const nav = document.querySelector('.navbar__nav');
    const overlay = document.querySelector('.nav-overlay');

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('open');
            nav.classList.toggle('open');
            if (overlay) overlay.classList.toggle('show');
            document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
        });

        if (overlay) {
            overlay.addEventListener('click', () => {
                toggle.classList.remove('open');
                nav.classList.remove('open');
                overlay.classList.remove('show');
                document.body.style.overflow = '';
            });
        }

        // Close on link click
        nav.querySelectorAll('.navbar__link').forEach(link => {
            link.addEventListener('click', () => {
                toggle.classList.remove('open');
                nav.classList.remove('open');
                if (overlay) overlay.classList.remove('show');
                document.body.style.overflow = '';
            });
        });
    }

    // ===== NAVBAR SCROLL EFFECT =====
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
    }

    // ===== SCROLL REVEAL ANIMATIONS =====
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // ===== COUNT-UP ANIMATION =====
    const counters = document.querySelectorAll('[data-count]');

    if (counters.length > 0) {
        const countObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const target = parseFloat(el.dataset.count);
                    const suffix = el.dataset.suffix || '';
                    const duration = 2000;
                    const startTime = performance.now();

                    const animate = (now) => {
                        const elapsed = now - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        const current = target * eased;

                        if (Number.isInteger(target)) {
                            el.textContent = Math.round(current) + suffix;
                        } else {
                            el.textContent = current.toFixed(1) + suffix;
                        }

                        if (progress < 1) {
                            requestAnimationFrame(animate);
                        }
                    };

                    requestAnimationFrame(animate);
                    countObserver.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(el => countObserver.observe(el));
    }

    // ===== OPEN/CLOSED STATUS =====
    const statusElements = document.querySelectorAll('.open-status');

    if (statusElements.length > 0) {
        const checkOpenStatus = () => {
            const now = new Date();
            const day = now.getDay(); // 0=Sun, 1=Mon, ... 6=Sat
            const hours = now.getHours();
            const minutes = now.getMinutes();
            const currentTime = hours * 60 + minutes;

            let isOpen = false;
            if (day >= 1 && day <= 5) {
                // Mon-Fri: 9:30 - 18:00
                isOpen = currentTime >= 570 && currentTime < 1080;
            } else if (day === 6) {
                // Sat: 9:30 - 16:00
                isOpen = currentTime >= 570 && currentTime < 960;
            }

            statusElements.forEach(el => {
                if (isOpen) {
                    el.innerHTML = '<span class="status-dot status-dot--open"></span> Jetzt geöffnet';
                    el.classList.add('open-status--open');
                    el.classList.remove('open-status--closed');
                } else {
                    el.innerHTML = '<span class="status-dot status-dot--closed"></span> Aktuell geschlossen';
                    el.classList.add('open-status--closed');
                    el.classList.remove('open-status--open');
                }
            });
        };

        checkOpenStatus();
        setInterval(checkOpenStatus, 60000);
    }

    // ===== SMOOTH SCROLL for anchor links =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--navbar-height')) || 80;
                window.scrollTo({
                    top: target.offsetTop - offset,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== TESTIMONIAL CLICK-TO-FEATURE =====
    const heroText = document.querySelector('.testimonials-hero__text');
    const heroName = document.querySelector('.testimonials-hero__name');
    const heroAvatar = document.querySelector('.testimonials-hero__avatar');
    const heroContent = document.querySelector('.testimonials-hero__content');

    if (heroText) {
        document.querySelectorAll('.testimonials-ticker__card').forEach(card => {
            card.style.cursor = 'pointer';
            card.addEventListener('click', () => {
                const text = card.dataset.text;
                const name = card.dataset.name;
                const initials = card.dataset.initials;

                if (!text || !name) return;

                // Animate out
                heroContent.classList.add('testimonial-swap');

                setTimeout(() => {
                    heroText.textContent = text;
                    heroName.textContent = name;
                    heroAvatar.textContent = initials;

                    // Animate in
                    heroContent.classList.remove('testimonial-swap');
                    heroContent.classList.add('testimonial-swap-in');

                    setTimeout(() => {
                        heroContent.classList.remove('testimonial-swap-in');
                    }, 500);
                }, 300);

                // Highlight clicked card
                document.querySelectorAll('.testimonials-ticker__card').forEach(c =>
                    c.classList.remove('testimonials-ticker__card--active')
                );
                // Highlight all duplicates with same name
                document.querySelectorAll(`.testimonials-ticker__card[data-name="${name}"]`).forEach(c =>
                    c.classList.add('testimonials-ticker__card--active')
                );

                // Smooth scroll to hero
                document.querySelector('.testimonials-section').scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            });
        });
    }

    // ===== PAGE LOAD ANIMATION =====
    document.body.classList.add('page-transition');

});

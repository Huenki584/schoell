/* ========================================
   SLIDER.JS — Hero Slider & Galleries
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ===== HERO SLIDER =====
    const heroSlider = document.querySelector('.hero-slider');

    if (heroSlider) {
        const slides = heroSlider.querySelectorAll('.hero-slide');
        const dots = heroSlider.querySelectorAll('.hero-dot');
        let currentSlide = 0;
        let interval;

        const showSlide = (index) => {
            slides.forEach((slide, i) => {
                slide.classList.toggle('active', i === index);
            });
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });
            currentSlide = index;
        };

        const nextSlide = () => {
            showSlide((currentSlide + 1) % slides.length);
        };

        const startAutoplay = () => {
            interval = setInterval(nextSlide, 5000);
        };

        const stopAutoplay = () => {
            clearInterval(interval);
        };

        // Initialize
        showSlide(0);
        startAutoplay();

        // Dot navigation
        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
                stopAutoplay();
                showSlide(i);
                startAutoplay();
            });
        });

        // Pause on hover
        heroSlider.addEventListener('mouseenter', stopAutoplay);
        heroSlider.addEventListener('mouseleave', startAutoplay);

        // Touch swipe
        let touchStartX = 0;
        let touchEndX = 0;

        heroSlider.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            stopAutoplay();
        }, { passive: true });

        heroSlider.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            const diff = touchStartX - touchEndX;
            if (Math.abs(diff) > 50) {
                if (diff > 0) {
                    showSlide((currentSlide + 1) % slides.length);
                } else {
                    showSlide((currentSlide - 1 + slides.length) % slides.length);
                }
            }
            startAutoplay();
        }, { passive: true });
    }

    // ===== HORIZONTAL SCROLL GALLERY =====
    const galleries = document.querySelectorAll('.scroll-gallery');

    galleries.forEach(gallery => {
        const track = gallery.querySelector('.scroll-gallery__track');
        const prevBtn = gallery.querySelector('.scroll-gallery__prev');
        const nextBtn = gallery.querySelector('.scroll-gallery__next');

        if (!track) return;

        const scrollAmount = 320;

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            });
        }
    });

});

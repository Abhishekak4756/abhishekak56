document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.hero-section, .project-case, .cases-overview-section, .archive-section, .contact-section, .hire-section');

    const observerOptions = {
        root: null,
        rootMargin: '-10% 0px -10% 0px', // Shrink the root margin slightly to focus on center
        threshold: 0.1 // Low threshold so tall sections (like Cases on mobile) trigger active state
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Activate the new slide
                entry.target.classList.add('slide-active');
                entry.target.classList.remove('slide-inactive');
            } else {
                // Deactivate
                entry.target.classList.add('slide-inactive');
                entry.target.classList.remove('slide-active');
            }
        });
    }, observerOptions);

    slides.forEach(slide => {
        observer.observe(slide);
        // Initial check: if already in view (e.g. top one), make active?
        // Actually observer runs on load, so it should be fine.
        // But let's force the first one just in case styling flickers.
    });

    // Fallback: Ensure first slide is active immediately
    if (slides.length > 0) {
        slides[0].classList.add('slide-active');
    }

    // Detect scrolling for cursor effect
    let isScrolling;
    window.addEventListener('scroll', () => {
        document.body.classList.add('is-scrolling');

        window.clearTimeout(isScrolling);
        isScrolling = setTimeout(() => {
            document.body.classList.remove('is-scrolling');
        }, 100);
    }, false);
});

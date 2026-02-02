document.addEventListener('DOMContentLoaded', () => {
    // Determine user viewing preference or session storage?
    // Good practice: show intro only once per session or always?
    // User requested "add intro section", implies it should be visible. We'll play it.

    const introOverlay = document.createElement('div');
    introOverlay.classList.add('intro-overlay');

    const counter = document.createElement('div');
    counter.classList.add('intro-counter');
    counter.innerText = '0%';

    const name = document.createElement('div');
    name.classList.add('intro-name');
    name.innerText = 'Abhishek Yadav';

    introOverlay.appendChild(counter);
    introOverlay.appendChild(name);
    document.body.prepend(introOverlay);

    // Disable scrolling during intro
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    // Animation Logic
    let progress = 0;
    const duration = 2000; // 2 seconds total loading time
    const frameRate = 30;
    const intervalTime = duration / (100 / (100 / frameRate)); // approx logic

    // Smoother "ease-out" counter
    let startTime = null;

    function updateCounter(timestamp) {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;

        // Easing function (easeOutExpo)
        const ease = (t) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t);

        let rawProgress = elapsed / duration;
        if (rawProgress > 1) rawProgress = 1;

        const currentVal = Math.floor(ease(rawProgress) * 100);
        counter.innerText = currentVal + '%';

        if (rawProgress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            // Complete
            setTimeout(revealSite, 200);
        }
    }

    requestAnimationFrame(updateCounter);

    function revealSite() {
        introOverlay.classList.add('intro-exit');

        // Re-enable scrolling after animation (approx 1.2s)
        setTimeout(() => {
            document.body.style.overflow = '';
            document.documentElement.style.overflow = '';
            // Optional: remove element from DOM after exit to improve perf
            introOverlay.style.display = 'none';
        }, 1100);
    }
});

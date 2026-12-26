document.addEventListener("DOMContentLoaded", () => {
    function setupSlider({ slidesSel, prevSel, nextSel, dotsSel, intervalMs = 0 }) {
        const slides = Array.from(document.querySelectorAll(slidesSel));
        const prevBtn = document.querySelector(prevSel);
        const nextBtn = document.querySelector(nextSel);
        const dots = Array.from(document.querySelectorAll(dotsSel));

        if (!slides.length) return null;

        let index = slides.findIndex((el) => el.classList.contains("attiva"));
        if (index < 0) index = 0;

        let timerId = null;

        function restartTimer() {
            if (intervalMs <= 0) return;
            if (timerId) clearInterval(timerId);
            timerId = setInterval(() => render(index + 1), intervalMs);
        }

        function render(nextIndex) {
            index = (nextIndex + slides.length) % slides.length;
            slides.forEach((slide, i) => {
                const active = i === index;
                slide.classList.toggle("attiva", active);
                slide.style.display = active ? "block" : "none";
                slide.classList.remove("fade");
                if (active) {
                    void slide.offsetWidth;
                    slide.classList.add("fade");
                }
            });
            dots.forEach((dot, i) => {
                dot.classList.toggle("attivo", i === index);
            });
            restartTimer();
        }

        if (prevBtn) {
            prevBtn.addEventListener("click", () => render(index - 1));
        }
        if (nextBtn) {
            nextBtn.addEventListener("click", () => render(index + 1));
        }
        dots.forEach((dot, i) => {
            dot.addEventListener("click", () => render(i));
        });

        render(index);

        return {
            plus: (n) => render(index + n),
            goTo: (n) => render(n - 1)
        };
    }

    // 1. Slideshow principale
    setupSlider({
        slidesSel: ".slideshow .slide",
        prevSel: ".slideshow-precedente",
        nextSel: ".slideshow-successiva",
        dotsSel: ".slideshow-indicatori .slideshow-indicatore",
        intervalMs: 5000
    });

    // 2. Carosello recensioni
    const reviewsApi = setupSlider({
        slidesSel: ".recensioni-slider .recensione",
        prevSel: ".recensione-precedente",
        nextSel: ".recensione-successiva",
        dotsSel: ".recensioni-indicatori .indicatore",
        intervalMs: 4000
    });

    window.plusSlides = (n) => {
        if (reviewsApi) reviewsApi.plus(n);
    };
    window.currentSlide = (n) => {
        if (reviewsApi) reviewsApi.goTo(n);
    };

    // 3. Lightbox galleria
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("foto-lightbox");
    const closeBtn = document.getElementById("chiudi-lightbox");
    const photos = document.querySelectorAll(".foto-apribile");

    function closeLightbox() {
        if (!lightbox) return;
        lightbox.classList.remove("aperta", "attiva");
    }

    photos.forEach((img) => {
        img.addEventListener("click", () => {
            if (!lightbox || !lightboxImg) return;
            lightboxImg.src = img.currentSrc || img.src;
            lightboxImg.alt = img.alt || "Foto ingrandita";
            lightbox.classList.add("aperta");
        });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (lightbox) {
        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeLightbox();
    });

    // 4. Torna su
    const backToTop = document.getElementById("torna-su");
    if (backToTop) {
        backToTop.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    let slideIndex = 1;

    function getSlides() {
        const recensioni = document.querySelectorAll(".recensione");
        return recensioni.length ? recensioni : document.querySelectorAll(".mySlides");
    }

    function getDots() {
        return document.querySelectorAll(".recensioni-indicatori .indicatore");
    }

    // Pulsanti precedente e successivo
    window.plusSlides = function (n) {
        showDivs(slideIndex + n);
    };

    // Pallini per scegliere una recensione
    window.currentSlide = function (n) {
        showDivs(n);
    };

    // Mostra la recensione selezionata
    function showDivs(n) {
        const slides = getSlides();
        const dots = getDots();
        if (!slides.length) return;

        if (n > slides.length) {
            slideIndex = 1;
        } else if (n < 1) {
            slideIndex = slides.length;
        } else {
            slideIndex = n;
        }

        slides.forEach((slide, i) => {
            const attiva = i === slideIndex - 1;
            slide.classList.toggle("attiva", attiva);
            slide.style.display = attiva ? "block" : "none";
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("attivo", i === slideIndex - 1);
        });
    }

    showDivs(slideIndex);

    // Cambia recensione automaticamente ogni 4 secondi
    setInterval(() => {
        window.plusSlides(1);
    }, 4000);
});

let slideIndex = 1;

showDivs(slideIndex);

// Pulsanti precedente e successivo
function plusSlides(n) {
  showDivs(slideIndex += n);
}

// Pallini per scegliere una recensione
function currentSlide(n) {
  showDivs(slideIndex = n);
}

// Mostra la recensione selezionata
function showDivs(n) {
  const slides = document.querySelectorAll(".mySlides");

  if (n > slides.length) {
    slideIndex = 1;
  }

  if (n < 1) {
    slideIndex = slides.length;
  }

  slides.forEach(slide => {
    slide.style.display = "none";
  });

  slides[slideIndex - 1].style.display = "block";
}

// Cambia recensione automaticamente ogni 4 secondi
setInterval(function() {
  plusSlides(1);
}, 4000);

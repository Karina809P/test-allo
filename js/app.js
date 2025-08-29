var swiper = new Swiper(".mySwiper", {
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
   
  },
});
const sliders = document.querySelectorAll('.custom-swiper');

sliders.forEach(slider => {
  new Swiper(slider, {
    slidesPerView: "auto",
    spaceBetween: 16,
    breakpoints: {
      
      736: {
        slidesPerView: 3.5,
      },
      1366.98: {
        slidesPerView: 5,
      }
    }
  });
});

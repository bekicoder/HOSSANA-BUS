
  const swiper = new Swiper('.swiper', {
    slidesPerView: 1,
    centeredSlides: true,
  spaceBetween: 20,
    loop: true,
    pagination: { el: '.swiper-pagination', clickable: true },
    autoHeight: true,
    breakpoints: {
    768: { slidesPerView: 3 },
  },
  autoplay: {
  delay: 3000,   // 3 seconds
  disableOnInteraction: false,
}
  });

const swiper = new Swiper('.myswiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    grabCursor: true,
    loop: true,
    centeredSlides: true,
    breakpoints: {
        768: {
            slidesPerView: 2,
            spaceBetween: 30,
            centeredSlides: false
        },
        991: {
            slidesPerView: 3,
            spaceBetween: 30,
            centeredSlides: false
        }
    }
});
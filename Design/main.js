document.addEventListener('DOMContentLoaded', () => {

  AOS.init({
    duration: 800,
    once: false,
    easing: 'ease-in-out',
    offset: 50,
  });

  const menuToggle = document.getElementById('menuToggle');
  const dropdownMenu = document.getElementById('Menu');

  menuToggle.addEventListener('click', () => {
    dropdownMenu.classList.toggle('show');
  });

  const swiper = new Swiper('.home-swiper', {
    loop: true,
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },
    speed: 1000,
    effect: 'fade',
  });


  const fullSwiper = new Swiper('.mySwiper', {
    loop: true,
    autoplay: { 
      delay: 4500, 
      disableOnInteraction: false 
    },

    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    speed: 900,
  });

  document.querySelectorAll('.card-swiper').forEach(el => {
    new Swiper(el, {
      loop: true,
      autoplay: { 
        delay: 3800, 
        disableOnInteraction: false 
      },
      speed: 800,
    });
  });

  const videoSwiper = new Swiper('.videoSwiper', {
    loop: true,
    speed: 800,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    grabCursor: true,
  });

  const logotoggle = document.getElementById('logoToggle');
  const ferrarigrid = document.getElementById('ferrariGrid');

  logotoggle.addEventListener('click', ()=>{
    ferrarigrid.classList.toggle('show');
  });

  const cards = document.querySelectorAll('.ferrari_card');

  cards.forEach(card => {
    card.addEventListener('click', function (e) {
      if (e.target.closest('.ferrari_order')) return;

      this.classList.toggle('flipped');
    });
  });

});




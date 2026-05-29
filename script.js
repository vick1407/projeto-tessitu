const isMobile = window.innerWidth <= 768;

/* =========================
   AOS
========================= */

AOS.init({

  duration: isMobile ? 500 : 1000,

  delay: 0,

  once: true,

  offset: isMobile ? 40 : 120,

  easing: 'ease-out-cubic'

});

/* =========================
   NAVBAR SCROLL
========================= */

const navbar = document.querySelector('.custom-navbar');

window.addEventListener('scroll', () => {

  if(window.scrollY > 50){

    navbar.classList.add('navbar-scroll');

  } else {

    navbar.classList.remove('navbar-scroll');

  }

});

/* =========================
   MOBILE MENU AUTO CLOSE
========================= */

const navLinks = document.querySelectorAll('.nav-link');
const navbarCollapse = document.querySelector('.navbar-collapse');

navLinks.forEach(link => {

  link.addEventListener('click', () => {

    if(window.innerWidth <= 991){

      const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
        toggle: false
      });

      bsCollapse.hide();

    }

  });

});

/* =========================
   HERO PARALLAX DESKTOP
========================= */

if(!isMobile){

  window.addEventListener('scroll', () => {

    const hero = document.querySelector('.hero');

    let scroll = window.scrollY;

    hero.style.backgroundPositionY = `${scroll * 0.4}px`;

  });

}

/* =========================
   MENU ICON ANIMATION
========================= */

const toggler = document.querySelector('.navbar-toggler');

toggler.addEventListener('click', () => {

  toggler.classList.toggle('active');

});

/* FECHAR AO CLICAR NO LINK */

navLinks.forEach(link => {

  link.addEventListener('click', () => {

    toggler.classList.remove('active');

  });

});

/* =========================
   PROJECTS CAROUSEL
========================= */

const carousel = document.querySelector('#projectsCarousel');

new bootstrap.Carousel(carousel, {

  interval: 3500,

  ride: 'carousel',

  pause: false,

  touch: true

});
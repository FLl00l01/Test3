function handleButtonClick() {
  alert("Кнопка была нажата (Открытие модального окна/формы)");
}
function handleHeaderButtonClick() {
  alert("Кнопка в шапке была нажата (Заказать обратный звонок)");
}
function handleServiceClick() {
  alert("Кнопка заказа услуги была нажата");
}
document.addEventListener("DOMContentLoaded", function () {
  // Mobile Burger Menu
  const burgerBtn = document.getElementById("burger-btn");
  const closeBtn = document.getElementById("close-btn");
  const mobileOverlay = document.getElementById("mobile-overlay");
  const headerNavWrapper = document.getElementById("header-nav-wrapper");
  const menuLinks = document.querySelectorAll(".header-menu a");

  // Prevent multiple rapid clicks
  let isAnimating = false;

  function openMenu() {
    if (isAnimating) return;
    isAnimating = true;
    headerNavWrapper.classList.add("active");
    mobileOverlay.classList.add("active");
    document.body.classList.add("no-scroll");
    setTimeout(() => { isAnimating = false; }, 400); // match CSS transition duration
  }

  function closeMenu() {
    if (isAnimating) return;
    isAnimating = true;
    headerNavWrapper.classList.remove("active");
    mobileOverlay.classList.remove("active");
    document.body.classList.remove("no-scroll");
    setTimeout(() => { isAnimating = false; }, 400);
  }

  if (burgerBtn) {
    burgerBtn.addEventListener("click", openMenu);
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", closeMenu);
  }

  if (mobileOverlay) {
    mobileOverlay.addEventListener("click", closeMenu);
  }

  menuLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Services Cyclic Slider initialization
  let servicesSwiper;
  // Partners Autoplay Sliders
  let partnersRight1, partnersText;

  function initSwipers() {
    // Services Swiper (Mobile only)
    if (window.innerWidth <= 768) {
      if (!servicesSwiper) {
        servicesSwiper = new Swiper('.services-swiper', {
          loop: true, // Infinite loop
          slidesPerView: 'auto',
          centeredSlides: true,
          spaceBetween: 15,
          speed: 600,
          grabCursor: true,
          watchSlidesProgress: true,
          touchEventsTarget: 'container',
          passiveListeners: true,
          autoplay: { delay: 3000, disableOnInteraction: false },
          pagination: {
            el: '.services-pagination',
            clickable: true,
          },
        });
      }
    } else {
      if (servicesSwiper) { servicesSwiper.destroy(true, true); servicesSwiper = null; }
    }

    // Partners Autoplay Sliders (All devices for continuous ticker)
    if (!partnersRight1) {
      partnersRight1 = new Swiper('.partners-swiper-main', {
        loop: true,
        slidesPerView: 'auto',
        spaceBetween: 20,
        speed: 4000, // Smooth continuous speed
        freeMode: true,
        grabCursor: true,
        watchSlidesProgress: true,
        touchEventsTarget: 'container',
        passiveListeners: true,
        autoplay: { 
          delay: 0, 
          disableOnInteraction: false,
          pauseOnMouseEnter: false // Ensure it doesn't jump on hover
        },
      });
    }
    if (!partnersText) {
      partnersText = new Swiper('.partners-swiper-text', {
        loop: true,
        slidesPerView: 'auto',
        spaceBetween: 20,
        speed: 5000, // Slightly slower for text or just different speed
        freeMode: true,
        grabCursor: true,
        watchSlidesProgress: true,
        touchEventsTarget: 'container',
        passiveListeners: true,
        autoplay: { 
          delay: 0, 
          disableOnInteraction: false,
          pauseOnMouseEnter: false
        },
      });
    }
  }

  initSwipers();
  window.addEventListener('resize', initSwipers);

  if (window.innerWidth > 768) {
    particlesJS("particles-js", {
      particles: {
        number: {
          value: 80,
          density: {
            enable: true,
            value_area: 800,
          },
        },
        color: {
          value: "#ffffff",
        },
        shape: {
          type: "circle",
          stroke: {
            width: 0,
            color: "#000000",
          },
        },
        opacity: {
          value: 1,
          random: false,
          anim: {
            enable: false,
            speed: 1,
            opacity_min: 0.1,
            sync: false,
          },
        },
        size: {
          value: 5,
          random: true,
          anim: {
            enable: false,
            speed: 40,
            size_min: 0.1,
            sync: false,
          },
        },
        line_linked: {
          enable: true,
          distance: 150,
          color: "#ffffff",
          opacity: 0.4,
          width: 1,
        },
        move: {
          enable: true,
          speed: 2,
          direction: "none",
          random: false,
          straight: false,
          out_mode: "out",
          bounce: false,
          attract: {
            enable: false,
            rotateX: 600,
            rotateY: 1200,
          },
        },
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: {
            enable: false,
            mode: "grab",
          },
          onclick: {
            enable: false,
            mode: "push",
          },
          resize: true,
        },
        modes: {
          grab: {
            distance: 250,
            line_linked: {
              opacity: 1,
            },
          },
        },
      },
      retina_detect: true,
    });
  }
});

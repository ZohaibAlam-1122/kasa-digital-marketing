// ======================================
// MOBILE MENU TOGGLE
// ======================================

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {

  mobileMenu.classList.toggle("active");

  // =========================
  // MENU ICON CHANGE
  // =========================

  const icon = menuBtn.querySelector("i");

  if (mobileMenu.classList.contains("active")) {

    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");

  } else {

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");

  }

});

// ======================================
// CLOSE MOBILE MENU ON LINK CLICK
// ======================================

const mobileLinks = document.querySelectorAll(
  ".mobile-menu .nav-link"
);

mobileLinks.forEach(link => {

  link.addEventListener("click", () => {

    mobileMenu.classList.remove("active");

    const icon = menuBtn.querySelector("i");

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");

  });

});

// ======================================
// NAVBAR SCROLL EFFECT
// ======================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

  if (window.scrollY > 50) {

    navbar.classList.add("scrolled");

  } else {

    navbar.classList.remove("scrolled");

  }

});

// ======================================
// ACTIVE NAV LINK
// ======================================

const currentPage =
window.location.pathname.split("/").pop();

const navLinks =
document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

  const href = link.getAttribute("href");

  if (href === currentPage) {

    link.classList.add("active");

  }

});

// ======================================
// HERO FADE ANIMATION
// ======================================

const heroContent =
document.querySelector(".hero-content");

window.addEventListener("load", () => {

  if (heroContent) {

    heroContent.style.opacity = "0";

    heroContent.style.transform =
    "translateY(30px)";

    setTimeout(() => {

      heroContent.style.transition =
      "1s ease";

      heroContent.style.opacity = "1";

      heroContent.style.transform =
      "translateY(0px)";

    }, 200);

  }

});

// ======================================
// SCROLL REVEAL ANIMATION
// ======================================

const revealElements = document.querySelectorAll(
  ".project-card, .trust-grid div"
);

// INITIAL STATE

revealElements.forEach(element => {

  element.style.opacity = "0";

  element.style.transform =
  "translateY(40px)";

  element.style.transition =
  "0.8s ease";

});

// REVEAL FUNCTION

function revealOnScroll() {

  const windowHeight = window.innerHeight;

  revealElements.forEach(element => {

    const elementTop =
    element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {

      element.style.opacity = "1";

      element.style.transform =
      "translateY(0px)";

    }

  });

}

window.addEventListener(
  "scroll",
  revealOnScroll
);

window.addEventListener(
  "load",
  revealOnScroll
);

// ======================================
// PROJECT CARD HOVER EFFECT
// ONLY CARD MOVES
// ======================================

const projectCards =
document.querySelectorAll(".project-card");

projectCards.forEach(card => {

  card.addEventListener("mouseenter", () => {

    card.style.transform =
    "translateY(-14px) scale(1.02)";

    card.style.boxShadow =
    "0 25px 55px rgba(0,114,198,0.28)";

  });

  card.addEventListener("mouseleave", () => {

    card.style.transform =
    "translateY(0px) scale(1)";

    card.style.boxShadow =
    "0 10px 30px rgba(0,114,198,0.12)";

  });

});

// ======================================
// BUTTON HOVER EFFECT
// ======================================

const buttons =
document.querySelectorAll(".btn-premium");

buttons.forEach(button => {

  button.addEventListener(
    "mouseenter",
    () => {

      button.style.transform =
      "translateY(-4px)";

    }
  );

  button.addEventListener(
    "mouseleave",
    () => {

      button.style.transform =
      "translateY(0px)";

    }
  );

});

// ======================================
// COUNTER ANIMATION
// ======================================

const counters =
document.querySelectorAll(".trust-grid h3");

let counterStarted = false;

function startCounters() {

  if (counterStarted) return;

  const section =
  document.querySelector(".trust-section");

  if (!section) return;

  const sectionTop =
  section.getBoundingClientRect().top;

  if (sectionTop < window.innerHeight - 100) {

    counters.forEach(counter => {

      const targetText =
      counter.innerText;

      const target =
      parseInt(targetText);

      let count = 0;

      const speed = target / 100;

      function updateCounter() {

        count += speed;

        if (count < target) {

          counter.innerText =
          Math.floor(count) + "+";

          requestAnimationFrame(updateCounter);

        } else {

          counter.innerText = targetText;

        }

      }

      updateCounter();

    });

    counterStarted = true;

  }

}

window.addEventListener(
  "scroll",
  startCounters
);

window.addEventListener(
  "load",
  startCounters
);

// ======================================
// SMOOTH PAGE TRANSITION
// ======================================

document.querySelectorAll("a").forEach(link => {

  const href = link.getAttribute("href");

  if (
    href &&
    !href.startsWith("#") &&
    !href.startsWith("http")
  ) {

    link.addEventListener("click", function(e) {

      e.preventDefault();

      document.body.style.opacity = "0";

      document.body.style.transition =
      "0.4s ease";

      setTimeout(() => {

        window.location.href = href;

      }, 300);

    });

  }

});

// ======================================
// PAGE LOAD FADE EFFECT
// ======================================

window.addEventListener("load", () => {

  document.body.style.opacity = "0";

  setTimeout(() => {

    document.body.style.transition =
    "0.5s ease";

    document.body.style.opacity = "1";

  }, 100);

});

// ======================================
// PREVENT MENU BUG ON RESIZE
// ======================================

window.addEventListener("resize", () => {

  if (window.innerWidth > 992) {

    mobileMenu.classList.remove("active");

    const icon = menuBtn.querySelector("i");

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");

  }

});

// ======================================
// PARALLAX EFFECT FOR HERO
// ======================================

window.addEventListener("scroll", () => {

  const heroSection =
  document.querySelector(".hero-bg");

  if (heroSection) {

    const scrollValue = window.scrollY;

    heroSection.style.backgroundPositionY =
    `${scrollValue * 0.4}px`;

  }

});

// ======================================
// IMAGE ZOOM EFFECT ON CARD HOVER
// ======================================

const projectImages =
document.querySelectorAll(".project-image img");

projectCards.forEach((card, index) => {

  card.addEventListener("mouseenter", () => {

    if (projectImages[index]) {

      projectImages[index].style.transform =
      "scale(1.08)";

    }

  });

  card.addEventListener("mouseleave", () => {

    if (projectImages[index]) {

      projectImages[index].style.transform =
      "scale(1)";

    }

  });

});

// ======================================
// SCROLL TO TOP ON PAGE REFRESH
// ======================================

window.onbeforeunload = function () {

  window.scrollTo(0, 0);

};
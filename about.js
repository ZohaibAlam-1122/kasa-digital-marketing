// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {

  mobileMenu.classList.toggle("active");

  const icon = menuBtn.querySelector("i");

  if (mobileMenu.classList.contains("active")) {

    icon.classList.remove("fa-bars");
    icon.classList.add("fa-xmark");

  } else {

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");

  }

});

// CLOSE MENU

const mobileLinks = document.querySelectorAll(".mobile-menu .nav-link");

mobileLinks.forEach(link => {

  link.addEventListener("click", () => {

    mobileMenu.classList.remove("active");

    const icon = menuBtn.querySelector("i");

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");

  });

});

// NAVBAR SCROLL

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

  if (window.scrollY > 50) {

    navbar.classList.add("scrolled");

  } else {

    navbar.classList.remove("scrolled");

  }

});

// SCROLL REVEAL

const revealElements = document.querySelectorAll(
  ".about-card, .story-image, .trust-grid div"
);

function revealOnScroll() {

  const windowHeight = window.innerHeight;

  revealElements.forEach(element => {

    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {

      element.style.opacity = "1";
      element.style.transform = "translateY(0px)";

    }

  });

}

revealElements.forEach(element => {

  element.style.opacity = "0";
  element.style.transform = "translateY(40px)";
  element.style.transition = "0.7s ease";

});

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// COUNTER

const counters = document.querySelectorAll(".trust-grid h3");

let started = false;

function startCounters() {

  if (started) return;

  const section = document.querySelector(".trust-section");

  const sectionTop = section.getBoundingClientRect().top;

  if (sectionTop < window.innerHeight - 100) {

    counters.forEach(counter => {

      const targetText = counter.innerText;

      const target = parseInt(targetText);

      let count = 0;

      const speed = target / 100;

      const updateCounter = () => {

        count += speed;

        if (count < target) {

          if (targetText.includes("%")) {

            counter.innerText = Math.floor(count) + "%";

          } else {

            counter.innerText = Math.floor(count) + "+";

          }

          requestAnimationFrame(updateCounter);

        } else {

          counter.innerText = targetText;

        }

      };

      updateCounter();

    });

    started = true;

  }

}

window.addEventListener("scroll", startCounters);

// RESIZE FIX

window.addEventListener("resize", () => {

  if (window.innerWidth > 992) {

    mobileMenu.classList.remove("active");

    const icon = menuBtn.querySelector("i");

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");

  }

});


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



const mobileLinks = document.querySelectorAll(".mobile-menu .nav-link");

mobileLinks.forEach(link => {

  link.addEventListener("click", () => {

    mobileMenu.classList.remove("active");

    const icon = menuBtn.querySelector("i");

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");

  });

});



const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

  if (window.scrollY > 50) {

    navbar.classList.add("scrolled");

  } else {

    navbar.classList.remove("scrolled");

  }

});



const currentPage = window.location.pathname.split("/").pop();

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

  const href = link.getAttribute("href");

  if (href === currentPage) {

    link.classList.add("active");

  }

});



const revealElements = document.querySelectorAll(
  ".service-card, .testimonial-card, .process-card"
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



const buttons = document.querySelectorAll(".btn-premium");

buttons.forEach(button => {

  button.addEventListener("mouseenter", () => {

    button.style.transform = "translateY(-4px)";

  });

  button.addEventListener("mouseleave", () => {

    button.style.transform = "translateY(0px)";

  });

});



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
window.addEventListener("load", startCounters);



window.addEventListener("resize", () => {

  if (window.innerWidth > 992) {

    mobileMenu.classList.remove("active");

    const icon = menuBtn.querySelector("i");

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");

  }

});



const heroContent = document.querySelector(".hero-content");

window.addEventListener("load", () => {

  heroContent.style.opacity = "0";
  heroContent.style.transform = "translateY(30px)";

  setTimeout(() => {

    heroContent.style.transition = "1s ease";
    heroContent.style.opacity = "1";
    heroContent.style.transform = "translateY(0px)";

  }, 200);

});



document.querySelectorAll("a").forEach(link => {

  const href = link.getAttribute("href");

  
  if (
    href &&
    !href.startsWith("#") &&
    !href.startsWith("http") &&
    !link.hasAttribute("target")
  ) {

    link.addEventListener("click", function(e) {

      e.preventDefault();

      document.body.style.opacity = "0";

      setTimeout(() => {

        window.location.href = href;

      }, 400);

    });

  }

});



window.addEventListener("pageshow", () => {

  document.body.style.opacity = "1";

});



const cards = document.querySelectorAll(
  ".service-card, .testimonial-card, .process-card"
);

cards.forEach(card => {

  card.addEventListener("mouseenter", () => {

    card.style.transform = "translateY(-12px)";

  });

  card.addEventListener("mouseleave", () => {

    card.style.transform = "translateY(0px)";

  });

});



const icons = document.querySelectorAll(".icon-circle");

icons.forEach(icon => {

  icon.addEventListener("mouseenter", (e) => {

    e.stopPropagation();

  });

});



window.onbeforeunload = function () {

  window.scrollTo(0, 0);

};




window.addEventListener(
  "scroll",
  () => {},
  { passive:true }
);



window.addEventListener("load", () => {

  document.body.classList.add("loaded");

});


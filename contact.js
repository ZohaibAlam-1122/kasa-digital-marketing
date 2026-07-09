// ===============================
// MOBILE MENU TOGGLE
// ===============================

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

// ===============================
// CLOSE MENU ON LINK CLICK
// ===============================

const mobileLinks = document.querySelectorAll(".mobile-menu .nav-link");

mobileLinks.forEach(link => {

  link.addEventListener("click", () => {

    mobileMenu.classList.remove("active");

    const icon = menuBtn.querySelector("i");

    icon.classList.remove("fa-xmark");
    icon.classList.add("fa-bars");

  });

});

// ===============================
// NAVBAR SCROLL EFFECT
// ===============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

  if (window.scrollY > 50) {

    navbar.classList.add("scrolled");

  } else {

    navbar.classList.remove("scrolled");

  }

});

// ===============================
// HERO FADE EFFECT
// ===============================

const heroContent = document.querySelector(".hero-content");

window.addEventListener("load", () => {

  setTimeout(() => {

    heroContent.style.transition = "1s ease";

    heroContent.style.opacity = "1";

    heroContent.style.transform = "translateY(0px)";

  }, 200);

});

// ===============================
// TAG ACTIVE EFFECT
// ===============================

const tags = document.querySelectorAll('.interest-tags span');

tags.forEach(tag => {

  tag.addEventListener('click', () => {

    tags.forEach(remove => {
      remove.classList.remove('active-tag');
    });

    tag.classList.add('active-tag');

  });

});

// ===============================
// FORM SUBMIT TO WHATSAPP
// ===============================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(e){

  e.preventDefault();

  const name =
  document.getElementById("name").value;

  const email =
  document.getElementById("email").value;

  const phone =
  document.getElementById("phone").value;

  const country =
  document.getElementById("country").value;

  const message =
  document.getElementById("message").value;

  const selectedTag =
  document.querySelector('.active-tag').innerText;

  const whatsappNumber = "923110718971";

  const whatsappMessage =
`*New Contact Form Submission*

👤 Name: ${name}

📧 Email: ${email}

📱 Phone: ${phone}

🌍 Country: ${country}

🎯 Interested In: ${selectedTag}

📝 Message:
${message}`;

  const whatsappURL =
`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  window.open(whatsappURL, "_blank");

});

// ===============================
// PAGE TRANSITION EFFECT
// ===============================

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

// ===============================
// PAGE LOAD FADE IN
// ===============================

window.addEventListener("pageshow", () => {

  document.body.style.opacity = "1";

});
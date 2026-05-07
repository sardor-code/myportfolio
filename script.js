// ======================
// NAVBAR SHADOW
// ======================

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 30) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});


// ======================
// MOBILE MENU
// ======================

const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");
const mobileLinks = document.querySelectorAll(".mobile-link");

burger.addEventListener("click", () => {
  burger.classList.toggle("open");
  mobileMenu.classList.toggle("open");
});

// Mobile link bosilganda menu yopiladi
mobileLinks.forEach(link => {
  link.addEventListener("click", () => {
    burger.classList.remove("open");
    mobileMenu.classList.remove("open");
  });
});


// ======================
// SMOOTH SCROLL
// ======================

function scrollTo(sectionId) {
  const section = document.getElementById(sectionId);

  if (section) {
    section.scrollIntoView({
      behavior: "smooth"
    });
  }
}


// ======================
// REVEAL ANIMATION
// ======================

const reveals = document.querySelectorAll(".reveal");

const revealOnScroll = () => {
  const windowHeight = window.innerHeight;

  reveals.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      element.classList.add("visible");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


// ======================
// ACTIVE NAV LINK
// ======================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});


// ======================
// TYPING EFFECT (OPTIONAL)
// ======================

const heroTitle = document.querySelector(".hero h1");

if (heroTitle) {

  const originalText = heroTitle.innerHTML;

  heroTitle.innerHTML = "";

  let i = 0;

  const typing = () => {

    if (i < originalText.length) {
      heroTitle.innerHTML += originalText.charAt(i);
      i++;

      setTimeout(typing, 25);
    }
  };

  typing();
}


// ======================
// PROJECT CARD HOVER
// ======================

const cards = document.querySelectorAll(".project-card");

cards.forEach(card => {

  card.addEventListener("mousemove", (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.background = `
      radial-gradient(
        circle at ${x}px ${y}px,
        rgba(200,169,110,0.08),
        white 45%
      )
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.background = "#fff";
  });

});


// ======================
// PRELOADER EFFECT
// ======================

window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});


// ======================
// PARALLAX HERO IMAGE
// ======================

const profileImage = document.querySelector(".profile-image img");

window.addEventListener("scroll", () => {

  if (profileImage) {

    let scrollValue = window.scrollY;

    profileImage.style.transform = `translateY(${scrollValue * 0.08}px) scale(1.02)`;
  }

});


// ======================
// BUTTON RIPPLE EFFECT
// ======================

const buttons = document.querySelectorAll(".btn-primary, .btn-outline");

buttons.forEach(button => {

  button.addEventListener("click", function (e) {

    const circle = document.createElement("span");

    const diameter = Math.max(
      button.clientWidth,
      button.clientHeight
    );

    const radius = diameter / 2;

    circle.style.width = circle.style.height = `${diameter}px`;

    circle.style.left = `${e.clientX - button.offsetLeft - radius}px`;

    circle.style.top = `${e.clientY - button.offsetTop - radius}px`;

    circle.classList.add("ripple");

    const ripple = button.querySelector(".ripple");

    if (ripple) {
      ripple.remove();
    }

    button.appendChild(circle);
  });

});
console.log("Hello world!");

///////////////////////////////////////////////////////////
// Set current year
const yearEl = document.querySelector(".year");
const currentYear = new Date().getFullYear();
yearEl.textContent = currentYear;

///////////////////////////////////////////////////////////
// Make mobile navigation work

const btnNavEl = document.querySelector(".btn-mobile-nav");
const headerEl = document.querySelector(".header");
const mainNavLinks = document.querySelectorAll(".main-nav-link");

btnNavEl.addEventListener("click", (e) => {
  headerEl.classList.toggle("nav-open");
});

mainNavLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (headerEl.classList.contains("nav-open")) {
      headerEl.classList.remove("nav-open");
    }
  });
});

///////////////////////////////////////////////////////////
// Sticky navigation

const sectionHeroEl = document.querySelector(".section-hero");

const obs = new IntersectionObserver(
  function (entries) {
    const ent = entries[0];

    if (ent.isIntersecting) {
      headerEl.classList.remove("sticky");
      sectionHeroEl.style.marginTop = "0";
    } else {
      headerEl.classList.add("sticky");
      sectionHeroEl.style.marginTop = "9.6rem";
    }
  },
  {
    // In the viewport
    root: null,
    threshold: 0,
    rootMargin: "-80px",
  }
);
obs.observe(sectionHeroEl);

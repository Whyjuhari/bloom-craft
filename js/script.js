// ─── NAVBAR SCROLL EFFECT ───
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

// ─── SCROLL REVEAL ───
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger delay based on sibling index
        const siblings = entry.target.parentElement.children;
        let idx = 0;
        for (let j = 0; j < siblings.length; j++) {
          if (siblings[j] === entry.target) {
            idx = j;
            break;
          }
        }
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, idx * 120);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 },
);

reveals.forEach((el) => observer.observe(el));

// ─── SMOOTH SCROLL FOR NAV ───
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const menuBar = document.querySelector(".menu-bar");
  const navLinks = document.querySelector(".nav-links");
  const closeBtn = document.querySelector(".close-btn");

  const closeSidebar = () => {
    navLinks.classList.remove("active");
  };

  if (menuBar && navLinks) {
    menuBar.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });

    window.addEventListener("scroll", closeSidebar);
  }

  closeBtn.addEventListener("click", closeSidebar);
});

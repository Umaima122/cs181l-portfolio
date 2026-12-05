// 1. Highlight the navigation link for the section currently on screen.
const navLinks = Array.from(document.querySelectorAll('.nav-list a'));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.removeAttribute('aria-current'));
      const active = navLinks.find(
        (link) => link.getAttribute('href') === '#' + entry.target.id
      );
      if (active) active.setAttribute('aria-current', 'true');
    });
  },
  { rootMargin: '-45% 0px -50% 0px' }
);

sections.forEach((section) => observer.observe(section));

// 2. Fill in the current year in the footer.
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

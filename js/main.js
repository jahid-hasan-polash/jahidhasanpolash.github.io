/* ============================================================
   Main — Initialization, Scroll Behaviour, Observers
   ============================================================ */

/* ── 1. Render all sections ─────────────────────────────────── */
document.getElementById('app').innerHTML =
  renderHero()      +
  renderAbout()     +
  renderExperience()+
  renderEducation() +
  renderSkills()    +
  renderContact();

document.getElementById('year').textContent = new Date().getFullYear();

/* ── 2. Navbar: scroll effect ───────────────────────────────── */
const navbar = document.getElementById('navbar');

function onScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 24);
  updateActiveLink();
}
window.addEventListener('scroll', onScroll, { passive: true });

/* ── 3. Navbar: highlight active section link ───────────────── */
const NAV_SECTIONS = ['hero', 'about', 'experience', 'education', 'skills', 'contact'];

function updateActiveLink() {
  let current = NAV_SECTIONS[0];
  NAV_SECTIONS.forEach((id) => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 80) current = id;
  });
  document.querySelectorAll('.nav-links a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
}

/* ── 4. Navbar: mobile toggle ───────────────────────────────── */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile menu when a link is tapped
navLinks.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ── 5. Scroll-reveal (IntersectionObserver) ────────────────── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (isIntersecting) {
        target.classList.add('visible');
        revealObserver.unobserve(target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

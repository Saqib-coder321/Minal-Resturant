/* ═══════════════════════════════════════════
   Minal Restaurant & BBQ — Main JavaScript
   ═══════════════════════════════════════════ */

'use strict';

/* ── 1. AUTO YEAR IN FOOTER ── */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();


/* ── 2. HEADER: ADD .scrolled CLASS ON SCROLL ── */
const header = document.getElementById('site-header');

function handleHeaderScroll() {
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleHeaderScroll, { passive: true });
handleHeaderScroll(); // run once on load


/* ── 3. HAMBURGER MENU (mobile) ── */
const hamburger = document.getElementById('hamburger');
const navDrawer  = document.getElementById('nav-drawer');

if (hamburger && navDrawer) {
  hamburger.addEventListener('click', () => {
    const isOpen = navDrawer.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close drawer when a link is clicked
  navDrawer.querySelectorAll('.drawer-link').forEach(link => {
    link.addEventListener('click', () => {
      navDrawer.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close drawer on outside click
  document.addEventListener('click', (e) => {
    if (!header.contains(e.target) && !navDrawer.contains(e.target)) {
      navDrawer.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
}


/* ── 4. SCROLL REVEAL (Intersection Observer) ── */
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Stagger cards in grids
          const siblings = entry.target.parentElement.querySelectorAll('.reveal');
          const index    = Array.from(siblings).indexOf(entry.target);
          const delay    = Math.min(index * 80, 400); // max 400ms stagger

          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);

          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(el => revealObserver.observe(el));
} else {
  // Fallback: just show everything
  revealEls.forEach(el => el.classList.add('visible'));
}


/* ── 5. ACTIVE NAV LINK HIGHLIGHTING ── */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('nav a');

function highlightNav() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', highlightNav, { passive: true });


/* ── 6. SMOOTH ANCHOR SCROLLING (for older browsers) ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href').slice(1);
    const target   = document.getElementById(targetId);
    if (!target) return;

    e.preventDefault();
    const offset = header ? header.offsetHeight : 72;
    const top    = target.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ── 7. HIDE MOBILE CTA WHEN AT VERY TOP ── */
const mobileCta = document.getElementById('mobile-cta');

if (mobileCta) {
  window.addEventListener('scroll', () => {
    if (window.scrollY < 200) {
      mobileCta.style.transform = 'translateY(100%)';
      mobileCta.style.opacity   = '0';
    } else {
      mobileCta.style.transform = 'translateY(0)';
      mobileCta.style.opacity   = '1';
    }
  }, { passive: true });

  // Smooth transition
  mobileCta.style.transition = 'transform 0.3s ease, opacity 0.3s ease';
}

// =========================================================
// RAHUL EISEN — PORTFOLIO — SCRIPT
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Footer year ----
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Mobile nav toggle ----
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');

  if (burger && navLinks) {
    const setOpen = (open) => {
      burger.classList.toggle('is-open', open);
      navLinks.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
    };
    burger.addEventListener('click', () => setOpen(!navLinks.classList.contains('is-open')));
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
  }

  // ---- Nav background once the page scrolls ----
  const navbar = document.getElementById('navbar');
  if (navbar) {
    const onScroll = () => navbar.classList.toggle('is-scrolled', window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---- Contact form (static demo — no backend wired up) ----
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  if (form && formNote) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      formNote.textContent = "Thanks! This is a static form — connect it to an email service (e.g. Formspree) to receive real messages.";
      formNote.classList.add('success');
      form.reset();
    });
  }

  // ---- Scroll reveal ----
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = document.querySelectorAll(
    '.meta-row, .about .display, .about__photo, .about__body, .stat, .toolkit__group, ' +
    '.experience__aside, .xp__row, .section-head, .work-card, .testi-card, ' +
    '.contact__text, .contact__form, .footer__name'
  );

  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealTargets.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(i % 4) * 70}ms`;
      io.observe(el);
    });
  }

});

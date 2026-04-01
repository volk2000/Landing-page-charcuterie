/* ═══════════════════════════════════════
   K&S GOURMET — app.js
   ═══════════════════════════════════════ */
 
document.addEventListener('DOMContentLoaded', () => {
 
  /* ──────────────────────────────
     1. NAVBAR — shrink on scroll
  ────────────────────────────── */
  const nav = document.getElementById('nav');
 
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });
 
 
  /* ──────────────────────────────
     2. MOBILE MENU
  ────────────────────────────── */
  const mobMenu = document.getElementById('mobMenu');
 
  window.toggleMenu = () => mobMenu.classList.toggle('open');
  window.closeMenu  = () => mobMenu.classList.remove('open');
 
  mobMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobMenu.classList.remove('open'));
  });
 
  document.addEventListener('click', (e) => {
    const ham = document.getElementById('ham');
    if (!mobMenu.contains(e.target) && !ham.contains(e.target)) {
      mobMenu.classList.remove('open');
    }
  });
 
 
  /* ──────────────────────────────
     3. SCROLL REVEAL
  ────────────────────────────── */
  const revealItems = document.querySelectorAll('.reveal');
 
  if (!('IntersectionObserver' in window)) {
    // Fallback: mostrar todo si el navegador no soporta IntersectionObserver
    revealItems.forEach(el => el.classList.add('in'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('in'), i * 80);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
 
    revealItems.forEach(el => revealObserver.observe(el));
  }
 
 
  /* ──────────────────────────────
     4. SMOOTH SCROLL
  ────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = nav.offsetHeight;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
 
 
  /* ──────────────────────────────
     5. ACTIVE NAV LINK highlight
  ────────────────────────────── */
  const sections   = document.querySelectorAll('section[id], div[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');
 
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--gold)' : '';
        });
      }
    });
  }, { threshold: 0.4 });
 
  sections.forEach(sec => sectionObserver.observe(sec));
 
});
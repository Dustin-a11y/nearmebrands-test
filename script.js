// Custom cursor
const glow = document.getElementById('cursorGlow');
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');

if (window.matchMedia('(hover: hover)').matches) {
  document.addEventListener('mousemove', e => {
    // Dot follows instantly
    if (dot) { dot.style.left = e.clientX + 'px'; dot.style.top = e.clientY + 'px'; }
    // Ring follows with slight lag
    if (ring) { ring.style.left = e.clientX + 'px'; ring.style.top = e.clientY + 'px'; }
    // Glow follows smoothly
    if (glow) { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; }
  });

  // Grow ring on hover over links/buttons
  document.querySelectorAll('a, button, .brand-card, .loc').forEach(el => {
    el.addEventListener('mouseenter', () => {
      if (ring) { ring.style.width = '56px'; ring.style.height = '56px'; ring.style.borderColor = 'rgba(251,192,102,0.8)'; }
      if (dot) { dot.style.transform = 'translate(-50%, -50%) scale(1.5)'; }
    });
    el.addEventListener('mouseleave', () => {
      if (ring) { ring.style.width = '32px'; ring.style.height = '32px'; ring.style.borderColor = 'rgba(251,192,102,0.4)'; }
      if (dot) { dot.style.transform = 'translate(-50%, -50%) scale(1)'; }
    });
  });
}

// Mobile nav — full screen overlay
const toggle = document.querySelector('.nav__toggle');
const menu = document.querySelector('.nav__menu');
toggle?.addEventListener('click', () => {
  menu.classList.toggle('active');
  document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
});
document.querySelectorAll('.nav__menu a').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.brand, .philosophy__inner, .philosophy__item, .loc, .locations__header').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Stagger philosophy items
document.querySelectorAll('.philosophy__item').forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.15}s`;
});

// Parallax hero
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const scroll = window.scrollY;
      const bg = document.querySelector('.hero__bg');
      if (bg && scroll < window.innerHeight) {
        bg.style.transform = `scale(1.1) translateY(${scroll * 0.2}px)`;
      }
      ticking = false;
    });
    ticking = true;
  }
});

// Nav blend mode fix — turn off blend on scroll past hero
const nav = document.querySelector('.nav');
const heroHeight = window.innerHeight;
window.addEventListener('scroll', () => {
  if (window.scrollY > heroHeight * 0.8) {
    nav.style.mixBlendMode = 'normal';
    nav.style.background = 'rgba(5,5,5,0.95)';
    nav.style.backdropFilter = 'blur(20px)';
  } else {
    nav.style.mixBlendMode = 'difference';
    nav.style.background = 'transparent';
    nav.style.backdropFilter = 'none';
  }
});

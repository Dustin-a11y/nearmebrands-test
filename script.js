// Mobile nav toggle
const toggle = document.querySelector('.nav__toggle');
const menu = document.querySelector('.nav__menu');
toggle?.addEventListener('click', () => {
  menu.classList.toggle('active');
});

// Close menu on link click
document.querySelectorAll('.nav__menu a').forEach(link => {
  link.addEventListener('click', () => menu.classList.remove('active'));
});

// Scroll animations — fade in on intersection
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.brand-card, .location-card, .story__img-wrap, .story__text, .section-header').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Add CSS for reveal animation
const style = document.createElement('style');
style.textContent = `
  .reveal {
    opacity: 0;
    transform: translateY(40px);
    transition: opacity 0.8s ease, transform 0.8s ease;
  }
  .revealed {
    opacity: 1;
    transform: translateY(0);
  }
  .brand-card.reveal { transition-delay: 0s; }
  .brand-card.reveal:nth-child(2) { transition-delay: 0.15s; }
  .brand-card.reveal:nth-child(3) { transition-delay: 0.3s; }
  .location-card.reveal:nth-child(2) { transition-delay: 0.15s; }
  .location-card.reveal:nth-child(3) { transition-delay: 0.3s; }
`;
document.head.appendChild(style);

// Parallax hero on scroll
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero__bg-img');
  if (hero) {
    const scroll = window.scrollY;
    hero.style.transform = `translateY(${scroll * 0.3}px)`;
  }
});

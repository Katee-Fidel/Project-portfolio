// Tiny, dependency-free enhancements. Keep this file small for performance.

// 1. Dynamic year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// 2. Reveal-on-scroll for sections (uses IntersectionObserver — no libs)
const revealables = document.querySelectorAll('.section, .hero-copy, .case-card');
revealables.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
});

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealables.forEach(el => io.observe(el));

// 3. Respect reduced-motion preference
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealables.forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'none';
    el.style.transition = 'none';
  });
}
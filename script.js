// =====================================================
//  NSSPL Hire — Page Switcher
// =====================================================

const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.nav-link');

function switchPage(target) {
  // Update pages
  pages.forEach(p => {
    if (p.id === target) {
      p.classList.add('active');
    } else {
      p.classList.remove('active');
    }
  });

  // Update nav links
  navLinks.forEach(l => {
    if (l.dataset.target === target) {
      l.classList.add('active');
    } else {
      l.classList.remove('active');
    }
  });

  // Update body data attribute for any page-specific styling hooks
  document.body.setAttribute('data-page', target);

  // Smooth scroll to top of the page
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Bind all elements with data-target attribute
document.querySelectorAll('[data-target]').forEach(el => {
  el.addEventListener('click', (e) => {
    const target = el.dataset.target;
    if (target && document.getElementById(target)) {
      e.preventDefault();
      switchPage(target);
    }
  });
});

// Keyboard shortcut: 1, 2, 3 to switch pages quickly (handy for demos)
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.key === '1') switchPage('home');
  if (e.key === '2') switchPage('professionals');
  if (e.key === '3') switchPage('candidates');
});

// Subtle scroll-reveal for sections
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.how-step, .bento-cell, .price-card, .why-item, .testi-card, .split-card').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `opacity .6s ease ${i * 0.05}s, transform .6s ease ${i * 0.05}s`;
  io.observe(el);
});

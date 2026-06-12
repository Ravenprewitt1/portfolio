// Simple scroll reveal + parallax
(() => {
  const reveals = document.querySelectorAll('.reveal');
  const parallaxTargets = document.querySelectorAll('[data-parallax]');

  // IntersectionObserver for reveal
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in-view');
      }
    });
  }, {threshold: 0.12});

  reveals.forEach(r => io.observe(r));

  // Parallax using requestAnimationFrame
  let latest = 0;
  let ticking = false;

  function onScroll() {
    latest = window.scrollY || window.pageYOffset;
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }

  function updateParallax() {
    const y = latest;
    parallaxTargets.forEach(el => {
      const depth = parseFloat(el.getAttribute('data-parallax')) || 0.18;
      const movement = Math.round(y * depth);
      el.style.setProperty('--parallax', movement + 'px');
    });
    // background subtle move
    document.body.style.setProperty('--bg-parallax', Math.round(y * 0.06) + 'px');
    ticking = false;
  }

  window.addEventListener('scroll', onScroll, {passive: true});

  // Initialize reveals (for content already in view)
  document.addEventListener('DOMContentLoaded', () => {
    reveals.forEach(r => {
      // if in view already
      const rect = r.getBoundingClientRect();
      if (rect.top < window.innerHeight) r.classList.add('in-view');
    });
    // initial parallax
    updateParallax();
  });
})();

// Staggered reveal for project cards: observe the projects grid and reveal children with a delay
(function(){
  const grids = document.querySelectorAll('.projects-grid');
  if (!grids.length) return;

  const gridObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const grid = entry.target;
      if (entry.isIntersecting && !grid.dataset.staggered) {
        const cards = Array.from(grid.querySelectorAll('.card'));
        cards.forEach((card, i) => {
          const delay = i * 120; // ms stagger
          setTimeout(() => card.classList.add('in-view'), delay);
        });
        grid.dataset.staggered = 'true';
      }
    });
  }, {threshold: 0.14});

  grids.forEach(g => gridObserver.observe(g));
})();

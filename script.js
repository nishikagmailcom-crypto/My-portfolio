(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const navLinks = nav.querySelectorAll('a');
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('is-open', open);
  });
  navLinks.forEach(link => link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('is-open');
  }));

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const targets = document.querySelectorAll('.section-label, .about-grid > *, .skills-heading, .skill-row, .project-card, .moments-heading, .moment-card, .moment-note, .contact-content');
    targets.forEach((element, index) => {
      element.classList.add('reveal');
      if (element.matches('.skill-row, .moment-card, .project-card')) element.style.transitionDelay = `${(index % 4) * 70}ms`;
    });
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    targets.forEach(element => observer.observe(element));
  }

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (finePointer.matches && !reducedMotion) {
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    let pointerX = -100, pointerY = -100, ringX = -100, ringY = -100, frame;
    document.body.classList.add('has-custom-cursor');
    window.addEventListener('pointermove', event => {
      pointerX = event.clientX; pointerY = event.clientY;
      dot.style.left = `${pointerX}px`; dot.style.top = `${pointerY}px`;
      if (!frame) frame = requestAnimationFrame(moveRing);
    }, { passive: true });
    function moveRing() {
      ringX += (pointerX - ringX) * 0.22; ringY += (pointerY - ringY) * 0.22;
      ring.style.left = `${ringX}px`; ring.style.top = `${ringY}px`;
      if (Math.abs(pointerX - ringX) + Math.abs(pointerY - ringY) > 0.15) frame = requestAnimationFrame(moveRing);
      else frame = null;
    }
    document.querySelectorAll('a, button').forEach(target => {
      target.addEventListener('pointerenter', () => { ring.classList.add('is-hover'); dot.classList.add('is-hover'); });
      target.addEventListener('pointerleave', () => { ring.classList.remove('is-hover'); dot.classList.remove('is-hover'); });
    });
    document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
    document.addEventListener('mouseenter', () => { dot.style.opacity = '1'; ring.style.opacity = '1'; });
  }
})();

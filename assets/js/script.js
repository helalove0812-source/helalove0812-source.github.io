'use strict';

const sidebar = document.querySelector('[data-sidebar]');
const sidebarBtn = document.querySelector('[data-sidebar-btn]');
const navigationLinks = Array.from(document.querySelectorAll('.navbar-link'));
const sections = Array.from(document.querySelectorAll('section[id]'));
const revealTargets = Array.from(document.querySelectorAll('[data-reveal]'));
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener('click', () => {
    sidebar.classList.toggle('active');
  });
}

navigationLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');

    if (!targetId || !targetId.startsWith('#')) {
      return;
    }

    const targetSection = document.querySelector(targetId);

    if (!targetSection) {
      return;
    }

    event.preventDefault();
    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

    navigationLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
  });
});

const setActiveSection = () => {
  const offset = window.scrollY + 180;
  let activeId = sections[0]?.id;

  sections.forEach((section) => {
    if (section.offsetTop <= offset) {
      activeId = section.id;
    }
  });

  navigationLinks.forEach((link) => {
    const isActive = link.getAttribute('href') === `#${activeId}`;
    link.classList.toggle('active', isActive);
  });
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }

    entry.target.classList.add('is-visible');
    revealObserver.unobserve(entry.target);
  });
}, {
  threshold: 0.18,
  rootMargin: '0px 0px -8% 0px',
});

window.addEventListener('scroll', setActiveSection);
window.addEventListener('load', () => {
  document.body.classList.add('page-ready');
  setActiveSection();

  if (prefersReducedMotion.matches) {
    revealTargets.forEach((target) => target.classList.add('is-visible'));
    return;
  }

  revealTargets.forEach((target) => revealObserver.observe(target));
});

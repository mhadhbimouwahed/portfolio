const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}

const parallaxLayers = document.querySelectorAll('.parallax-layer[data-parallax-speed]');
if (parallaxLayers.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let updatePending = false;
  const updateParallax = () => {
    parallaxLayers.forEach((layer) => {
      const speed = Number(layer.dataset.parallaxSpeed);
      layer.style.setProperty('--parallax-offset', `${window.scrollY * speed}px`);
    });
    updatePending = false;
  };
  const scheduleUpdate = () => {
    if (!updatePending) {
      updatePending = true;
      window.requestAnimationFrame(updateParallax);
    }
  };

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  updateParallax();
}

const header = document.querySelector('.top');
const menuToggle = header?.querySelector('.menu-toggle');
const menuDialog = document.getElementById('mobile-menu');
const menuClose = menuDialog?.querySelector('.menu-close');
const mobileNavigation = menuDialog?.querySelector('#mobile-navigation');

if (menuToggle && menuDialog && menuClose && mobileNavigation) {
  const setMenuOpen = (open) => {
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  };

  menuToggle.addEventListener('click', () => {
    menuDialog.showModal();
    setMenuOpen(true);
  });

  menuClose.addEventListener('click', () => menuDialog.close());

  mobileNavigation.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) {
      menuDialog.close();
    }
  });

  menuDialog.addEventListener('click', (event) => {
    if (event.target === menuDialog) {
      menuDialog.close();
    }
  });

  menuDialog.addEventListener('close', () => setMenuOpen(false));
}

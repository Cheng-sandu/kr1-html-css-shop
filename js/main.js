/* =========================================================
   main.js — бургер-меню, тёмная тема
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.getElementById('mainNav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (window.matchMedia('(max-width: 767px)').matches) {
          mainNav.classList.remove('is-open');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  const themeBtn = document.querySelector('#theme-toggle');
  if (themeBtn) {
    const saved = Storage.get('kr4_theme', 'light');
    if (saved === 'dark') document.body.classList.add('theme-dark');
    themeBtn.textContent = saved === 'dark' ? '☀' : '🌙';

    themeBtn.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('theme-dark');
      Storage.set('kr4_theme', isDark ? 'dark' : 'light');
      themeBtn.textContent = isDark ? '☀' : '🌙';
    });
  }
});
// Lets CSS know JavaScript is available
document.documentElement.classList.add('js');

// ---------- Mobile menu ----------
const button = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  button.setAttribute('aria-expanded', open);
  button.textContent = open ? 'Close' : 'Menu';
}

button.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.matches('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// ---------- Reveal project cards and highlight the current section ----------
if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        reveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));

  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      menu.querySelectorAll('a').forEach(link =>
        link.classList.toggle('active', link.hash === '#' + entry.target.id));
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('main section').forEach(s => spy.observe(s));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
}

// ---------- Footer year ----------
document.getElementById('year').textContent = new Date().getFullYear();

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');

if (menuToggle && navigation) {
  menuToggle.hidden = false;

  const setMenu = (open) => {
    menuToggle.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('menu-open', open);
  };

  menuToggle.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') === 'false');
  });
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuToggle.focus();
    }
  });
}

const valuation = document.querySelector('.valuation-form');
valuation?.addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#valuation-status').textContent =
    'Demo complete. Your information has not been sent.';
});

const gallery = document.querySelector('.gallery-dialog');
if (gallery?.showModal) {
  const enlarged = gallery.querySelector('img');
  document.querySelectorAll('[data-gallery]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      enlarged.src = link.href;
      enlarged.alt = link.querySelector('img').alt;
      gallery.showModal();
    });
  });
  gallery.addEventListener('click', (event) => {
    if (event.target === gallery) gallery.close();
  });
}

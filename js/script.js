const openBtn = document.querySelector('.header-burger-menu-button');
const closeBtn = document.querySelector('.burger-menu-close-button');
const menu = document.querySelector('.header-burger-menu');

function setMenuState(isOpen) {
  menu.classList.toggle('is-open', isOpen);
  openBtn.setAttribute('aria-expanded', String(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

openBtn.addEventListener('click', () => setMenuState(true));
closeBtn.addEventListener('click', () => setMenuState(false));

menu.addEventListener('click', (event) => {
  if (event.target === menu) {
    setMenuState(false);
  }
});

menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuState(false));
});

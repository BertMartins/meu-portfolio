const menu = document.querySelector('#menu');
const toggle = document.querySelector('.toggle');
const links = [...menu.querySelectorAll('a')];
const sections = links.map(link => document.querySelector(link.hash));

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
  if (open) links[0].focus({ preventScroll: true });
}

document.addEventListener('click', event => {
  setMenu(toggle.contains(event.target) && !menu.classList.contains('open'));
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

function highlightSection() {
  const current = sections.findLast(section => section.getBoundingClientRect().top <= 110);
  links.forEach((link, index) => {
    if (sections[index] === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', highlightSection, { passive: true });
highlightSection();

const gallery = document.querySelector('#galeria');
const [previous, next] = document.querySelectorAll('.controls button');

function updateControls() {
  previous.disabled = gallery.scrollLeft <= 1;
  next.disabled = gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth - 1;
}

function moveGallery(direction) {
  const [first, second] = gallery.children;
  gallery.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft) });
}

previous.addEventListener('click', () => moveGallery(-1));
next.addEventListener('click', () => moveGallery(1));
gallery.addEventListener('scroll', updateControls, { passive: true });
new ResizeObserver(updateControls).observe(gallery);
updateControls();

const viewer = document.querySelector('#viewer');
const screens = viewer.querySelector('.screens');
document.querySelectorAll('.cover').forEach(cover => {
  cover.addEventListener('click', () => {
    viewer.querySelector('h3').textContent = cover.closest('.project').querySelector('h3').textContent;
    screens.replaceChildren(...Array.from(cover.querySelectorAll('img'), img => img.cloneNode()));
    viewer.showModal();
    viewer.scrollTop = 0;
  });
});

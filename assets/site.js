const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const menu = one('button.menu');
function setMenu(open) {
  menu.setAttribute('aria-expanded', open);
  one('nav').classList.toggle('open', open);
}
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && one('nav.open')) {
    setMenu(false);
    menu.focus();
  }
});
function updateContact() {
  one('.floating').hidden = window.scrollY < 360;
}
window.addEventListener('scroll', updateContact, {passive:true});
updateContact();

const slides = all('.print');
let slide = 0;
function advance(step) {
  slide = (slide + step + slides.length) % slides.length;
  slides.forEach((el, i) => el.hidden = i !== slide);
  one('.counter span').textContent = String(slide + 1).padStart(2, '0');
  one('.counter i').style.setProperty('--pct', (slide + 1) * 100 / slides.length + '%');
}
all('.counter button').forEach(b => b.onclick = () => advance(Number(b.dataset.step)));
const cards = all('[data-category]');
const filters = all('[data-filter]');
filters.forEach(button => button.onclick = () => {
  const selection = button.dataset.filter;
  filters.forEach(b => b.setAttribute('aria-pressed', b === button));
  cards.forEach(card => card.hidden = selection !== '0' && card.dataset.category !== selection);
});
const dialog = one('dialog');
if (dialog) {
  let group, current;
  function display(index) {
    current = (index + group.length) % group.length;
    const card = group[current];
    const image = one('.viewer img');
    image.src = card.querySelector('img').src;
    image.alt = card.querySelector('img').alt;
    one('#work-title').textContent = card.querySelector('h3').textContent;
    one('dialog .btn').href = card.querySelector('.ask').href;
    one('dialog .source').href = card.querySelector('.ask').dataset.source;
    all('.viewer button').forEach(b => b.hidden = group.length === 1);
  }
  all('[data-open]').forEach(el => el.onclick = e => {
    e.preventDefault();
    group = el.matches('.print') ? slides.map(s => cards[s.dataset.open]) : cards.filter(c => !c.hidden);
    display(group.indexOf(cards[el.dataset.open]));
    dialog.showModal();
  });
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') display(current - 1);
    if (e.key === 'ArrowRight') display(current + 1);
  });
  dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close();
  });
  all('.viewer button').forEach(b => b.onclick = () => display(current + Number(b.dataset.step)));
  function swipe(el, callback) {
    let start;
    el.addEventListener('touchstart', e => start = e.touches[0], {passive:true});
    el.addEventListener('touchend', e => {
      const dx = start.clientX - e.changedTouches[0].clientX;
      const dy = start.clientY - e.changedTouches[0].clientY;
      if (Math.abs(dx) > Math.max(45, Math.abs(dy))) callback(Math.sign(dx));
    });
  }
  swipe(one('.viewer'), step => display(current + step));
  if (slides.length) swipe(one('.paper-stage'), advance);
}

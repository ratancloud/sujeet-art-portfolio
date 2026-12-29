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
const hero = one('.hero');
if (hero) {
  const previews = all('.previews button');
  const leads = all('.prompts .lead');
  const headlines = all('.headline');
  const stage = one('.paper-stage');
  const rotation = one('.rotation');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let slide = 0;
  let timer;
  let playing = !motion.matches;
  let visible = false;
  let hovering = false;

  function schedule() {
    clearTimeout(timer);
    rotation.classList.toggle('paused', !playing);
    rotation.setAttribute('aria-label', playing ? rotation.dataset.pause : rotation.dataset.play);
    if (playing && visible && !hovering && !document.hidden) {
      timer = setTimeout(() => show(slide + 1), 7000);
    }
  }
  function pause() {
    playing = false;
    schedule();
  }
  function show(index, manual = false) {
    if (manual) playing = false;
    slide = (index + slides.length) % slides.length;
    slides.forEach((el, i) => {
      el.hidden = i !== slide;
      headlines[i].hidden = el.hidden;
      leads[i].setAttribute('aria-hidden', el.hidden);
      previews[i].setAttribute('aria-pressed', !el.hidden);
    });
    const next = previews[(slide + 1) % slides.length];
    stage.style.setProperty('--peek', `url("${next.querySelector('img').src}")`);
    one('.counter span').textContent = String(slide + 1).padStart(2,'0');
    one('.counter i').style.setProperty('--pct', (slide + 1) * 100 / slides.length + '%');
    one('.copy .btn').href = previews[slide].dataset.quote;
    if (manual) one('.announcement').textContent = previews[slide].getAttribute('aria-label');
    schedule();
  }

  previews.forEach((button,i) => button.onclick = () => show(i,true));
  all('.counter [data-step]').forEach(b => b.onclick = () => show(slide + Number(b.dataset.step),true));
  rotation.hidden = false;
  rotation.onclick = () => {
    playing = !playing;
    schedule();
  };
  hero.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const focusPrint = e.target.matches('.print');
    show(slide + (e.key === 'ArrowLeft' ? -1 : 1), true);
    if (focusPrint) slides[slide].focus({preventScroll:true});
    if (previews.includes(e.target)) previews[slide].focus({preventScroll:true});
  });
  hero.addEventListener('focusin', e => {
    if (e.target !== rotation) pause();
  });
  for (const el of [stage, one('.copy .links'), one('.previews')]) {
    el.addEventListener('mouseenter', () => { hovering = true; schedule(); });
    el.addEventListener('mouseleave', () => { hovering = false; schedule(); });
  }
  stage.addEventListener('click', pause);
  swipe(stage, step => show(slide + step, true));
  motion.addEventListener('change', pause);
  document.addEventListener('visibilitychange', schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }, {threshold:0.4}).observe(hero);
  show(0);
}

const cards = all('[data-category]');
const filters = all('[data-filter]');
filters.forEach(button => button.onclick = () => {
  const selection = button.dataset.filter;
  filters.forEach(b => b.setAttribute('aria-pressed', b === button));
  cards.forEach(card => card.hidden = selection === '6' ? !card.dataset.video : selection !== '0' && card.dataset.category !== selection);
});
const dialog = one('dialog');
if (dialog) {
  let group, current, videoGroup;
  const video = one('.viewer video');
  const image = one('.viewer img');
  const switchMedia = one('.switch-media');
  const failed = one('.video-error');
  function stopVideo() {
    if (video.hasAttribute('src')) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
    video.hidden = true;
    failed.hidden = true;
  }
  dialog.addEventListener('close', stopVideo);
  video.addEventListener('error', () => {
    if (video.hasAttribute('src')) failed.hidden = false;
  });
  function display(index, playVideo = videoGroup) {
    stopVideo();
    current = (index + group.length) % group.length;
    const card = group[current];
    const artwork = card.querySelector('.work');
    const ask = card.querySelector('.ask');
    const videoOnly = artwork.hasAttribute('data-play-video');
    const playing = Boolean(card.dataset.video && (playVideo || videoOnly));
    image.hidden = playing;
    image.alt = artwork.querySelector('img').alt;
    if (playing) {
      video.hidden = false;
      video.setAttribute('aria-label', image.alt);
      video.poster = artwork.querySelector('img').src;
      video.src = card.dataset.video;
      video.play().catch(error => {
        if (error.name === 'NotSupportedError') failed.hidden = false;
      });
    } else {
      image.src = artwork.querySelector('img').src;
    }
    switchMedia.hidden = !card.dataset.video || videoOnly;
    switchMedia.textContent = playing ? switchMedia.dataset.imageLabel : switchMedia.dataset.videoLabel;
    one('#work-title').textContent = card.querySelector('h3').textContent;
    one('dialog .btn').href = ask.href;
    one('dialog .btn').lastChild.textContent = ask.firstChild.textContent;
    one('dialog .source').href = ask.dataset.source;
    all('.viewer button').forEach(b => b.hidden = group.length === 1);
  }
  switchMedia.onclick = () => display(current, video.hidden);
  all('[data-open]').forEach(el => el.onclick = e => {
    e.preventDefault();
    const card = cards[el.dataset.open];
    videoGroup = el.hasAttribute('data-play-video') ||
      one('[data-filter][aria-pressed=true]').dataset.filter === '6' && !el.matches('.print');
    if (el.matches('.print')) {
      group = slides.map(s => cards[s.dataset.open]);
    } else if (el.matches('.watch-link')) {
      group = cards.filter(c => c.dataset.video);
    } else {
      group = cards.filter(c => !c.hidden);
    }
    dialog.showModal();
    display(group.indexOf(card));
  });
  dialog.addEventListener('keydown', e => {
    if (e.target === video) return;
    if (e.key === 'ArrowLeft') display(current - 1);
    if (e.key === 'ArrowRight') display(current + 1);
  });
  dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close();
  });
  all('.viewer button').forEach(b => b.onclick = () => display(current + Number(b.dataset.step)));
  swipe(one('.viewer'), step => display(current + step));
}

function swipe(el, callback) {
  let start;
  el.addEventListener('touchstart', e => start = e.touches[0], {passive:true});
  el.addEventListener('touchend', e => {
    if (!start || e.target.matches('video')) return;
    const dx = start.clientX - e.changedTouches[0].clientX;
    const dy = start.clientY - e.changedTouches[0].clientY;
    if (Math.abs(dx) > Math.max(45, Math.abs(dy))) callback(Math.sign(dx));
  });
}

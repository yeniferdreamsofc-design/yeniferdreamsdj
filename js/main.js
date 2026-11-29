// ===== YENIFER DREAMS =====
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Loader
(() => {
  let p = 0;
  const t = setInterval(() => {
    p = Math.min(100, p + 5);
    $('#loaderPct').textContent = String(p).padStart(2, '0') + '%';
    $('#loaderFill').style.width = p + '%';
    if (p === 100) { clearInterval(t); $('#loader').classList.add('done'); }
  }, 45);
})();

// Menú
const nav = $('#siteNav'), burger = $('#navBurger');
const setMenu = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
$$('#navLinks a, .nav-cta').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 40), { passive: true });

// Aparición al hacer scroll
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
}), { threshold: 0.08 });
$$('.reveal').forEach(el => io.observe(el));

// Fotos de portada que se alternan
const slides = $$('.hero-slide');
let current = 0;
if (!calm) setInterval(() => {
  slides[current].classList.remove('active');
  current = (current + 1) % slides.length;
  slides[current].classList.add('active');
}, 5000);

// Videos de YouTube: se cargan al dar clic.
// Abriendo el archivo con doble clic (file://) YouTube no permite incrustar,
// así que en ese caso el enlace abre YouTube normalmente.
$$('.video-card').forEach(card => {
  const img = $('.video-thumb', card);
  const useFallback = () => { img.onerror = null; img.src = img.dataset.fallback; };
  img.onerror = useFallback;
  if (img.complete && !img.naturalWidth) useFallback();
  card.addEventListener('click', e => {
    if (location.protocol === 'file:') return;
    e.preventDefault();
    if ($('iframe', card)) return;
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${card.dataset.ytId}?autoplay=1&rel=0`;
    f.title = 'Video de Yenifer Dreams';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    card.replaceChildren(f);
  });
});

// Galería ampliada
const box = $('#lightbox'), boxImg = $('#lightboxImg'), items = $$('.gallery-item');
let index = 0, opener = null;
const show = i => {
  index = (i + items.length) % items.length;
  boxImg.src = items[index].dataset.full;
  boxImg.alt = $('img', items[index]).alt;
};
const closeBox = () => { box.classList.remove('open'); document.body.style.overflow = ''; opener?.focus(); };
items.forEach((item, i) => item.addEventListener('click', () => {
  opener = item; show(i); box.classList.add('open'); document.body.style.overflow = 'hidden';
  setTimeout(() => $('.lb-close').focus(), 50);
}));
$('.lb-close').addEventListener('click', closeBox);
$('.lb-prev').addEventListener('click', () => show(index - 1));
$('.lb-next').addEventListener('click', () => show(index + 1));
box.addEventListener('click', e => { if (e.target === box) closeBox(); });

// Videos ampliados
const videoBox = $('#videoLightbox'), largeVideo = $('#largeVideo');
const closeVideo = () => {
  largeVideo.pause();
  largeVideo.removeAttribute('src');
  largeVideo.load();
  videoBox.classList.remove('open');
  document.body.style.overflow = '';
};
$$('.clip-card').forEach(card => card.addEventListener('click', () => {
  largeVideo.src = card.dataset.video;
  largeVideo.load();
  videoBox.classList.add('open');
  document.body.style.overflow = 'hidden';
  largeVideo.play().catch(() => {});
}));
$('.video-lb-close').addEventListener('click', closeVideo);
videoBox.addEventListener('click', e => { if (e.target === videoBox) closeVideo(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && videoBox.classList.contains('open')) closeVideo();
});

// Paneles flotantes (reproductor y asistente).
// El reproductor se oculta con "visibility" para que la música siga sonando.
const panels = $$('.panel');
panels.forEach(p => { p.classList.add('closed'); p.hidden = false; });
const toggle = id => panels.forEach(p => {
  const open = p.id === id && p.classList.contains('closed');
  p.classList.toggle('closed', !open);
  $(`[data-panel="${p.id}"]`).setAttribute('aria-expanded', open);
  const frame = $('iframe[data-src]', p);
  if (open && frame && !frame.src) frame.src = frame.dataset.src;
});
$$('[data-panel]').forEach(b => b.addEventListener('click', () => toggle(b.dataset.panel)));
$$('[data-close]').forEach(b => b.addEventListener('click', () => toggle(null)));

addEventListener('keydown', e => {
  if (box.classList.contains('open')) {
    if (e.key === 'Escape') closeBox();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  } else if (e.key === 'Escape') { toggle(null); setMenu(false); }
});

// Asistente con respuestas preparadas (edítalas aquí)
const link = (url, text) => [url, text];
const answers = [
  { keys: /contrat|booking|precio|cotiz|reserv|whats|tel|numero/, text: 'Para contrataciones escribe al +57 300 457 4429. ', links: [link('https://wa.me/573004574429', 'Abrir WhatsApp')] },
  { keys: /red|insta|tiktok|face|segui/, text: 'Síguela como @yeniferdreams. ', links: [link('https://instagram.com/yeniferdreams', 'Instagram'), link('https://www.tiktok.com/@djyeniferdreams', 'TikTok'), link('https://www.facebook.com/Djyeniferdreams', 'Facebook')] },
  { keys: /pais|donde|gira|tocado|presentad/, text: 'Se ha presentado en 12 países: Alemania, Suiza, Austria, México, Chile, Ecuador, Costa Rica, Guyana, Venezuela, Colombia, Argentina y Bolivia.' },
  { keys: /music|spotify|cancion|escuch|video|youtube|set/, text: 'Puedes escucharla en la sección Música de esta página. ', links: [link('https://open.spotify.com/artist/0UQ5okGk3G3RUKBFovvFBg', 'Spotify'), link('https://youtube.com/@djyeniferdreams', 'YouTube')] },
  { keys: /quien|yenifer|bio|trayectoria|anos|experiencia/, text: 'Yenifer Dreams es una DJ internacional con 10 años de trayectoria y presentaciones en 12 países.' }
];
const log = $('#chatMessages');
const say = (who, text, links = []) => {
  const p = document.createElement('p');
  p.className = 'msg ' + who;
  p.textContent = text;
  links.forEach(([url, label]) => {
    const a = document.createElement('a');
    a.href = url; a.textContent = label; a.target = '_blank'; a.rel = 'noopener';
    p.append(a, ' ');
  });
  log.append(p);
  log.scrollTop = log.scrollHeight;
};
const ask = q => {
  say('user', q);
  const clean = q.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const a = answers.find(x => x.keys.test(clean));
  if (a) say('bot', a.text, a.links);
  else say('bot', 'No tengo ese dato. Puedes preguntarlo directamente aquí: ', [link('https://wa.me/573004574429', 'WhatsApp')]);
};
$$('.chat-suggestions button').forEach(b => b.addEventListener('click', () => ask(b.textContent)));
$('#chatForm').addEventListener('submit', e => {
  e.preventDefault();
  const input = $('#chatInput'), q = input.value.trim();
  if (q) ask(q);
  input.value = '';
});

// Formulario de contratación -> mensaje de WhatsApp
$('#bookingForm').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.currentTarget, d = new FormData(form);
  const msg = [
    'Hola Yenifer Dreams, quiero información sobre contrataciones.',
    `Nombre: ${d.get('nombre')}`,
    `Ciudad y país: ${d.get('ciudad')}`,
    `Fecha: ${d.get('fecha') || 'Por definir'}`,
    `Tipo de evento: ${d.get('tipo')}`,
    d.get('detalles') ? `Detalles: ${d.get('detalles')}` : ''
  ].filter(Boolean).join('\n');
  const url = `https://wa.me/${form.dataset.phone}?text=${encodeURIComponent(msg)}`;
  if (!window.open(url, '_blank')) location.href = url;
});

$('#year').textContent = new Date().getFullYear();

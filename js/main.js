/* ====== CONFIGURACIÓN: edita aquí ====== */
const EVENT = {
  year: 2027,
  month: 0,          // enero = 0
  day: 23,
  hour: 19,          // hora en formato 24 h (19 = 7:00 p. m.)
  minute: 0,
  locationUrl: "https://www.google.com/maps/search/?api=1&query=4.592218416356219,-74.13936407212387",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!4v1797560097178!6m8!1m7!1sVTIOm4k1-rRopWkgNLkyQg!2m2!1d4.592218416356219!2d-74.13936407212387!3f314.2244330337133!4f-3.5945221662143183!5f0.7820865974627469"
};
/* ======================================= */

const slides = [...document.querySelectorAll('.slide')];
const dots = document.getElementById('slide-dots');
const envelope = document.getElementById('open-envelope');
const total = slides.length;
let current = 0, opened = false;

/* Puntos de navegación */
slides.forEach((_, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'dot';
  b.setAttribute('aria-label', 'Ir a diapositiva ' + (i + 1));
  b.addEventListener('click', () => go(i));
  dots.appendChild(b);
});

function go(n) {
  if (n < 0 || n >= total) return;
  current = n;
  slides.forEach((s, i) => {
    s.classList.toggle('active', i === n);
    s.setAttribute('aria-hidden', i !== n ? 'true' : 'false');
  });
  [...dots.children].forEach((d, i) => {
    d.classList.toggle('active', i === n);
    d.setAttribute('aria-current', i === n ? 'step' : 'false');
  });
  document.getElementById('previous').disabled = n === 0;
  document.getElementById('next').disabled = n === total - 1;
  document.getElementById('page-label').textContent =
    String(n + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* Sobre */
envelope.addEventListener('click', () => {
  if (opened) { go(1); return; }
  opened = true;
  envelope.classList.add('open');
  envelope.setAttribute('aria-expanded', 'true');
  document.getElementById('envelope-hint').textContent = 'La magia comienza aquí';
  setTimeout(() => document.getElementById('begin-button').classList.remove('hidden'), 700);
});
document.getElementById('begin-button').addEventListener('click', () => go(1));
document.getElementById('previous').addEventListener('click', () => go(current - 1));

function next() {
  if (current === 0 && !opened) envelope.click();
  else go(current + 1);
}
document.getElementById('next').addEventListener('click', next);
document.querySelectorAll('[data-go]').forEach(b =>
  b.addEventListener('click', () => go(Number(b.dataset.go)))
);

/* Teclado (flechas) */
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') next();
  if (e.key === 'ArrowLeft') go(current - 1);
});

/* Deslizar con el dedo en el celular */
let sx = 0, sy = 0;
const stage = document.getElementById('invitation-stage');
stage.addEventListener('touchstart', e => {
  sx = e.changedTouches[0].clientX;
  sy = e.changedTouches[0].clientY;
}, { passive: true });
stage.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - sx;
  const dy = e.changedTouches[0].clientY - sy;
  if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
  if (dx < 0) { if (current > 0 || opened) next(); }
  else go(current - 1);
}, { passive: true });

/* Hora del evento (texto) */
(function showTime() {
  const h12 = EVENT.hour % 12 || 12;
  const mm = String(EVENT.minute).padStart(2, '0');
  const suffix = EVENT.hour >= 12 ? 'p. m.' : 'a. m.';
  document.getElementById('event-time-text').textContent = h12 + ':' + mm + ' ' + suffix;
})();

/* Cuenta regresiva */
function updateCountdown() {
  const target = new Date(EVENT.year, EVENT.month, EVENT.day, EVENT.hour, EVENT.minute);
  const diff = target.getTime() - Date.now();
  const days = document.getElementById('days-left');
  const hours = document.getElementById('hours-left');
  const msg = document.getElementById('countdown-message');
  if (diff <= 0) {
    days.textContent = '0';
    hours.textContent = '0';
    msg.textContent = '¡Llegó el día de celebrar los XV años de Sophia!';
    return;
  }
  days.textContent = Math.floor(diff / 86400000);
  hours.textContent = Math.floor(diff % 86400000 / 3600000);
}
updateCountdown();
setInterval(updateCountdown, 60000);

/* Ubicación (botón "Abrir en Maps") */
const locBtn = document.getElementById('open-location');
if (EVENT.locationUrl && /^https?:\/\//i.test(EVENT.locationUrl)) {
  locBtn.href = EVENT.locationUrl;
} else {
  locBtn.classList.add('hidden');
}

/* Mapa (iframe) */
const mapFrame = document.getElementById('map-frame');
if (EVENT.mapEmbedUrl && /^https:\/\//i.test(EVENT.mapEmbedUrl)) {
  mapFrame.src = EVENT.mapEmbedUrl;
} else {
  mapFrame.classList.add('hidden');
}

/* Lluvia de sobres (decoración) */
(function makeRain() {
  const box = document.getElementById('envelope-rain');
  if (!box) return;
  const n = window.innerWidth < 640 ? 12 : 18;
  for (let i = 0; i < n; i++) {
    const e = document.createElement('span');
    e.className = 'rain-env';
    e.style.left = (Math.random() * 96) + '%';
    e.style.setProperty('--s', (20 + Math.random() * 16) + 'px');
    e.style.setProperty('--d', (7 + Math.random() * 6) + 's');
    e.style.setProperty('--delay', (-Math.random() * 12) + 's');
    e.style.setProperty('--x', (Math.random() * 80 - 40) + 'px');
    e.style.setProperty('--r0', (Math.random() * 60 - 30) + 'deg');
    e.style.setProperty('--r1', (Math.random() * 120 - 60) + 'deg');
    box.appendChild(e);
  }
})();

go(0);
lucide.createIcons();
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const DEF = {
  theme: 'ember',
  mode: 'dark',
  style: 'editorial',
  font: 'bold',
  radius: 'soft',
  projects: 'scroll',
  cursor: 'on',
  grain: 'on',
  motion: 'on'
};

const S = { ...DEF };
const mq = matchMedia('(prefers-color-scheme: dark)');

/* ===== Apply defaults ===== */
function apply() {
  ['theme', 'style', 'font', 'radius', 'projects', 'cursor', 'grain', 'motion'].forEach((k) => {
    root.dataset[k] = S[k];
  });
  root.dataset.mode = S.mode === 'auto' ? (mq.matches ? 'dark' : 'light') : S.mode;
  measure();
}

mq.onchange = () => S.mode === 'auto' && apply();

/* ===== Split text / word reveal ===== */
$$('.split').forEach((el) => {
  const txt = el.textContent || '';
  el.innerHTML = [...txt]
    .map((c, i) => `<span class="ch" style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</span>`)
    .join('');
  el.setAttribute('aria-label', txt);
});

const lead = $('#lead');
let words = [];
if (lead) {
  lead.innerHTML = (lead.textContent || '')
    .trim()
    .split(/\s+/)
    .map((w) => `<span class="w">${w}</span>`)
    .join(' ');
  words = $$('.w', lead);
}

/* ===== Preloader ===== */
const pre = $('#pre');
const pn = $('#pn');
function start() {
  root.classList.add('ready');
  if (pre) {
    pre.classList.add('done');
    setTimeout(() => pre.remove(), 1000);
  }
}

let seen = 0;
try {
  seen = sessionStorage.getItem('ds-seen');
  sessionStorage.setItem('ds-seen', '1');
} catch (e) {}

if (S.motion === 'off' || seen || matchMedia('(prefers-reduced-motion: reduce)').matches || !pre || !pn) {
  start();
} else {
  const t0 = performance.now();
  (function f(n) {
    const p = clamp((n - t0) / 900, 0, 1);
    pn.textContent = String(Math.round(100 * (1 - Math.pow(1 - p, 2))));
    if (p < 1) requestAnimationFrame(f);
    else setTimeout(start, 150);
  })(t0);
}

/* ===== Scroll reveal + counters ===== */
$$('.st,.row,.sg>div,.huge,.mail,.soc,.pf').forEach((e) => e.classList.add('rv'));

const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      $$('[data-to]', e.target)
        .concat(e.target.dataset.to ? [e.target] : [])
        .forEach((el) => {
          const to = +el.dataset.to;
          const d = +el.dataset.d || 0;
          const t0 = performance.now();
          (function f(n) {
            const p = clamp((n - t0) / 1800, 0, 1);
            el.textContent = (to * (1 - Math.pow(1 - p, 4))).toFixed(d);
            if (p < 1) requestAnimationFrame(f);
          })(t0);
        });
      io.unobserve(e.target);
    }),
  { threshold: 0.2 }
);

$$('.rv').forEach((e) => io.observe(e));

/* ===== Accordion ===== */
$$('.rh').forEach((b) => {
  b.onclick = () => {
    const r = b.parentElement;
    const o = r.classList.contains('open');
    $$('.row').forEach((x) => {
      x.classList.remove('open');
      const hdr = $('.rh', x);
      if (hdr) hdr.setAttribute('aria-expanded', 'false');
    });
    if (!o) {
      r.classList.add('open');
      b.setAttribute('aria-expanded', 'true');
    }
  };
});

/* ===== Copy email + mode shortcut ===== */
const toast = $('#toast');
function say(t) {
  if (!toast) return;
  toast.textContent = t;
  toast.classList.add('show');
  clearTimeout(say.t);
  say.t = setTimeout(() => toast.classList.remove('show'), 1800);
}

const mailBtn = $('#mail');
if (mailBtn) {
  mailBtn.onclick = () => {
    const m = 'dsingadia1@gmail.com';
    (navigator.clipboard ? navigator.clipboard.writeText(m) : Promise.reject()).then(
      () => say('Email copied'),
      () => {
        location.href = 'mailto:' + m;
      }
    );
  };
}

addEventListener('keydown', (e) => {
  if (e.target.closest('input,textarea') || e.metaKey || e.ctrlKey) return;
  if (e.key === 'd') {
    S.mode = root.dataset.mode === 'dark' ? 'light' : 'dark';
    apply();
    say(S.mode + ' mode');
  }
});

/* ===== Clock ===== */
const clockEl = $('#clock');
const clk = () => {
  if (!clockEl) return;
  clockEl.textContent = new Date().toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit'
  });
};
clk();
setInterval(clk, 30000);

/* ===== Section dots ===== */
const secs = $$('[data-label]');
const dotsWrap = $('#dots');
if (dotsWrap) {
  dotsWrap.innerHTML = secs
    .map((s) => `<a href="#${s.id}" data-l="${s.dataset.label}" aria-label="${s.dataset.label}"></a>`)
    .join('');
}
const dots = $$('#dots a');

/* ===== Horizontal scroll geometry ===== */
const hs = $('#work');
const ht = $('#ht');
let hOn = false;
let hx = 0;
let vel = 0;
let lastY = scrollY;

function measure() {
  if (!hs || !ht) return;
  hOn = innerWidth > 900 && S.projects === 'scroll';
  hs.style.height = hOn ? ht.scrollWidth - innerWidth + innerHeight + 'px' : '';
  if (!hOn) ht.style.transform = '';
}

addEventListener('resize', () => {
  mqs.forEach((m) => (m.half = 0));
  measure();
}, { passive: true });
addEventListener('load', measure);

/* ===== Pointer: cursor & magnetic ===== */
const cur = $('#cur');
let mx = innerWidth / 2;
let my = innerHeight / 2;
let cx = mx;
let cy = my;

addEventListener('mousemove', (e) => {
  mx = e.clientX;
  my = e.clientY;
  if (cur) {
    cur.classList.toggle('big', !!e.target.closest('a,button,.pc,input'));
  }
  const m = e.target.closest('[data-mag]');
  $$('[data-mag]').forEach((b) => b !== m && (b.style.transform = ''));
  if (m) {
    const r = m.getBoundingClientRect();
    m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
  }
});

/* ===== Main loop ===== */
const bar = $('#bar');
const mqs = $$('.mq').map((el) => ({ el, dir: +el.dataset.dir || -1, x: 0, half: 0 }));
let vis = true;
document.addEventListener('visibilitychange', () => (vis = !document.hidden));

function loop() {
  requestAnimationFrame(loop);
  if (!vis) return;

  const off = S.motion === 'off';
  const y = scrollY;
  const h = Math.max(1, document.body.scrollHeight - innerHeight);

  vel += (y - lastY - vel) * 0.1;
  lastY = y;

  if (bar) bar.style.width = (y / h) * 100 + '%';

  cx += (mx - cx) * 0.2;
  cy += (my - cy) * 0.2;
  if (cur) cur.style.transform = `translate(${cx}px,${cy}px)`;

  let cs = '';
  secs.forEach((s) => {
    if (y >= s.offsetTop - innerHeight * 0.4) cs = s.id;
  });
  dots.forEach((d) => d.classList.toggle('on', d.getAttribute('href') === '#' + cs));

  if (lead && words.length) {
    const r = lead.getBoundingClientRect();
    const p = clamp((innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35), 0, 1);
    words.forEach((w, i) => w.classList.toggle('on', i < p * words.length * 1.05));
  }

  if (off) return;

  if (hOn && hs && ht) {
    const hr = hs.getBoundingClientRect();
    const pr = clamp(-hr.top / Math.max(1, hs.offsetHeight - innerHeight), 0, 1);
    const t = pr * Math.max(0, ht.scrollWidth - innerWidth);
    hx += (t - hx) * 0.09;
    ht.style.transform = `translateX(${-hx}px)`;
  }

  mqs.forEach((m) => {
    if (!m.half) m.half = m.el.scrollWidth / 2;
    if (!m.half) return;
    m.x += m.dir * 0.6 + vel * 0.15 * m.dir;
    if (m.x <= -m.half) m.x += m.half;
    if (m.x > 0) m.x -= m.half;
    m.el.style.transform = `translateX(${m.x}px)`;
  });
}

document.fonts &&
  document.fonts.ready.then(() => {
    mqs.forEach((m) => (m.half = 0));
    measure();
  });

apply();
loop();

// home.js — "From one dot to me": one full-screen scene, zoomed through 5 stages.
// The drawing is a pure function of a single number `t` (0…4) that springs
// towards the target stage, so input can interrupt it at any time.
import { content as C, initPage, reduced, esc, icon, decorate, tint, isPlaceholder } from './common.js';
import { rng } from './sketch.js';

const companion = initPage('index');
const P = C.person;
const $ = s => document.querySelector(s);
const scene = $('#scene'), canvas = $('#stage'), ctx = canvas.getContext('2d');
const finale = $('#finale'), sr = $('#sr');
const LAST = 4;
const NAMES = ['One dot', 'Data points', 'Neural network', 'Mountain trail', P.name];

// ── DOM for the final stage and the controls ────────────────────────────────
finale.innerHTML = `
  <div class="f-col">
    <div class="portrait sk-top" data-sketch="circle" data-seed="4">
      <img src="${esc(P.photo)}" alt="Portrait of ${esc(P.name)} on a mountain trek" width="560" height="560">
      <span class="ring2 sk-top" data-sketch="circle" data-seed="9"></span>
    </div>
    <h1>${esc(P.name)}</h1>
    <p class="headline"><span class="vh">${esc(P.headline)}</span><span class="typed" aria-hidden="true"></span><span class="rest" aria-hidden="true">${esc(P.headline)}</span></p>
    <nav aria-label="Sections"><ul class="bullets">
      ${C.home.bullets.map((b, i) => `<li><a class="bullet" href="${esc(b.href)}" data-zoom="in" data-tint="${esc(b.tint)}">
        <span class="b-dot" data-sketch="circle" data-fill="${esc(b.tint)}" data-seed="${20 + i * 3}" data-wobble>${icon(b.icon, 24)}</span>
        <span class="b-label">${esc(b.label)}</span></a></li>`).join('')}
    </ul></nav>
    <button class="replay" type="button" id="replay" aria-label="Replay intro">
      <span class="r-dot" data-sketch="circle" data-wobble>${icon('replay', 18)}</span><span class="r-label" aria-hidden="true">Replay intro</span>
    </button>
  </div>`;
decorate();
const typed = finale.querySelector('.typed'), rest = finale.querySelector('.rest');

// ── scene data (virtual units, origin at the centre) ────────────────────────
const N = 20;
const r0 = rng(7), OFF = Array.from({ length: 256 }, () => r0() * 2 - 1), O = i => OFF[i & 255];
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = x => x * x * (3 - 2 * x);
const lerp = (a, b, k) => a + (b - a) * k;

// 2 · scattered data points (loose upward trend, like a scatter plot)
const rs = rng(21);
const P1 = Array.from({ length: N }, (_, i) => {
  const x = -340 + (680 * (i + 0.5)) / N + (rs() - 0.5) * 40;
  return [x, clamp(-x * 0.42 + (rs() - 0.5) * 230, -230, 205)];
});
// 3 · neural network
const LAYERS = [3, 5, 5, 4, 3], P2 = [], LAYER_OF = [], EDGES = [];
{
  let idx = 0; const starts = [];
  LAYERS.forEach((n, l) => {
    starts.push(idx);
    const chunk = P1.slice(idx, idx + n).sort((a, b) => a[1] - b[1]);
    chunk.forEach((p, k) => { P1[idx + k] = p; });
    for (let k = 0; k < n; k++) { P2.push([-340 + l * 170, (k - (n - 1) / 2) * 86]); LAYER_OF.push(l); }
    idx += n;
  });
  for (let l = 0; l < LAYERS.length - 1; l++)
    for (let a = 0; a < LAYERS[l]; a++) for (let b = 0; b < LAYERS[l + 1]; b++) EDGES.push({ a: starts[l] + a, b: starts[l + 1] + b, l });
}
// 4 · mountain trail
const SUMMIT = [150, -270];
const P3 = Array.from({ length: N }, (_, i) => {
  const s = i / (N - 1);
  return [lerp(-120, SUMMIT[0], s) + 150 * Math.pow(1 - s, 1.2) * Math.sin(s * Math.PI * 5), lerp(300, SUMMIT[1], s)];
});
const MAIN = [[-560, 330], [-330, 60], [-250, 120], [-90, -90], [-30, -40], SUMMIT, [250, -120], [310, -170], [470, 90], [560, 330]];
const FAR = [[-640, 330], [-480, 0], [-400, 90], [-340, 40], [-200, 210], [200, 210], [360, -10], [430, -70], [520, 60], [640, 330]];
// 1 · hand-drawn ripples around the dot: broken rings that breathe outward, hinting "zoom in here"
const RINGS = [
  { r: 30, arcs: [[0.15, 1.35], [1.75, 3.05], [3.45, 5.75]] },
  { r: 52, arcs: [[-0.35, 0.9], [1.3, 2.4], [2.9, 4.4], [4.85, 5.6]] },
  { r: 78, arcs: [[0.55, 1.5], [2.1, 3.0], [3.7, 4.3], [5.0, 5.9]] },
];
const SNOW = [[92, -196], [118, -214], [146, -190], [176, -216], [206, -186]];

// ── interactive stages: content attached to dots, nodes and trail markers ───
// Nothing here is laid out by hand: projects, stories and milestones come from
// content.js (projects, beyond, timeline) and are assigned to existing elements.
const ABOUT_NODE = 10;                                    // centre of the network, drawn slightly larger
const STORY_NODES = [1, 5, 15, 18, 8, 12, 4, 6, 14, 16, 0, 2, 3, 7, 9, 11, 13, 17, 19];
const shortTitle = s => s.split(/ — | for | with /)[0];
const hsProjects = C.projects.slice(0, N);
const hsStories = (C.home.stories || C.beyond).filter(b => !isPlaceholder(b.title)).slice(0, STORY_NODES.length);
const hsMiles = C.timeline.slice(0, N - 2);
// the last milestone (the current role) is the summit; the earlier ones sit lower, below the trekker
// milestones run up the trail and the latest one sits just behind the trekker; the summit is left for what's next
const MILE_NODES = hsMiles.map((_, i, a) => (a.length === 1 ? 16 : Math.round(2 + (14 * i) / (a.length - 1))));
const SUMMIT_NEXT = C.home.summit;
const HOT = [
  ...hsProjects.map((p, i) => ({ stage: 1, node: Math.min(N - 1, Math.floor(((i + 0.5) / hsProjects.length) * N)), kind: 'Project', label: p.short || shortTitle(p.title), full: p.title, href: `projects.html#${p.id}`, tint: 'tintSky' })),
  ...hsStories.map((s, i) => ({ stage: 2, node: STORY_NODES[i], kind: 'Story', label: s.title, href: s.href && !isPlaceholder(s.href) ? s.href : 'about.html#beyond', tint: s.tint || 'tintMeadow' })),
  { stage: 2, node: ABOUT_NODE, kind: '', label: C.home.aboutNodeLabel || 'About me', href: 'about.html', tint: 'tintMeadow', big: true },
  ...hsMiles.map((m, i) => ({ stage: 3, node: MILE_NODES[i], kind: 'Milestone', label: m.short || m.org, full: `${m.org} · ${m.title} · ${m.when}`, href: `experience.html#stop-${i}`, tint: m.tint || 'tintSand' })),
  ...(SUMMIT_NEXT ? [{ stage: 3, node: N - 1, kind: 'Next', label: SUMMIT_NEXT.label, full: SUMMIT_NEXT.full, href: SUMMIT_NEXT.href, tint: 'accent', big: true, flag: true }] : []),
];
const hot = document.createElement('nav');
hot.id = 'hotspots';
hot.setAttribute('aria-label', 'Shortcuts in this drawing');
hot.innerHTML = HOT.map(h => {
  const ext = /^https?:/.test(h.href);
  return `<a class="hs s${h.stage}${h.big ? ' big' : ''}${h.flag ? ' flag' : ''}" href="${esc(h.href)}" ${ext ? 'target="_blank" rel="noopener"' : `data-zoom="in" data-tint="${esc(h.tint)}"`} aria-label="${esc((h.kind ? h.kind + ': ' : '') + (h.full || h.label))}" inert><span class="hs-label" aria-hidden="true"><span class="hs-short">${esc(h.label)}</span>${h.full && h.full !== h.label ? `<span class="hs-full">${esc(h.full)}</span>` : ''}</span></a>`;
}).join('');
scene.insertBefore(hot, finale);

// one line of text per intro stage, so a visitor knows what they are looking at and that they can zoom
const capEl = document.createElement('p');
capEl.id = 'stage-cap'; capEl.setAttribute('aria-hidden', 'true');
capEl.innerHTML = '<span class="c-line"></span>';
const hintEl = document.createElement('p');
hintEl.id = 'stage-hint'; hintEl.setAttribute('aria-hidden', 'true');
scene.insertBefore(capEl, finale); scene.insertBefore(hintEl, finale);
const coarse = matchMedia('(pointer: coarse)');
function setCaption(n) {
  const c = (C.home.captions || [])[n];
  capEl.dataset.stage = n;
  if (!c) { capEl.classList.remove('on'); hintEl.textContent = ''; return; }
  let hint = c.hint || '';
  if (coarse.matches && c.hintTouch) hint = c.hintTouch;
  capEl.querySelector('.c-line').textContent = c.line;
  hintEl.textContent = hint;
}
const hsEls = [...hot.children];
let hotActive = -1, lastPointer = 'mouse';
hot.addEventListener('pointerdown', e => { lastPointer = e.pointerType; });
// a label that had no room is hidden until hover; on touch the first tap shows it, the second opens it
hot.addEventListener('click', e => {
  const a = e.target.closest('.hs');
  if (!a || !a.classList.contains('quiet') || lastPointer !== 'touch' || a.classList.contains('armed')) return;
  e.preventDefault();
  hsEls.forEach(x => x.classList.remove('armed'));
  a.classList.add('armed');
});
// keep the always-on labels from overlapping each other, the caption or the screen edge:
// try above the dot, then below it, and if neither fits, show it only on hover
const hits = (a, b) => a.left < b.right + 4 && b.left < a.right + 4 && a.top < b.bottom + 1 && b.top < a.bottom + 1;
function placeLabels() {
  const taken = [], sr = scene.getBoundingClientRect();   // canvas points are relative to the scene, label boxes to the window
  const cap = capEl.querySelector('.c-line');
  if (capEl.classList.contains('on') || target === hotActive) taken.push(cap.getBoundingClientRect());
  if (target === 3) {                       // keep the trekker and the summit flag clear
    const f = 0.92 * (N - 1), i = Math.floor(f), k = f - i, a = nodePos(i, 3), b = nodePos(i + 1, 3);
    const tx = lerp(a[0], b[0], k), ty = lerp(a[1], b[1], k), sc = Math.max(1, u * 1.35);
    taken.push({ left: sr.left + tx - 9 * sc, right: sr.left + tx + 9 * sc, top: sr.top + ty - 26 * sc, bottom: sr.top + ty + 2 });
  }
  const live = hsEls.filter(el => el.classList.contains('on'));
  live.sort((a, b) => b.classList.contains('big') - a.classList.contains('big'));
  for (const el of live) {
    el.classList.remove('below', 'quiet');
    const lab = el.querySelector('.hs-label');
    const fits = () => {
      const r = lab.getBoundingClientRect(), box = { left: r.left, right: r.right, top: r.top - 2, bottom: r.bottom };
      return r.left >= sr.left + 2 && r.right <= sr.right - 2 && r.top >= sr.top + 2 && r.bottom <= sr.bottom - 2 && !taken.some(t => hits(box, t)) ? box : null;
    };
    let box = fits();
    if (!box) { el.classList.add('below'); box = fits(); }
    if (!box) { el.classList.remove('below'); el.classList.add('quiet'); continue; }
    taken.push(box);
  }
}

// ── canvas ──────────────────────────────────────────────────────────────────
let w = 0, h = 0, ux = 1, uy = 1, u = 1, cx = 0, cy = 0, col = {};
const X = x => cx + x * ux, Y = y => cy + y * uy;
function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  w = scene.clientWidth; h = scene.clientHeight;
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ux = (Math.min(w, 1150) / 1000) * 0.92; uy = (Math.min(h, 860) / 1000) * 0.92;
  u = Math.max(0.55, Math.min(ux, uy)); cx = w / 2; cy = h * 0.5;
  col = { ink: tint('ink'), paper: tint('paper'), sky: tint('tintSky'), meadow: tint('tintMeadow'), sand: tint('tintSand'), accent: tint('accent') };
  dirty = true; hotActive = -1;
  if (lastStage !== -1) placeCompanion(1);
}
// small hand-drawn star, used for the milestone markers on the trail
function wstar(x, y, r, seed) {
  for (let k = 0; k < 10; k++) {
    const a = -Math.PI / 2 + (k * Math.PI) / 5 + O(seed + k) * 0.09, rr = (k % 2 ? r * 0.46 : r) * (1 + O(seed + k + 20) * 0.07);
    k ? ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : ctx.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  ctx.closePath();
}

// slightly bowed stroke; p < 1 draws only the first part of it
function wline(x1, y1, x2, y2, seed, p = 1) {
  const len = Math.hypot(x2 - x1, y2 - y1) || 1, amp = Math.min(len * 0.02, 3) * O(seed);
  const mx = (x1 + x2) / 2 - ((y2 - y1) / len) * amp, my = (y1 + y2) / 2 + ((x2 - x1) / len) * amp;
  ctx.moveTo(x1, y1);
  if (p >= 1) return ctx.quadraticCurveTo(mx, my, x2, y2);
  const ax = lerp(x1, mx, p), ay = lerp(y1, my, p), bx = lerp(mx, x2, p), by = lerp(my, y2, p);
  ctx.quadraticCurveTo(ax, ay, lerp(ax, bx, p), lerp(ay, by, p));
}
function wcircle(x, y, r, seed) {
  const n = 8, pts = [];
  for (let k = 0; k < n; k++) {
    const a = O(seed) * 3 + (k / n) * Math.PI * 2, rr = r * 1.06 * (1 + O(seed + k + 1) * 0.045);
    pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
  }
  ctx.moveTo((pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2);
  for (let k = 0; k < n; k++) { const a = pts[k], b = pts[(k + 1) % n]; ctx.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
}
function wpoly(pts, seed, p = 1) {
  let total = 0; const L = [];
  for (let i = 0; i < pts.length - 1; i++) { const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); L.push(d); total += d; }
  let left = total * p;
  for (let i = 0; i < L.length && left > 0; i++) {
    wline(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], seed + i, Math.min(1, left / L[i]));
    left -= L[i];
  }
}
const scr = pts => pts.map(p => [X(p[0]), Y(p[1])]);
function fillPoly(pts) { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill(); }

function nodePos(i, t) {
  let a, b, k;
  if (t <= 1) { a = [0, 0]; b = P1[i]; k = ease(clamp((t - 0.45) / 0.55)); }
  else if (t <= 2) { a = P1[i]; b = P2[i]; k = ease(t - 1); }
  else { a = P2[i]; b = P3[i]; k = ease(clamp(t - 2)); }
  return [X(lerp(a[0], b[0], k)), Y(lerp(a[1], b[1], k))];
}

function trekker(x, y, now) {
  const k = Math.max(1, u * 1.35), still = reduced.matches;
  const bob = still ? 0 : Math.sin(now / 260) * 0.7 * k, sw = still ? 2.2 * k : Math.sin(now / 210) * 3 * k;
  ctx.beginPath();
  ctx.moveTo(x + 3.2 * k, y - 21 * k + bob); ctx.arc(x, y - 21 * k + bob, 3.2 * k, 0, Math.PI * 2);
  ctx.moveTo(x, y - 17.600 * k + bob); ctx.lineTo(x - 0.5 * k, y - 8 * k + bob);
  ctx.lineTo(x - 0.5 * k + sw, y); ctx.moveTo(x - 0.5 * k, y - 8 * k + bob); ctx.lineTo(x - 0.5 * k - sw, y);
  ctx.moveTo(x, y - 15 * k + bob); ctx.lineTo(x + 5 * k, y - 11 * k + bob); ctx.lineTo(x + 6.500 * k, y + 1);
  ctx.rect(x - 5.200 * k, y - 17 * k + bob, 3.600 * k, 6.500 * k);
  ctx.stroke();
}

function draw(now) {
  ctx.clearRect(0, 0, w, h);
  if (t >= 3.985) return;
  ctx.save();
  let alpha = 1, lw = 1;
  if (t > 3) {                                   // zoom into the summit
    const z = t - 3, k = 1 + Math.pow(z, 2.2) * 18, sx = X(SUMMIT[0]), sy = Y(SUMMIT[1]);
    alpha = 1 - ease(clamp((z - 0.3) / 0.5));
    ctx.translate(sx, sy); ctx.scale(k, k); ctx.translate(-sx, -sy); lw = 1 / Math.sqrt(k);
  }
  const A = a => { ctx.globalAlpha = clamp(alpha * a); };
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = col.ink;

  // 1 · breathing ripples around the dot (they spread and fade as soon as the zoom starts)
  if (t < 0.35) {
    const still = reduced.matches, gone = clamp(t / 0.3);
    ctx.lineWidth = 1.25 * lw;
    RINGS.forEach((ring, j) => {
      const b = still ? 0.5 : 0.5 + 0.5 * Math.sin(now / 900 - j * 0.9);      // the breath travels outward, ring by ring
      const R = (ring.r * (0.94 + 0.12 * b) + t * 260 * (j + 1)) * u;
      const spin = still ? 0 : now / 26000 * (j % 2 ? -1 : 1);
      A((0.22 + 0.5 * b) * (1 - j * 0.18) * (1 - gone));
      ctx.beginPath();
      ring.arcs.forEach(([a0, a1], k) => {
        const n = Math.max(4, Math.round((a1 - a0) * 6));
        for (let q = 0; q <= n; q++) {
          const a = a0 + spin + ((a1 - a0) * q) / n, rr = R * (1 + O(600 + j * 40 + k * 7 + q) * 0.035);
          const x = X(0) + Math.cos(a) * rr, y = Y(0) + Math.sin(a) * rr;
          q ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
      });
      ctx.stroke();
    });
  }
  // 1 · the dot
  if (t < 0.75) {
    const pulse = reduced.matches ? 0 : Math.sin(now / 700) * 0.06 * (1 - clamp(t * 4));
    A(1 - clamp((t - 0.45) / 0.28));
    ctx.fillStyle = col.ink; ctx.beginPath(); wcircle(X(0), Y(0), (6 + 40 * ease(clamp(t / 0.45))) * u * (1 + pulse), 3); ctx.fill();
  }
  // 2 · axes behind the data points
  if (t > 0.55 && t < 1.7) {
    const p = clamp((t - 0.55) / 0.45);
    A(0.55 * (t < 1.15 ? 1 : 1 - clamp((t - 1.15) / 0.5))); ctx.lineWidth = 1.1 * lw; ctx.beginPath();
    wline(X(-400), Y(250), X(410), Y(250), 40, p); wline(X(-400), Y(250), X(-400), Y(-260), 41, p); ctx.stroke();
  }
  // 4 · mountains (drawn first so the trail sits on top)
  if (t > 2) {
    const m = ease(clamp(t - 2)), far = scr(FAR), main = scr(MAIN), snow = scr(SNOW), s = [X(SUMMIT[0]), Y(SUMMIT[1])];
    A(m * 0.9); ctx.fillStyle = col.sand; ctx.beginPath(); wcircle(X(-330), Y(-250), 44 * u, 60); ctx.fill();
    A(m * 0.7); ctx.lineWidth = 1.1 * lw; ctx.beginPath(); wcircle(X(-330), Y(-250), 44 * u, 60); ctx.stroke();
    A(m * 0.85); ctx.fillStyle = col.sky; fillPoly(far);
    A(0.5); ctx.beginPath(); wpoly(far, 70, clamp(m * 1.3)); ctx.stroke();
    A(m); ctx.fillStyle = col.meadow; fillPoly(main);
    ctx.fillStyle = col.paper; fillPoly([snow[0], s, snow[snow.length - 1], ...snow.slice(1, -1).reverse()]);
    A(1); ctx.lineWidth = 1.3 * lw; ctx.beginPath(); wpoly(main, 90, clamp((m - 0.08) * 1.3)); ctx.stroke();
    A(m * 0.8); ctx.lineWidth = 1 * lw; ctx.beginPath(); wpoly(snow, 110, clamp((m - 0.5) * 2)); ctx.stroke();
  }
  // 3 · network edges
  if (t > 1 && t < 2.5) {
    const v = ease(clamp(t - 1)), fade = t > 2 ? 1 - clamp((t - 2) / 0.45) : 1;
    A(0.36 * fade); ctx.lineWidth = 1 * lw; ctx.beginPath();
    EDGES.forEach((e, i) => {
      const p = clamp(v * 1.9 - e.l * 0.22);
      if (p <= 0) return;
      const a = nodePos(e.a, t), b = nodePos(e.b, t);
      wline(a[0], a[1], b[0], b[1], 120 + i, p);
    });
    ctx.stroke();
  }
  // nodes: data points → neurons → trail waypoints
  if (t > 0.45) {
    const pts = Array.from({ length: N }, (_, i) => nodePos(i, t));
    if (t > 2.4) {                               // dashed trail through the waypoints
      A(clamp((t - 2.4) / 0.5) * 0.8); ctx.lineWidth = 1.2 * lw; ctx.setLineDash([5 * lw, 5 * lw]);
      ctx.beginPath(); wpoly(pts, 200); ctx.stroke(); ctx.setLineDash([]);
    }
    const net = t <= 1 ? 0 : t <= 2 ? ease(t - 1) : 1 - ease(clamp(t - 2));
    const r = (t <= 1 ? lerp(3, 5, clamp((t - 0.45) / 0.55)) : lerp(t <= 2 ? 5 : 3.4, 10.500, net)) * u;
    const layerFill = [col.sand, col.meadow, col.sky, col.meadow, col.accent];
    pts.forEach((p, i) => {
      ctx.beginPath(); wcircle(p[0], p[1], i === ABOUT_NODE ? r * (1 + 0.4 * net) : r, 300 + i * 9);
      A(clamp((t - 0.45) * 5) * (1 - net)); ctx.fillStyle = col.ink; ctx.fill();
      if (net > 0.01) {
        A(net); ctx.fillStyle = col.paper; ctx.fill(); ctx.fillStyle = layerFill[LAYER_OF[i]]; ctx.fill();
        ctx.lineWidth = 1.2 * lw; ctx.stroke();
      }
    });
    // milestone stars along the trail
    if (t > 2.5) {
      A(clamp((t - 2.5) / 0.4)); ctx.lineWidth = 1.2 * lw; ctx.fillStyle = col.sand;
      MILE_NODES.forEach((n, i) => { ctx.beginPath(); wstar(pts[n][0], pts[n][1], Math.max(7, 9 * u), 400 + i * 31); ctx.fill(); ctx.stroke(); });
      if (SUMMIT_NEXT) {                         // an empty flag on the summit: the next climb
        const [fx, fy] = pts[N - 1], k = Math.max(1, u * 1.3), fl = reduced.matches ? 0 : Math.sin(now / 380) * 1.6 * k;
        ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, fy - 26 * k); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(fx, fy - 26 * k); ctx.quadraticCurveTo(fx + 8 * k, fy - 24 * k + fl, fx + 15 * k, fy - 21 * k + fl);
        ctx.quadraticCurveTo(fx + 8 * k, fy - 17 * k + fl * 0.5, fx, fy - 15 * k); ctx.closePath();
        ctx.fillStyle = col.accent; ctx.fill(); ctx.stroke(); ctx.fillStyle = col.sand;
      }
    }
    // the trekker walks up the trail
    if (t > 2.4) {
      const s = t < 3 ? 0.92 * ease(clamp((t - 2.35) / 0.65)) : 0.92 + 0.08 * clamp((t - 3) / 0.45);   // rests just below the summit
      const f = s * (N - 1), i = Math.min(N - 2, Math.floor(f)), k = f - i;
      A(clamp((t - 2.4) / 0.25)); ctx.lineWidth = 1.25 * lw;
      trekker(lerp(pts[i][0], pts[i + 1][0], k), lerp(pts[i][1], pts[i + 1][1], k), now);
    }
  }
  ctx.restore();
}

// ── state: t springs towards the target stage ───────────────────────────────
let t = 0, vel = 0, target = 0, dirty = true, fadeT = 0, typing = 0, typedDone = false, lastStage = -1, hopT = 0, hopI = 0;

function setStage(n, { instant = false } = {}) {
  n = clamp(Math.round(n), 0, LAST);
  if (n === target && !instant) return;
  target = n;
  if (instant) { t = n; vel = 0; dirty = true; }
  else if (reduced.matches) {                    // soft cross-fade instead of a zoom
    scene.classList.add('fading'); clearTimeout(fadeT);
    fadeT = setTimeout(() => { t = target; vel = 0; dirty = true; scene.classList.remove('fading'); }, 230);
  }
  ui();
}
const step = d => setStage(target + d);

// where the companion belongs at each stage (it never follows the cursor)
function companionSpot() {
  if (target === 0) return [cx + 16 + 44 * u, cy + 30];                       // beside the dot
  if (target === 1 || target === 2) {                                        // hops between project dots / nodes
    const list = HOT.filter(h => h.stage === target);
    if (!list.length) return null;
    const p = nodePos(list[hopI % list.length].node, target);
    return [p[0] + 19, p[1] + 13];
  }
  if (target === 3) {                                                        // stands on the trail, near the top
    const f = 0.78 * (N - 1), i = Math.floor(f), k = f - i, a = nodePos(i, 3), b = nodePos(i + 1, 3);
    return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  }
  return null;                                                               // final screen: its resting corner
}
function placeCompanion(dur) {
  const p = companionSpot();
  if (p) companion.moveTo(p[0], p[1], { dur, arc: 14 }); else companion.rest({ dur });
}

function ui() {
  finale.inert = target !== LAST;
  if (target !== lastStage) {
    sr.textContent = `Stage ${target + 1} of ${LAST + 1}: ${NAMES[target]}`;
    lastStage = target;
    setCaption(target);
    hopI = 0; clearInterval(hopT);
    placeCompanion(1000);
    if ((target === 1 || target === 2) && !reduced.matches) hopT = setInterval(() => { hopI++; placeCompanion(650); }, 2600);
  }
  if (target === LAST) { try { sessionStorage.setItem('introSeen', '1'); } catch {} }
}

// replay: back to the first stage, then wait for the visitor to zoom in again
function replay() {
  scene.classList.add('fading'); clearTimeout(fadeT);
  fadeT = setTimeout(() => { setStage(0, { instant: true }); scene.classList.remove('fading'); }, 260);
}

function typeHeadline() {
  if (typing || typedDone) return;
  const full = P.headline;
  if (reduced.matches) { typed.textContent = full; rest.textContent = ''; typedDone = true; return; }
  let i = 0;
  typing = setInterval(() => {
    i++; typed.textContent = full.slice(0, i); rest.textContent = full.slice(i);
    if (i >= full.length) { clearInterval(typing); typing = 0; typedDone = true; }
  }, 24);
}
function resetHeadline() {
  clearInterval(typing); typing = 0; typedDone = false; typed.textContent = ''; rest.textContent = P.headline;
}

function dom() {
  const p = ease(clamp((t - 3.45) / 0.55));
  finale.style.setProperty('--p', p.toFixed(3));
  finale.style.visibility = p > 0.001 ? 'visible' : 'hidden';
  const live = target === LAST && t > 3.75;
  finale.classList.toggle('live', live);
  if (live) typeHeadline(); else if (t < 3.3 && (typedDone || typing)) resetHeadline();
  // caption: shown only while a stage 0-3 is at rest
  const capOn = target <= 3 && Math.abs(t - target) < 0.12 && !!(C.home.captions || [])[target];
  capEl.classList.toggle('on', capOn); hintEl.classList.toggle('on', capOn && !!hintEl.textContent);
  // hotspots are live only while their stage is at rest, so a transition can always be interrupted
  const active = target >= 1 && target <= 3 && Math.abs(t - target) < 0.04 ? target : 0;
  if (active !== hotActive) {
    hotActive = active;
    hsEls.forEach((el, i) => {
      const h = HOT[i], on = h.stage === active;
      el.inert = !on; el.classList.toggle('on', on);
      if (!on) return el.classList.remove('armed');
      const pos = nodePos(h.node, h.stage);
      el.style.left = pos[0] + 'px'; el.style.top = pos[1] + 'px';
      el.classList.toggle('edge-l', pos[0] < w * 0.3); el.classList.toggle('edge-r', pos[0] > w * 0.7);
    });
    if (active) requestAnimationFrame(placeLabels);
  }
}

let last = performance.now();
function tick(now) {
  let rem = Math.min(0.3, (now - last) / 1000); last = now;
  if (!reduced.matches && (t !== target || vel !== 0)) {
    // fixed sub-steps keep the spring stable and equally fast at any frame rate
    while (rem > 0) { const dt = Math.min(rem, 1 / 120); vel += ((target - t) * 38 - vel * 12.4) * dt; t += vel * dt; rem -= dt; }
    if (Math.abs(target - t) < 0.0008 && Math.abs(vel) < 0.01) { t = target; vel = 0; }
    dirty = true;
  }
  if (!reduced.matches && (t < 0.3 || (t > 2.4 && t < 3.7))) dirty = true;   // idle motion: dot pulse, trekker
  if (dirty) { dirty = false; draw(now); dom(); }
  requestAnimationFrame(tick);
}

// ── input: wheel, pinch, keys, swipe, buttons ───────────────────────────────
let acc = 0, accT = 0, lockUntil = 0;
addEventListener('wheel', e => {
  e.preventDefault();                            // the home scene never scrolls
  const now = performance.now();
  let d = e.deltaY || e.deltaX;
  if (e.deltaMode === 1) d *= 30;
  if (e.ctrlKey) d = -d * 6;                     // trackpad pinch: spreading fingers zooms in
  if (now < lockUntil) return;
  acc += d; clearTimeout(accT); accT = setTimeout(() => { acc = 0; }, 220);
  if (Math.abs(acc) >= 40) { step(acc > 0 ? 1 : -1); acc = 0; lockUntil = now + 520; }
}, { passive: false });
// Safari trackpad pinch
let gScale = 1;
addEventListener('gesturestart', e => { e.preventDefault(); gScale = 1; }, { passive: false });
addEventListener('gesturechange', e => {
  e.preventDefault();
  if (e.scale / gScale > 1.25) { step(1); gScale = e.scale; } else if (e.scale / gScale < 0.8) { step(-1); gScale = e.scale; }
}, { passive: false });

addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '')) return;
  const k = e.key;
  if (['ArrowDown', 'ArrowRight', 'PageDown', '+', '='].includes(k)) { step(1); e.preventDefault(); }
  else if (['ArrowUp', 'ArrowLeft', 'PageUp', '-', '_'].includes(k)) { step(-1); e.preventDefault(); }
  else if (k === 'Home') { setStage(0); e.preventDefault(); }
  else if (k === 'End') { setStage(LAST); e.preventDefault(); }
});

let ts = null, pinch = 0, gestureDone = false;
const dist = e => Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
addEventListener('touchstart', e => {
  if (e.touches.length === 1) { ts = { x: e.touches[0].clientX, y: e.touches[0].clientY }; gestureDone = false; }
  else if (e.touches.length === 2) { pinch = dist(e); ts = null; }
}, { passive: true });
addEventListener('touchmove', e => {
  if (e.touches.length === 2 && pinch && !gestureDone) {
    const r = dist(e) / pinch;
    if (r > 1.25) { step(1); gestureDone = true; } else if (r < 0.8) { step(-1); gestureDone = true; }
  }
}, { passive: true });
addEventListener('touchend', e => {
  if (ts && !gestureDone && e.changedTouches.length) {
    const dx = e.changedTouches[0].clientX - ts.x, dy = e.changedTouches[0].clientY - ts.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) > 42) step(Math.abs(dy) >= Math.abs(dx) ? (dy < 0 ? 1 : -1) : (dx < 0 ? 1 : -1));
  }
  ts = null; if (!e.touches.length) pinch = 0;
}, { passive: true });

// clicking the name in the header goes straight to the final screen
document.querySelector('header.site .name').addEventListener('click', e => {
  if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault(); setStage(LAST);
});
$('#replay').addEventListener('click', replay);

// ── start ───────────────────────────────────────────────────────────────────
addEventListener('resize', resize);
addEventListener('themechange', resize);      // re-read the palette for the canvas
resize();
let seen = false;
try { seen = sessionStorage.getItem('introSeen') === '1'; } catch {}
if (seen || location.hash === '#home') setStage(LAST, { instant: true });
ui(); dom();
document.fonts?.ready.then(() => { dirty = true; });
requestAnimationFrame(tick);

// for tests / debugging in the console
window.__home = { setStage, render() { draw(performance.now()); dom(); }, get stage() { return target; }, get t() { return t; } };

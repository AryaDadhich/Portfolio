// about.js — bio, contact, skills and the "life beyond code" cards.
import { content as C, initPage, txt, esc, link, tags, decorate, icon, isPlaceholder } from './common.js';
import { doodle } from './doodles.js';

const companion = initPage('about');
const P = C.person, $ = s => document.querySelector(s);

$('#bio').innerHTML = P.bio.map(p => `<p>${txt(p)}</p>`).join('') + (P.status ? `<p>${txt(P.status)}</p>` : '');
$('#contact-list').innerHTML = [
  ['Email', link(P.email, 'mailto:' + P.email)],
  ['LinkedIn', link(P.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), P.linkedin)],
  ['GitHub', link(P.github.replace(/^https?:\/\//, ''), P.github)],
  ['Based in', txt(P.location)],
].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
$('#skills').innerHTML = C.skills.map(g => `<div><h3>${esc(g.group)}</h3>${tags(g.items)}</div>`).join('');

$('#beyond').innerHTML = C.beyond.map((c, i) => {
  const inner = `${icon(c.icon, 30)}<h3>${txt(c.title)}</h3><p>${txt(c.text)}</p>`;
  const attrs = `class="card" data-sketch="rect" data-fill="${esc(c.tint || 'tintSky')}" data-seed="${40 + i * 5}"`;
  if (c.href && c.href.startsWith('#')) return `<a ${attrs} href="${esc(c.href)}">${inner}<span class="go">See below ${icon('arrowLeft', 14).replace('<svg', '<svg style="transform:rotate(-90deg)"')}</span></a>`;
  if (c.href && !isPlaceholder(c.href)) {
    const ext = /^https?:/.test(c.href);
    return `<a ${attrs} href="${esc(c.href)}"${ext ? ' target="_blank" rel="noopener"' : ' data-zoom="in" data-tint="' + esc(c.tint || 'tintSky') + '"'}>${inner}<span class="go">${ext ? 'Visit' : 'Open'} ${icon(ext ? 'external' : 'arrowLeft', 14).replace('<svg', '<svg style="transform:scaleX(-1)"')}</span></a>`;
  }
  return `<div ${attrs}>${inner}${c.href ? `<p class="go">${txt(c.href)}</p>` : ''}</div>`;
}).join('');

// volunteering: two lines each, with a small animated drawing
if (C.volunteering?.length) {
  $('#volunteering').hidden = false;
  $('#vol-list').innerHTML = C.volunteering.map((v, i) => `<div class="card" data-sketch="rect" data-fill="${esc(v.tint || 'tintSky')}" data-seed="${120 + i * 4}">
    ${doodle(v.art)}<h3>${txt(v.title)}</h3><p>${txt(v.text)}</p></div>`).join('');
}

// writing & posts: profiles with a real link, and every post not marked hidden
const W = C.writing || {}, profs = (W.profiles || []).filter(p => p.href && !isPlaceholder(p.href));
const posts = (W.posts || []).filter(p => !p.hidden && p.href && !isPlaceholder(p.href));
if (profs.length || posts.length) {
  $('#posts').hidden = false;
  $('#profiles').innerHTML = profs.map(p => link(p.label, p.href)).join('');
  $('#post-list').innerHTML = posts.map((p, i) => `<a class="post" href="${esc(p.href)}" target="_blank" rel="noopener" data-sketch="rect" data-fill="${esc(p.tint || ['tintSky', 'tintMeadow', 'tintSand'][i % 3])}" data-seed="${80 + i * 3}">
    <p class="p-meta">${esc([p.platform, p.date].filter(Boolean).join(' · '))}</p><h3>${esc(p.title)}</h3>${p.text ? `<p>${esc(p.text)}</p>` : ''}</a>`).join('');
}
decorate();

companion.accessory('pack');   // it carries a rucksack on this page
if (location.hash === '#contact') $('#contact').scrollIntoView();

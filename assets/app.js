'use strict';
const BASE = '/';
const PAGE_IDS = ["matek-1", "matek-2", "matek-3", "matek-4", "magyar-1", "magyar-2", "magyar-3", "magyar-4", "kornyezet-4", "kornyezet-3"];
const HERO_SVG = "<svg viewBox=\"0 0 440 340\" role=\"img\" aria-label=\"Kock\u00e1s f\u00fczetlap egy \u00f6sszead\u00e1ssal, bet\u0171k\u00e1rty\u00e1val \u00e9s arany csillaggal\">\n<defs><pattern id=\"hg\" width=\"20\" height=\"20\" patternUnits=\"userSpaceOnUse\"><path d=\"M20 0H0V20\" fill=\"none\" stroke=\"#3563e9\" stroke-opacity=\".17\" stroke-width=\"1\"/></pattern></defs>\n<g transform=\"rotate(-4 220 170)\">\n<rect x=\"66\" y=\"50\" width=\"300\" height=\"250\" rx=\"18\" fill=\"#1d2742\" opacity=\".1\"/>\n<rect x=\"58\" y=\"38\" width=\"300\" height=\"250\" rx=\"18\" fill=\"#ffffff\"/>\n<rect x=\"58\" y=\"38\" width=\"300\" height=\"250\" rx=\"18\" fill=\"url(#hg)\"/>\n<path d=\"M104 38v250\" stroke=\"#ee6a4c\" stroke-opacity=\".6\" stroke-width=\"2\"/>\n<circle cx=\"80\" cy=\"72\" r=\"6\" fill=\"#e9edf6\"/><circle cx=\"80\" cy=\"112\" r=\"6\" fill=\"#e9edf6\"/><circle cx=\"80\" cy=\"152\" r=\"6\" fill=\"#e9edf6\"/><circle cx=\"80\" cy=\"192\" r=\"6\" fill=\"#e9edf6\"/><circle cx=\"80\" cy=\"232\" r=\"6\" fill=\"#e9edf6\"/><circle cx=\"80\" cy=\"272\" r=\"6\" fill=\"#e9edf6\"/>\n<text x=\"124\" y=\"128\" font-family=\"Fredoka,ui-rounded,sans-serif\" font-weight=\"600\" font-size=\"44\" fill=\"#1d2742\">3 + 4 =</text>\n<circle cx=\"304\" cy=\"113\" r=\"31\" fill=\"#e8eefe\"/>\n<text x=\"304\" y=\"129\" text-anchor=\"middle\" font-family=\"Fredoka,ui-rounded,sans-serif\" font-weight=\"600\" font-size=\"44\" fill=\"#3563e9\">7</text>\n<text x=\"124\" y=\"206\" font-family=\"Fredoka,ui-rounded,sans-serif\" font-weight=\"500\" font-size=\"36\" fill=\"#1d2742\">ma \u00b7 m\u00e1 \u00b7 mi</text>\n<path d=\"M124 244h170\" stroke=\"#3563e9\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-dasharray=\"1 11\"/>\n</g>\n<g transform=\"translate(332 196) rotate(9)\">\n<rect y=\"7\" width=\"80\" height=\"80\" rx=\"17\" fill=\"#c9472b\"/>\n<rect width=\"80\" height=\"80\" rx=\"17\" fill=\"#ee6a4c\"/>\n<text x=\"40\" y=\"57\" text-anchor=\"middle\" font-family=\"Fredoka,ui-rounded,sans-serif\" font-weight=\"600\" font-size=\"46\" fill=\"#ffffff\">\u00c1</text>\n</g>\n<polygon points=\"62.0,26.0 72.0,52.2 100.0,53.6 78.2,71.3 85.5,98.4 62.0,83.0 38.5,98.4 45.8,71.3 24.0,53.6 52.0,52.2\" fill=\"#e0a812\" transform=\"translate(0 5)\"/>\n<polygon points=\"62.0,26.0 72.0,52.2 100.0,53.6 78.2,71.3 85.5,98.4 62.0,83.0 38.5,98.4 45.8,71.3 24.0,53.6 52.0,52.2\" fill=\"#ffc93c\"/>\n<g transform=\"translate(150 322) rotate(-5)\">\n<rect width=\"150\" height=\"20\" rx=\"4\" fill=\"#3563e9\"/><rect width=\"150\" height=\"6\" rx=\"3\" fill=\"#5a7fef\"/>\n<rect x=\"-22\" width=\"26\" height=\"22\" rx=\"5\" fill=\"#f2a7b8\"/><rect x=\"-2\" width=\"10\" height=\"22\" fill=\"#c9cfdc\"/>\n<polygon points=\"150,0 178,11 150,22\" fill=\"#f3d9a8\"/><polygon points=\"170,8 178,11 170,14\" fill=\"#1d2742\"/>\n</g>\n</svg>";
const SUBJ_ICON = {"matek": "<svg viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" aria-hidden=\"true\"><path d=\"M9 4v10M4 9h10M18 9h10M19.5 19.5l7 7M26.5 19.5l-7 7M4 21h10M4 26.5h10\"/></svg>", "magyar": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><text x=\"16\" y=\"24\" text-anchor=\"middle\" font-family=\"Fredoka,ui-rounded,sans-serif\" font-weight=\"600\" font-size=\"21\" fill=\"currentColor\">Aa</text></svg>", "kornyezet": "<svg viewBox=\"0 0 32 32\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 25C7 13 15 6 27 5c0 12-7 20-19 20z\"/><path d=\"M7 25c4-6 9-10 14-13\"/></svg>", "jatek": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path d=\"M16 3.5l3.6 7.6 8.2 1-6 5.7 1.5 8.2L16 22l-7.3 4 1.5-8.2-6-5.7 8.2-1z\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/></svg>"};
const SUBJ_DESC = {"matek": "Számolás, számok, mértékegységek, geometria és szöveges feladatok.", "magyar": "Betűk, olvasás, helyesírás, nyelvtan és szövegértés.", "kornyezet": "Természet, időjárás, testünk és egészségünk, hazánk tájai."};
/* ===== util ===== */
const $ = (s, r = document) => r.querySelector(s);
const h = (tag, attrs, ...kids) => {
  const e = document.createElement(tag);
  if (attrs) for (const [n, v] of Object.entries(attrs)) {
    if (n === 'class') e.className = v;
    else if (n === 'html') e.innerHTML = v;
    else if (n.startsWith('on')) e.addEventListener(n.slice(2), v);
    else if (v !== false && v != null) e.setAttribute(n, v === true ? '' : v);
  }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c));
  return e;
};
const ri = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ').replace('-', '−');
const fr = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
const near = (n, k, lo, hi, step = 1) => {
  const s = new Set(); let g = 0;
  while (s.size < k && g++ < 300) { const v = n + ri(1, 3) * step * (Math.random() < .5 ? -1 : 1); if (v !== n && v >= lo && v <= hi) s.add(v); }
  return [...s];
};
function mcq(prompt, correct, wrongs, o = {}) {
  const vals = [correct];
  for (const w of wrongs) if (!vals.some(v => String(v) === String(w))) vals.push(w);
  const f = o.fmt || (v => (typeof v === 'number' ? fmt(v) : String(v)));
  return { type: 'choice', prompt, answer: correct, options: shuffle(vals).map(v => ({ value: v, html: f(v) })), ...o };
}
const svg = (w, hh, inner, cls = '') => `<svg class="vis ${cls}" viewBox="0 0 ${w} ${hh}" width="${w}" height="${hh}" aria-hidden="true">${inner}</svg>`;

/* ===== storage ===== */
const mem = {};
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); if (v != null) return JSON.parse(v); } catch (e) {} return k in mem ? mem[k] : d; },
  set(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
let profiles = store.get('tt.profiles', null) || [{ name: 'Tanuló' }];
let active = store.get('tt.active', 0); if (!profiles[active]) active = 0;
const pk = (page, topic, f) => `tt.${active}.${page}.${topic}.${f}`;

/* ===== sound & speech ===== */
let muted = store.get('tt.mute', false), ac = null;
// the settings dialog (theme.js) writes localStorage directly and announces each change
document.addEventListener('kf-settings', e => { if (e.detail && e.detail.key === 'tt.mute') muted = !!e.detail.value; });
function beep(ok) {
  if (muted) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const t = ac.currentTime;
    (ok ? [[660, 0], [880, .12]] : [[240, 0]]).forEach(([f, d]) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(.0001, t + d); g.gain.exponentialRampToValueAtTime(.14, t + d + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d + .24);
      o.connect(g); g.connect(ac.destination); o.start(t + d); o.stop(t + d + .26);
    });
  } catch (e) {}
}
let huVoice = null;
function loadVoices() { try { huVoice = speechSynthesis.getVoices().find(v => /^hu/i.test(v.lang)) || null; } catch (e) {} }
if ('speechSynthesis' in window) {
  loadVoices();
  speechSynthesis.onvoiceschanged = () => { const had = !!huVoice; loadVoices(); if (!had && huVoice && !S && typeof route === 'function' && !document.activeElement?.matches?.('input')) route(); };
}
const canSpeak = () => !!huVoice;
function speak(t) {
  if (!huVoice) return;
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = huVoice; u.lang = huVoice.lang; u.rate = .8; speechSynthesis.speak(u); } catch (e) {}
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;


/* ===== read-aloud: turn a question into speakable text ===== */
function plainSpeech(html, mathy) {
  let s = html || '';
  s = s.replace(/<span class="frac"><span>([^<]*)<\/span><span>([^<]*)<\/span><\/span>/g, ' $1 per $2 ');
  s = s.replace(/<span class="blank">([^<]*)<\/span>/g, (m, c) => mathy ? ' kérdőjel ' : (c === '…' || c === '?' ? ' hiányzó betű ' : ' ' + c + ' '));
  s = s.replace(/<div class="col"><div>/g, ' ').replace(/<\/div><div class="u">/g, ' ').replace(/<\/div><\/div>/g, ' ');
  s = s.replace(/<br\s*\/?>/g, '. ').replace(/<\/div>/g, '. ').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ');
  s = s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
  s = s.replace(/(\d)\u00a0(?=\d)/g, '$1');
  if (mathy) {
    s = s.replace(/(\d{1,2}):(\d{2})/g, (m, hh, mm) => mm === '00' ? hh + ' óra' : hh + ' óra ' + mm + ' perc').replace(/(\d)\s*Ft-os/g, '$1 forintos')
      .replace(/\u2212/g, ' mínusz ').replace(/\+/g, ' plusz ').replace(/·/g, ' szorozva ').replace(/\s:\s/g, ' osztva ')
      .replace(/=/g, ' egyenlő ').replace(/</g, ' kisebb ').replace(/>/g, ' nagyobb ')
      .replace(/°C/g, ' fok ').replace(/cm²/g, ' négyzetcentiméter ')
      .replace(/\bkm\b/g, ' kilométer ').replace(/\bdkg\b/g, ' dekagramm ').replace(/\bkg\b/g, ' kilogramm ').replace(/\bcm\b/g, ' centiméter ').replace(/\bdm\b/g, ' deciméter ')
      .replace(/\bmm\b/g, ' milliméter ').replace(/\bdl\b/g, ' deciliter ').replace(/\bml\b/g, ' milliliter ').replace(/\bFt\b/g, ' forint ')
      .replace(/(\d)\s*m\b/g, '$1 méter ').replace(/(\d)\s*l\b/g, '$1 liter ').replace(/(\d)\s*g\b/g, '$1 gramm ');
  }
  s = s.replace(/\s+/g, ' ').replace(/\s+([.,?!])/g, '$1').trim();
  if (mathy) { const m = s.match(/^(.*?)\s*egyenlő kérdőjel\.?$/); if (m && m[1] && !/[a-zá-ű]{4,}/i.test(m[1].replace(/plusz|mínusz|szorozva|osztva/g, ''))) s = `Mennyi ${m[1]}?`; }
  return s;
}
function spokenText(q, page) {
  const mathy = /^matek/.test(page.id);
  let t = q.speak || plainSpeech(q.prompt, mathy);
  if (q.visual && /passage|class="col"/.test(q.visual)) t = t.replace(/[.\s]+$/, '') + '. ' + plainSpeech(q.visual, mathy);
  if (q.type === 'choice' && page.speakOpts !== false) {
    const o = q.options.map(x => plainSpeech(x.html, mathy)).filter(x => x);
    if (o.length === q.options.length && o.length) t = t.replace(/[.\s]+$/, '') + '. A válaszok: ' + o.join(', ') + '.';
  }
  return t;
}
const autoRead = () => store.get('tt.autoread', false);

/* ===== router & shell ===== */
const PAGES = {};
const VIEWS = {};   // utility pages (parents' page, shared set, print) registered by features.js
const SUBJ_NAV = { matek: ['Matematika', '#matek'], magyar: ['Magyar nyelv és olvasás', '#magyar'], kornyezet: ['Környezetismeret', '#kornyezet'], jatek: ['Játékok', '#jatekok'] };
const subjOf = id => id.split('-')[0];
const PLAN = [
  { s: 'matek', name: 'Matematika' },
  { s: 'magyar', name: 'Magyar nyelv és olvasás' },
  { s: 'kornyezet', name: 'Környezetismeret', grades: [3, 4] }
];
let S = null;            // active practice session
let cleanups = [];
const app = () => $('#app');
function mount(...nodes) {
  const w = h('div', { class: 'wrap' }, nodes);
  app().replaceChildren(w);
  return w;
}
function runCleanups() { cleanups.forEach(f => { try { f(); } catch (e) {} }); cleanups = []; }
function route() {
  const id = document.body.dataset.page || '';
  S = null;
  try { speechSynthesis.cancel(); } catch (e) {}
  if (VIEWS[id]) VIEWS[id](); else if (PAGES[id]) (PAGES[id].render || showTopics)(PAGES[id]); else showHub();
  window.scrollTo(0, 0);
  const tgt = !id && location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (tgt) tgt.scrollIntoView();
}
// BASE is injected by the build
const pageUrl = id => BASE + id.replace('-', '/') + '/';
{ const old = location.hash.slice(1); if (!document.body.dataset.page && PAGE_IDS.includes(old)) location.replace(pageUrl(old)); }

const starsHtml = n => `<span class="stars" aria-label="${n} csillag a háromból">${[1, 2, 3].map(i => `<span class="${i <= n ? 'on' : 'off'}">★</span>`).join('')}</span>`;
const pageStars = p => p.topics.reduce((a, t) => a + store.get(pk(p.id, t.id, 'stars'), 0), 0);

function profileBar(rerender) {
  const box = h('div', { class: 'panel' });
  const row = h('div', { class: 'chips' });
  profiles.forEach((p, i) => row.append(h('button', {
    class: 'chip', 'aria-pressed': i === active ? 'true' : 'false',
    onclick: () => { active = i; store.set('tt.active', i); rerender(); }
  }, p.name)));
  const inp = h('input', { id: 'newname', type: 'text', maxlength: 14, placeholder: 'Új gyerek neve', 'aria-label': 'Új gyerek neve' });
  const add = () => {
    const n = inp.value.trim(); if (!n) return;
    profiles.push({ name: n }); active = profiles.length - 1;
    store.set('tt.profiles', profiles); store.set('tt.active', active); rerender();
  };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') add(); });
  const tools = h('div', { class: 'field' }, inp, h('button', { class: 'btn small', onclick: add }, 'Hozzáad'));
  if (profiles.length > 1) {
    let armed = false;
    const del = h('button', { class: 'btn small', onclick: () => {
      if (!armed) { armed = true; del.textContent = 'Biztos? Töröld ' + profiles[active].name + ' adatait'; return; }
      const gone = active; profiles.splice(gone, 1);
      try {
      // move stored progress down one index
      const keys = []; try { for (let i = 0; i < localStorage.length; i++) keys.push(localStorage.key(i)); } catch (e) {}
      const moved = {};
      keys.filter(k => /^tt\.\d+\./.test(k)).forEach(k => {
        const m = k.match(/^tt\.(\d+)\.(.*)$/); const idx = +m[1];
        if (idx === gone) localStorage.removeItem(k);
        else if (idx > gone) { moved[`tt.${idx - 1}.${m[2]}`] = localStorage.getItem(k); localStorage.removeItem(k); }
      });
      Object.entries(moved).forEach(([k, v]) => localStorage.setItem(k, v));
      } catch (e) {}
      active = 0; store.set('tt.profiles', profiles); store.set('tt.active', 0); rerender();
    } }, 'Gyerek törlése');
    tools.append(del);
  }
  box.append(h('div', { class: 'who' }, h('h3', null, 'Ki gyakorol most?'), h('span', { class: 'mute' }, 'A csillagok gyerekenként, ezen az eszközön gyűlnek.')), row, tools);
  return box;
}

function showHub() {
  runCleanups();
  const rerender = () => showHub();
  const blocks = PLAN.map(sub => {
    const grid = h('div', { class: 'grades' });
    (sub.grades || [1, 2, 3, 4]).forEach(g => {
      const id = `${sub.s}-${g}`, pg = PAGES[id];
      if (pg) {
        const got = pageStars(pg), max = pg.topics.length * 3;
        grid.append(h('a', { class: 'grade', href: pageUrl(id) },
          h('span', { class: 'no', html: `${g}<small>. osztály</small>` }),
          h('span', { class: 'meter', 'aria-hidden': 'true' }, h('i', { style: `width:${Math.round(got / max * 100)}%` })),
          h('span', { class: 'mute' }, `${got} / ${max} csillag`),
          h('span', { class: 'go' }, 'Gyakorlás →')));
      } else {
        grid.append(h('div', { class: 'grade off' }, h('span', { class: 'no', html: `${g}<small>. osztály</small>` }), h('span', null, 'Hamarosan')));
      }
    });
    return h('section', { class: 'subject subj-' + sub.s, id: sub.s },
      h('div', { class: 'subj-head' }, h('span', { class: 'subj-ico', html: SUBJ_ICON[sub.s] }),
        h('div', null, h('h2', null, sub.name), h('p', { class: 'mute' }, SUBJ_DESC[sub.s]))), grid);
  });
  mount(
    h('section', { class: 'hero' },
      h('div', null,
        h('h1', null, 'Gyakorolj játékosan, a saját tempódban!'),
        h('p', { class: 'lead' }, 'Interaktív matek- és magyarfeladatok 1–4. osztályosoknak, a NAT témái szerint. Egy kör 10 feladat, a csillagok megmutatják, hol tartasz.'),
        h('ul', { class: 'perks' }, h('li', null, 'Ingyenes'), h('li', null, 'Reklám és regisztráció nélkül'), h('li', null, 'Telefonon és tableten is')),
        h('div', { class: 'hero-cta' },
          h('a', { class: 'btn primary', href: '#matek' }, 'Matematika'),
          h('a', { class: 'btn primary magyar', href: '#magyar' }, 'Magyar nyelv'))),
      h('div', { class: 'hero-art', html: HERO_SVG })),
    profileBar(rerender),
    ...(typeof hubTop === 'function' ? hubTop() : []),
    ...blocks,
    ...(typeof hubExtras === 'function' ? hubExtras() : []),
    h('div', { class: 'prefs' },
      h('button', { class: 'linkbtn', onclick: () => window.kfSettings && window.kfSettings.open() }, '⚙ Beállítások'),
      h('span', { class: 'foot' }, 'A csillagok az eszköz böngészőjében tárolódnak. ' + (canSpeak() ? 'Felolvasás: elérhető, minden feladatnál van „Felolvasom” gomb.' : 'Felolvasás: ezen az eszközön nincs magyar hang, ezért a „Felolvasom” gomb nem jelenik meg.')))
  );
}

function showTopics(page) {
  runCleanups();
  const who = profiles[active].name;
  const tile = t => {
    const lock = t.unavailable ? t.unavailable() : null;
    return h('button', { class: 'tile', disabled: !!lock, onclick: () => startTopic(page, t) },
      h('span', { class: 'glyph', html: t.sample }),
      h('span', { class: 'nm' }, t.name),
      h('span', { class: 'ds' }, lock || t.desc),
      h('span', { html: starsHtml(store.get(pk(page.id, t.id, 'stars'), 0)) }));
  };
  const groups = typeof topicGroups === 'function' ? topicGroups(page) : [[null, page.topics]];
  const tiles = groups.length === 1 && !groups[0][0] ? h('div', { class: 'tiles' }, groups[0][1].map(tile)) : h('div', { class: 'tsects' },
    h('nav', { class: 'chips sect-nav', 'aria-label': 'Témakörök' }, groups.map(([title], i) => h('button', { class: 'chip', onclick: () => { const el = document.getElementById('sect-' + i); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, title))),
    groups.map(([title, ts], i) => h('section', { class: 'tsect' }, h('h2', { class: 'sect-h', id: 'sect-' + i }, title, h('span', { class: 'mute sect-n' }, ` · ${ts.length} téma`)), h('div', { class: 'tiles' }, ts.map(tile)))));
  const nodes = [
    h('div', { class: 'bar' },
      h('nav', { class: 'crumbs', 'aria-label': 'Útvonal' },
        h('a', { href: BASE }, 'Főoldal'), h('span', { class: 'sep' }, '›'),
        h('a', { href: BASE + SUBJ_NAV[subjOf(page.id)][1] }, SUBJ_NAV[subjOf(page.id)][0]), h('span', { class: 'sep' }, '›'),
        h('span', { 'aria-current': 'page' }, page.grade ? `${page.grade}. osztály` : page.title)),
      h('span', { class: 'whochip' }, 'Gyakorol: ' + who)),
    h('header', { class: 'page-head' },
      h('span', { class: 'subj-ico', html: SUBJ_ICON[subjOf(page.id)] }),
      h('div', null, h('h1', null, page.grade ? `${page.title} · ${page.grade}. osztály` : page.title), h('p', { class: 'mute' }, page.blurb))),
  ];
  if (page.settings) nodes.push(page.settings(() => showTopics(page)));
  nodes.push(tiles);
  mount(...nodes);
}

/* ===== practice session ===== */
// visit counter (GoatCounter, cookieless): counts which topics are started and finished; never sends names, answers or scores
function track(path, title) {
  try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: path, title: title || path, event: true }); } catch (e) { /* counter blocked or offline */ }
}
function trackRound(kind, s) {
  track(kind + '/' + ((s.page && s.page.id) || 'egyeb') + '/' + ((s.topic && s.topic.id) || 'egyeb'), s.topic && s.topic.name);
}
function startTopic(page, topic) {
  S = { page, topic, n: 0, total: topic.total || 10, correct: 0, level: store.get(pk(page.id, topic.id, 'lvl'), 1), streak: 0, wrongRun: 0, res: [], q: null, tries: 0, last: '' };
  trackRound('kor-indul', S);
  nextQ();
}
function startList(opts) {   // opts: { page, list, title, back, onFinish, onAnswer }
  S = { ...opts, topic: { id: 'list', name: opts.title }, n: 0, total: opts.list.length, correct: 0, level: opts.level || 1, fixed: true, streak: 0, wrongRun: 0, res: [], q: null, tries: 0, last: '' };
  nextQ();
}
// fingerprint of a question: two questions with the same fingerprint look the same to the child
function qKey(q) {
  const plain = x => String(x ?? '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const ans = q.answer !== null && typeof q.answer === 'object' && !Array.isArray(q.answer) ? '' : JSON.stringify(q.answer);
  const extra = q.type === 'sort' ? q.bins.map(b => b.label).join(',')
    : q.type === 'label' ? q.spots.map(s => q.labels.find(l => l.id === q.answer[s.id]).text).join(',')
    : q.type === 'riddle' ? q.clues[0] : q.type === 'lab' ? (q.mode || q.item || '') : q.type === 'map' ? q.map + (q.dots || []).length : q.type === 'find' ? q.cells.join(',') : q.type === 'numline' ? q.min + '-' + q.max : '';
  return [q.type, plain(q.prompt), ans, extra, q.text || '', q.type === 'sort' || q.type === 'label' ? '' : String(q.visual || '').length].join('|');
}
function nextQ() {
  if (S.n >= S.total) return finish();
  let q;
  if (S.list) { S.q = S.list[S.n]; S.tries = 0; S.n++; return renderQ(); }
  // never repeat a question within one round, and avoid the ones this child saw in recent rounds of the topic:
  // 1) new to this child lately, at this level  2) same, at a neighbouring level
  // 3) not yet in this round, the one seen longest ago  4) anything not yet in this round, borrowing from other levels
  S.seen = S.seen || new Set();
  const recent = recentOf(S), age = new Map(recent.map((h, i) => [h, i]));   // smaller index = seen longer ago
  const notRecent = L => { for (let k = 0; k < 60; k++) { const x = S.topic.gen(L), key = qKey(x); if (!S.seen.has(key) && !age.has(qHash(key))) return x; } return null; };
  const oldest = L => { let best = null, bestAge = Infinity; for (let k = 0; k < 60; k++) { const x = S.topic.gen(L), key = qKey(x); if (S.seen.has(key)) continue; const a = age.has(qHash(key)) ? age.get(qHash(key)) : -1; if (a < bestAge) { best = x; bestAge = a; } } return best; };
  const fresh = L => { for (let k = 0; k < 60; k++) { const x = S.topic.gen(L); if (!S.seen.has(qKey(x))) return x; } return null; };
  const lv = [S.level, S.level - 1, S.level + 1, S.level - 2, S.level + 2].filter(L => L >= 1 && L <= 3);
  q = notRecent(S.level) || lv.slice(1, 3).filter(L => Math.abs(L - S.level) === 1).reduce((got, L) => got || notRecent(L), null)
    || oldest(S.level) || lv.reduce((got, L) => got || fresh(L), null) || S.topic.gen(S.level);
  S.seen.add(qKey(q));
  rememberRecent(S, qHash(qKey(q)));
  S.q = q; S.tries = 0; S.n++;
  renderQ();
}
// questions a child saw in recent rounds of a topic (short hashes, newest last), kept on this device
const RECENT_MAX = 100;
function qHash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
function recentOf(s) { if (!s.page || !s.topic || s.list) return []; const r = store.get(pk(s.page.id, s.topic.id, 'recent'), []); return Array.isArray(r) ? r : []; }
function rememberRecent(s, h) {
  if (!s.page || !s.topic || s.list) return;
  const r = recentOf(s).filter(x => x !== h); r.push(h);
  store.set(pk(s.page.id, s.topic.id, 'recent'), r.slice(-RECENT_MAX));
}
const PRAISE = ['Ügyes!', 'Szuper!', 'Így van!', 'Remek!', 'Pontos!', 'Nagyszerű!'];

function renderQ() {
  runCleanups();
  const q = S.q, page = (q._page && PAGES[q._page]) || S.page;
  const dots = h('div', { class: 'dots', 'aria-label': `${S.n}. kérdés, összesen ${S.total}` });
  for (let i = 0; i < S.total; i++) dots.append(reviewDot(i));
  S.dotsEl = dots;
  const fb = h('div', { 'aria-live': 'polite', style: 'width:100%;display:flex;flex-direction:column;align-items:center;gap:12px' });
  const actions = h('div', { class: 'actions' });
  const card = h('div', { class: 'qcard' });
  try { speechSynthesis.cancel(); } catch (e) {}
  const spoken = canSpeak() ? spokenText(q, page) : '';
  if (canSpeak()) {
    const ar = h('button', { class: 'chip', 'aria-pressed': String(autoRead()), onclick: () => { const v = !autoRead(); store.set('tt.autoread', v); ar.setAttribute('aria-pressed', String(v)); if (v) speak(spoken); } }, 'Mindig felolvas');
    card.append(h('div', { class: 'chips', style: 'justify-content:center' },
      h('button', { class: 'btn small', onclick: () => speak(spoken) }, '🔊 Felolvasom'), ar));
  }
  card.append(h('div', { class: 'prompt', html: q.prompt }));
  if (q.visual) card.append(h('div', { class: 'visual', html: expandVis(q.visual) }));
  if (q.say && canSpeak()) card.append(h('button', { class: 'btn small', onclick: () => speak(q.say) }, '🔊 Meghallgatom'));

  const ui = UI[q.type](q, resp => submit(resp));
  card.append(ui.el);
  S.ui = ui; S.fb = fb; S.actions = actions;

  const exSrc = typeof exSource === 'function' ? exSource(q) : null;
  const exBtn = exSrc && exSrc.gen ? h('button', { class: 'linkbtn', onclick: () => { const e = similarEx(q, exSrc.gen, S.level, exSrc.pid, exSrc.tid); if (e) openExplain(e, 'Egy hasonló példán'); } }, '💡 Így működik') : null;
  if (q.hint || exBtn) {
    const hintBox = q.hint ? h('div', { class: 'hint', hidden: true, html: q.hint }) : null;
    const hb = q.hint ? h('button', { class: 'linkbtn', onclick: () => { hintBox.hidden = !hintBox.hidden; } }, 'Segítség') : null;
    card.append(h('div', { class: 'helprow' }, hb, exBtn), hintBox);
  }
  card.append(fb, actions);
  if (ui.submitBtn) actions.append(ui.submitBtn);

  mount(
    h('div', { class: 'bar' },
      h('button', { class: 'btn small', onclick: () => S.back ? S.back() : showTopics(page) }, S.back ? '← Vissza' : '← Témák'),
      dots,
      h('span', { class: 'lvl' }, S.list ? S.title : `Szint ${S.level}/3`)),
    card);
  if (q.autoSpeak && q.say) speak(q.say);
  else if (spoken && autoRead()) setTimeout(() => { if (S && S.q === q) speak(spoken); }, 250);
  ui.focus && ui.focus();
}

function judge(q, resp) {
  if (UI[q.type] && UI[q.type].judge) return UI[q.type].judge(q, resp);
  switch (q.type) {
    case 'choice': return resp === q.answer;
    case 'input': return String(resp).trim() !== '' && Number(resp) === Number(q.answer);
    case 'find': { const a = [...resp].sort().join(','), b = [...q.targets].sort().join(','); return a === b; }
    case 'build': return resp.join('|') === q.answer.join('|');
    case 'read': return resp === true;
  }
}
function submit(resp) {
  if (!S || S.done) return;
  const q = S.q, ok = judge(q, resp);
  S.tries++;
  recordTry(S.n - 1, q, resp, ok);
  S.fb.replaceChildren(); S.actions.querySelectorAll('.next').forEach(n => n.remove());
  if (ok) {
    beep(true);
    if (S.tries === 1) S.correct++;
    S.res[S.n - 1] = S.tries === 1 ? 'ok' : 'no';
    afterAnswer(q, S.tries === 1);
    S.ui.lock && S.ui.lock(resp, true);
    let extra = '';
    if (S.tries === 1) {
      S.streak++; S.wrongRun = 0;
      if (!S.fixed && S.streak >= 3 && S.level < 3) { S.level++; S.streak = 0; extra = 'Szint fel! Egyre nehezebb jön.'; }
    }
    S.fb.append(h('div', { class: 'fb good pop', html: `${pick(PRAISE)}${q.explain ? `<small>${q.explain}</small>` : ''}${extra ? `<small>${extra}</small>` : ''}` }));
    endQ();
  } else if (S.tries < 2 && q.type !== 'read') {
    beep(false);
    S.ui.wrong && S.ui.wrong(resp);
    S.fb.append(h('div', { class: 'fb bad', html: 'Nem egészen. Próbáld meg még egyszer!' }));
  } else {
    beep(false);
    S.res[S.n - 1] = 'no';
    afterAnswer(q, false);
    S.streak = 0; S.wrongRun++;
    let extra = '';
    if (!S.fixed && S.wrongRun >= 2 && S.level > 1) { S.level--; S.wrongRun = 0; extra = 'Menjünk egy kicsit könnyebben.'; }
    S.ui.lock && S.ui.lock(resp, false);
    const ans = answerTextOf(q);
    S.fb.append(h('div', { class: 'fb bad', html: `A helyes válasz: <b>${ans}</b>${q.explain ? `<small>${q.explain}</small>` : ''}${extra ? `<small>${extra}</small>` : ''}` }));
    const exS = typeof exSource === 'function' ? exSource(q) : null;
    if (exS) S.fb.append(h('button', { class: 'btn small exbtn', onclick: () => openExplain(exS.ex, 'A te feladatod') }, '💡 Mutasd lépésről lépésre'));
    endQ();
  }
}
function endQ() {
  S.ui.done && S.ui.done();
  const last = S.n >= S.total;
  const label = last ? 'Eredmény' : 'Tovább';
  const b = h('button', { class: 'btn primary next', onclick: () => { stopAuto(); nextQ(); } }, label);
  const ok = S.res[S.n - 1] === 'ok' && S.tries === 1;
  const chip = h('button', { class: 'btn small autochip', title: 'Ennyi másodperc múlva jön magától a következő feladat', onclick: () => { const i = AUTO_STEPS.indexOf(autoSecs()); store.set('tt.autonext', AUTO_STEPS[(i + 1) % AUTO_STEPS.length]); startAuto(b, label, ok); } });
  S.autoChip = chip;
  S.actions.replaceChildren(b, chip);
  refreshDot(S.n - 1);
  b.focus();
  startAuto(b, label, ok);
  const onKey = e => { if (e.key === 'Enter') { e.preventDefault(); b.click(); } };
  setTimeout(() => document.addEventListener('keydown', onKey), 50);
  cleanups.push(() => document.removeEventListener('keydown', onKey));
}
function afterAnswer(q, firstTry) {
  if (S.onAnswer) S.onAnswer(q, firstTry);
  else if (!firstTry && typeof rememberMistake === 'function') rememberMistake(S.page, S.topic, q);
}
function finish() {
  runCleanups();
  trackRound('kor-vege', S);
  if (S.onFinish) return S.onFinish(S);
  const { page, topic, correct, total } = S;
  const ratio = correct / total, st = ratio >= .9 ? 3 : ratio >= .7 ? 2 : ratio >= .5 ? 1 : 0;
  const best = store.get(pk(page.id, topic.id, 'stars'), 0);
  if (st > best) store.set(pk(page.id, topic.id, 'stars'), st);
  store.set(pk(page.id, topic.id, 'lvl'), S.level);
  store.set(pk(page.id, topic.id, 'last'), correct);
  store.set(pk(page.id, topic.id, 'plays'), store.get(pk(page.id, topic.id, 'plays'), 0) + 1);
  store.set(pk(page.id, topic.id, 'date'), Date.now());
  if (typeof reviewAfterRound === 'function') reviewAfterRound(page, topic, Math.round(correct * 10 / total));   // scaled to a 10-question round
  const msg = st === 3 ? 'Hibátlan közelében! Nagyszerű munka.' : st === 2 ? 'Nagyon jó! Még egy kör, és meglesz a három csillag.' : st === 1 ? 'Jó kezdés. Gyakoroljunk még egy kört!' : 'Semmi baj, a gyakorlás segít. Próbáld újra!';
  mount(h('div', { class: 'qcard results' },
    h('h2', null, `${correct} / ${total} jó válasz`),
    h('div', { class: 'pop', html: starsHtml(st) }),
    h('p', { class: 'mute' }, msg + (st < best ? ` (Eddigi legjobb: ${best} csillag.)` : '')),
    reviewRow(),
    h('div', { class: 'actions' },
      h('button', { class: 'btn primary', onclick: () => startTopic(page, topic) }, 'Újra'),
      h('button', { class: 'btn', onclick: () => showTopics(page) }, 'Másik téma'))));
}

/* ===== answer UIs ===== */
const UI = {
  choice(q, send) {
    const txt = o => String(o.html).includes('<svg') ? '' : String(o.html).replace(/<[^>]+>/g, '');
    const longest = Math.max(...q.options.map(o => Math.max(...txt(o).split(' ').map(w => w.length))));
    const total = Math.max(...q.options.map(o => txt(o).length));
    const el = h('div', { class: 'opts' + (total > 26 ? ' xlong' : longest > 8 || total > 14 ? ' long' : '') });
    const btns = q.options.map(o => {
      const b = h('button', { class: 'opt', html: o.html, onclick: () => send(o.value) });
      b._v = o.value; return b;
    });
    el.append(...btns);
    return {
      el,
      wrong(v) { const b = btns.find(x => x._v === v); if (b) { b.classList.add('wrong'); b.disabled = true; } },
      lock(v, ok) { btns.forEach(b => { b.disabled = true; if (b._v === q.answer) b.classList.add('right'); else if (b._v === v) b.classList.add('wrong'); }); }
    };
  },
  input(q, send) {
    let val = '';
    const disp = h('div', { class: 'numdisp', 'aria-live': 'polite' });
    const draw = () => { disp.replaceChildren(document.createTextNode(val === '' ? '' : val.replace('-', '−')), h('span', { class: 'caret' })); };
    const press = k => {
      if (k === 'del') val = val.slice(0, -1);
      else if (k === '-') { if (q.neg && val === '') val = '-'; }
      else if (val.replace('-', '').length < 7) val = (val === '0' ? '' : val) + k;
      draw();
    };
    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', q.neg ? '-' : 'del', '0', q.neg ? 'del' : 'ok'];
    const pad = h('div', { class: 'pad' });
    keys.forEach(k => pad.append(h('button', {
      class: 'key' + (k === 'ok' ? ' ok' : ''), 'aria-label': k === 'del' ? 'Törlés' : k === 'ok' ? 'Kész' : null,
      onclick: () => { if (k === 'ok') go(); else press(k); }
    }, k === 'del' ? '⌫' : k === 'ok' ? 'Kész' : k === '-' ? '−' : k)));
    const go = () => { if (val !== '' && val !== '-') send(val); };
    const submitBtn = q.neg ? h('button', { class: 'btn primary', onclick: go }, 'Kész') : null;
    const onKey = e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^\d$/.test(e.key)) press(e.key);
      else if (e.key === 'Backspace') press('del');
      else if (e.key === '-' ) press('-');
      else if (e.key === 'Enter' && !S.locked) { if (document.activeElement && document.activeElement.classList.contains('next')) return; go(); }
    };
    document.addEventListener('keydown', onKey);
    cleanups.push(() => document.removeEventListener('keydown', onKey));
    draw();
    const wrap = h('div', { style: 'display:flex;flex-direction:column;align-items:center;gap:14px;width:100%' }, disp, pad);
    return {
      el: wrap, submitBtn,
      wrong() { val = ''; draw(); },
      lock() { pad.querySelectorAll('button').forEach(b => b.disabled = true); if (submitBtn) submitBtn.disabled = true; document.removeEventListener('keydown', onKey); },
      done() { if (submitBtn) submitBtn.remove(); }
    };
  },
  find(q, send) {
    const sel = new Set();
    const grid = h('div', { class: 'grid-find' });
    const cells = q.cells.map((c, i) => {
      const b = h('button', { class: 'cell', 'aria-pressed': 'false', onclick: () => {
        if (sel.has(i)) { sel.delete(i); b.classList.remove('on'); } else { sel.add(i); b.classList.add('on'); }
        b.setAttribute('aria-pressed', sel.has(i)); sb.disabled = sel.size === 0;
      } }, c);
      return b;
    });
    grid.append(...cells);
    const sb = h('button', { class: 'btn primary', disabled: true, onclick: () => send(sel) }, 'Kész');
    return {
      el: grid, submitBtn: sb,
      wrong() { sel.clear(); cells.forEach(c => c.classList.remove('on')); sb.disabled = true; },
      lock() { cells.forEach((c, i) => { c.disabled = true; c.classList.remove('on'); const t = q.targets.includes(i); if (t && sel.has(i)) c.classList.add('right'); else if (t || sel.has(i)) c.classList.add('miss'); }); },
      done() { sb.remove(); }
    };
  },
  build(q, send) {
    const n = q.answer.length, slots = Array(n).fill(null);
    const slotEls = Array.from({ length: n }, (_, i) => h('button', { class: 'slot', 'aria-label': `${i + 1}. betű helye`, onclick: () => { if (slots[i] != null) { slots[i] = null; draw(); } } }));
    const bank = q.tiles.map((t, i) => h('button', { class: 'opt', onclick: () => { const j = slots.indexOf(null); if (j >= 0 && !slots.includes(i)) { slots[j] = i; draw(); } } }, t));
    const sb = h('button', { class: 'btn primary', disabled: true, onclick: () => send(slots.map(i => q.tiles[i])) }, 'Kész');
    const draw = () => {
      slotEls.forEach((s, i) => { s.textContent = slots[i] == null ? '' : q.tiles[slots[i]]; s.classList.toggle('fill', slots[i] != null); });
      bank.forEach((b, i) => { const u = slots.includes(i); b.classList.toggle('used', u); b.disabled = u; });
      sb.disabled = slots.includes(null);
    };
    draw();
    return {
      el: h('div', { style: 'display:flex;flex-direction:column;gap:16px;align-items:center;width:100%' }, h('div', { class: 'slots' + (q.answer.some(x => x.length > 3) ? ' words' : '') }, slotEls), h('div', { class: 'tilebank' }, bank)),
      submitBtn: sb,
      wrong() { slots.fill(null); draw(); },
      lock() { slotEls.forEach(s => s.disabled = true); bank.forEach(b => b.disabled = true); },
      done() { sb.remove(); }
    };
  },
  read(q, send) {
    const heard = h('div', { class: 'heard', 'aria-live': 'polite' });
    const note = h('div', { class: 'hint', hidden: true });
    const mic = h('button', { class: 'btn primary micbtn', onclick: () => listen() }, SR ? '🎤 Mondd ki!' : '🎤 Olvasd el hangosan');
    let rec = null, tries = 0;
    const parentOk = h('button', { class: 'btn small', onclick: () => send(true) }, '✔ Jól olvasta');
    const parentNo = h('button', { class: 'btn small', onclick: () => { stop(); send(false); } }, 'Még gyakorolja');
    const stop = () => { try { rec && rec.abort(); } catch (e) {} mic.classList.remove('live'); };
    function listen() {
      if (!SR) { showNote(); return; }
      stop();
      try {
        rec = new SR(); rec.lang = 'hu-HU'; rec.maxAlternatives = 6; rec.interimResults = false; rec.continuous = false;
      } catch (e) { showNote(); return; }
      let got = false;
      rec.onresult = ev => {
        got = true;
        const alts = [...ev.results[0]].map(a => a.transcript);
        heard.textContent = 'Ezt hallottam: „' + alts[0] + '”';
        if (matchesSpoken(q.text, alts)) send(true);
        else { tries++; heard.textContent += tries >= 2 ? ' – ha jól olvasta, nyomd meg a „Jól olvasta” gombot.' : ' – Próbáld újra, lassabban és tisztán!'; }
      };
      rec.onerror = ev => {
        mic.classList.remove('live');
        if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed' || ev.error === 'audio-capture') showNote();
        else if (ev.error === 'no-speech') heard.textContent = 'Nem hallottam semmit. Nyomd meg újra a gombot, és szólj hangosabban.';
        else if (ev.error !== 'aborted') heard.textContent = 'Nem sikerült a felismerés (' + ev.error + '). A szülő is eldöntheti, jól olvasta-e.';
      };
      rec.onend = () => { mic.classList.remove('live'); if (!got && !note.hidden) return; };
      heard.textContent = 'Hallgatlak…'; mic.classList.add('live');
      try { rec.start(); } catch (e) { mic.classList.remove('live'); showNote(); }
    }
    function showNote() {
      note.hidden = false; heard.textContent = '';
      note.textContent = window.STANDALONE
        ? 'A böngésző nem engedte a mikrofont. Engedélyezd a címsor melletti mikrofon-ikonnál (Chrome vagy Edge kell hozzá). Addig a szülő jelöli, jól olvasta-e.'
        : 'Ebben a nézetben nincs mikrofon. A hangfelismeréshez töltsd le az oldalt fájlként, és nyisd meg Chrome-ban. Addig a szülő jelöli, jól olvasta-e.';
    }
    const el = h('div', { style: 'display:flex;flex-direction:column;align-items:center;gap:14px;width:100%' },
      h('div', { class: 'bigtext' }, q.text),
      mic, heard, note,
      h('div', { class: 'actions' }, parentOk, parentNo));
    return { el, lock() { stop(); el.querySelectorAll('button').forEach(b => b.disabled = true); }, done() { }, };
  }
};

/* loose matching of what the recogniser heard against the expected text */
const stripAcc = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ő/g, 'o').replace(/ű/g, 'u');
const normTxt = s => s.toLowerCase().normalize('NFC').replace(/[^a-záéíóöőúüű]/g, '');
function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function matchesSpoken(target, alts) {
  const t = normTxt(target);
  return alts.some(raw => {
    const a = normTxt(raw);
    if (!a) return false;
    if (a === t) return true;
    if (t.length >= 2 && a.includes(t)) return true;
    if (t.length <= 3) return stripAcc(a) === stripAcc(t);
    return lev(a, t) <= (t.length >= 7 ? 2 : 1);
  });
}

/* ===== Matematika: visuals ===== */
const DICE = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] };
function diceSvg(n) {
  const c = DICE[n].map(([x, y]) => `<circle cx="${30 + x * 30}" cy="${30 + y * 30}" r="10" class="f-blue"/>`).join('');
  return svg(120, 120, `<rect x="4" y="4" width="112" height="112" rx="18" class="f-card s-ink" stroke-width="4"/>${c}`, 'dice');
}
function frames(parts) {           // ten-frames; parts = [[count, cssClass], ...]
  const cells = []; parts.forEach(([n, cls]) => { for (let i = 0; i < n; i++) cells.push(cls); });
  const nf = Math.max(1, Math.ceil(cells.length / 10)); let out = '';
  for (let f = 0; f < nf; f++) {
    const ox = f * 156 + 4;
    out += `<rect x="${ox}" y="4" width="140" height="56" class="f-none s-ink" stroke-width="3"/>`;
    for (let i = 1; i < 5; i++) out += `<line x1="${ox + i * 28}" y1="4" x2="${ox + i * 28}" y2="60" class="s-line" stroke-width="2"/>`;
    out += `<line x1="${ox}" y1="32" x2="${ox + 140}" y2="32" class="s-line" stroke-width="2"/>`;
    for (let i = 0; i < 10; i++) { const cls = cells[f * 10 + i]; if (cls) out += `<circle cx="${ox + (i % 5) * 28 + 14}" cy="${i < 5 ? 18 : 46}" r="10" class="${cls}"/>`; }
  }
  return svg(nf * 156, 64, out, 'frames');
}
function clockSvg(hh, mm, size = 170) {
  let s = `<circle cx="70" cy="70" r="66" class="f-card s-ink" stroke-width="4"/>`;
  for (let i = 0; i < 60; i++) { const a = i * 6 * Math.PI / 180, r1 = i % 5 ? 60 : 56; s += `<line x1="${70 + r1 * Math.sin(a)}" y1="${70 - r1 * Math.cos(a)}" x2="${70 + 63 * Math.sin(a)}" y2="${70 - 63 * Math.cos(a)}" class="s-ink" stroke-width="${i % 5 ? 1 : 2.5}"/>`; }
  for (let i = 1; i <= 12; i++) { const a = i * 30 * Math.PI / 180; s += `<text x="${70 + 45 * Math.sin(a)}" y="${70 - 45 * Math.cos(a) + 5}" text-anchor="middle" font-size="15" class="f-ink">${i}</text>`; }
  const ha = ((hh % 12) * 30 + mm * .5) * Math.PI / 180, ma = mm * 6 * Math.PI / 180;
  s += `<line x1="70" y1="70" x2="${70 + 30 * Math.sin(ha)}" y2="${70 - 30 * Math.cos(ha)}" class="s-ink" stroke-width="6" stroke-linecap="round"/>`;
  s += `<line x1="70" y1="70" x2="${70 + 50 * Math.sin(ma)}" y2="${70 - 50 * Math.cos(ma)}" class="s-blue" stroke-width="3.5" stroke-linecap="round"/>`;
  s += `<circle cx="70" cy="70" r="4" class="f-ink"/>`;
  return svg(140, 140, s).replace('<svg ', `<svg style="width:${size}px" `);
}
function polySvg(n, rot = 0, sx = 1, sy = 1) {
  const pts = []; for (let i = 0; i < n; i++) { const a = rot + i * 2 * Math.PI / n - Math.PI / 2; pts.push(`${(60 + 50 * Math.cos(a) * sx).toFixed(1)},${(60 + 50 * Math.sin(a) * sy).toFixed(1)}`); }
  return svg(120, 120, `<polygon points="${pts.join(' ')}" class="f-hi s-ink" stroke-width="4" stroke-linejoin="round"/>`);
}
const SHAPES = {
  'háromszög': r => svg(120, 120, `<polygon points="${pick([['60,10 112,104 8,104'], ['20,104 108,104 70,12'], ['14,100 106,92 40,16']])[0]}" class="f-hi s-ink" stroke-width="4" stroke-linejoin="round"/>`),
  'négyzet': r => svg(120, 120, `<rect x="22" y="22" width="76" height="76" class="f-hi s-ink" stroke-width="4" ${r ? `transform="rotate(${r} 60 60)"` : ''}/>`),
  'téglalap': r => svg(120, 120, `<rect x="10" y="32" width="100" height="56" class="f-hi s-ink" stroke-width="4" ${r ? `transform="rotate(${r} 60 60)"` : ''}/>`),
  'kör': () => svg(120, 120, `<circle cx="60" cy="60" r="48" class="f-hi s-ink" stroke-width="4"/>`),
  'ötszög': r => polySvg(5, (r || 0) * Math.PI / 180),
  'hatszög': r => polySvg(6, (r || 0) * Math.PI / 180)
};
function pieSvg(n, k) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const a0 = i * 2 * Math.PI / n - Math.PI / 2, a1 = (i + 1) * 2 * Math.PI / n - Math.PI / 2;
    const p = a => `${(60 + 54 * Math.cos(a)).toFixed(2)} ${(60 + 54 * Math.sin(a)).toFixed(2)}`;
    s += `<path d="M60 60 L${p(a0)} A54 54 0 ${(a1 - a0) > Math.PI ? 1 : 0} 1 ${p(a1)} Z" class="${i < k ? 'f-hi' : 'f-card'} s-ink" stroke-width="3" stroke-linejoin="round"/>`;
  }
  return svg(120, 120, s);
}
function numLine(lo, hi, v) {
  const x = n => 20 + (n - lo) * (320 / (hi - lo));
  let s = `<line x1="${x(lo) - 10}" y1="40" x2="${x(hi) + 10}" y2="40" class="s-ink" stroke-width="3"/>`;
  for (let n = lo; n <= hi; n++) {
    const big = n % 5 === 0;
    s += `<line x1="${x(n)}" y1="${big ? 30 : 34}" x2="${x(n)}" y2="${big ? 50 : 46}" class="s-ink" stroke-width="${big ? 3 : 2}"/>`;
    if (big) s += `<text x="${x(n)}" y="72" text-anchor="middle" font-size="15" class="f-ink">${String(n).replace('-', '−')}</text>`;
  }
  s += `<circle cx="${x(v)}" cy="40" r="9" class="f-red s-ink" stroke-width="3"/>`;
  return svg(360, 82, s);
}
function rectSvg(a, b, label = true) {
  const sc = Math.min(210 / Math.max(a, b), 26), w = a * sc, hh = b * sc, ox = 40, oy = 30;
  let s = `<rect x="${ox}" y="${oy}" width="${w}" height="${hh}" class="f-hi s-ink" stroke-width="4"/>`;
  if (label) s += `<text x="${ox + w / 2}" y="${oy - 8}" text-anchor="middle" font-size="18" class="f-ink">${a} cm</text><text x="${ox + w + 8}" y="${oy + hh / 2 + 6}" font-size="18" class="f-ink">${b} cm</text>`;
  return svg(ox + w + 80, oy + hh + 14, s);
}
function gridRect(w, hh) {
  const sc = Math.min(32, 280 / w); let s = '';
  for (let i = 0; i < w; i++) for (let j = 0; j < hh; j++) s += `<rect x="${4 + i * sc}" y="${4 + j * sc}" width="${sc}" height="${sc}" class="f-hi s-ink" stroke-width="1.5"/>`;
  return svg(w * sc + 8, hh * sc + 8, s);
}
const col = (a, op, b) => {
  const A = String(a), B = String(b), w = Math.max(A.length, B.length + 2);
  return `<div class="col"><div>${A.padStart(w)}</div><div class="u">${(op + ' ' + B).padStart(w)}</div></div>`;
};

/* ===== shared helpers for grades 2–3 ===== */
// Hungarian article before a number written in digits: "az 5", "a 7", "az 1 000"
const azN = n => {
  const s = String(Math.abs(n)); if (n < 0) return 'a';
  if (s[0] === '5') return 'az';
  if (s[0] === '1') return (s.length === 1 || s.length === 4) ? 'az' : 'a';
  return 'a';
};
const Az = n => azN(n) === 'az' ? 'Az' : 'A';
// base-ten blocks: tens as rods, ones as cubes
function blocks(t, e) {
  let s = '', x = 4;
  for (let i = 0; i < t; i++) { for (let j = 0; j < 10; j++) s += `<rect x="${x}" y="${4 + j * 12}" width="12" height="12" class="f-blue s-ink" stroke-width="1"/>`; x += 18; }
  x += 10;
  for (let i = 0; i < e; i++) s += `<rect x="${x + (i % 3) * 16}" y="${112 - Math.floor(i / 3) * 16}" width="12" height="12" class="f-hi s-ink" stroke-width="1"/>`;
  return svg(x + 52, 128, s);
}
// forint coins and notes
const COIN = { 5: ['#e3b23c', '#e3b23c'], 10: ['#c9ced8', '#c9ced8'], 20: ['#e3b23c', '#e3b23c'], 50: ['#c9ced8', '#c9ced8'], 100: ['#c9ced8', '#e3b23c'], 200: ['#e3b23c', '#c9ced8'] };
const NOTE = { 500: '#c98bb9', 1000: '#7fa7d9', 2000: '#b9905c', 5000: '#d9a441', 10000: '#c9786b', 20000: '#7fb39a' };
function moneySvg(list) {
  let s = '', x = 6; const H = 96;
  list.forEach(v => {
    if (NOTE[v]) {
      s += `<g transform="translate(${x} 12)"><rect width="128" height="70" rx="6" fill="${NOTE[v]}" stroke="#1d2742" stroke-opacity=".5" stroke-width="2"/><rect x="8" y="8" width="112" height="54" rx="4" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><text x="64" y="44" text-anchor="middle" font-size="24" fill="#1d2742" font-weight="700">${fmt(v)}</text><text x="64" y="60" text-anchor="middle" font-size="11" fill="#1d2742">FORINT</text></g>`;
      x += 138;
    } else {
      const r = v >= 100 ? 34 : v >= 20 ? 31 : 27, [ring, core] = COIN[v];
      s += `<g transform="translate(${x + r} ${H / 2})"><circle r="${r}" fill="${ring}" stroke="#1d2742" stroke-opacity=".45" stroke-width="2"/>${ring !== core ? `<circle r="${r - 9}" fill="${core}"/>` : `<circle r="${r - 5}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>`}<text y="8" text-anchor="middle" font-size="${v >= 100 ? 21 : 22}" fill="#1d2742" font-weight="700">${v}</text><text y="22" text-anchor="middle" font-size="9" fill="#1d2742">Ft</text></g>`;
      x += 2 * r + 10;
    }
  });
  return svg(x, H, s, 'money');
}
// Roman numerals
const ROMAN = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
const toRoman = n => { let s = ''; for (const [v, r] of ROMAN) while (n >= v) { s += r; n -= v; } return s; };
// Hungarian clock phrases: negyed 3 = 2:15, fél 3 = 2:30, háromnegyed 3 = 2:45
const huTime = (hh, mm) => { const nx = hh % 12 + 1; return mm === 0 ? `${hh} óra` : mm === 15 ? `negyed ${nx}` : mm === 30 ? `fél ${nx}` : `háromnegyed ${nx}`; };
const relOpts = { fmt: v => ({ '<': '&lt;', '>': '&gt;', '=': '=' })[v] };
// '2-es', '3-as', '5-ös', '6-os' … (the 3-as szorzótábla)
const esN = n => n + '-' + ({ 1: 'es', 2: 'es', 3: 'as', 4: 'es', 5: 'ös', 6: 'os', 7: 'es', 8: 'as', 9: 'es', 10: 'es' })[n];
// accusative and allative forms of small numbers: 3-at, 5-öt; 3-hoz, 5-höz
const accN = n => n + '-' + ({ 1: 'et', 2: 't', 3: 'at', 4: 'et', 5: 'öt', 6: 'ot', 7: 'et', 8: 'at', 9: 'et', 10: 'et', 11: 'et', 12: 't', 13: 'at', 14: 'et', 15: 'öt' }[n] || 't');
const hozN = n => n + '-' + ({ 1: 'hez', 2: 'höz', 3: 'hoz', 4: 'hez', 5: 'höz', 6: 'hoz', 7: 'hez', 8: 'hoz', 9: 'hez', 10: 'hez' }[n] || 'hoz');

/* ===== Interactive question types: sort, label, set, riddle ===== */
// Sort and label work one card / one spot at a time: tap the answer, get feedback at once.
// A miss is remembered: the question is then scored like a second try (no retry round needed).
const noteMiss = n => { if (n && S) S.tries = Math.max(S.tries, 1); };

/* ---------- Válogató: which basket does this card go into? ---------- */
UI.sort = (q, send) => {
  const order = q.items.slice(), place = {}; let k = 0, miss = 0, missHere = false, busy = false, locked = false;
  const counter = h('div', { class: 'sprog' });
  const card = h('div', { class: 'scard', 'aria-live': 'polite' });
  const note = h('div', { class: 'snote' });
  const binList = Object.fromEntries(q.bins.map(b => [b.id, h('div', { class: 'sbin-items' })]));
  const binBtns = q.bins.map((b, i) => h('button', { class: 'sbtn', 'data-bin': b.id, onclick: () => pickBin(b.id) },
    h('span', { class: 'sbtn-k' }, String(i + 1)), h('span', { class: 'sbtn-l' }, b.label)));
  const bins = h('div', { class: 'sbins', style: `--n:${q.bins.length}` }, q.bins.map((b, i) => h('div', { class: 'sbin' }, binBtns[i], binList[b.id])));
  function show() {
    const it = order[k];
    counter.textContent = `${k + 1}. kártya a ${q.items.length}-ból`;
    card.innerHTML = `<div class="scard-in pop" data-id="${it.id}">${it.html}</div>`;
    note.textContent = 'Hová tartozik? Koppints a megfelelő kosárra!'; note.className = 'snote';
    binBtns.forEach(b => b.classList.remove('no'));
    missHere = false;
    if (autoRead() && canSpeak()) speak(it.text);
  }
  function pickBin(bid) {
    if (busy || locked || k >= order.length) return;
    const it = order[k], btn = binBtns.find(b => b.dataset.bin === bid);
    if (bid !== it.bin) {
      if (!missHere) { miss++; missHere = true; }
      btn.classList.remove('no'); void btn.offsetWidth; btn.classList.add('no');
      card.firstChild && card.firstChild.classList.add('shake');
      setTimeout(() => card.firstChild && card.firstChild.classList.remove('shake'), 420);
      note.textContent = 'Nem oda tartozik. Próbáld egy másik kosárral!'; note.className = 'snote bad';
      beep(false); return;
    }
    place[it.id] = bid; busy = true;
    binList[bid].append(h('span', { class: 'schip pop' + (missHere ? ' late' : ''), html: it.html }));
    note.textContent = pick(['Ügyes!', 'Így van!', 'Szuper!', 'Pontosan!']); note.className = 'snote good';
    card.firstChild && card.firstChild.classList.add('fly');
    setTimeout(() => { busy = false; k++; if (k < order.length) show(); else { counter.textContent = 'Kész!'; card.innerHTML = ''; note.textContent = ''; noteMiss(miss); send({ ...place }); } }, 520);
  }
  const onKey = e => { if (expOpen || locked) return; const n = +e.key; if (n >= 1 && n <= q.bins.length) { e.preventDefault(); pickBin(q.bins[n - 1].id); } };
  document.addEventListener('keydown', onKey); cleanups.push(() => document.removeEventListener('keydown', onKey));
  show();
  return {
    el: h('div', { class: 'sortwrap' }, counter, card, note, bins),
    wrong() {},
    lock() { locked = true; binBtns.forEach(b => b.disabled = true); document.removeEventListener('keydown', onKey); }
  };
};
UI.sort.judge = (q, r) => q.items.every(it => r[it.id] === it.bin);

/* ---------- Címkézd fel: what is at the highlighted number? ---------- */
UI.label = (q, send) => {
  const put = {}, lab = Object.fromEntries(q.labels.map(l => [l.id, l])); let k = 0, miss = 0, missHere = false, busy = false, locked = false;
  const spots = q.spots.map((s, i) => h('div', { class: 'lspot', style: `left:${s.x}%;top:${s.y}%` }, String(i + 1)));
  const fig = h('div', { class: 'lfig', html: q.img }); spots.forEach(s => fig.append(s));
  const ask = h('div', { class: 'snote' });
  const btns = q.labels.map(l => h('button', { class: 'opt lname', onclick: () => pickName(l.id) }, l.text));
  const bank = h('div', { class: 'lbank' }, btns);
  function show() {
    spots.forEach((s, i) => s.classList.toggle('cur', i === k));
    ask.innerHTML = `Mi van a <b>${k + 1}.</b> számnál? Válaszd ki a nevét!`; ask.className = 'snote';
    btns.forEach(b => b.classList.remove('wrong'));
    missHere = false;
  }
  function pickName(lid) {
    if (busy || locked || k >= q.spots.length) return;
    const sid = q.spots[k].id, b = btns[q.labels.findIndex(l => l.id === lid)];
    if (q.answer[sid] !== lid) {
      if (!missHere) { miss++; missHere = true; }
      b.classList.add('wrong'); ask.innerHTML = `Ez nem a ${k + 1}. hely neve. Próbáld újra!`; ask.className = 'snote bad'; beep(false); return;
    }
    put[sid] = lid; busy = true;
    spots[k].textContent = lab[lid].text; spots[k].classList.remove('cur'); spots[k].classList.add('filled', missHere ? 'late' : 'right');
    b.classList.add('used'); b.disabled = true;
    ask.textContent = pick(['Ügyes!', 'Így van!', 'Szuper!']); ask.className = 'snote good';
    setTimeout(() => { busy = false; k++; if (k < q.spots.length) show(); else { noteMiss(miss); send({ ...put }); } }, 450);
  }
  show();
  return {
    el: h('div', { class: 'labelwrap' }, fig, ask, bank),
    wrong() {},
    lock() { locked = true; btns.forEach(b => b.disabled = true); spots.forEach((s, i) => { s.classList.remove('cur'); s.textContent = lab[q.answer[q.spots[i].id]].text; s.classList.add('filled'); }); }
  };
};
UI.label.judge = (q, r) => q.spots.every(s => r[s.id] === q.answer[s.id]);

/* ---------- Állítsd be: set an instrument (thermometer, compass) ---------- */
UI.set = (q, send) => {
  let v = q.start;
  const box = h('div', { class: 'setfig' }), readout = h('div', { class: 'setval', 'aria-live': 'polite' });
  const fmtV = x => q.kind === 'thermo' ? `${String(x).replace('-', '−')} °C` : q.kind === 'clock' ? '' : DIRS[x];
  const draw = () => { box.innerHTML = q.kind === 'thermo' ? thermo(v) : q.kind === 'clock' ? clockSvg(Math.floor(v / 60) || 12, v % 60, 230) : compass(v, q.labels || [0, 2, 4, 6]); readout.textContent = fmtV(v); readout.hidden = q.kind === 'clock'; };
  const setV = x => { v = q.kind === 'thermo' ? Math.max(q.min, Math.min(q.max, x)) : q.kind === 'clock' ? ((x % 720) + 720) % 720 : (x + 8) % 8; draw(); };
  const fromPoint = e => {
    const s = box.querySelector('svg'); if (!s) return; const r = s.getBoundingClientRect(), vb = s.viewBox.baseVal;
    const px = (e.clientX - r.left) * vb.width / r.width, py = (e.clientY - r.top) * vb.height / r.height;
    if (q.kind === 'thermo') setV(Math.round(-10 + (216 - py) / 200 * 40));
    else if (q.kind === 'clock') { const ang = (Math.atan2(px - 70, 70 - py) * 180 / Math.PI + 360) % 360, d = Math.hypot(px - 70, py - 70); if (d < 34) setV(((Math.round(ang / 30) % 12) * 60) + v % 60); else setV(Math.floor(v / 60) * 60 + (Math.round(ang / 30) % 12) * 5); }
    else { const ang = Math.atan2(px - 110, 110 - py) * 180 / Math.PI; setV(Math.round(((ang + 360) % 360) / 45) % 8); }
  };
  let drag = false;
  box.addEventListener('pointerdown', e => { drag = true; try { box.setPointerCapture(e.pointerId); } catch (x) {} fromPoint(e); });
  box.addEventListener('pointermove', e => { if (drag) fromPoint(e); });
  box.addEventListener('pointerup', () => { drag = false; });
  box.style.touchAction = 'none';
  const step = d => setV(v + (q.kind === 'clock' ? d * 5 : d));
  const ctr = q.kind === 'clock'
    ? h('div', { class: 'chips setctl' }, h('button', { class: 'btn', onclick: () => setV(v - 60) }, '− 1 óra'), h('button', { class: 'btn', onclick: () => setV(v + 60) }, '+ 1 óra'), h('button', { class: 'btn', onclick: () => setV(v - 5) }, '− 5 perc'), h('button', { class: 'btn', onclick: () => setV(v + 5) }, '+ 5 perc'))
    : q.kind === 'thermo'
    ? h('div', { class: 'chips setctl' }, h('button', { class: 'btn', onclick: () => step(-5) }, '−5'), h('button', { class: 'btn', onclick: () => step(-1) }, '−1'), h('button', { class: 'btn', onclick: () => step(1) }, '+1'), h('button', { class: 'btn', onclick: () => step(5) }, '+5'))
    : h('div', { class: 'chips setctl' }, h('button', { class: 'btn', onclick: () => step(-1) }, '↺ Balra'), h('button', { class: 'btn', onclick: () => step(1) }, 'Jobbra ↻'));
  const onKey = e => { if (expOpen) return; if (e.key === 'ArrowUp' || e.key === 'ArrowRight') { e.preventDefault(); step(1); } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } };
  document.addEventListener('keydown', onKey); cleanups.push(() => document.removeEventListener('keydown', onKey));
  const sb = h('button', { class: 'btn primary', onclick: () => send(v) }, 'Kész');
  draw();
  return {
    el: h('div', { class: 'setwrap' }, h('p', { class: 'mute ihelp' }, q.kind === 'thermo' ? 'Húzd a hőmérő oszlopát, vagy használd a gombokat.' : q.kind === 'clock' ? 'Koppints a számlap szélére a nagy mutatóhoz, a közepe közelébe a kis mutatóhoz, vagy használd a gombokat.' : 'Koppints arra az irányra a körön, vagy forgasd a gombokkal.'), box, readout, ctr), submitBtn: sb,
    wrong() {},
    lock(r, ok) { ctr.querySelectorAll('button').forEach(b => b.disabled = true); document.removeEventListener('keydown', onKey); if (!ok) { v = q.answer; draw(); readout.classList.add('fix'); } },
    done() { sb.remove(); }
  };
};
UI.set.judge = (q, r) => r === q.answer;

/* ---------- Ki vagyok én? clue riddle ---------- */
UI.riddle = (q, send) => {
  let shown = 1;
  const list = h('ol', { class: 'clues' });
  const more = h('button', { class: 'btn small', onclick: () => reveal() }, '💡 Még egy tipp');
  const choice = UI.choice(q, send);
  const reveal = () => { if (shown < q.clues.length) { shown++; draw(); if (autoRead() && canSpeak()) speak(q.clues[shown - 1]); } };
  const draw = () => { list.replaceChildren(...q.clues.slice(0, shown).map((c, i) => h('li', { class: i === shown - 1 ? 'ex-new' : '' }, c))); more.hidden = shown >= q.clues.length; more.textContent = `💡 Még egy tipp (${q.clues.length - shown} maradt)`; };
  draw();
  return {
    el: h('div', { class: 'riddlewrap' }, list, more, choice.el),
    wrong(v) { choice.wrong(v); reveal(); },
    lock(v, ok) { choice.lock(v, ok); more.hidden = true; if (ok) list.after(h('p', { class: 'riddle-note pop' }, shown === 1 ? 'Már az első tippből kitaláltad! 🌟' : `${shown} tippből kitaláltad!`)); shown = q.clues.length; draw(); }
  };
};
UI.riddle.judge = (q, r) => r === q.answer;

/* ---------- builders used by the content files ---------- */
let _sid = 0;
function sortQ(prompt, groups, perBin, opts = {}) {      // groups: { binLabel: [item, …] }, items may be 'word' or ['word', '🐝']
  const labels = Object.keys(groups), items = [];
  labels.forEach((b, bi) => shuffle(groups[b]).slice(0, perBin).forEach(x => { const [w, em] = Array.isArray(x) ? x : [x, opts.emoji && opts.emoji(x)]; items.push({ id: 'i' + (++_sid), html: em ? `<span class="se">${em}</span>${w}` : w, text: w, bin: 'b' + bi }); }));
  const bins = labels.map((b, bi) => ({ id: 'b' + bi, label: b }));
  return { type: 'sort', prompt, bins, items: shuffle(items), hint: opts.hint, answerText: labels.map((b, bi) => `${b}: ${items.filter(it => it.bin === 'b' + bi).map(it => it.text).join(', ')}`).join('<br>') };
}
function labelQ(prompt, img, spots, opts = {}) {            // spots: [{ name, x, y }]
  const sp = spots.map((s, i) => ({ id: 's' + i, x: s.x, y: s.y })), labels = shuffle(spots.map((s, i) => ({ id: 'l' + i, text: s.name })));
  const answer = Object.fromEntries(spots.map((s, i) => [sp[i].id, 'l' + i]));
  return { type: 'label', prompt, img, spots: sp, labels, answer, hint: opts.hint, answerText: spots.map((s, i) => `${i + 1}. ${s.name}`).join(', ') };
}
function riddleQ(clues, answer, wrongs, hint) {
  return { type: 'riddle', prompt: 'Ki vagyok én? Olvasd el a tippet, és találd ki!', clues, answer, options: shuffle([answer, ...wrongs]).map(v => ({ value: v, html: v })), answerText: answer, hint: hint || 'Ha nem tudod, kérj még egy tippet! Minél kevesebb tippből találod ki, annál ügyesebb vagy.', speak: 'Ki vagyok én? ' + clues[0] };
}

/* generated by dev/tools/make-map.js from Natural Earth (public domain) */
const MAPDATA = {"W":600,"H":380,"counties":{"Vas":{"d":"M106.1 161.9 109.9 166.6 114.6 170.0 109.0 172.5 108.3 173.3 108.3 175.1 107.6 176.6 106.5 177.6 105.6 180.7 106.2 184.3 105.9 190.3 107.6 203.3 97.3 205.9 94.9 209.2 93.9 208.9 93.0 209.1 92.1 207.4 90.1 207.4 89.0 209.2 89.3 210.7 88.6 212.0 85.1 214.2 81.2 215.0 79.1 214.7 75.2 215.6 74.2 217.9 72.6 218.0 70.8 217.3 67.8 219.4 59.3 220.0 56.1 221.5 54.7 223.8 53.6 226.7 52.2 229.0 48.3 232.6 46.6 235.9 43.0 238.3 39.0 238.3 39.7 242.6 35.6 248.9 34.4 249.1 34.4 247.0 33.2 247.2 32.4 246.3 31.6 244.8 30.7 243.6 29.5 240.0 29.5 239.1 29.7 238.2 30.4 236.9 31.4 234.9 31.8 233.4 32.0 232.3 30.4 231.6 29.3 230.7 28.0 229.1 27.1 228.6 19.3 229.3 15.5 229.6 12.0 228.8 13.4 228.2 14.5 227.1 17.5 222.9 18.5 221.9 20.7 220.2 22.4 219.5 23.6 218.1 23.6 216.7 24.7 215.2 26.2 214.4 26.6 212.5 27.4 211.2 28.5 211.0 31.7 211.7 35.2 211.2 36.9 211.4 38.4 212.6 39.3 213.0 40.1 212.6 41.5 212.3 43.7 212.3 45.3 211.9 45.0 210.5 43.7 209.4 42.5 209.0 40.1 208.7 41.1 207.7 45.0 206.2 45.9 205.6 45.9 204.3 45.0 203.8 43.2 203.2 42.6 201.5 43.2 199.7 45.0 198.6 46.9 196.0 47.3 194.6 46.2 193.0 44.8 192.9 42.0 194.3 40.9 193.5 41.6 190.7 41.6 189.6 41.0 188.8 39.6 188.8 38.8 186.3 40.1 183.6 39.8 181.4 42.4 179.9 43.6 178.8 44.2 177.2 43.9 175.1 41.3 169.7 40.3 169.1 40.1 167.8 40.9 167.3 40.9 162.1 41.7 160.5 42.8 160.2 43.9 161.0 45.0 162.7 54.1 158.5 57.3 156.0 58.5 157.5 59.6 158.5 64.1 159.4 66.4 161.8 68.8 161.3 75.2 157.3 77.3 159.0 84.2 160.2 93.3 154.9 95.4 155.5 94.5 158.1 93.8 161.4 101.9 157.1 104.1 158.7Z","c":[67,193.5]},"Baranya":{"d":"M240.6 322.9 242.1 322.7 243.6 323.0 244.2 324.3 244.2 326.0 245.5 329.0 245.6 331.9 246.2 333.7 245.6 336.3 244.4 338.7 243.8 342.4 241.9 344.8 243.6 346.6 242.2 345.6 241.3 346.9 240.9 348.0 239.7 349.4 238.7 349.2 235.3 347.5 231.1 346.0 229.5 346.4 227.6 348.3 227.0 350.4 225.4 352.6 223.5 356.2 222.5 357.5 218.9 360.6 216.7 361.4 214.8 360.5 213.4 361.5 210.4 365.1 208.8 366.4 207.6 366.6 206.5 366.4 205.0 364.5 203.7 364.5 202.3 365.3 200.8 365.9 199.3 365.3 197.9 363.8 195.9 363.7 193.3 361.8 191.8 361.2 184.8 361.2 182.6 362.6 181.6 362.9 180.7 362.9 171.7 360.4 165.9 360.4 164.5 360.4 163.7 360.9 163.3 361.8 162.8 362.7 161.8 362.9 160.1 359.5 157.6 357.7 147.3 354.5 145.4 354.4 144.5 353.1 146.8 353.3 148.8 352.3 149.1 348.7 147.7 346.2 145.2 344.0 143.5 341.1 142.5 337.4 143.8 335.0 141.3 327.4 146.3 324.9 147.8 321.0 147.6 313.5 150.1 310.6 154.0 309.2 158.1 309.1 160.7 307.0 168.6 296.7 178.3 295.5 179.9 293.7 180.5 291.0 182.1 289.5 184.3 290.2 186.5 290.3 188.2 288.2 189.6 285.5 199.6 284.6 202.2 285.0 202.6 286.6 202.3 288.6 205.6 292.4 207.2 296.7 208.5 307.2 211.8 304.8 213.3 303.2 215.3 302.8 219.6 306.9 221.2 306.9 223.0 305.8 224.3 307.4 226.5 312.1 229.1 316.1 231.8 319.2 236.0 321.5Z","c":[191.6,329.6]},"Győr-Moson-Sopron":{"d":"M64.9 124.4 66.0 125.7 67.0 126.3 71.7 127.1 73.4 126.0 75.1 123.3 76.2 122.4 77.4 125.6 80.7 126.2 87.4 124.6 93.6 123.7 95.3 122.9 94.4 122.3 93.6 121.4 93.2 120.1 93.1 115.9 92.5 113.4 92.4 111.2 93.6 109.8 93.1 109.0 92.3 106.6 89.8 105.3 89.2 103.3 90.3 102.8 93.3 102.1 94.7 101.0 95.5 99.8 96.0 98.1 96.3 95.8 95.3 95.2 95.5 94.3 96.2 93.7 96.6 92.4 97.1 91.6 96.2 89.8 101.5 85.3 104.6 83.4 107.7 84.1 111.2 85.1 117.6 86.2 120.3 88.4 129.0 100.1 129.9 100.9 130.7 101.3 132.9 101.7 133.7 102.2 136.5 106.6 137.5 107.6 138.4 107.6 139.3 107.2 140.2 107.0 141.5 107.7 143.3 108.9 144.8 110.4 145.5 111.7 146.4 112.7 150.0 114.7 151.9 115.7 159.1 117.7 164.0 117.4 164.2 119.0 164.9 121.7 165.0 124.5 164.7 126.7 165.3 128.9 165.2 132.8 167.7 135.0 165.8 140.0 167.8 142.9 166.8 145.1 164.9 144.4 164.2 145.2 165.2 148.7 163.8 152.3 163.8 154.9 161.2 152.0 158.3 150.0 158.1 152.4 156.6 151.7 155.0 151.5 153.5 152.8 150.5 151.4 146.6 152.7 143.1 155.5 139.7 154.0 137.2 155.5 132.9 154.9 131.1 157.5 129.2 158.1 127.3 158.1 126.1 159.2 124.6 159.2 123.2 158.7 120.3 156.6 117.1 156.9 114.0 157.9 112.5 157.6 111.7 158.9 109.4 160.7 106.1 161.9 104.1 158.7 101.9 157.1 93.8 161.4 94.5 158.1 95.4 155.5 93.3 154.9 84.2 160.2 77.3 159.0 75.2 157.3 68.8 161.3 66.4 161.8 64.1 159.4 59.6 158.5 58.5 157.5 57.5 156.2 58.4 155.1 58.1 150.0 59.1 149.0 61.5 147.9 62.5 146.3 62.5 144.4 61.9 142.8 60.7 141.6 59.2 140.8 59.8 138.4 59.0 135.8 57.5 133.8 55.7 133.0 52.9 133.4 51.4 132.8 47.3 131.2 45.0 131.7 40.2 129.7 38.7 128.9 39.4 127.9 40.7 125.8 41.3 125.2 42.2 126.2 43.2 125.9 44.2 125.0 47.5 123.2 48.3 122.5 48.8 121.4 48.6 119.8 49.1 118.6 52.2 117.1 55.8 117.6 62.6 120.3 63.7 121.0 64.1 122.1 64.4 123.5Z","c":[110.8,130]},"Somogy":{"d":"M188.8 217.5 190.8 222.4 192.4 225.6 191.8 227.2 191.8 234.2 192.4 237.7 188.4 239.4 187.5 239.6 186.7 240.3 185.7 242.3 184.5 244.0 184.0 245.8 183.8 247.9 182.1 251.6 181.4 256.3 181.2 261.1 178.7 266.0 177.0 271.7 177.8 276.8 179.7 277.8 182.1 289.5 180.5 291.0 179.9 293.7 178.3 295.5 168.6 296.7 160.7 307.0 158.1 309.1 154.0 309.2 150.1 310.6 147.6 313.5 147.8 321.0 146.3 324.9 141.3 327.4 143.8 335.0 142.5 337.4 143.5 341.1 145.2 344.0 147.7 346.2 149.1 348.7 148.8 352.3 146.8 353.3 144.5 353.1 144.3 351.1 143.9 349.3 143.7 348.3 143.1 347.1 139.1 342.9 136.0 341.4 132.4 340.7 125.1 340.3 124.2 341.2 123.4 342.0 122.9 340.0 122.0 339.6 120.0 340.3 118.2 340.5 118.1 339.0 117.6 337.0 116.7 338.5 115.8 338.3 114.9 337.5 113.6 337.0 114.1 336.0 115.2 335.5 115.1 334.3 113.7 334.1 112.3 333.6 111.8 331.6 111.5 330.3 110.5 326.4 110.0 325.3 106.6 320.8 105.7 320.2 98.8 320.0 97.5 319.4 93.4 316.3 92.4 315.2 92.0 313.9 91.3 313.0 86.8 309.3 86.0 308.2 83.9 304.3 80.7 300.5 79.5 299.3 78.7 296.8 81.9 295.6 84.1 298.1 90.0 295.8 91.4 295.7 92.9 295.2 94.5 293.2 95.0 290.5 93.5 287.3 92.8 283.6 94.7 283.1 104.3 280.8 105.4 276.8 106.8 274.0 108.1 269.6 107.6 253.4 110.9 247.7 114.3 244.8 120.0 245.2 123.5 243.4 127.8 242.8 145.1 235.5 160.5 226.3 164.3 225.2 167.6 221.7 169.6 220.4 171.8 219.8 180.0 215.2 184.6 215.6Z","c":[140.1,279.7]},"Veszprém":{"d":"M163.8 154.9 164.1 158.4 163.6 161.9 166.8 163.2 169.6 163.6 170.0 166.3 171.0 168.5 173.0 168.9 182.6 166.9 185.5 172.4 182.4 173.2 181.9 176.6 182.9 180.0 186.5 183.5 189.6 190.5 192.0 191.9 193.2 195.0 192.4 203.2 193.3 206.4 192.1 212.5 188.8 217.5 184.6 215.6 180.0 215.2 171.8 219.8 169.6 220.4 167.6 221.7 164.3 225.2 160.5 226.3 145.1 235.5 127.8 242.8 123.5 243.4 120.0 245.2 114.3 244.8 110.9 247.7 107.6 253.4 103.1 255.2 100.5 251.3 101.6 242.7 100.4 214.7 100.8 213.1 101.5 211.9 101.9 210.5 101.4 209.3 99.2 208.3 98.1 207.2 97.3 205.9 107.6 203.3 105.9 190.3 106.2 184.3 105.6 180.7 106.5 177.6 107.6 176.6 108.3 175.1 108.3 173.3 109.0 172.5 114.6 170.0 109.9 166.6 106.1 161.9 109.4 160.7 111.7 158.9 112.5 157.6 114.0 157.9 117.1 156.9 120.3 156.6 123.2 158.7 124.6 159.2 126.1 159.2 127.3 158.1 129.2 158.1 131.1 157.5 132.9 154.9 137.2 155.5 139.7 154.0 143.1 155.5 146.6 152.7 150.5 151.4 153.5 152.8 155.0 151.5 156.6 151.7 158.1 152.4 158.3 150.0 161.2 152.0Z","c":[141.7,198.4]},"Zala":{"d":"M93.5 287.3 95.0 290.5 94.5 293.2 92.9 295.2 91.4 295.7 90.0 295.8 84.1 298.1 81.9 295.6 78.7 296.8 78.0 294.9 78.3 293.0 77.5 291.0 76.2 289.3 75.1 288.2 74.3 289.2 73.4 288.2 72.6 287.6 70.0 286.9 68.7 288.2 67.1 286.0 64.5 284.4 62.9 282.3 61.5 280.0 60.0 278.1 58.1 276.8 55.9 276.4 54.5 275.8 53.6 277.3 51.9 276.1 48.2 273.9 46.6 268.1 43.7 265.7 40.6 260.8 37.5 259.0 36.0 257.7 35.6 256.8 36.1 254.8 37.7 254.0 38.8 252.9 38.4 250.5 37.1 249.7 35.6 249.6 39.7 242.6 39.0 238.3 43.0 238.3 46.6 235.9 48.3 232.6 52.2 229.0 53.6 226.7 54.7 223.8 56.1 221.5 59.3 220.0 67.8 219.4 70.8 217.3 72.6 218.0 74.2 217.9 75.2 215.6 79.1 214.7 81.2 215.0 85.1 214.2 88.6 212.0 89.3 210.7 89.0 209.2 90.1 207.4 92.1 207.4 92.4 208.4 93.9 208.9 94.9 209.2 97.3 205.9 98.1 207.2 99.2 208.3 101.4 209.3 101.9 210.5 101.5 211.9 100.8 213.1 100.4 214.7 101.6 242.7 100.5 251.3 103.1 255.2 107.6 253.4 108.1 269.6 106.8 274.0 105.4 276.8 104.3 280.8 94.7 283.1 92.8 283.6Z","c":[75.8,252.3]},"Bács-Kiskun":{"d":"M328.3 218.5 330.0 218.4 331.4 216.4 333.8 214.1 336.5 213.5 339.0 215.4 341.7 216.3 345.2 212.0 347.7 210.3 350.1 209.2 353.0 210.9 356.1 214.3 353.1 216.5 352.6 217.5 353.1 218.5 354.4 218.9 355.8 219.1 356.7 219.5 355.2 222.6 352.9 221.1 351.0 220.9 351.0 223.0 352.7 224.0 351.5 226.4 348.9 226.2 346.0 227.3 344.2 230.0 343.5 233.5 343.8 235.1 345.0 236.2 346.6 235.7 348.9 236.5 344.7 240.3 341.0 245.4 342.7 246.7 343.5 249.0 341.9 262.5 338.9 265.8 331.5 264.6 328.3 266.9 328.4 271.9 332.5 274.8 333.4 280.5 332.0 286.1 330.9 288.5 329.1 288.4 326.5 289.3 324.1 291.0 321.6 291.3 319.3 290.6 317.3 290.8 315.6 292.1 315.8 295.0 315.8 297.8 314.4 300.4 314.2 303.8 315.8 308.1 317.9 312.0 319.2 315.6 317.4 314.5 315.6 313.9 313.7 313.8 308.8 314.8 307.0 314.7 305.4 315.0 303.4 315.9 301.4 317.3 300.1 318.7 300.3 319.7 301.0 320.8 301.1 321.8 298.9 323.0 298.3 323.8 297.9 324.7 297.3 325.6 295.8 326.8 294.2 327.2 293.1 327.7 292.4 328.8 291.8 330.0 290.9 330.9 289.5 331.5 286.4 331.5 284.8 331.8 284.1 332.4 283.1 333.1 282.5 334.6 282.1 336.1 281.1 337.3 278.8 337.8 271.3 337.0 269.4 335.9 268.2 333.5 266.3 332.8 264.3 333.6 263.0 335.9 262.9 339.5 261.4 340.0 259.2 339.7 257.2 341.1 256.9 342.0 257.6 343.5 257.7 344.4 255.6 343.9 250.4 343.5 249.1 343.6 248.3 344.6 247.3 345.1 245.6 345.6 244.2 346.6 241.9 344.8 243.8 342.4 244.4 338.7 245.6 336.3 246.2 333.7 245.6 331.9 245.5 329.0 244.2 326.0 244.2 324.3 243.6 323.0 242.1 322.7 240.6 322.9 242.5 321.8 244.3 320.0 242.4 319.0 241.3 316.6 242.0 315.3 243.3 316.0 244.6 315.3 246.3 311.4 245.8 309.9 244.7 310.3 243.7 309.8 243.8 308.5 245.3 307.4 250.1 306.4 251.5 305.0 251.4 294.6 251.1 293.0 249.9 290.6 249.6 288.7 250.1 284.3 252.2 277.5 252.0 273.8 250.9 269.7 248.3 262.4 246.7 259.5 249.0 257.0 254.8 254.4 257.2 251.9 258.4 249.6 258.9 247.9 258.7 246.1 257.8 243.4 257.7 242.3 257.6 240.9 257.5 239.6 256.7 238.5 255.2 236.5 254.6 235.7 253.1 234.0 252.6 233.2 252.4 232.2 252.5 230.6 252.6 228.5 252.9 227.0 253.5 225.2 254.4 223.7 255.2 223.0 255.9 222.0 256.0 219.7 255.4 214.5 254.9 212.4 254.9 211.1 255.6 209.6 256.0 207.6 257.9 203.4 261.9 203.2 265.8 202.0 272.1 196.9 281.2 192.8 284.4 193.6 286.8 196.2 287.1 199.8 285.1 203.1 284.5 206.6 286.1 209.3 288.7 208.4 290.5 204.8 292.9 203.2 295.5 202.1 296.6 200.4 296.7 197.9 298.0 196.3 303.8 197.2 307.0 200.5 311.7 208.2 313.7 210.2 317.5 214.1 324.1 218.2 326.8 218.0Z","c":[290.6,264.4]},"Fejér":{"d":"M252.5 230.6 248.6 231.8 244.9 234.3 236.7 244.9 233.0 247.3 231.4 247.8 229.9 248.7 227.3 248.0 221.3 238.5 219.7 238.7 217.9 239.9 216.9 241.9 215.9 243.2 214.8 243.4 211.2 242.7 207.7 241.1 201.8 236.2 196.7 236.5 192.4 237.7 191.8 234.2 191.8 227.2 192.4 225.6 190.8 222.4 188.8 217.5 192.1 212.5 193.3 206.4 192.4 203.2 193.2 195.0 192.0 191.9 189.6 190.5 186.5 183.5 182.9 180.0 181.9 176.6 182.4 173.2 185.5 172.4 182.6 166.9 183.1 164.8 184.1 163.3 183.9 159.6 184.7 156.7 186.7 156.6 188.7 156.0 190.2 153.7 192.0 153.8 196.9 158.1 198.1 159.9 199.6 160.9 204.1 159.7 203.3 158.2 202.2 157.0 203.4 155.2 207.7 153.0 210.1 150.6 211.8 149.9 213.0 148.5 214.8 144.3 217.7 142.2 232.0 141.4 235.3 148.2 239.7 153.6 240.6 156.8 240.1 160.4 242.4 165.9 243.4 167.2 245.9 170.2 246.5 172.0 247.5 173.4 250.5 173.8 251.9 175.9 250.9 182.1 249.2 185.8 248.7 188.1 248.5 190.6 248.5 193.1 249.3 197.9 250.0 200.5 250.5 201.5 251.9 202.5 256.0 207.6 255.9 208.8 255.1 210.2 254.9 212.4 255.4 214.5 256.0 219.7 255.9 222.0 255.2 223.0 254.4 223.7 253.5 225.2 252.9 227.0 252.6 228.5Z","c":[219.9,195.4]},"Komárom-Esztergom":{"d":"M213.0 148.5 211.8 149.9 210.1 150.6 207.7 153.0 203.4 155.2 202.2 157.0 203.3 158.2 204.1 159.7 199.6 160.9 198.1 159.9 196.9 158.1 192.0 153.8 190.2 153.7 188.7 156.0 186.7 156.6 184.7 156.7 183.9 159.6 184.1 163.3 183.1 164.8 182.6 166.9 173.0 168.9 171.0 168.5 170.0 166.3 169.6 163.6 166.8 163.2 163.6 161.9 164.1 158.4 163.8 154.9 163.8 152.3 165.2 148.7 164.2 145.2 164.9 144.4 166.8 145.1 167.8 142.9 165.8 140.0 167.7 135.0 165.2 132.8 165.3 128.9 164.7 126.7 165.0 124.5 164.9 121.7 164.2 119.0 164.0 117.4 183.4 116.1 193.9 117.2 197.0 116.9 203.4 114.3 220.8 112.3 224.6 112.5 227.7 113.9 230.2 114.4 232.7 114.1 234.8 112.9 237.5 109.6 239.0 108.5 240.9 108.0 243.1 107.3 245.9 109.2 248.8 109.8 250.7 112.8 251.6 115.0 252.1 118.8 253.2 119.9 251.6 121.3 249.7 120.6 246.3 121.8 247.1 128.2 242.7 127.7 238.3 128.4 239.1 130.0 239.7 131.8 237.3 133.5 235.5 135.9 234.2 139.3 232.0 141.4 217.7 142.2 214.8 144.3Z","c":[200.7,134.2]},"Pest":{"d":"M243.4 167.2 242.4 165.9 240.1 160.4 240.6 156.8 239.7 153.6 235.3 148.2 232.0 141.4 234.2 139.3 235.5 135.9 237.3 133.5 239.7 131.8 239.1 130.0 238.3 128.4 242.7 127.7 247.1 128.2 246.3 121.8 249.7 120.6 251.6 121.3 253.2 119.9 252.1 118.8 251.6 115.0 250.7 112.8 248.8 109.8 245.9 109.2 243.2 107.3 239.9 104.8 237.4 102.4 236.8 100.1 237.1 97.4 237.9 92.1 237.6 90.7 237.0 89.7 238.0 88.3 240.5 87.6 241.3 86.9 243.6 82.2 245.0 80.9 253.1 79.1 256.0 83.2 256.2 89.1 253.3 91.8 255.3 96.3 265.8 103.7 272.7 103.6 290.8 107.0 294.1 108.5 296.9 114.9 297.7 123.2 302.8 120.3 308.0 119.3 309.3 121.3 310.3 121.8 311.4 122.0 310.9 123.7 309.9 125.3 310.7 127.7 312.4 129.5 314.7 133.4 314.8 135.6 316.0 137.1 315.2 140.8 316.8 144.3 319.5 146.1 322.7 145.8 323.1 148.1 323.1 150.1 326.6 153.3 328.3 155.4 343.5 170.6 344.2 172.4 344.2 174.7 343.9 176.6 344.0 178.3 345.5 180.6 347.7 182.1 350.7 187.1 348.5 192.8 348.0 198.8 350.7 204.5 355.4 208.7 360.8 210.8 356.1 214.3 353.0 210.9 350.1 209.2 347.7 210.3 345.2 212.0 341.7 216.3 339.0 215.4 336.5 213.5 333.8 214.1 331.4 216.4 330.0 218.4 328.3 218.5 326.8 218.0 324.1 218.2 317.5 214.1 313.7 210.2 311.7 208.2 307.0 200.5 303.8 197.2 298.0 196.3 296.7 197.9 296.6 200.4 295.5 202.1 292.9 203.2 290.5 204.8 288.7 208.4 286.1 209.3 284.5 206.6 285.1 203.1 287.1 199.8 286.8 196.2 284.4 193.6 281.2 192.8 272.1 196.9 265.8 202.0 261.9 203.2 257.9 203.4 256.0 207.6 251.9 202.5 250.5 201.5 250.0 200.5 249.3 197.9 248.5 193.1 248.5 190.6 248.7 188.1 249.2 185.8 250.9 182.1 251.9 175.9 250.5 173.8 247.5 173.4 246.5 172.0 245.9 170.2ZM254.4 165.6 264.1 163.8 268.3 166.4 270.9 166.7 278.9 160.9 280.6 158.8 284.6 155.8 286.5 150.9 285.3 149.5 283.7 148.9 277.2 143.9 275.3 144.2 275.0 142.7 271.9 140.5 270.0 138.0 266.3 135.7 262.2 136.0 260.2 138.0 257.9 139.1 252.8 139.9 253.5 147.3 256.5 155.8 256.6 157.4 255.0 161.1Z","c":[289.6,159.1]},"Tolna":{"d":"M240.6 322.9 236.0 321.5 231.8 319.2 229.1 316.1 226.5 312.1 224.3 307.4 223.0 305.8 221.2 306.9 219.6 306.9 215.3 302.8 213.3 303.2 211.8 304.8 208.5 307.2 207.2 296.7 205.6 292.4 202.3 288.6 202.6 286.6 202.2 285.0 199.6 284.6 189.6 285.5 188.2 288.2 186.5 290.3 184.3 290.2 182.1 289.5 179.7 277.8 177.8 276.8 177.0 271.7 178.7 266.0 181.2 261.1 181.4 256.3 182.1 251.6 183.8 247.9 184.0 245.8 184.5 244.0 185.7 242.3 186.7 240.3 187.5 239.6 188.4 239.4 192.4 237.7 196.7 236.5 201.1 236.5 207.7 241.1 211.2 242.7 214.8 243.4 215.9 243.2 216.9 241.9 217.9 239.9 219.7 238.7 221.3 238.5 227.3 248.0 229.9 248.7 231.4 247.8 233.0 247.3 236.7 244.9 244.9 234.3 248.6 231.8 252.5 230.6 252.4 232.2 252.6 233.2 253.1 234.0 254.6 235.7 255.2 236.5 256.7 238.5 257.5 239.6 257.6 240.9 257.7 242.3 257.8 243.4 258.7 246.1 258.9 247.9 258.4 249.6 257.2 251.9 254.8 254.4 249.0 257.0 246.7 259.5 248.3 262.4 250.9 269.7 252.0 273.8 252.2 277.5 250.1 284.3 249.6 288.7 249.9 290.6 251.1 293.0 251.4 294.6 251.5 305.0 250.1 306.4 245.3 307.4 243.8 308.5 243.7 309.8 244.7 310.3 245.8 309.9 246.3 311.4 244.6 315.3 243.3 316.0 242.0 315.3 241.3 316.6 242.4 319.0 244.3 320.0 242.5 321.8Z","c":[220.3,272.1]},"Nógrád":{"d":"M335.6 70.2 337.6 69.5 341.4 65.9 343.4 64.7 346.6 63.7 347.8 64.7 350.1 66.4 351.8 68.1 350.9 68.6 350.3 69.5 347.8 70.7 346.0 72.6 343.5 73.3 342.4 74.0 342.0 75.8 342.5 76.5 343.6 77.0 345.4 80.4 346.0 84.6 343.5 84.9 341.4 86.7 340.3 89.9 340.0 92.8 337.8 95.1 335.5 96.6 334.3 95.4 332.9 95.5 331.7 97.4 330.8 99.7 328.7 101.2 325.9 99.7 323.5 101.3 319.3 108.7 316.0 109.7 308.0 119.3 302.8 120.3 297.7 123.2 296.9 114.9 294.1 108.5 290.8 107.0 272.7 103.6 265.8 103.7 255.3 96.3 253.3 91.8 256.2 89.1 256.0 83.2 253.1 79.1 257.2 78.2 258.4 77.6 260.3 77.7 262.0 77.8 267.1 77.1 277.6 78.3 278.6 78.1 283.7 74.9 295.1 75.1 299.6 71.9 299.9 70.5 299.6 69.2 300.7 66.9 301.5 61.9 302.4 60.1 303.8 59.2 311.7 57.2 312.6 57.2 313.5 57.4 314.4 58.3 316.2 60.5 317.1 61.0 321.0 60.2 323.0 60.5 324.5 62.4 324.6 63.6 324.1 64.8 323.8 65.8 324.6 67.0 328.5 65.9 330.6 66.6 333.8 69.5Z","c":[303,87.7]},"Borsod-Abaúj-Zemplén":{"d":"M383.8 71.6 379.2 66.8 373.8 74.0 370.9 71.8 367.8 72.1 365.4 74.2 362.4 74.2 361.0 73.1 359.9 71.3 358.7 70.8 357.3 71.0 355.7 69.0 353.7 67.2 351.8 68.1 350.1 66.4 347.8 64.7 346.9 63.5 350.3 61.4 351.9 60.8 352.6 60.2 353.2 59.1 353.7 56.8 354.0 55.9 355.1 54.7 356.7 54.8 358.2 55.0 359.6 54.3 362.1 52.0 363.1 51.6 364.8 52.4 365.8 53.5 366.8 53.9 368.8 52.9 371.2 50.4 373.3 47.2 375.1 43.5 378.4 33.3 379.4 31.3 380.6 29.6 383.2 26.9 384.5 25.0 384.7 24.1 384.6 23.2 384.4 21.0 384.5 19.9 384.5 18.9 387.0 17.9 392.3 17.6 410.2 13.4 411.6 13.4 412.9 14.1 415.5 16.4 416.7 16.7 419.3 17.0 424.0 19.8 427.0 20.1 429.1 20.0 431.6 20.4 434.0 21.5 435.7 23.2 437.9 23.6 444.4 20.5 447.3 19.9 448.8 20.5 449.9 21.4 450.8 21.9 452.1 21.1 453.0 19.7 453.5 18.4 454.2 17.2 455.9 16.2 457.3 15.9 460.2 15.8 464.6 14.4 465.9 14.8 468.7 16.5 470.3 17.1 471.0 17.8 471.5 18.9 472.3 21.4 472.9 22.2 474.2 22.9 477.3 22.8 478.8 23.2 479.5 24.6 480.7 29.9 481.4 31.3 486.1 38.6 488.1 40.9 490.4 42.6 493.0 43.5 495.6 43.3 500.0 41.1 503.7 40.5 506.3 39.0 507.5 38.5 511.9 38.3 513.5 37.8 515.0 37.7 520.1 38.2 521.7 37.7 523.1 36.5 524.7 34.4 526.8 34.8 525.2 36.8 522.0 43.4 520.2 46.4 517.8 47.8 515.4 46.8 514.4 46.9 511.0 51.7 508.7 54.5 507.4 55.5 505.8 56.1 500.4 56.5 499.2 57.4 497.6 59.1 496.0 60.4 494.7 60.4 493.6 60.7 487.2 64.8 485.6 65.0 484.0 64.7 480.6 63.1 479.2 63.1 476.0 63.5 470.6 63.2 469.0 63.5 467.7 64.4 466.5 65.9 465.5 67.8 465.0 69.5 464.8 71.7 465.2 72.9 465.9 73.9 466.2 75.6 465.3 79.6 463.1 81.8 460.3 82.6 457.4 82.7 454.0 83.0 452.7 82.7 451.7 81.8 451.0 80.7 450.0 80.0 448.7 80.1 447.8 81.6 446.6 82.7 444.6 82.6 440.2 85.2 439.3 86.1 438.7 87.7 438.2 91.0 438.1 92.1 437.6 93.9 436.9 95.0 434.1 98.3 433.4 99.9 433.3 100.9 433.5 102.1 433.5 104.4 433.3 106.4 432.8 107.4 431.0 109.3 431.5 113.1 426.8 114.8 426.8 115.7 424.7 119.8 423.7 121.6 419.4 126.0 413.2 126.6 410.9 126.8 409.4 127.5 406.6 127.0 404.7 125.7 395.4 123.9 393.6 120.9 392.5 117.0 388.5 112.4 383.1 102.7 381.7 101.2 382.6 100.0 383.2 98.8 382.8 96.3 381.7 94.4 380.1 92.5 379.5 89.9 380.6 88.1 384.3 84.1 385.4 79.0 385.7 76.1 385.3 73.1Z","c":[425.8,61]},"Szabolcs-Szatmár-Bereg":{"d":"M526.6 138.8 524.7 136.4 523.0 129.2 521.6 127.0 517.6 131.3 515.4 129.2 515.9 125.9 513.5 121.5 507.5 118.1 504.6 118.3 502.6 121.9 501.5 124.5 500.0 126.1 498.2 125.1 496.6 123.2 494.9 122.4 493.1 122.4 489.6 121.1 487.9 119.5 483.7 118.6 482.4 116.7 474.4 110.4 474.7 103.3 475.8 96.6 474.9 93.9 472.3 92.9 469.0 94.9 455.3 96.0 451.5 97.5 444.4 91.8 438.2 91.0 438.7 87.7 439.3 86.1 440.2 85.2 444.0 82.7 446.6 82.7 447.5 82.3 448.1 80.7 450.0 80.0 451.0 80.7 451.7 81.8 452.7 82.7 454.0 83.0 458.0 82.7 460.3 82.6 463.1 81.8 465.3 79.6 466.2 75.6 465.9 73.9 465.2 72.9 464.8 71.7 465.0 69.5 465.5 67.8 466.5 65.9 467.7 64.4 469.0 63.5 470.6 63.2 476.0 63.5 479.2 63.1 480.6 63.1 484.0 64.7 485.6 65.0 487.2 64.8 493.6 60.7 494.7 60.4 496.0 60.4 497.6 59.1 499.2 57.4 500.4 56.5 505.8 56.1 507.4 55.5 508.7 54.5 511.0 51.7 513.9 47.4 515.4 46.8 517.1 47.7 520.2 46.4 522.0 43.4 525.2 36.8 526.9 34.8 527.9 33.9 530.6 32.7 533.5 33.1 536.6 34.6 535.3 38.5 535.3 40.5 537.7 40.4 538.9 41.6 538.9 42.8 538.6 44.3 538.7 46.0 539.7 48.6 543.8 55.1 545.0 55.8 546.3 55.1 547.3 55.0 549.0 55.6 550.3 55.9 551.7 55.8 553.3 55.0 554.4 55.2 560.7 63.5 561.8 66.1 563.0 70.2 564.4 73.2 566.2 73.1 572.3 73.1 573.9 72.6 575.3 71.7 576.8 71.3 578.2 72.1 581.5 74.5 584.0 76.8 585.2 78.3 586.0 80.0 586.6 82.4 586.3 83.7 585.8 84.9 585.6 86.9 584.1 88.7 584.9 90.2 588.0 92.8 586.6 94.4 584.5 98.4 583.1 99.7 579.7 100.9 578.3 101.9 577.4 103.6 577.5 104.7 578.0 106.4 577.3 107.9 575.0 108.4 573.3 109.2 572.2 110.0 570.1 112.8 567.6 114.9 564.6 116.3 561.3 116.8 558.3 116.3 552.1 112.9 549.5 113.6 548.1 118.5 547.1 119.5 545.9 119.9 544.7 120.0 540.8 119.5 539.7 119.6 538.2 120.1 536.7 121.0 535.7 122.0 533.9 124.8 533.2 125.5 531.8 126.5 531.1 127.3 530.8 128.2 530.5 130.6 530.3 131.6 528.1 134.7 527.9 136.4 527.7 137.4 527.2 138.3Z","c":[521,87.1]},"Békés":{"d":"M482.4 209.3 483.3 210.3 484.8 211.0 485.5 212.4 483.6 218.8 482.9 219.7 479.1 222.9 478.4 224.8 478.5 226.4 478.8 227.7 478.8 229.0 478.1 230.6 477.2 231.4 474.1 232.2 472.4 233.9 471.3 235.9 469.4 240.9 468.8 242.2 468.5 243.6 469.2 244.5 471.5 246.1 471.2 248.5 469.6 250.8 467.9 251.8 465.6 252.2 464.7 253.7 464.0 255.7 462.2 258.1 460.3 259.1 457.2 258.8 455.4 259.3 454.1 260.8 453.7 263.2 453.3 267.9 452.3 270.2 450.8 272.0 449.6 274.0 449.4 276.5 451.9 281.3 452.4 284.0 450.4 285.5 446.9 285.6 445.2 286.2 443.8 287.9 442.9 290.6 442.5 296.1 441.8 298.4 440.8 300.3 440.0 301.0 437.5 300.9 432.9 306.2 431.4 306.7 429.8 305.3 429.2 304.6 427.8 304.3 425.3 304.6 422.2 303.3 420.7 302.9 418.8 303.8 417.3 303.6 415.8 302.3 415.0 301.9 413.3 301.8 411.5 302.3 410.5 302.8 409.5 301.3 407.9 300.0 407.3 298.1 408.0 295.1 408.1 292.2 407.1 289.8 405.7 288.0 404.1 288.2 403.3 286.8 398.8 287.9 394.6 287.9 396.1 284.5 393.4 285.2 393.4 280.1 394.3 278.5 393.7 276.0 395.5 272.9 396.6 268.9 394.2 267.8 392.8 265.3 392.5 256.1 393.7 250.2 393.5 242.3 390.8 239.8 386.5 238.6 379.6 236.2 378.3 232.0 379.2 228.5 382.5 225.5 385.5 225.2 388.4 225.9 390.8 222.6 393.3 223.2 395.3 221.5 396.5 222.4 397.6 223.9 399.3 223.5 400.9 222.4 402.3 222.1 403.6 221.2 404.5 217.5 404.1 213.4 403.2 211.9 403.1 209.9 406.4 206.0 406.3 204.4 406.9 202.0 408.3 201.0 413.4 194.7 415.1 194.1 416.8 194.6 417.9 193.8 418.7 192.2 420.0 191.8 420.9 190.2 421.6 188.6 423.7 187.8 424.6 186.5 425.2 184.8 426.5 183.1 428.1 182.3 438.6 189.2 442.2 190.4 446.1 190.8 451.6 193.6 453.3 197.2 453.3 206.2 453.0 209.8 454.1 211.7 456.1 212.3 457.8 213.9 457.0 216.9 458.6 218.5 461.4 219.1 467.3 217.4 470.9 217.5 476.7 211.6 480.3 209.8Z","c":[429.1,243.8]},"Csongrád-Csanád":{"d":"M349.1 317.3 346.6 317.6 343.1 315.6 337.6 315.0 334.2 315.8 332.9 316.3 325.9 319.3 324.4 319.0 319.2 315.6 317.9 312.0 315.8 308.1 314.2 303.8 314.4 300.4 315.8 297.8 315.8 295.0 315.6 292.1 317.3 290.8 319.3 290.6 321.6 291.3 324.1 291.0 326.5 289.3 329.1 288.4 330.9 288.5 332.0 286.1 333.4 280.5 332.5 274.8 328.4 271.9 328.3 266.9 331.5 264.6 338.9 265.8 341.9 262.5 343.5 249.0 342.7 246.7 341.0 245.4 344.7 240.3 348.9 236.5 355.1 240.5 364.9 237.2 367.9 240.1 371.1 241.0 373.8 238.8 376.8 237.9 379.6 236.2 386.5 238.6 390.8 239.8 393.5 242.3 393.7 250.2 392.5 256.1 392.8 265.3 394.2 267.8 396.6 268.9 395.5 272.9 393.7 276.0 394.3 278.5 393.4 280.1 393.4 285.2 396.1 284.5 394.6 287.9 398.8 287.9 403.3 286.8 404.1 288.2 405.7 288.0 407.1 289.8 408.1 292.2 408.0 295.1 407.3 298.1 407.9 300.0 409.5 301.3 410.5 302.8 406.4 306.0 406.1 307.8 406.9 310.5 406.9 311.5 406.2 312.2 404.6 311.8 403.5 313.0 403.5 314.5 403.0 315.9 401.7 317.4 400.0 318.2 395.3 319.2 393.6 318.8 392.8 318.2 390.3 315.9 386.9 314.6 383.4 313.8 381.4 317.1 367.7 317.5 364.3 321.8 359.7 317.9 358.2 317.3 356.0 318.3 354.8 318.0 353.9 316.8 352.0 316.1Z","c":[363.7,283.1]},"Hajdú-Bihar":{"d":"M526.6 138.8 521.9 140.3 516.7 144.2 514.1 147.0 512.5 150.1 512.8 154.0 513.5 158.3 513.6 162.5 511.9 166.0 508.2 167.1 506.6 168.0 505.0 169.8 501.8 174.6 501.2 176.0 500.3 180.5 499.9 181.7 498.9 183.5 498.5 184.9 498.5 186.4 498.7 187.5 498.7 188.6 498.2 190.2 497.5 191.2 495.6 193.0 494.8 194.2 494.4 195.3 494.0 197.5 493.4 198.6 491.7 200.3 487.5 203.1 485.6 204.9 482.3 208.9 480.3 209.8 476.7 211.6 470.9 217.5 467.3 217.4 461.4 219.1 458.6 218.5 457.0 216.9 457.8 213.9 456.1 212.3 454.1 211.7 453.0 209.8 453.3 206.2 453.3 197.2 451.6 193.6 446.1 190.8 442.2 190.4 438.6 189.2 428.1 182.3 430.5 176.0 431.0 168.1 430.2 162.1 428.7 156.2 427.7 145.6 426.6 140.5 423.9 138.0 421.2 137.6 418.5 136.4 415.2 133.0 413.2 126.6 419.4 126.0 423.7 121.6 424.2 120.4 426.8 115.7 426.8 114.8 431.4 113.9 431.0 109.3 432.8 107.4 433.3 106.4 433.5 104.4 433.5 102.1 433.3 100.9 433.4 99.9 434.1 98.3 436.9 95.0 437.6 93.9 438.1 92.1 438.2 91.0 444.4 91.8 451.5 97.5 455.3 96.0 469.0 94.9 472.3 92.9 474.9 93.9 475.8 96.6 474.7 103.3 474.4 110.4 482.4 116.7 483.7 118.6 487.9 119.5 489.6 121.1 493.1 122.4 494.9 122.4 496.6 123.2 498.2 125.1 500.0 126.1 501.5 124.5 502.6 121.9 504.6 118.3 507.5 118.1 513.5 121.5 515.9 125.9 515.4 129.2 517.6 131.3 521.6 127.0 523.0 129.2 524.7 136.4 526.5 138.8Z","c":[467.2,151.5]},"Heves":{"d":"M381.7 101.2 382.5 102.2 388.5 112.4 392.5 117.0 393.6 120.9 395.4 123.9 404.7 125.7 406.6 127.0 409.4 127.5 408.9 128.4 408.5 129.6 407.3 131.2 404.8 132.3 403.9 133.1 404.4 134.6 403.9 135.9 402.7 136.4 402.2 139.4 387.2 149.6 386.4 150.6 386.0 153.2 384.8 154.3 381.7 155.3 380.2 157.2 379.4 157.9 377.3 158.6 375.4 158.0 370.6 154.8 369.1 152.8 368.1 150.6 368.6 147.8 367.3 143.8 364.0 142.1 362.4 139.9 361.5 136.6 360.3 135.7 352.3 138.0 353.1 139.8 354.4 140.7 350.2 141.8 345.7 138.7 344.3 133.9 343.6 128.8 340.3 127.7 336.2 129.0 334.3 128.5 332.9 129.8 328.2 136.2 327.2 136.0 325.3 134.5 320.7 135.0 316.0 137.1 314.8 135.6 314.7 133.4 312.4 129.5 310.7 127.7 309.9 125.3 310.9 123.7 311.4 122.0 310.3 121.8 309.3 121.3 308.0 119.3 316.0 109.7 319.3 108.7 323.5 101.3 325.9 99.7 328.7 101.2 330.8 99.7 331.7 97.4 332.9 95.5 334.3 95.4 335.5 96.6 337.8 95.1 340.0 92.8 340.3 89.9 341.4 86.7 343.5 84.9 346.0 84.6 345.4 80.4 343.6 77.0 342.5 76.5 342.0 75.8 342.4 74.0 343.5 73.3 346.0 72.6 347.8 70.7 350.3 69.5 350.9 68.6 351.8 68.1 353.7 67.2 355.7 69.0 357.3 71.0 358.7 70.8 359.9 71.3 361.0 73.1 362.4 74.2 365.4 74.2 367.8 72.1 370.9 71.8 373.8 74.0 379.2 66.8 383.8 71.6 385.3 73.1 385.7 76.1 385.4 79.0 384.3 84.1 380.6 88.1 379.5 89.9 380.1 92.5 381.7 94.4 382.8 96.3 383.2 98.8 382.6 100.0Z","c":[360,113.3]},"Jász-Nagykun-Szolnok":{"d":"M345.5 180.6 344.0 178.3 343.9 176.6 344.2 174.7 344.2 172.4 343.5 170.6 328.3 155.4 326.6 153.3 323.1 150.1 323.1 148.1 322.7 145.8 319.5 146.1 316.8 144.3 315.2 140.8 316.0 137.1 320.7 135.0 325.3 134.5 327.2 136.0 328.2 136.2 332.9 129.8 334.3 128.5 336.2 129.0 340.3 127.7 343.6 128.8 344.3 133.9 345.7 138.7 350.2 141.8 354.4 140.7 353.1 139.8 352.3 138.0 360.3 135.7 361.5 136.6 362.4 139.9 364.0 142.1 367.3 143.8 368.6 147.8 368.1 150.6 369.1 152.8 370.6 154.8 375.4 158.0 377.3 158.6 379.4 157.9 380.2 157.2 381.3 155.8 384.8 154.3 386.0 153.2 386.4 150.6 387.2 149.6 402.2 139.4 402.7 137.2 403.5 136.2 404.1 135.4 403.9 133.1 404.8 132.3 407.3 131.2 408.5 129.6 408.9 128.4 409.4 127.5 410.9 126.8 413.2 126.6 415.2 133.0 418.5 136.4 421.2 137.6 423.9 138.0 426.6 140.5 427.7 145.6 428.7 156.2 430.2 162.1 431.0 168.1 430.5 176.0 428.1 182.3 426.5 183.1 425.2 184.8 424.6 186.5 423.7 187.8 421.6 188.6 420.9 190.2 420.0 191.8 418.7 192.2 417.9 193.8 416.8 194.6 415.1 194.1 413.4 194.7 408.3 201.0 406.9 202.0 406.0 203.6 406.4 206.0 403.1 209.9 403.2 211.9 404.1 213.4 404.5 217.5 403.6 221.2 402.3 222.1 400.9 222.4 399.3 223.5 397.6 223.9 396.5 222.4 395.3 221.5 393.3 223.2 390.8 222.6 388.4 225.9 385.5 225.2 382.5 225.5 379.2 228.5 378.3 232.0 379.6 236.2 376.8 237.9 373.8 238.8 371.1 241.0 367.9 240.1 364.9 237.2 355.1 240.5 348.9 236.5 346.6 235.7 345.0 236.2 343.8 235.1 343.5 233.5 344.7 230.3 346.0 227.3 348.9 226.2 351.5 226.4 352.7 224.0 351.0 223.0 351.0 220.9 352.9 221.1 354.5 222.5 356.7 220.3 355.8 219.1 354.4 218.9 353.1 218.5 352.6 217.5 353.1 216.5 356.1 214.3 360.8 210.8 355.4 208.7 350.7 204.5 348.0 198.8 348.5 192.8 350.7 187.1 347.7 182.1Z","c":[378.9,178.6]}},"budapest":"M254.4 165.6 255.0 161.1 256.6 157.4 256.5 155.8 253.5 147.3 252.8 139.9 257.9 139.1 260.2 138.0 262.2 136.0 266.3 135.7 270.0 138.0 271.9 140.5 275.0 142.7 275.3 144.2 277.2 143.9 283.7 148.9 285.3 149.5 286.5 150.9 284.6 155.8 280.6 158.8 278.9 160.9 270.9 166.7 268.3 166.4 264.1 163.8Z","outline":"M35.1 249.4 34.4 247.0 33.2 247.2 32.4 246.3 31.6 244.8 30.7 243.6 29.5 240.0 29.5 239.1 29.7 238.2 30.4 236.9 31.4 234.9 31.8 233.4 32.0 232.3 30.4 231.6 29.3 230.7 28.0 229.1 27.1 228.6 19.3 229.3 15.5 229.6 12.0 228.8 13.4 228.2 14.5 227.1 17.5 222.9 18.5 221.9 20.7 220.2 22.4 219.5 23.6 218.1 23.6 216.7 24.7 215.2 26.2 214.4 26.6 212.5 27.4 211.2 28.5 211.0 31.7 211.7 35.2 211.2 36.9 211.4 38.4 212.6 39.3 213.0 40.1 212.6 41.5 212.3 43.7 212.3 45.3 211.9 45.0 210.5 43.7 209.4 42.5 209.0 40.1 208.7 41.1 207.7 45.0 206.2 45.9 205.6 45.9 204.3 45.0 203.8 43.2 203.2 42.6 201.5 43.2 199.7 45.0 198.6 46.9 196.0 47.3 194.6 46.2 193.0 44.8 192.9 42.0 194.3 40.9 193.5 41.6 190.7 41.6 189.6 41.0 188.8 39.6 188.8 38.8 186.3 40.1 183.6 39.8 181.4 42.4 179.9 43.6 178.8 44.2 177.2 43.9 175.1 41.3 169.7 40.3 169.1 40.1 167.8 40.9 167.3 40.9 162.1 41.7 160.5 42.8 160.2 43.9 161.0 45.0 162.7 54.1 158.5 57.3 156.0 58.4 155.1 58.1 150.0 59.1 149.0 61.5 147.9 62.5 146.3 62.5 144.4 61.9 142.8 60.7 141.6 59.2 140.8 59.8 138.4 59.0 135.8 57.5 133.8 55.7 133.0 52.9 133.4 51.4 132.8 47.3 131.2 45.0 131.7 40.2 129.7 38.7 128.9 39.4 127.9 40.7 125.8 41.3 125.2 42.2 126.2 43.2 125.9 44.2 125.0 47.5 123.2 48.3 122.5 48.8 121.4 48.6 119.8 49.1 118.6 52.2 117.1 55.8 117.6 62.6 120.3 63.7 121.0 64.1 122.1 64.4 123.5 64.9 124.4 66.0 125.7 67.0 126.3 71.7 127.1 73.4 126.0 75.1 123.3 76.2 122.4 77.4 125.6 80.7 126.2 87.4 124.6 93.6 123.7 95.3 122.9 94.4 122.3 93.6 121.4 93.2 120.1 93.1 115.9 92.5 113.4 92.4 111.2 93.6 109.8 93.1 109.0 92.3 106.6 89.8 105.3 89.2 103.3 90.3 102.8 93.3 102.1 94.7 101.0 95.5 99.8 96.0 98.1 96.3 95.8 95.3 95.2 95.5 94.3 96.2 93.7 96.6 92.4 97.1 91.6 96.2 89.8 101.5 85.3 104.6 83.4 107.7 84.1 111.2 85.1 117.6 86.2 120.3 88.4 129.0 100.1 129.9 100.9 130.7 101.3 132.9 101.7 133.7 102.2 136.5 106.6 137.5 107.6 138.4 107.6 139.3 107.2 140.2 107.0 141.5 107.7 143.3 108.9 144.8 110.4 145.5 111.7 146.4 112.7 150.0 114.7 151.9 115.7 159.1 117.7 164.0 117.4 183.4 116.1 193.9 117.2 197.0 116.9 203.4 114.3 220.8 112.3 224.6 112.5 227.7 113.9 230.2 114.4 232.7 114.1 234.8 112.9 237.5 109.6 239.0 108.5 240.9 108.0 243.1 107.3 239.9 104.8 237.4 102.4 236.8 100.1 237.1 97.4 237.9 92.1 237.6 90.7 237.0 89.7 238.0 88.3 240.5 87.6 241.3 86.9 243.6 82.2 245.0 80.9 253.1 79.1 257.2 78.2 258.4 77.6 260.3 77.7 262.0 77.8 267.1 77.1 277.6 78.3 278.6 78.1 283.7 74.9 295.1 75.1 299.6 71.9 299.9 70.5 299.6 69.2 300.7 66.9 301.5 61.9 302.4 60.1 303.8 59.2 311.7 57.2 312.6 57.2 313.5 57.4 314.4 58.3 316.2 60.5 317.1 61.0 321.0 60.2 323.0 60.5 324.5 62.4 324.6 63.6 324.1 64.8 323.8 65.8 324.6 67.0 328.5 65.9 330.6 66.6 333.8 69.5 335.6 70.2 337.6 69.5 341.4 65.9 343.4 64.7 346.6 63.7 350.3 61.4 351.9 60.8 352.6 60.2 353.2 59.1 353.7 56.8 354.0 55.9 355.1 54.7 356.7 54.8 358.2 55.0 359.6 54.3 362.1 52.0 363.1 51.6 364.8 52.4 365.8 53.5 366.8 53.9 368.8 52.9 371.2 50.4 373.3 47.2 375.1 43.5 378.4 33.3 379.4 31.3 380.6 29.6 383.2 26.9 384.5 25.0 384.7 24.1 384.6 23.2 384.4 21.0 384.5 19.9 384.5 18.9 387.0 17.9 392.3 17.6 410.2 13.4 411.6 13.4 412.9 14.1 415.5 16.4 416.7 16.7 419.3 17.0 424.0 19.8 427.0 20.1 429.1 20.0 431.6 20.4 434.0 21.5 435.7 23.2 437.9 23.6 444.4 20.5 447.3 19.9 448.8 20.5 449.9 21.4 450.8 21.9 452.1 21.1 453.0 19.7 453.5 18.4 454.2 17.2 455.9 16.2 457.3 15.9 460.2 15.8 464.6 14.4 465.9 14.8 468.7 16.5 470.3 17.1 471.0 17.8 471.5 18.9 472.3 21.4 472.9 22.2 474.2 22.9 477.3 22.8 478.8 23.2 479.5 24.6 480.7 29.9 481.4 31.3 486.1 38.6 488.1 40.9 490.4 42.6 493.0 43.5 495.6 43.3 500.0 41.1 503.7 40.5 506.3 39.0 507.5 38.5 511.9 38.3 513.5 37.8 515.0 37.7 520.1 38.2 521.7 37.7 523.1 36.5 524.7 34.4 526.8 34.8 527.9 33.9 530.6 32.7 533.5 33.1 536.6 34.6 535.3 38.5 535.3 40.5 537.7 40.4 538.9 41.6 538.9 42.8 538.6 44.3 538.7 46.0 539.7 48.6 543.8 55.1 545.0 55.8 546.3 55.1 547.3 55.0 549.0 55.6 550.3 55.9 551.7 55.8 553.3 55.0 554.4 55.2 560.7 63.5 561.8 66.1 563.0 70.2 564.4 73.2 566.2 73.1 572.3 73.1 573.9 72.6 575.3 71.7 576.8 71.3 578.2 72.1 581.5 74.5 584.0 76.8 585.2 78.3 586.0 80.0 586.6 82.4 586.3 83.7 585.8 84.9 585.6 86.9 584.1 88.7 584.9 90.2 588.0 92.8 586.6 94.4 584.5 98.4 583.1 99.7 579.7 100.9 578.3 101.9 577.4 103.6 577.5 104.7 578.0 106.4 577.3 107.9 575.0 108.4 573.3 109.2 572.2 110.0 570.1 112.8 567.6 114.9 564.6 116.3 561.3 116.8 558.3 116.3 552.1 112.9 549.5 113.6 548.1 118.5 547.1 119.5 545.9 119.9 544.7 120.0 540.8 119.5 539.7 119.6 538.2 120.1 536.7 121.0 535.7 122.0 533.9 124.8 533.2 125.5 531.8 126.5 531.1 127.3 530.8 128.2 530.5 130.6 530.3 131.6 528.1 134.7 527.9 136.4 527.7 137.4 527.2 138.3 526.1 139.2 521.9 140.3 516.7 144.2 514.1 147.0 512.5 150.1 512.8 154.0 513.5 158.3 513.6 162.5 511.9 166.0 508.2 167.1 506.6 168.0 505.0 169.8 501.8 174.6 501.2 176.0 500.3 180.5 499.9 181.7 498.9 183.5 498.5 184.9 498.5 186.4 498.7 187.5 498.7 188.6 498.2 190.2 497.5 191.2 495.6 193.0 494.8 194.2 494.4 195.3 494.0 197.5 493.4 198.6 491.7 200.3 487.5 203.1 485.6 204.9 482.3 208.9 482.6 210.0 484.2 210.5 485.5 212.4 483.6 218.8 482.9 219.7 479.1 222.9 478.4 224.8 478.5 226.4 478.8 227.7 478.8 229.0 478.1 230.6 477.2 231.4 474.1 232.2 472.4 233.9 471.3 235.9 469.4 240.9 468.8 242.2 468.5 243.6 469.2 244.5 471.5 246.1 471.2 248.5 469.6 250.8 467.9 251.8 465.6 252.2 464.7 253.7 464.0 255.7 462.2 258.1 460.3 259.1 457.2 258.8 455.4 259.3 454.1 260.8 453.7 263.2 453.3 267.9 452.3 270.2 450.8 272.0 449.6 274.0 449.4 276.5 451.9 281.3 452.4 284.0 450.4 285.5 446.9 285.6 445.2 286.2 443.8 287.9 442.9 290.6 442.5 296.1 441.8 298.4 440.8 300.3 440.0 301.0 437.5 300.9 432.9 306.2 431.4 306.7 429.8 305.3 429.2 304.6 427.8 304.3 425.3 304.6 422.2 303.3 420.7 302.9 418.8 303.8 417.3 303.6 415.8 302.3 415.0 301.9 413.3 301.8 411.5 302.3 410.5 302.8 406.4 306.0 406.1 307.8 406.9 310.5 406.9 311.5 406.2 312.2 404.6 311.8 403.5 313.0 403.5 314.5 403.0 315.9 401.7 317.4 400.0 318.2 395.3 319.2 393.6 318.8 392.8 318.2 390.3 315.9 386.9 314.6 383.4 313.8 381.4 317.1 367.7 317.5 364.3 321.8 359.7 317.9 358.2 317.3 356.0 318.3 354.8 318.0 353.9 316.8 352.0 316.1 349.1 317.3 346.6 317.6 343.1 315.6 337.6 315.0 334.2 315.8 332.9 316.3 325.9 319.3 324.4 319.0 319.2 315.6 317.4 314.5 315.6 313.9 313.7 313.8 308.8 314.8 307.0 314.7 305.4 315.0 303.4 315.9 301.4 317.3 300.1 318.7 300.3 319.7 301.0 320.8 301.1 321.8 298.9 323.0 298.3 323.8 297.9 324.7 297.3 325.6 295.8 326.8 294.2 327.2 293.1 327.7 292.4 328.8 291.8 330.0 290.9 330.9 289.5 331.5 286.4 331.5 284.8 331.8 284.1 332.4 283.1 333.1 282.5 334.6 282.1 336.1 281.1 337.3 278.8 337.8 271.3 337.0 269.4 335.9 268.2 333.5 266.3 332.8 264.3 333.6 263.0 335.9 262.9 339.5 261.4 340.0 259.2 339.7 257.2 341.1 256.9 342.0 257.6 343.5 257.7 344.4 255.6 343.9 250.4 343.5 249.1 343.6 248.3 344.6 247.3 345.1 245.6 345.6 244.2 346.6 242.2 345.6 241.3 346.9 240.9 348.0 239.7 349.4 238.7 349.2 235.3 347.5 231.1 346.0 229.5 346.4 227.6 348.3 227.0 350.4 225.4 352.6 223.5 356.2 222.5 357.5 218.9 360.6 216.7 361.4 214.8 360.5 213.4 361.5 210.4 365.1 208.8 366.4 207.6 366.6 206.5 366.4 205.0 364.5 203.7 364.5 202.3 365.3 200.8 365.9 199.3 365.3 197.9 363.8 195.9 363.7 193.3 361.8 191.8 361.2 184.8 361.2 182.6 362.6 181.6 362.9 180.7 362.9 171.7 360.4 165.9 360.4 164.5 360.4 163.7 360.9 163.3 361.8 162.8 362.7 161.8 362.9 160.1 359.5 157.6 357.7 147.3 354.5 145.4 354.4 144.5 353.1 144.3 351.1 143.9 349.3 143.7 348.3 143.1 347.1 139.1 342.9 136.0 341.4 132.4 340.7 125.1 340.3 124.2 341.2 123.4 342.0 122.9 340.0 122.0 339.6 120.0 340.3 118.2 340.5 118.1 339.0 117.6 337.0 116.7 338.5 115.8 338.3 114.9 337.5 113.6 337.0 114.1 336.0 115.2 335.5 115.1 334.3 113.7 334.1 112.3 333.6 111.8 331.6 111.5 330.3 110.5 326.4 110.0 325.3 106.6 320.8 105.7 320.2 98.8 320.0 97.5 319.4 93.4 316.3 92.4 315.2 92.0 313.9 91.3 313.0 86.8 309.3 86.0 308.2 83.9 304.3 80.7 300.5 79.5 299.3 78.7 296.8 78.0 294.9 78.3 293.0 77.5 291.0 76.2 289.3 75.1 288.2 74.3 289.2 73.4 288.2 72.6 287.6 70.0 286.9 68.7 288.2 67.1 286.0 64.5 284.4 62.9 282.3 61.5 280.0 60.0 278.1 58.1 276.8 55.9 276.4 54.5 275.8 53.6 277.3 51.9 276.1 48.2 273.9 46.6 268.1 43.7 265.7 40.6 260.8 37.5 259.0 36.0 257.7 35.6 256.8 36.1 254.8 37.7 254.0 38.8 252.9 38.4 250.5 37.1 249.7 35.6 249.6Z","lakes":[{"d":"M175.3 204.0 179.1 205.2 180.1 206.7 182.8 208.7 184.7 208.3 186.5 209.2 187.6 210.4 188.2 214.2 186.5 216.3 186.3 217.9 186.5 219.2 182.8 219.5 180.9 219.8 180.5 221.6 179.1 222.6 175.3 223.6 175.3 226.2 174.3 225.4 173.5 223.5 171.6 223.9 170.9 225.4 167.9 226.1 167.3 225.4 164.8 229.1 164.1 230.2 160.4 231.1 158.7 232.8 156.7 234.6 152.9 234.8 152.2 236.6 149.2 236.6 145.5 238.6 141.7 240.0 138.0 242.1 134.3 243.8 134.3 245.8 130.6 245.8 129.0 247.8 124.9 247.8 123.1 249.3 121.6 247.8 118.2 247.8 115.6 246.2 113.8 245.9 113.2 247.8 111.9 248.4 110.6 247.8 109.5 245.9 110.0 244.0 110.8 240.3 111.9 240.3 115.6 242.6 117.5 243.0 119.4 241.9 120.5 240.3 122.4 236.6 123.1 237.4 126.8 238.1 128.7 237.7 130.6 238.7 132.4 238.4 133.3 236.6 134.3 235.5 136.1 236.0 138.0 234.7 139.9 233.1 141.7 234.0 143.1 232.8 145.5 230.1 146.3 229.1 149.2 226.6 152.9 227.1 155.3 225.4 156.7 224.3 160.4 221.6 160.4 219.1 164.1 218.5 162.6 221.6 161.5 223.5 162.0 225.4 164.1 225.5 164.1 224.0 166.5 221.6 164.1 221.6 164.1 218.0 165.2 217.9 164.2 215.2 167.9 216.0 170.5 214.2 171.6 214.1 172.8 214.2 173.7 210.4 175.3 208.7 176.7 206.7ZM119.4 244.0Z","a":737,"c":[153.4,228.8],"ll":[17.76,46.86]},{"d":"M73.7 94.8 74.6 94.3 75.4 94.8 76.5 96.6 75.9 98.5 75.4 102.2 74.6 103.4 73.0 106.0 70.8 108.7 69.6 109.7 69.3 113.4 67.1 115.6 67.1 119.7 68.3 120.9 67.1 120.9 67.1 123.4 70.8 123.4 72.3 124.6 72.9 126.5 72.4 128.3 70.8 128.5 70.8 127.4 67.1 126.4 65.5 124.6 65.7 120.9 63.8 117.2 63.4 124.6 62.7 120.9 62.3 117.2 63.4 115.1 65.3 115.3 65.0 113.4 63.4 111.2 62.7 109.7 64.8 109.7 65.9 106.0 65.8 102.2 67.1 100.7 67.4 98.5 67.1 97.3 70.8 97.3Z","a":186,"c":[69.1,109.1],"ll":[16.77,47.82]},{"d":"M399.2 132.1 402.9 134.2 406.4 135.8 402.9 135.8 402.9 137.9 399.2 137.8 397.4 138.0 395.5 136.8 395.2 135.8 395.5 134.5 395.5 135.8 396.9 135.8 399.2 133.5Z","a":30,"c":[400.2,135.7],"ll":[20.67,47.61]},{"d":"M97.3 252.8 100.7 253.8 101.5 255.2 104.4 258.9 104.4 260.2 100.7 261.2 100.7 257.4 98.5 255.2Z","a":23,"c":[101.3,257.3],"ll":[17.15,46.63]},{"d":"M350.4 292.5 352.1 292.5 354.4 292.5 358.2 291.8 359.0 292.5 358.2 293.5 356.3 294.1 354.4 293.8 352.1 296.3 350.7 297.8 349.1 296.3 350.7 296.3Z","a":22,"c":[353.5,293.9],"ll":[20.12,46.34]},{"d":"M402.9 128.3 402.9 125.8 406.2 125.0 405.6 128.3 403.1 132.1 402.9 129.9 399.2 129.9 399.2 128.3Z","a":20,"c":[403.3,128.2],"ll":[20.7,47.67]},{"d":"M389.7 147.0 391.8 147.0 391.8 149.1 395.5 149.1 395.5 150.7 394.2 150.7 391.8 152.9 389.6 150.7Z","a":19,"c":[392,149.9],"ll":[20.57,47.49]},{"d":"M395.5 139.5 399.2 139.5 399.2 142.6 397.9 143.3 395.5 145.3 393.8 143.3 395.5 142.5Z","a":18,"c":[396.8,142],"ll":[20.63,47.56]}],"rivers":{"Duna":"M102.5 84.8Q127.1 101.2 143.3 110.7Q159.4 120.2 171.7 118.9Q184.0 117.7 198.0 116.4Q212.0 115.1 224.4 113.2Q236.7 111.4 241.8 110.1Q246.9 108.8 251.5 110.7Q256.2 112.6 261.7 114.5Q267.2 116.4 268.5 120.2Q269.8 124.0 267.2 128.4Q264.7 132.8 265.1 139.1Q265.5 145.4 265.5 150.4Q265.5 155.4 260.4 163.0Q255.4 170.5 254.9 177.4Q254.5 184.3 254.1 199.9Q253.7 215.4 252.8 226.0Q252.0 236.6 249.4 247.7Q246.9 258.9 247.7 269.3Q248.6 279.8 251.5 296.4Q254.5 313.0 248.1 321.0Q241.8 329.0 237.5 332.6Q233.3 336.3 239.6 343.6L246.0 350.9","Tisza":"M583.1 73.3Q555.9 73.3 547.9 70.1Q539.8 67.0 533.9 52.3Q527.9 37.6 517.3 40.8Q506.7 44.0 495.2 54.2Q483.8 64.4 473.6 67.6Q463.4 70.8 449.4 82.8Q435.4 94.9 428.6 106.3Q421.8 117.7 415.0 125.9Q408.2 134.1 397.2 141.6Q386.1 149.2 379.7 161.7Q373.4 174.3 367.0 182.4Q360.6 190.5 356.4 205.5Q352.2 220.4 353.8 234.1Q355.5 247.7 357.7 258.8Q359.8 270.0 358.1 287.2Q356.4 304.4 354.3 309.4L352.2 314.3","Rába":"M26.9 217.9Q55.0 210.5 69.4 195.5Q83.8 180.5 97.0 168.0Q110.2 155.4 126.3 140.3L142.4 125.2","Körös":"M452.3 255.1Q439.6 240.3 426.9 230.4Q414.1 220.4 402.2 224.8Q390.4 229.1 373.0 238.4L355.5 247.7","Mosoni-Duna":"M102.5 84.8Q111.9 102.5 119.5 108.2Q127.1 113.9 134.8 119.6L142.4 125.2","Maros":"M407.3 317.9Q396.3 314.3 390.4 312.4Q384.4 310.6 377.6 308.7Q370.8 306.9 364.5 305.7L358.1 304.4","Zagyva":"M326.7 73.3Q319.9 88.6 319.0 96.2Q318.2 103.8 317.3 115.8Q316.5 127.8 321.6 134.1Q326.7 140.4 331.3 144.8Q336.0 149.2 340.7 160.5Q345.4 171.8 353.0 181.1L360.6 190.5","Sajó":"M374.2 47.8Q386.1 51.7 391.6 53.6Q397.2 55.5 402.2 61.2Q407.3 67.0 411.6 73.3Q415.8 79.7 420.9 84.1Q426.0 88.6 429.4 91.7L432.8 94.9","Hernád":"M448.1 18.4Q443.9 35.1 440.5 44.6Q437.1 54.2 432.0 63.8Q426.9 73.3 424.3 77.8L421.8 82.2","Bodrog":"M487.2 32.5Q477.0 45.3 473.1 52.9Q469.3 60.6 466.4 65.7L463.4 70.8","Sió":"M178.1 222.9Q195.1 231.6 207.8 237.2Q220.5 242.8 226.9 255.1Q233.3 267.5 239.6 278.0L246.0 288.5","Zala":"M38.0 229.1Q54.1 230.4 64.7 231.0Q75.3 231.6 84.3 235.3Q93.2 239.0 98.7 245.2Q104.2 251.4 106.8 249.6L109.3 247.7"},"region":{"Ukrajna":{"d":"M600.0 127.0 595.2 124.5 589.4 123.5 588.4 122.6 584.6 124.8 582.4 126.6 579.6 125.5 575.1 129.4 566.0 129.6 561.5 129.3 559.2 128.4 550.7 134.1 549.8 136.3 547.9 137.1 542.5 138.1 536.8 139.8 535.6 145.4 533.8 148.5 530.9 152.9 520.2 154.4 511.1 156.7 501.9 158.0 489.6 163.5 485.6 168.2 481.7 169.6 478.1 169.9 475.9 167.2 468.1 160.1 465.1 156.7 461.2 155.7 456.9 156.3 452.7 158.0 448.4 158.3 443.6 155.8 441.2 156.5 429.0 153.6 427.9 153.0 425.7 152.7 416.6 153.0 408.1 147.2 405.4 147.0 403.4 149.4 401.9 152.1 396.0 154.6 394.5 155.7 393.6 155.0 393.3 152.6 393.7 150.7 392.8 148.7 390.6 146.6 390.0 145.7 387.1 145.8 386.1 146.0 382.2 144.1 379.7 139.7 375.6 137.3 372.7 136.5 371.3 134.7 370.4 132.1 369.4 130.1 368.6 127.1 367.7 126.8 363.5 127.2 364.0 117.0 370.4 109.7 371.9 105.9 374.3 97.8 376.1 94.0 378.2 90.9 379.8 87.9 380.4 85.3 382.2 84.9 387.1 87.3 391.6 88.6 393.0 87.3 393.4 85.8 393.3 84.7 389.7 81.2 387.4 79.0 387.3 77.7 388.0 74.6 388.5 71.1 388.0 67.4 385.5 59.1 385.1 55.5 387.4 51.2 395.1 41.0 397.6 37.2 401.0 32.5 410.6 21.3 416.6 14.6 420.6 11.0 426.6 4.7 429.1 1.5 436.5 0.0 600.0 0.0Z","c":[489.8,77.9]},"Szlovákia":{"d":"M380.4 85.3 379.8 87.9 378.2 90.9 376.1 94.0 374.3 97.8 371.9 105.9 370.4 109.7 364.0 117.0 363.5 127.2 362.6 128.0 348.5 131.4 346.5 130.9 344.6 128.9 343.5 127.4 342.8 126.4 341.6 123.6 339.9 121.6 337.5 119.9 335.3 118.1 332.5 118.0 324.7 120.7 319.3 120.9 315.9 120.0 311.1 118.4 301.8 118.2 295.4 119.6 294.8 121.6 289.0 134.0 280.5 138.7 273.0 143.3 270.9 144.3 267.2 142.8 263.0 140.1 259.6 138.6 257.0 139.2 254.2 142.4 253.0 145.6 244.6 148.0 230.0 149.3 224.9 152.4 223.3 156.3 223.1 159.1 224.5 161.5 222.8 164.4 222.2 165.6 211.9 166.2 198.2 167.1 190.0 166.9 182.2 166.7 177.0 164.2 170.5 159.4 163.8 153.0 162.2 152.2 157.8 151.7 156.8 152.1 154.2 150.0 153.5 147.3 149.5 140.2 145.0 128.4 145.0 124.9 146.6 121.1 148.3 118.1 148.4 115.8 150.1 110.2 153.2 103.7 156.2 99.8 158.4 98.6 162.9 99.7 170.7 100.7 176.5 99.8 182.0 96.9 185.0 94.4 187.7 91.6 188.5 89.9 189.7 89.1 194.3 87.6 195.6 85.7 196.2 82.3 196.7 78.4 197.6 75.6 198.8 73.5 207.3 68.5 208.0 66.7 209.4 65.0 211.9 63.1 214.3 60.3 216.8 58.6 220.1 58.8 223.3 58.4 225.7 57.4 226.7 57.3 231.0 58.2 231.8 61.3 232.2 64.6 239.8 64.4 244.0 57.3 246.1 56.4 249.7 54.0 251.9 51.8 253.4 53.2 255.8 57.8 258.2 61.4 259.6 62.9 259.7 64.0 261.2 64.6 263.9 65.1 265.7 66.2 266.3 69.6 266.3 72.7 265.4 74.9 264.9 76.9 266.9 77.7 269.7 76.9 271.7 75.8 277.5 78.3 279.6 72.7 281.8 69.7 285.0 68.4 287.7 66.6 290.2 65.4 291.8 65.4 294.8 65.1 297.2 65.6 300.6 65.0 305.3 66.4 308.3 68.9 311.1 69.8 314.4 69.7 316.6 68.3 319.9 63.3 322.3 63.3 325.9 62.5 331.1 62.6 343.1 63.6 346.2 65.6 353.5 68.1 356.8 70.8 358.2 74.2 358.9 76.6 366.5 80.1 377.7 84.7Z","c":[253.7,108.1]},"Szlovénia":{"d":"M130.5 244.2 126.9 242.7 122.4 242.1 121.7 242.8 119.9 243.7 119.0 245.1 119.6 250.9 118.5 251.8 113.5 251.3 111.8 251.9 109.1 255.9 106.3 257.6 102.9 258.7 100.2 260.2 96.9 261.4 94.0 262.1 92.8 263.9 92.2 265.8 92.4 267.7 95.2 271.3 95.7 275.1 95.4 279.9 94.6 282.4 93.6 284.0 86.4 286.2 79.1 290.1 82.2 294.5 79.7 297.2 79.4 299.2 79.7 301.5 81.2 303.7 81.6 305.9 77.6 307.3 72.2 306.8 65.8 303.9 63.4 304.3 61.3 305.9 59.1 305.2 56.5 303.4 53.1 299.7 51.3 297.3 50.7 295.0 49.7 294.6 48.3 295.3 47.1 298.3 43.8 303.5 41.5 305.0 37.9 304.6 32.8 304.8 29.7 305.3 25.8 303.3 24.9 303.7 24.9 305.0 23.4 306.9 21.1 308.1 10.1 305.3 8.6 302.9 11.1 301.8 14.6 298.7 16.8 299.1 19.6 298.4 21.0 297.1 19.0 293.2 14.6 288.4 12.2 286.6 8.9 285.4 8.3 284.0 10.1 276.5 9.5 275.3 5.8 275.8 4.9 274.9 4.6 273.6 4.9 271.8 7.4 268.8 10.2 266.2 11.0 264.7 10.8 263.6 7.2 262.4 5.0 261.2 3.4 260.8 2.2 261.4 1.3 260.7 0.4 258.5 1.3 255.2 4.4 252.0 8.0 249.3 11.1 247.2 12.8 246.4 13.7 242.9 15.5 243.3 19.2 243.5 23.2 244.3 27.0 245.2 30.3 246.5 37.3 247.8 43.5 248.5 45.5 249.2 47.0 249.1 48.9 250.2 50.1 249.4 50.9 248.1 54.3 246.4 57.6 244.2 59.7 241.5 61.0 239.3 63.1 237.8 65.5 237.3 67.6 236.5 76.6 235.5 85.8 236.3 90.3 234.9 93.9 232.1 99.1 231.4 107.3 233.4 107.9 232.2 108.1 225.9 110.6 223.3 113.0 222.1 120.9 222.6 122.0 224.4 122.3 227.1 123.0 230.8 124.4 231.8 125.1 233.3 125.0 235.8 126.5 237.7 130.0 242.8Z","c":[59.6,267.1]},"Szerbia":{"d":"M249.0 380.0 247.6 378.5 243.3 375.3 239.8 374.1 238.9 372.5 238.5 370.7 238.9 367.6 239.1 363.5 239.8 361.0 242.8 356.2 245.7 351.1 247.5 346.2 248.4 341.6 248.1 340.3 246.6 339.4 243.4 338.4 239.1 339.3 235.4 340.9 233.9 341.0 233.4 339.0 234.0 338.1 235.2 338.2 236.1 338.6 237.2 337.7 237.8 334.9 236.3 325.3 238.9 324.4 239.1 323.1 239.2 321.9 242.1 323.5 246.1 323.5 249.7 323.2 250.3 322.3 250.2 320.8 249.4 319.8 248.2 318.9 247.3 317.6 244.9 317.1 237.5 313.6 233.9 309.9 233.9 305.9 234.9 303.7 236.3 303.0 231.6 300.4 230.1 298.0 231.5 294.7 229.2 288.1 227.0 283.9 229.2 282.2 229.5 279.7 229.7 278.2 234.3 276.6 235.5 275.2 236.4 273.6 239.7 274.9 242.2 275.1 245.1 274.0 247.3 272.4 249.9 271.2 251.1 270.4 252.5 268.9 255.7 264.9 259.1 264.0 263.6 265.1 268.7 265.5 272.4 264.5 281.8 265.7 283.8 266.6 285.1 267.7 287.7 271.2 290.0 275.6 293.3 277.7 297.2 280.2 299.2 282.0 302.1 287.3 304.5 289.9 306.0 289.1 307.2 289.1 307.2 290.7 307.4 294.3 306.9 298.2 307.7 301.8 307.7 302.9 307.2 303.9 307.2 304.9 308.1 305.8 311.3 308.1 314.2 311.8 317.5 314.5 320.8 316.1 322.8 316.2 326.0 319.2 332.5 321.4 334.6 322.1 335.9 323.3 336.9 324.7 336.9 326.2 336.1 326.9 334.6 328.9 334.1 331.5 333.1 332.1 332.0 332.1 331.3 332.9 331.4 333.9 332.3 334.9 333.7 335.8 336.2 336.8 338.7 338.2 338.7 339.2 338.1 340.3 335.0 340.8 332.6 341.0 331.4 341.4 331.6 343.6 338.3 345.7 341.4 347.7 342.9 350.4 347.3 352.1 354.3 352.9 359.2 355.6 361.9 360.2 366.4 359.1 372.7 352.3 378.8 350.6 384.8 353.8 388.0 356.4 388.6 358.5 387.1 359.4 383.9 359.0 381.0 360.3 378.9 363.2 378.6 366.3 380.1 369.7 382.2 372.0 385.1 373.3 386.4 375.0 386.7 377.2 385.8 378.8 384.5 380.0 249.0 380.0Z","c":[290.8,333]},"Románia":{"d":"M390.0 380.0 387.3 377.8 386.4 375.0 385.1 373.3 382.2 372.0 380.1 369.7 378.6 366.3 378.9 363.2 381.0 360.3 383.9 359.0 387.1 359.4 388.6 358.5 388.0 356.4 384.8 353.8 378.8 350.6 372.7 352.3 366.4 359.1 361.9 360.2 359.2 355.6 354.3 352.9 347.3 352.1 342.9 350.4 341.4 347.7 338.3 345.7 331.6 343.6 331.4 341.4 332.6 341.0 335.0 340.8 338.1 340.3 338.7 339.2 338.7 338.2 336.2 336.8 333.7 335.8 332.3 334.9 331.4 333.9 331.3 332.9 332.0 332.1 333.1 332.1 334.1 331.5 334.6 328.9 336.1 326.9 336.9 326.2 336.9 324.7 335.9 323.3 334.6 322.1 332.5 321.4 326.0 319.2 322.8 316.2 320.8 316.1 317.5 314.5 314.2 311.8 311.3 308.1 308.1 305.8 307.2 304.9 307.2 303.9 307.7 302.9 307.7 301.8 306.9 298.2 307.4 294.3 307.2 290.7 307.2 289.1 306.0 289.1 305.3 289.8 302.1 287.3 299.2 282.0 297.2 280.2 293.3 277.7 290.0 275.6 287.7 271.2 285.1 267.7 286.8 266.2 296.2 264.2 300.5 266.2 302.6 265.5 304.5 263.8 305.6 262.6 305.7 261.1 306.6 259.4 309.9 258.6 318.3 259.6 321.7 257.3 322.9 255.9 323.7 253.1 324.5 250.7 327.5 249.4 327.5 247.3 327.1 245.0 328.9 239.8 329.9 237.7 331.6 236.9 333.7 235.3 337.2 231.8 336.4 228.9 337.1 226.7 340.8 221.3 343.7 216.1 343.7 213.5 344.1 211.2 346.5 208.7 349.2 205.5 352.6 195.3 354.0 193.6 356.2 191.7 357.9 189.7 358.0 183.0 359.7 181.1 362.8 178.9 365.8 175.3 368.3 171.3 370.1 169.2 372.7 168.8 375.5 167.1 378.5 166.6 381.5 167.3 383.4 166.9 386.2 164.9 393.4 157.2 394.5 155.7 396.0 154.6 401.9 152.1 403.4 149.4 405.4 147.0 408.1 147.2 416.6 153.0 425.7 152.7 427.3 152.9 429.0 153.6 441.2 156.5 443.0 156.2 448.4 158.3 452.7 158.0 456.9 156.3 461.2 155.7 465.1 156.7 468.1 160.1 475.9 167.2 478.1 169.9 481.7 169.6 485.6 168.2 489.6 163.5 501.9 158.0 511.1 156.7 520.2 154.4 530.9 152.9 533.8 148.5 535.6 145.4 536.8 139.8 542.5 138.1 547.9 137.1 549.8 136.3 553.7 136.1 556.7 136.5 561.5 139.3 564.8 142.8 566.1 145.6 569.0 149.5 571.9 155.0 575.2 162.3 575.8 165.9 577.2 169.9 579.6 174.7 584.2 180.0 584.9 181.1 587.0 184.8 591.1 193.1 594.5 196.4 597.5 200.0 598.8 203.7 600.0 205.4 600.0 380.0Z","c":[467,269.1]},"Lengyelország":{"d":"M436.5 0.0 429.1 1.5 426.6 4.7 420.6 11.0 416.6 14.6 410.6 21.3 401.0 32.5 397.6 37.2 395.1 41.0 387.4 51.2 385.1 55.5 385.5 59.1 388.0 67.4 388.5 71.1 388.0 74.6 387.3 77.7 387.4 79.0 389.7 81.2 393.3 84.7 393.4 85.8 393.0 87.3 391.6 88.6 387.1 87.3 382.2 84.9 380.4 85.3 377.7 84.7 366.5 80.1 358.9 76.6 358.2 74.2 356.8 70.8 353.5 68.1 346.2 65.6 343.1 63.6 331.1 62.6 325.9 62.5 322.3 63.3 319.9 63.3 316.6 68.3 314.4 69.7 311.1 69.8 308.3 68.9 305.3 66.4 300.6 65.0 297.2 65.6 294.8 65.1 292.6 65.0 290.2 65.4 287.7 66.6 285.0 68.4 281.8 69.7 279.6 72.7 277.5 78.3 271.7 75.8 269.7 76.9 266.9 77.7 264.9 76.9 265.4 74.9 266.3 72.7 266.3 69.6 265.7 66.2 263.9 65.1 261.2 64.6 259.7 64.0 259.6 62.9 258.2 61.4 255.8 57.8 253.4 53.2 251.9 51.8 249.7 54.0 246.1 56.4 244.0 57.3 239.8 64.4 232.2 64.6 231.8 61.3 231.0 58.2 226.7 57.3 226.6 55.4 225.7 50.8 216.8 41.5 215.6 37.6 216.1 36.2 215.5 33.7 213.6 32.2 206.5 30.5 204.7 31.5 203.1 30.5 200.6 28.2 196.2 26.4 195.8 25.4 194.1 23.8 193.2 23.6 192.8 24.6 191.4 26.0 187.0 27.8 185.2 27.0 183.5 25.5 181.6 22.3 178.9 19.5 176.7 18.5 175.3 16.9 175.0 15.8 180.1 13.4 181.1 11.0 180.5 6.6 179.8 6.1 177.8 7.5 173.7 8.8 169.8 9.5 167.8 9.5 156.9 1.5 152.8 0.0 436.5 0.0ZM145.5 0.0 147.1 3.6 150.4 9.1 150.2 10.6 146.3 12.8 144.1 13.9 141.4 15.8 139.2 18.5 137.4 19.6 135.6 19.4 133.9 18.0 129.3 9.8 123.6 3.6 123.0 2.1 121.2 1.8 118.7 0.4 145.5 0.0Z","c":[300.4,30.6]},"Moldova":{"d":"M600.0 205.4 598.8 203.7 597.5 200.0 594.5 196.4 591.1 193.1 587.0 184.8 584.9 181.1 584.2 180.0 579.6 174.7 577.2 169.9 575.8 165.9 575.2 162.3 571.9 155.0 569.0 149.5 566.1 145.6 564.8 142.8 561.5 139.3 556.7 136.5 553.7 136.1 549.8 136.3 550.7 134.1 559.2 128.4 561.5 129.3 566.0 129.6 575.1 129.4 579.6 125.5 582.4 126.6 584.6 124.8 588.4 122.6 589.4 123.5 595.2 124.5 599.6 126.6 600.0 205.4Z","c":[585,153.4]},"Olaszország":{"d":"M0.0 240.7 5.0 240.8 13.7 242.9 12.8 246.4 11.1 247.2 8.0 249.3 4.4 252.0 1.3 255.2 0.4 258.5 1.3 260.7 2.2 261.4 3.4 260.8 5.0 261.2 7.2 262.4 10.8 263.6 11.0 264.7 10.2 266.2 7.4 268.8 4.9 271.8 4.6 273.6 4.9 274.9 5.8 275.8 9.5 275.3 10.1 276.5 8.3 284.0 8.9 285.4 12.2 286.6 14.6 288.4 19.0 293.2 21.0 297.1 19.6 298.4 16.8 299.1 14.6 298.7 17.1 296.3 10.7 287.9 7.8 287.9 4.0 291.5 0.0 290.1 0.0 240.7Z","c":[5.9,269.1]},"Magyarország":{"d":"M363.5 127.2 367.6 126.7 368.6 127.1 369.2 130.0 370.4 132.1 371.3 134.7 372.7 136.5 375.6 137.3 379.7 139.7 382.2 144.1 386.1 146.0 387.1 145.8 390.0 145.7 390.6 146.6 392.8 148.7 393.7 150.7 393.3 152.6 393.6 155.0 394.5 155.7 393.4 157.2 386.2 164.9 383.4 166.9 381.5 167.3 378.5 166.6 375.5 167.1 372.7 168.8 370.1 169.2 368.3 171.3 365.8 175.3 362.8 178.9 359.7 181.1 358.0 183.0 357.9 189.7 356.2 191.7 354.0 193.6 352.6 195.3 349.2 205.5 346.5 208.7 344.1 211.2 343.7 213.5 343.7 216.1 340.8 221.3 337.1 226.7 336.4 228.9 337.2 231.8 333.7 235.3 331.6 236.9 329.9 237.7 328.9 239.8 327.1 245.0 327.5 247.3 327.5 249.4 324.5 250.7 323.7 253.1 322.9 255.9 321.7 257.3 318.3 259.6 309.9 258.6 306.6 259.4 305.7 261.1 305.6 262.6 304.5 263.8 302.6 265.5 300.5 266.2 296.2 264.2 286.8 266.2 285.1 267.7 283.8 266.6 281.8 265.7 272.4 264.5 268.7 265.5 263.6 265.1 259.1 264.0 255.7 264.9 252.5 268.9 251.1 270.4 249.9 271.2 247.3 272.4 245.1 274.0 242.2 275.1 239.7 274.9 237.2 273.2 235.5 275.2 234.3 276.6 230.6 278.2 229.5 278.2 226.7 279.5 222.1 280.2 219.7 279.7 215.5 285.3 214.3 286.3 210.3 288.1 207.0 288.9 204.1 288.2 203.1 288.2 190.5 287.9 184.1 286.6 179.9 284.4 177.1 282.1 175.8 279.3 172.6 277.7 167.5 277.1 163.5 274.4 160.7 269.6 156.8 265.8 152.0 263.0 148.1 259.0 145.3 253.8 140.2 249.2 132.7 245.0 130.5 244.2 130.0 242.8 126.5 237.7 125.0 235.8 125.1 233.3 124.4 231.8 123.0 230.8 122.3 227.1 122.0 224.4 120.9 222.6 113.0 222.1 119.6 215.6 122.9 213.7 126.8 214.0 128.0 213.5 128.3 212.5 128.8 210.3 129.3 208.3 129.6 206.4 129.1 205.3 127.4 205.0 126.5 200.3 127.4 198.5 128.3 197.2 127.2 191.4 127.5 189.5 130.5 189.2 132.9 187.9 135.0 186.5 135.6 184.7 137.2 181.1 135.7 176.6 127.1 173.7 126.6 172.6 128.6 171.3 130.8 169.5 132.0 168.1 133.6 167.9 136.0 168.6 140.2 171.8 141.7 172.4 143.3 171.4 145.0 171.2 149.5 171.3 153.3 170.5 152.5 167.1 152.5 164.5 151.9 162.5 152.3 160.3 153.8 158.6 154.2 154.8 156.8 152.1 157.8 151.7 162.2 152.2 163.1 152.8 170.5 159.4 177.0 164.2 182.2 166.7 190.0 166.9 198.2 167.1 211.9 166.2 222.2 165.6 222.8 164.4 224.5 161.5 223.1 159.1 223.3 156.3 224.9 152.4 230.0 149.3 244.6 148.0 253.0 145.6 254.2 142.4 257.0 139.2 259.6 138.6 263.0 140.1 267.2 142.8 270.9 144.3 273.0 143.3 280.5 138.7 289.0 134.0 294.8 121.6 295.4 119.6 301.8 118.2 311.1 118.4 315.9 120.0 319.3 120.9 324.7 120.7 332.5 118.0 335.3 118.1 337.5 119.9 339.9 121.6 341.6 123.6 342.8 126.4 343.5 127.4 344.6 128.9 346.5 130.9 348.5 131.4 362.6 128.0Z","c":[250.4,203.2]},"Németország":{"d":"M0.0 88.4 0.5 89.3 1.3 91.3 2.9 92.6 7.4 92.4 13.1 97.7 16.5 101.5 18.5 104.6 18.0 105.8 17.7 109.6 17.7 113.7 17.3 115.8 14.7 118.6 13.4 119.3 12.6 119.8 4.9 116.1 3.7 117.2 1.6 128.0 0.2 129.9 0.0 88.4Z","c":[7.7,107.2]},"Csehország":{"d":"M118.5 0.0 121.2 1.8 123.0 2.1 123.6 3.6 129.3 9.8 133.9 18.0 135.6 19.4 137.4 19.6 139.2 18.5 141.4 15.8 144.1 13.9 146.3 12.8 150.2 10.6 150.4 9.1 147.1 3.6 145.5 0.0 152.8 0.0 156.9 1.5 167.8 9.5 169.8 9.5 173.7 8.8 177.8 7.5 179.8 6.1 180.5 6.6 181.1 11.0 180.1 13.4 175.0 15.8 175.3 16.9 176.7 18.5 178.9 19.5 181.6 22.3 183.5 25.5 185.2 27.0 187.0 27.8 191.4 26.0 192.8 24.6 193.2 23.6 194.1 23.8 195.8 25.4 196.2 26.4 200.6 28.2 203.1 30.5 204.7 31.5 206.5 30.5 213.6 32.2 215.5 33.7 216.1 36.2 215.6 37.6 216.8 41.5 225.7 50.8 226.6 55.4 226.7 57.3 225.7 57.4 223.3 58.4 220.1 58.8 216.8 58.6 214.3 60.3 211.9 63.1 209.4 65.0 208.0 66.7 207.3 68.5 198.8 73.5 197.6 75.6 196.7 78.4 196.2 82.3 195.6 85.7 194.3 87.6 189.7 89.1 188.5 89.9 187.7 91.6 185.0 94.4 182.0 96.9 176.5 99.8 170.7 100.7 162.9 99.7 158.4 98.6 156.2 99.8 153.2 103.7 150.1 110.2 148.7 115.1 147.7 113.7 145.7 108.5 143.6 107.8 140.8 107.4 138.7 106.6 134.1 103.6 131.7 102.7 129.0 102.5 126.3 104.2 124.4 106.3 118.2 106.3 111.5 105.3 101.8 98.4 99.4 98.3 96.7 98.6 92.5 97.0 84.3 92.5 80.4 91.5 78.1 92.1 76.0 93.1 74.3 93.3 73.4 91.7 70.4 90.0 67.3 89.8 66.4 90.9 65.5 100.7 64.5 104.2 60.3 104.1 58.8 105.8 55.5 110.6 54.8 115.0 49.1 114.2 46.4 113.4 44.0 114.0 41.3 116.6 34.0 116.3 28.2 114.9 25.6 109.2 22.9 107.0 19.6 105.0 18.5 104.6 16.5 101.5 13.1 97.7 7.4 92.4 2.9 92.6 1.3 91.3 0.5 89.3 0.0 88.4 0.0 0.0Z","c":[98.6,53.2]},"Horvátország":{"d":"M74.5 380.0 72.7 376.7 75.2 375.8 77.2 375.8 79.4 374.8 83.0 374.8 87.2 375.8 83.4 372.6 78.8 369.4 66.9 356.5 63.3 350.6 62.8 344.0 63.7 335.0 61.6 328.6 52.4 320.2 48.9 315.8 42.2 313.3 39.1 313.5 37.3 316.8 35.9 324.0 30.0 333.5 27.9 337.7 24.7 343.0 22.0 343.4 20.4 342.9 15.5 333.9 10.7 327.0 10.1 323.8 9.6 319.7 6.1 305.0 8.6 302.9 10.1 305.3 21.1 308.1 23.4 306.9 24.9 305.0 24.9 303.7 25.8 303.3 29.7 305.3 32.8 304.8 37.9 304.6 41.5 305.0 43.8 303.5 47.1 298.3 48.3 295.3 49.7 294.6 50.7 295.0 51.3 297.3 53.1 299.7 56.5 303.4 59.1 305.2 61.3 305.9 63.4 304.3 65.8 303.9 72.2 306.8 77.6 307.3 81.6 305.9 81.2 303.7 79.7 301.5 79.4 299.2 79.7 297.2 82.4 295.3 79.0 291.0 86.4 286.2 93.6 284.0 94.6 282.4 95.4 279.9 95.7 275.1 95.2 271.3 92.4 267.7 92.2 265.8 92.8 263.9 94.0 262.1 96.9 261.4 100.2 260.2 102.9 258.7 106.3 257.6 109.1 255.9 111.8 251.9 113.5 251.3 118.5 251.8 119.6 250.9 119.0 245.1 119.9 243.7 121.7 242.8 122.4 242.1 126.9 242.7 130.5 244.2 132.7 245.0 140.2 249.2 145.3 253.8 148.1 259.0 152.0 263.0 156.8 265.8 160.7 269.6 163.5 274.4 167.5 277.1 172.6 277.7 175.8 279.3 177.1 282.1 179.9 284.4 184.1 286.6 190.5 287.9 203.1 288.2 204.1 288.2 207.0 288.9 210.3 288.1 214.3 286.3 215.5 285.3 219.7 279.7 222.1 280.2 226.7 279.5 229.5 278.2 229.5 279.7 229.2 282.2 227.0 283.9 229.2 288.1 231.5 294.7 230.1 298.0 231.6 300.4 236.0 302.3 234.9 303.7 233.9 305.9 233.9 309.9 237.5 313.6 244.9 317.1 247.3 317.6 248.2 318.9 249.4 319.8 250.2 320.8 250.3 322.3 249.7 323.2 246.1 323.5 242.1 323.5 239.2 321.9 239.1 323.1 238.9 324.4 236.3 325.3 237.8 334.9 237.2 337.7 236.1 338.6 235.2 338.2 234.0 338.1 233.4 339.0 233.9 341.0 231.2 341.2 226.8 340.2 224.8 338.4 224.5 336.5 224.5 334.7 223.1 331.8 219.7 328.8 212.4 328.3 209.7 327.4 207.0 326.3 204.0 325.4 201.2 325.5 197.9 326.4 191.9 325.0 190.0 326.8 187.0 328.8 184.3 328.8 179.2 324.1 177.7 323.8 173.2 326.2 171.4 326.3 170.1 325.5 164.1 323.7 161.4 323.4 159.3 324.2 155.9 323.3 147.2 317.1 142.0 321.8 131.1 320.6 128.0 323.8 124.2 329.9 121.2 332.9 118.7 331.8 115.7 329.1 110.3 322.3 107.6 320.9 104.5 320.6 101.8 321.5 100.3 322.9 99.3 332.9 98.2 341.7 98.2 347.1 104.2 352.0 111.2 360.4 113.5 361.4 114.5 364.1 116.2 371.2 117.9 379.1 118.5 380.0 74.5 380.0ZM59.7 334.7 54.6 335.9 52.2 333.7 51.6 331.9 47.3 331.3 44.7 328.7 44.3 327.6 47.9 324.7 49.8 320.1 52.2 322.9 55.2 328.1 56.8 329.5ZM60.6 347.5 61.6 350.1 57.7 347.7 54.3 346.8 53.6 345.1 54.0 343.7 54.8 342.3 57.4 342.5 57.9 343.9ZM75.4 372.1 74.3 373.7 71.6 370.8 69.2 368.8 67.5 366.4 64.0 363.4 62.8 360.0 57.7 353.0 56.8 351.1 59.5 353.9 61.6 355.7 63.4 356.1 67.9 360.6 72.4 366.3 77.6 371.3 76.4 371.5ZM46.4 353.3 46.1 355.5 43.5 352.7 42.2 347.5 39.1 339.2 38.6 336.9 40.3 334.5 40.3 332.2 38.0 324.8 39.8 323.7 41.0 323.5 41.5 328.6 42.5 331.6 45.5 335.1 44.9 341.0 45.5 349.5 46.1 351.3Z","c":[125.6,309.9]},"Bulgária":{"d":"M384.5 380.0 385.8 378.8 387.3 377.8 390.0 380.0 384.5 380.0Z","c":[387.2,379.3]},"Bosznia-Hercegovina":{"d":"M118.5 380.0 117.9 379.1 116.2 371.2 114.5 364.1 113.5 361.4 111.2 360.4 104.2 352.0 98.2 347.1 98.2 341.7 99.3 332.9 100.3 322.9 101.8 321.5 104.5 320.6 107.6 320.9 110.3 322.3 115.7 329.1 118.7 331.8 121.2 332.9 124.2 329.9 128.0 323.8 131.1 320.6 142.0 321.8 147.2 317.1 155.9 323.3 159.3 324.2 161.4 323.4 164.1 323.7 170.1 325.5 171.4 326.3 173.2 326.2 177.7 323.8 179.2 324.1 184.3 328.8 187.0 328.8 190.0 326.8 191.9 325.0 197.9 326.4 201.2 325.5 204.0 325.4 207.0 326.3 209.7 327.4 212.4 328.3 219.7 328.8 223.1 331.8 224.5 334.7 224.5 336.5 224.8 338.4 226.8 340.2 231.2 341.2 233.9 341.0 235.4 340.9 239.1 339.3 243.4 338.4 246.6 339.4 248.1 340.3 248.4 341.6 247.5 346.2 245.7 351.1 242.8 356.2 239.8 361.0 239.1 363.5 238.9 367.6 238.5 370.7 238.9 372.5 239.8 374.1 243.3 375.3 247.6 378.5 249.0 380.0 118.5 380.0Z","c":[171.5,352.2]},"Ausztria":{"d":"M0.0 130.1 1.6 128.0 3.7 117.2 4.9 116.1 12.6 119.8 13.4 119.3 14.7 118.6 17.3 115.8 17.7 113.7 17.7 109.6 18.0 105.8 18.5 104.6 19.6 105.0 22.9 107.0 25.6 109.2 28.2 114.9 34.0 116.3 41.3 116.6 44.0 114.0 46.4 113.4 49.1 114.2 54.8 115.0 55.5 110.6 58.8 105.8 60.3 104.1 64.5 104.2 65.5 100.7 66.4 90.9 67.3 89.8 70.4 90.0 73.4 91.7 74.3 93.3 76.0 93.1 78.1 92.1 80.4 91.5 84.3 92.5 92.5 97.0 96.7 98.6 99.4 98.3 101.8 98.4 111.5 105.3 118.2 106.3 124.4 106.3 126.3 104.2 129.0 102.5 131.7 102.7 134.1 103.6 138.7 106.6 140.8 107.4 143.6 107.8 145.7 108.5 147.7 113.7 148.7 115.1 148.3 118.1 146.6 121.1 145.0 124.9 145.0 128.4 149.5 140.2 153.5 147.3 154.2 150.0 156.8 152.1 154.2 154.8 153.8 158.6 152.3 160.3 151.9 162.5 152.5 164.5 152.5 167.1 153.3 170.5 149.5 171.3 145.0 171.2 143.3 171.4 141.7 172.4 140.2 171.8 136.0 168.6 133.6 167.9 132.0 168.1 130.8 169.5 128.6 171.3 126.6 172.6 127.1 173.7 135.7 176.6 137.2 181.1 135.6 184.7 135.0 186.5 132.9 187.9 130.5 189.2 127.5 189.5 127.2 191.4 128.3 197.2 127.4 198.5 126.5 200.3 127.4 205.0 129.1 205.3 129.6 206.4 129.3 208.3 128.8 210.3 128.3 212.5 128.0 213.5 126.8 214.0 122.9 213.7 119.6 215.6 113.0 222.1 110.6 223.3 108.1 225.9 108.2 231.7 107.3 233.4 99.4 231.4 93.9 232.1 90.3 234.9 85.8 236.3 76.6 235.5 67.6 236.5 65.5 237.3 63.1 237.8 61.0 239.3 59.7 241.5 57.6 244.2 54.3 246.4 50.9 248.1 50.1 249.4 48.9 250.2 47.0 249.1 45.5 249.2 43.5 248.5 37.3 247.8 30.3 246.5 27.0 245.2 23.2 244.3 19.2 243.5 15.5 243.3 13.7 242.9 5.0 240.8 0.0 240.7 0.0 130.1Z","c":[69.7,169.3]}},"riverLabels":{"Duna":[245.2,242.8],"Tisza":[347.9,205.5]},"regionLakes":"M192.8 210.1 194.7 210.7 196.5 212.4 197.4 212.2 198.3 212.6 199.1 215.1 198.3 216.1 198.3 217.5 196.5 217.7 195.6 217.8 195.3 218.7 192.8 219.7 192.8 220.9 191.9 219.6 191.0 219.9 189.2 220.9 187.7 222.4 185.5 223.4 184.7 224.2 183.7 225.1 181.9 225.1 181.5 226.0 180.1 226.0 178.2 227.0 176.4 227.7 174.6 228.8 172.8 229.5 172.8 230.5 171.0 230.5 170.2 231.5 168.2 231.5 167.3 232.3 166.6 231.5 164.9 231.5 163.7 230.7 162.7 230.6 162.5 231.5 161.2 231.5 160.7 230.6 160.9 229.7 161.3 227.8 163.7 229.0 164.6 229.2 165.5 228.6 166.0 227.8 167.0 226.0 169.1 226.8 170.0 226.6 171.0 227.1 171.9 226.9 172.3 226.0 173.7 225.8 174.6 225.1 175.5 224.4 176.4 224.8 178.2 222.9 180.1 221.1 181.9 221.4 183.1 220.6 185.5 218.7 185.5 217.5 187.4 217.2 186.6 218.7 186.1 219.6 186.3 220.6 187.4 220.6 188.5 218.7 187.4 218.7 187.4 217.0 187.4 215.6 189.2 216.0 190.5 215.1 191.6 215.1 192.0 213.3 192.8 212.4 193.5 211.4ZM165.5 229.7Z","places":{"Budapest":[262.2,149.4],"Debrecen":[481.8,145.2],"Szeged":[355.7,304.1],"Miskolc":[409.8,72.9],"Pécs":[193.6,326.2],"Győr":[144.2,125.6],"Nyíregyháza":[489.4,91.7],"Kecskemét":[317.3,224.6],"Székesfehérvár":[209.7,188.5],"Szombathely":[56.8,182.9],"Szolnok":[359.2,191.5],"Eger":[375.7,98.4],"Sopron":[53.6,126.3],"Veszprém":[166.3,200.1],"Kaposvár":[156.6,291],"Zalaegerszeg":[75.5,231.4],"Békéscsaba":[436,252.2],"Tatabánya":[208.2,140.5],"Salgótarján":[327,73.5],"Szekszárd":[233.8,292.5],"Kékes":[344.5,102.2],"Tihany":[164.5,222.5],"Esztergom":[236.7,112.3],"Tokaj":[463.3,71.1],"Aggtelek":[386.1,25.7],"Hortobágy":[441.6,138.7],"Kőszeg":[50,163.1],"Őriszentpéter":[40.1,231.5],"Visegrád":[256.3,113.2],"Bugac":[316.5,250.4],"Badacsony":[130.3,237.1],"Hollókő":[309,86.4],"Pannonhalma":[153.1,143],"Villány":[212.4,351.1],"Mohács":[231.9,335.9],"Szentendre":[265.2,127.8],"Gyula":[452.7,255.5],"Ópusztaszer":[351,275.4],"Siófok":[178,223.6],"Keszthely":[110,240.5],"Jászberény":[336.2,149.1],"Gödöllő":[289.9,136.6],"Istállós-kő":[379.2,77.9],"Csóványos":[254.2,93.1],"Írott-kő":[41,167.6],"Pilis":[249.1,125],"Zengő":[203.1,312.9],"Kőris-hegy":[152.5,175.5],"János-hegy":[255.2,146.9],"Mátra":[339.4,103.8],"Bükk":[383.6,77.1],"Börzsöny":[254.5,94.9],"Cserhát":[297,94.9],"Zempléni-hegység":[466.8,37.6],"Bakony":[150.1,181.8],"Vértes":[206.1,159.2],"Gerecse":[218,129],"Budai-hegység":[250.3,142.9],"Mecsek":[190.8,314.3],"Kőszegi-hegység":[46.5,163],"Keszthelyi-hegység":[116.1,229.1],"Velencei-hegység":[226.5,179.3],"Visegrádi-hegység":[257.1,117.7],"Villányi-hegység":[207.8,349.7],"Soproni-hegység":[46.5,129],"Balaton":[152.6,230.4],"Velencei-tó":[223.1,185.5],"Fertő tó":[66.8,127.8],"Tisza-tó":[398.9,134.1],"Nyírség":[513.5,105],"Kiskunság":[301.2,242.8],"Jászság":[339.4,155.4],"Szigetköz":[127.1,105],"Hanság":[105.9,124],"Mezőföld":[224.8,224.2],"Somogyi-dombság":[144.1,276.1],"Zalai-dombság":[76.2,249],"Tolnai-dombság":[220.5,279.8],"Gödöllői-dombság":[292.7,134.1],"Őrség":[33.7,230.4]}};

/* ===== Maps: Hungary with counties, the neighbours, Budapest's Danube bridges; tap-on-map question type ===== */
let _mapN = 0;
function huMap(o = {}) {
  const M = MAPDATA, cid = 'huclip' + (++_mapN); let s = `<defs><clipPath id="${cid}"><path d="${M.outline}"/></clipPath></defs>`;
  for (const [n, c] of Object.entries(M.counties)) s += `<path class="mc${o.hl === n ? ' hl' : ''}" data-a="${n}" d="${c.d}"/>`;
  s += `<path class="mc bp${o.hl === 'Budapest' ? ' hl' : ''}" data-a="Budapest" d="${M.budapest}"/>`;
  for (const [n, d] of Object.entries(M.rivers)) s += `<path class="mr${n === 'Duna' || n === 'Tisza' ? ' big' : ''}${o.hlRiver === n ? ' hl' : ''}" clip-path="url(#${cid})" d="${d}"/>`;
  if (o.rivers !== false) for (const [n, [x, y]] of Object.entries(M.riverLabels)) s += `<text class="mriv" x="${x}" y="${y}">${n}</text>`;
  s += M.lakes.map(l => `<path class="ml" d="${l.d}"/>`).join('');
  if (o.names) for (const [n, c] of Object.entries(M.counties)) s += `<text class="mname" x="${c.c[0]}" y="${c.c[1]}">${n.replace(/-(?=.{6,})/, '-​')}</text>`;
  (o.dots || []).forEach((n, i) => {
    const [x, y] = M.places[n];
    s += `<g class="md${o.mark === n ? ' hl' : ''}" data-a="${n}"><circle class="hit" cx="${x}" cy="${y}" r="20"/><circle class="dot" cx="${x}" cy="${y}" r="6"/>`;
    if (o.labels) s += `<text class="mlab" x="${x + 9}" y="${y - 7}">${o.labels === 'num' ? i + 1 : n}</text>`;
    s += '</g>';
  });
  return `<svg class="vis humap" viewBox="0 0 ${M.W} ${M.H}" width="${M.W}" height="${M.H}" aria-hidden="true">${s}</svg>`;
}
function regionMap(o = {}) {
  const M = MAPDATA, cid = 'huclip' + (++_mapN); let s = `<defs><clipPath id="${cid}"><path d="${M.outline}"/></clipPath></defs>`;
  for (const [n, c] of Object.entries(M.region)) s += `<path class="rc${n === 'Magyarország' ? ' hu' : ''}${o.hl === n ? ' hl' : ''}" data-a="${n}" d="${c.d}"/>`;
  s += `<text class="rname hu" x="${M.region['Magyarország'].c[0]}" y="${M.region['Magyarország'].c[1] + 5}">Magyarország</text>`;
  if (o.names) for (const [n, c] of Object.entries(M.region)) if (n !== 'Magyarország' && NEIGHBOURS.includes(n)) s += `<text class="rname" x="${c.c[0]}" y="${c.c[1]}">${n}</text>`;
  return `<svg class="vis regmap" viewBox="0 0 ${M.W} ${M.H}" width="${M.W}" height="${M.H}" aria-hidden="true">${s}</svg>`;
}
const NEIGHBOURS = ['Ausztria', 'Szlovákia', 'Ukrajna', 'Románia', 'Szerbia', 'Horvátország', 'Szlovénia'];
const mapCentre = (q, a) => q.map === 'region' ? MAPDATA.region[a].c : q.pick === 'dot' ? MAPDATA.places[a] : a === 'Budapest' ? MAPDATA.places.Budapest : MAPDATA.counties[a].c;

/* ---------- Koppints a térképre! ---------- */
UI.map = (q, send) => {
  let sel = null, locked = false;
  const fig = h('div', { class: 'mapfig' + (q.map === 'region' ? ' reg' : ''), html: q.map === 'region' ? regionMap() : huMap({ dots: q.dots }) });
  const sv = fig.querySelector('svg');
  const items = [...sv.querySelectorAll(q.pick === 'dot' ? '.md' : q.map === 'region' ? '.rc:not(.hu)' : '.mc')];
  if (q.map === 'region') sv.querySelectorAll('.rc:not(.hu)').forEach(el => { if (!NEIGHBOURS.includes(el.dataset.a)) el.classList.add('far'); });
  const sb = h('button', { class: 'btn primary', disabled: true, onclick: () => send(sel) }, 'Kész');
  const choose = a => { if (locked) return; sel = a; items.forEach(el => el.classList.toggle('sel', el.dataset.a === a)); sb.disabled = false; };
  items.forEach(el => {
    el.classList.add('tap'); el.setAttribute('tabindex', '0'); el.setAttribute('role', 'button');
    el.addEventListener('click', () => choose(el.dataset.a));
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(el.dataset.a); } });
  });
  const tag = (a, cls) => {
    const [x, y] = mapCentre(q, a), t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    t.setAttribute('x', x); t.setAttribute('y', q.pick === 'dot' ? y - 12 : y + 5); t.setAttribute('class', 'mtag ' + cls); t.textContent = a; sv.append(t);
  };
  const el = a => items.find(x => x.dataset.a === a);
  return {
    el: h('div', { class: 'mapwrap' }, h('p', { class: 'mute ihelp' }, q.pick === 'dot' ? 'Koppints a megfelelő pontra, aztán nyomd meg a Kész gombot.' : 'Koppints a térképen a helyes területre, aztán nyomd meg a Kész gombot.'), fig), submitBtn: sb,
    wrong(r) { const w = el(r); if (w) { w.classList.remove('sel'); w.classList.add('was-wrong'); } sel = null; sb.disabled = true; },
    lock(r, ok) {
      locked = true; items.forEach(x => { x.classList.remove('sel', 'tap'); x.removeAttribute('tabindex'); });
      const a = el(q.answer); if (a) a.classList.add('right');
      if (!ok && r && r !== q.answer && el(r)) { el(r).classList.add('wrong'); tag(r, 'bad'); }
      tag(q.answer, 'good');
    },
    done() { sb.remove(); }
  };
};
UI.map.judge = (q, r) => r === q.answer;
function mapQ(prompt, answer, o = {}) {
  return { type: 'map', map: o.map || 'hu', pick: o.pick || 'area', dots: o.dots, prompt, answer, answerText: answer, hint: o.hint, speak: o.speak };
}

/* ---------- Budapest's Danube bridges (schematic, north at the top) ---------- */
const BRIDGES = [
  { n: 'Megyeri híd', y: 30, c: '#495057' }, { n: 'Árpád híd', y: 84, c: '#495057' }, { n: 'Margit híd', y: 132, c: '#a0742b' }, { n: 'Lánchíd', y: 174, c: '#6c757d' },
  { n: 'Erzsébet híd', y: 208, c: '#f8f9fa' }, { n: 'Szabadság híd', y: 240, c: '#2f9e44' }, { n: 'Petőfi híd', y: 272, c: '#495057' }, { n: 'Rákóczi híd', y: 304, c: '#495057' }
];
const dcx = y => 132 + 14 * Math.sin((y - 20) / 55);
function danubeSvg(o = {}) {
  const ys = []; for (let y = 0; y <= 340; y += 10) ys.push(y);
  const L = ys.map(y => `${(dcx(y) - 22).toFixed(1)} ${y}`), R = ys.map(y => `${(dcx(y) + 22).toFixed(1)} ${y}`).reverse();
  let s = `<rect x="0" y="0" width="260" height="340" class="f-soft"/>`;
  s += `<path d="M${L.join(' L')} L${R.join(' L')} Z" fill="#74c0fc" stroke="#1c7ed6" stroke-width="2"/>`;
  const mx = dcx(108);
  s += `<ellipse cx="${mx.toFixed(1)}" cy="108" rx="8" ry="21" fill="#8ce99a" stroke="#2b8a3e" stroke-width="1.5"/>`;
  s += `<path d="M${(dcx(340) - 9).toFixed(1)} 340 Q${dcx(322).toFixed(1)} 314 ${(dcx(340) + 9).toFixed(1)} 340Z" fill="#8ce99a" stroke="#2b8a3e" stroke-width="1.5"/>`;
  BRIDGES.forEach((b, i) => {
    const x1 = dcx(b.y) - 30, x2 = dcx(b.y) + 30, hl = o.hl === i, st = hl ? '#e03131' : b.c, w = hl ? 9 : 6;
    const path = b.n === 'Margit híd' ? `M${x1.toFixed(1)} ${b.y + 4} L${dcx(b.y - 3).toFixed(1)} ${b.y - 3} L${x2.toFixed(1)} ${b.y + 4}` : `M${x1.toFixed(1)} ${b.y} L${x2.toFixed(1)} ${b.y}`;
    if (hl) s += `<path d="${path}" fill="none" stroke="#ffd43b" stroke-width="16" stroke-linecap="round" opacity=".8"/>`;
    s += `<path d="${path}" fill="none" stroke="#1d2742" stroke-width="${w + 3}" stroke-linecap="round"/><path d="${path}" fill="none" stroke="${st}" stroke-width="${w}" stroke-linecap="round"/>`;
    if (b.n === 'Lánchíd') [-11, 11].forEach(d => { s += `<rect x="${(dcx(b.y) + d - 4).toFixed(1)}" y="${b.y - 10}" width="8" height="20" rx="1.5" fill="#ced4da" stroke="#1d2742" stroke-width="1.5"/>`; });
    if (b.n === 'Megyeri híd') s += `<path d="M${dcx(b.y).toFixed(1)} ${b.y - 16} L${dcx(b.y).toFixed(1)} ${b.y} M${dcx(b.y).toFixed(1)} ${b.y - 16} L${(dcx(b.y) - 24).toFixed(1)} ${b.y} M${dcx(b.y).toFixed(1)} ${b.y - 16} L${(dcx(b.y) + 24).toFixed(1)} ${b.y}" stroke="#1d2742" stroke-width="1.5" fill="none"/>`;
    if (o.names) s += `<text x="${(x2 + 8).toFixed(1)}" y="${b.y + 4}" font-size="11" class="f-ink">${b.n}</text>`;
  });
  s += `<text x="34" y="190" font-size="20" class="f-ink" text-anchor="middle">Buda</text><text x="${o.names ? 240 : 228}" y="${o.names ? 330 : 190}" font-size="20" class="f-ink" text-anchor="middle">Pest</text>`;
  s += `<text x="20" y="24" font-size="13" class="f-ink">É ▲</text>`;
  if (!o.names) s += `<text x="${(mx + 13).toFixed(1)}" y="112" font-size="10" class="f-ink">Margit-sziget</text><text x="${(dcx(330) + 14).toFixed(1)}" y="334" font-size="10" class="f-ink">Csepel-sziget</text>`;
  return svg(260, 340, s, 'danube');
}

// questions keep only a short reference to a map; it is drawn when shown (keeps saved mistakes small)
const mapRef = (o, region) => `<i data-map="${encodeURIComponent(JSON.stringify({ ...o, region: !!region }))}"></i>`;
const expandVis = v => String(v || '').replace(/<i data-map="([^"]*)"><\/i>/g, (_, j) => { const o = JSON.parse(decodeURIComponent(j)); return o.region ? regionMap(o) : huMap(o); });

/* ===== Kísérletező: predict → try → observe mini-lab ===== */
// q = { type:'lab', lab:'heat'|'float'|'dissolve', prompt, options, answer, ...lab params }
const LAB = {};

/* ---------- 1. Melegítés, hűtés: ice, water, steam ---------- */
function beakerSvg(t, mode) {
  const st = t < 0 ? 'solid' : t === 0 ? 'mix' : t < 100 ? 'liquid' : 'boil';
  let s = '';
  const flame = t > 20 ? Math.min(1, (t - 20) / 80) : 0;
  s += `<rect x="40" y="226" width="140" height="10" rx="3" fill="#868e96"/>`;
  if (flame > 0) s += `<path d="M110 ${224 - 26 * flame} C${100 - 8 * flame} ${218 - 10 * flame} 100 224 110 224 C120 224 ${120 + 8 * flame} ${218 - 10 * flame} 110 ${224 - 26 * flame}Z" fill="#ff922b"/><path d="M110 ${224 - 14 * flame} C105 220 105 224 110 224 C115 224 115 220 110 ${224 - 14 * flame}Z" fill="#ffd43b"/>`;
  if (t < -2) for (let k = 0; k < 3; k++) s += `<text x="${52 + k * 50}" y="246" font-size="13" fill="#1c7ed6">❄</text>`;
  const top = 70, bot = 196, lvl = 110;
  if (st === 'solid' && mode !== 'melt') s += `<rect x="64" y="${lvl}" width="92" height="${bot - lvl}" fill="#e7f5ff" stroke="#74c0fc" stroke-width="2"/><path d="M76 124 l10 10 M120 150 l14 -8 M90 172 l12 6 M132 182 l-8 -10" stroke="#a5d8ff" stroke-width="2"/>`;
  else if (st === 'solid') [[72, 160], [112, 166], [92, 132]].forEach(([x, y]) => { s += `<rect x="${x}" y="${y}" width="30" height="30" rx="5" fill="#e7f5ff" stroke="#74c0fc" stroke-width="2.5"/><path d="M${x + 6} ${y + 7} l8 0" stroke="#fff" stroke-width="3"/>`; });
  else {
    s += `<rect x="64" y="${lvl}" width="92" height="${bot - lvl}" fill="#74c0fc" opacity=".85"/><path d="M64 ${lvl} q12 -4 23 0 t23 0 t23 0 t23 0" fill="none" stroke="#1c7ed6" stroke-width="2"/>`;
    if (st === 'mix') [[76, 112], [118, 114]].forEach(([x, y]) => { s += `<rect x="${x}" y="${y}" width="22" height="18" rx="5" fill="#e7f5ff" stroke="#74c0fc" stroke-width="2"/>`; });
    if (st === 'boil') {
      [[80, 180, 5], [104, 160, 4], [130, 176, 6], [118, 136, 4], [90, 146, 3], [140, 150, 4]].forEach(([x, y, r]) => { s += `<circle class="bub" cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".85"/>`; });
      [[86, 0], [110, 1], [134, 2]].forEach(([x, i]) => { s += `<path class="steam s${i}" d="M${x} 96 q-10 -14 0 -28 q10 -14 0 -28" fill="none" stroke="#adb5bd" stroke-width="5" stroke-linecap="round" opacity=".8"/>`; });
    }
  }
  s += `<path d="M60 ${top} L60 ${bot + 4} Q60 ${bot + 12} 68 ${bot + 12} L152 ${bot + 12} Q160 ${bot + 12} 160 ${bot + 4} L160 ${top}" fill="none" stroke="#1d2742" stroke-width="3"/><line x1="56" y1="${top}" x2="64" y2="${top}" stroke="#1d2742" stroke-width="3"/><line x1="156" y1="${top}" x2="164" y2="${top}" stroke="#1d2742" stroke-width="3"/>`;
  s += `<rect x="170" y="8" width="44" height="26" rx="8" fill="${t < 0 ? '#d0ebff' : t >= 100 ? '#ffe3e3' : '#fff3bf'}" stroke="#1d2742" stroke-width="2"/><text x="192" y="27" font-size="15" text-anchor="middle" font-weight="700" fill="#1d2742">${String(t).replace('-', '−')}°</text>`;
  return svg(220, 250, s, 'labfig');
}
const HEAT = {
  melt: { start: -15, prompt: 'Mi lesz a jégkockákkal, ha 0 °C fölé melegíted őket?', answer: 'elolvadnak, víz lesz belőlük', wrongs: ['még keményebbek lesznek', 'gőzzé válnak, eltűnnek', 'semmi sem történik velük'], seen: t => t >= 3, obs: 'A jég elolvadt, víz lett belőle. A jég 0 °C-on olvad.', help: 'Húzd a csúszkát jobbra, hogy melegítsd a jeget!' },
  boil: { start: 20, prompt: 'Mi történik a vízzel, ha 100 °C-ra melegíted?', answer: 'forrni kezd, és gőz lesz belőle', wrongs: ['megfagy', 'jéggé válik', 'semmi, csak meleg lesz'], seen: t => t >= 100, obs: 'A víz forr: buborékok szállnak fel, és gőz lesz belőle. A víz 100 °C-on forr.', help: 'Húzd a csúszkát egészen 100 fokig!' },
  freeze: { start: 20, prompt: 'Mi lesz a vízzel, ha 0 °C alá hűtöd?', answer: 'megfagy, jég lesz belőle', wrongs: ['felforr', 'gőzzé válik', 'semmi sem történik vele'], seen: t => t <= -3, obs: 'A víz megfagyott, jég lett belőle. A víz 0 °C-on fagy meg.', help: 'Húzd a csúszkát balra, hogy lehűtsd a vizet!' }
};
LAB.heat = (q, onSeen) => {
  const H = HEAT[q.mode]; let t = H.start, fired = false;
  const fig = h('div', { class: 'labstage' });
  const rng = h('input', { type: 'range', min: -20, max: 110, step: 1, value: t, class: 'labrange', 'aria-label': 'Hőmérséklet' });
  const draw = () => { fig.innerHTML = beakerSvg(t, q.mode); if (!fired && H.seen(t)) { fired = true; onSeen(H.obs); } };
  rng.addEventListener('input', () => { t = +rng.value; draw(); });
  const step = d => { t = Math.max(-20, Math.min(110, t + d)); rng.value = t; draw(); };
  const ctl = h('div', { class: 'labctl' }, h('button', { class: 'btn small', onclick: () => step(-10) }, '❄️ Hűtés'), rng, h('button', { class: 'btn small', onclick: () => step(10) }, '🔥 Melegítés'));
  draw();
  return { el: h('div', { class: 'labexp' }, fig, ctl, h('p', { class: 'mute ihelp' }, H.help)), stop() { ctl.querySelectorAll('button,input').forEach(b => b.disabled = true); } };
};

/* ---------- 2. Úszik vagy elsüllyed? ---------- */
const FLOAT = [['fadarab', '🪵', 1], ['alma', '🍎', 1], ['jégkocka', '🧊', 1], ['műanyag labda', '🏐', 1], ['falevél', '🍂', 1], ['gyertya', '🕯️', 1], ['parafa dugó', '<span class="cork"></span>', 1],
  ['vascsavar', '🔩', 0], ['kő', '🪨', 0], ['pénzérme', '🪙', 0], ['kulcs', '🔑', 0], ['üveggolyó', '<span class="marble"></span>', 0], ['kanál', '🥄', 0],
  ['szivacs', '🧽', 1], ['banán', '🍌', 1], ['narancs', '🍊', 1], ['citrom', '🍋', 1], ['faceruza', '✏️', 1],
  ['krumpli', '🥔', 0], ['kalapács', '🔨', 0], ['olló', '✂️', 0], ['villa', '🍴', 0]];
LAB.float = (q, onSeen) => {
  const [name, em, fl] = FLOAT.find(f => f[0] === q.item);
  const obj = h('div', { class: 'fobj', html: em });
  const tank = h('div', { class: 'tank' }, h('div', { class: 'water' }), obj);
  const go = h('button', { class: 'btn primary small', onclick: () => { go.disabled = true; obj.classList.add(fl ? 'floats' : 'sinks'); setTimeout(() => onSeen(fl ? `${capW(artOf(name))} ${name} úszik a víz tetején, mert könnyebb, mint ugyanannyi víz.` : `${capW(artOf(name))} ${name} lesüllyedt a víz aljára, mert nehezebb, mint ugyanannyi víz.`), 1100); } }, '💧 Tedd a vízbe!');
  return { el: h('div', { class: 'labexp' }, tank, go), stop() { go.disabled = true; } };
};
const capW = s => s[0].toUpperCase() + s.slice(1);

/* ---------- 3. Oldódás: mi lesz vele a vízben? ---------- */
const DISSOLVE = { 'cukor': 'sol', 'só': 'sol', 'homok': 'sink', 'kavics': 'sink', 'olaj': 'top' };
const INSTR = { 'cukor': 'cukorral', 'só': 'sóval', 'homok': 'homokkal', 'kavics': 'kaviccsal', 'olaj': 'olajjal' };
const DIS_TXT = { sol: 'feloldódik, eltűnik a vízben', sink: 'leülepszik a pohár aljára', top: 'a víz tetején marad' };
const DIS_OBS = { sol: 'feloldódott: a szemcsék eltűntek, de a víz íze megváltozott.', sink: 'nem oldódott fel: leülepedett a pohár aljára.', top: 'nem keveredett el a vízzel: a víz tetején maradt, mert könnyebb a víznél.' };
function glassSvg(kind, stir) {
  let s = `<rect x="58" y="60" width="104" height="150" fill="#e7f5ff"/><rect x="58" y="96" width="104" height="114" fill="#a5d8ff" opacity=".8"/>`;
  const r = (k, m) => (Math.sin(k * 12.9898 + m * 78.233) * 43758.5453) % 1, ab = v => Math.abs(v);
  const n = 26;
  for (let k = 0; k < n; k++) {
    if (kind === 'sol') { if (k >= n * (1 - stir / 3)) continue; const x = 64 + ab(r(k, 1)) * 92, y = stir ? 104 + ab(r(k, 2 + stir)) * 98 : 200 + ab(r(k, 2)) * 8; s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="4" height="4" fill="#fff" stroke="#adb5bd" stroke-width=".6"/>`; }
    else if (kind === 'sink') { const swirl = stir > 0 && stir < 3, x = 64 + ab(r(k, 1)) * 92, y = swirl ? 104 + ab(r(k, 2 + stir)) * 98 : 198 + ab(r(k, 2)) * 9; s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="#c9a66b" stroke="#8d6e3f" stroke-width=".6"/>`; }
    else if (k < 9) { const x = 66 + ab(r(k, 1)) * 86, y = stir > 0 && stir < 3 ? 110 + ab(r(k, 2 + stir)) * 80 : 99 + ab(r(k, 2)) * 4; s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${stir >= 3 ? 9 : 6}" ry="3.5" fill="#ffd43b" stroke="#e67700" stroke-width=".8"/>`; }
  }
  if (stir > 0 && stir < 3) s += `<path d="M90 70 L128 200" stroke="#868e96" stroke-width="6" stroke-linecap="round"/><ellipse cx="128" cy="200" rx="8" ry="5" fill="#868e96"/>`;
  s += `<path d="M54 52 L58 214 Q58 222 66 222 L154 222 Q162 222 162 214 L166 52" fill="none" stroke="#1d2742" stroke-width="3"/>`;
  return svg(220, 236, s, 'labfig');
}
LAB.dissolve = (q, onSeen) => {
  const kind = DISSOLVE[q.item]; let stir = 0;
  const fig = h('div', { class: 'labstage', html: glassSvg(kind, 0) });
  const btn = h('button', { class: 'btn primary small', onclick: () => { stir++; fig.innerHTML = glassSvg(kind, stir); btn.textContent = stir < 3 ? `🥄 Keverd tovább! (${3 - stir})` : '✔ Megkeverted'; if (stir >= 3) { btn.disabled = true; onSeen(`${capW(artOf(q.item))} ${q.item} ${DIS_OBS[kind]}`); } } }, '🥄 Keverd meg! (3)');
  return { el: h('div', { class: 'labexp' }, fig, btn, h('p', { class: 'mute ihelp' }, `${q.item === 'olaj' ? 'Beleöntöttük' : 'Beleszórtuk'} ${artOf(q.item)} ${accWord(q.item)} a vízbe. Keverd meg háromszor!`)), stop() { btn.disabled = true; } };
};
const accWord = w => ({ cukor: 'cukrot', 'só': 'sót', homok: 'homokot', kavics: 'kavicsot', olaj: 'olajat' })[w] || w;

/* ---------- the question type ---------- */
UI.lab = (q, send) => {
  let pred = null, obs = null, locked = false;
  const btns = q.options.map(o => h('button', { class: 'opt', onclick: () => { if (locked || o.value === pred || btns.find(b => b._v === o.value).classList.contains('wrong')) return; pred = o.value; draw(); } }, h('span', { html: o.html })));
  btns.forEach((b, i) => { b._v = q.options[i].value; });
  const stage = h('div', { class: 'labstep2 off' }, h('h3', { class: 'labh' }, '2. Próbáld ki!'));
  const obsEl = h('div', { class: 'labobs', hidden: true });
  const sb = h('button', { class: 'btn primary', disabled: true, onclick: () => send(pred) }, 'Ellenőrzés');
  const exp = LAB[q.lab](q, text => { obs = text; obsEl.hidden = false; obsEl.replaceChildren(h('b', null, '3. Megfigyelés: '), text); if (autoRead() && canSpeak()) speak(text); draw(); });
  stage.append(exp.el, obsEl);
  function draw() {
    btns.forEach(b => { b.classList.toggle('sel', b._v === pred); b.setAttribute('aria-pressed', String(b._v === pred)); });
    stage.classList.toggle('off', !pred && !obs);
    sb.disabled = !(pred && obs);
  }
  draw();
  return {
    el: h('div', { class: 'labwrap' }, h('h3', { class: 'labh' }, '1. Mit gondolsz? Válassz!'), h('div', { class: 'opts long labopts' }, btns), stage), submitBtn: sb,
    wrong(v) { const b = btns.find(x => x._v === v); if (b) { b.classList.remove('sel'); b.classList.add('wrong'); b.disabled = true; } pred = null; draw(); },
    lock(v, ok) { locked = true; exp.stop(); btns.forEach(b => { b.disabled = true; b.classList.remove('sel'); if (b._v === q.answer) b.classList.add('right'); else if (b._v === v && !ok) b.classList.add('wrong'); }); },
    done() { sb.remove(); }
  };
};
UI.lab.judge = (q, r) => r === q.answer;

/* ---------- generators ---------- */
const labQ = (lab, prompt, answer, wrongs, extra) => ({ type: 'lab', lab, prompt: '🧪 ' + prompt, answer, options: shuffle([answer, ...wrongs]).map(v => ({ value: v, html: v })), answerText: answer, ...extra });
const heatLab = L => { const m = L === 1 ? 'melt' : L === 2 ? pick(['melt', 'freeze']) : pick(['boil', 'freeze', 'melt']), H = HEAT[m]; return labQ('heat', H.prompt, H.answer, H.wrongs, { mode: m, hint: 'A víz 0 °C-on fagy meg, és a jég 0 °C-on olvad el. 100 °C-on a víz forr.', explain: H.obs }); };
const floatLab = L => { const pool = L === 1 ? FLOAT.filter(f => ['fadarab', 'alma', 'kő', 'vascsavar', 'pénzérme', 'műanyag labda', 'kulcs', 'jégkocka', 'narancs', 'faceruza', 'krumpli', 'olló'].includes(f[0])) : FLOAT; const [n, , fl] = pick(pool); return labQ('float', `Úszik vagy elsüllyed ${artOf(n)} <b>${n}</b>, ha vízbe teszed?`, fl ? 'úszik a víz tetején' : 'elsüllyed', [fl ? 'elsüllyed' : 'úszik a víz tetején'], { item: n, hint: 'Ami könnyebb, mint ugyanannyi víz, az úszik. A fa, a jég és a legtöbb műanyag úszik; a fémek és a kövek elsüllyednek.' }); };
const dissolveLab = L => { const it = pick(L === 1 ? ['cukor', 'homok', 'só'] : Object.keys(DISSOLVE)), k = DISSOLVE[it]; return labQ('dissolve', `Mi történik ${artOf(it)} <b>${INSTR[it]}</b>, ha ${it === 'olaj' ? 'vízbe öntöd' : 'vízbe szórod'} és megkevered?`, DIS_TXT[k], Object.values(DIS_TXT).filter(x => x !== DIS_TXT[k]), { item: it, hint: 'A cukor és a só feloldódik a vízben. A homok és a kavics leülepszik. Az olaj a víz tetején marad.' }); };
const LAB_GENS = { heat: heatLab, float: floatLab, dissolve: dissolveLab };

/* ===== Matematika 1 (számkör 20, 100) ===== */
const COUNT_EM = [['🍎', 'alma'], ['🐟', 'hal'], ['⭐', 'csillag'], ['🎈', 'lufi'], ['🚗', 'autó'], ['🐞', 'katica'], ['🌸', 'virág'], ['🍐', 'körte'], ['⚽', 'labda'], ['🐥', 'csibe'], ['🍓', 'eper'], ['🦋', 'pillangó']];
const SHAPE_RID = [['Három oldala és három csúcsa van.', 'háromszög', 1], ['Négy egyforma hosszú oldala van, és minden sarka derékszög.', 'négyzet', 1], ['Kerek, nincs se oldala, se csúcsa.', 'kör', 1],
  ['Négy oldala van: két hosszabb és két rövidebb, a szemközti oldalai egyformák.', 'téglalap', 1], ['Öt oldala és öt csúcsa van.', 'ötszög', 2], ['Hat oldala van, olyan, mint egy méhsejt.', 'hatszög', 3]];
const SHAPE_OBJ = [['egy pénzérme', 'kör', 1], ['az ablaküveg', 'téglalap', 1], ['a dobókocka egy lapja', 'négyzet', 1], ['a figyelmeztető közlekedési tábla', 'háromszög', 1], ['az óra számlapja', 'kör', 1],
  ['egy füzetlap', 'téglalap', 1], ['a sakktábla egy mezője', 'négyzet', 1], ['a tányér', 'kör', 1], ['az ajtó', 'téglalap', 1], ['a kockacukor egy lapja', 'négyzet', 2], ['a sátor bejárata', 'háromszög', 2], ['egy méhsejt', 'hatszög', 3], ['a focilabda fekete foltja', 'ötszög', 3]];
const SHAPE_DAT = { 'háromszög': ['háromszögnek', 3], 'négyzet': ['négyzetnek', 4], 'téglalap': ['téglalapnak', 4], 'ötszög': ['ötszögnek', 5], 'hatszög': ['hatszögnek', 6] };
const M1 = {
  count(L) {
    const n = L === 1 ? ri(1, 10) : L === 2 ? ri(5, 15) : ri(11, 20), r = Math.random();
    const hint = 'Számold meg egyesével. A tízes keretben egy sor 5 pötty, és 10 pötty tölt meg egy keretet. A képeken ötösével vannak a sorok.';
    if (r < .45) { const [e, nm] = pick(COUNT_EM); return mcq(`Hány ${nm} van a képen?`, n, near(n, 3, 1, 20), { visual: `<div class="cnt-em">${Array.from({ length: n }, () => `<span>${e}</span>`).join('')}</div>`, hint }); }
    return mcq('Hány pötty van a képen?', n, near(n, 3, 1, 20), { visual: L === 1 && n <= 6 && r < .75 ? diceSvg(n) : frames([[n, 'f-blue']]), hint });
  },
  add(L) {
    let a, b;
    if (L === 1) { a = ri(1, 9); b = ri(1, 10 - a); }
    else if (L === 2) { const u = ri(0, 8); a = 10 + u; b = ri(1, 9 - u); if (Math.random() < .5) [a, b] = [b, a]; }
    else { a = ri(6, 9); b = ri(11 - a, 9); if (Math.random() < .5) [a, b] = [b, a]; }
    const big = Math.max(a, b), small = Math.min(a, b);
    const hint = L === 3 ? `Egészítsd ki tízre: ${big} + ${10 - big} = 10, és még ${small - (10 - big)} marad. Így 10 + ${small - (10 - big)}.` : 'Rakd össze a két csoportot, és számold meg, hány pötty lett.';
    return { type: 'input', prompt: `${a} + ${b} = <span class="blank">?</span>`, answer: a + b, hint, visual: L <= 2 ? frames([[a, 'f-blue'], [b, 'f-red']]) : '' };
  },
  sub(L) {
    let a, b;
    if (L === 1) { a = ri(2, 10); b = ri(1, a - 1); }
    else if (L === 2) { a = ri(12, 19); b = ri(1, a - 10); }
    else { a = ri(12, 18); b = ri(a - 10 + 1, 9); }
    const hint = L === 3 ? `Előbb vegyél el ${accN(a - 10)}, hogy 10 maradjon, aztán még ${accN(b - (a - 10))}: 10 − ${b - (a - 10)}.` : 'Képzeld el a pöttyöket, és vegyél el belőlük annyit, amennyit a feladat kér.';
    return { type: 'input', prompt: `${a} − ${b} = <span class="blank">?</span>`, answer: a - b, hint, visual: L <= 2 ? frames([[a, 'f-blue']]) : '' };
  },
  split(L) {
    if (L === 1) { const t = ri(3, 10), a = ri(1, t - 1); return { type: 'input', prompt: `${t} = ${a} + <span class="blank">?</span>`, answer: t - a, hint: `Mennyit kell ${hozN(a)} adni, hogy ${t} legyen?`, visual: frames([[a, 'f-blue'], [t - a, 'f-red']]).replace(/class="f-red"/g, 'class="f-none s-red" stroke-width="3"') }; }
    if (L === 2) { const t = pick([10, 20]), a = ri(1, t - 1); return pick([{ type: 'input', prompt: `${a} + <span class="blank">?</span> = ${t}`, answer: t - a }, { type: 'input', prompt: `<span class="blank">?</span> + ${a} = ${t}`, answer: t - a }]); }
    const t = ri(11, 20), a = ri(2, t - 2); return { type: 'input', prompt: pick([`${t} = ${a} + <span class="blank">?</span>`, `${t} − ${a} = <span class="blank">?</span>`, `<span class="blank">?</span> + ${a} = ${t}`]), answer: t - a, hint: 'Gondold végig: melyik számot kell hozzáadni, vagy mennyi marad, ha elveszel?' };
  },
  rel(L) {
    let l, r, lv, rv;
    if (L === 1) { lv = ri(0, 10); rv = Math.random() < .2 ? lv : ri(0, 10); l = lv; r = rv; }
    else if (L === 2) { lv = ri(0, 20); rv = Math.random() < .2 ? lv : ri(0, 20); l = lv; r = rv; }
    else {
      const a = ri(1, 9), b = ri(1, 10); lv = a + b; l = `${a} + ${b}`;
      if (Math.random() < .35) { const c = ri(1, lv - 1); r = `${c} + ${lv - c}`; rv = lv; }
      else { rv = ri(2, 19); r = Math.random() < .5 ? rv : `${rv - 1} + 1`; }
    }
    const ans = lv < rv ? '<' : lv > rv ? '>' : '=';
    return mcq(`${l} <span class="blank">?</span> ${r}`, ans, ['<', '=', '>'], { speak: `Melyik jel illik ide: ${plainSpeech(String(l), true)} kérdőjel ${plainSpeech(String(r), true)}?`, fmt: v => ({ '<': '&lt;', '>': '&gt;', '=': '=' })[v], hint: 'Előbb számold ki mindkét oldalt. A nyitott oldal a nagyobb szám felé néz: 3 < 7.' });
  },
  neigh(L) {
    if (L === 1) {
      const t = pick(['after', 'before', 'between']);
      if (t === 'after') { const n = ri(1, 18); return { type: 'input', prompt: `Melyik szám jön ${n} után?`, answer: n + 1, hint: `Számolj tovább eggyel: ${n}, …` }; }
      if (t === 'before') { const n = ri(2, 19); return { type: 'input', prompt: `Melyik szám van ${n} előtt?`, answer: n - 1, hint: 'Számolj visszafelé eggyel!' }; }
      const n = ri(1, 17); return { type: 'input', prompt: `Melyik szám van ${n} és ${n + 2} között?`, answer: n + 1, hint: `Az a szám, amelyik ${n} után jön.` };
    }
    if (L === 2) { const a = ri(0, 12), d = ri(3, 8); return { type: 'input', prompt: `Hány egész szám van ${a} és ${a + d} között?`, answer: d - 1, hint: `Számold végig: ${a + 1}, ${a + 2}, … ${azN(a + d)} ${a + d} előttiig.` }; }
    const n = ri(1, 19), k = pick([1, 2]), ans = `${n - k < 0 ? 0 : n - k} és ${n + k}`;
    if (n - k < 0 || n + k > 20) return M1.neigh(3);
    return mcq(`Melyik két szám van ${k === 1 ? 'közvetlenül' : '2-vel'} ${azN(n)} ${n} előtt és után?`, ans, [`${n - k + 1} és ${n + k + 1}`, `${n - k - 1 < 0 ? n + 1 : n - k - 1} és ${n + k - 1}`, `${n} és ${n + k}`].filter((x, i, a) => x !== ans && a.indexOf(x) === i), { fmt: v => v, hint: k === 1 ? 'Számszomszédok: az eggyel kisebb és az eggyel nagyobb szám.' : 'Lépj 2-t visszafelé és 2-t előre a számegyenesen!' });
  },
  seq(L) {
    let step, start, len = 5;
    if (L === 1) { step = pick([1, 1, -1]); start = step > 0 ? ri(1, 12) : ri(8, 20); }
    else if (L === 2) { step = pick([2, 2, 5]); start = step === 5 ? 0 : ri(0, 12); }
    else { step = pick([-2, -3, 3, 4]); start = step < 0 ? ri(4 * -step, 20) : ri(0, 20 - 4 * step); }
    const seq = Array.from({ length: len }, (_, i) => start + i * step);
    const hide = L === 3 ? ri(1, 3) : ri(2, 4);
    const txt = seq.map((v, i) => i === hide ? '<span class="blank">?</span>' : v).join(', ');
    return { type: 'input', prompt: `Folytasd a sort!<br>${txt}`, answer: seq[hide], hint: `Nézd meg, mennyivel ${step > 0 ? 'nő' : 'csökken'} a szám két szomszédos tag között.` };
  },
  shape(L) {
    const r = Math.random(), lv = x => x[2] <= L;
    if (r < .22) { const [d, a] = pick(SHAPE_RID.filter(lv)); return mcq(`Melyik alakzatra igaz?<br><b>${d}</b>`, a, shuffle(SHAPE_RID.filter(lv).map(x => x[1]).filter(x => x !== a)).slice(0, 3), { fmt: v => v, hint: 'Számold meg az oldalakat és a csúcsokat. A körnek nincs sarka.' }); }
    if (r < .42) { const [o, a] = pick(SHAPE_OBJ.filter(lv)), names = [...new Set(SHAPE_RID.filter(lv).map(x => x[1]))]; return mcq(`Milyen alakú ${o}?`, a, shuffle(names.filter(x => x !== a)).slice(0, 3), { fmt: v => v, hint: 'Képzeld el a tárgyat, és nézd meg, hány oldala és sarka van.' }); }
    if (L > 1 && r < .6) { const nm = pick(Object.keys(SHAPE_DAT).filter(x => L === 3 || x !== 'hatszög')), ask = pick(['oldala', 'csúcsa']); return { type: 'input', prompt: `Hány ${ask} van ${artOf(nm)} <b>${SHAPE_DAT[nm][0]}</b>?`, answer: SHAPE_DAT[nm][1], hint: 'A sokszögnek ugyanannyi csúcsa van, mint oldala.' }; }
    const pool = L === 1 ? ['háromszög', 'négyzet', 'kör', 'téglalap'] : L === 2 ? ['háromszög', 'négyzet', 'kör', 'téglalap', 'ötszög'] : ['háromszög', 'négyzet', 'kör', 'téglalap', 'ötszög', 'hatszög'];
    const name = pick(pool), rot = L === 1 ? 0 : pick([0, 0, 15, 30, 45]);
    return mcq('Milyen alakzat ez?', name, shuffle(pool.filter(x => x !== name)).slice(0, 3), { visual: SHAPES[name](rot), fmt: v => v, hint: 'Számold meg az oldalakat és a csúcsokat. A körnek nincs sarka.' });
  },
  clock(L) {
    const hh = ri(1, 12), mm = L === 1 ? 0 : pick([0, 30]), t = (x, y) => `${x}:${String(y).padStart(2, '0')}`, rr = Math.random();
    if (L === 1 && rr < .3) { const d = pick([1, 1, 2]), later = Math.random() < .6, a = later ? (hh + d - 1) % 12 + 1 : (hh - d + 11) % 12 + 1, opts = new Set([t(a, 0)]); while (opts.size < 4) opts.add(t(ri(1, 12), 0)); return { type: 'choice', prompt: later ? `Most ennyi az idő. Hány óra lesz ${d} órával később?` : `Most ennyi az idő. Hány óra volt ${d} órával korábban?`, visual: clockSvg(hh, 0), answer: t(a, 0), options: shuffle([...opts]).map(v => ({ value: v, html: v })), hint: 'Először olvasd le, hány óra van most, aztán számolj tovább vagy vissza a számlapon!' }; }
    if ((L === 3 && rr < .5) || (L === 1 && rr < .55)) {
      const times = new Set([t(hh, mm)]); while (times.size < 3) times.add(t(ri(1, 12), pick([0, 30])));
      const ans = t(hh, mm);
      return { type: 'choice', prompt: `Melyik óra mutatja ezt: <b>${ans}</b>?`, answer: ans, options: shuffle([...times]).map(x => { const [a, b] = x.split(':').map(Number); return { value: x, html: clockSvg(a, b, 120) }; }), answerText: ans, hint: 'A rövid mutató az órát, a hosszú mutató a percet jelzi.' };
    }
    const ans = t(hh, mm), opts = new Set([ans]); while (opts.size < 4) opts.add(t(ri(1, 12), L === 1 ? 0 : pick([0, 30])));
    return { type: 'choice', prompt: 'Hány óra van?', visual: clockSvg(hh, mm), answer: ans, options: shuffle([...opts]).map(v => ({ value: v, html: v })), hint: 'A rövid mutató az órát mutatja. Ha a hosszú mutató a 12-esen áll, pontos óra van; ha a 6-oson, akkor fél.' };
  }
};
PAGES['matek-1'] = {
  id: 'matek-1', title: 'Matematika', grade: 1,
  blurb: 'Számok 20-ig, összeadás és kivonás, alakzatok, óra. Egy kör 10 feladat.',
  topics: [
    { id: 'count', sample: '● ● ●', name: 'Számlálás', desc: 'Hány pötty van? Dobókocka és tízes keret.', gen: M1.count },
    { id: 'add', sample: '7 + 5', name: 'Összeadás', desc: '10-ig, 20-ig, tízesátlépéssel.', gen: M1.add },
    { id: 'sub', sample: '13 − 6', name: 'Kivonás', desc: '10-ig, 20-ig, tízesátlépéssel.', gen: M1.sub },
    { id: 'split', sample: '8 = 3 + ?', name: 'Bontás', desc: 'Mennyi hiányzik? Számok kétfelé bontása.', gen: M1.split },
    { id: 'rel', sample: '6 ? 9', name: 'Kisebb, nagyobb, egyenlő', desc: 'A <, > és = jelek használata.', gen: M1.rel },
    { id: 'neigh', sample: '5 · 6 · 7', name: 'Számszomszédok', desc: 'Előtte, utána, között; tízes szomszédok.', gen: M1.neigh },
    { id: 'seq', sample: '2, 4, 6', name: 'Számsorozatok', desc: 'Folytasd a sort a szabály szerint.', gen: M1.seq },
    { id: 'shape', sample: '△ ▢ ○', name: 'Alakzatok', desc: 'Háromszög, négyzet, téglalap, kör és társaik.', gen: M1.shape },
    { id: 'clock', sample: '3:00', name: 'Az óra', desc: 'Egész és fél órák leolvasása.', gen: M1.clock }
  ]
};

/* ===== Matematika 2 (számkör 100) ===== */
const M2 = {
  place(L) {
    if (L === 1) {
      const t = ri(1, 9), e = ri(0, 9);
      return { type: 'input', prompt: `${t} tízes és ${e} egyes. Melyik szám ez?`, answer: t * 10 + e, visual: blocks(t, e), hint: 'Egy rúd 10, egy kis kocka 1. Számold meg a rudakat (tízesek), aztán a kockákat (egyesek).' };
    }
    if (L === 2) {
      const n = ri(11, 99), ten = Math.random() < .5;
      return { type: 'input', prompt: `Hány ${ten ? 'tízes' : 'egyes'} van ${azN(n)} <b>${n}</b> számban?`, answer: ten ? Math.floor(n / 10) : n % 10, hint: 'A kétjegyű számban az első számjegy a tízesek, a második az egyesek száma.' };
    }
    const set = new Set(); while (set.size < 4) set.add(ri(10, 99));
    const arr = [...set], big = Math.random() < .5, ans = big ? Math.max(...arr) : Math.min(...arr);
    return mcq(`Melyik a ${big ? 'legnagyobb' : 'legkisebb'} szám?`, ans, arr.filter(x => x !== ans), { hint: 'Először a tízeseket hasonlítsd össze. Ha egyformák, az egyesek döntenek.' });
  },
  add(L) {
    let a, b, g = 0;
    if (L === 1) {
      if (Math.random() < .5) { a = ri(1, 8) * 10; b = ri(1, 9 - a / 10) * 10; }
      else do { a = ri(11, 89); b = ri(1, 9); } while ((a % 10) + b >= 10 && g++ < 60);
    } else if (L === 2) {
      if (Math.random() < .5) do { a = ri(11, 89); b = ri(2, 9); } while (((a % 10) + b < 10 || a + b > 100) && g++ < 80);
      else { a = ri(11, 79); b = ri(1, Math.floor((100 - a) / 10)) * 10; }
    } else do { a = ri(15, 79); b = ri(12, 100 - a); } while ((a % 10) + (b % 10) < 10 && g++ < 80);
    const t = b - b % 10;
    return { type: 'input', prompt: `${a} + ${b} = <span class="blank">?</span>`, answer: a + b,
      hint: L === 3 && b % 10 ? `Bontsd a második számot: ${a} + ${t} = ${a + t}, aztán ${a + t} + ${b % 10}.` : 'Előbb a tízeseket add össze, aztán az egyeseket. Ha az egyesek összege 10 vagy több, abból lesz még egy tízes.' };
  },
  sub(L) {
    let a, b, g = 0;
    if (L === 1) {
      if (Math.random() < .5) { a = ri(2, 10) * 10; b = ri(1, a / 10 - 1) * 10; }
      else do { a = ri(12, 99); b = ri(1, 9); } while (b > a % 10 && g++ < 60);
    } else if (L === 2) {
      if (Math.random() < .5) do { a = ri(21, 99); b = ri(2, 9); } while (b <= a % 10 && g++ < 80);
      else { a = ri(31, 99); b = ri(1, Math.floor(a / 10) - 1) * 10; }
    } else do { a = ri(31, 99); b = ri(12, a - 5); } while ((b % 10) <= (a % 10) && g++ < 80);
    const t = b - b % 10;
    return { type: 'input', prompt: `${a} − ${b} = <span class="blank">?</span>`, answer: a - b,
      hint: L === 3 && b % 10 ? `Bontsd a kivonandót: ${a} − ${t} = ${a - t}, aztán ${a - t} − ${b % 10}.` : 'Ha az egyesekből nem tudsz elvenni, bonts fel egy tízest 10 egyesre.' };
  },
  mul(L) {
    const tbl = pick(L === 1 ? [2, 5, 10] : L === 2 ? [3, 4, 2, 5, 10] : [6, 7, 8, 9, 3, 4]), n = ri(1, 10);
    const [a, b] = Math.random() < .3 ? [tbl, n] : [n, tbl];
    const hint = a <= 6 ? `${a} · ${b} = ${Array(a).fill(b).join(' + ')}` : `${a} · ${b} = ${a - 1} · ${b} + ${b} = ${(a - 1) * b} + ${b}`;
    if (L === 3 && Math.random() < .3) return { type: 'input', prompt: `<span class="blank">?</span> · ${b} = ${a * b}`, answer: a, hint: `Mondd végig ${azN(b)} ${esN(b)} szorzótáblát, amíg el nem jutsz ${azN(a * b)} ${a * b}-ig. Hányadik lépésnél tartasz?` };
    return { type: 'input', prompt: `${a} · ${b} = <span class="blank">?</span>`, answer: a * b, hint };
  },
  div(L) {
    const b = pick(L === 1 ? [2, 5, 10] : L === 2 ? [3, 4, 2, 5] : [6, 7, 8, 9, 3, 4]), q = ri(1, 10), n = b * q;
    if (L === 3 && Math.random() < .45) {
      const [txt, hint] = pick([
        [`${n} szem cukrot ${b} gyerek között osztunk el egyenlően. Hány szem jut egy gyereknek?`, 'Egyenlő részekre osztás: oszd el a cukrokat a gyerekek számával.'],
        [`${n} ceruzát ${b} dobozba rakunk, mindegyikbe ugyanannyit. Hány ceruza kerül egy dobozba?`, 'Egyenlő részekre osztás: hány jut egy dobozba?'],
        [`${n} gyerek ${b} fős csapatokba áll. Hány csapat lesz?`, `Bennfoglalás: ${n} : ${b} = ?`]
      ]);
      return { type: 'input', prompt: txt, answer: q, hint, key: 1 };
    }
    return { type: 'input', prompt: `${n} : ${b} = <span class="blank">?</span>`, answer: q, hint: `Gondolj a szorzótáblára: ? · ${b} = ${n}. Melyik szám kerül a kérdőjel helyére?` };
  },
  parity(L) {
    if (L < 3) {
      const n = L === 1 ? ri(1, 20) : ri(21, 100);
      return { type: 'choice', prompt: `Páros vagy páratlan ${azN(n)} <b>${n}</b>?`, answer: n % 2 ? 'páratlan' : 'páros', options: [{ value: 'páros', html: 'páros' }, { value: 'páratlan', html: 'páratlan' }], hint: 'A páros számok 0-ra, 2-re, 4-re, 6-ra vagy 8-ra végződnek. Ezeket kettesével párba lehet állítani.' };
    }
    const even = Math.random() < .5, ans = ri(5, 49) * 2 + (even ? 0 : 1), wr = new Set();
    while (wr.size < 3) wr.add(ri(5, 49) * 2 + (even ? 1 : 0));
    return mcq(`Melyik szám ${even ? 'páros' : 'páratlan'}?`, ans, [...wr], { hint: 'Csak az utolsó számjegyet nézd! Páros: 0, 2, 4, 6, 8. Páratlan: 1, 3, 5, 7, 9.' });
  },
  seq(L) {
    if (L === 3 && Math.random() < .5) {
      const st = ri(2, 9), s0 = ri(1, 30), up = Math.random() < .6;
      const seq = [0, 1, 2, 3].map(i => up ? s0 + i * st : s0 + 3 * st - i * st);
      const sym = up ? '+' : '−', ans = `${sym}${st}`;
      const wr = [`${sym}${st + 1}`, st > 2 ? `${sym}${st - 1}` : `${sym}${st + 2}`, `${up ? '−' : '+'}${st}`];
      return mcq(`Mi a szabály? ${seq.join(', ')}, …`, ans, wr, { fmt: v => v, hint: 'Nézd meg, mennyivel változik a szám két szomszédos tag között, és hogy nő vagy csökken.' });
    }
    const step = L === 1 ? pick([2, 5, 10]) : pick([3, 4, 6, -2, -5, -10]);
    const start = step > 0 ? ri(0, 100 - 4 * step) : ri(-4 * step, 100);
    const seq = [0, 1, 2, 3, 4].map(i => start + i * step), hide = ri(1, 4);
    return { type: 'input', prompt: `Folytasd a sort!<br>${seq.map((v, i) => i === hide ? '<span class="blank">?</span>' : v).join(', ')}`, answer: seq[hide], hint: `Nézd meg, mennyivel ${step > 0 ? 'nő' : 'csökken'} a szám lépésenként.` };
  },
  units(L) {
    if (L === 1) {
      const [txt, ans] = pick([
        ['Egy ceruza hossza körülbelül 15', 'cm'], ['Az ajtó magassága körülbelül 2', 'm'], ['Egy vödörbe körülbelül 10', 'l'],
        ['Egy pohárba körülbelül 2', 'dl'], ['Egy zsák krumpli tömege körülbelül 10', 'kg'], ['A tanterem hossza körülbelül 8', 'm'],
        ['Egy kenyér tömege körülbelül 1', 'kg'], ['Egy radír hossza körülbelül 4', 'cm'], ['Egy fazékba körülbelül 5', 'l'], ['Egy bögrébe körülbelül 3', 'dl'],
        ['A füzet hossza körülbelül 20', 'cm'], ['Egy kádba körülbelül 150', 'l'], ['Egy kistestű kutya tömege körülbelül 8', 'kg'], ['A ház magassága körülbelül 10', 'm'], ['Egy kancsóba körülbelül 1', 'l'],
        ['Egy csészébe körülbelül 2', 'dl'], ['A tanító néni magassága körülbelül 170', 'cm'], ['Egy görögdinnye tömege körülbelül 5', 'kg'], ['Az uszoda hossza 25', 'm'], ['Egy hátizsák tömege körülbelül 4', 'kg'], ['Egy locsolókannába körülbelül 10', 'l'], ['A kisujjad hossza körülbelül 5', 'cm']]);
      const wr = shuffle(['cm', 'm', 'l', 'dl', 'kg'].filter(u => u !== ans)).slice(0, 2);
      const end = /\S(ba|be) körülbelül/.test(txt) ? ' fér.' : '.';
      return mcq(`Melyik mértékegység illik ide?<br>${txt} <span class="blank">?</span>${end}`, ans, wr, { fmt: v => v, hint: 'Hosszúság: cm, m. Űrtartalom (mennyi fér bele): l, dl. Tömeg (milyen nehéz): kg.' });
    }
    if (L === 2) {
      const [a, b, k, max] = pick([['m', 'dm', 10, 9], ['dm', 'cm', 10, 9], ['l', 'dl', 10, 9], ['hét', 'nap', 7, 9], ['nap', 'óra', 24, 4], ['m', 'cm', 100, 1], ['óra', 'perc', 60, 1]]);
      const n = ri(1, max);
      return { type: 'input', prompt: `${n} ${a} = <span class="blank">?</span> ${b}`, answer: n * k, hint: `1 ${a} = ${k} ${b}` };
    }
    const [a, b, k] = pick([['dm', 'cm', 10], ['m', 'dm', 10], ['l', 'dl', 10]]);
    const x = ri(1, 9), y = ri(Math.max(1, x * k - 15), x * k + 15), ans = x * k < y ? '<' : x * k > y ? '>' : '=';
    return mcq(`${x} ${a} <span class="blank">?</span> ${y} ${b}`, ans, ['<', '=', '>'], { ...relOpts, hint: `Váltsd át: 1 ${a} = ${k} ${b}. Így ${x} ${a} = ${x * k} ${b}.` });
  },
  money(L) {
    const coins = L === 1 ? [5, 10, 20] : [5, 10, 20, 50];
    let list, sum, g = 0;
    do { list = Array.from({ length: L === 1 ? ri(2, 3) : ri(3, 5) }, () => pick(coins)).sort((a, b) => b - a); sum = list.reduce((a, b) => a + b, 0); } while (sum > 100 && g++ < 50);
    if (L < 3) return { type: 'input', prompt: 'Mennyi pénz van a képen? (Ft)', visual: moneySvg(list), answer: sum, hint: 'Kezdd a legnagyobb pénzérmével, és add hozzá sorban a többit.' };
    if (sum < 25) return M2.money(3);
    const item = pick(['fagyit', 'kiflit', 'ceruzát', 'matricát', 'lufit', 'zsemlét']), price = ri(3, Math.floor((sum - 5) / 5)) * 5;
    return { type: 'input', prompt: `Ennyi pénzed van. Veszel egy ${price} Ft-os ${item}. Mennyi pénzed marad? (Ft)`, visual: moneySvg(list), answer: sum - price, hint: `Előbb számold össze a pénzed (${sum} Ft), aztán vond ki belőle az árat.`, key: 1 };
  },
  clock(L) {
    const mins = L === 1 ? [0, 30] : [0, 15, 30, 45];
    const hh = ri(1, 12), mm = pick(mins), ans = huTime(hh, mm);
    if (L === 3 && Math.random() < .5) {
      const seen = new Set([`${hh}:${mm}`]), opts = [{ value: ans, html: clockSvg(hh, mm, 120) }];
      while (opts.length < 3) { const a = ri(1, 12), b = pick(mins), k = `${a}:${b}`; if (!seen.has(k) && huTime(a, b) !== ans) { seen.add(k); opts.push({ value: huTime(a, b), html: clockSvg(a, b, 120) }); } }
      return { type: 'choice', prompt: `Melyik óra mutatja ezt: <b>${ans}</b>?`, answer: ans, options: shuffle(opts), answerText: ans, hint: 'Negyed: a nagymutató a 3-on áll. Fél: a 6-on. Háromnegyed: a 9-en. A „negyed 4”, „fél 4”, „háromnegyed 4” mind 3 és 4 óra között van.' };
    }
    const opts = new Set([ans]); let g = 0;
    while (opts.size < 4 && g++ < 60) opts.add(huTime(pick([hh, hh % 12 + 1, ri(1, 12)]), pick(mins)));
    return mcq('Hány óra van?', ans, [...opts].filter(x => x !== ans), { visual: clockSvg(hh, mm), fmt: v => v, hint: 'Ha a nagymutató a 6-on áll, „fél” van, és a következő órát mondjuk: 2:30 = fél 3. A 3-on negyed, a 9-en háromnegyed.' });
  },
  shape(L) {
    const SIDES = { 'háromszög': 3, 'négyzet': 4, 'téglalap': 4, 'ötszög': 5, 'hatszög': 6 };
    const pool = L === 1 ? ['háromszög', 'négyzet', 'téglalap'] : Object.keys(SIDES), name = pick(pool);
    if (L === 3 && Math.random() < .5) {
      const s = ri(2, 9), sq = Math.random() < .5;
      return sq ? { type: 'input', prompt: `Egy négyzet minden oldala ${s} cm. Mennyi az oldalak hosszának összege? (cm)`, answer: 4 * s, hint: 'A négyzetnek 4 egyforma oldala van.', visual: SHAPES['négyzet'](0) }
        : { type: 'input', prompt: `Egy háromszög minden oldala ${s} cm. Mennyi az oldalak hosszának összege? (cm)`, answer: 3 * s, hint: 'A háromszögnek 3 oldala van.', visual: SHAPES['háromszög'](0) };
    }
    const ask = Math.random() < .5 ? 'oldala' : 'csúcsa';
    if (L < 3 && Math.random() < .35) { const ks = L === 1 ? ['háromszög', 'négyzet', 'téglalap'] : Object.keys(SIDES), a = pick(ks), b = pick(ks), da = SHAPE_DAT[a][0], db = SHAPE_DAT[b][0]; return { type: 'input', prompt: a === b ? `Hány ${ask} van összesen két ${da}?` : `Hány ${ask} van összesen egy ${da} és egy ${db}?`, answer: SIDES[a] + SIDES[b], visual: `<div class="row">${SHAPES[a](0)}${SHAPES[b](0)}</div>`, hint: 'Számold meg mindkét alakzat oldalait (csúcsait), és add össze!' }; }
    return { type: 'input', prompt: `Hány ${ask} van ennek az alakzatnak?`, visual: SHAPES[name](L === 1 ? 0 : pick([0, 15, 30])), answer: SIDES[name], hint: 'Az oldal az alakzat egyenes vonala. A csúcs az a pont, ahol két oldal találkozik. A sokszögnek ugyanannyi csúcsa van, mint oldala.' };
  },
  word(L) {
    const n1 = pick(NAMES);
    const T1 = [
      () => { const a = ri(12, 60), b = ri(5, 99 - a); return [`${n1} ${a} matricát gyűjtött, aztán kapott még ${b} darabot. Hány matricája van most?`, a + b, 'Összeadás: ami volt + amit kapott.']; },
      () => { const a = ri(30, 90), b = ri(5, a - 10); return [`A buszon ${a} utas ült. A megállóban ${b} utas leszállt. Hányan maradtak a buszon?`, a - b, 'Kivonás: ami volt − ami elment.']; },
      () => { const a = ri(20, 60), b = ri(3, a - 5); return [`A kosárban ${a} alma volt. ${b} almát megettünk. Hány alma maradt?`, a - b, 'Ami maradt = ami volt − amit megettünk.']; }
    ];
    const T2 = [
      () => { const k = pick([6, 10, 5]), n = ri(2, 9); return [`Egy dobozban ${k} tojás van. Hány tojás van ${n} dobozban?`, k * n, 'Ugyanannyi van minden dobozban, ezért szorzással számolunk.']; },
      () => { const n = ri(2, 9), k = ri(2, 9); return [`${n} gyereknek ${k}-${k} szem cukrot adunk. Hány szem cukor kell összesen?`, n * k, 'Minden gyerek ugyanannyit kap: szorzás.']; },
      () => { const b = pick([2, 3, 4, 5]), q = ri(3, 9); return [`${b * q} gyerek ${b} fős csoportokba áll. Hány csoport lesz?`, q, `Bennfoglalás: ${b * q} : ${b} = ?`]; }
    ];
    const T3 = [
      () => { const p = ri(2, 6) * 5, q = ri(2, 5) * 5, a = p + q + ri(1, 8) * 5; return [`${n1} ${a} Ft-ot kapott. Vett egy ${p} Ft-os ceruzát és egy ${q} Ft-os radírt. Mennyi pénze maradt?`, a - p - q, 'Add össze, amit elköltött, aztán vond ki a pénzéből.']; },
      () => { const a = ri(40, 80), b = ri(10, 30), c = ri(5, 20); return [`A polcon ${a} könyv volt. ${b} könyvet elvittek, aztán ${c} újat hoztak. Hány könyv van most a polcon?`, a - b + c, 'Előbb vond ki, amit elvittek, aztán add hozzá, amit hoztak.']; },
      () => { const k = ri(3, 9), n = ri(5, 10), e = ri(2, 9); return [`A teremben ${k} sorban ${n}-${n} szék áll. ${e} széket kivittek. Hány szék maradt?`, k * n - e, 'Előbb számold ki az összes széket (szorzás), aztán vond ki, amit kivittek.']; }
    ];
    const [txt, ans, hint] = pick(L === 1 ? T1 : L === 2 ? T2 : T3)();
    return { type: 'input', prompt: txt, answer: ans, hint, key: 1 };
  }
};
PAGES['matek-2'] = {
  id: 'matek-2', title: 'Matematika', grade: 2,
  blurb: 'Számok 100-ig, összeadás és kivonás, szorzótábla, osztás, pénz, óra, mértékegységek. Egy kör 10 feladat.',
  topics: [
    { id: 'place', sample: '4 tízes 7 egyes', name: 'Számok 100-ig', desc: 'Tízesek és egyesek, melyik a nagyobb.', gen: M2.place },
    { id: 'add', sample: '37 + 25', name: 'Összeadás', desc: 'Kerek tízesek, tízesátlépés, kétjegyű számok.', gen: M2.add },
    { id: 'sub', sample: '72 − 38', name: 'Kivonás', desc: 'Kerek tízesek, tízesátlépés, kétjegyű számok.', gen: M2.sub },
    { id: 'mul', sample: '6 · 4', name: 'Szorzótábla', desc: 'A kis szorzótábla 1-től 10-ig.', gen: M2.mul },
    { id: 'div', sample: '24 : 6', name: 'Osztás', desc: 'Bennfoglalás és egyenlő részekre osztás.', gen: M2.div },
    { id: 'parity', sample: '2 · 4 · 6', name: 'Páros, páratlan', desc: 'Melyik szám páros, melyik páratlan?', gen: M2.parity },
    { id: 'seq', sample: '5, 10, 15', name: 'Számsorozatok', desc: 'Folytasd a sort, találd ki a szabályt.', gen: M2.seq },
    { id: 'units', sample: '1 m = 10 dm', name: 'Mértékegységek', desc: 'cm, dm, m, l, dl, kg, nap, hét.', gen: M2.units },
    { id: 'money', sample: '50 Ft', name: 'Pénz', desc: 'Forint érmék összeadása, mennyi marad?', gen: M2.money },
    { id: 'clock', sample: 'negyed 3', name: 'Az óra', desc: 'Egész, negyed, fél és háromnegyed.', gen: M2.clock },
    { id: 'shape', sample: '△ ▢ ⬠', name: 'Alakzatok', desc: 'Oldalak és csúcsok száma.', gen: M2.shape },
    { id: 'word', sample: 'Anna 24 matrica…', name: 'Szöveges feladatok', desc: 'Egy- és kétlépéses feladatok.', gen: M2.word }
  ]
};

/* ===== Matematika 3 (számkör 1000) ===== */
const M3 = {
  place(L) {
    if (L === 1) {
      const s = ri(1, 9), t = ri(0, 9), e = ri(0, 9);
      return { type: 'input', prompt: `${s} százas, ${t} tízes és ${e} egyes. Melyik szám ez?`, answer: s * 100 + t * 10 + e, hint: 'Ha egy helyiérték üres, oda 0-t írunk: 3 százas és 5 egyes = 305.' };
    }
    if (L === 2) {
      const n = ri(101, 999), k = ri(0, 2), nm = ['az egyesek', 'a tízesek', 'a százasok'][k];
      if (Math.random() < .5) return { type: 'input', prompt: `Melyik számjegy áll ${azN(n)} <b>${n}</b> számban ${nm} helyén?`, answer: Math.floor(n / 10 ** k) % 10, hint: 'Jobbról balra: egyesek, tízesek, százasok.' };
      return { type: 'input', prompt: `Hány tízes van összesen ${azN(n)} <b>${n}</b> számban?`, answer: Math.floor(n / 10), hint: `Takard le az egyeseket: ami marad, az a tízesek száma. ${n} = ${Math.floor(n / 10)} tízes és ${n % 10} egyes.` };
    }
    const d = shuffle([ri(1, 9), ri(0, 9), ri(0, 9)]); let g = 0;
    while ((new Set(d)).size < 3 && g++ < 30) d[ri(0, 2)] = ri(0, 9);
    const perms = [...new Set([[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].map(p => p.map(i => d[i]).join('')))].filter(x => x[0] !== '0').map(Number);
    const arr = shuffle(perms).slice(0, 4);
    if (arr.length < 3) return M3.place(3);
    const big = Math.random() < .5, ans = big ? Math.max(...arr) : Math.min(...arr);
    return mcq(`Melyik a ${big ? 'legnagyobb' : 'legkisebb'} szám?`, ans, arr.filter(x => x !== ans), { hint: 'Először a százasokat hasonlítsd össze, aztán a tízeseket, végül az egyeseket.' });
  },
  round(L) {
    const k = L === 1 ? 10 : L === 2 ? 100 : pick([10, 100]);
    let n; do { n = ri(101, 994); } while (n % k === 0);
    return { type: 'input', prompt: `Kerekítsd ${k === 10 ? 'tízesekre' : 'százasokra'}: <b>${n}</b>`, answer: Math.round(n / k) * k, hint: k === 10 ? 'Nézd az egyesek helyét: 0–4 esetén lefelé, 5–9 esetén felfelé kerekítünk.' : 'Nézd a tízesek helyét: 0–4 esetén lefelé, 5–9 esetén felfelé kerekítünk.' };
  },
  mental(L) {
    let a, b, plus = Math.random() < .5, g = 0;
    if (L === 1) { a = ri(1, 8) * 100; b = plus ? ri(1, 10 - a / 100) * 100 : ri(1, a / 100) * 100; if (!plus && b === a) b -= 100; if (b <= 0) { plus = true; b = 100; } }
    else if (L === 2) { if (plus) do { a = ri(11, 95) * 10; b = ri(2, 9) * 10; } while (((a % 100) + b < 100 || a + b > 1000) && g++ < 80); else do { a = ri(11, 99) * 10; b = ri(2, 9) * 10; } while ((b <= a % 100 || b > a) && g++ < 80); }
    else { if (plus) do { a = ri(101, 960); b = ri(5, 39); } while (((a % 10) + (b % 10) < 10 || a + b > 1000) && g++ < 80); else do { a = ri(110, 999); b = ri(5, 39); } while ((b % 10) <= (a % 10) && g++ < 80); }
    return { type: 'input', prompt: `${a} ${plus ? '+' : '−'} ${b} = <span class="blank">?</span>`, answer: plus ? a + b : a - b, hint: L === 1 ? 'Számolj százasokkal, mint egyjegyű számokkal: 3 százas + 4 százas = 7 százas.' : 'Bontsd részekre: előbb a tízeseket, aztán az egyeseket. Figyelj, ha átlépsz egy kerek százast!' };
  },
  add(L) {
    let a, b, g = 0;
    do { a = ri(100, 800); b = ri(100, 999 - a); if (L === 1 && Math.random() < .3) b = ri(10, 99); } while (g++ < 500 && !(L === 1 ? carries(a, b) === 0 : L === 2 ? carries(a, b) === 1 : carries(a, b) >= 2));
    return { type: 'input', prompt: 'Számold ki írásban!', visual: col(a, '+', b), answer: a + b, hint: 'Írd egymás alá a helyiértékeket, és jobbról balra adj össze. Ha 10 vagy több lett, a tízest vidd át a következő helyre.' };
  },
  sub(L) {
    let a, b, g = 0;
    do { a = ri(200, 999); b = ri(100, a - 1); } while (g++ < 800 && !(L === 1 ? borrows(a, b) === 0 : L === 2 ? borrows(a, b) === 1 : borrows(a, b) >= 2));
    return { type: 'input', prompt: 'Számold ki írásban!', visual: col(a, '−', b), answer: a - b, hint: 'Jobbról balra haladunk. Az alsó számjegyet egészítsd ki a felsőre: 4 meg mennyi az 7? Ha a felső számjegy kisebb, 10-zel nagyobbra egészíts ki (4 meg mennyi az 12?), és a maradt 1-et add hozzá a következő alsó számjegyhez. Ellenőrzés: különbség + kivonandó = kisebbítendő.' };
  },
  mul(L) {
    if (L === 1) { const a = ri(2, 10), b = ri(2, 10); return { type: 'input', prompt: `${a} · ${b} = <span class="blank">?</span>`, answer: a * b, hint: `${a} · ${b} = ${a - 1} · ${b} + ${b}` }; }
    if (L === 2) { const a = ri(2, 9) * 10, b = ri(2, 9), sw = Math.random() < .5; return { type: 'input', prompt: sw ? `${b} · ${a} = <span class="blank">?</span>` : `${a} · ${b} = <span class="blank">?</span>`, answer: a * b, hint: `${a} = ${a / 10} tízes. ${a / 10} · ${b} = ${a / 10 * b}, tehát ${a / 10 * b} tízes = ${a * b}.` }; }
    const a = ri(12, 99), b = ri(2, 9); if (a * b > 1000) return M3.mul(3);
    const t = a - a % 10;
    return { type: 'input', prompt: `${a} · ${b} = <span class="blank">?</span>`, answer: a * b, hint: `Bontsd: ${t} · ${b} = ${t * b} és ${a % 10} · ${b} = ${(a % 10) * b}. Aztán add össze.` };
  },
  div(L) {
    if (L === 1) { const b = ri(2, 10), q = ri(2, 10); return { type: 'input', prompt: `${b * q} : ${b} = <span class="blank">?</span>`, answer: q, hint: `Gondolj a szorzótáblára: ? · ${b} = ${b * q}.` }; }
    if (L === 2) {
      let a, b, g = 0; do { b = ri(2, 9); a = ri(b + 1, 9 * b + b - 1); } while ((a % b === 0 || Math.floor(a / b) > 10) && g++ < 50);
      const q = Math.floor(a / b), r = a % b, askR = Math.random() < .5;
      return { type: 'input', prompt: askR ? `${a} : ${b} = ${q}, maradék: <span class="blank">?</span>` : `${a} : ${b} = <span class="blank">?</span>, maradék: ${r}`, answer: askR ? r : q, hint: `${q} · ${b} = ${q * b}, és ${a} − ${q * b} = ${r}. A maradék mindig kisebb, mint az osztó.` };
    }
    if (Math.random() < .5) { const b = ri(2, 9), q = ri(2, 9) * 10; if (b * q > 1000) return M3.div(3); return { type: 'input', prompt: `${b * q} : ${b} = <span class="blank">?</span>`, answer: q, hint: `${b * q} = ${b * q / 10} tízes. ${b * q / 10} : ${b} = ${q / 10}, tehát ${q / 10} tízes.` }; }
    const b = ri(2, 4), t = ri(1, 3), e = ri(1, 3), q = t * 10 + e, n = q * b;
    return { type: 'input', prompt: `${n} : ${b} = <span class="blank">?</span>`, answer: q, hint: `Bontsd: ${t * 10 * b} : ${b} = ${t * 10} és ${e * b} : ${b} = ${e}.` };
  },
  frac(L) {
    if (L === 1) {
      const n = pick([2, 3, 4, 5, 6, 8]), k = ri(1, n - 1), v = `${k}/${n}`;
      const wr = new Set([`${n - k}/${n}`, `${k}/${n + 1}`, `${Math.min(k + 1, n)}/${n}`, `1/${n}`, `${k}/${Math.max(2, n - 1)}`]); wr.delete(v);
      const html = x => { const [a, b] = x.split('/'); return fr(a, b); };
      return mcq('Mekkora része van kiszínezve?', v, [...wr].slice(0, 3), { visual: pieSvg(n, k), fmt: html, answerText: html(v), hint: 'Az alsó szám (nevező): hány egyenlő részre van osztva a kör. A felső szám (számláló): hány rész van kiszínezve.' });
    }
    if (L === 2) { const n = pick([2, 3, 4, 5, 10]), W = n * ri(2, 10); return { type: 'input', prompt: `Mennyi ${azN(W)} ${W} ${FRN[n]}?`, answer: W / n, hint: `Oszd el ${n} egyenlő részre: ${W} : ${n} = ?` }; }
    const n = pick([3, 4, 5]), k = ri(2, n - 1), W = n * ri(2, 9);
    return { type: 'input', prompt: `Mennyi ${azN(W)} ${W} ${fr(k, n)} része?`, answer: W / n * k, hint: `Előbb keresd meg az egy részt: ${W} : ${n} = ${W / n}. Aztán szorozd meg: ${W / n} · ${k}.` };
  },
  units(L) {
    if (L === 1) {
      const [a, b, k, max] = pick([['m', 'dm', 10, 9], ['dm', 'cm', 10, 9], ['cm', 'mm', 10, 9], ['m', 'cm', 100, 9], ['km', 'm', 1000, 1], ['kg', 'dkg', 100, 9], ['dkg', 'g', 10, 9], ['l', 'dl', 10, 9], ['dl', 'cl', 10, 9], ['l', 'cl', 100, 9], ['óra', 'perc', 60, 9], ['perc', 'másodperc', 60, 9], ['nap', 'óra', 24, 9], ['év', 'hónap', 12, 9], ['hét', 'nap', 7, 9]]);
      const n = ri(1, max);
      return { type: 'input', prompt: `${n} ${a} = <span class="blank">?</span> ${b}`, answer: n * k, hint: `1 ${a} = ${k} ${b}` };
    }
    if (L === 2) {
      const [a, b, k] = pick([['m', 'cm', 100], ['kg', 'dkg', 100], ['óra', 'perc', 60], ['m', 'dm', 10], ['l', 'dl', 10], ['l', 'cl', 100]]);
      const x = ri(1, 9), y = ri(1, k - 1);
      return { type: 'input', prompt: `${x} ${a} ${y} ${b} = <span class="blank">?</span> ${b}`, answer: x * k + y, hint: `1 ${a} = ${k} ${b}. Váltsd át az első részt (${x} ${a} = ${x * k} ${b}), és add hozzá a másodikat.` };
    }
    const [a, b, k] = pick([['m', 'cm', 100], ['kg', 'dkg', 100], ['l', 'dl', 10], ['óra', 'perc', 60], ['km', 'm', 1000]]);
    const x = ri(1, k === 1000 ? 1 : 9), off = pick([-1, 0, 1]) * ri(1, Math.max(1, Math.floor(k / 4))), y = Math.max(1, x * k + off);
    const ans = x * k < y ? '<' : x * k > y ? '>' : '=';
    return mcq(`${x} ${a} <span class="blank">?</span> ${y} ${b}`, ans, ['<', '=', '>'], { ...relOpts, hint: `Váltsd át ugyanarra a mértékegységre: ${x} ${a} = ${x * k} ${b}.` });
  },
  perim(L) {
    if (L === 1) { const a = ri(3, 12), b = ri(2, 10); return { type: 'input', prompt: 'Mennyi a téglalap kerülete? (cm)', visual: rectSvg(a, b), answer: 2 * (a + b), hint: 'A kerület az oldalak hosszának összege: a + b + a + b.' }; }
    if (L === 2) {
      if (Math.random() < .5) { const s = ri(3, 25); return { type: 'input', prompt: `Egy négyzet oldala ${s} cm. Mennyi a kerülete? (cm)`, answer: 4 * s, hint: 'A négyzetnek 4 egyforma oldala van: 4 · oldal.' }; }
      const a = ri(3, 15), b = ri(3, 15), c = ri(Math.abs(a - b) + 1, a + b - 1);
      return { type: 'input', prompt: `Egy háromszög oldalai ${a} cm, ${b} cm és ${c} cm. Mennyi a kerülete? (cm)`, answer: a + b + c, hint: 'Add össze a három oldal hosszát.' };
    }
    const a = ri(4, 20), b = ri(2, a - 1), P = 2 * (a + b);
    return { type: 'input', prompt: `Egy téglalap kerülete ${P} cm, az egyik oldala ${a} cm. Milyen hosszú a másik oldala? (cm)`, answer: b, hint: `Két oldal együtt a kerület fele: ${P} : 2 = ${P / 2}. Ebből vedd el az ismert oldalt: ${P / 2} − ${a}.` };
  },
  roman(L) {
    const max = L === 1 ? 20 : L === 2 ? 100 : 1000, n = ri(L === 3 ? 21 : 1, max);
    if (L === 3 && Math.random() < .5) {
      const wr = new Set(); let g = 0;
      while (wr.size < 3 && g++ < 60) { const m = n + pick([-10, -1, 1, 10, 4, -4, 50, -50, 100]); if (m > 0 && m !== n && m < 4000) wr.add(toRoman(m)); }
      return mcq(`Hogyan írjuk római számmal: <b>${n}</b>?`, toRoman(n), [...wr], { fmt: v => v, hint: 'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. A kisebb jel a nagyobb előtt kivonást jelent: IV = 4, IX = 9, XL = 40, XC = 90.' });
    }
    return { type: 'input', prompt: `Melyik szám ez? <b>${toRoman(n)}</b>`, answer: n, hint: 'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Ha kisebb jel áll a nagyobb előtt, kivonjuk: IV = 4, IX = 9, XL = 40, XC = 90.' };
  },
  word(L) {
    const n1 = pick(NAMES);
    const T1 = [
      () => { const a = ri(120, 600), b = ri(50, 999 - a); return [`Az iskolába ${a} lány és ${b} fiú jár. Hány gyerek jár az iskolába?`, a + b, 'Összeadás: lányok + fiúk.']; },
      () => { const a = ri(300, 900), b = ri(100, a - 50); return [`A cukrászdában reggel ${a} pogácsa volt. Napközben ${b} darabot eladtak. Hány pogácsa maradt?`, a - b, 'Kivonás: ami volt − amit eladtak.']; },
      () => { const n = ri(3, 9), k = ri(12, 99); if (n * k > 999) return [`Egy könyv ${k} oldalas. Hány oldal van 2 ilyen könyvben?`, 2 * k, 'Szorzás.']; return [`Egy zsemle ára ${k} Ft. Mennyibe kerül ${n} zsemle?`, n * k, 'Egy zsemle ára · darabszám.']; }
    ];
    const T2 = [
      () => { const a = ri(200, 500), b = ri(50, 200), c = ri(30, 150); return [`A vonaton ${a} utas ült. Az első megállóban ${b} leszállt, ${c} felszállt. Hányan utaznak most?`, a - b + c, 'Előbb vond ki, aki leszállt, aztán add hozzá, aki felszállt.']; },
      () => { const p = ri(12, 60) * 5, q = ri(10, 40) * 5, t = 1000; return [`${n1} ${t} Ft-tal ment a boltba. Vett egy ${p} Ft-os füzetet és egy ${q} Ft-os tollat. Mennyi pénze maradt?`, t - p - q, 'Add össze, amit elköltött, és vond ki az 1000 Ft-ból.']; },
      () => { const b = pick([3, 4, 5, 6]), q = ri(12, 40); return [`${b * q} almát ${b} kosárba osztunk szét egyenlően. Hány alma kerül egy kosárba?`, q, `Egyenlő részekre osztás: ${b * q} : ${b}.`]; }
    ];
    const T3 = [
      () => { const k = ri(4, 9), d = ri(12, 30), e = ri(10, 60); if (k * d - e < 0) return T1[0](); return [`A raktárban ${k} láda van, mindegyikben ${d} kg alma. ${e} kg almát elvittek. Hány kg alma maradt?`, k * d - e, 'Előbb az összes alma (szorzás), aztán vond ki, amit elvittek.']; },
      () => { const a = ri(2, 6) * 50, b = a + ri(1, 6) * 25; return [`${n1} ${a} Ft-ot gyűjtött, a testvére ${b - a} Ft-tal többet. Mennyit gyűjtöttek együtt?`, a + b, `Előbb számold ki a testvér pénzét (${a} + ${b - a}), aztán add össze a kettőt.`]; },
      () => { const n = ri(3, 8), k = ri(15, 45), r = ri(5, 30); return [`Egy kirándulásra ${n} osztály megy, osztályonként ${k} gyerek. ${r} gyerek beteg lett, ők otthon maradtak. Hány gyerek ment kirándulni?`, n * k - r, 'Előbb az összes gyerek, aztán vond ki, akik otthon maradtak.']; }
    ];
    const [txt, ans, hint] = pick(L === 1 ? T1 : L === 2 ? T2 : T3)();
    return { type: 'input', prompt: txt, answer: ans, hint, key: 1 };
  }
};
PAGES['matek-3'] = {
  id: 'matek-3', title: 'Matematika', grade: 3,
  blurb: 'Számok 1000-ig, kerekítés, fejszámolás, írásbeli összeadás és kivonás, szorzás, osztás, törtek, kerület, római számok. Egy kör 10 feladat.',
  topics: [
    { id: 'place', sample: '3 százas 5 egyes', name: 'Számok 1000-ig', desc: 'Százasok, tízesek, egyesek; melyik a nagyobb.', gen: M3.place },
    { id: 'round', sample: '347 ≈ 350', name: 'Kerekítés', desc: 'Tízesekre és százasokra.', gen: M3.round },
    { id: 'mental', sample: '340 + 70', name: 'Fejszámolás', desc: 'Kerek százasok és tízesek, átlépéssel.', gen: M3.mental },
    { id: 'add', sample: '356 + 278', name: 'Írásbeli összeadás', desc: 'Háromjegyű számok, átvitellel.', gen: M3.add },
    { id: 'sub', sample: '702 − 348', name: 'Írásbeli kivonás', desc: 'Háromjegyű számok, kölcsönzéssel.', gen: M3.sub },
    { id: 'mul', sample: '40 · 6', name: 'Szorzás', desc: 'Szorzótábla, kerek tízesek, kétjegyű szám szorzása.', gen: M3.mul },
    { id: 'div', sample: '23 : 4', name: 'Osztás', desc: 'Osztótábla, maradékos osztás, kerek tízesek.', gen: M3.div },
    { id: 'frac', sample: '1/4', name: 'Törtek', desc: 'Fele, harmada, negyede; a szám törtrésze.', gen: M3.frac },
    { id: 'units', sample: '3 m 20 cm', name: 'Mértékegységek', desc: 'Hosszúság, tömeg, űrtartalom, idő.', gen: M3.units },
    { id: 'perim', sample: 'K = 2 · (a + b)', name: 'Kerület', desc: 'Téglalap, négyzet, háromszög.', gen: M3.perim },
    { id: 'roman', sample: 'XIV', name: 'Római számok', desc: 'Olvasd és írd le a római számokat.', gen: M3.roman },
    { id: 'word', sample: '450 utas…', name: 'Szöveges feladatok', desc: 'Egy- és többlépéses feladatok.', gen: M3.word }
  ]
};

/* ===== Matematika 4 (számkör 10 000) ===== */
const carries = (a, b) => { let c = 0, n = 0; while (a > 0 || b > 0) { const s = (a % 10) + (b % 10) + c; c = s >= 10 ? 1 : 0; n += c; a = Math.floor(a / 10); b = Math.floor(b / 10); } return n; };
const borrows = (a, b) => { let c = 0, n = 0; while (a > 0 || b > 0) { const x = (a % 10) - c, y = b % 10; c = x < y ? 1 : 0; n += c; a = Math.floor(a / 10); b = Math.floor(b / 10); } return n; };
const FRN = { 2: 'fele', 3: 'harmada', 4: 'negyede', 5: 'ötöde', 6: 'hatoda', 8: 'nyolcada', 10: 'tizede' };
const NAMES = ['Anna', 'Bence', 'Dóri', 'Máté', 'Zsófi', 'Levente', 'Hanna', 'Ádám', 'Nóra', 'Gergő'];
const PLACE = ['egyesek', 'tízesek', 'százasok', 'ezresek'];

const M4 = {
  place(L) {
    const t = pick(L === 1 ? [0, 1] : L === 2 ? [0, 1, 2] : [0, 1, 3, 3]);
    if (t === 0) {
      const n = L === 3 ? pick([ri(1000, 9999), ri(1, 9) * 1000 + ri(0, 9) * 10 + ri(0, 9)]) : ri(1000, 9999);
      const p = ri(0, 3), d = Math.floor(n / 10 ** p) % 10;
      return { type: 'input', prompt: `Melyik számjegy áll ${artOf(PLACE[p])} ${PLACE[p]} helyén ${azN(n)} ${fmt(n)} számban?`, answer: d, hint: 'Jobbról balra: egyesek, tízesek, százasok, ezresek.' };
    }
    if (t === 1) {
      const e = ri(1, 9), s = L === 1 ? ri(1, 9) : ri(0, 9), ti = L === 1 ? ri(1, 9) : ri(0, 9), eg = L === 1 ? ri(1, 9) : ri(0, 9);
      return { type: 'input', prompt: `${e} ezres, ${s} százas, ${ti} tízes és ${eg} egyes. Melyik ez a szám?`, answer: e * 1000 + s * 100 + ti * 10 + eg, hint: 'Ha egy helyiérték üres, oda 0-t írunk.' };
    }
    if (t === 2) {
      const e = ri(1, 9), s = ri(0, 9), ti = ri(0, 9), eg = ri(0, 9), n = e * 1000 + s * 100 + ti * 10 + eg;
      const parts = [e * 1000, s * 100, ti * 10, eg].filter(x => x > 0).map(fmt);
      return { type: 'input', prompt: `${parts.join(' + ')} = <span class="blank">?</span>`, answer: n };
    }
    const n = ri(1000, 9999), isT = Math.random() < .5;
    return { type: 'input', prompt: `Hány ${isT ? 'tízes' : 'százas'} van összesen ${azN(n)} ${fmt(n)} számban?`, answer: Math.floor(n / (isT ? 10 : 100)), hint: `Hány ${isT ? 'tízest' : 'százast'} tudsz kivenni a számból? Vágd le a(z) ${isT ? 'egyesek' : 'tízesek és egyesek'} helyét.` };
  },
  round(L) {
    const k = L === 1 ? 10 : L === 2 ? 100 : pick([10, 100, 1000]);
    const n = L === 1 ? ri(101, 999) : ri(1001, 9998);
    if (n % k === 0) return M4.round(L);
    const nm = { 10: 'tízesekre', 100: 'százasokra', 1000: 'ezresekre' }[k];
    return { type: 'input', prompt: `Kerekítsd ${nm}: <b>${fmt(n)}</b>`, answer: Math.round(n / k + 1e-9) * k, hint: 'Nézd meg a következő, kisebb helyiértéken álló számjegyet. Ha 5 vagy több, felfelé kerekítünk; ha kevesebb, lefelé.' };
  },
  add(L) {
    let a, b, g = 0;
    do {
      if (L === 1) { a = ri(100, 800); b = ri(100, 999 - a); } else { a = ri(1000, 7000); b = ri(1000, 9999 - a); }
    } while (g++ < 500 && !(L === 1 ? carries(a, b) === 0 : L === 2 ? carries(a, b) === 1 : carries(a, b) >= 2));
    return { type: 'input', prompt: 'Számold ki írásban!', visual: col(a, '+', b), answer: a + b, hint: 'Írd egymás alá a helyiértékeket, és jobbról balra adj össze. Ha 10 vagy több lett, a tízest vidd át a következő helyre.' };
  },
  sub(L) {
    let a, b, g = 0;
    do {
      if (L === 1) { a = ri(300, 999); b = ri(100, a - 1); } else { a = ri(2000, 9999); b = ri(1000, a - 1); }
    } while (g++ < 800 && !(L === 1 ? borrows(a, b) === 0 : L === 2 ? borrows(a, b) === 1 : borrows(a, b) >= 2));
    return { type: 'input', prompt: 'Számold ki írásban!', visual: col(a, '−', b), answer: a - b, hint: 'Jobbról balra haladunk. Az alsó számjegyet egészítsd ki a felsőre: 4 meg mennyi az 7? Ha a felső számjegy kisebb, 10-zel nagyobbra egészíts ki (4 meg mennyi az 12?), és a maradt 1-et add hozzá a következő alsó számjegyhez. Ellenőrzés: különbség + kivonandó = kisebbítendő.' };
  },
  mul(L) {
    if (L === 1) { const a = ri(3, 9), b = ri(3, 9); return { type: 'input', prompt: `${a} · ${b} = <span class="blank">?</span>`, answer: a * b, hint: `Ha nem jut eszedbe, indulj ismert szorzatból: ${a} · ${b} = ${a} · ${b - 1} + ${a}.` }; }
    if (L === 2 || Math.random() < .4) { const a = L === 2 ? ri(12, 99) : ri(101, 499), b = ri(2, 9); return { type: 'input', prompt: 'Számold ki írásban!', visual: col(a, '·', b), answer: a * b, hint: 'Szorozd meg egyesével jobbról balra a számjegyeket, és vidd át a tízest.' }; }
    const a = ri(12, 45), b = ri(11, 30); return { type: 'input', prompt: 'Számold ki írásban!', visual: col(a, '·', b), answer: a * b, hint: `Szorozz külön: ${a} · ${Math.floor(b / 10) * 10} és ${a} · ${b % 10}, aztán add össze.` };
  },
  div(L) {
    if (L === 1) { const b = ri(3, 9), q = ri(3, 10); return { type: 'input', prompt: `${b * q} : ${b} = <span class="blank">?</span>`, answer: q, hint: `Gondolj a szorzótáblára: ? · ${b} = ${b * q}.` }; }
    if (L === 2) { const b = ri(2, 9), q = ri(12, 99); return { type: 'input', prompt: `${b * q} : ${b} = <span class="blank">?</span>`, answer: q, hint: 'Bontsd tízesekre és egyesekre: osszd el külön a tízeseket, majd a maradékot.' }; }
    let a, b, qv, r, g = 0;
    do { a = ri(30, 500); b = ri(3, 9); qv = Math.floor(a / b); r = a % b; } while (r === 0 && g++ < 50);
    const askR = Math.random() < .5;
    return { type: 'input', prompt: askR ? `${a} : ${b} = ${qv} (maradék <span class="blank">?</span>)` : `${a} : ${b} = <span class="blank">?</span> (maradék ${r})`, answer: askR ? r : qv, hint: `Ellenőrzés: ${b} · hányados + maradék = ${a}. A maradék mindig kisebb, mint ${b}.` };
  },
  frac(L) {
    if (L === 1) {
      const n = pick([2, 3, 4, 5, 6, 8]), k = ri(1, n - 1), v = `${k}/${n}`;
      const wr = new Set([`${n - k}/${n}`, `${k}/${n + 1}`, `${Math.min(k + 1, n)}/${n}`, `1/${n}`, `${k}/${Math.max(2, n - 1)}`]); wr.delete(v);
      const html = x => { const [a, b] = x.split('/'); return fr(a, b); };
      return mcq('Mekkora része van befestve?', v, [...wr].slice(0, 3), { visual: pieSvg(n, k), fmt: html, answerText: html(v), hint: 'A nevező azt mutatja, hány egyenlő részre van osztva a kör, a számláló pedig azt, hány rész van befestve.' });
    }
    if (L === 2) { const n = pick([2, 3, 4, 5, 6, 8, 10]), W = n * ri(2, 10); return { type: 'input', prompt: `Mennyi ${azN(W)} ${W} ${FRN[n]}?`, answer: W / n, hint: `Oszd el ${n} egyenlő részre: ${W} : ${n} = ?` }; }
    if (Math.random() < .45) {
      const a = ri(2, 8); let b = ri(2, 8); while (b === a) b = ri(2, 8);
      const bigger = a < b ? a : b;
      return mcq(`Melyik a nagyobb: ${fr(1, a)} vagy ${fr(1, b)}?`, `1/${bigger}`, [`1/${a === bigger ? b : a}`, 'egyforma'], { fmt: v => v === 'egyforma' ? v : fr(1, v.split('/')[1]), hint: 'Minél több egyenlő részre osztunk valamit, annál kisebb egy rész.' });
    }
    const n = pick([3, 4, 5, 6, 8]), k = ri(2, n - 1), W = n * ri(2, 8);
    return { type: 'input', prompt: `Számítsd ki: ${W} ${fr(k, n)} része = <span class="blank">?</span>`, answer: (W / n) * k, hint: `Előbb keresd meg az egy részt: ${W} : ${n}. Utána szorozd meg: ${W / n} · ${k}.` };
  },
  neg(L) {
    const T = '−';
    if (L === 1) { const v = ri(-9, 9); return mcq('Melyik számot jelöli a piros pont?', v, near(v, 3, -10, 10), { visual: numLine(-10, 10, v), hint: 'A nullától balra negatív számok vannak. Minél balabbra mész, annál kisebb a szám.' }); }
    if (L === 2) {
      const s = ri(-8, 4), d = ri(2, 9), warm = Math.random() < .5, ans = warm ? s + d : s - d;
      if (ans < -15 || ans > 20) return M4.neg(2);
      return { type: 'input', neg: true, prompt: `Reggel ${fmt(s)} °C volt. Délre ${d} fokkal ${warm ? 'melegebb' : 'hidegebb'} lett. Hány °C lett?`, answer: ans, hint: 'Képzeld el a hőmérőt: melegedésnél felfelé, hűlésnél lefelé lépsz.' };
    }
    const set = new Set(); while (set.size < 4) set.add(ri(-9, 9));
    const arr = [...set], small = Math.random() < .5;
    const ans = small ? Math.min(...arr) : Math.max(...arr);
    return mcq(`Melyik a ${small ? 'legkisebb' : 'legnagyobb'} szám? ${arr.map(fmt).join(';  ')}`, ans, arr.filter(x => x !== ans), { hint: 'A negatív számok közül az a kisebb, amelyik a nullától távolabb van: ' + T + '8 < ' + T + '2.' });
  },
  units(L) {
    if (L === 1) {
      const u = pick([['m', 'cm', 100], ['km', 'm', 1000], ['kg', 'g', 1000], ['l', 'dl', 10], ['cm', 'mm', 10], ['óra', 'perc', 60], ['perc', 'másodperc', 60], ['nap', 'óra', 24], ['hét', 'nap', 7], ['dm', 'cm', 10]]);
      const n = ri(2, 9);
      return { type: 'input', prompt: `${n} ${u[0]} = <span class="blank">?</span> ${u[1]}`, answer: n * u[2], hint: `1 ${u[0]} = ${u[2]} ${u[1]}` };
    }
    const u = pick([['m', 'cm', 100, 99], ['kg', 'g', 1000, 999], ['óra', 'perc', 60, 59], ['l', 'dl', 10, 9], ['km', 'm', 1000, 999]]);
    const a = ri(1, 9), b = ri(1, u[3]);
    if (L === 2) return { type: 'input', prompt: `${a} ${u[0]} ${b} ${u[1]} = <span class="blank">?</span> ${u[1]}`, answer: a * u[2] + b, hint: `1 ${u[0]} = ${u[2]} ${u[1]}. Váltsd át az első részt, és add hozzá a másodikat.` };
    return { type: 'input', prompt: `${a * u[2] + b} ${u[1]} = ${a} ${u[0]} <span class="blank">?</span> ${u[1]}`, answer: b, hint: `Hány egész ${u[0]} van benne? ${a} ${u[0]} = ${a * u[2]} ${u[1]}. Mennyi marad?` };
  },
  area(L) {
    if (L === 1) { const a = ri(3, 12), b = ri(2, 10); return { type: 'input', prompt: 'Mennyi a téglalap kerülete? (cm)', visual: rectSvg(a, b), answer: 2 * (a + b), hint: 'A kerület az összes oldal hossza: a + b + a + b.' }; }
    if (L === 2) { const w = ri(3, 9), hh = ri(2, 6); return { type: 'input', prompt: 'Hány négyzetcentiméter a téglalap területe? (Egy kis négyzet 1 cm².)', visual: gridRect(w, hh), answer: w * hh, hint: 'Számold meg, hány kis négyzet van egy sorban, és hány sor van.' }; }
    const a = ri(6, 24), b = ri(4, 18), sq = Math.random() < .25, s = ri(5, 20);
    if (sq) return { type: 'input', prompt: `Egy négyzet oldala ${s} cm. Mennyi a kerülete? (cm)`, answer: 4 * s, hint: 'A négyzet mind a négy oldala egyenlő.' };
    const per = Math.random() < .5;
    return { type: 'input', prompt: per ? `Egy téglalap oldalai ${a} cm és ${b} cm. Mennyi a kerülete? (cm)` : `Egy téglalap oldalai ${a} cm és ${b} cm. Mennyi a területe? (cm²)`, visual: rectSvg(a, b), answer: per ? 2 * (a + b) : a * b, hint: per ? 'Kerület: az oldalak összege.' : 'Terület: a két szomszédos oldal szorzata.' };
  },
  word(L) {
    const n1 = pick(NAMES); let n2 = pick(NAMES); while (n2 === n1) n2 = pick(NAMES);
    const T1 = [
      () => { const n = ri(3, 9), p = ri(20, 90); return [`${n1} ${n} matricát vett. Egy matrica ${p} Ft. Mennyit fizetett összesen?`, n * p, 'Egy matrica ára · darabszám.']; },
      () => { const g = ri(3, 8), k = ri(6, 14); return [`${g * k} diák ${g} egyenlő csoportba áll. Hány diák van egy csoportban?`, k, 'Egyenlő részekre osztás: oszd el a diákok számát a csoportok számával.']; },
      () => { const a = ri(300, 900), b = ri(100, a - 50); return [`A boltban ${a} liter tej volt. ${b} litert eladtak. Hány liter maradt?`, a - b, 'Ami maradt = ami volt − amit eladtak.']; }
    ];
    const T2 = [
      () => { const a = ri(3, 8), p = ri(100, 400), b = ri(2, 6), q = ri(50, 300); return [`${n1} ${a} db ${p} Ft-os füzetet és ${b} db ${q} Ft-os tollat vett. Mennyibe került az egész vásárlás?`, a * p + b * q, 'Számold ki külön a füzetek és a tollak árát, aztán add össze.']; },
      () => { const a = ri(120, 400), b = ri(20, 100), c = ri(20, 100); return [`A vonaton ${a} utas ült. Az első megállóban ${b} leszállt, ${c} felszállt. Hányan ülnek most a vonaton?`, a - b + c, 'Előbb vedd le, aztán add hozzá.']; },
      () => { const l = ri(4, 9), k = ri(8, 25), s = ri(20, l * k - 10); return [`A raktárban ${l} láda alma van, ládánként ${k} kg. ${s} kg-ot elvittek. Hány kg maradt?`, l * k - s, 'Először számold ki az összes almát, aztán vond ki belőle, amit elvittek.']; }
    ];
    const T3 = [
      () => { const n = ri(20, 38), p = ri(120, 250); return [`A kiránduláson ${n} gyerek vesz részt. A buszjegy ${p} Ft. Mennyit kell fizetni összesen?`, n * p, 'Jegyár · gyerekek száma.']; },
      () => { const t = ri(5000, 9000), a = ri(1000, 2400), b = ri(500, 2000); return [`${n1} ${fmt(t)} Ft-ot gyűjtött. Vett egy könyvet ${fmt(a)} Ft-ért és egy játékot ${fmt(b)} Ft-ért. Mennyi pénze maradt?`, t - a - b, 'Add össze, amit elköltött, és vond ki az összegből a pénzét.']; },
      () => { const k = ri(4, 9), d = ri(6, 14), e = ri(3, 8); return [`${n1} és ${n2} együtt ${k} dobozba tesz matricát, dobozonként ${d} darabot. Ha ${e} matricát elajándékoznak, hány marad?`, k * d - e, 'Előbb az összes matrica, utána vond ki az elajándékozottakat.']; }
    ];
    const f = pick(L === 1 ? T1 : L === 2 ? T2 : T3), [txt, ans, hint] = f();
    return { type: 'input', prompt: txt, answer: ans, hint, key: 1 };
  },
  prob(L) {
    if (L === 1) {
      const r = ri(1, 6), b = pick([0, 0, ri(1, 5)]), color = pick(['piros', 'kék']);
      const have = color === 'piros' ? r : b, other = color === 'piros' ? b : r;
      const ans = have === 0 ? 'lehetetlen' : other === 0 ? 'biztos' : 'lehetséges, de nem biztos';
      return mcq(`Egy zsákban ${r} piros és ${b} kék golyó van. Behunyt szemmel húzunk egyet. Ez történik: <b>${color}</b> golyót húzunk. Milyen esemény ez?`, ans, ['biztos', 'lehetetlen', 'lehetséges, de nem biztos'], { fmt: v => v, hint: 'Biztos: mindig megtörténik. Lehetetlen: soha nem történhet meg. A kettő között: lehet, hogy megtörténik, lehet, hogy nem.' });
    }
    if (L === 2) {
      const it = pick([['Hatoldalú kockával dobunk. Hatost dobunk.', 'lehetséges, de nem biztos'], ['Hatoldalú kockával dobunk. Hetest dobunk.', 'lehetetlen'], ['Hatoldalú kockával dobunk. 1 és 6 közötti számot dobunk.', 'biztos'], ['Pénzt dobunk fel. Fejet kapunk.', 'lehetséges, de nem biztos'], ['Egy dobozban csak piros golyók vannak. Pirosat húzunk.', 'biztos'], ['Egy kocka lapjain 1-től 6-ig vannak számok. Nullát dobunk.', 'lehetetlen']]);
      return mcq(it[0], it[1], ['biztos', 'lehetetlen', 'lehetséges, de nem biztos'], { fmt: v => v, hint: 'Gondold végig, milyen eredmények lehetségesek.' });
    }
    const r = ri(1, 9), b = ri(1, 9), ans = r > b ? 'piros' : r < b ? 'kék' : 'egyformán valószínű';
    return mcq(`A zsákban ${r} piros és ${b} kék golyó van. Melyik színt valószínűbb kihúzni?`, ans, ['piros', 'kék', 'egyformán valószínű'], { fmt: v => v, hint: 'Abból a színből könnyebb húzni, amelyikből több golyó van.' });
  }
};
PAGES['matek-4'] = {
  id: 'matek-4', title: 'Matematika', grade: 4,
  blurb: 'Számok 10 000-ig, írásbeli műveletek, törtek, negatív számok, mértékegységek, terület. Egy kör 10 feladat.',
  topics: [
    { id: 'place', sample: '3 472', name: 'Helyi érték', desc: 'Ezresek, százasok, tízesek, egyesek.', gen: M4.place },
    { id: 'round', sample: '478 ≈ 480', name: 'Kerekítés', desc: 'Tízesekre, százasokra, ezresekre.', gen: M4.round },
    { id: 'add', sample: '2475 + 1368', name: 'Írásbeli összeadás', desc: 'Tízesátvitellel, 10 000-es számkörben.', gen: M4.add },
    { id: 'sub', sample: '5003 − 2478', name: 'Írásbeli kivonás', desc: 'Kölcsönzéssel, nullákkal is.', gen: M4.sub },
    { id: 'mul', sample: '34 · 26', name: 'Szorzás', desc: 'Szorzótábla és írásbeli szorzás.', gen: M4.mul },
    { id: 'div', sample: '47 : 5', name: 'Osztás', desc: 'Osztótábla, maradékos osztás.', gen: M4.div },
    { id: 'frac', sample: '3/4', name: 'Törtrészek', desc: 'Fele, harmada, negyede és társaik.', gen: M4.frac },
    { id: 'neg', sample: '−5 °C', name: 'Negatív számok', desc: 'Számegyenes, hőmérséklet, sorrend.', gen: M4.neg },
    { id: 'units', sample: '3 m = ? cm', name: 'Mértékegységek', desc: 'Hosszúság, tömeg, űrtartalom, idő.', gen: M4.units },
    { id: 'area', sample: 'T = a · b', name: 'Kerület és terület', desc: 'Téglalap és négyzet.', gen: M4.area },
    { id: 'word', sample: 'Anna 4 db…', name: 'Szöveges feladatok', desc: 'Egy- és többlépéses feladatok.', gen: M4.word },
    { id: 'prob', sample: 'biztos?', name: 'Valószínűség', desc: 'Biztos, lehetséges, lehetetlen; melyik valószínűbb.', gen: M4.prob }
  ]
};

/* ===== More maths for grades 1–4: number line, number pyramids, magic squares, data, solids, combinatorics, games ===== */

/* ---------- number line: tap the place of a number ---------- */
function numlineSvg(q, mark) {
  const W = 600, x0 = 30, x1 = 570, n = (q.max - q.min) / q.step, X = v => x0 + (v - q.min) / (q.max - q.min) * (x1 - x0);
  let s = `<line x1="${x0 - 12}" y1="50" x2="${x1 + 14}" y2="50" class="s-ink" stroke-width="3"/><path d="M${x1 + 14} 44 L${x1 + 24} 50 L${x1 + 14} 56Z" class="f-ink"/>`;
  for (let i = 0; i <= n; i++) { const v = q.min + i * q.step, big = (v - q.min) % q.every === 0; s += `<line x1="${X(v)}" y1="${big ? 36 : 42}" x2="${X(v)}" y2="${big ? 64 : 58}" class="s-ink" stroke-width="${big ? 3 : 1.6}"/>`; if (big) s += `<text x="${X(v)}" y="86" text-anchor="middle" font-size="17" class="f-ink">${String(v).replace('-', '−')}</text>`; }
  if (mark != null) s += `<path d="M${X(mark)} 34 l-9 -16 h18z" class="${q.type === 'numline' ? 'nl-mark' : 'f-red'}"/>`;
  return svg(W + 20, 96, s, 'numline');
}
UI.numline = (q, send) => {
  let v = null, locked = false;
  const box = h('div', { class: 'nlwrap' });
  const draw = () => { box.innerHTML = numlineSvg(q, v); };
  const sb = h('button', { class: 'btn primary', disabled: true, onclick: () => send(v) }, 'Kész');
  const setV = x => { if (locked) return; v = Math.max(q.min, Math.min(q.max, Math.round((x - q.min) / q.step) * q.step + q.min)); sb.disabled = false; draw(); };
  box.addEventListener('pointerdown', e => { const sv = box.querySelector('svg'), r = sv.getBoundingClientRect(), px = (e.clientX - r.left) * 620 / r.width; setV(q.min + (px - 30) / 540 * (q.max - q.min)); });
  const onKey = e => { if (expOpen || locked) return; if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); setV((v == null ? q.min : v) + (e.key === 'ArrowRight' ? q.step : -q.step)); } };
  document.addEventListener('keydown', onKey); cleanups.push(() => document.removeEventListener('keydown', onKey));
  draw();
  return {
    el: h('div', { class: 'setwrap' }, h('p', { class: 'mute ihelp' }, 'Koppints a számegyenesen a szám helyére (a nyilakkal is mozgathatod).'), box), submitBtn: sb,
    wrong() { v = null; sb.disabled = true; draw(); },
    lock(r, ok) { locked = true; v = q.answer; draw(); box.querySelector('.nl-mark') && box.querySelector('.nl-mark').classList.add(ok ? 'ok' : 'fix'); document.removeEventListener('keydown', onKey); },
    done() { sb.remove(); }
  };
};
UI.numline.judge = (q, r) => r === q.answer;
const NL = { 1: [[0, 10, 1, 5], [0, 20, 1, 5], [0, 20, 1, 2]], 2: [[0, 100, 10, 10], [0, 100, 5, 10], [20, 60, 2, 10]], 3: [[0, 1000, 100, 100], [0, 1000, 50, 100], [300, 500, 10, 50]], 4: [[0, 10000, 1000, 1000], [0, 5000, 250, 1000], [-10, 10, 1, 5]] };
const nlRange = (g, L) => { const [min, max, step, every] = NL[g][Math.min(L, 3) - 1]; return { min, max, step, every }; };
const byN = n => n + '-' + ({ 1: 'esével', 2: 'esével', 5: 'ösével', 10: 'esével', 50: 'esével', 100: 'asával', 250: 'esével', 1000: 'esével' }[n] || 'ével');
const nlHint = R => R.step === R.every ? `A vonalak ${byN(R.step)} követik egymást.` : `A hosszú vonalak ${byN(R.every)}, a rövidek ${byN(R.step)} követik egymást.`;
const nlTap = g => L => { const R = nlRange(g, L); let a; do { a = R.min + ri(0, (R.max - R.min) / R.step) * R.step; } while ((a - R.min) % R.every === 0 && Math.random() < .7); return { type: 'numline', ...R, answer: a, prompt: `Hol van ${azN(a)} <b>${String(a).replace('-', '−')}</b>? Koppints a helyére a számegyenesen!`, answerText: String(a), hint: nlHint(R) }; };
const nlRead = g => L => { const R = nlRange(g, L); let a, tries = 0; do { a = R.min + ri(0, (R.max - R.min) / R.step) * R.step; } while ((a - R.min) % R.every === 0 && tries++ < 50); return { type: 'input', prompt: 'Melyik számot mutatja a piros nyíl?', visual: numlineSvg({ ...R, type: 'x' }, a), answer: a, neg: a < 0, hint: `Keresd meg a nyíl előtti hosszú vonalat, és számold tovább ${byN(R.step)}.` }; };
const nlGen = g => L => (Math.random() < .55 ? nlTap(g) : nlRead(g))(L);

/* ---------- number pyramid (számpiramis): every brick is the sum of the two below ---------- */
function pyramidHtml(rows, hide) {
  return `<div class="pyr">${rows.slice().reverse().map((r, ri2) => `<div class="pyr-row">${r.map((v, j) => `<span class="pyr-b${hide && hide[0] === rows.length - 1 - ri2 && hide[1] === j ? ' q' : ''}">${hide && hide[0] === rows.length - 1 - ri2 && hide[1] === j ? '?' : v}</span>`).join('')}</div>`).join('')}</div>`;
}
const pyramidQ = (lo, hi, levels) => L => {
  const base = Array.from({ length: levels }, () => ri(lo, hi)), rows = [base];
  while (rows[rows.length - 1].length > 1) { const p = rows[rows.length - 1]; rows.push(p.slice(1).map((v, i) => v + p[i])); }
  const r = L === 1 ? ri(1, rows.length - 1) : ri(0, rows.length - 1), c = ri(0, rows[r].length - 1);
  return { type: 'input', prompt: 'Számpiramis: minden tégla a két alatta lévő összege. Mi kerül a kérdőjel helyére?', visual: pyramidHtml(rows, [r, c]), answer: rows[r][c], hint: r === 0 ? 'Vond ki a fölötte lévő téglából a mellette lévő téglát!' : 'Add össze a két alatta lévő téglát!' };
};

/* ---------- magic square (bűvös négyzet) ---------- */
const LOSHU = [[2, 7, 6], [9, 5, 1], [4, 3, 8]];
const magicQ = add => L => {
  let sq = LOSHU.map(r => r.slice()); const t = ri(0, 7);
  for (let i = 0; i < t % 4; i++) sq = sq[0].map((_, j) => sq.map(r => r[j]).reverse());
  if (t > 3) sq = sq.map(r => r.slice().reverse());
  const k = add(L); sq = sq.map(r => r.map(v => v + k));
  const sum = sq[0].reduce((a, b) => a + b, 0), n = L === 1 ? 1 : L === 2 ? 2 : 3, LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  let hide, target;
  do { hide = new Set(); while (hide.size < n) hide.add(ri(0, 8)); target = [...hide][0]; } while (!LINES.some(l => l.includes(target) && l.every(c => c === target || !hide.has(c))));
  const cell = i => hide.has(i) ? (i === target ? '<b class="q">?</b>' : '<i></i>') : sq[Math.floor(i / 3)][i % 3];
  return { type: 'input', prompt: `Bűvös négyzet: minden sorban, oszlopban és átlóban ${sum} az összeg. Mi kerül a kérdőjel helyére?`, visual: `<div class="magic">${Array.from({ length: 9 }, (_, i) => `<span>${cell(i)}</span>`).join('')}</div>`, answer: sq[Math.floor(target / 3)][target % 3], hint: `Keress egy sort, oszlopot vagy átlót, amelyben csak a kérdőjel hiányzik! ${sum}-ből vond ki a másik kettőt.` };
};

/* ---------- open sentences and divisibility: tap every number that fits ---------- */
const WITH_N = { 2: '2-vel', 3: '3-mal', 4: '4-gyel', 5: '5-tel', 6: '6-tal', 7: '7-tel', 8: '8-cal', 9: '9-cel' };
const findNums = (prompt, cells, ok, hint) => ({ type: 'find', prompt, cells: cells.map(String), targets: cells.map((c, i) => ok(c) ? i : -1).filter(i => i >= 0), hint });
const openQ = g => L => {
  for (;;) {
    let q;
    if (g === 1) { const a = ri(2, 6), b = ri(a + 3, 10); q = findNums(`Koppints minden számra, amely igazzá teszi: <b>□ + ${a} &lt; ${b}</b>`, Array.from({ length: 11 }, (_, i) => i), x => x + a < b, `Próbáld ki sorban a számokat: 0 + ${a}, 1 + ${a}… Melyik kisebb, mint ${b}?`); }
    else if (g === 2) { const k = ri(2, 6), m = ri(2, 8) * k + ri(1, k - 1), gt = Math.random() < .5; q = findNums(`Koppints minden számra, amely igazzá teszi: <b>□ · ${k} ${gt ? '&gt;' : '&lt;'} ${m}</b>`, Array.from({ length: 11 }, (_, i) => i), x => gt ? x * k > m : x * k < m, `Szorozd meg a számokat ${WITH_N[k]}, és nézd meg, ${gt ? 'nagyobb' : 'kisebb'}-e, mint ${m}!`); }
    else { const k = ri(3, 9), lo = ri(1, 5) * k + ri(1, k - 1), hi = lo + ri(2, 4) * k; q = findNums(`Koppints minden számra, amely igazzá teszi: <b>${lo} &lt; □ · ${k} &lt; ${hi}</b>`, Array.from({ length: 11 }, (_, i) => i), x => x * k > lo && x * k < hi, `Szorozd meg a számokat ${WITH_N[k]}, és nézd meg, ${lo} és ${hi} közé esik-e!`); }
    if (q.targets.length >= 1 && q.targets.length < q.cells.length) return q;
  }
};
const divisQ = L => {
  const d = L === 1 ? pick([2, 5, 10]) : L === 2 ? pick([3, 4, 5, 10]) : pick([3, 4, 6, 9, 25]);
  for (;;) { const cells = shuffle(Array.from({ length: 300 }, (_, i) => i + 10)).slice(0, 12); const q = findNums(`Koppints az összes <b>${d}</b>-${d === 10 ? 'zel' : d === 25 ? 'tel' : ({ 2: 'vel', 3: 'mal', 4: 'gyel', 5: 'tel', 6: 'tal', 9: 'cel' })[d]} osztható számra!`, cells, x => x % d === 0, ({ 2: 'Az utolsó számjegy páros (0, 2, 4, 6, 8).', 5: 'Az utolsó számjegy 0 vagy 5.', 10: 'Az utolsó számjegy 0.', 3: 'A számjegyek összege osztható 3-mal.', 9: 'A számjegyek összege osztható 9-cel.', 4: 'Az utolsó két jegyből álló szám osztható 4-gyel.', 6: 'Páros, és a számjegyek összege osztható 3-mal.', 25: 'Az utolsó két jegy 00, 25, 50 vagy 75.' })[d]); if (q.targets.length >= 2 && q.targets.length <= 6) return q; }
};
const evenFind = L => { for (;;) { const cells = shuffle(Array.from({ length: L === 1 ? 20 : 99 }, (_, i) => i + 1)).slice(0, 12), odd = Math.random() < .5; const q = findNums(`Koppints az összes <b>${odd ? 'páratlan' : 'páros'}</b> számra!`, cells, x => (x % 2 === 1) === odd, 'Páros szám végződése: 0, 2, 4, 6, 8. Páratlané: 1, 3, 5, 7, 9.'); if (q.targets.length >= 3 && q.targets.length <= 9) return q; } };

/* ---------- Párosító: sort the calculations by their result ---------- */
const matchQ = (make, prompt) => L => {
  for (let g = 0; g < 50; g++) {
    const groups = {}, seen = new Set();
    const res = new Set(); while (res.size < 3) res.add(make.res(L));
    let ok = true;
    for (const r of res) { const ex = new Set(); for (let k = 0; k < 40 && ex.size < 2; k++) { const e = make.expr(r, L); if (e && !seen.has(e)) { ex.add(e); seen.add(e); } } if (ex.size < 2) { ok = false; break; } groups[String(r)] = [...ex]; }
    if (ok) return sortQ(prompt, groups, 2, { hint: 'Számold ki mindegyik kártyát, és tedd ahhoz az eredményhez, amennyi lett!' });
  }
  return null;
};
const M_ADD1 = { res: L => ri(L === 1 ? 5 : 8, L === 1 ? 10 : 18), expr: (r, L) => { if (Math.random() < .7) { const a = ri(0, r); return `${a} + ${r - a}`; } const b = ri(1, L === 1 ? 10 - r || 1 : 20 - r); return r + b <= (L === 1 ? 10 : 20) ? `${r + b} − ${b}` : null; } };
const M_ADD2 = { res: L => (L === 1 ? ri(2, 9) * 10 : ri(20, 99)), expr: r => { if (Math.random() < .6) { const a = ri(1, r - 1); return `${a} + ${r - a}`; } const b = ri(1, 40); return r + b <= 100 ? `${r + b} − ${b}` : null; } };
const M_MUL = { res: () => pick([12, 18, 24, 36, 16, 20, 30, 40, 8, 6]), expr: r => { const ds = []; for (let a = 1; a <= 10; a++) if (r % a === 0 && r / a <= 10) ds.push(a); const a = pick(ds); return `${a} · ${r / a}`; } };
const M_DIV3 = { res: () => ri(2, 9), expr: r => { const b = ri(2, 10); return `${r * b} : ${b}`; } };
const M_BIG = { res: () => ri(2, 9) * 100, expr: r => { const t = Math.random(); if (t < .4) { const a = ri(1, r / 10 - 1) * 10; return `${a} + ${r - a}`; } if (t < .7) { const b = ri(1, 30) * 10; return `${r + b} − ${b}`; } const ds = [2, 4, 5, 10].filter(d => r % d === 0); const d = pick(ds); return `${r / d} · ${d}`; } };

/* ---------- number cards: build the largest / smallest number; order numbers ---------- */
const digitsQ = n => L => {
  const ds = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, n), big = Math.random() < .5;
  let ans = ds.slice().sort((a, b) => big ? b - a : a - b);
  if (!big && ans[0] === 0) { const k = ans.findIndex(d => d > 0); ans = [ans[k], ...ans.filter((_, i) => i !== k)]; }
  return { type: 'build', prompt: `Rakd ki a <b>${big ? 'legnagyobb' : 'legkisebb'}</b> ${({ 2: 'kétjegyű', 3: 'háromjegyű', 4: 'négyjegyű' })[n]} számot ezekből a számkártyákból!`, answer: ans.map(String), tiles: shuffle(ds.map(String)), hint: big ? 'A legnagyobb számjegy kerüljön előre, a legnagyobb helyi értékre!' : 'A legkisebb számjegy kerüljön előre, de 0-val nem kezdődhet a szám!', explain: ans.join('') };
};
const orderQ = (lo, hi, k) => L => {
  const set = new Set(); while (set.size < k) set.add(ri(lo, hi)); const up = Math.random() < .6, ans = [...set].sort((a, b) => up ? a - b : b - a);
  return { type: 'build', prompt: `Rakd ${up ? 'növekvő' : 'csökkenő'} sorrendbe! Koppints rájuk sorban.`, answer: ans.map(String), tiles: shuffle(ans.map(String)), hint: up ? 'Kezdd a legkisebbel!' : 'Kezdd a legnagyobbal!', explain: ans.join(up ? ' < ' : ' > ') };
};

/* ---------- patterns (grade 1) ---------- */
const PAT_EMO = [['🔴', '🔵', '🟡'], ['🍎', '🍐', '🍌'], ['⭐', '🌙', '☀️'], ['🐶', '🐱', '🐭'], ['▲', '■', '●']];
const patternQ = L => {
  const set = pick(PAT_EMO), unit = pick(L === 1 ? [[0, 1], [0, 0, 1]] : L === 2 ? [[0, 1, 2], [0, 0, 1], [0, 1, 1]] : [[0, 1, 1, 2], [0, 0, 1, 2], [0, 1, 2, 1]]);
  const len = unit.length * 2 + ri(1, unit.length - 1), seq = Array.from({ length: len }, (_, i) => set[unit[i % unit.length]]), ans = set[unit[len % unit.length]];
  const used = [...new Set(unit.map(i => set[i]))];
  return { type: 'choice', prompt: 'Mi jön ezután? Folytasd a mintát!', visual: `<div class="big-emoji pat">${seq.join(' ')} <span class="blank">?</span></div>`, answer: ans, options: shuffle([...new Set([...used, ...set])]).map(v => ({ value: v, html: v })), answerText: ans, hint: 'Keresd meg, melyik rész ismétlődik újra és újra!' };
};

/* ---------- doubling and halving ---------- */
const DBL_STORY = [n => [`Petinek ${n} matricája van, Annának kétszer annyi. Hány matricája van Annának?`, 2 * n], n => [`Egy biciklinek 2 kereke van. Hány kereke van ${n} biciklinek?`, 2 * n],
  n => [`Egy zokni-pár 2 zokniból áll. Hány zokni van ${n} párban?`, 2 * n], n => [`${2 * n} szem cukrot igazságosan elosztunk két gyerek között. Hány szemet kap egy gyerek?`, n],
  n => [`Gondoltam egy számot. A kétszerese ${2 * n}. Melyik számra gondoltam?`, n], n => [`Gondoltam egy számot. A fele ${n}. Melyik számra gondoltam?`, 2 * n], n => [`A kosárban ${2 * n} tojás van. A felét megsütjük. Hány tojás marad?`, n]];
const dblQ = L => { if (Math.random() < (L === 3 ? .6 : .35)) { const n = L === 1 ? ri(1, 5) : ri(L === 2 ? 2 : 3, 10), [p, a] = pick(DBL_STORY)(n); return { type: 'input', prompt: p, answer: a, hint: 'A kétszerese (duplája) azt jelenti: kétszer annyi. A fele: két egyenlő részre osztjuk.' }; }
  if (L === 3 && Math.random() < .4) { const n = pick([4, 8, 12, 16, 20]); return { type: 'input', prompt: `Mennyi ${azN(n)} <b>${n}</b> felének a fele?`, answer: n / 4, hint: `Először felezd meg: ${n} fele ${n / 2}. Aztán azt is felezd meg!` }; }
  { const max = L === 1 ? 5 : 10; if (Math.random() < .5) { const n = ri(1, max); return { type: 'input', prompt: `Mennyi ${azN(n)} <b>${n}</b> duplája (kétszerese)?`, answer: 2 * n, hint: `A dupla azt jelenti: ${n} + ${n}.` }; } const n = ri(1, max); return { type: 'input', prompt: `Mennyi ${azN(2 * n)} <b>${2 * n}</b> fele?`, answer: n, hint: `Melyik számot kell önmagához adni, hogy ${2 * n} legyen?` }; } };

/* ---------- word problems, grade 1 ---------- */
const NAMES1 = [['Anna', 'Annának'], ['Bence', 'Bencének'], ['Zsófi', 'Zsófinak'], ['Máté', 'Máténak'], ['Lili', 'Lilinek'], ['Dani', 'Daninak'], ['Hanna', 'Hannának'], ['Ádám', 'Ádámnak'], ['Emma', 'Emmának'], ['Levente', 'Leventének']];
const ITEMS1 = [['almája', 'Hány almája', '🍎'], ['matricája', 'Hány matricája', '⭐'], ['golyója', 'Hány golyója', '🔵'], ['ceruzája', 'Hány ceruzája', '✏️']];
const word1 = L => {
  const [n, nd] = pick(NAMES1), max = L === 1 ? 10 : 20, t = pick(['plus', 'minus', 'more', 'plus2']);
  if (t === 'plus') { const a = ri(1, max - 2), b = ri(1, max - a), [it, ask, em] = pick(ITEMS1); return { type: 'input', prompt: `${nd} ${a} ${it} van. Kap még ${accN(b)}. ${ask} lesz?`, answer: a + b, visual: `<div class="big-emoji">${em}</div>`, hint: 'Összeadással számolj: amennyi volt, meg amennyit kapott.' }; }
  if (t === 'minus') { const a = ri(3, max), b = ri(1, a - 1); return { type: 'input', prompt: `A fán ${a} madár ült. ${b} elrepült. Hány madár maradt a fán?`, answer: a - b, visual: '<div class="big-emoji">🐦</div>', hint: 'Kivonással számolj: amennyi volt, kevesebb annyival, amennyi elrepült.' }; }
  if (t === 'more') { const a = ri(1, max - 5), b = ri(1, 5); return { type: 'input', prompt: `${n} ${a} éves. A bátyja ${b} évvel idősebb. Hány éves a bátyja?`, answer: a + b, hint: 'Az idősebb több évet jelent: adj hozzá!' }; }
  const a = ri(1, 6), b = ri(1, 6), c = ri(1, Math.max(1, max - a - b)); return { type: 'input', prompt: `A kosárban ${a} piros, ${b} sárga és ${c} zöld alma van. Hány alma van a kosárban összesen?`, answer: a + b + c, visual: '<div class="big-emoji">🧺</div>', hint: 'Add össze mindhárom számot!' };
};

/* ---------- clock: set the hands ---------- */
const clockSet = L => {
  const hh = ri(1, 12), mm = L === 1 ? pick([0, 30]) : L === 2 ? pick([0, 15, 30, 45]) : ri(0, 11) * 5, ans = (hh % 12) * 60 + mm;
  const label = L === 3 ? `${hh}:${String(mm).padStart(2, '0')}` : huTime(hh, mm);
  return { type: 'set', kind: 'clock', prompt: `Állítsd be az órát: <b>${label}</b>`, answer: ans, start: (ans + 60 * ri(2, 5) + (mm ? 0 : 15)) % 720, answerText: `${hh}:${String(mm).padStart(2, '0')}`, hint: 'A kis mutató az órát, a nagy mutató a percet mutatja. Fél óránál a nagy mutató a 6-oson áll, negyednél a 3-ason, háromnegyednél a 9-esen.' };
};

/* ---------- time spans ---------- */
const spanQ = L => {
  const h1 = ri(7, 18), m1 = ri(0, 11) * 5, len = L === 1 ? pick([15, 30, 45, 60]) : L === 2 ? ri(2, 14) * 5 : ri(13, 40) * 5;
  const t2 = h1 * 60 + m1 + len, f = (hh, mm) => `${hh}:${String(mm).padStart(2, '0')}`;
  return { type: 'input', prompt: `Az előadás ${f(h1, m1)}-kor kezdődik, és ${f(Math.floor(t2 / 60), t2 % 60)}-kor ér véget. Hány percig tart?`, answer: len, hint: 'Számolj el a következő egész óráig, aztán add hozzá a többit! 1 óra = 60 perc.' };
};

/* ---------- combinatorics ---------- */
const OUTFITS = [[(a, b) => `Lilinek ${a} pólója és ${b} szoknyája van. Hányféleképpen öltözhet fel, ha egy pólót és egy szoknyát vesz fel?`, '👕 × 👗'],
  [(a, b) => `A fagyizóban ${a}-féle tölcsér és ${b}-féle fagyi van. Hányféle egygombócos fagyit kérhetsz?`, '🍦'],
  [(a, b) => `Bence ${a} sapka és ${b} sál közül választ. Hányféleképpen választhat egy sapkát és egy sálat?`, '🧢 × 🧣'],
  [(a, b) => `A menüben ${a}-féle leves és ${b}-féle főétel van. Hányféle ebédet állíthatsz össze egy levesből és egy főételből?`, '🍲 × 🍝'],
  [(a, b) => `Annának ${a} színes ceruzája és ${b} filctolla van. Hányféleképpen választhat ki egy ceruzát és egy filctollat?`, '✏️ × 🖊️'],
  [(a, b) => `A háztól a parkig ${a} út vezet, a parktól az iskoláig ${b} út. Hányféleképpen juthatsz el a parkon át az iskolába?`, '🏠 → 🌳 → 🏫'],
  [(a, b) => `Egy szendvicshez ${a}-féle kenyér és ${b}-féle feltét közül választhatsz. Hányféle szendvicset készíthetsz egy kenyérből és egy feltétből?`, '🍞 × 🧀']];
const combiQ = L => {
  const t = L === 1 ? 'outfit' : pick(L === 2 ? ['outfit', 'cards2', 'order3'] : ['outfit', 'cards3', 'order3', 'hands', 'cards2']);
  if (t === 'outfit') { const a = ri(2, L === 1 ? 3 : 5), b = ri(2, L === 1 ? 3 : 4), [mk, em] = pick(OUTFITS); return { type: 'input', prompt: mk(a, b), answer: a * b, visual: `<div class="big-emoji">${em}</div>`, hint: `Az első dolog mindegyik választásához ${b}-féle második választható. Ez összesen ${a} · ${b}. Rajzold le, ha segít!` }; }
  if (t === 'cards2') { const ds = shuffle([1, 2, 3, 4, 5, 6, 7]).slice(0, 3).sort(); return { type: 'input', prompt: `Hány különböző kétjegyű számot rakhatsz ki ezekből a kártyákból: ${ds.join(', ')}? (Egy kártyát egy számban csak egyszer használhatsz.)`, answer: 6, hint: 'Az első helyre 3 kártya kerülhet, a második helyre a maradék 2: 3 · 2.' }; }
  if (t === 'cards3') { const ds = shuffle([1, 2, 3, 4, 5, 6, 7]).slice(0, 3).sort(); return { type: 'input', prompt: `Hány különböző háromjegyű számot rakhatsz ki ${azN(ds[0])} ${ds.join(', ')} kártyákból, ha mindhármat felhasználod?`, answer: 6, hint: 'Az első helyre 3, a másodikra 2, a harmadikra 1 kártya marad: 3 · 2 · 1.' }; }
  if (t === 'order3') return { type: 'input', prompt: 'Hányféle sorrendben állhat be 3 gyerek a sorba?', answer: 6, hint: 'Az első helyre 3 gyerek állhat, a másodikra 2, a harmadikra 1: 3 · 2 · 1.' };
  const n = ri(3, 5); return { type: 'input', prompt: `${n} barát találkozik, és mindenki mindenkivel egyszer kezet fog. Hány kézfogás lesz?`, answer: n * (n - 1) / 2, hint: 'Rajzold le pontokkal, és kösd össze mindegyiket mindegyikkel! Számold a vonalakat.' };
};

/* ---------- data: pictograms and bar charts ---------- */
function barSvg(labels, vals, max, unit) {
  const W = 380, H = 230, x0 = 46, y0 = 190, bw = 46, gap = (W - x0 - labels.length * bw) / (labels.length + 1), Y = v => y0 - v / max * 160;
  let s = '';
  for (let v = 0; v <= max; v += unit) s += `<line x1="${x0}" y1="${Y(v)}" x2="${W - 6}" y2="${Y(v)}" class="s-ink" stroke-width="${v ? .6 : 2}" opacity="${v ? .35 : 1}"/>` + ((v / unit) % (max / unit > 8 ? 2 : 1) === 0 ? `<text x="${x0 - 8}" y="${Y(v) + 5}" text-anchor="end" font-size="14" class="f-ink">${v}</text>` : '');
  labels.forEach((l, i) => { const x = x0 + gap + i * (bw + gap); s += `<rect x="${x}" y="${Y(vals[i])}" width="${bw}" height="${y0 - Y(vals[i])}" rx="4" fill="${['#4dabf7', '#ff922b', '#51cf66', '#cc5de8', '#fcc419'][i]}" stroke="#1d2742" stroke-width="1.5"/><text x="${x + bw / 2}" y="${y0 + 22}" text-anchor="middle" font-size="28">${l}</text>`; });
  return svg(W, H + 10, s, 'barchart');
}
const DATA_SETS = [['Kedvenc gyümölcsök', ['🍎', '🍌', '🍓', '🍐'], 'gyereknek'], ['Állatok a tanyán', ['🐔', '🐄', '🐖', '🐑'], 'állat'], ['Eladott fagyik', ['🍦', '🍨', '🍧', '🧁'], 'darab']];
const dataQ = g => L => {
  const [title, labels, what] = pick(DATA_SETS), unit = g <= 2 ? 1 : g === 3 ? 2 : 5, max = unit * (g <= 2 ? 8 : 10);
  const vals = labels.map(() => ri(1, max / unit) * unit);
  if (g === 1 || (g === 2 && Math.random() < .5)) {
    const i = ri(0, 3), v = Math.min(vals[i], 9) || 1;
    const rows = labels.map((l, k) => `<div class="pict"><b>${l}</b> ${'●'.repeat(Math.min(vals[k], 9))}</div>`).join('');
    return { type: 'input', prompt: `${title}: hány pöttyöt kapott a ${labels[i]}?`, visual: `<div class="pictwrap">${rows}</div>`, answer: Math.min(vals[i], 9), hint: 'Számold meg a pöttyöket a jel mellett!' };
  }
  const vis = barSvg(labels, vals, max, unit), r = Math.random(), i = ri(0, 3); let j = ri(0, 3); while (j === i) j = ri(0, 3);
  if (r < .4) return { type: 'input', prompt: `${title}: mennyit mutat a ${labels[i]} oszlopa?`, visual: vis, answer: vals[i], hint: `Kövesd az oszlop tetejét balra, a számokhoz! A vonalak ${byN(unit)} követik egymást.` };
  if (r < .65 && new Set(vals).size === 4) { const mx = labels[vals.indexOf(Math.max(...vals))]; return { type: 'choice', prompt: `${title}: melyikből van a legtöbb?`, visual: vis, answer: mx, options: labels.map(v => ({ value: v, html: v })), answerText: mx, hint: 'Keresd a legmagasabb oszlopot!' }; }
  if (r < .85 && vals[i] !== vals[j]) { const [a, b] = vals[i] > vals[j] ? [i, j] : [j, i]; return { type: 'input', prompt: `${title}: mennyivel több ${labels[a]}, mint ${labels[b]}?`, visual: vis, answer: vals[a] - vals[b], hint: 'Olvasd le mindkét oszlopot, és vond ki a kisebbet a nagyobból!' }; }
  return { type: 'input', prompt: `${title}: mennyi a négy oszlop együtt?`, visual: vis, answer: vals.reduce((a, b) => a + b, 0), hint: 'Olvasd le az oszlopokat egyenként, és add össze őket!' };
};

/* ---------- solids (testek) ---------- */
const SOLIDS = { 'kocka': '🎲', 'gömb': '⚽', 'henger': '🥫', 'kúp': '🍦', 'téglatest': '📦', 'gúla': '⛺' };
const SOLID_FACTS = [
  [1, 'Milyen test a labda?', 'gömb', ['kocka', 'henger', 'téglatest'], 'A gömb mindenhol gömbölyű, nincs éle, nincs csúcsa.'],
  [1, 'Milyen test a konzervdoboz?', 'henger', ['gömb', 'kúp', 'kocka'], 'A hengernek két kör alakú lapja és egy gömbölyű palástja van.'],
  [1, 'Milyen test a cipősdoboz?', 'téglatest', ['kocka', 'gömb', 'kúp'], 'A téglatestnek 6 téglalap alakú lapja van.'],
  [1, 'Milyen alakú a fagylalttölcsér?', 'kúp', ['henger', 'gömb', 'kocka'], 'A kúpnak egy kör alakú lapja és egy csúcsa van.'],
  [2, 'Hány lapja van a kockának?', '6', ['4', '8', '12'], 'Gondolj a dobókockára: 1-től 6-ig minden lapján más szám van.'],
  [2, 'Melyik test gurul el bármerre?', 'a gömb', ['a kocka', 'a téglatest', 'a gúla'], 'A gömbnek nincs lapja, ezért bármerre gurul.'],
  [2, 'Milyen alakúak a kocka lapjai?', 'négyzetek', ['körök', 'háromszögek', 'téglalapok, amelyek nem négyzetek'], 'A kocka 6 lapja egybevágó négyzet.'],
  [2, 'Hány csúcsa van a kúpnak?', '1', ['0', '2', '4'], 'A kúp hegye a csúcsa.'],
  [3, 'Hány éle van a kockának?', '12', ['6', '8', '10'], 'Fent 4, lent 4, oldalt 4 él: 12.'],
  [3, 'Hány csúcsa van a kockának?', '8', ['6', '12', '4'], 'Fent 4 és lent 4 csúcs: 8.'],
  [3, 'Hány lapja van a négyzet alapú gúlának?', '5', ['4', '6', '8'], 'Egy négyzet alap és 4 háromszög oldallap.'],
  [3, 'Melyik testnek nincs se éle, se csúcsa?', 'a gömbnek', ['a kockának', 'a kúpnak', 'a hengernek'], 'A gömb felszíne mindenhol görbe.']
];
const SOLID_TBL = [['kocka', 6, 12, 8], ['téglatest', 6, 12, 8], ['négyzet alapú gúla', 5, 8, 5], ['háromszög alapú gúla', 4, 6, 4], ['háromszög alapú hasáb', 5, 9, 6], ['ötszög alapú hasáb', 7, 15, 10]];
const solidCount = L => { const pool = L === 2 ? SOLID_TBL.slice(0, 3) : SOLID_TBL, [n, f, e, v] = pick(pool), k = pick([['lapja', f], ['éle', e], ['csúcsa', v]]); return { type: 'input', prompt: `Hány ${k[0]} van ${artOf(n)} <b>${n.replace(/a$/, 'á')}${/test$/.test(n) ? 'nek' : 'nak'}</b>?`, answer: k[1], hint: 'Lap: a test sík felülete. Él: ahol két lap találkozik. Csúcs: ahol az élek találkoznak.' }; };
const solidName = () => { const n = pick(Object.keys(SOLIDS)); return { type: 'choice', prompt: 'Milyen test alakú ez a tárgy?', visual: `<div class="big-emoji">${SOLIDS[n]}</div>`, answer: n, options: shuffle([n, ...shuffle(Object.keys(SOLIDS).filter(x => x !== n)).slice(0, 3)]).map(v => ({ value: v, html: v })), answerText: n, hint: 'Dobókocka: kocka. Labda: gömb. Konzervdoboz: henger. Tölcsér: kúp. Doboz: téglatest. Sátor: gúla.' }; };
const SOLID_SORT = L => sortQ('Elgurul vagy nem gurul? Válogasd szét!', { 'elgurul': [['gömb', '⚽'], ['henger', '🥫'], ['kúp', '🍦']], 'nem gurul': [['kocka', '🎲'], ['téglatest', '📦'], ['gúla', '⛺']] }, 2, { hint: 'Amelyiknek van gömbölyű része, az el tud gurulni.' });
const solidsQ = L => { const r = Math.random(); if (r < .15) return SOLID_SORT(L); if (r < .35) return L === 1 ? solidName() : solidCount(L); if (r < .45) return solidName(); return factQ(pick(SOLID_FACTS.filter(f => f[0] === L))); };

/* ---------- mirror symmetry ---------- */
const SYM_LETTERS = { yes: ['A', 'H', 'M', 'O', 'T', 'U', 'V', 'W', 'X', 'Y', 'B', 'C', 'D', 'E'], no: ['F', 'G', 'J', 'L', 'N', 'P', 'Q', 'R', 'S', 'Z'] };
const symQ2 = L => {
  const r = Math.random();
  if (r < .45) { const y = pick(SYM_LETTERS.yes); return mcq('Melyik betű tengelyesen szimmetrikus (két fele egymás tükörképe)?', y, shuffle(SYM_LETTERS.no).slice(0, 3), { fmt: v => `<span class="bigl">${v}</span>`, hint: 'Képzelj egy tükröt a betű közepére (függőlegesen vagy vízszintesen)! Ha a két fele ugyanolyan, szimmetrikus.' }); }
  if (r < .7) { const n = pick(SYM_LETTERS.no); return mcq('Melyik betű NEM tengelyesen szimmetrikus?', n, shuffle(SYM_LETTERS.yes).slice(0, 3), { fmt: v => `<span class="bigl">${v}</span>`, hint: 'Keresd azt, amelyiknek sehogy sem lehet tükörtengelyt húzni.' }); }
  const [q, a, w, hn] = pick([['Hány szimmetriatengelye van a négyzetnek?', '4', ['1', '2', '8'], 'Két átló és két középvonal.'], ['Hány szimmetriatengelye van a téglalapnak (amely nem négyzet)?', '2', ['1', '4', '0'], 'A két középvonala. Az átlói nem tengelyek!'], ['Hány szimmetriatengelye van a szabályos háromszögnek?', '3', ['1', '2', '6'], 'Minden csúcsából a szemközti oldal felezőpontjába.'], ['Melyiknek van végtelen sok szimmetriatengelye?', 'a körnek', ['a négyzetnek', 'a téglalapnak', 'a háromszögnek'], 'A kör bármely átmérője tükörtengely.']]);
  return mcq(q, a, w, { fmt: v => v, hint: hn });
};

/* ---------- function machine (szabályjáték) ---------- */
const machineQ = g => L => {
  const rules = g <= 2 ? [[x => x + 3, '+ 3'], [x => x + 5, '+ 5'], [x => x - 2, '− 2'], [x => x * 2, '· 2'], [x => x + 10, '+ 10']] : [[x => x * 3, '· 3'], [x => x * 4, '· 4'], [x => x * 2 + 1, '· 2 + 1'], [x => x * 10, '· 10'], [x => x * 5 - 2, '· 5 − 2'], [x => x + 25, '+ 25']];
  const [f, name] = pick(rules), xs = shuffle(Array.from({ length: 9 }, (_, i) => i + 2)).slice(0, 4).sort((a, b) => a - b);
  const table = `<table class="fmach"><tr><th>be</th>${xs.map(x => `<td>${x}</td>`).join('')}</tr><tr><th>ki</th>${xs.map((x, i) => `<td>${i === 3 ? '?' : f(x)}</td>`).join('')}</tr></table>`;
  if (Math.random() < .5) return { type: 'input', prompt: 'Szabályjáték: a gép minden számmal ugyanazt csinálja. Mi kerül a kérdőjel helyére?', visual: table, answer: f(xs[3]), hint: 'Nézd meg, mi lett a többi számból! Mi a szabály?' };
  return mcq('Szabályjáték: mi a gép szabálya? (A „be” számokból lettek a „ki” számok.)', name, shuffle(rules.filter(r => r[1] !== name)).slice(0, 3).map(r => r[1]), { visual: table.replace('>?<', `>${f(xs[3])}<`), fmt: v => `<b>${v}</b>`, hint: 'Próbáld ki mindegyik szabályt az első számon!' });
};

/* ---------- grade 4: fractions on a picture, estimation ---------- */
const estimQ = L => { const a = ri(21, 89), b = ri(21, 89), ex = a * b, near = Math.round(a / 10) * 10 * Math.round(b / 10) * 10; return mcq(`Becsüld meg kerekítéssel: <b>${a} · ${b}</b> körülbelül mennyi?`, near, [near * 10, Math.round(near / 10), near + 1000 * (near > 2000 ? -1 : 1)].filter(x => x > 0 && x !== near), { fmt: v => `≈ ${fmt(v)}`, hint: `Kerekítsd tízesekre: ${Math.round(a / 10) * 10} · ${Math.round(b / 10) * 10}. (A pontos érték: ${fmt(ex)}.)` }); };

/* ---------- add the topics to the grade pages ---------- */
const addTopics = (pid, list) => PAGES[pid].topics.push(...list);
addTopics('matek-1', [
  { id: 'numline', sample: '0 — 20', name: 'Számegyenes', desc: 'Koppints a szám helyére a számegyenesen!', gen: nlGen(1) },
  { id: 'match', sample: '3+4 → 7', name: 'Párosító', desc: 'Válogasd a műveleteket az eredményükhöz!', gen: matchQ(M_ADD1, 'Melyik eredményhez tartozik? Válogasd szét!') },
  { id: 'pyramid', sample: '△ 3+5', name: 'Számpiramis', desc: 'Minden tégla a két alatta lévő összege.', gen: pyramidQ(0, 4, 3) },
  { id: 'dbl', sample: '4 → 8', name: 'Dupla és fele', desc: 'Kétszerezés és felezés.', gen: dblQ },
  { id: 'pattern', sample: '🔴🔵🔴?', name: 'Minták', desc: 'Mi jön ezután? Folytasd a mintát!', gen: patternQ },
  { id: 'order', sample: '3 < 7 < 12', name: 'Sorba rendezés', desc: 'Növekvő és csökkenő sorrend.', gen: L => orderQ(0, L === 1 ? 10 : 20, L === 3 ? 5 : 4)(L) },
  { id: 'clockset', sample: '🕒', name: 'Állítsd be az órát!', desc: 'Forgasd a mutatókat egész és fél órára.', gen: L => clockSet(L === 3 ? 2 : 1) },
  { id: 'word', sample: 'Anna 5 almája…', name: 'Szöveges feladatok', desc: 'Kis történetek összeadással, kivonással.', gen: word1 },
  { id: 'open', sample: '□ + 4 < 9', name: 'Nyitott mondatok', desc: 'Koppints minden számra, amely igazzá teszi!', gen: openQ(1) },
  { id: 'data', sample: '● ● ●', name: 'Adatok, táblázatok', desc: 'Olvasd le a képes táblázatot!', gen: dataQ(1) }
]);
addTopics('matek-2', [
  { id: 'numline', sample: '0 — 100', name: 'Számegyenes', desc: 'Tízesével, ötösével beosztott számegyenes.', gen: nlGen(2) },
  { id: 'match', sample: '6·4 → 24', name: 'Párosító', desc: 'Válogasd a műveleteket az eredményükhöz!', gen: L => L === 3 ? matchQ(M_MUL, 'Melyik szorzat mennyi? Válogasd szét!')(L) : matchQ(M_ADD2, 'Melyik eredményhez tartozik? Válogasd szét!')(L) },
  { id: 'pyramid', sample: '△ 23+15', name: 'Számpiramis', desc: 'Minden tégla a két alatta lévő összege.', gen: L => pyramidQ(L === 1 ? 2 : 3, L === 3 ? 12 : 20, L === 3 ? 4 : 3)(L) },
  { id: 'digits', sample: '7 · 2 → 72', name: 'Számkártyák', desc: 'Rakd ki a legnagyobb, a legkisebb számot!', gen: digitsQ(2) },
  { id: 'order', sample: '17 < 45 < 90', name: 'Sorba rendezés', desc: 'Számok 100-ig növekvő és csökkenő sorrendben.', gen: orderQ(1, 100, 4) },
  { id: 'clockset', sample: '🕒', name: 'Állítsd be az órát!', desc: 'Egész, negyed, fél, háromnegyed.', gen: L => clockSet(L === 1 ? 1 : 2) },
  { id: 'even', sample: '2 4 6', name: 'Páros keresés', desc: 'Koppints az összes páros vagy páratlan számra!', gen: evenFind },
  { id: 'open', sample: '□ · 3 > 15', name: 'Nyitott mondatok', desc: 'Melyik szám teszi igazzá?', gen: L => openQ(L === 1 ? 1 : 2)(L) },
  { id: 'combi', sample: '👕 × 👗', name: 'Hányféleképpen?', desc: 'Párosítások, sorrendek összeszámolása.', gen: L => combiQ(Math.min(L, 2)) },
  { id: 'data', sample: '📊', name: 'Adatok, diagramok', desc: 'Képes táblázat és oszlopdiagram olvasása.', gen: dataQ(2) },
  { id: 'machine', sample: 'be → ki', name: 'Szabályjáték', desc: 'Találd ki a gép szabályát!', gen: machineQ(2) }
]);
addTopics('matek-3', [
  { id: 'numline', sample: '0 — 1000', name: 'Számegyenes', desc: 'Százasával, ötvenesével, tízesével beosztva.', gen: nlGen(3) },
  { id: 'match', sample: '56:7 → 8', name: 'Párosító', desc: 'Szorzás és osztás eredménye szerint válogass!', gen: L => L === 1 ? matchQ(M_MUL, 'Melyik szorzat mennyi? Válogasd szét!')(L) : L === 2 ? matchQ(M_DIV3, 'Melyik hányados mennyi? Válogasd szét!')(L) : matchQ(M_BIG, 'Melyik eredményhez tartozik? Válogasd szét!')(L) },
  { id: 'pyramid', sample: '△ 120+85', name: 'Számpiramis', desc: 'Háromjegyű számokkal is.', gen: L => pyramidQ(L === 1 ? 10 : 20, L === 1 ? 60 : L === 2 ? 240 : 120, L === 3 ? 4 : 3)(L) },
  { id: 'magic', sample: '▦ 15', name: 'Bűvös négyzet', desc: 'Minden sorban, oszlopban és átlóban ugyanannyi.', gen: magicQ(L => L === 1 ? 0 : ri(1, 20)) },
  { id: 'digits', sample: '5·0·8 → 850', name: 'Számkártyák', desc: 'Rakd ki a legnagyobb, a legkisebb háromjegyű számot!', gen: digitsQ(3) },
  { id: 'order', sample: '305 < 350 < 503', name: 'Sorba rendezés', desc: 'Háromjegyű számok sorba rakása.', gen: orderQ(100, 999, 4) },
  { id: 'clockset', sample: '🕒', name: 'Állítsd be az órát!', desc: 'Óra és perc, 5 percre pontosan.', gen: L => clockSet(L === 1 ? 2 : 3) },
  { id: 'span', sample: '8:15 → 9:00', name: 'Időtartam', desc: 'Mennyi ideig tart? Kezdés és befejezés.', gen: L => spanQ(Math.min(L, 2)) },
  { id: 'open', sample: '□ · 7 < 65', name: 'Nyitott mondatok', desc: 'Egyenlőtlenségek megoldása próbálgatással.', gen: L => openQ(L === 1 ? 2 : 3)(L) },
  { id: 'combi', sample: '1 2 3 → 6', name: 'Hányféleképpen?', desc: 'Párosítások, sorrendek, számkártyák.', gen: L => combiQ(Math.min(L + 1, 3)) },
  { id: 'data', sample: '📊', name: 'Diagramok', desc: 'Oszlopdiagram olvasása, összehasonlítás.', gen: dataQ(3) },
  { id: 'solids', sample: '🎲 ⚽ 🥫', name: 'Testek', desc: 'Kocka, téglatest, gömb, henger, kúp, gúla.', gen: L => solidsQ(Math.min(L, 2)) },
  { id: 'sym', sample: 'A | A', name: 'Tükrözés, szimmetria', desc: 'Tengelyesen szimmetrikus alakzatok.', gen: symQ2 },
  { id: 'machine', sample: 'be → ki', name: 'Szabályjáték', desc: 'Találd ki a gép szabályát!', gen: machineQ(3) }
]);
addTopics('matek-4', [
  { id: 'numline', sample: '−10 … 10 000', name: 'Számegyenes', desc: 'Ezresével beosztott és negatív számegyenes.', gen: nlGen(4) },
  { id: 'divis', sample: '135 : 5 ✓', name: 'Oszthatóság', desc: 'Koppints az összes osztható számra!', gen: divisQ },
  { id: 'magic', sample: '▦ 45', name: 'Bűvös négyzet', desc: 'Hiányzó számok a bűvös négyzetben.', gen: magicQ(L => ri(5, 30) * (L === 3 ? 10 : 1)) },
  { id: 'pyramid', sample: '△ 1250', name: 'Számpiramis', desc: 'Nagyobb számokkal, több sorral.', gen: L => pyramidQ(L === 1 ? 50 : 100, L === 1 ? 400 : 900, L === 1 ? 3 : 4)(L) },
  { id: 'digits', sample: '4·0·7·2', name: 'Számkártyák', desc: 'Rakd ki a legnagyobb, a legkisebb négyjegyű számot!', gen: digitsQ(4) },
  { id: 'span', sample: '1 ó 25 p', name: 'Időtartam', desc: 'Hosszabb időtartamok percben.', gen: L => spanQ(Math.max(2, L)) },
  { id: 'combi', sample: '3·2·1', name: 'Kombinatorika', desc: 'Sorrendek, kézfogások, számkártyák.', gen: L => combiQ(3) },
  { id: 'data', sample: '📊', name: 'Diagramok', desc: 'Oszlopdiagram, összehasonlítás, összeg.', gen: dataQ(4) },
  { id: 'solids', sample: '🎲 ⛺', name: 'Testek', desc: 'Lapok, élek, csúcsok.', gen: L => solidsQ(Math.max(2, L)) },
  { id: 'sym', sample: 'A | A', name: 'Tükrözés, szimmetria', desc: 'Szimmetriatengelyek.', gen: symQ2 },
  { id: 'machine', sample: '· 5 − 2', name: 'Szabályjáték', desc: 'Kétlépéses szabályok is.', gen: machineQ(4) },
  { id: 'estim', sample: '48·31 ≈ 1500', name: 'Becslés', desc: 'Kerekítés és becslés szorzásnál.', gen: estimQ }
]);


/* ===== Magyar 1: betűtanulás ===== */
const ALL_G = ['a', 'm', 'e', 't', 'o', 'l', 'i', 's', 'á', 'n', 'r', 'z', 'é', 'k', 'ó', 'u', 'b', 'd', 'ö', 'p', 'g', 'h', 'j', 'f', 'ú', 'í', 'v', 'ő', 'c', 'ü', 'ű', 'sz', 'zs', 'cs', 'gy', 'ny', 'ty', 'ly', 'dz', 'dzs'];
const DEFAULT_G = ['a', 'm', 'e', 't', 'o', 'l', 'i', 's', 'á', 'n'];
const VOWELS = new Set(['a', 'á', 'e', 'é', 'i', 'í', 'o', 'ó', 'ö', 'ő', 'u', 'ú', 'ü', 'ű']);
const DIGR = ['dzs', 'dz', 'cs', 'gy', 'ly', 'ny', 'sz', 'ty', 'zs'];
const CONF = {
  b: ['d', 'p', 'h'], d: ['b', 'g', 'p'], p: ['b', 'd', 'g'], g: ['gy', 'p', 'q'], m: ['n', 'r'], n: ['m', 'r', 'h'], r: ['n', 'm'], h: ['k', 'n', 'b'], k: ['h', 'r'],
  a: ['á', 'o', 'e'], á: ['a', 'é'], e: ['é', 'a', 'o'], é: ['e', 'á'], i: ['í', 'l', 'j'], í: ['i'], o: ['ó', 'a', 'ö'], ó: ['o', 'ő'], ö: ['ő', 'o', 'ü'], ő: ['ö', 'ó', 'ű'],
  u: ['ú', 'ü', 'v'], ú: ['u', 'ű'], ü: ['ű', 'u', 'ö'], ű: ['ü', 'ú', 'ő'], l: ['i', 't', 'j'], t: ['l', 'f'], f: ['t', 'l'], j: ['i', 'l'], s: ['sz', 'z', 'zs'],
  z: ['s', 'sz', 'zs'], sz: ['s', 'z', 'cs'], zs: ['z', 's', 'cs'], c: ['cs', 'e', 'o'], cs: ['c', 'sz', 'zs'], gy: ['g', 'ny', 'ty'], ny: ['n', 'gy', 'ty'], ty: ['t', 'gy', 'ny'], ly: ['l', 'j'], v: ['u', 'b']
};
const cap = g => g[0].toUpperCase() + g.slice(1);
const tok = w => { const out = []; w = w.toLowerCase(); for (let i = 0; i < w.length;) { const d = DIGR.find(x => w.startsWith(x, i)); if (d) { out.push(d); i += d.length; } else { out.push(w[i]); i++; } } return out; };

const PICT = [
  ['alma', '🍎'], ['autó', '🚗'], ['ajtó', '🚪'], ['ágy', '🛏️'], ['béka', '🐸'], ['busz', '🚌'], ['bohóc', '🤡'], ['banán', '🍌'], ['bicikli', '🚲'],
  ['cica', '🐱'], ['citrom', '🍋'], ['cipő', '👟'], ['csiga', '🐌'], ['csillag', '⭐'], ['csésze', '☕'], ['csirke', '🐔'], ['dinnye', '🍉'], ['doboz', '📦'], ['dob', '🥁'],
  ['egér', '🐭'], ['elefánt', '🐘'], ['eper', '🍓'], ['esernyő', '☂️'], ['égő', '💡'], ['ékszer', '💍'], ['fa', '🌳'], ['fagyi', '🍦'], ['fül', '👂'], ['farkas', '🐺'],
  ['gomba', '🍄'], ['gitár', '🎸'], ['galamb', '🕊️'], ['gyertya', '🕯️'], ['gyűrű', '💍'], ['gyerek', '🧒'], ['ház', '🏠'], ['hal', '🐟'], ['hó', '❄️'], ['hold', '🌙'], ['hajó', '🚢'], ['hegy', '⛰️'],
  ['ing', '👕'], ['iskola', '🏫'], ['íj', '🏹'], ['jég', '🧊'], ['juh', '🐑'], ['kutya', '🐶'], ['kéz', '✋'], ['kacsa', '🦆'], ['kenyér', '🍞'], ['kulcs', '🔑'], ['kalap', '🎩'], ['kanál', '🥄'],
  ['labda', '⚽'], ['lámpa', '💡'], ['lepke', '🦋'], ['léggömb', '🎈'], ['ló', '🐴'], ['majom', '🐒'], ['maci', '🧸'], ['malac', '🐷'], ['méh', '🐝'], ['mókus', '🐿️'], ['mama', '👩'],
  ['nap', '☀️'], ['narancs', '🍊'], ['nadrág', '👖'], ['nő', '👩'], ['nyúl', '🐰'], ['nyuszi', '🐇'], ['orr', '👃'], ['olló', '✂️'], ['oroszlán', '🦁'], ['óra', '🕐'], ['ökör', '🐂'], ['ősz', '🍂'], ['őz', '🦌'],
  ['pók', '🕷️'], ['paprika', '🫑'], ['pizza', '🍕'], ['pillangó', '🦋'], ['róka', '🦊'], ['rák', '🦀'], ['repülő', '✈️'], ['ruha', '👗'], ['sapka', '🧢'], ['sün', '🦔'], ['sajt', '🧀'], ['sál', '🧣'], ['sárkány', '🐉'],
  ['szív', '❤️'], ['szék', '🪑'], ['szemüveg', '👓'], ['szőlő', '🍇'], ['tehén', '🐄'], ['tigris', '🐯'], ['tojás', '🥚'], ['torta', '🎂'], ['tök', '🎃'], ['tea', '🍵'], ['tűz', '🔥'], ['tyúk', '🐔'],
  ['uszoda', '🏊'], ['ujj', '☝️'], ['uborka', '🥒'], ['út', '🛣️'], ['újság', '📰'], ['üveg', '🍾'], ['űrhajó', '🚀'], ['vonat', '🚆'], ['víz', '💧'], ['virág', '🌸'], ['vár', '🏰'], ['veréb', '🐦'],
  ['zebra', '🦓'], ['zokni', '🧦'], ['zászló', '🚩'], ['zsiráf', '🦒']
];
const READ_EXTRA = ['ima', 'atom', 'malom', 'motel', 'mese', 'ital', 'most', 'este', 'sima', 'tele', 'olaj', 'tollas', 'asztal', 'anya', 'apa', 'ami', 'oda', 'ide', 'ez', 'az', 'is', 'itt', 'ott', 'nem', 'igen', 'rés', 'rizs', 'retek', 'perec', 'pad', 'dal', 'disznó', 'bokor', 'bors', 'cukor', 'dió', 'fej', 'fák', 'hős', 'kés', 'lúd', 'rét', 'szó', 'tó', 'utca', 'zöld'];
const WORDS = [...new Set([...PICT.map(p => p[0]), ...READ_EXTRA])];

const Lset = () => new Set(window.LETTERS_OVERRIDE || store.get('tt.letters', DEFAULT_G));
const okTok = (w, L) => tok(w).every(g => L.has(g));
const consOn = L => [...L].filter(g => !VOWELS.has(g) && g !== 'ly' && g !== 'dz' && g !== 'dzs');
const vowOn = L => [...L].filter(g => VOWELS.has(g));
const needLetters = n => () => Lset().size < n ? `Jelölj be legalább ${n} betűt a szülői beállításban.` : null;
const needSyl = () => { const L = Lset(); return consOn(L).length < 1 || vowOn(L).length < 1 ? 'Kell legalább egy magánhangzó és egy mássalhangzó.' : null; };
const disp = (g, up) => up ? cap(g) : g;

function distract(letter, pool, k) {
  const sim = (CONF[letter] || []).filter(x => pool.includes(x));
  const rest = shuffle(pool.filter(x => x !== letter && !sim.includes(x)));
  return [...shuffle(sim), ...rest].slice(0, k);
}
function makeSyl(L, kind) {
  const C = consOn(L), V = vowOn(L);
  const c = () => pick(C), v = () => pick(V);
  const parts = kind === 'cv' ? [c(), v()] : kind === 'vc' ? [v(), c()] : [c(), v(), c()];
  return parts;
}

const MG = {
  find(L) {
    const set = Lset(), pool = [...set], target = pick(pool);
    const nT = L === 1 ? 3 : L === 2 ? 4 : 5;
    const fillers = distract(target, pool, 6);
    const cells = [];
    for (let i = 0; i < nT; i++) cells.push({ g: target, t: true });
    while (cells.length < 12) cells.push({ g: pick(fillers), t: false });
    const arr = shuffle(cells).map(c => ({ ...c, up: L >= 2 && Math.random() < .35 }));
    return {
      type: 'find', prompt: `Koppints az összes <span class="blank">${target}</span> betűre!`, target,
      cells: arr.map(c => disp(c.g, c.up)), targets: arr.map((c, i) => c.t ? i : -1).filter(i => i >= 0),
      answerText: `${nT} db „${target}” betű (zölddel jelöltem őket, narancs: ami kimaradt vagy tévedés)`,
      hint: `Keresd a ${target} betűt. Nagy és kis betű is lehet: ${cap(target)} és ${target}.`
    };
  },
  first(L) {
    const set = Lset(), pool = PICT.filter(([w]) => set.has(tok(w)[0]));
    const [w, em] = pick(pool), g = tok(w)[0], gl = [...set];
    const up = L >= 2;
    const wrongs = distract(g, gl, L === 1 ? 2 : 3);
    return mcq('Melyik betűvel kezdődik a kép neve?', g, wrongs, {
      visual: `<div class="big-emoji" role="img" aria-label="kép">${em}</div>`, fmt: v => disp(v, up),
      say: w, autoSpeak: false, explain: `A kép neve: <b>${w}</b>.`,
      hint: 'Mondd ki magadban a szót, és figyeld meg, mivel kezdődik.'
    });
  },
  hear(L) {
    const set = Lset(), C = consOn(set), V = vowOn(set);
    const kind = L === 1 ? 'cv' : L === 2 ? pick(['cv', 'vc']) : pick(['cvc', 'cv']);
    const t = makeSyl(set, kind), target = t.join('');
    const opts = new Set([target]);
    let g = 0;
    while (opts.size < (L === 1 ? 3 : 4) && g++ < 60) {
      const p = t.slice(); const i = Math.floor(Math.random() * p.length);
      const isV = VOWELS.has(p[i]); p[i] = pick(isV ? V : C); opts.add(p.join(''));
    }
    return {
      type: 'choice', prompt: 'Mit mondtam? Hallgasd meg, és válaszd ki!', answer: target, say: target, autoSpeak: true,
      options: shuffle([...opts]).map(v => ({ value: v, html: v })), hint: 'Nyomd meg újra a hangszóró gombot, és figyeld az első hangot.'
    };
  },
  read(L) {
    const set = Lset();
    let text;
    const ws = WORDS.filter(w => okTok(w, set));
    const long = ws.filter(w => tok(w).length >= 5), short = ws.filter(w => tok(w).length <= 4);
    if (L === 1 || !ws.length) text = makeSyl(set, L === 3 ? 'cvc' : 'cv').join('');
    else if (L === 2) text = pick(short.length ? short : ws);
    else text = pick(long.length ? long : ws);
    return { type: 'read', prompt: 'Olvasd el hangosan!', text, say: text, hint: 'Olvasd betűről betűre, aztán kösd össze: m–a → ma.' };
  },
  accent(L) {
    const set = Lset(), pool = PICT.filter(([w]) => okTok(w, set) && /[áéíóöőúüű]/.test(w));
    const [w, em] = pick(pool);
    const PL = { á: 'a', é: 'e', í: 'i', ó: 'o', ő: 'ö', ú: 'u', ű: 'ü' };
    const vars = new Set();
    for (let i = 0; i < w.length; i++) if (PL[w[i]]) vars.add(w.slice(0, i) + PL[w[i]] + w.slice(i + 1));
    if (w.includes('ö') || w.includes('ü')) for (let i = 0; i < w.length; i++) { const m = { ö: 'ő', ü: 'ű' }[w[i]]; if (m) vars.add(w.slice(0, i) + m + w.slice(i + 1)); }
    const wr = shuffle([...vars].filter(x => x !== w)).slice(0, L === 1 ? 1 : 2);
    return mcq('Melyik a helyes írás?', w, wr, {
      visual: `<div class="big-emoji" role="img" aria-label="kép">${em}</div>`, fmt: v => v, say: w,
      hint: 'Figyelj a hosszú és a rövid magánhangzókra: o és ó, ö és ő, u és ú, ü és ű. A hosszú betűn ékezet van.'
    });
  },
  build(L) {
    const set = Lset(), pool = PICT.filter(([w]) => okTok(w, set));
    const want = L === 1 ? [3, 4] : L === 2 ? [4, 5] : [5, 9];
    const good = pool.filter(([w]) => { const n = tok(w).length; return n >= want[0] && n <= want[1]; });
    const [w, em] = pick(good.length ? good : pool), tk = tok(w);
    const tiles = tk.slice();
    if (L === 3) { const d = distract(pick(tk), [...set], 1)[0]; if (d) tiles.push(d); }
    return { type: 'build', prompt: 'Rakd ki a szót a képhez!', visual: `<div class="big-emoji" role="img" aria-label="kép">${em}</div>`, answer: tk, tiles: shuffle(tiles), joiner: '', say: w, explain: `A szó: <b>${w}</b>.`, hint: 'Mondd ki lassan a kép nevét, és keresd az első hangot, aztán a következőt.' };
  }
};

function letterSettings(rerender) {
  const set = Lset();
  const save = arr => { store.set('tt.letters', arr); openSettings = true; rerender(); };
  const wrap = h('details', { class: 'panel' });
  if (openSettings) wrap.open = true;
  wrap.addEventListener('toggle', () => { openSettings = wrap.open; });
  wrap.append(h('summary', { style: 'cursor:pointer;font:600 20px var(--f-disp)' }, `Szülői beállítás: tanult betűk (${set.size} bejelölve)`));
  const row = h('div', { class: 'chips' });
  ALL_G.forEach(g => row.append(h('button', {
    class: 'chip letter', 'aria-pressed': set.has(g) ? 'true' : 'false',
    onclick: () => { const n = new Set(set); n.has(g) ? n.delete(g) : n.add(g); save(ALL_G.filter(x => n.has(x))); }
  }, `${cap(g)} ${g}`)));
  const presets = h('div', { class: 'chips' },
    h('button', { class: 'btn small', onclick: () => save(ALL_G.slice(0, 8)) }, 'Első 8 betű'),
    h('button', { class: 'btn small', onclick: () => save(ALL_G.slice(0, 16)) }, 'Első 16 betű'),
    h('button', { class: 'btn small', onclick: () => save(ALL_G.slice(0, 31)) }, 'Minden egyjegyű betű'),
    h('button', { class: 'btn small', onclick: () => save(ALL_G.slice()) }, 'Mind'));
  wrap.append(
    h('p', { class: 'mute', style: 'margin-top:8px' }, 'A feladatok csak a bejelölt betűket használják, így a gyerek csak olyat gyakorol, amit az osztály már tanult. A sorrend egy gyakori ABC-s tanmenetet követ; jelöld be a saját tankönyvéhez igazodva.'),
    row, presets);
  return wrap;
}
let openSettings = false;

PAGES['magyar-1'] = {
  id: 'magyar-1', title: 'Magyar', grade: 1,
  blurb: 'Betűk, hangok, szótagok és szavak olvasása. Egy kör 10 feladat. A „Hangosan” feladatnál a gép meghallgatja az olvasást (Chrome vagy Edge böngészőben).',
  settings: letterSettings, speakOpts: false,
  topics: [
    { id: 'find', sample: 'm n <b>m</b> r', name: 'Betűvadászat', desc: 'Keresd meg az összes egyforma betűt.', gen: MG.find, unavailable: needLetters(4) },
    { id: 'first', sample: '🍎 → ?', name: 'Mivel kezdődik?', desc: 'Képről a kezdőbetű.', gen: MG.first, unavailable: () => needLetters(4)() || (PICT.filter(([w]) => Lset().has(tok(w)[0])).length < 2 ? 'Több tanult betű kell, hogy legyen elég kép.' : null) },
    { id: 'hear', sample: 'ma · me · mi', name: 'Hallgasd és válaszd', desc: 'Szótagot hallasz, a leírt alakot választod.', gen: MG.hear, unavailable: () => !canSpeak() ? 'Ehhez magyar hang kell. Ezen az eszközön nem találtam.' : (needLetters(4)() || needSyl()) },
    { id: 'read', sample: 'ma-ma', name: 'Olvasd hangosan', desc: 'Szótagok és szavak, mikrofonos ellenőrzéssel.', gen: MG.read, unavailable: needSyl },
    { id: 'build', sample: 'a l m a', name: 'Szóépítés', desc: 'Rakd ki betűkből a kép nevét.', gen: MG.build, unavailable: () => PICT.filter(([w]) => okTok(w, Lset())).length < 3 ? 'Több tanult betű kell, hogy legyen elég szó.' : null },
    { id: 'accent', sample: 'o ó  ö ő', name: 'Hosszú vagy rövid?', desc: 'Melyik a helyes írásmód?', gen: MG.accent, unavailable: () => PICT.filter(([w]) => okTok(w, Lset()) && /[áéíóöőúüű]/.test(w)).length < 2 ? 'Kellenek hosszú magánhangzók (á, é, ó, ő, ú, ű) a tanult betűk között.' : null }
  ]
};

/* ===== Magyar 2: ábécé, szótagolás, helyesírás alapjai, szövegértés ===== */
const HYPH2 = ['al-ma', 'ma-ci', 'ku-tya', 'lab-da', 'sap-ka', 'tor-ta', 'ró-ka', 'mó-kus', 'ka-lap', 'ke-nyér', 'e-gér', 'tü-kör', 'vi-rág', 'ma-dár', 'fe-hér',
  'u-bor-ka', 'pa-ra-di-csom', 'cse-resz-nye', 'tás-ka', 'ka-rá-csony', 'ce-ru-za', 'te-le-fon', 'hű-tő', 'ab-lak', 'csi-ga', 'ba-rát', 'fü-zet', 'is-ko-la',
  'gom-ba', 'er-dő', 'pil-lan-gó', 'nyu-szi', 'bo-szor-kány', 'do-boz', 'bé-ka', 'ci-pő', 'sze-mü-veg', 'fa-gyi', 'ka-csa', 'zseb-lám-pa', 've-réb', 'ha-jó', 'pa-pír', 'mo-zi', 'fo-lyó'];
const ONESYL = ['ház', 'kert', 'tó', 'fa', 'hó', 'nap', 'kéz', 'szék', 'toll', 'kör', 'hal', 'jég', 'tej', 'sajt', 'pad', 'kés', 'sün', 'ló', 'fül', 'fej'];
const LONGV = { a: 'á', e: 'é', i: 'í', o: 'ó', ö: 'ő', u: 'ú', ü: 'ű' }, SHORTV = Object.fromEntries(Object.entries(LONGV).map(([a, b]) => [b, a]));
const DBL = ['to[ll]', 'o[ll]ó', 'o[rr]', 'u[jj]', 'csi[ll]ag', 'pi[ll]angó', 'ke[tt]ő', 'sza[pp]an', 'kaku[kk]', 'ma[kk]', 'i[tt]', 'o[tt]', 'te[ss]ék', 'vi[ll]a', 'nu[ll]a', 'pi[zz]a', 'sa[kk]',
  'a[p]a', 'ma[m]a', 'ka[l]ap', 'ka[p]u', 'ó[r]a', 'ze[n]e', 'ke[r]ék', 'ma[d]ár', 'fa[z]ék', 'csi[g]a', 'ebé[d]', 'tü[k]ör', 'ce[r]uza', 'ba[n]án', 'ka[b]át', 'ha[t]', 'ko[c]ka', 'bi[c]ikli', 'ki[l]ó', 'gu[m]i'];
const JLY2 = [['király', 'ly'], ['hely', 'ly'], ['golyó', 'ly'], ['lyuk', 'ly'], ['bagoly', 'ly'], ['gólya', 'ly'], ['folyó', 'ly'], ['pálya', 'ly'], ['mély', 'ly'],
  ['jég', 'j'], ['játék', 'j'], ['ajtó', 'j'], ['fej', 'j'], ['tej', 'j'], ['hajó', 'j'], ['majom', 'j'], ['sajt', 'j'], ['olaj', 'j'], ['tojás', 'j'], ['jó', 'j'], ['fejsze', 'j'], ['vaj', 'j']];
const CAPS2 = ['Péter focizik az udvaron.', 'Anna a Balatonnál nyaralt.', 'A kutyánk neve Bodri.', 'Szegeden lakik a nagymamám.', 'Holnap Budapestre utazunk.',
  'Zsófi és Máté együtt rajzol.', 'A Duna nagyon széles folyó.', 'Cirmi a kanapén alszik.', 'Nóra levelet ír Ádámnak.', 'Nyáron a Tiszán csónakáztunk.'];
const PUNCT2 = {
  '.': ['Ma szép idő van.', 'A cica tejet iszik.', 'Apa autót szerel.', 'Az iskola nyolckor kezdődik.', 'A fán három madár ül.'],
  '?': ['Hol van a táskám?', 'Mit eszünk ebédre?', 'Ki jön velem játszani?', 'Mikor indul a vonat?', 'Hány éves vagy?'],
  '!': ['Jaj, de fáj!', 'De jó, itt a nyár!', 'Csukd be az ajtót!', 'Moss kezet!', 'Milyen szép ez a kép!', 'Siess, mert elkésünk!']
};
const GROUPS = {
  gyümölcsök: ['alma', 'körte', 'szilva', 'barack', 'szőlő', 'eper', 'cseresznye', 'banán'],
  zöldségek: ['répa', 'krumpli', 'paprika', 'paradicsom', 'uborka', 'hagyma', 'káposzta', 'borsó'],
  állatok: ['kutya', 'macska', 'ló', 'tehén', 'nyúl', 'róka', 'medve', 'béka'],
  járművek: ['autó', 'busz', 'vonat', 'bicikli', 'hajó', 'repülő', 'villamos', 'traktor'],
  színek: ['piros', 'kék', 'zöld', 'sárga', 'fehér', 'fekete', 'lila', 'barna'],
  ruhadarabok: ['ing', 'nadrág', 'szoknya', 'kabát', 'sapka', 'sál', 'zokni', 'pulóver'],
  bútorok: ['asztal', 'szék', 'ágy', 'szekrény', 'polc', 'kanapé'],
  hangszerek: ['dob', 'gitár', 'hegedű', 'furulya', 'zongora', 'trombita']
};
const COMP2 = [
  { t: 'Peti kapott egy kiskutyát. A kutya neve Morzsa. Morzsa nagyon szeret labdázni.', q: [['Hogy hívják a kiskutyát?', 'Morzsa.', ['Peti.', 'Bodri.']], ['Mit szeret Morzsa?', 'Labdázni.', ['Aludni.', 'Úszni.']]] },
  { t: 'Ma esik az eső. Lili felveszi a sárga esőkabátját és a piros csizmáját. Így nem ázik meg.', q: [['Milyen színű Lili esőkabátja?', 'Sárga.', ['Piros.', 'Kék.']], ['Miért veszi fel Lili az esőkabátot?', 'Mert esik az eső.', ['Mert hideg van.', 'Mert új.']]] },
  { t: 'A nagymama almás pitét sütött. Bence és Zsófi segítettek neki. Bence hámozta az almát, Zsófi pedig a tésztát gyúrta.', q: [['Mit sütött a nagymama?', 'Almás pitét.', ['Kakaós csigát.', 'Túrós rétest.']], ['Ki gyúrta a tésztát?', 'Zsófi.', ['Bence.', 'A nagymama.']]] },
  { t: 'Az erdőben élt egy kis sün. Nappal egy bokor alatt aludt, éjszaka pedig bogarakat keresett. Ősszel levelekből puha fészket épített.', q: [['Mikor aludt a sün?', 'Nappal.', ['Éjszaka.', 'Soha.']], ['Miből épített fészket a sün?', 'Levelekből.', ['Ágakból.', 'Tollakból.']]] },
  { t: 'Hétfőn úszni megyünk, szerdán focizunk, pénteken pedig zeneiskolába járok. Szombaton pihenünk.', q: [['Mit csinálunk szerdán?', 'Focizunk.', ['Úszunk.', 'Pihenünk.']], ['Melyik napon pihenünk?', 'Szombaton.', ['Hétfőn.', 'Pénteken.']]] },
  { t: 'Máté a vonatablakból nézte a tájat. Látott teheneket, egy nagy folyót és egy magas templomtornyot. A vonat délben ért Debrecenbe.', q: [['Honnan nézte Máté a tájat?', 'A vonatablakból.', ['Az autóból.', 'A buszból.']], ['Mikor ért a vonat Debrecenbe?', 'Délben.', ['Reggel.', 'Este.']]] }
];
function hyphChoice(w) {
  const plain = w.replace(/-/g, ''), syls = w.split('-'), tk = tok(plain), bounds = [];
  syls.reduce((a, x) => { a += tok(x).length; bounds.push(a); return a; }, 0); bounds.pop();
  const join = set => tk.map((g, i) => (set.has(i) ? '-' : '') + g).join('');
  const corr = join(new Set(bounds)), k = bounds.length, cands = Array.from({ length: tk.length - 1 }, (_, i) => i + 1), wrongs = new Set(); let g = 0;
  while (wrongs.size < 2 && g++ < 80) { const set = new Set(shuffle(cands).slice(0, k)); const j = join(set); if (j !== corr) wrongs.add(j); }
  return mcq(`Hogyan választjuk el ezt a szót: <b>${plain}</b>?`, corr, [...wrongs], { fmt: v => v, hint: 'Egy magánhangzó egy szótag. Két magánhangzó között egy mássalhangzó a következő szótagba kerül (ma-ci); ha kettő van, az egyik marad, a másik átmegy (lab-da). A kétjegyű betűket (cs, sz, ny…) nem vágjuk ketté.' });
}
const emojiVis = em => `<div class="big-emoji" role="img" aria-label="kép">${em}</div>`;
const gapAt = (w, i, n = 1) => w.slice(0, i) + '<span class="blank">…</span>' + w.slice(i + n);

/* extra words for "Hány betű?": every count checked with tok() */
const LETTER_EXTRA = ['szilva', 'cseresznye', 'szappan', 'nyaklánc', 'kesztyű', 'tányér', 'hagyma', 'csokoládé', 'szivárvány', 'gyümölcs', 'fészek', 'papucs', 'palacsinta', 'bagoly', 'folyosó', 'nyereg', 'szekrény', 'zsemle', 'könyv', 'kígyó', 'négyzet', 'szőnyeg', 'vadász', 'korcsolya', 'gesztenye', 'mogyoró', 'fagylalt', 'osztály', 'szünet', 'szarvas', 'kecske', 'szöcske', 'csizma', 'szoknya', 'tölgy', 'ecset', 'méhecske'];
const MG2 = {
  abc(L) {
    if (L === 3) return M4G.abc(1);
    const i = L === 1 ? ri(0, ABC.length - 2) : ri(1, ABC.length - 1), x = ABC[i], ans = ABC[L === 1 ? i + 1 : i - 1];
    const wr = shuffle(ABC.filter(c => c !== ans && c !== x)).slice(0, 2);
    const near = ABC[L === 1 ? i + 2 : i - 2]; if (near && near !== ans && !wr.includes(near)) wr[0] = near;
    return mcq(`Melyik betű áll ${L === 1 ? 'közvetlenül utána' : 'közvetlenül előtte'} az ábécében: <b>${x}</b>?`, ans, wr, { fmt: v => v, hint: 'Az ábécé: a, á, b, c, cs, d, dz, dzs, e, é, f, g, gy, h, i, í, j, k, l, ly, m, n, ny, o, ó, ö, ő, p, q, r, s, sz, t, ty, u, ú, ü, ű, v, w, x, y, z, zs.' });
  },
  syl(L) {
    if (L === 1) { const w = pick(HYPH2); return { type: 'input', prompt: `Hány szótagú ez a szó: <b>${w.replace(/-/g, '')}</b>?`, answer: w.split('-').length, hint: 'Ahány magánhangzó, annyi szótag. Tapsold el a szót!' }; }
    if (L === 2) return hyphChoice(pick(HYPH2.filter(w => w.includes('-'))));
    const one = pick(ONESYL), more = shuffle(HYPH2).slice(0, 3).map(w => w.replace(/-/g, ''));
    return mcq('Melyik szót nem lehet elválasztani?', one, more, { fmt: v => v, hint: 'Az egy szótagú szavakat nem lehet elválasztani. Keresd azt, amelyikben csak egy magánhangzó van!' });
  },
  vowel(L) {
    if (L === 3) {
      const pool = PICT.filter(([w]) => /[áéíóőúű]/.test(w)), [w, em] = pick(pool), vars = new Set();
      for (let i = 0; i < w.length; i++) { const o = SHORTV[w[i]] || LONGV[w[i]]; if (o) vars.add(w.slice(0, i) + o + w.slice(i + 1)); }
      vars.delete(w);
      return mcq('Melyik a helyes írás?', w, shuffle([...vars]).slice(0, 2), { visual: emojiVis(em), fmt: v => v, say: w, hint: 'Mondd ki lassan, és figyeld, melyik hang hosszú. A hosszú magánhangzón ékezet van: á, é, í, ó, ő, ú, ű.' });
    }
    const pool = PICT.filter(([w]) => [...w].some((c, i) => (LONGV[c] || SHORTV[c]) && (i < w.length - 1 || SHORTV[c])) && (L === 2 || w.length <= 5));
    const [w, em] = pick(pool), idx = [...w].map((c, i) => (LONGV[c] || SHORTV[c]) && (i < w.length - 1 || SHORTV[c]) ? i : -1).filter(i => i >= 0);
    const long = idx.filter(i => SHORTV[w[i]]), i = long.length && Math.random() < .6 ? pick(long) : pick(idx), c = w[i];
    const short = LONGV[c] ? c : SHORTV[c], lng = LONGV[c] || c;
    return { type: 'choice', prompt: `Melyik betű hiányzik? <b>${gapAt(w, i)}</b>`, visual: emojiVis(em), answer: c, options: [{ value: short, html: short }, { value: lng, html: lng }], say: w, explain: `Helyesen: <b>${w}</b>.`, hint: 'Mondd ki a kép nevét lassan. Ha a hang hosszan szól, ékezetes betű kell: o – ó, u – ú, ö – ő, ü – ű.' };
  },
  double(L) {
    const raw = pick(DBL), m = raw.match(/\[(.+?)\]/), ans = m[1], word = raw.replace(/[[\]]/g, '');
    const alt = ans.length === 2 ? ans[0] : ans + ans, i = raw.indexOf('[');
    return mcq(`Melyik hiányzik? <b>${gapAt(word, i, ans.length)}</b>`, ans, [alt], { fmt: v => v, say: word, explain: `Helyesen: <b>${word}</b>.`, hint: 'Mondd ki a szót lassan. Ha a mássalhangzó hosszan szól, két betűvel írjuk: toll, olló, orr.' });
  },
  jly(L) {
    const [w, a] = pick(JLY2), i = w.indexOf(a);
    return mcq(`Melyik betű hiányzik? <b>${gapAt(w, i, a.length)}</b>`, a, [a === 'j' ? 'ly' : 'j'], { fmt: v => v, explain: `Helyesen: <b>${w}</b>.`, hint: 'A j és az ly ugyanúgy hangzik. Hogy melyik kell, azt a szóval együtt kell megjegyezni.' });
  },
  caps(L) {
    const s = pick(CAPS2), ws = s.split(' '), vars = new Set();
    vars.add(ws[0][0].toLowerCase() + s.slice(1));
    const names = ws.map((w, i) => i > 0 && /^[A-ZÁÉÍÓÖŐÚÜŰ]/.test(w) ? i : -1).filter(i => i > 0);
    if (names.length) { const k = pick(names), c = ws.slice(); c[k] = c[k][0].toLowerCase() + c[k].slice(1); vars.add(c.join(' ')); }
    const commons = ws.map((w, i) => i > 0 && /^[a-záéíóöőúüű]{3,}/.test(w) ? i : -1).filter(i => i > 0);
    if (commons.length) { const k = pick(commons), c = ws.slice(); c[k] = c[k][0].toUpperCase() + c[k].slice(1); vars.add(c.join(' ')); }
    vars.delete(s);
    return mcq('Melyik mondat van helyesen leírva?', s, shuffle([...vars]).slice(0, L === 1 ? 1 : 2), { fmt: v => v, hint: 'A mondat első szavát és a neveket (embereket, állatokat, városokat, folyókat) nagy kezdőbetűvel írjuk.' });
  },
  punct(L) {
    const marks = L === 1 ? ['.', '?'] : ['.', '?', '!'], m = pick(marks), s = pick(PUNCT2[m]);
    return { type: 'choice', prompt: `Milyen írásjel kell a mondat végére?<br><b>${s.slice(0, -1)}</b><span class="blank">…</span>`, answer: m, options: marks.map(v => ({ value: v, html: `<span style="font-size:1.4em">${v}</span>` })), answerText: m, hint: 'Pont: kijelentő mondat. Kérdőjel: kérdés. Felkiáltójel: erős érzés vagy kérés, parancs.' };
  },
  group(L) {
    const keys = Object.keys(GROUPS), A = pick(keys);
    const B = L === 3 && (A === 'gyümölcsök' || A === 'zöldségek') ? (A === 'gyümölcsök' ? 'zöldségek' : 'gyümölcsök') : pick(keys.filter(k => k !== A));
    const odd = pick(GROUPS[B]), same = shuffle(GROUPS[A]).slice(0, L === 1 ? 2 : 3);
    return mcq('Melyik szó nem illik a többi közé?', odd, same, { fmt: v => v, explain: `A többi szó: ${A}.`, hint: 'Keresd meg, mi a közös a szavak többségében. Amelyik kilóg, az a megoldás.' });
  },
  meaning(L) { return M4G.meaning(L === 3 ? 2 : 1); },
  letters(L) {
    const ok = [...new Set([...WORDS, ...LETTER_EXTRA])].filter(w => !/(ssz|tty|ggy|nny|lly|zzs|ccs|ddz|dzs)/.test(w));
    const dg = w => tok(w).filter(g => g.length > 1).length;
    const pool = ok.filter(w => L === 1 ? dg(w) === 0 && tok(w).length <= 5 : L === 2 ? dg(w) === 1 : dg(w) >= 1 && tok(w).length >= 5);
    const w = pick(pool.length ? pool : ok);
    return { type: 'input', prompt: `Hány betűből áll ez a szó: <b>${w}</b>?`, answer: tok(w).length, explain: `${tok(w).join(' · ')}`, hint: 'A kétjegyű betűk (cs, dz, gy, ly, ny, sz, ty, zs) egy betűnek számítanak, és a dzs is egy betű.' };
  },
  comp(L) {
    const t = pick(COMP2), [q, a, wr] = t.q[L === 1 ? 0 : L === 3 ? 1 : ri(0, 1)];
    return { ...mcq('Olvasd el figyelmesen, és válaszolj!', a, wr, { fmt: v => v, visual: `<div><div class="passage">${t.t}</div><div class="qline">${q}</div></div>`, hint: 'Olvasd el a szöveget még egyszer, és keresd meg benne a választ.' }), key: undefined };
  }
};
PAGES['magyar-2'] = {
  id: 'magyar-2', title: 'Magyar', grade: 2,
  blurb: 'Ábécé, szótagolás, hosszú és rövid hangok, j és ly, nagy kezdőbetű, írásjelek, szövegértés. Egy kör 10 feladat.',
  topics: [
    { id: 'abc', sample: 'a á b c', name: 'Az ábécé', desc: 'Melyik betű jön utána, melyik előtte?', gen: MG2.abc },
    { id: 'syl', sample: 'ku-tya', name: 'Szótagolás', desc: 'Szótagok száma, elválasztás.', gen: MG2.syl },
    { id: 'vowel', sample: 'o – ó', name: 'Hosszú és rövid magánhangzók', desc: 'Képes szavak: melyik betű hiányzik?', gen: MG2.vowel },
    { id: 'double', sample: 'to<b>ll</b>', name: 'Hosszú mássalhangzók', desc: 'Egy vagy két betű? toll, olló, orr.', gen: MG2.double },
    { id: 'jly', sample: 'j / ly', name: 'j vagy ly?', desc: 'Gyakori szavak helyesírása.', gen: MG2.jly },
    { id: 'caps', sample: 'Anna · Duna', name: 'Nagy kezdőbetű', desc: 'Mondatkezdés és nevek.', gen: MG2.caps },
    { id: 'punct', sample: '. ? !', name: 'Írásjelek', desc: 'Milyen jel kerül a mondat végére?', gen: MG2.punct },
    { id: 'group', sample: 'alma · körte · busz', name: 'Melyik nem illik?', desc: 'Szavak csoportosítása.', gen: MG2.group },
    { id: 'meaning', sample: 'nagy ↔ kicsi', name: 'Szavak jelentése', desc: 'Ellentétes és hasonló jelentésű szavak.', gen: MG2.meaning },
    { id: 'letters', sample: 'sz-i-l-v-a', name: 'Hány betű?', desc: 'Betűk számlálása, kétjegyű betűkkel.', gen: MG2.letters },
    { id: 'comp', sample: '📖', name: 'Szövegértés', desc: 'Rövid szöveg, kérdések.', gen: MG2.comp }
  ]
};

/* ===== Magyar 3: betűrend, szófajok, helyesírás, szövegértés ===== */
const POS = {
  'főnév': ['asztal', 'kutya', 'iskola', 'ceruza', 'virág', 'ház', 'könyv', 'labda', 'felhő', 'alma', 'madár', 'erdő', 'barát', 'autó', 'tenger', 'vonat', 'cica', 'kert'],
  'ige': ['fut', 'olvas', 'énekel', 'alszik', 'játszik', 'eszik', 'iszik', 'rajzol', 'ugrik', 'főz', 'úszik', 'számol', 'táncol', 'sétál', 'épít', 'mosolyog'],
  'melléknév': ['piros', 'nagy', 'kicsi', 'szép', 'gyors', 'okos', 'édes', 'hideg', 'meleg', 'vidám', 'magas', 'puha', 'kerek', 'hosszú', 'fényes', 'bátor'],
  'számnév': ['három', 'öt', 'tíz', 'kettő', 'száz', 'négy', 'nyolc', 'ezer', 'sok', 'kevés', 'első', 'második']
};
const PROPER = [['duna', 'folyó'], ['tisza', 'folyó'], ['balaton', 'tó'], ['budapest', 'város'], ['szeged', 'város'], ['debrecen', 'város'], ['mátra', 'hegy'],
  ['bodri', 'kutya'], ['cirmi', 'macska'], ['anna', 'lány'], ['péter', 'fiú'], ['magyarország', 'ország'], ['eger', 'város'], ['kati', 'barát']];
const COMMON3 = ['folyó', 'tó', 'város', 'hegy', 'kutya', 'macska', 'lány', 'fiú', 'ország', 'iskola', 'utca', 'erdő', 'falu', 'barát'];
const HOL = [
  ['kertben', 'kertbe', 'kertből', 'p'], ['erdőben', 'erdőbe', 'erdőből', 'p'], ['iskolában', 'iskolába', 'iskolából', 'p'], ['szobában', 'szobába', 'szobából', 'p'],
  ['boltban', 'boltba', 'boltból', 'p'], ['házban', 'házba', 'házból', 'p'], ['konyhában', 'konyhába', 'konyhából', 'p'],
  ['dobozban', 'dobozba', 'dobozból', 't'], ['táskában', 'táskába', 'táskából', 't'], ['fiókban', 'fiókba', 'fiókból', 't'], ['kosárban', 'kosárba', 'kosárból', 't'], ['zsebben', 'zsebbe', 'zsebből', 't'],
  ['vízben', 'vízbe', 'vízből', 'f'], ['tóban', 'tóba', 'tóból', 'f']];
const HOL_T = {
  p: ['Anna {a} {x} van.', 'Anna {a} {x} megy.', 'Anna {a} {x} jön.'],
  t: ['A kulcs {a} {x} van.', 'A kulcsot {a} {x} teszem.', 'A kulcsot {a} {x} veszem ki.'],
  f: ['A béka {a} {x} ül.', 'A béka {a} {x} ugrik.', 'A béka {a} {x} ugrik ki.']
};
const PLUR = [['alma', 'almák'], ['kutya', 'kutyák'], ['ház', 'házak'], ['kert', 'kertek'], ['toll', 'tollak'], ['könyv', 'könyvek'], ['virág', 'virágok'], ['madár', 'madarak'],
  ['kenyér', 'kenyerek'], ['fa', 'fák'], ['ló', 'lovak'], ['tó', 'tavak'], ['kő', 'kövek'], ['füzet', 'füzetek'], ['gyerek', 'gyerekek'], ['ablak', 'ablakok'], ['asztal', 'asztalok'],
  ['szék', 'székek'], ['tükör', 'tükrök'], ['bokor', 'bokrok'], ['cica', 'cicák'], ['sapka', 'sapkák'], ['hajó', 'hajók'], ['autó', 'autók'], ['levél', 'levelek'], ['tehén', 'tehenek'], ['egér', 'egerek'], ['majom', 'majmok']];
const COMP3 = [
  { t: 'A kirándulás reggel nyolckor indult az iskola elől. A busz egy órát utazott a hegyekig. Ott a gyerekek felmásztak a kilátóba, ahonnan az egész völgyet látták. Délután háromra értek vissza.', q: [['Honnan indult a kirándulás?', 'Az iskola elől.', ['A vasútállomásról.', 'A templom elől.']], ['Mennyi ideig utazott a busz a hegyekig?', 'Egy órát.', ['Két órát.', 'Fél órát.']]] },
  { t: 'A gólyák tavasszal érkeznek vissza Afrikából. A fészküket gyakran villanyoszlopok tetejére építik. Nyár végén a fiókák már tudnak repülni, és ősszel együtt indulnak délre.', q: [['Honnan érkeznek vissza a gólyák?', 'Afrikából.', ['Ázsiából.', 'Az erdőből.']], ['Mikor indulnak délre a gólyák?', 'Ősszel.', ['Tavasszal.', 'Télen.']]] },
  { t: 'Lili és Ádám bábszínházat épített egy cipősdobozból. Lili festette a díszletet, Ádám pedig zoknikból bábokat varrt. Szombaton előadást tartottak a szüleiknek.', q: [['Miből épült a bábszínház?', 'Egy cipősdobozból.', ['Fadeszkákból.', 'Papírzacskóból.']], ['Ki varrta a bábokat?', 'Ádám.', ['Lili.', 'A szüleik.']]] },
  { t: 'A mókus egész ősszel diót és makkot gyűjt. Az élelmet több helyre is elrejti, például fák odvába vagy a föld alá. Télen, amikor kevés az élelem, ezekből a rejtekhelyekből eszik.', q: [['Mit gyűjt a mókus ősszel?', 'Diót és makkot.', ['Almát és körtét.', 'Bogarakat.']], ['Miért rejti el az élelmet a mókus?', 'Hogy télen is legyen mit ennie.', ['Hogy a madarak megtalálják.', 'Mert nem éhes.']]] },
  { t: 'Gergő elvesztette a kulcsát. Először a táskájában kereste, aztán a kabátja zsebében. Végül a húga találta meg a cipősszekrény alatt.', q: [['Hol kereste Gergő először a kulcsát?', 'A táskájában.', ['A kabátja zsebében.', 'A cipősszekrény alatt.']], ['Ki találta meg a kulcsot?', 'Gergő húga.', ['Gergő.', 'Gergő anyukája.']]] },
  { t: 'A Balaton Közép-Európa legnagyobb tava. Vize nyáron gyorsan felmelegszik, mert nem túl mély. Télen, ha nagyon hideg van, be is fagyhat.', q: [['Miért melegszik fel gyorsan a Balaton vize?', 'Mert nem túl mély.', ['Mert nagyon nagy.', 'Mert sok benne a hal.']], ['Mi történhet télen a Balatonnal?', 'Befagyhat.', ['Kiszárad.', 'Megnő.']]] }
];
const artOf = w => /^[aáeéiíoóöőuúüű]/i.test(w) ? 'az' : 'a';

const MG3 = {
  abc(L) {
    const pool = words4(); let ws;
    if (L < 3) { const used = new Set(); ws = []; for (const w of shuffle(pool)) { const f = tok(w)[0]; if (!used.has(f)) { used.add(f); ws.push(w); } if (ws.length === (L === 1 ? 3 : 4)) break; } }
    else { const gr = {}; pool.forEach(w => { const f = tok(w)[0]; (gr[f] = gr[f] || []).push(w); }); const keys = Object.keys(gr).filter(k => gr[k].length >= 3); ws = shuffle(gr[pick(keys)]).slice(0, 3); }
    const sorted = ws.slice().sort(abcCmp);
    return { type: 'build', prompt: 'Rakd betűrendbe a szavakat! Koppints rájuk sorban.', answer: sorted, tiles: shuffle(ws), explain: `Betűrendben: ${sorted.join(' – ')}.`, hint: L < 3 ? 'Nézd meg a szavak első betűjét, és gondolj az ábécére.' : 'Ha az első betű egyforma, a második betű dönt. Ha az is, akkor a harmadik.' };
  },
  syl(L) {
    if (L === 1) { const w = pick(HYPH.concat(HYPH2)); return { type: 'input', prompt: `Hány szótagú ez a szó: <b>${w.replace(/-/g, '')}</b>?`, answer: w.split('-').length, hint: 'Ahány magánhangzó, annyi szótag.' }; }
    return hyphChoice(pick((L === 2 ? HYPH2 : HYPH).filter(w => w.includes('-'))));
  },
  pos(L) {
    const kinds = L === 1 ? ['főnév', 'ige'] : L === 2 ? ['főnév', 'ige', 'melléknév'] : ['főnév', 'ige', 'melléknév', 'számnév'];
    const k = pick(kinds), w = pick(POS[k]);
    return { type: 'choice', prompt: `Milyen szófajú ez a szó: <b>${w}</b>?`, answer: k, options: kinds.map(v => ({ value: v, html: v })), hint: 'Főnév: ki? mi? (élőlény, tárgy, hely neve). Ige: mit csinál? Melléknév: milyen? Számnév: hány? hányadik?' };
  },
  proper(L) {
    if (L === 3) return M4G.caps(3);
    const [pn] = pick(PROPER), wr = shuffle(COMMON3).slice(0, L === 1 ? 1 : 2);
    return mcq('Melyik szót kell nagy kezdőbetűvel írni? (Most mind kisbetűvel írtuk.)', pn, wr, { fmt: v => v, explain: `Helyesen: <b>${pn[0].toUpperCase() + pn.slice(1)}</b>. Ez tulajdonnév: egy bizonyos személy, állat vagy hely neve.`, hint: 'A tulajdonnév egyetlen, bizonyos dolog neve (Duna, Bodri, Szeged). A köznév sok hasonló dolog közös neve (folyó, kutya, város).' });
  },
  tense(L) { return M4G.tense(L); },
  jly(L) { return M4G.jly(L); },
  hol(L) {
    const [inn, into, outof, kind] = pick(HOL), forms = L === 3 ? [inn, into, outof] : [inn, into], idx = ri(0, forms.length - 1);
    const tpl = HOL_T[kind][idx].replace('{a}', artOf(inn)).replace('{x}', '<span class="blank">…</span>');
    return mcq(`Melyik szó illik a mondatba?<br><b>${tpl}</b>`, forms[idx], forms.filter((_, i) => i !== idx), { fmt: v => v, explain: `Helyesen: ${HOL_T[kind][idx].replace('{a}', artOf(inn)).replace('{x}', '<b>' + forms[idx] + '</b>')}`, hint: 'Hol? → -ban, -ben (benne van). Hová? → -ba, -be (bele). Honnan? → -ból, -ből (ki belőle).' });
  },
  plural(L) {
    const [one, many] = pick(PLUR);
    if (L === 3) {
      const wr = [many.slice(0, -1), many.slice(0, -2)].filter(x => x !== one && x.length > 0);
      return mcq(`Mi az egyes száma ennek a szónak: <b>${many}</b>?`, one, [...new Set(wr)], { fmt: v => v, hint: 'Egyes szám: egy darab. Vedd le a többes szám jelét (-k), és figyelj, mert a szó töve néha változik: lovak → ló.' });
    }
    const cands = [one + 'k', one + 'ok', one + 'ek', one + 'ak', one + 'ök'].filter(x => x !== many);
    return mcq(`Mi a többes száma ennek a szónak: <b>${one}</b>?`, many, shuffle(cands).slice(0, L === 1 ? 1 : 2), { fmt: v => v, hint: 'A többes szám jele a -k. Figyelj: az a-ból á lesz (alma → almák), és néha a szó töve is változik (ló → lovak).' });
  },
  sent(L) { return M4G.sent(L); },
  meaning(L) { return M4G.meaning(L === 1 ? 1 : 2); },
  comp(L) {
    const t = pick(COMP3), [q, a, wr] = t.q[L === 1 ? 0 : L === 3 ? 1 : ri(0, 1)];
    return { ...mcq('Olvasd el figyelmesen, és válaszolj!', a, wr, { fmt: v => v, visual: `<div><div class="passage">${t.t}</div><div class="qline">${q}</div></div>`, hint: 'Olvasd el a szöveget még egyszer, és keresd meg benne a választ.' }), key: undefined };
  }
};
PAGES['magyar-3'] = {
  id: 'magyar-3', title: 'Magyar', grade: 3,
  blurb: 'Betűrend, elválasztás, szófajok, tulajdonnevek, igeidők, j és ly, toldalékok, többes szám, mondatfajták, szövegértés. Egy kör 10 feladat.',
  topics: [
    { id: 'abc', sample: 'alma · bab · cica', name: 'Betűrend', desc: 'Rakd betűrendbe a szavakat!', gen: MG3.abc },
    { id: 'syl', sample: 'pil-lan-gó', name: 'Elválasztás', desc: 'Szótagok, a szó helyes elválasztása.', gen: MG3.syl },
    { id: 'pos', sample: 'fut · nagy · ház', name: 'Szófajok', desc: 'Főnév, ige, melléknév, számnév.', gen: MG3.pos },
    { id: 'proper', sample: 'Duna · folyó', name: 'Tulajdonnév', desc: 'Mit írunk nagy kezdőbetűvel?', gen: MG3.proper },
    { id: 'tense', sample: 'volt · van · lesz', name: 'Igeidők', desc: 'Múlt, jelen és jövő.', gen: MG3.tense },
    { id: 'jly', sample: 'j / ly', name: 'j vagy ly?', desc: 'Gyakori szavak helyesírása.', gen: MG3.jly },
    { id: 'hol', sample: 'házban · házba', name: 'Hol? Hová? Honnan?', desc: '-ban/-ben, -ba/-be, -ból/-ből.', gen: MG3.hol },
    { id: 'plural', sample: 'ló → lovak', name: 'Többes szám', desc: 'Egy és sok: a -k jel.', gen: MG3.plural },
    { id: 'sent', sample: '. ? !', name: 'Mondatfajták', desc: 'Kijelentő, kérdő, felkiáltó, felszólító, óhajtó.', gen: MG3.sent },
    { id: 'meaning', sample: 'gyors = sebes', name: 'Szavak jelentése', desc: 'Ellentétes és rokon értelmű szavak.', gen: MG3.meaning },
    { id: 'comp', sample: '📖', name: 'Szövegértés', desc: 'Hosszabb szöveg, kérdések.', gen: MG3.comp }
  ]
};

/* ===== Magyar 4: nyelvtan, helyesírás, szövegértés ===== */
const ABC = ['a', 'á', 'b', 'c', 'cs', 'd', 'dz', 'dzs', 'e', 'é', 'f', 'g', 'gy', 'h', 'i', 'í', 'j', 'k', 'l', 'ly', 'm', 'n', 'ny', 'o', 'ó', 'ö', 'ő', 'p', 'q', 'r', 's', 'sz', 't', 'ty', 'u', 'ú', 'ü', 'ű', 'v', 'w', 'x', 'y', 'z', 'zs'];
const abcKey = w => tok(w).map(g => ABC.indexOf(g));
const abcCmp = (a, b) => { const x = abcKey(a), y = abcKey(b); for (let i = 0; i < Math.min(x.length, y.length); i++) if (x[i] !== y[i]) return x[i] - y[i]; return x.length - y.length; };
const words4 = () => WORDS.filter(w => w.length >= 3 && tok(w).every(g => ABC.includes(g)));
const TXT = s => s;
const tri = (o, v) => ({ fmt: x => x, ...o, ...v });

const HYPH = ['ku-tya', 'asz-tal', 'csi-ga', 'is-ko-la', 'ab-lak', 'ba-rát', 'bi-cik-li', 'ma-dár', 'ki-rály', 'e-le-fánt', 'va-sár-nap', 'ter-mé-szet', 'hó-em-ber', 'tan-könyv', 'gye-rek', 'ke-nyér', 'e-gér', 'pil-lan-gó', 'lab-da', 'lám-pa', 'sap-ka', 'ta-ní-tó', 'ha-jó', 'ce-ru-za', 'te-le-fon', 'csil-lag', 'vi-rág', 'ma-ci', 'tor-ta', 'to-jás', 'ci-pő', 'ba-nán', 'zsi-ráf', 'ze-bra', 'tig-ris', 'pa-pri-ka'];
const ROOTS1 = [['asztalon', 'asztal', 'on'], ['ablakban', 'ablak', 'ban'], ['könyvet', 'könyv', 'et'], ['tollat', 'toll', 'at'], ['kertben', 'kert', 'ben'], ['füzetet', 'füzet', 'et'], ['vonatot', 'vonat', 'ot'], ['székbe', 'szék', 'be'], ['házat', 'ház', 'at'], ['tóban', 'tó', 'ban'], ['barátom', 'barát', 'om'], ['játékot', 'játék', 'ot'], ['hídon', 'híd', 'on'], ['hegyen', 'hegy', 'en']];
const ROOTS2 = [['házakban', 'ház', 'ak', 'ban'], ['asztalokon', 'asztal', 'ok', 'on'], ['ablakokat', 'ablak', 'ok', 'at'], ['kertekben', 'kert', 'ek', 'ben'], ['könyveket', 'könyv', 'ek', 'et'], ['tollakat', 'toll', 'ak', 'at'], ['füzeteket', 'füzet', 'ek', 'et']];
const JLY = [['mély', 'ly'], ['király', 'ly'], ['hely', 'ly'], ['golyó', 'ly'], ['lyuk', 'ly'], ['selyem', 'ly'], ['kehely', 'ly'], ['bagoly', 'ly'], ['kölyök', 'ly'], ['sólyom', 'ly'], ['jég', 'j'], ['juh', 'j'], ['játék', 'j'], ['ajtó', 'j'], ['fej', 'j'], ['tej', 'j'], ['hajó', 'j'], ['majom', 'j'], ['sajt', 'j'], ['bajusz', 'j'], ['fáj', 'j'], ['járda', 'j'], ['jó', 'j']];
const VAL = [['tű', 'tűvel', 1], ['kutya', 'kutyával', 1], ['ceruza', 'ceruzával', 1], ['alma', 'almával', 1], ['villa', 'villával', 1], ['eső', 'esővel', 1], ['fiú', 'fiúval', 1], ['ló', 'lóval', 1], ['labda', 'labdával', 1],
  ['kéz', 'kézzel', 2], ['ház', 'házzal', 2], ['vonat', 'vonattal', 2], ['toll', 'tollal', 2], ['szék', 'székkel', 2], ['busz', 'busszal', 2], ['cukor', 'cukorral', 2], ['víz', 'vízzel', 2], ['tej', 'tejjel', 2], ['rák', 'rákkal', 2], ['láb', 'lábbal', 2], ['madár', 'madárral', 2], ['kenyér', 'kenyérrel', 2], ['levél', 'levéllel', 2], ['fej', 'fejjel', 2], ['lány', 'lánnyal', 2], ['sün', 'sünnel', 2], ['nap', 'nappal', 2]];
const SENT = {
  'kijelentő': ['A kutya az udvaron alszik.', 'Holnap esik az eső.', 'Anna szeret úszni.', 'A Duna Európa második leghosszabb folyója.', 'Tegnap a nagymamánál voltunk.'],
  'kérdő': ['Hány óra van?', 'Ki nyitotta ki az ajtót?', 'Szeretsz focizni?', 'Hová mész nyáron?', 'Mikor jön a busz?'],
  'felkiáltó': ['De szép ez a virág!', 'Milyen hideg van ma!', 'Hurrá, kitűnőt kaptam!', 'Jaj, elestem!', 'Ez nagyszerű!'],
  'felszólító': ['Gyere ide!', 'Pakold el a játékokat!', 'Nyisd ki az ablakot!', 'Kérlek, segíts nekem!', 'Ne rohanj az utcán!'],
  'óhajtó': ['Bárcsak itt lenne már a nyár!', 'Bárcsak eljönne a nagyi!', 'Bárcsak jó idő lenne holnap!', 'Bárcsak megtalálnám a kulcsomat!', 'Bárcsak minden gyerek boldog lenne!']
};
const KIND = [
  ['A <b>kutya</b> az udvaron alszik.', 'név'], ['A <b>kicsi</b> kutya alszik.', 'tul'], ['A kutya <b>alszik</b>.', 'cs'], ['<b>Három</b> kutya alszik.', 'menny'],
  ['Az <b>alma</b> édes.', 'név'], ['Az alma <b>édes</b>.', 'tul'], ['Anna <b>olvas</b> egy könyvet.', 'cs'], ['Péter <b>hat</b> almát hozott.', 'menny'],
  ['A <b>magas</b> fa az erdő szélén áll.', 'tul'], ['A <b>gyerekek</b> játszanak.', 'név'], ['A gyerekek <b>játszanak</b>.', 'cs'], ['A <b>piros</b> labda elgurult.', 'tul'],
  ['A <b>labda</b> elgurult.', 'név'], ['A labda <b>elgurult</b>.', 'cs'], ['<b>Tíz</b> perc múlva indul a vonat.', 'menny'], ['Az <b>iskola</b> nagy.', 'név'], ['Az iskola <b>nagy</b>.', 'tul'],
  ['A <b>macska</b> egeret fog.', 'név'], ['A <b>kék</b> tenger csillog.', 'tul'], ['A tenger <b>csillog</b>.', 'cs'], ['Bence <b>két</b> szendvicset evett.', 'menny'], ['A <b>tanító</b> mesét olvas.', 'név'], ['A hideg szél <b>fúj</b>.', 'cs']
];
const KLAB = { 'név': 'valaminek a neve', 'tul': 'tulajdonság', 'cs': 'cselekvés', 'menny': 'mennyiség' };
const TENSE = [['Anna olvas.', 'Anna olvasott.', 'Anna olvasni fog.'], ['A kutya ugat.', 'A kutya ugatott.', 'A kutya ugatni fog.'], ['Bence rajzol.', 'Bence rajzolt.', 'Bence rajzolni fog.'], ['A madár énekel.', 'A madár énekelt.', 'A madár énekelni fog.'], ['Apa főz.', 'Apa főzött.', 'Apa főzni fog.'], ['A tanító magyaráz.', 'A tanító magyarázott.', 'A tanító magyarázni fog.'], ['Nóra úszik.', 'Nóra úszott.', 'Nóra úszni fog.'], ['A macska alszik.', 'A macska aludt.', 'A macska aludni fog.'], ['Dani fut.', 'Dani futott.', 'Dani futni fog.'], ['A nagyi süt.', 'A nagyi sütött.', 'A nagyi sütni fog.']];
const OPP = [['nagy', 'kicsi'], ['hosszú', 'rövid'], ['meleg', 'hideg'], ['magas', 'alacsony'], ['gyors', 'lassú'], ['régi', 'új'], ['vidám', 'szomorú'], ['kemény', 'puha'], ['világos', 'sötét'], ['igaz', 'hamis'], ['száraz', 'nedves'], ['erős', 'gyenge'], ['tele', 'üres'], ['drága', 'olcsó'], ['kövér', 'sovány'], ['könnyű', 'nehéz']];
const SYN = [['nagy', 'hatalmas'], ['kicsi', 'apró'], ['szép', 'gyönyörű'], ['gyors', 'sebes'], ['bátor', 'merész'], ['okos', 'értelmes'], ['fáradt', 'kimerült'], ['vidám', 'derűs'], ['út', 'ösvény'], ['hideg', 'fagyos'], ['siet', 'rohan'], ['kincs', 'érték']];
const IDIOM = [
  ['Nem esik messze az alma a fájától.', 'A gyerek olyan, mint a szülei.'], ['Addig nyújtózkodj, amíg a takaród ér.', 'Annyit költs, amennyid van.'], ['Ki korán kel, aranyat lel.', 'Aki korán kezd dolgozni, jobban jár.'],
  ['Kettőn áll a vásár.', 'Mindkét félnek egyet kell érteni.'], ['Leesett az álla.', 'Nagyon meglepődött.'], ['Lóg az orra.', 'Szomorú, csalódott.'], ['Fűnek-fának elmondja.', 'Mindenkinek elmondja.'], ['Szárnyra kapott a hír.', 'Gyorsan elterjedt a hír.'], ['Jobb ma egy veréb, mint holnap egy túzok.', 'A biztos kevés többet ér a bizonytalan soknál.']
];
const CAPS = [['Duna', 1], ['Balaton', 1], ['Budapest', 1], ['Magyarország', 1], ['Debrecen', 1], ['Mátra', 1], ['Tisza', 1], ['Szeged', 1], ['Anna', 1], ['Bence', 1], ['május', 2], ['hétfő', 2], ['szerda', 2], ['január', 2], ['magyar', 2], ['német', 2], ['tavasz', 2], ['folyó', 2], ['város', 2]];
const COMP = [
  { t: 'Nóra a nagyi kertjében segített. Reggel almát szedett, délután virágot öntözött. Estére nagyon elfáradt, ezért korán lefeküdt.', q: [['Mit csinált Nóra reggel?', 'Almát szedett.', ['Virágot öntözött.', 'Korán lefeküdt.']], ['Miért feküdt le korán Nóra?', 'Mert nagyon elfáradt.', ['Mert beteg volt.', 'Mert már sötét volt.']]] },
  { t: 'A kismacska felfedezett egy gombolyagot a hűtő mögött. Órákig játszott vele. Amikor a gazdája megtalálta, a gombolyag már csupa csomó volt.', q: [['Mivel játszott a kismacska?', 'Egy gombolyaggal.', ['Egy labdával.', 'Egy egérrel.']], ['Mi lett a gombolyaggal?', 'Csupa csomó lett.', ['Elveszett.', 'A macska megette.']]] },
  { t: 'Bence biciklivel ment az iskolába. A hídnál lefújta a szél a sapkáját, ezért visszafordult érte. Emiatt öt percet késett.', q: [['Mit fújt le a szél?', 'Bence sapkáját.', ['Bence táskáját.', 'Bence kulcsát.']], ['Miért késett Bence?', 'Mert visszament a sapkájáért.', ['Mert defektet kapott.', 'Mert elaludt.']]] },
  { t: 'A Duna Európa második leghosszabb folyója. Tíz országon folyik át, és négy fővárost érint: Bécset, Pozsonyt, Budapestet és Belgrádot.', q: [['Hány országon folyik át a Duna?', 'Tíz országon.', ['Négy országon.', 'Két országon.']], ['Melyik város nincs a Duna mellett?', 'Prága.', ['Bécs.', 'Pozsony.']]] },
  { t: 'A méhek nektárt gyűjtenek a virágokról. A kaptárban ebből mézet készítenek. A mézet azért tárolják, hogy télen is legyen mit enniük.', q: [['Mit gyűjtenek a méhek a virágokról?', 'Nektárt.', ['Vizet.', 'Magot.']], ['Miért tárolják a méhek a mézet?', 'Hogy télen is legyen élelmük.', ['Hogy eladják.', 'Hogy a kaptárat díszítsék.']]] },
  { t: 'Dóri új szemüveget kapott. Először furcsán nézett ki a tükörben, de másnap már észre sem vette. Az osztálytársai szerint nagyon jól áll neki.', q: [['Mit kapott Dóri?', 'Új szemüveget.', ['Új cipőt.', 'Új táskát.']], ['Mit gondolnak az osztálytársai?', 'Hogy jól áll neki a szemüveg.', ['Hogy furcsán néz ki.', 'Hogy nem kell neki.']]] },
  { t: 'Télen az erdőben sok állat téli álmot alszik. A mókus nem alszik végig a telet: néha felébred, és megeszi a rejtett makkot. A medve szinte egész télen alszik.', q: [['Melyik állat alszik szinte egész télen?', 'A medve.', ['A mókus.', 'A róka.']], ['Mit csinál a mókus, amikor felébred?', 'Megeszi a rejtett makkot.', ['Vadászni megy.', 'Fát mászik.']]] },
  { t: 'Máté levelet írt a nagyszüleinek. Megköszönte az ajándékot, és meghívta őket a születésnapjára. A borítékra ráírta a címet, és bedobta a postaládába.', q: [['Mit köszönt meg Máté?', 'Az ajándékot.', ['A vacsorát.', 'A segítséget.']], ['Mit írt a borítékra?', 'A címet.', ['A születésnapját.', 'A nevét a nagyszülőknek.']]] }
];
const NAME4 = { 'kijelentő': 'kijelentő', 'kérdő': 'kérdő', 'felkiáltó': 'felkiáltó', 'felszólító': 'felszólító', 'óhajtó': 'óhajtó' };

const M4G = {
  abc(L) {
    const pool = words4(); let ws;
    if (L === 1) { const used = new Set(); ws = []; for (const w of shuffle(pool)) { const f = tok(w)[0]; if (!used.has(f)) { used.add(f); ws.push(w); } if (ws.length === 4) break; } }
    else {
      const gr = {}; pool.forEach(w => { const f = tok(w)[0]; (gr[f] = gr[f] || []).push(w); });
      if (L === 2) { const keys = Object.keys(gr).filter(k => gr[k].length >= 4); ws = shuffle(gr[pick(keys)]).slice(0, 4); }
      else { const pairs = [['c', 'cs'], ['s', 'sz'], ['g', 'gy'], ['n', 'ny']].filter(([a, b]) => gr[a] && gr[a].length >= 2 && gr[b] && gr[b].length >= 2); const [a, b] = pick(pairs); ws = [...shuffle(gr[a]).slice(0, 2), ...shuffle(gr[b]).slice(0, 2)]; }
    }
    ws = shuffle(ws); const sorted = ws.slice().sort(abcCmp), first = Math.random() < .5;
    return mcq(`Melyik szó áll ${first ? 'elöl' : 'leghátul'} a betűrendben?`, first ? sorted[0] : sorted[3], ws.filter(w => w !== (first ? sorted[0] : sorted[3])), {
      fmt: v => v, explain: `A betűrend: ${sorted.join(' – ')}.`, hint: 'Az ábécé: a, á, b, c, cs, d, dz, dzs, e, é, f, g, gy, h, i, í, j, k, l, ly, m, n, ny, o, ó, ö, ő, p, q, r, s, sz, t, ty, u, ú, ü, ű, v, w, x, y, z, zs. A kettős betűk (cs, sz, gy…) egy betűnek számítanak.'
    });
  },
  syl(L) {
    const w = pick(HYPH), plain = w.replace(/-/g, '');
    if (L === 1) return { type: 'input', prompt: `Hány szótagú ${artOf(plain)} <b>${plain}</b> szó?`, answer: w.split('-').length, hint: 'Annyi szótag van, ahány magánhangzó. Tapsold el a szót!' };
    const syls = w.split('-'), tk = tok(plain);
    const cnt = syls.map(s => tok(s).length), bounds = []; cnt.reduce((a, c) => { bounds.push(a + c); return a + c; }, 0); bounds.pop();
    const join = set => tk.map((g, i) => (set.has(i) ? '-' : '') + g).join('');
    const k = bounds.length, cands = Array.from({ length: tk.length - 1 }, (_, i) => i + 1);
    const wrongs = new Set(); let g = 0; const corr = join(new Set(bounds));
    while (wrongs.size < 2 && g++ < 80 && k > 0) { const s = new Set(shuffle(cands).slice(0, k)); const j = join(s); if (j !== corr) wrongs.add(j); }
    return mcq(`Hogyan választjuk el ${artOf(plain)} <b>${plain}</b> szót?`, corr, [...wrongs], { fmt: v => v, hint: 'Egy magánhangzó egy szótagot alkot. Két magánhangzó között általában az utolsó mássalhangzó kerül át a következő szótagba. A kettős betűket (cs, sz, ty, gy…) nem választjuk el.' });
  },
  root(L) {
    if (L === 1) {
      const [w, t] = pick(ROOTS1), wr = [w, w.slice(0, t.length - 1), w.slice(0, t.length + 1)].filter(x => x !== t && x.length > 0);
      return mcq(`Mi ${artOf(w)} <b>${w}</b> szó tője?`, t, wr, { fmt: v => v, hint: 'A szótő a szó „magja”, ahhoz kapcsoljuk a toldalékot. Vedd le a végéről a toldalékot.' });
    }
    if (L === 2) {
      const [w, t, a, b] = pick(ROOTS2);
      return mcq(`Melyik a szótő ${artOf(w)} <b>${w}</b> szóban?`, t, [w, w.slice(0, t.length + a.length), w.slice(0, t.length - 1)], { fmt: v => v, explain: `${t} + ${a} + ${b}`, hint: 'Két toldalék van a szó végén. A szótő az, ami marad, ha mindkettőt levesszük.' });
    }
    const [w, t, s] = pick(ROOTS1);
    return mcq(`Melyik a toldalék ${artOf(w)} <b>${w}</b> szóban?`, s, [t.slice(0, 2), t.slice(-1) + s.slice(0, 1), t].filter(x => x !== s), { fmt: v => v, explain: `${t} + ${s}`, hint: 'A toldalék a szó végén lévő rész, amit a szótőhöz teszünk.' });
  },
  jly(L) {
    const [w, a] = pick(JLY), i = w.indexOf(a);
    const gap = w.slice(0, i) + '<span class="blank">…</span>' + w.slice(i + a.length);
    const opts = L === 1 ? ['j', 'ly'] : ['j', 'ly', 'lj'];
    return mcq(`Melyik betű hiányzik? <b>${gap}</b>`, a, opts.filter(x => x !== a), { fmt: v => v, explain: `Helyesen: <b>${w}</b>.`, hint: 'A j és az ly ugyanúgy hangzik. A helyes írásmódot a szó alakjából kell megjegyezni, ezért gyakorolni kell.' });
  },
  val(L) {
    const pool = VAL.filter(v => L === 1 ? v[2] === 1 : L === 2 ? v[2] === 2 : true), [stem, ok] = pick(pool);
    const vow = ok.endsWith('al') ? 'a' : 'e', plain = stem + 'v' + vow + 'l', alt = stem + 'v' + (vow === 'a' ? 'e' : 'a') + 'l';
    const alt2 = ok.replace(/(.)\1/, '$1') !== ok && ok.replace(/(.)\1/, '$1') !== stem ? ok.replace(/(.)\1/, '$1') : alt;
    return mcq(`Melyik a helyes: ${stem} + -val / -vel?`, ok, [plain, alt2 !== plain ? alt2 : alt], { fmt: v => v, explain: `Helyesen: <b>${ok}</b>.`, hint: 'Ha a szó mássalhangzóra végződik, a v hasonul hozzá: kéz + vel = kézzel. Magánhangzó után a v megmarad: kutya + val = kutyával.' });
  },
  sent(L) {
    const types = L === 1 ? ['kijelentő', 'kérdő', 'felkiáltó'] : L === 2 ? ['kijelentő', 'kérdő', 'felkiáltó', 'felszólító'] : ['kijelentő', 'kérdő', 'felkiáltó', 'felszólító', 'óhajtó'];
    const t = pick(types), s = pick(SENT[t]);
    return mcq(`Milyen mondat ez?<br><b>${s}</b>`, t, types.filter(x => x !== t).sort(() => Math.random() - .5).slice(0, 3), { fmt: v => v, hint: 'Kijelentő: elmond valamit (.). Kérdő: kérdez (?). Felkiáltó: érzelmet fejez ki (!). Felszólító: kér vagy parancsol. Óhajtó: vágyat fejez ki („bárcsak”).' });
  },
  kind(L) {
    const ks = L === 1 ? ['név', 'tul', 'cs'] : ['név', 'tul', 'cs', 'menny'];
    const [s, k] = pick(KIND.filter(x => ks.includes(x[1])));
    return { type: 'choice', prompt: `Mit fejez ki a vastagon szedett szó?<br>${s}`, answer: k, options: shuffle(ks).map(v => ({ value: v, html: KLAB[v] })), hint: 'Valaminek a neve: ki? mi? Tulajdonság: milyen? Cselekvés: mit csinál? Mennyiség: hány? mennyi?' };
  },
  tense(L) {
    const tr = pick(TENSE), names = ['jelen', 'múlt', 'jövő'], idx = ri(0, 2);
    if (L === 3) { const ask = names[idx]; return mcq(`Melyik mondat szól a <b>${ask} időről</b>?`, tr[idx], tr.filter((_, i) => i !== idx), { fmt: v => v, hint: 'Múlt: -t, -tt, -ott; jelen: most történik; jövő: „fog”.' }); }
    const adv = L === 1 ? ['Most', 'Tegnap', 'Holnap'][idx] + ' ' : '';
    let s = tr[idx]; if (adv) s = adv + (/^(Az?|Apa|Anya|Nagyapa|Nagymama) /.test(s) ? s[0].toLowerCase() + s.slice(1) : s);   // names stay capitalised ("Tegnap Anna olvasott."), common nouns do not ("Tegnap apa főzött.")
    return { type: 'choice', prompt: `Melyik időben van az ige?<br><b>${s}</b>`, answer: names[idx], options: names.map(n => ({ value: n, html: n + ' idő' })), hint: 'Múlt: már megtörtént. Jelen: most történik. Jövő: még nem történt meg, „fog” segíti.' };
  },
  meaning(L) {
    if (L === 1) { const [a, b] = pick(OPP), flip = Math.random() < .5, q = flip ? b : a, ans = flip ? a : b; return mcq(`Mi ${artOf(q)} <b>${q}</b> ellentéte?`, ans, shuffle(OPP.flat().filter(x => x !== ans && x !== q)).slice(0, 3), { fmt: v => v, hint: 'Az ellentét az ellenkező jelentésű szó.' }); }
    if (L === 2) { const [a, b] = pick(SYN), flip = Math.random() < .5, q = flip ? b : a, ans = flip ? a : b; return mcq(`Melyik szó jelentése hasonló? <b>${q}</b>`, ans, shuffle(SYN.flat().filter(x => x !== ans && x !== q)).slice(0, 3), { fmt: v => v, hint: 'A rokon értelmű szavak közel ugyanazt jelentik.' }); }
    const [sz, m] = pick(IDIOM);
    return mcq(`Mit jelent ez a szólás?<br><b>${sz}</b>`, m, shuffle(IDIOM.filter(x => x[1] !== m)).slice(0, 2).map(x => x[1]), { fmt: v => v, hint: 'A szólás átvitt értelemben mond valamit, nem szó szerint.' });
  },
  caps(L) {
    const pool = CAPS.filter(c => L === 1 ? c[1] === 1 : L === 2 ? c[1] === 2 : true), [w, kind] = pick(pool);
    const flipped = kind === 1 ? w[0].toLowerCase() + w.slice(1) : w[0].toUpperCase() + w.slice(1);
    return mcq('Melyik a helyes írásmód?', w, [flipped, w.toUpperCase()], { fmt: v => v, hint: kind === 1 ? 'A földrajzi neveket és a személyneveket nagy kezdőbetűvel írjuk.' : 'A hónapok, napok, évszakok és a nemzetiségek neve kis kezdőbetűvel íródik.' });
  },
  comp(L) {
    const t = pick(COMP), qi = L === 1 ? 0 : L === 3 ? 1 : ri(0, 1), [q, a, wr] = t.q[qi];
    return { ...mcq('Olvasd el figyelmesen, és válaszolj!', a, wr, { fmt: v => v, visual: `<div><div class="passage">${t.t}</div><div class="qline">${q}</div></div>`, hint: 'Olvasd el a szöveget még egyszer, és keresd meg benne a választ.' }), key: undefined };
  }
};
PAGES['magyar-4'] = {
  id: 'magyar-4', title: 'Magyar', grade: 4,
  blurb: 'Nyelvtan, helyesírás és szövegértés: betűrend, szótagolás, szótő és toldalék, j–ly, mondatfajták, igeidők, szólások. Egy kör 10 feladat.',
  topics: [
    { id: 'abc', sample: 'a á b c cs', name: 'Betűrend', desc: 'Melyik szó áll előbb? A kettős betűkkel együtt.', gen: M4G.abc },
    { id: 'syl', sample: 'ku-tya', name: 'Szótagolás', desc: 'Szótagok száma és elválasztás.', gen: M4G.syl },
    { id: 'root', sample: 'ház+ak+ban', name: 'Szótő és toldalék', desc: 'Szóelemzés egy- és kétlépéses toldalékkal.', gen: M4G.root },
    { id: 'jly', sample: 'j / ly', name: 'j vagy ly?', desc: 'Gyakori szavak helyesírása.', gen: M4G.jly },
    { id: 'val', sample: 'kéz+vel', name: '-val, -vel', desc: 'Hasonulás: kézzel, házzal, kutyával.', gen: M4G.val },
    { id: 'sent', sample: '? ! .', name: 'Mondatfajták', desc: 'Kijelentő, kérdő, felkiáltó, felszólító, óhajtó.', gen: M4G.sent },
    { id: 'kind', sample: 'ki? mi? milyen?', name: 'Mit fejez ki a szó?', desc: 'Név, tulajdonság, cselekvés, mennyiség.', gen: M4G.kind },
    { id: 'tense', sample: 'volt · van · lesz', name: 'Igeidők', desc: 'Múlt, jelen és jövő.', gen: M4G.tense },
    { id: 'meaning', sample: 'nagy ↔ kicsi', name: 'Szavak jelentése', desc: 'Ellentét, rokon értelem, szólások.', gen: M4G.meaning },
    { id: 'caps', sample: 'Duna · május', name: 'Kis- és nagybetű', desc: 'Névírás, hónapok, napok, nemzetiségek.', gen: M4G.caps },
    { id: 'comp', sample: '📖', name: 'Szövegértés', desc: 'Rövid szöveg, kérdések.', gen: M4G.comp }
  ]
};

/* ===== Környezetismeret 4 (NAT 2020 kerettanterv témakörei) ===== */
// drawings
function thermo(t, lo = -10, hi = 30) {
  const top = 16, bot = 216, y = v => bot - (v - lo) / (hi - lo) * (bot - top);
  let s = `<rect x="46" y="${top - 10}" width="24" height="${bot - top + 24}" rx="12" class="f-card s-ink" stroke-width="3"/>`;
  s += `<rect x="52" y="${y(t)}" width="12" height="${bot + 14 - y(t)}" class="f-red"/><circle cx="58" cy="${bot + 22}" r="19" class="f-red s-ink" stroke-width="3"/>`;
  for (let v = lo; v <= hi; v++) { const big = v % 5 === 0; s += `<line x1="74" y1="${y(v)}" x2="${big ? 92 : 83}" y2="${y(v)}" class="s-ink" stroke-width="${v % 10 === 0 ? 2.5 : big ? 1.8 : 1}"/>`; if (v % 10 === 0) s += `<text x="97" y="${y(v) + 5}" font-size="15" class="f-ink">${v}</text>`; }
  s += `<text x="58" y="${bot + 60}" text-anchor="middle" font-size="14" class="f-ink">°C</text>`;
  return svg(130, bot + 66, s, 'thermo');
}
const DIRS = ['észak', 'északkelet', 'kelet', 'délkelet', 'dél', 'délnyugat', 'nyugat', 'északnyugat'];
// wrong options for a direction question: never the neighbouring directions (they could be argued)
const farDirs = d => { const i = DIRS.indexOf(d); return DIRS.filter((_, j) => Math.min((i - j + 8) % 8, (j - i + 8) % 8) >= 2); };
function compass(dirIdx, labels) {
  let s = `<circle cx="110" cy="110" r="96" class="f-card s-ink" stroke-width="3"/>`;
  for (let i = 0; i < 8; i++) { const a = i * 45 * Math.PI / 180, r1 = i % 2 ? 78 : 70; s += `<line x1="${110 + r1 * Math.sin(a)}" y1="${110 - r1 * Math.cos(a)}" x2="${110 + 92 * Math.sin(a)}" y2="${110 - 92 * Math.cos(a)}" class="s-ink" stroke-width="${i % 2 ? 1.5 : 3}"/>`; }
  const ab = { 0: 'É', 1: 'ÉK', 2: 'K', 3: 'DK', 4: 'D', 5: 'DNy', 6: 'Ny', 7: 'ÉNy' };
  (labels || [0]).forEach(i => { const a = i * 45 * Math.PI / 180; s += `<text x="${110 + 54 * Math.sin(a)}" y="${110 - 54 * Math.cos(a) + 6}" text-anchor="middle" font-size="${i % 2 ? 14 : 18}" font-weight="700" class="f-ink">${ab[i]}</text>`; });
  if (dirIdx !== null) { const a = dirIdx * 45 * Math.PI / 180, x = 110 + 82 * Math.sin(a), yy = 110 - 82 * Math.cos(a); s += `<line x1="110" y1="110" x2="${x}" y2="${yy}" class="s-red" stroke-width="6" stroke-linecap="round" marker-end="url(#cah)"/>`; }
  s += `<circle cx="110" cy="110" r="7" class="f-ink"/>`;
  return svg(220, 220, `<defs><marker id="cah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#d8412f"/></marker></defs>${s}`, 'compass');
}
const PLANT_Y = { 'virág': 40, 'levél': 112, 'szár': 150, 'gyökér': 214 };
function plantSvg(part) {
  let s = `<rect x="0" y="182" width="220" height="70" fill="#b98a5a" opacity=".35"/><line x1="0" y1="182" x2="220" y2="182" stroke="#8a5a2b" stroke-width="3"/>`;
  s += `<path d="M100 182 q-4 22 -22 40 M100 182 q2 26 -2 52 M100 182 q6 20 26 36 M90 206 q-10 4 -18 2 M110 214 q10 0 16 6" fill="none" stroke="#8a5a2b" stroke-width="3" stroke-linecap="round"/>`;
  s += `<path d="M100 182 C100 140 98 100 100 58" fill="none" stroke="#2f9e44" stroke-width="7" stroke-linecap="round"/>`;
  s += `<path d="M100 128 C70 100 50 112 44 124 C66 136 86 136 100 128Z" fill="#40c057" stroke="#2b8a3e" stroke-width="2"/><path d="M100 104 C130 78 150 90 156 102 C134 114 114 114 100 104Z" fill="#40c057" stroke="#2b8a3e" stroke-width="2"/>`;
  for (let i = 0; i < 6; i++) { const a = i * 60 * Math.PI / 180; s += `<ellipse cx="${100 + 18 * Math.sin(a)}" cy="${40 - 18 * Math.cos(a)}" rx="11" ry="15" transform="rotate(${i * 60} ${100 + 18 * Math.sin(a)} ${40 - 18 * Math.cos(a)})" fill="#f783ac" stroke="#c2255c" stroke-width="1.5"/>`; }
  s += `<circle cx="100" cy="40" r="10" fill="#ffd43b" stroke="#e67700" stroke-width="2"/>`;
  if (part) { const yy = PLANT_Y[part], x0 = part === 'levél' ? 150 : part === 'virág' ? 122 : part === 'gyökér' ? 126 : 106; s += `<line x1="200" y1="${yy}" x2="${x0 + 8}" y2="${yy}" class="s-red" stroke-width="4"/><path d="M${x0} ${yy} l12 -7 v14z" class="f-red"/><circle cx="205" cy="${yy}" r="12" class="f-hi s-ink" stroke-width="2"/><text x="205" y="${yy + 6}" text-anchor="middle" font-size="16" font-weight="700" class="f-ink">?</text>`; }
  return svg(220, 252, s, 'plant');
}
const EMO = { kutya: '🐕', tehén: '🐄', 'ló': '🐎', 'sün': '🦔', denevér: '🦇', 'bálna': '🐋', delfin: '🐬', 'mókus': '🐿️', 'nyúl': '🐇', 'hattyú': '🦢', sas: '🦅', pingvin: '🐧', 'tyúk': '🐓', kacsa: '🦆', bagoly: '🦉', 'cápa': '🦈', 'béka': '🐸', 'gyík': '🦎', 'kígyó': '🐍', 'teknős': '🐢', krokodil: '🐊', 'méh': '🐝', katica: '🐞', 'hangya': '🐜', lepke: '🦋', 'szöcske': '🦗', 'légy': '🪰', 'szúnyog': '🦟', ponty: '🐟', 'harcsa': '🐟',
  szarvas: '🦌', vaddisznó: '🐗', gomba: '🍄', 'tölgyfa': '🌳', 'mezei nyúl': '🐇', 'pipacs': '🌺', 'vidra': '🦦', 'nád': '🌾', 'szitakötő': '🪽', 'harkály': '🐦', 'fácán': '🐦', 'gém': '🐦', 'ürge': '🐿️' };
const emo = w => EMO[w] ? `<div class="big-emoji" role="img" aria-label="${w}">${EMO[w]}</div>` : '';

const ANIMALS = {
  'emlős': ['kutya', 'tehén', 'ló', 'sün', 'mókus', 'nyúl', 'denevér', 'bálna', 'delfin'],
  'madár': ['hattyú', 'sas', 'tyúk', 'kacsa', 'bagoly', 'gólya', 'cinege', 'pingvin', 'strucc'],
  'hal': ['ponty', 'csuka', 'harcsa', 'cápa', 'pisztráng'],
  'kétéltű': ['béka', 'gőte', 'szalamandra'],
  'hüllő': ['gyík', 'kígyó', 'teknős', 'krokodil', 'vipera'],
  'rovar': ['méh', 'katica', 'hangya', 'lepke', 'szöcske', 'légy', 'szúnyog', 'cserebogár']
};
const TRICKY = ['denevér', 'bálna', 'delfin', 'pingvin', 'strucc', 'teknős', 'cápa', 'gőte'];
const AFEAT = [
  ['Tollas a teste, tojással szaporodik, a mellső végtagja szárny.', 'madár'],
  ['Hat lába van, a teste három részből áll.', 'rovar'],
  ['Kopoltyúval lélegzik, uszonyokkal úszik.', 'hal'],
  ['Szőrös a teste, a kicsinyeit szoptatja.', 'emlős'],
  ['Csupasz, nedves a bőre, a vízben és a szárazföldön is él.', 'kétéltű'],
  ['Pikkelyes, száraz a bőre, tojással szaporodik.', 'hüllő']
];
const HABITAT = {
  'erdő': ['szarvas', 'vaddisznó', 'harkály', 'mókus', 'szajkó', 'gomba', 'tölgyfa', 'bükkfa', 'páfrány', 'szalamandra'],
  'mező': ['ürge', 'mezei pocok', 'pacsirta', 'fácán', 'mezei nyúl', 'pipacs', 'búzavirág', 'szöcske', 'fürj', 'kamilla'],
  'víz, vízpart': ['gém', 'vidra', 'béka', 'nád', 'gyékény', 'fűzfa', 'tavirózsa', 'szitakötő', 'hattyú', 'ponty']
};
const CHAINS = [['fű', 'szöcske', 'béka', 'gólya'], ['fű', 'nyúl', 'róka'], ['búzaszem', 'mezei pocok', 'bagoly'], ['levél', 'hernyó', 'cinege', 'karvaly'], ['makk', 'vaddisznó', 'farkas'], ['szúnyoglárva', 'kishal', 'csuka', 'vidra']];

const K4 = {
  state(L) {
    if (L === 1) {
      const items = { 'szilárd': ['jég', 'kő', 'vaj', 'fa', 'homok', 'vas', 'üveg', 'csoki'], 'folyékony': ['víz', 'tej', 'olaj', 'méz', 'szörp', 'tea'], 'légnemű': ['levegő', 'vízgőz', 'füst'] };
      const k = pick(Object.keys(items)), w = pick(items[k]);
      return { type: 'choice', prompt: `Milyen halmazállapotú: <b>${w}</b>?`, answer: k, options: Object.keys(items).map(v => ({ value: v, html: v })), hint: 'Szilárd: megtartja az alakját. Folyékony: felveszi az edény alakját, folyik. Légnemű: kitölti a teret, gyakran nem is látjuk.' };
    }
    if (L === 2) {
      const [txt, ans] = pick([['A jégkocka a meleg szobában vízzé válik.', 'olvadás'], ['Télen a tócsa vize jéggé válik.', 'fagyás'], ['A napon a vizes ruha megszárad, a víz eltűnik belőle.', 'párolgás'],
        ['A fazékban a víz bugyogni kezd, és gőz száll fel belőle.', 'forrás'], ['A hideg ablaküvegen vízcseppek jelennek meg.', 'lecsapódás'], ['A tavaszi napsütésben elolvad a hóember.', 'olvadás'], ['A fürdőszoba tükre bepárásodik zuhanyzás után.', 'lecsapódás'], ['A mélyhűtőben a víz megfagy.', 'fagyás']]);
      return mcq(`Mi történik? ${txt}`, ans, shuffle(['olvadás', 'fagyás', 'párolgás', 'forrás', 'lecsapódás'].filter(x => x !== ans)).slice(0, 3), { fmt: v => v, hint: 'Olvadás: szilárdból folyékony. Fagyás: folyékonyból szilárd. Párolgás és forrás: folyékonyból légnemű (forrás: bugyogva, melegítéskor). Lecsapódás: légneműből folyékony.' });
    }
    const t = Math.random() < .4 ? ri(-10, -1) : ri(0, 30);
    return { type: 'input', prompt: 'Hány fokot mutat a hőmérő? (°C)', visual: thermo(t), answer: t, neg: t < 0, hint: 'A hosszú vonalak 10 fokonként, a közepesek 5 fokonként vannak, a kis vonalak 1 fokot jelentenek. A 0 alatti értékek mínuszok.' };
  },
  measure(L) {
    if (L === 1) {
      const [q, a] = pick([['Mivel mérjük a hőmérsékletet?', 'hőmérővel'], ['Mivel mérjük a tömeget (milyen nehéz valami)?', 'mérleggel'], ['Mivel mérjük meg a szoba hosszát?', 'mérőszalaggal'], ['Mivel mérjük a folyadék mennyiségét?', 'mérőpohárral'], ['Mivel mérjük az időt?', 'órával']]);
      return mcq(q, a, ['hőmérővel', 'mérleggel', 'mérőszalaggal', 'mérőpohárral', 'órával'].filter(x => x !== a).sort(() => Math.random() - .5).slice(0, 3), { fmt: v => v, hint: 'Hőmérő: hőmérséklet. Mérleg: tömeg. Mérőszalag, vonalzó: hosszúság. Mérőpohár: űrtartalom. Óra: idő.' });
    }
    if (L === 2) {
      const [q, a, w] = pick([['Mi a hőmérséklet mértékegysége?', '°C (Celsius-fok)', ['kg', 'cm', 'l']], ['Melyik a tömeg mértékegysége?', 'kg', ['°C', 'm', 'dl']], ['Melyik a hosszúság mértékegysége?', 'cm', ['kg', 'l', '°C']], ['Melyik az űrtartalom mértékegysége?', 'dl', ['kg', 'cm', '°C']], ['Melyik az idő mértékegysége?', 'perc', ['kg', 'cm', 'l']]]);
      return mcq(q, a, w, { fmt: v => v, hint: 'Hosszúság: mm, cm, dm, m, km. Tömeg: g, dkg, kg. Űrtartalom: ml, dl, l. Idő: másodperc, perc, óra. Hőmérséklet: °C.' });
    }
    const [a, b, k, max] = pick([['l', 'dl', 10, 9], ['kg', 'dkg', 100, 5], ['m', 'cm', 100, 5], ['km', 'm', 1000, 5], ['óra', 'perc', 60, 3], ['perc', 'másodperc', 60, 3]]);
    const n = ri(1, max);
    return { type: 'input', prompt: `${n} ${a} = <span class="blank">?</span> ${b}`, answer: n * k, hint: `1 ${a} = ${k} ${b}` };
  },
  weather(L) {
    if (L === 1) {
      const [em, ans] = pick([['☀️', 'napos'], ['🌧️', 'esős'], ['🌨️', 'havazik'], ['⛈️', 'zivatar'], ['🌫️', 'ködös'], ['💨', 'szeles'], ['☁️', 'borult, felhős']]);
      return mcq('Milyen időt jelöl ez a jel?', ans, shuffle(['napos', 'esős', 'havazik', 'zivatar', 'ködös', 'szeles', 'borult, felhős'].filter(x => x !== ans)).slice(0, 3), { visual: `<div class="big-emoji">${em}</div>`, fmt: v => v, hint: 'Az időjárás elemei: hőmérséklet, csapadék, szél, felhőzet. Az időjárás-jelentés ezeket rajzokkal mutatja.' });
    }
    if (L === 2) {
      const [q, a, w] = pick([['Mivel mérjük, mennyi eső esett?', 'csapadékmérővel', ['hőmérővel', 'szélzászlóval', 'mérleggel']], ['Mi mutatja, merről fúj a szél?', 'a szélzászló', ['a hőmérő', 'a csapadékmérő', 'az iránytű']], ['Mivel mérjük a levegő hőmérsékletét?', 'hőmérővel', ['csapadékmérővel', 'szélzászlóval', 'vonalzóval']], ['Melyik NEM az időjárás eleme?', 'a földrengés', ['a szél', 'a csapadék', 'a hőmérséklet']]]);
      return mcq(q, a, w, { fmt: v => v, hint: 'Hőmérő: hőmérséklet. Csapadékmérő: mennyi eső vagy hó esett. Szélzászló: a szél iránya.' });
    }
    const odd = pick(['szél', 'napsütés', 'villám']), cs = shuffle(['eső', 'hó', 'jégeső', 'dér', 'harmat']).slice(0, 3);
    return mcq('Melyik NEM csapadék?', odd, cs, { fmt: v => v, hint: 'Csapadék a levegőből lehulló vagy kicsapódó víz: eső, hó, jégeső, dér, harmat.' });
  },
  energy(L) {
    if (L === 1) {
      const nat = ['a Nap', 'a villám', 'a csillagok', 'a szentjánosbogár'], art = ['a zseblámpa', 'a villanykörte', 'a gyertya', 'az utcai lámpa'];
      const isNat = Math.random() < .5, w = pick(isNat ? nat : art);
      return { type: 'choice', prompt: `Milyen fényforrás ${w}?`, answer: isNat ? 'természetes' : 'mesterséges', options: [{ value: 'természetes', html: 'természetes' }, { value: 'mesterséges', html: 'mesterséges (ember készítette)' }], hint: 'A természetes fényforrás magától világít (Nap, villám). A mesterségeset az ember készítette (lámpa, gyertya).' };
    }
    if (L === 2) {
      const burn = ['fa', 'papír', 'szén', 'gyertyaviasz', 'száraz levél', 'fenyőtoboz'], no = ['kő', 'vas', 'üveg', 'homok', 'víz', 'tégla'];
      const want = Math.random() < .5, ans = pick(want ? burn : no), wr = shuffle(want ? no : burn).slice(0, 3);
      return mcq(`Melyik anyag ${want ? 'éghető' : 'éghetetlen'}?`, ans, wr, { fmt: v => v, hint: 'Az éghető anyagok meggyulladnak és elégnek (fa, papír). Az éghetetlenek nem (kő, fém, üveg, víz).' });
    }
    const [q, a, w, hint] = pick([
      ['Mi NEM kell az égéshez?', 'víz', ['éghető anyag', 'levegő', 'elég magas hőmérséklet'], 'Az égéshez három dolog kell: éghető anyag, levegő (oxigén) és elég magas hőmérséklet. Ezért oltja el a víz a tüzet.'],
      ['Melyik helyváltoztató mozgás?', 'futás', ['guggolás', 'karkörzés', 'hajolás'], 'Helyváltoztató mozgás: máshová kerülünk (futás, úszás). Helyzetváltoztató: helyben maradunk, csak a testhelyzet változik.'],
      ['Melyik helyzetváltoztató mozgás?', 'guggolás', ['futás', 'úszás', 'kerékpározás'], 'Helyzetváltoztató mozgásnál helyben maradunk, csak a testhelyzetünk változik.'],
      ['Melyik a ló leggyorsabb járásmódja?', 'vágta', ['lépés', 'ügetés', 'poroszkálás'], 'A ló járásmódjai a leglassabbtól: lépés, ügetés (és poroszkálás), vágta.'],
      ['Mi mozgatja a csontjainkat?', 'az izmok', ['a bőr', 'a szív', 'a tüdő'], 'A csontokat az izmok mozgatják, az ízületekben hajlanak.'],
      ['Mi a szivárvány?', 'a napfény színekre bomlása az esőcseppekben', ['egy fényes felhő', 'a villám nyoma', 'a Hold fénye'], 'Ha a napfény esőcseppeken halad át, színekre bomlik: így látjuk a szivárványt.']]);
    return mcq(q, a, w, { fmt: v => v, hint });
  },
  plant(L) {
    if (L === 1) { const part = pick(Object.keys(PLANT_Y)); return mcq('Mi a neve a nyíllal jelölt résznek?', part, Object.keys(PLANT_Y).filter(x => x !== part), { visual: plantSvg(part), fmt: v => v, hint: 'A növény részei alulról felfelé: gyökér (a földben), szár, levél, virág. A virágból lesz a termés, abban van a mag.' }); }
    if (L === 2) {
      const [q, a] = pick([['Melyik rész veszi fel a vizet a talajból?', 'gyökér'], ['Melyik rész szállítja a vizet a levelekhez?', 'szár'], ['Melyik rész készít táplálékot a napfény segítségével?', 'levél'], ['Melyik rész csalogatja a rovarokat?', 'virág'], ['Miben fejlődik a mag?', 'termés'], ['Melyik rész rögzíti a növényt a talajban?', 'gyökér']]);
      return mcq(q, a, ['gyökér', 'szár', 'levél', 'virág', 'termés'].filter(x => x !== a).sort(() => Math.random() - .5).slice(0, 3), { fmt: v => v, hint: 'Gyökér: rögzít, vizet szív fel. Szár: tart és szállít. Levél: napfényből táplálékot készít. Virág: belőle lesz a termés. Termés: védi a magot.' });
    }
    if (Math.random() < .35) return { type: 'build', prompt: 'Rakd sorba a növény életszakaszait! Koppints rájuk sorban.', answer: ['csírázás', 'növekedés', 'virágzás', 'termésérés'], tiles: shuffle(['csírázás', 'növekedés', 'virágzás', 'termésérés']), explain: 'A magból kicsírázik a növény, megnő, virágot hoz, végül megérik a termése.', hint: 'Minden a magból indul.' };
    const [w, a, em] = pick([['répa', 'gyökér', '🥕'], ['retek', 'gyökér', ''], ['cékla', 'gyökér', ''], ['alma', 'termés', '🍎'], ['paradicsom', 'termés', '🍅'], ['paprika', 'termés', '🫑'], ['saláta', 'levél', '🥬'], ['káposzta', 'levél', ''], ['karfiol', 'virág', ''], ['brokkoli', 'virág', '🥦'], ['borsó', 'mag', ''], ['napraforgó', 'mag', '🌻'], ['spárga', 'szár', '']]);
    return mcq(`Melyik részét esszük ennek a növénynek: <b>${w}</b>?`, a, ['gyökér', 'szár', 'levél', 'virág', 'termés', 'mag'].filter(x => x !== a).sort(() => Math.random() - .5).slice(0, 3), { visual: em ? `<div class="big-emoji">${em}</div>` : undefined, fmt: v => v, hint: 'Gondold végig, hol nő az a rész, amit megeszünk: a földben (gyökér), a szárán, levélként, virágként vagy termésként.' });
  },
  animal(L) {
    const groups = Object.keys(ANIMALS);
    if (L === 2) { const [d, a] = pick(AFEAT); return mcq(`Melyik állatcsoportra igaz? ${d}`, a, groups.filter(x => x !== a).sort(() => Math.random() - .5).slice(0, 3), { fmt: v => v, hint: 'Emlős: szőr, szoptat. Madár: toll, tojás. Hal: kopoltyú, uszony. Kétéltű: csupasz, nedves bőr. Hüllő: pikkely, száraz bőr. Rovar: 6 láb.' }); }
    let w; do { w = L === 3 ? pick(TRICKY) : pick(ANIMALS[pick(groups)]); } while (L === 1 && TRICKY.includes(w));
    const g = groups.find(k => ANIMALS[k].includes(w));
    const why = { 'denevér': 'A denevér repül, de szőrös, és szoptatja a kicsinyeit: emlős.', 'bálna': 'A bálna a vízben él, de levegőt vesz és szoptat: emlős.', 'delfin': 'A delfin levegőt vesz és szoptat: emlős.', 'pingvin': 'A pingvin nem repül, de tollas és tojást rak: madár.', 'strucc': 'A strucc nem repül, de tollas és tojást rak: madár.', 'teknős': 'A teknős pikkelyes bőrű és tojást rak: hüllő.', 'cápa': 'A cápa kopoltyúval lélegzik: hal.', 'gőte': 'A gőte csupasz, nedves bőrű, vízben és szárazon is él: kétéltű.' }[w];
    return mcq(`Melyik csoportba tartozik ez az állat: <b>${w}</b>?`, g, groups.filter(x => x !== g).sort(() => Math.random() - .5).slice(0, 3), { visual: emo(w) || undefined, fmt: v => v, explain: why, hint: 'Emlős: szőr, szoptat. Madár: toll, tojás. Hal: kopoltyú. Kétéltű: csupasz bőr, víz és szárazföld. Hüllő: pikkely. Rovar: 6 láb.' });
  },
  habitat(L) {
    if (L === 1) { const k = pick(Object.keys(HABITAT)), w = pick(HABITAT[k]); return { type: 'choice', prompt: `Hol él ez az élőlény: <b>${w}</b>?`, visual: emo(w) || undefined, answer: k, options: Object.keys(HABITAT).map(v => ({ value: v, html: v })), hint: 'Gondold végig, mit eszik és hol talál menedéket: a fák között, a füves mezőn vagy a víz mellett?' }; }
    if (L === 2) {
      if (Math.random() < .5) { const a = pick(['park', 'szántóföld', 'gyümölcsös', 'kert']); return mcq('Melyik mesterséges (ember által létrehozott) életközösség?', a, ['erdő', 'tópart', 'hegyi rét'], { fmt: v => v, hint: 'A mesterséges életközösséget az ember hozta létre és gondozza: park, kert, szántóföld.' }); }
      const k = pick(Object.keys(HABITAT)), others = Object.keys(HABITAT).filter(x => x !== k), odd = pick(HABITAT[pick(others)]), same = shuffle(HABITAT[k]).slice(0, 3);
      return mcq('Melyik nem illik a többi közé? (Ugyanott élnek?)', odd, same, { fmt: v => v, explain: `A többi: ${k} élőlénye.`, hint: 'Keresd azt, amelyik más életközösségben él.' });
    }
    const ch = pick(CHAINS);
    return { type: 'build', prompt: 'Rakd sorba a táplálékláncot! Kezdd azzal, akit megesznek.', answer: ch, tiles: shuffle(ch), explain: ch.join(' → '), hint: 'A tápláléklánc egy növénnyel kezdődik. Utána az jön, aki megeszi, aztán az, aki őt eszi meg.' };
  },
  body(L) {
    if (L === 1) { const [e, s] = pick([['szem', 'látás'], ['fül', 'hallás'], ['orr', 'szaglás'], ['nyelv', 'ízlelés'], ['bőr', 'tapintás']]); const em = { szem: '👁️', 'fül': '👂', orr: '👃', nyelv: '👅', 'bőr': '✋' }[e]; return mcq(`Mire való ez az érzékszerv: <b>${e}</b>?`, s, ['látás', 'hallás', 'szaglás', 'ízlelés', 'tapintás'].filter(x => x !== s).sort(() => Math.random() - .5).slice(0, 3), { visual: `<div class="big-emoji">${em}</div>`, fmt: v => v, hint: 'Öt érzékszervünk van: szem, fül, orr, nyelv, bőr.' }); }
    const [q, a, w] = pick([['Melyik szervünk pumpálja a vért?', 'a szív', ['a tüdő', 'a gyomor', 'az agy']], ['Melyik szervünkkel lélegzünk?', 'a tüdő', ['a szív', 'a máj', 'a gyomor']], ['Hol kezdődik az étel megemésztése, miután lenyeltük?', 'a gyomorban', ['a tüdőben', 'a szívben', 'az agyban']], ['Melyik szervünk irányítja a testünket, és gondolkodunk vele?', 'az agy', ['a szív', 'a gyomor', 'a tüdő']], ['Mi tartja a testünket, és védi a belső szerveket?', 'a csontváz', ['a bőr', 'a haj', 'a szív']], ['Mi köti össze a csontokat, hogy hajlítani tudjuk őket?', 'az ízületek', ['a fogak', 'a körmök', 'a tüdő']]]);
    return mcq(q, a, w, { fmt: v => v, hint: 'Szív: vérkeringés. Tüdő: légzés. Gyomor: emésztés. Agy: irányítás, gondolkodás. Csontok, izmok, ízületek: mozgás.' });
  },
  health(L) {
    if (L === 1) {
      const [q, a, w] = pick([['Melyik egészséges szokás?', 'Minden nap zöldséget és gyümölcsöt eszem.', ['Sok cukros üdítőt iszom.', 'Késő éjszakáig tévézek.', 'Reggeli nélkül megyek iskolába.']], ['Melyik egészséges szokás?', 'Minden nap mozgok a szabadban.', ['Egész délután a telefont nyomkodom.', 'Sok chipset eszem.', 'Nem mosok kezet evés előtt.']], ['Mit tegyél, ha tüsszentesz?', 'Zsebkendőbe vagy a könyökhajlatomba tüsszentek.', ['A tenyerembe tüsszentek, aztán kezet fogok.', 'Mások felé fordulok.', 'Semmit, ez nem számít.']], ['Mikor kell kezet mosni?', 'Evés előtt és WC-használat után.', ['Csak hetente egyszer.', 'Csak ha látszik a kosz.', 'Soha.']]]);
      return mcq(q, a, w, { fmt: v => v, hint: 'Egészséges: változatos étrend, sok mozgás, elég alvás, tisztálkodás.' });
    }
    if (L === 2) {
      const [q, a, w] = pick([['Mi a mentők telefonszáma?', '104', ['105', '107', '108']], ['Mi a tűzoltók telefonszáma?', '105', ['104', '107', '106']], ['Mi a rendőrség telefonszáma?', '107', ['104', '105', '103']], ['Melyik az általános segélyhívó szám, amelyet bármilyen vészhelyzetben hívhatsz?', '112', ['104', '105', '107']]]);
      return mcq(q, a, w, { fmt: v => v, hint: 'Mentők: 104. Tűzoltók: 105. Rendőrség: 107. Általános segélyhívó: 112.' });
    }
    const [q, a, w] = pick([['Körülbelül mennyi az egészséges ember testhőmérséklete?', '36,5 °C', ['33 °C', '39 °C', '41 °C']], ['Mivel mérjük a lázat?', 'lázmérővel', ['mérleggel', 'vonalzóval', 'órával']], ['Mire jó a védőoltás?', 'Megvéd bizonyos betegségektől.', ['Gyorsabban nő tőle a hajunk.', 'Elmulasztja a fogfájást.', 'Erősebbek lesznek az izmaink.']], ['Melyik a nátha jellemző tünete?', 'orrfolyás, tüsszögés', ['kék folt a térden', 'fogfájás', 'hajhullás']], ['Milyen betegségnél jelennek meg viszkető pöttyök az egész testen?', 'bárányhimlő', ['nátha', 'fogszuvasodás', 'napszúrás']]]);
    return mcq(q, a, w, { fmt: v => v, hint: 'Az egészséges testhőmérséklet 36–37 °C. Ennél magasabb: láz. A védőoltás felkészíti a szervezetet egy betegség ellen.' });
  },
  compass(L) {
    if (L < 3) { const i = L === 1 ? pick([0, 2, 4, 6]) : pick([1, 3, 5, 7]); return mcq('Merre mutat a piros nyíl?', DIRS[i], shuffle(DIRS.filter(x => x !== DIRS[i] && (L === 1 ? DIRS.indexOf(x) % 2 === 0 : true))).slice(0, 3), { visual: compass(i, [0]), fmt: v => v, hint: 'Fent van az észak (É), lent a dél (D), jobbra a kelet (K), balra a nyugat (Ny). A mellékvilágtájak kettő között: északkelet, délkelet, délnyugat, északnyugat.' }); }
    if (Math.random() < .5) {
      const i = ri(0, 7), turn = pick([['jobbra', 2], ['balra', -2], ['hátra', 4]]), j = (i + turn[1] + 8) % 8;
      return mcq(`${cap(DIRS[i])} felé nézel. Ha ${turn[0]} fordulsz, merre nézel?`, DIRS[j], shuffle(DIRS.filter(x => x !== DIRS[j])).slice(0, 3), { visual: compass(null, [0, 2, 4, 6]), fmt: v => v, hint: 'Ha észak felé nézel, jobb kezed felől van a kelet, bal kezed felől a nyugat, mögötted a dél.' });
    }
    const [city, d] = pick([['Szeged', 'délkelet'], ['Pécs', 'délnyugat'], ['Miskolc', 'északkelet'], ['Sopron', 'nyugat'], ['Debrecen', 'kelet'], ['Eger', 'északkelet'], ['Kecskemét', 'délkelet'], ['Szombathely', 'nyugat'], ['Nyíregyháza', 'északkelet'], ['Zalaegerszeg', 'délnyugat'], ['Kaposvár', 'délnyugat'], ['Békéscsaba', 'délkelet']]);
    return mcq(`Budapesttől milyen irányban van ${city}?`, d, shuffle(farDirs(d)).slice(0, 3), { fmt: v => v, hint: 'Gondolj Magyarország térképére: Budapest középen, kicsit feljebb. Fent az észak, jobbra a kelet.' });
  },
  landform(L) {
    if (L === 1) {
      const [q, a] = pick([['Hogy hívjuk a nagy, sík, alacsony területet?', 'síkság'], ['Hogy hívjuk az egymás melletti dombok csoportját?', 'dombság'], ['Hogy hívjuk az egymás melletti hegyek csoportját?', 'hegység'], ['Hogy hívjuk a két hegy vagy domb közötti mélyedést?', 'völgy'], ['Hogy hívjuk a kis, keskeny folyóvizet?', 'patak'], ['Hogy hívjuk a patakoknál sokkal nagyobb, széles, sok vizet szállító vízfolyást?', 'folyó']]);
      return mcq(q, a, shuffle(['síkság', 'dombság', 'hegység', 'völgy', 'patak', 'folyó', 'tó'].filter(x => x !== a)).slice(0, 3), { fmt: v => v, hint: 'Felszínformák: síkság, domb, dombság, hegy, hegység, völgy. Vizek: forrás, patak, folyó, tó.' });
    }
    if (L === 2) { const flow = Math.random() < .5, a = pick(flow ? ['patak', 'csermely', 'csatorna'] : ['tó', 'mocsár', 'halastó']); return mcq(`Melyik ${flow ? 'folyóvíz' : 'állóvíz'}?`, a, shuffle(flow ? ['tó', 'mocsár', 'halastó'] : ['patak', 'csermely', 'csatorna']).slice(0, 2), { fmt: v => v, hint: 'A folyóvíz mozog, folyik egy irányba (patak, folyó). Az állóvíz egy helyben marad (tó, mocsár).' }); }
    const [q, a, w] = pick([['Mi hazánk legmagasabb pontja?', 'a Kékes', ['a Gellért-hegy', 'a Mecsek', 'a Badacsony']], ['Melyik hazánk leghosszabb folyója (az országon belül mért hossz alapján)?', 'a Tisza', ['a Duna', 'a Rába', 'a Dráva']], ['Melyik Közép-Európa legnagyobb tava?', 'a Balaton', ['a Velencei-tó', 'a Fertő tó', 'a Tisza-tó']], ['Melyik folyó szeli ketté Budapestet?', 'a Duna', ['a Tisza', 'a Rába', 'a Zagyva']], ['Melyik hazánk legnagyobb nagytája?', 'az Alföld', ['a Kisalföld', 'az Északi-középhegység', 'a Dunántúli-dombvidék']], ['Melyik hegységben van a Kékes?', 'a Mátrában', ['a Bükkben', 'a Mecsekben', 'a Bakonyban']]]);
    return mcq(q, a, w, { fmt: v => v, hint: 'Kékes: 1014 m, a Mátrában. A Tisza a leghosszabb folyónk az országon belül, a Balaton a legnagyobb tavunk.' });
  },
  regions(L) {
    const R = ['Alföld', 'Kisalföld', 'Alpokalja', 'Dunántúli-dombvidék', 'Dunántúli-középhegység', 'Északi-középhegység'];
    const PL = [['Hortobágy', 'Alföld'], ['Nyírség', 'Alföld'], ['Duna–Tisza köze', 'Alföld'], ['Szigetköz', 'Kisalföld'], ['Hanság', 'Kisalföld'], ['Kőszegi-hegység', 'Alpokalja'], ['Göcsej', 'Alpokalja'],
      ['Mecsek', 'Dunántúli-dombvidék'], ['Tolnai-dombság', 'Dunántúli-dombvidék'], ['Bakony', 'Dunántúli-középhegység'], ['Vértes', 'Dunántúli-középhegység'], ['Pilis', 'Dunántúli-középhegység'], ['Mátra', 'Északi-középhegység'], ['Bükk', 'Északi-középhegység'], ['Börzsöny', 'Északi-középhegység'], ['Zemplén', 'Északi-középhegység']];
    if (L === 1) {
      const [q, a] = pick([['Melyik hazánk legnagyobb és legalacsonyabban fekvő nagytája?', 'Alföld'], ['Melyik nagytájon van hazánk legmagasabb pontja, a Kékes?', 'Északi-középhegység'], ['Melyik nagytáj fekszik az ország északnyugati sarkában, a Duna mentén?', 'Kisalföld'], ['Melyik nagytáj húzódik az ország nyugati határa mentén, az Alpok lábánál?', 'Alpokalja'], ['Melyik nagytáj hegyei húzódnak a Balatontól északra?', 'Dunántúli-középhegység']]);
      return mcq(q, a, shuffle(R.filter(x => x !== a)).slice(0, 3), { fmt: v => v, hint: 'Hazánk hat nagytája: Alföld, Kisalföld, Alpokalja (más néven Alpokalja), Dunántúli-dombvidék, Dunántúli-középhegység, Északi-középhegység.' });
    }
    if (L === 2) { const [p, a] = pick(PL); return mcq(`Melyik nagytájhoz tartozik: <b>${p}</b>?`, a, shuffle(R.filter(x => x !== a)).slice(0, 3), { fmt: v => v, hint: 'Az Alföld és a Kisalföld síkság. A Dunántúli- és az Északi-középhegység hegyei: Bakony, Vértes, Pilis, illetve Mátra, Bükk, Börzsöny, Zemplén. A Mecsek a Dunántúli-dombvidékban van.' }); }
    const reg = pick(['Dunántúli-középhegység', 'Északi-középhegység', 'Alföld']), a = pick(PL.filter(x => x[1] === reg))[0], wr = shuffle(PL.filter(x => x[1] !== reg)).slice(0, 3).map(x => x[0]);
    return mcq(`Melyik tartozik ide: <b>${reg}</b>?`, a, wr, { fmt: v => v, hint: 'Északi-középhegység: Börzsöny, Mátra, Bükk, Zemplén. Dunántúli-középhegység: Bakony, Vértes, Pilis. Alföld: Hortobágy, Nyírség, Duna–Tisza köze.' });
  },
  country(L) {
    const NB = ['Ausztria', 'Szlovákia', 'Ukrajna', 'Románia', 'Szerbia', 'Horvátország', 'Szlovénia'];
    if (L === 1) { const odd = pick(['Lengyelország', 'Csehország', 'Németország', 'Olaszország', 'Bulgária']); return mcq('Melyik ország NEM szomszédos Magyarországgal?', odd, shuffle(NB).slice(0, 3), { fmt: v => v, hint: 'Hazánknak hét szomszédja van: Ausztria, Szlovákia, Ukrajna, Románia, Szerbia, Horvátország, Szlovénia.' }); }
    if (L === 2) { const [c, d] = pick([['Ausztria', 'nyugat'], ['Szlovákia', 'észak'], ['Ukrajna', 'északkelet'], ['Románia', 'kelet'], ['Szerbia', 'dél'], ['Horvátország', 'délnyugat']]); return mcq(`Magyarországtól milyen irányban van ${c}?`, d, shuffle(farDirs(d)).slice(0, 3), { fmt: v => v, hint: 'Nyugaton Ausztria, északon Szlovákia, északkeleten Ukrajna, keleten Románia, délen Szerbia, délnyugaton Horvátország és Szlovénia.' }); }
    const MS = [['Bács-Kiskun', 'Kecskemét'], ['Baranya', 'Pécs'], ['Békés', 'Békéscsaba'], ['Borsod-Abaúj-Zemplén', 'Miskolc'], ['Csongrád-Csanád', 'Szeged'], ['Fejér', 'Székesfehérvár'], ['Győr-Moson-Sopron', 'Győr'], ['Hajdú-Bihar', 'Debrecen'], ['Heves', 'Eger'], ['Jász-Nagykun-Szolnok', 'Szolnok'], ['Komárom-Esztergom', 'Tatabánya'], ['Nógrád', 'Salgótarján'], ['Pest', 'Budapest'], ['Somogy', 'Kaposvár'], ['Szabolcs-Szatmár-Bereg', 'Nyíregyháza'], ['Tolna', 'Szekszárd'], ['Vas', 'Szombathely'], ['Veszprém', 'Veszprém'], ['Zala', 'Zalaegerszeg']];
    const [m, sz] = pick(MS.filter(([m, sz]) => !m.includes(sz) && m !== 'Pest'));
    return mcq(`Mi a székhelye ennek a megyének: <b>${m}</b>?`, sz, shuffle(MS.filter(x => x[1] !== sz)).slice(0, 3).map(x => x[1]), { fmt: v => v, hint: 'Magyarországnak 19 megyéje van, mindegyiknek van székhelye. Pest megye székhelye Budapest, a főváros.' });
  }
};

/* ---------- interactive variants (sort, label, set, riddle) ---------- */
function bodySvg() {
  let s = `<circle cx="110" cy="52" r="40" fill="#f3c9a5" stroke="#1d2742" stroke-width="2.5"/>`;
  s += `<path d="M84 46 C84 26 136 24 136 46 C138 60 84 62 84 46Z" fill="#f4a6c1" stroke="#c2255c" stroke-width="2"/><path d="M96 38 q6 6 0 12 M110 32 q-6 8 0 16 M124 38 q-6 6 0 12" fill="none" stroke="#c2255c" stroke-width="1.5"/>`;
  s += `<rect x="99" y="88" width="22" height="18" fill="#f3c9a5" stroke="#1d2742" stroke-width="2.5"/>`;
  s += `<rect x="45" y="100" width="130" height="192" rx="44" fill="#f3c9a5" stroke="#1d2742" stroke-width="2.5"/>`;
  s += `<ellipse cx="86" cy="158" rx="22" ry="36" fill="#ffc9c9" stroke="#e03131" stroke-width="2"/><ellipse cx="134" cy="158" rx="22" ry="36" fill="#ffc9c9" stroke="#e03131" stroke-width="2"/>`;
  s += `<path d="M118 172 c-7 -9 -20 -2 -14 8 l14 14 l14 -14 c6 -10 -7 -17 -14 -8z" fill="#e03131" stroke="#a51111" stroke-width="1.5"/>`;
  s += `<path d="M120 214 c18 -6 30 8 22 24 c-6 12 -24 14 -34 6 c-6 -6 -2 -14 6 -14 c8 0 10 -8 6 -16z" fill="#f2b48a" stroke="#c46a2c" stroke-width="2"/>`;
  return svg(220, 300, s, 'bodyfig');
}
const SORTS = {
  state: L => sortQ('Válogasd szét halmazállapot szerint!', { 'szilárd': ['jég', 'kő', 'vaj', 'fa', 'homok', 'vas', 'üveg'], 'folyékony': ['víz', 'tej', 'olaj', 'méz', 'szörp', 'tea'], 'légnemű': ['levegő', 'vízgőz', 'füst'] }, L === 3 ? 3 : 2, { hint: 'Szilárd: megtartja az alakját. Folyékony: folyik. Légnemű: kitölti a teret.' }),
  animal: L => { const g = shuffle(Object.keys(ANIMALS)).slice(0, 3), src = {}; g.forEach(k => src[k] = ANIMALS[k].filter(a => L === 3 || !TRICKY.includes(a)).map(a => [a, EMO[a]])); return sortQ('Válogasd szét az állatokat csoportjuk szerint!', src, 2, { hint: 'Emlős: szőr, szoptat. Madár: toll. Hal: kopoltyú. Kétéltű: csupasz bőr. Hüllő: pikkely. Rovar: 6 láb.' }); },
  light: L => sortQ('Természetes vagy mesterséges fényforrás?', { 'természetes': ['a Nap', 'a villám', 'a csillagok', 'a szentjánosbogár'], 'mesterséges': ['zseblámpa', 'villanykörte', 'gyertya', 'utcai lámpa'] }, 3, { hint: 'A természetes fényforrás magától világít. A mesterségeset az ember készítette.' }),
  burn: L => sortQ('Mi ég, és mi nem?', { 'éghető': ['fa', 'papír', 'szén', 'gyertyaviasz', 'száraz levél', 'fenyőtoboz'], 'éghetetlen': ['kő', 'vas', 'üveg', 'homok', 'víz', 'tégla'] }, 3, { hint: 'Ami meggyullad és elég, az éghető.' }),
  habitat: L => sortQ('Hol élnek? Válogasd szét!', Object.fromEntries(Object.entries(HABITAT).map(([k, v]) => [k, v.map(a => [a, EMO[a]])])), 2, { hint: 'Erdő: fák között. Mező: füves, nyílt terület. Víz, vízpart: tó, folyó és partja.' }),
  health: L => sortQ('Egészséges vagy egészségtelen szokás?', { 'egészséges': ['zöldséget eszem', 'sokat mozgok a szabadban', 'eleget alszom', 'kezet mosok evés előtt', 'vizet iszom'], 'egészségtelen': ['sok cukros üdítőt iszom', 'késő éjjelig tévézek', 'nem reggelizem', 'egész nap ülök', 'nem mosok fogat'] }, 3, { hint: 'Ami jót tesz a testednek, az egészséges szokás.' }),
  water: L => sortQ('Állóvíz vagy folyóvíz?', { 'állóvíz': ['tó', 'mocsár', 'halastó', 'Balaton'], 'folyóvíz': ['patak', 'folyó', 'Duna', 'Tisza'] }, 3, { hint: 'Az állóvíz egy helyben marad, a folyóvíz egy irányba folyik.' }),
  edible: L => sortQ('Melyik részét esszük?', { 'gyökerét': ['répa', 'retek', 'cékla', 'petrezselyemgyökér'], 'levelét': ['saláta', 'káposzta', 'spenót', 'sóska'], 'termését': ['alma', 'paradicsom', 'paprika', 'uborka', 'szilva'] }, 2, { hint: 'A gyökér a földben nő, a levél a száron, a termés a virágból fejlődik.' }),
  move: L => sortQ('Helyváltoztató vagy helyzetváltoztató mozgás?', { 'helyváltoztató': ['futás', 'úszás', 'séta', 'kerékpározás'], 'helyzetváltoztató': ['guggolás', 'hajolás', 'karkörzés', 'bólintás'] }, 3, { hint: 'Helyváltoztató: máshová kerülsz. Helyzetváltoztató: helyben maradsz.' }),
  weather: L => sortQ('Csapadék vagy nem csapadék?', { 'csapadék': ['eső', 'hó', 'jégeső', 'dér', 'harmat'], 'nem csapadék': ['szél', 'napsütés', 'villám', 'felhő'] }, 3, { hint: 'Csapadék a levegőből lehulló vagy kicsapódó víz.' })
};
const LABELS = {
  plant: () => labelQ('Címkézd fel a növény részeit!', plantSvg(null), [{ name: 'virág', x: 45.5, y: 16 }, { name: 'levél', x: 64, y: 40 }, { name: 'szár', x: 45.5, y: 60 }, { name: 'gyökér', x: 45.5, y: 86 }], { hint: 'Alulról felfelé: gyökér, szár, levél, virág.' }),
  body: () => labelQ('Címkézd fel a szerveket!', bodySvg(), [{ name: 'agy', x: 50, y: 15 }, { name: 'tüdő', x: 39, y: 50 }, { name: 'szív', x: 54, y: 61 }, { name: 'gyomor', x: 60, y: 77 }], { hint: 'Az agy a fejben van. A mellkasban a két tüdő és köztük a szív. Lejjebb, a hasban a gyomor.' }),
  compass4: () => labelQ('Írd be a fővilágtájakat!', compass(null, []), [{ name: 'észak', x: 50, y: 25 }, { name: 'kelet', x: 75, y: 50 }, { name: 'dél', x: 50, y: 75 }, { name: 'nyugat', x: 25, y: 50 }], { hint: 'Fent az észak, lent a dél, jobbra a kelet, balra a nyugat.' }),
  compassX: () => labelQ('Írd be a mellékvilágtájakat! (Az észak fent van.)', compass(null, [0]), [{ name: 'északkelet', x: 70, y: 31 }, { name: 'délkelet', x: 70, y: 69 }, { name: 'délnyugat', x: 30, y: 69 }, { name: 'északnyugat', x: 30, y: 31 }], { hint: 'A mellékvilágtájak két fővilágtáj között vannak: északkelet az észak és a kelet között.' })
};
const thermoSet = L => { const t = L === 1 ? ri(0, 6) * 5 : L === 2 ? ri(0, 30) : ri(-10, -1); return { type: 'set', kind: 'thermo', prompt: `Állítsd be a hőmérőt erre: <b>${String(t).replace('-', '−')} °C</b>`, answer: t, start: t === 10 ? 0 : 10, min: -10, max: 30, answerText: `${String(t).replace('-', '−')} °C`, hint: 'A hosszú vonalak 10 fokonként, a közepesek 5 fokonként vannak. 0 alatt mínusz fokok vannak.' }; };
const compassSet = L => { const i = L === 1 ? pick([0, 2, 4, 6]) : pick([1, 3, 5, 7]); return { type: 'set', kind: 'compass', prompt: `Fordítsd a nyilat erre: <b>${DIRS[i]}</b>`, answer: i, start: (i + 3) % 8, answerText: DIRS[i], hint: 'Fent az észak, lent a dél, jobbra a kelet, balra a nyugat. A mellékvilágtájak kettő között vannak.' }; };
const RIDDLES = [
  ['állat', ['Hat lábam van, és tudok repülni.', 'Virágról virágra szállok.', 'A kaptárban lakom a társaimmal.', 'Mézet készítek.'], 'méh', ['katica', 'lepke', 'hangya']],
  ['állat', ['Emlős vagyok, éjszaka járok élelem után.', 'Bogarakat, csigákat, gilisztákat eszem.', 'Télen téli álmot alszom.', 'A hátamon sok hegyes tüske van.'], 'sün', ['mókus', 'vakond', 'nyúl']],
  ['állat', ['Madár vagyok, ősszel délre költözöm.', 'Hosszú a lábam és a csőröm.', 'Békát és egeret is eszem.', 'Gyakran villanyoszlop tetején fészkelek.'], 'gólya', ['gém', 'hattyú', 'sas']],
  ['állat', ['A bőröm csupasz és nedves.', 'Ebihalként kezdtem az életemet a vízben.', 'Hosszú, ragadós nyelvemmel kapom el a rovarokat.', 'Nagyokat ugrom, és brekegek.'], 'béka', ['gyík', 'gőte', 'teknős']],
  ['állat', ['Emlős vagyok, fákon élek.', 'Ügyesen ugrálok ágról ágra.', 'Ősszel diót és makkot rejtek el télire.', 'Hosszú, bozontos a farkam.'], 'mókus', ['nyest', 'sün', 'harkály']],
  ['állat', ['Madár vagyok, az erdőben élek.', 'Erős, hegyes csőröm van.', 'A fák kérge alól szedem ki a rovarokat.', 'Kopogással vájok odút a fába.'], 'harkály', ['bagoly', 'cinege', 'rigó']],
  ['állat', ['Emlős vagyok, de alig látok.', 'A föld alatt ásom a járataimat.', 'Gilisztákat és rovarlárvákat eszem.', 'Földkupacokat túrok a kertben.'], 'vakond', ['egér', 'sün', 'ürge']],
  ['állat', ['Rovar vagyok, hat lábam van.', 'A levéltetveket eszem, ezért a kertészek szeretnek.', 'A szárnyfedőm piros.', 'Fekete pöttyök vannak a hátamon.'], 'katica', ['méh', 'hangya', 'szöcske']],
  ['állat', ['Madár vagyok.', 'Éjszaka vadászom, nappal alszom.', 'A sötétben is jól látok, és a fejemet messzire hátra tudom fordítani.', 'Egereket fogok, és huhogok.'], 'bagoly', ['sas', 'gólya', 'harkály']],
  ['állat', ['A vízben élek.', 'Kopoltyúval lélegzem.', 'Pikkelyek borítanak, uszonyokkal úszom.', 'Halastavakban is tenyésztenek, karácsonykor sok családnál halászlé lesz belőlem.'], 'ponty', ['csuka', 'harcsa', 'cápa']],
  ['állat', ['Emlős vagyok, növényevő.', 'Háziállat vagyok, régen szekeret is húztam.', 'Patám és sörényem van.', 'Lépésben, ügetésben és vágtában is tudok haladni.'], 'ló', ['tehén', 'szamár', 'kecske']],
  ['állat', ['Háziállat vagyok, a mezőn legelek.', 'Kérődző vagyok.', 'Szarvam van.', 'Tejet adok, és bőgök.'], 'tehén', ['ló', 'kecske', 'juh']],
  ['növény', ['Magas növény vagyok, a mezőn termesztenek.', 'Nagy, sárga virágom van.', 'A virágom a Nap felé fordul.', 'A magomból olajat préselnek.'], 'napraforgó', ['kukorica', 'búza', 'pipacs']],
  ['növény', ['Fa vagyok, az erdőben élek.', 'Nagyon sok évig élhetek.', 'Karéjos a levelem.', 'A termésem a makk.'], 'tölgyfa', ['bükkfa', 'fenyőfa', 'nyírfa']],
  ['növény', ['Vadvirág vagyok, a mezőn és a búzaföldek szélén növök.', 'Vékony, szőrös a szárom.', 'A szirmaim vékonyak, mint a selyempapír.', 'Élénkpiros a virágom.'], 'pipacs', ['búzavirág', 'kamilla', 'napraforgó']],
  ['növény', ['Gyümölcsfa termése vagyok.', 'Ősszel érek meg.', 'Lehetek piros, sárga vagy zöld.', 'Belőlem készül a rétes és a pite, és ropogós vagyok.'], 'alma', ['körte', 'szilva', 'szőlő']],
  ['növény', ['Az erdőben, a nedves talajon élek.', 'Nem vagyok se növény, se állat.', 'Nincs zöld levelem, virágom sem.', 'Kalapom és tönköm van.'], 'gomba', ['páfrány', 'moha', 'tölgyfa']],
  ['test', ['A mellkasodban vagyok.', 'Egész életedben dolgozom, sosem pihenek.', 'Ha futsz, gyorsabban dobogok.', 'Én pumpálom a vért az egész testedbe.'], 'szív', ['tüdő', 'gyomor', 'agy']],
  ['test', ['A mellkasodban vagyok, ketten vagyunk.', 'Ha futsz, gyorsabban dolgozom.', 'Rajtam keresztül jut a levegő oxigénje a véredbe.', 'Velem lélegzel.'], 'tüdő', ['szív', 'máj', 'gyomor']],
  ['test', ['Érzékszerv vagyok.', 'Ketten vagyunk, az arcodon.', 'Pislogással védekezem a por ellen.', 'Velem látod a színeket.'], 'szem', ['fül', 'orr', 'nyelv']],
  ['test', ['Érzékszerv vagyok, ketten vagyunk.', 'A fejed két oldalán vagyok.', 'A túl hangos zene árthat nekem.', 'Velem hallod a hangokat.'], 'fül', ['szem', 'orr', 'bőr']],
  ['táj', ['Állóvíz vagyok a Dunántúlon.', 'Nyáron sokan fürdenek bennem.', 'Közép-Európa legnagyobb tava vagyok.', 'A partomon van Siófok és Tihany.'], 'Balaton', ['Velencei-tó', 'Fertő tó', 'Tisza-tó']],
  ['táj', ['Folyó vagyok.', 'Németországban erednek a forrásaim, és a Fekete-tengerbe ömlök.', 'Átfolyok Budapesten.', 'Európa második leghosszabb folyója vagyok.'], 'Duna', ['Tisza', 'Rába', 'Dráva']],
  ['táj', ['Folyó vagyok.', 'Ukrajnában, a Kárpátokban erednek a forrásaim.', 'Átszelem az Alföldet, Szeged mellett is elfolyok.', 'Az országon belül én vagyok hazánk leghosszabb folyója.'], 'Tisza', ['Duna', 'Körös', 'Maros']],
  ['táj', ['Hegycsúcs vagyok.', 'Az Északi-középhegységben vagyok.', 'A Mátrában emelkedem.', 'Magyarország legmagasabb pontja vagyok, 1014 méter magas.'], 'Kékes', ['Dobogókő', 'Istállós-kő', 'Írott-kő']],
  ['táj', ['Nagytáj vagyok.', 'Sík, alacsony vidék vagyok.', 'A Duna és a Tisza is átfolyik rajtam.', 'Hazánk legnagyobb nagytája vagyok, rajtam van a Hortobágy.'], 'Alföld', ['Kisalföld', 'Dunántúli-dombvidék', 'Északi-középhegység']],
  ['táj', ['Város vagyok.', 'A Duna két partján terülök el.', 'Hazánk legnagyobb városa vagyok.', 'Magyarország fővárosa vagyok.'], 'Budapest', ['Debrecen', 'Szeged', 'Győr']],
  ['jelenség', ['Az égen látsz, de nem vagyok felhő.', 'Eső után jelenhetek meg, ha közben süt a nap.', 'Ív alakú vagyok.', 'Sok színem van: piros, narancs, sárga, zöld, kék, lila.'], 'szivárvány', ['villám', 'dér', 'köd']],
  ['jelenség', ['Csapadék vagyok.', 'Télen hullok.', 'Apró jégkristályokból állok, fehér vagyok.', 'Ha sok esik belőlem, lehet szánkózni.'], 'hó', ['eső', 'jégeső', 'harmat']],
  ['jelenség', ['Szilárd halmazállapotú vagyok.', 'Ha melegítenek, elolvadok.', '0 fok alatt a vízből keletkezem.', 'Korcsolyázni lehet rajtam.'], 'jég', ['hó', 'vízgőz', 'üveg']]
];
const kiQ = L => { const cats = L === 1 ? ['állat', 'növény'] : L === 2 ? ['test', 'jelenség', 'állat'] : ['táj', 'táj2', 'növény', 'jelenség']; const [, clues, ans, wr] = pick(RIDDLES.filter(r => cats.includes(r[0]))); return riddleQ(clues, ans, wr); };
const mix = (base, alts, p) => L => { const a = alts(L); return a && Math.random() < p ? a() : base(L); };
K4.state = mix(K4.state, L => L === 1 ? () => SORTS.state(L) : L === 3 ? () => thermoSet(pick([1, 2, 3])) : null, .4);
K4.energy = mix(K4.energy, L => () => (L === 1 ? SORTS.light : L === 2 ? SORTS.burn : SORTS.move)(L), .4);
K4.plant = mix(K4.plant, L => L === 1 ? LABELS.plant : L === 3 ? () => SORTS.edible(L) : null, .45);
K4.animal = mix(K4.animal, L => L !== 2 ? () => SORTS.animal(L) : null, .35);
K4.habitat = mix(K4.habitat, L => L === 1 ? () => SORTS.habitat(L) : null, .4);
K4.body = mix(K4.body, L => L === 2 ? LABELS.body : null, .45);
K4.health = mix(K4.health, L => L === 1 ? () => SORTS.health(L) : null, .4);
K4.weather = mix(K4.weather, L => L === 3 ? () => SORTS.weather(L) : null, .4);
K4.compass = mix(K4.compass, L => L === 1 ? (Math.random() < .5 ? LABELS.compass4 : () => compassSet(1)) : L === 2 ? (Math.random() < .5 ? LABELS.compassX : () => compassSet(2)) : null, .45);
K4.landform = mix(K4.landform, L => L === 2 ? () => SORTS.water(L) : null, .4);
K4.lab = L => LAB_GENS[pick(Object.keys(LAB_GENS))](L);
K4.state = mix(K4.state, L => () => heatLab(L), .2);
K4.sorter = L => { const k = pick(Object.keys(SORTS)); return SORTS[k](L); };
K4.ki = kiQ;
/* ---------- maps: counties, neighbours, landscapes, Budapest's bridges ---------- */
const COUNTIES = Object.keys(MAPDATA.counties);
const BIG_COUNTIES = ['Pest', 'Baranya', 'Bács-Kiskun', 'Borsod-Abaúj-Zemplén', 'Hajdú-Bihar', 'Győr-Moson-Sopron', 'Csongrád-Csanád', 'Somogy', 'Zala', 'Vas', 'Békés', 'Szabolcs-Szatmár-Bereg'];
const SEATS = { 'Bács-Kiskun': 'Kecskemét', 'Baranya': 'Pécs', 'Békés': 'Békéscsaba', 'Borsod-Abaúj-Zemplén': 'Miskolc', 'Csongrád-Csanád': 'Szeged', 'Fejér': 'Székesfehérvár', 'Győr-Moson-Sopron': 'Győr', 'Hajdú-Bihar': 'Debrecen', 'Heves': 'Eger', 'Jász-Nagykun-Szolnok': 'Szolnok', 'Komárom-Esztergom': 'Tatabánya', 'Nógrád': 'Salgótarján', 'Somogy': 'Kaposvár', 'Szabolcs-Szatmár-Bereg': 'Nyíregyháza', 'Tolna': 'Szekszárd', 'Vas': 'Szombathely', 'Veszprém': 'Veszprém', 'Zala': 'Zalaegerszeg' };
const TOWNS = { 'Sopron': 'Győr-Moson-Sopron', 'Esztergom': 'Komárom-Esztergom', 'Gödöllő': 'Pest', 'Gyula': 'Békés', 'Hódmezővásárhely': 'Csongrád-Csanád', 'Kalocsa': 'Bács-Kiskun', 'Siófok': 'Somogy', 'Keszthely': 'Zala', 'Tihany': 'Veszprém', 'Tokaj': 'Borsod-Abaúj-Zemplén', 'Mohács': 'Baranya', 'Paks': 'Tolna', 'Kőszeg': 'Vas', 'Gyöngyös': 'Heves', 'Balassagyarmat': 'Nógrád', 'Jászberény': 'Jász-Nagykun-Szolnok', 'Mátészalka': 'Szabolcs-Szatmár-Bereg', 'Dunaújváros': 'Fejér', 'Pápa': 'Veszprém', 'Szentendre': 'Pest', 'Hajdúszoboszló': 'Hajdú-Bihar', 'Nagykanizsa': 'Zala' };
const mega = n => `<b>${n}</b> megye`;
const otherCounties = (c, k = 3, ex = []) => shuffle(COUNTIES.filter(x => x !== c && !ex.includes(x))).slice(0, k);
const countyTap = (c, extra = '') => mapQ(`Hol van ${mega(c)}? Koppints rá a térképen!${extra}`, c, { hint: `${c} megye székhelye ${SEATS[c] || 'Budapest'}. ${MAP_HINTS[c] || ''}`.trim(), speak: `Hol van ${c} megye? Koppints rá a térképen!` });
const MAP_HINTS = {
  'Pest': 'Budapestet öleli körül, az ország közepén.', 'Baranya': 'Az ország legdélebbi része, a Mecsek környéke.', 'Bács-Kiskun': 'A Duna és a Tisza között, délen; ez a legnagyobb megye.', 'Borsod-Abaúj-Zemplén': 'Északkeleten, Szlovákia mellett.',
  'Hajdú-Bihar': 'Keleten, Románia mellett; itt van a Hortobágy.', 'Győr-Moson-Sopron': 'Északnyugaton, Ausztria és Szlovákia mellett.', 'Csongrád-Csanád': 'Délen, a Tisza mentén, Szerbia mellett.', 'Somogy': 'A Balaton déli partja mentén.',
  'Zala': 'Délnyugaton, a Balaton nyugati csücskénél.', 'Vas': 'Nyugaton, Ausztria mellett.', 'Békés': 'Délkeleten, Románia mellett.', 'Szabolcs-Szatmár-Bereg': 'A legkeletebbi megye, Ukrajna és Románia mellett.',
  'Veszprém': 'A Balaton északi partja mentén.', 'Fejér': 'Budapesttől délnyugatra, itt a Velencei-tó.', 'Tolna': 'Délen, a Duna jobb partján.', 'Komárom-Esztergom': 'Északon, a Duna mentén, Szlovákia mellett.',
  'Nógrád': 'Északon, Szlovákia mellett, Pesttől északra.', 'Heves': 'Északon, itt a Mátra és a Kékes.', 'Jász-Nagykun-Szolnok': 'Az ország közepén, keletre, a Tisza mentén.'
};
const hlChoice = c => ({ type: 'choice', prompt: 'Melyik megye van kiemelve a térképen?', visual: mapRef({ hl: c }), answer: c, options: shuffle([c, ...otherCounties(c)]).map(v => ({ value: v, html: v })), answerText: c, hint: MAP_HINTS[c] });
const townQ = () => { const [t, c] = pick(Object.entries(TOWNS)); return mcq(`Melyik megyében van <b>${t}</b>?`, c, otherCounties(c), { fmt: v => v, hint: `${t} ${c} megyében van. ${MAP_HINTS[c] || ''}`.trim() }); };
const seatQ = () => { const [m, sz] = pick(Object.entries(SEATS).filter(([m, sz]) => !m.includes(sz))); return mcq(`Mi a székhelye ennek a megyének: <b>${m}</b>?`, sz, shuffle(Object.values(SEATS).filter(x => x !== sz)).slice(0, 3), { fmt: v => v, hint: 'A megyeszékhely általában a megye legnagyobb városa.' }); };
const seatTap = () => { const c = pick(Object.keys(SEATS)), t = SEATS[c]; const dots = shuffle([t, ...shuffle(Object.values(SEATS).filter(x => x !== t)).slice(0, 5)]); return mapQ(`Hol van <b>${t}</b>, ${c} megye székhelye? Koppints a pontra!`, t, { pick: 'dot', dots, hint: MAP_HINTS[c] }); };
K4.megyek = L => {
  const r = Math.random();
  if (L === 1) return r < .55 ? countyTap(pick(BIG_COUNTIES)) : r < .8 ? hlChoice(pick(BIG_COUNTIES)) : seatQ();
  if (L === 2) return r < .45 ? countyTap(pick(COUNTIES)) : r < .7 ? townQ() : r < .85 ? hlChoice(pick(COUNTIES)) : seatQ();
  if (r < .35) return seatTap();
  if (r < .65) { const [t, c] = pick(Object.entries(TOWNS)); return mapQ(`Melyik megyében van <b>${t}</b>? Koppints a megyére!`, c, { hint: MAP_HINTS[c] }); }
  return r < .85 ? townQ() : countyTap(pick(COUNTIES));
};

const DIR_NB = [['keletre', 'Románia'], ['északra', 'Szlovákia'], ['nyugatra', 'Ausztria'], ['délre', 'Szerbia'], ['északkeletre', 'Ukrajna']];
const NB_HINT = 'Nyugaton Ausztria, északon Szlovákia, északkeleten Ukrajna, keleten Románia, délen Szerbia, délnyugaton Horvátország és Szlovénia.';
const SIGHTS = {
  'Kékes': 'a Kékes, hazánk legmagasabb pontja', 'Tihany': 'Tihany, a Balaton félszigete', 'Tokaj': 'Tokaj, a híres borvidék központja', 'Aggtelek': 'Aggtelek, a Baradla-barlang', 'Hortobágy': 'a Hortobágy, az első nemzeti parkunk',
  'Esztergom': 'Esztergom, a bazilika városa', 'Visegrád': 'Visegrád vára a Duna-kanyarban', 'Hollókő': 'Hollókő, a palóc falu', 'Kőszeg': 'Kőszeg, az Alpokalja kisvárosa', 'Pannonhalma': 'Pannonhalma, a bencés főapátság',
  'Bugac': 'Bugac, a kiskunsági puszta', 'Badacsony': 'a Badacsony, a tanúhegy a Balaton partján', 'Villány': 'Villány, a déli borvidék', 'Ópusztaszer': 'Ópusztaszer, a Feszty-körkép', 'Őriszentpéter': 'Őriszentpéter, az Őrség központja'
};
const sightTap = () => { const s = pick(Object.keys(SIGHTS)); const near = Object.keys(SIGHTS).filter(x => x !== s && Math.hypot(MAPDATA.places[x][0] - MAPDATA.places[s][0], MAPDATA.places[x][1] - MAPDATA.places[s][1]) > 45);
  return mapQ(`Hol van ${SIGHTS[s]}? Koppints a pontra!`, s, { pick: 'dot', dots: shuffle([s, ...shuffle(near).slice(0, 4)]), hint: SIGHT_HINT[s] }); };
const SIGHT_HINT = { 'Kékes': 'A Mátrában, északon, Gyöngyös fölött.', 'Tihany': 'A Balaton északi partján, egy félszigeten.', 'Tokaj': 'Északkeleten, ahol a Bodrog a Tiszába ömlik.', 'Aggtelek': 'Egészen északon, a szlovák határ mellett.', 'Hortobágy': 'Keleten, Debrecentől nyugatra, az Alföldön.',
  'Esztergom': 'Északon, a Duna partján, a szlovák határon.', 'Visegrád': 'A Duna-kanyarban, Budapesttől északra.', 'Hollókő': 'Északon, Nógrád megyében.', 'Kőszeg': 'Nyugaton, az osztrák határ mellett.', 'Pannonhalma': 'Északnyugaton, Győr közelében.',
  'Bugac': 'Az Alföldön, Kecskemét közelében.', 'Badacsony': 'A Balaton északi partjának nyugati részén.', 'Villány': 'Egészen délen, Baranyában.', 'Ópusztaszer': 'Délen, Szeged közelében.', 'Őriszentpéter': 'Az ország délnyugati sarkában, a határ mellett.' };
K4.terkep = L => {
  const r = Math.random();
  if (L === 1) {
    if (r < .55) { const n = pick(NEIGHBOURS); return mapQ(`Hol van <b>${n}</b>? Koppints rá a térképen!`, n, { map: 'region', hint: NB_HINT, speak: `Hol van ${n}? Koppints rá a térképen!` }); }
    if (r < .8) { const n = pick(NEIGHBOURS); return { type: 'choice', prompt: 'Melyik szomszédos ország van kiemelve?', visual: mapRef({ hl: n }, true), answer: n, options: shuffle([n, ...shuffle(NEIGHBOURS.filter(x => x !== n)).slice(0, 3)]).map(v => ({ value: v, html: v })), answerText: n, hint: NB_HINT }; }
    return mcq('Hány szomszédos országa van Magyarországnak?', 7, [5, 6, 8], { hint: 'Számold meg: Ausztria, Szlovákia, Ukrajna, Románia, Szerbia, Horvátország, Szlovénia.' });
  }
  if (L === 2) return r < .6 ? sightTap() : r < .8 ? (() => { const [d, n] = pick(DIR_NB); return mapQ(`Koppints arra az országra, amelyik Magyarországtól <b>${d}</b> van!`, n, { map: 'region', hint: 'Az északi irány a térképen felfelé van, a keleti jobbra, a déli lefelé, a nyugati balra.' }); })() : hlChoice(pick(COUNTIES));
  if (r < .45) return sightTap();
  if (r < .7) { const n = pick(NEIGHBOURS); return { type: 'choice', prompt: 'Melyik ország van kiemelve? Mi a fővárosa?', visual: mapRef({ hl: n }, true), answer: CAPITALS[n], options: shuffle([CAPITALS[n], ...shuffle(NEIGHBOURS.filter(x => x !== n)).slice(0, 3).map(x => CAPITALS[x])]).map(v => ({ value: v, html: v })), answerText: `${n}, fővárosa ${CAPITALS[n]}`, hint: NB_HINT }; }
  if (r < .85) { const [d, n] = pick(DIR_NB); return mapQ(`Koppints arra az országra, amelyik Magyarországtól <b>${d}</b> van!`, n, { map: 'region', hint: 'Az északi irány a térképen felfelé van, a keleti jobbra, a déli lefelé, a nyugati balra.' }); }
  return mcq('Melyik folyó szeli ketté Budapestet és az egész országot észak–déli irányban?', 'Duna', ['Tisza', 'Dráva', 'Rába'], { fmt: v => v, hint: 'Európa második leghosszabb folyója.' });
};
const CAPITALS = { 'Ausztria': 'Bécs', 'Szlovákia': 'Pozsony', 'Ukrajna': 'Kijev', 'Románia': 'Bukarest', 'Szerbia': 'Belgrád', 'Horvátország': 'Zágráb', 'Szlovénia': 'Ljubljana' };

/* tájak és nevezetességek */
const TAJ_COUNTY = [['a Hortobágy', 'Hajdú-Bihar', ['Jász-Nagykun-Szolnok', 'Borsod-Abaúj-Zemplén']], ['Tokaj-Hegyalja', 'Borsod-Abaúj-Zemplén', []], ['az Aggteleki-karszt', 'Borsod-Abaúj-Zemplén', []], ['az Őrség', 'Vas', ['Zala']], ['Göcsej', 'Zala', ['Vas']],
  ['a Szigetköz', 'Győr-Moson-Sopron', []], ['a Nyírség', 'Szabolcs-Szatmár-Bereg', ['Hajdú-Bihar']], ['Bugac', 'Bács-Kiskun', []], ['a Jászság', 'Jász-Nagykun-Szolnok', ['Pest']], ['a Sárköz', 'Tolna', ['Baranya']], ['a Villányi-hegység', 'Baranya', []],
  ['a Tihanyi-félsziget', 'Veszprém', ['Somogy', 'Zala']], ['a Kékes', 'Heves', ['Nógrád']], ['Hollókő', 'Nógrád', []], ['Pannonhalma', 'Győr-Moson-Sopron', []], ['a Velencei-tó', 'Fejér', []], ['Visegrád', 'Pest', ['Komárom-Esztergom']], ['Ópusztaszer', 'Csongrád-Csanád', []], ['Kőszeg', 'Vas', []]];
const TAJ_FACTS = [
  [1, 'Melyik tájon legelnek szürkemarhák és rackajuhok a végtelen pusztán?', 'a Hortobágyon', ['az Őrségben', 'a Mecsekben', 'a Szigetközben'], 'Ez a táj az Alföldön van, Debrecen közelében.'],
  [1, 'Melyik hegységben van a Kékes, hazánk legmagasabb pontja?', 'a Mátrában', ['a Bükkben', 'a Mecsekben', 'a Börzsönyben'], 'Az Északi-középhegység egyik hegysége, Gyöngyös fölött.'],
  [1, 'Melyik tónak van a nagyobb része Ausztriában?', 'a Fertő tónak', ['a Balatonnak', 'a Velencei-tónak', 'a Tisza-tónak'], 'Sopron közelében fekszik, a nyugati határon.'],
  [1, 'Melyik hazánk legnagyobb mesterséges tava?', 'a Tisza-tó', ['a Balaton', 'a Velencei-tó', 'a Fertő tó'], 'Egy gát duzzasztotta fel egy folyó vizét. Melyik folyóról kapta a nevét?'],
  [1, 'Melyik félszigeten áll híres apátság, és virágzik nyáron a levendula a Balatonnál?', 'Tihany', ['Siófok', 'Keszthely', 'Badacsony'], 'A Balaton északi partján benyúlik a tóba.'],
  [1, 'Melyik városban áll hazánk legnagyobb temploma, a bazilika?', 'Esztergomban', ['Egerben', 'Pécsen', 'Debrecenben'], 'A Duna partján van, a szlovák határon.'],
  [1, 'Melyik város fekszik a Mecsek lábánál?', 'Pécs', ['Győr', 'Eger', 'Szeged'], 'A Dunántúl déli részén van, Baranya megye székhelye.'],
  [2, 'Hol van a Baradla-barlang, hazánk leghíresebb cseppkőbarlangja?', 'az Aggteleki-karsztban', ['a Mecsekben', 'a Mátrában', 'a Bakonyban'], 'Egészen északon, a szlovák határ mellett.'],
  [2, 'Melyik tájon készül a világhírű aszú bor?', 'Tokaj-Hegyalján', ['a Hortobágyon', 'az Őrségben', 'a Nyírségben'], 'Ott, ahol a Bodrog a Tiszába ömlik.'],
  [2, 'Mi a neve a Hortobágy híres, kilenc boltívű kőhídjának?', 'Kilenclyukú híd', ['Lánchíd', 'Margit híd', 'Megyeri híd'], 'A neve megmondja, hány „lyuka”, vagyis boltíve van.'],
  [2, 'Melyik volt hazánk első nemzeti parkja?', 'a Hortobágyi Nemzeti Park', ['a Bükki Nemzeti Park', 'az Őrségi Nemzeti Park', 'az Aggteleki Nemzeti Park'], '1973-ban alapították, a pusztát védi.'],
  [2, 'Melyik tájon van a Bugaci-puszta, ahol a csikósok lovasbemutatót tartanak?', 'a Kiskunságban', ['a Hajdúságban', 'a Nyírségben', 'a Jászságban'], 'A Duna és a Tisza között, Kecskemét közelében.'],
  [2, 'Hogy hívják a hazánk nyugati szélén, az Alpok lábánál fekvő tájat?', 'Alpokalja', ['Alföld', 'Nyírség', 'Mátra'], 'A neve elárulja: az Alpok „alja”, vagyis lába.'],
  [2, 'Melyik vár magasodik a Duna-kanyar fölött?', 'a visegrádi vár', ['az egri vár', 'a szigetvári vár', 'a budai vár'], 'Budapesttől északra, ahol a Duna dél felé fordul.'],
  [2, 'Melyik hegységben van a Szalajka-völgy és a Fátyol-vízesés?', 'a Bükkben', ['a Mátrában', 'a Mecsekben', 'a Börzsönyben'], 'Eger és Miskolc között emelkedik.'],
  [2, 'Melyik hazánk legnagyobb szigete, a Duna és a Mosoni-Duna között?', 'a Szigetköz', ['a Csepel-sziget', 'a Margit-sziget', 'a Szentendrei-sziget'], 'Győr közelében, a Kisalföldön van.'],
  [3, 'Hol van az Írott-kő, a Dunántúl legmagasabb pontja?', 'a Kőszegi-hegységben', ['a Mecsekben', 'a Bakonyban', 'a Mátrában'], 'Az Alpokalján, az osztrák határon.'],
  [3, 'Melyik két hegység tartozik az Alpokaljához?', 'a Soproni- és a Kőszegi-hegység', ['a Bükk és a Mátra', 'a Mecsek és a Villányi-hegység', 'a Pilis és a Börzsöny'], 'Mindkettő a nyugati határ mellett van, egy-egy városról kapta a nevét.'],
  [3, 'Mi az Alpokalja nagytáj másik neve?', 'Nyugat-magyarországi-peremvidék', ['Dunántúli-dombvidék', 'Kisalföld', 'Északi-középhegység'], 'Az ország nyugati peremén, szélén van, ezért peremvidéknek is hívják.'],
  [3, 'Hol látható a Feszty-körkép, amely a honfoglalást mutatja be?', 'Ópusztaszeren', ['Budapesten', 'Visegrádon', 'Esztergomban'], 'Csongrád-Csanád megyében, Szeged közelében van.'],
  [3, 'Hogy hívják a Duna menti ártéri erdőt Tolna megyében, ahol sok gímszarvas él?', 'Gemenc', ['Zselic', 'Bakony', 'Őrség'], 'A Duna–Dráva Nemzeti Parkhoz tartozik.'],
  [3, 'Melyik tájon van csillagpark, ahol különösen sötét és csillagos az éjszakai égbolt?', 'a Zselicben', ['a Hortobágyon', 'a Szigetközben', 'a Jászságban'], 'Somogy megyei erdős, dombos táj, Kaposvár közelében.'],
  [3, 'Mit őriz Hollókő, a Nógrád megyei kis falu?', 'a palócok hagyományait', ['a kunok hagyományait', 'a jászok hagyományait', 'a matyók hagyományait'], 'Északon, a Cserhátban élő népcsoport hagyományait.'],
  [3, 'Melyik nemzeti parkhoz tartozik a Baradla-barlang?', 'Aggteleki Nemzeti Park', ['Bükki Nemzeti Park', 'Duna–Ipoly Nemzeti Park', 'Őrségi Nemzeti Park'], 'A barlang abban a karsztban van, amelyről a park a nevét kapta.']
];
const NPARKS = ['Aggteleki', 'Balaton-felvidéki', 'Bükki', 'Duna–Dráva', 'Duna–Ipoly', 'Fertő–Hanság', 'Hortobágyi', 'Kiskunsági', 'Körös–Maros', 'Őrségi'];
const FAKE_NP = ['Mátrai', 'Mecseki', 'Velencei', 'Zalai', 'Pilisi'];
const npQ = () => { const f = pick(FAKE_NP); return mcq('Melyik <b>nem</b> nemzeti park? (Hazánkban 10 nemzeti park van.)', `${f} Nemzeti Park`, shuffle(NPARKS).slice(0, 3).map(x => `${x} Nemzeti Park`), { fmt: v => v, hint: 'A 10 nemzeti park: ' + NPARKS.join(', ') + '.' }); };
const TAJ_SORT = L => sortQ('Hegység, alföldi táj vagy tó? Válogasd szét!', { 'hegység': ['Bükk', 'Mátra', 'Mecsek', 'Börzsöny', 'Kőszegi-hegység', 'Zempléni-hegység'], 'alföldi táj': ['Hortobágy', 'Kiskunság', 'Nyírség', 'Hajdúság', 'Jászság'], 'tó': ['Balaton', 'Velencei-tó', 'Fertő tó', 'Tisza-tó'] }, 2, { hint: 'A hegység magas, hegyes. Az alföldi táj sík. A tó állóvíz.' });
const TAJ_RIDDLES = [
  ['táj2', ['Az Alföldön vagyok, Hajdú-Bihar megyében.', 'Végtelen füves puszta vagyok, szürkemarha és racka legel rajtam.', 'Rajtam áll a híres Kilenclyukú híd.', 'Hazánk első nemzeti parkja vagyok.'], 'Hortobágy', ['Kiskunság', 'Nyírség', 'Őrség']],
  ['táj2', ['A föld alatt vagyok, egészen északon.', 'Bennem a csepegő víz cseppköveket formált.', 'Egy részem Szlovákia alá is átnyúlik.', 'Hazánk leghíresebb cseppkőbarlangja vagyok, Aggteleknél.'], 'Baradla-barlang', ['Szemlő-hegyi-barlang', 'Tapolcai-tavasbarlang', 'Szent István-barlang']],
  ['táj2', ['Félsziget vagyok a Balatonban.', 'Híres apátság áll rajtam.', 'Nyáron lilán virágzik rajtam a levendula.', 'Ha a partomon kiáltasz, a visszhang válaszol.'], 'Tihany', ['Badacsony', 'Siófok', 'Keszthely']],
  ['táj2', ['Hazánk nyugati szélén vagyok, Ausztria mellett.', 'Az Alpok legkeletibb nyúlványai vagyunk.', 'Hozzám tartozik a Soproni- és a Kőszegi-hegység.', 'Rajtam van az Írott-kő, a Dunántúl legmagasabb pontja.'], 'Alpokalja', ['Bakony', 'Mecsek', 'Mátra']],
  ['táj2', ['Hazánk északkeleti részén vagyok.', 'Vulkanikus hegyoldalaimon szőlő terem.', 'Nálam ömlik a Bodrog a Tiszába.', 'Világhírű a borom, az aszú.'], 'Tokaj-Hegyalja', ['Badacsony', 'Villányi-hegység', 'Mátra']],
  ['táj2', ['A nyugati határ közelében, Vas megyében vagyok.', 'Erdős, dombos, csapadékos táj vagyok.', 'A falvaim szétszórt házcsoportjait szereknek hívják.', 'Saját nemzeti parkom is van, hazánk legfiatalabb nemzeti parkja.'], 'Őrség', ['Göcsej', 'Hanság', 'Sárköz']],
  ['táj2', ['A Kisalföldön vagyok, Győr közelében.', 'A Duna és a Mosoni-Duna között fekszem.', 'Rengeteg kis folyóág és ártéri erdő szabdal.', 'Hazánk legnagyobb szigete vagyok.'], 'Szigetköz', ['Csepel-sziget', 'Margit-sziget', 'Hanság']],
  ['táj2', ['A Tiszántúl északkeleti részén vagyok.', 'A talajom homokos.', 'Rengeteg alma terem rajtam.', 'A központom Nyíregyháza.'], 'Nyírség', ['Hajdúság', 'Jászság', 'Kiskunság']],
  ['táj2', ['Az Alföldön, a Duna és a Tisza között vagyok.', 'Homokbuckák és szikes tavak vannak rajtam.', 'Bugacon lovasbemutatót tartanak a csikósok.', 'Nevemet a kunokról kaptam.'], 'Kiskunság', ['Hortobágy', 'Nyírség', 'Jászság']],
  ['táj2', ['A Dunántúl déli részén emelkedem.', 'Baranya megyében vagyok.', 'A legmagasabb csúcsom a Zengő.', 'A lábamnál fekszik Pécs városa.'], 'Mecsek', ['Bakony', 'Villányi-hegység', 'Zselic']],
  ['táj2', ['Állóvíz vagyok Fejér megyében.', 'Budapest és Székesfehérvár között fekszem.', 'Sok nád nő bennem, nyáron fürdenek bennem.', 'Hazánk harmadik legnagyobb természetes tava vagyok.'], 'Velencei-tó', ['Balaton', 'Fertő tó', 'Tisza-tó']],
  ['táj2', ['Állóvíz vagyok az Alföldön.', 'Nem a természet hozott létre: egy gát duzzasztott fel.', 'Egy nagy folyó vize táplál, róla kaptam a nevem.', 'Hazánk legnagyobb mesterséges tava vagyok.'], 'Tisza-tó', ['Velencei-tó', 'Balaton', 'Fertő tó']],
  ['táj2', ['Állóvíz vagyok hazánk északnyugati szélén.', 'A nagyobb részem Ausztriában van.', 'Nádas, sekély tó vagyok, sok madár fészkel bennem.', 'Sopron közelében fekszem.'], 'Fertő tó', ['Velencei-tó', 'Balaton', 'Tisza-tó']],
  ['táj2', ['Itt a Duna nagy kanyart vesz, és dél felé fordul.', 'A Börzsöny és a Visegrádi-hegység között vagyok.', 'A partomon áll Visegrád vára.', 'Esztergom és Szentendre is a közelemben van.'], 'Duna-kanyar', ['Szigetköz', 'Csepel-sziget', 'Tokaj-Hegyalja']],
  ['táj2', ['Kis falu vagyok a Cserhátban, Nógrád megyében.', 'A palóc népcsoport hagyományait őrzöm.', 'Húsvétkor népviseletbe öltöznek a lakóim.', 'Világörökségi helyszín vagyok, váram is van.'], 'Hollókő', ['Visegrád', 'Tihany', 'Pannonhalma']],
  ['táj2', ['Dombon álló település vagyok Győr közelében.', 'Több mint ezer éve bencés szerzetesek élnek itt.', 'Híres főapátságom van.', 'Világörökségi helyszín vagyok.'], 'Pannonhalma', ['Tihany', 'Esztergom', 'Hollókő']]
];
RIDDLES.push(...TAJ_RIDDLES);
K4.tajak = L => {
  const r = Math.random();
  const fact = () => { const [, q, a, w, hn] = pick(TAJ_FACTS.filter(f => f[0] <= L && (L === 1 || f[0] >= L - 1))); return mcq(q, a, w, { fmt: v => v, hint: hn }); };
  const county = () => { const [t, c, ex] = pick(TAJ_COUNTY); return mcq(`Melyik megyében van ${t}?`, c, otherCounties(c, 3, ex), { fmt: v => v, hint: MAP_HINTS[c] }); };
  const rid = () => { const [, cl, a, w] = pick(TAJ_RIDDLES); return riddleQ(cl, a, w); };
  if (L === 1) return r < .5 ? fact() : r < .7 ? TAJ_SORT(L) : r < .85 ? sightTap() : rid();
  if (L === 2) return r < .35 ? fact() : r < .55 ? rid() : r < .75 ? county() : r < .9 ? sightTap() : npQ();
  return r < .3 ? fact() : r < .5 ? county() : r < .7 ? rid() : r < .85 ? npQ() : sightTap();
};

/* Budapest hídjai */
const BR_FACTS = [
  [1, 'Melyik folyón ívelnek át Budapest hídjai?', 'a Dunán', ['a Tiszán', 'a Balatonon', 'a Rábán'], 'Európa második leghosszabb folyója, Budapestet Budára és Pestre osztja.'],
  [1, 'Melyik volt az első állandó híd Buda és Pest között?', 'Lánchíd', ['Margit híd', 'Erzsébet híd', 'Szabadság híd'], 'Láncokon függ, és Széchenyi István építtette.'],
  [1, 'Melyik hidat őrzik kőoroszlánok a két hídfőnél?', 'Lánchíd', ['Szabadság híd', 'Petőfi híd', 'Árpád híd'], 'A legrégebbi budapesti híd.'],
  [1, 'Melyik híd közepéről lehet lesétálni a Margit-szigetre?', 'Margit híd', ['Lánchíd', 'Szabadság híd', 'Petőfi híd'], 'A híd neve ugyanaz, mint a szigeté.'],
  [1, 'Milyen színű a Szabadság híd?', 'zöld', ['fehér', 'piros', 'sárga'], 'Ugyanolyan színű, mint a fű.'],
  [1, 'Milyen színű az Erzsébet híd?', 'fehér', ['zöld', 'kék', 'fekete'], 'Olyan színű, mint a hó.'],
  [2, 'Kinek a kezdeményezésére épült meg a Lánchíd?', 'Széchenyi István', ['Kossuth Lajos', 'Petőfi Sándor', 'Deák Ferenc'], 'Őt „a legnagyobb magyarnak” is nevezik, a híd hivatalos neve is őt őrzi.'],
  [2, 'Melyik híd tetején ülnek bronz turulmadarak?', 'Szabadság híd', ['Lánchíd', 'Erzsébet híd', 'Megyeri híd'], 'A zöld színű híd, a Gellért-hegy lábánál.'],
  [2, 'Melyik hidat nevezték el egy királynéról, akit mindenki Sisinek hívott?', 'Erzsébet híd', ['Margit híd', 'Szabadság híd', 'Árpád híd'], 'A fehér híd.'],
  [2, 'Melyik híd kapta a nevét egy nagy magyar költőről?', 'Petőfi híd', ['Rákóczi híd', 'Árpád híd', 'Szabadság híd'], 'Ő írta a Nemzeti dalt.'],
  [2, 'Melyik a legészakibb budapesti Duna-híd, az M0-s körgyűrű része?', 'Megyeri híd', ['Árpád híd', 'Rákóczi híd', 'Margit híd'], 'A legújabb híd, 2008-ban adták át.'],
  [2, 'Mi történt 1944–45 telén Budapest összes Duna-hídjával?', 'a háborúban felrobbantották őket', ['elsodorta őket az árvíz', 'lebontották, mert elöregedtek', 'átfestették őket'], 'A második világháború vége felé történt; később újjáépítették őket.'],
  [3, 'Mi volt a Rákóczi híd régi neve?', 'Lágymányosi híd', ['Kossuth híd', 'Ferenc József híd', 'Horthy Miklós híd'], 'Arról a budai városrészről kapta, ahol a hídfője van.'],
  [3, 'Mi volt a Szabadság híd eredeti neve?', 'Ferenc József híd', ['Lágymányosi híd', 'Széchenyi híd', 'Mátyás király híd'], 'Az akkori királyról nevezték el, amikor 1896-ban átadták.'],
  [3, 'Milyen hídfajta a Megyeri híd?', 'ferdekábeles híd', ['lánchíd', 'kőhíd', 'fahíd'], 'A magas pilonokról ferdén lefutó kábelek tartják.'],
  [3, 'Melyik híd tör meg a közepén, a Margit-szigetnél?', 'Margit híd', ['Árpád híd', 'Petőfi híd', 'Erzsébet híd'], 'A Margit-sziget déli csücskénél ágazik le a sziget felé.'],
  [3, 'Mikor adták át a Lánchidat?', '1849-ben', ['1749-ben', '1896-ban', '1945-ben'], 'Közvetlenül az 1848–49-es szabadságharc után adták át.']
];
const BR_RIDDLES = [
  [['Budapesten vagyok.', 'Két kapuszerű kőpillérem van.', 'A két hídfőmnél kőoroszlánok őrködnek.', 'Én voltam az első állandó híd Buda és Pest között.'], 'Lánchíd', ['Margit híd', 'Erzsébet híd', 'Szabadság híd']],
  [['Budapest egyik hídja vagyok.', 'Fehér színű vagyok.', 'A háború után teljesen újjáépítettek, 1964-ben adtak át újra.', 'Egy királynéról, Sisiről neveztek el.'], 'Erzsébet híd', ['Szabadság híd', 'Lánchíd', 'Petőfi híd']],
  [['Budapest egyik hídja vagyok.', 'Zöld színű vagyok, a Gellért-hegy lábánál.', 'A tetőmön turulmadarak ülnek.', 'A honfoglalás ezeréves ünnepére, 1896-ban adtak át.'], 'Szabadság híd', ['Erzsébet híd', 'Margit híd', 'Lánchíd']],
  [['Budapest legészakibb Duna-hídja vagyok.', 'Az autópálya-körgyűrű, az M0 része vagyok.', 'Magas pilonokról ferde kábelek tartanak.', '2008-ban adtak át.'], 'Megyeri híd', ['Árpád híd', 'Rákóczi híd', 'Lánchíd']]
];
const brOrder = () => { const k = [...Array(8).keys()].sort(() => Math.random() - .5).slice(0, 4).sort((a, b) => a - b), ans = k.map(i => BRIDGES[i].n);
  return { type: 'build', prompt: 'Rakd sorba a hidakat északról délre, ahogy a Duna folyik! Koppints rájuk sorban.', answer: ans, tiles: shuffle(ans), visual: danubeSvg({}), explain: 'Északról délre: ' + BRIDGES.map(b => b.n).join(', ') + '.', hint: 'Északról délre: Megyeri, Árpád, Margit, Lánchíd, Erzsébet, Szabadság, Petőfi, Rákóczi.' }; };
const brLabel = () => { const starts = pick([[0, 2, 4, 6], [1, 3, 5, 7], [0, 2, 5, 7], [0, 3, 5, 7], [1, 3, 6, 0]]).sort((a, b) => a - b);
  return labelQ('Írd a hidak nevét a helyükre! (Az észak fent van.)', danubeSvg({}), starts.map(i => ({ name: BRIDGES[i].n, x: dcx(BRIDGES[i].y) / 260 * 100, y: BRIDGES[i].y / 340 * 100 })), { hint: 'Északról délre: Megyeri, Árpád, Margit, Lánchíd, Erzsébet, Szabadság, Petőfi, Rákóczi.' }); };
const brHl = L => { const i = L === 1 ? pick([2, 3, 4, 5]) : ri(0, 7), b = BRIDGES[i].n; const pool = L === 1 ? [2, 3, 4, 5] : [...Array(8).keys()];
  return { type: 'choice', prompt: 'Melyik híd van kiemelve? (Az észak fent van.)', visual: danubeSvg({ hl: i }), answer: b, options: shuffle([b, ...shuffle(pool.filter(x => x !== i)).slice(0, 3).map(x => BRIDGES[x].n)]).map(v => ({ value: v, html: v })), answerText: b, hint: 'Északról délre: Megyeri, Árpád, Margit, Lánchíd, Erzsébet, Szabadság, Petőfi, Rákóczi. A Margit híd a szigetnél, a Lánchíd a két kőpillérről ismerhető fel.' }; };
K4.hidak = L => {
  const r = Math.random(), fact = () => { const [, q, a, w, hn] = pick(BR_FACTS.filter(f => f[0] === L || (L > 1 && f[0] === L - 1 && Math.random() < .4))); return mcq(q, a, w, { fmt: v => v, hint: hn }); };
  if (L === 1) return r < .4 ? brHl(1) : fact();
  if (L === 2) return r < .3 ? brOrder() : r < .5 ? brHl(2) : r < .7 ? (() => { const [cl, a, w] = pick(BR_RIDDLES); return riddleQ(cl, a, w); })() : fact();
  return r < .35 ? brLabel() : r < .55 ? brOrder() : r < .7 ? (() => { const [cl, a, w] = pick(BR_RIDDLES); return riddleQ(cl, a, w); })() : fact();
};
/* ---------- more questions for the small topics, and three new topics ---------- */
// fact = [level, question, answer, wrong answers, hint]
const factQ = ([, q, a, w, hint]) => mcq(q, a, w, { fmt: v => v, hint });
const withFacts = (base, facts, p) => L => { const pool = facts.filter(f => f[0] === L); return pool.length && Math.random() < p ? factQ(pick(pool)) : base(L); };
const MORE = {
  measure: [
    [1, 'Mivel mérjük meg, milyen hosszú a ceruza?', 'vonalzóval', ['mérleggel', 'hőmérővel', 'órával'], 'Rövid dolgok hosszát vonalzóval mérjük.'],
    [1, 'Mivel mérjük a lázat?', 'lázmérővel', ['vonalzóval', 'mérleggel', 'mérőpohárral'], 'A láz a testhőmérséklet; ehhez külön hőmérő van.'],
    [1, 'Mivel mérjük az időt egy futóversenyen?', 'stopperórával', ['mérleggel', 'vonalzóval', 'hőmérővel'], 'Ez egy olyan óra, amelyet elindíthatsz és megállíthatsz.'],
    [1, 'Mivel mérjük, mennyi tej kell a palacsintához?', 'mérőpohárral', ['vonalzóval', 'hőmérővel', 'stopperórával'], 'A folyadék mennyiségét (űrtartalmát) mérjük vele.'],
    [1, 'Mivel mérjük meg, hány kiló a liszt?', 'konyhai mérleggel', ['mérőszalaggal', 'hőmérővel', 'stopperórával'], 'A tömeget mérleggel mérjük.'],
    [2, 'Mennyi 1 kg?', '100 dkg', ['10 dkg', '1000 dkg', '50 dkg'], '1 kg = 100 dkg, 1 dkg = 10 g.'],
    [2, 'Mennyi 1 liter?', '10 dl', ['100 dl', '5 dl', '1000 dl'], '1 l = 10 dl, 1 dl = 100 ml.'],
    [2, 'Mennyi 1 méter?', '100 cm', ['10 cm', '1000 cm', '60 cm'], '1 m = 10 dm = 100 cm.'],
    [2, 'Hány óra egy nap?', '24 óra', ['12 óra', '60 óra', '10 óra'], 'Egy nap 24 óra: ennyi idő alatt fordul meg a Föld.'],
    [2, 'Melyik a legnehezebb?', '1 kg kenyér', ['80 dkg liszt', '50 dkg alma', '10 dkg csoki'], 'Váltsd át: 1 kg = 100 dkg.'],
    [2, 'Melyik a leghosszabb?', '1 m', ['90 cm', '9 dm', '50 cm'], 'Váltsd át: 1 m = 100 cm, 9 dm = 90 cm.'],
    [2, 'Melyikbe fér több víz?', '2 literes üveg', ['15 dl-es kancsó', '5 dl-es pohár', '1 literes üveg'], 'Váltsd át: 1 l = 10 dl, tehát 2 l = 20 dl.']
  ],
  weather: [
    [1, 'Melyik évszakban esik leggyakrabban hó?', 'télen', ['nyáron', 'tavasszal', 'ősszel'], 'A hó akkor esik, amikor fagypont alatt van a hőmérséklet.'],
    [1, 'Melyik évszak követi a nyarat?', 'az ősz', ['a tél', 'a tavasz', 'újra a nyár'], 'Az évszakok sorrendje: tavasz, nyár, ősz, tél.'],
    [1, 'Melyik évszakban a leghosszabbak a nappalok?', 'nyáron', ['télen', 'ősszel', 'tavasszal'], 'Nyáron korán kel és későn nyugszik a Nap.'],
    [1, 'Mi a szél?', 'a levegő mozgása', ['a felhők színe', 'a lehulló víz', 'a Nap melege'], 'Amikor a levegő áramlik, azt szélnek érezzük.'],
    [1, 'Hogyan véded magad nyáron a tűző naptól?', 'sapkát veszek, és naptejet használok', ['kabátot veszek', 'nem iszom vizet', 'délben futok a napon'], 'A nap sugarai leégést és napszúrást okozhatnak.'],
    [1, 'Mit vegyél fel, ha esik az eső?', 'esőkabátot', ['fürdőruhát', 'papucsot', 'napszemüveget'], 'Olyan ruha kell, amin nem jut át a víz.'],
    [2, 'Mi a dér?', 'a talajra és a növényekre fagyott apró jégkristályok', ['hulló hópelyhek', 'nagy esőcseppek', 'a talajhoz közeli felhő'], 'Hideg, derült éjszakákon keletkezik, reggel fehérré teszi a füvet.'],
    [2, 'Mi a harmat?', 'a hűvös hajnalon a fűre kicsapódó vízcseppek', ['a jégeső olvadéka', 'a fák nedve', 'a köd neve télen'], 'A levegő párája lecsapódik a hideg fűszálakon.'],
    [2, 'Mi a köd?', 'a talaj közelében lebegő apró vízcseppek', ['a füst a kéményből', 'a hó, ami nem esik le', 'a szél porfelhője'], 'A köd olyan, mint egy felhő, ami leereszkedett a földre.'],
    [2, 'Mi jellemző a zivatarra?', 'villámlás, mennydörgés és heves eső', ['csendes, apró szitálás', 'havazás tavasszal', 'erős napsütés'], 'Nyáron, meleg időben gyakori.'],
    [2, 'Mi a jégeső?', 'jéggolyók hullanak az égből, főleg nyári zivatarban', ['a téli havazás másik neve', 'a fagyott tó felszíne', 'a jégcsap olvadása'], 'Nyáron is eshet, a zivatarfelhőben fagynak meg a cseppek.'],
    [3, 'Milyen az éghajlata hazánknak?', 'mérsékelt, négy évszakkal', ['trópusi, egész évben forró', 'sarkvidéki, egész évben hideg', 'sivatagi, alig esik eső'], 'Nálunk négy jól elkülönülő évszak van.'],
    [3, 'Mi a különbség az időjárás és az éghajlat között?', 'az időjárás a mostani állapot, az éghajlat sok év átlaga', ['nincs különbség', 'az időjárás csak télen van', 'az éghajlatot hőmérővel mérjük'], 'Az időjárás napról napra változik, az éghajlat egy terület jellemző, hosszú távú időjárása.'],
    [3, 'Miért látjuk előbb a villámot, mint halljuk a mennydörgést?', 'mert a fény gyorsabb, mint a hang', ['mert a hang gyorsabb', 'mert a villám hangtalan', 'mert a felhők elnyelik a hangot'], 'A fény szinte azonnal ideér, a hang lassabban halad.'],
    [3, 'Mit tegyél, ha a szabadban ér a zivatar?', 'ne állj magányos fa alá, keress épületet', ['állj a legmagasabb fa alá', 'menj fel a dombtetőre', 'fogd meg a fémkerítést'], 'A villám a magas, kiemelkedő pontokba csap.']
  ],
  health: [
    [1, 'Hányszor moss fogat naponta?', 'legalább kétszer', ['hetente egyszer', 'csak ünnepnapon', 'soha'], 'Reggel és este is moss fogat!'],
    [1, 'Mit igyál, ha szomjas vagy?', 'vizet', ['kólát', 'energiaitalt', 'nagyon cukros szörpöt'], 'A víz oltja legjobban a szomjat, és nincs benne cukor.'],
    [1, 'Melyik egészséges tízórai?', 'gyümölcs vagy teljes kiőrlésű szendvics', ['chips', 'csoki', 'cukorka'], 'Ami vitamint és tartós energiát ad, az egészséges.'],
    [1, 'Mit viselj biciklizéskor?', 'bukósisakot', ['papucsot', 'napszemüveget a fejem tetején', 'semmit sem kell'], 'A bukósisak eséskor megvédi a fejedet.'],
    [1, 'Mit tegyél, mielőtt átmész az úton?', 'megállok, és körülnézek balra, jobbra, majd újra balra', ['futva átrohanok', 'csak jobbra nézek', 'a telefonomat nézem'], 'Mindig a zebrán menj át, és nézz körül alaposan!'],
    [2, 'Körülbelül mennyit aludjon egy kisiskolás éjszaka?', 'körülbelül 10 órát', ['4 órát', '6 órát', '15 órát'], 'A pihent agy jobban tanul.'],
    [2, 'Mit tegyél, ha megégeted az ujjad?', 'hideg folyó víz alá tartom', ['bekenem vajjal', 'szorosan bekötöm', 'nem csinálok semmit'], 'A hideg víz lehűti az égett bőrt. Szólj egy felnőttnek is!'],
    [2, 'Mit tegyél, ha vérzik az orrod?', 'előrehajolok, és összeszorítom az orrom', ['hátrahajtom a fejem', 'lefekszem a hátamra', 'ugrálok'], 'Előre hajolj, hogy a vér ne folyjon le a torkodba.'],
    [2, 'Mit mondj, ha mentőt hívsz?', 'a nevemet, a pontos címet és hogy mi történt', ['csak azt, hogy baj van', 'a kedvenc színemet', 'semmit, leteszem'], 'A mentőknek tudniuk kell, hová menjenek és mi a baj.'],
    [2, 'Miért fontos a reggeli?', 'energiát ad a délelőtti tanuláshoz', ['mert utána nem kell ebédelni', 'mert ettől nő a hajunk', 'nem fontos'], 'Éjszaka sokáig nem eszünk, reggel tölteni kell az energiát.'],
    [3, 'Mi a kórokozó?', 'apró élőlény (például baktérium vagy vírus), amely betegséget okoz', ['egy gyógyszer', 'egy vitamin', 'egy testrész'], 'Szabad szemmel nem látjuk őket.'],
    [3, 'Hogyan terjed a nátha?', 'cseppfertőzéssel: köhögéssel, tüsszentéssel', ['a napfénnyel', 'a vízcsapból', 'zenehallgatással'], 'Ezért kell zsebkendőbe tüsszenteni.'],
    [3, 'Mit tegyél, ha lázas vagy?', 'pihenek, sok folyadékot iszom, és szólok egy felnőttnek', ['focizni megyek', 'nem iszom semmit', 'hideg vízben fürdök sokáig'], 'Lázas betegségben a pihenés és a folyadék segít.'],
    [3, 'Melyik étel ad sok kalciumot a csontjainknak?', 'tej, sajt, joghurt', ['cukorka', 'kóla', 'chips'], 'A tejtermékek erősítik a csontokat és a fogakat.'],
    [3, 'Miért kell napkrémet használni?', 'megvédi a bőrt a leégéstől', ['hogy jobb legyen az illatunk', 'hogy ne fázzunk', 'hogy gyorsabban fussunk'], 'A Nap sugarai megégethetik a bőrt.']
  ],
  body: [
    [1, 'Hány érzékszervünk van?', '5', ['3', '4', '7'], 'Szem, fül, orr, nyelv, bőr.'],
    [1, 'Melyik érzékszervünkkel érezzük, hogy valami meleg vagy hideg?', 'a bőrünkkel', ['a fülünkkel', 'az orrunkkal', 'a szemünkkel'], 'A bőrünkkel tapintunk, és a meleget, hideget is érezzük.'],
    [1, 'Mivel érezzük a virág illatát?', 'az orrunkkal', ['a fülünkkel', 'a nyelvünkkel', 'a szemünkkel'], 'A szaglás érzékszerve az orr.'],
    [1, 'Mivel érezzük az ízeket?', 'a nyelvünkkel', ['a fülünkkel', 'a bőrünkkel', 'a szemünkkel'], 'Az ízlelés érzékszerve a nyelv.'],
    [1, 'Mire jó a szempilla?', 'védi a szemet a portól', ['segít hallani', 'segít szagolni', 'semmire'], 'A szempilla és a pislogás védi a szemet.'],
    [2, 'Hány foga van egy felnőtt embernek?', '32', ['20', '24', '40'], 'A gyerekeknek 20 tejfoguk van, a felnőtteknek 32 maradó foguk.'],
    [2, 'Hány tejfoga van egy kisgyereknek?', '20', ['10', '32', '28'], 'A tejfogak helyére nőnek a maradó fogak.'],
    [2, 'Mi szállítja az oxigént a testünkben?', 'a vér', ['a csontok', 'a haj', 'a köröm'], 'A szív a vért pumpálja, a vér oxigént visz minden testrészhez.'],
    [2, 'Melyik a testünk legnagyobb szerve?', 'a bőr', ['a máj', 'a tüdő', 'az agy'], 'Az egész testünket beborítja.'],
    [2, 'Mi a gerincoszlop?', 'a hátunkban húzódó csontoszlop, amely tartja a testet', ['egy izom a karban', 'a szív része', 'a koponya másik neve'], 'Csigolyákból áll.'],
    [3, 'Mi védi az agyat?', 'a koponya', ['a bordák', 'a gerinc', 'a medence'], 'A fejünk csontjai kemény „sisakot” alkotnak.'],
    [3, 'Mi védi a szívet és a tüdőt?', 'a bordák', ['a koponya', 'a térdkalács', 'a lapocka'], 'A bordák kosárként veszik körül a mellkas szerveit.'],
    [3, 'Mi a fogak feladata?', 'felaprítják az ételt', ['pumpálják a vért', 'irányítják a testet', 'levegőt szállítanak'], 'Az emésztés a szájban, a rágással kezdődik.'],
    [3, 'Hová jut a belélegzett levegő?', 'a tüdőbe', ['a gyomorba', 'a szívbe', 'az agyba'], 'Az orron és a légcsövön át a tüdőbe.']
  ],
  landform: [
    [1, 'Hogy hívjuk a hegy legmagasabb pontját?', 'csúcs', ['lejtő', 'völgy', 'hegyláb'], 'A hegy részei: csúcs (teteje), lejtő (oldala), hegyláb (alja).'],
    [1, 'Hogy hívjuk a hegy oldalát?', 'lejtő', ['csúcs', 'völgy', 'forrás'], 'A hegy részei: csúcs, lejtő, hegyláb.'],
    [1, 'Hogy hívjuk azt a helyet, ahol a víz a földből előtör?', 'forrás', ['torkolat', 'tó', 'völgy'], 'A forrásból indul el a patak.'],
    [1, 'Hogy hívjuk a vízzel minden oldalról körülvett szárazföldet?', 'sziget', ['félsziget', 'völgy', 'domb'], 'Ilyen a Margit-sziget vagy a Csepel-sziget.'],
    [2, 'Mi a félsziget?', 'három oldalról víz veszi körül', ['minden oldalról víz veszi körül', 'egy fél hegy', 'egy kis tó'], 'Ilyen a Tihanyi-félsziget a Balatonban.'],
    [2, 'Mi a mocsár?', 'sekély, növényekkel sűrűn benőtt állóvíz', ['gyors folyású patak', 'magas hegy', 'homokos síkság'], 'Sok nád és sás nő benne.'],
    [2, 'Mi a csatorna?', 'ember által ásott, mesterséges folyóvíz', ['egy hegy neve', 'természetes tó', 'egy forrás'], 'Öntözésre vagy hajózásra készítik.'],
    [2, 'Mi a barlang?', 'föld alatti üreg, gyakran cseppkövekkel', ['egy magas fa', 'egy sziget', 'egy völgy a folyó mellett'], 'Híres barlangunk a Baradla Aggteleknél.'],
    [3, 'Hol van a Dunántúl legmagasabb pontja, az Írott-kő?', 'a Kőszegi-hegységben', ['a Mecsekben', 'a Bakonyban', 'a Mátrában'], 'Az osztrák határon, az Alpokalján.'],
    [3, 'Mi a Bükk legmagasabb csúcsa?', 'az Istállós-kő', ['a Kékes', 'a Zengő', 'a Dobogókő'], 'A Bükk Eger és Miskolc között van.'],
    [3, 'Milyen magas a Kékes?', 'körülbelül 1014 méter', ['körülbelül 514 méter', 'körülbelül 2014 méter', 'körülbelül 114 méter'], 'Ez az egyetlen hegycsúcsunk, amely 1000 méternél magasabb.'],
    [3, 'Mi a tanúhegy, például a Badacsony?', 'vulkáni eredetű, lapos tetejű hegy a Balaton-felvidéken', ['egy homokdomb az Alföldön', 'egy barlang', 'egy mesterséges domb'], 'Régen vulkánok működtek a Balaton északi partján.']
  ],
  plant: [
    [1, 'Mire van szüksége a növénynek a növekedéshez?', 'fényre, vízre, levegőre és tápanyagra', ['csak sötétségre', 'csak cukorra', 'semmire'], 'A növény a gyökerével vizet és tápanyagot vesz fel, a levelével fényt hasznosít.'],
    [1, 'Mi lesz a magból?', 'új növény', ['virágpor', 'levél', 'kő'], 'A mag kicsírázik, és új növény fejlődik belőle.'],
    [1, 'Mi lesz a virágból?', 'termés', ['gyökér', 'szár', 'föld'], 'A virágból fejlődik a termés, abban van a mag.'],
    [1, 'Melyik évszakban hullatják le a leveleiket a lombos fák?', 'ősszel', ['tavasszal', 'nyáron', 'egész évben'], 'Ősszel a levelek elszíneződnek és lehullanak.'],
    [1, 'Hogy hívjuk a fa vastag szárát?', 'törzs', ['gyökér', 'korona', 'levél'], 'A fa részei: gyökér, törzs, korona (ágak és levelek).'],
    [2, 'Melyik fa örökzöld?', 'a fenyő', ['a tölgy', 'a bükk', 'a nyír'], 'Az örökzöldek télen is megtartják a leveleiket (tűleveleiket).'],
    [2, 'Mi terem a tölgyfán?', 'makk', ['dió', 'alma', 'gesztenye'], 'A makk a tölgyfa termése, a vaddisznók és a mókusok szeretik.'],
    [2, 'Kik segítik a virágok beporzását?', 'a rovarok, például a méhek', ['a halak', 'a csigák', 'a vakondok'], 'A méhek virágról virágra viszik a virágport.'],
    [2, 'Melyik lágyszárú növény?', 'a pipacs', ['a tölgy', 'a fenyő', 'az akác'], 'A lágyszárú növény szára puha és zöld, a fásszárúé kemény.'],
    [3, 'Mit készít a levél a napfény segítségével?', 'táplálékot (cukrot) a növénynek', ['virágport', 'gyökeret', 'magot'], 'A zöld levél napfény, víz és levegő segítségével táplálékot készít.'],
    [3, 'Milyen gázt bocsátanak ki a növények nappal a levegőbe?', 'oxigént', ['füstöt', 'vízgőzt és homokot', 'semmilyet'], 'Az oxigént mi és az állatok belélegezzük.'],
    [3, 'Melyik fásszárú növény?', 'az akác', ['a pipacs', 'a búza', 'a kamilla'], 'A fásszárú növény szára kemény, megfásodott: fák és cserjék.']
  ],
  regions: [
    [1, 'Melyik nagytájon fekszik Debrecen?', 'Alföld', ['Kisalföld', 'Dunántúli-dombvidék', 'Északi-középhegység'], 'Debrecen keleten van, a nagy síkságon.'],
    [1, 'Melyik nagytájon fekszik Győr?', 'Kisalföld', ['Alföld', 'Északi-középhegység', 'Dunántúli-dombvidék'], 'Győr északnyugaton van, a kisebbik síkságon.'],
    [1, 'Melyik nagytájon fekszik Pécs?', 'Dunántúli-dombvidék', ['Alföld', 'Kisalföld', 'Északi-középhegység'], 'Pécs a Mecsek lábánál van, délen.'],
    [1, 'Melyik nagytájon fekszik Eger?', 'Északi-középhegység', ['Alföld', 'Kisalföld', 'Dunántúli-dombvidék'], 'Eger a Bükk lábánál van, északon.']
  ],
  country: [
    [1, 'Hány szomszédos országa van Magyarországnak?', '7', ['4', '5', '9'], 'Ausztria, Szlovákia, Ukrajna, Románia, Szerbia, Horvátország, Szlovénia.'],
    [1, 'Mi Magyarország fővárosa?', 'Budapest', ['Debrecen', 'Szeged', 'Győr'], 'A Duna két partján fekszik.'],
    [1, 'Hány megyéje van Magyarországnak?', '19', ['7', '12', '25'], 'És mellettük Budapest, a főváros.'],
    [1, 'Milyen színű a magyar zászló fentről lefelé?', 'piros, fehér, zöld', ['zöld, fehér, piros', 'piros, sárga, zöld', 'kék, fehér, piros'], 'A piros van felül, a zöld alul.'],
    [2, 'Melyik a legnagyobb városunk Budapest után?', 'Debrecen', ['Szeged', 'Pécs', 'Győr'], 'Hajdú-Bihar megye székhelye, az Alföldön.']
  ]
};
MORE.energy = [
  [1, 'Melyik ad fényt és meleget is?', 'a tűz', ['a Hold', 'a tükör', 'a víz'], 'A tűz világít és melegít is.'],
  [1, 'Mi kell ahhoz, hogy lássunk?', 'fény', ['zaj', 'szél', 'víz'], 'Teljes sötétben semmit sem látunk.'],
  [2, 'Mit tegyél, ha tüzet látsz?', 'szólok egy felnőttnek, és hívjuk a 105-öt vagy a 112-t', ['elbújok az ágy alá', 'vizet öntök a konnektorra', 'bent maradok, és nézem'], 'A tűzoltók száma 105, az általános segélyhívó 112.'],
  [3, 'Mivel oltsuk el az égő olajat a serpenyőben?', 'letakarjuk egy fedővel', ['vizet öntünk rá', 'ráfújunk', 'megkeverjük'], 'A víztől szétfröccsen az égő olaj! A fedő elzárja a levegőt.'],
  [3, 'Miért alszik ki a gyertya, ha befőttesüveget borítunk rá?', 'elfogy alatta a levegő (oxigén)', ['mert megijed', 'mert túl meleg lesz', 'mert kialszik a fény'], 'Az égéshez levegő kell.']
];
MORE.animal = [
  [2, 'Melyik állat rak tojást?', 'a tyúk', ['a kutya', 'a tehén', 'a macska'], 'A madarak, a hüllők, a kétéltűek és a halak tojással szaporodnak.'],
  [2, 'Hány lába van a rovaroknak?', '6', ['4', '8', '10'], 'Minden rovarnak hat lába van.'],
  [2, 'Hány lába van a póknak?', '8', ['6', '4', '10'], 'A pók nem rovar: nyolc lába van.'],
  [2, 'Melyik állat alszik téli álmot?', 'a sün', ['a róka', 'a veréb', 'a szarvas'], 'Téli álmot alszik például a sün, a denevér és az ürge.'],
  [2, 'Melyik madár költözik ősszel melegebb vidékre?', 'a fecske', ['a veréb', 'a cinege', 'a varjú'], 'A fecske és a gólya ősszel délre költözik.']
];
MORE.habitat = [
  [3, 'Kik a termelők a táplálékláncban?', 'a zöld növények', ['a ragadozók', 'a gombák', 'a növényevők'], 'A zöld növények a napfény segítségével maguk készítik a táplálékukat.'],
  [3, 'Melyik ragadozó?', 'a róka', ['a nyúl', 'az őz', 'a mezei egér'], 'A ragadozó más állatokat eszik.'],
  [3, 'Melyik növényevő?', 'az őz', ['a róka', 'a farkas', 'a bagoly'], 'A növényevő füvet, levelet, termést eszik.'],
  [3, 'Mi történne, ha eltűnnének a rókák az erdőből?', 'elszaporodnának az egerek és a nyulak', ['több lenne a fa', 'kiszáradna a patak', 'semmi'], 'Az életközösség tagjai összefüggnek: a ragadozók szabályozzák a zsákmányállatok számát.'],
  [3, 'Mit csinálnak a lebontók (például a gombák és a giliszták)?', 'lebontják az elhalt növényeket és állatokat', ['virágot hoznak', 'megeszik a rókát', 'vizet szállítanak'], 'A lebontók munkájából lesz a talaj tápanyaga.']
];
MORE.country.push(
  [2, 'Melyik ország fővárosa Bécs?', 'Ausztria', ['Szlovákia', 'Románia', 'Szerbia'], 'Bécs nyugati szomszédunk fővárosa.'],
  [2, 'Mi Szlovákia fővárosa?', 'Pozsony', ['Bécs', 'Zágráb', 'Belgrád'], 'Közel van a magyar határhoz, a Duna partján.'],
  [2, 'Melyik a legnagyobb területű megyénk?', 'Bács-Kiskun', ['Pest', 'Nógrád', 'Komárom-Esztergom'], 'A Duna és a Tisza között fekszik, délen.'],
  [2, 'Melyik a legkisebb területű megyénk?', 'Komárom-Esztergom', ['Bács-Kiskun', 'Pest', 'Borsod-Abaúj-Zemplén'], 'Északon, a Duna mentén fekszik.']);
MORE.weather.push(
  [3, 'Milyen felhőből lesz zivatar?', 'a magasra tornyosuló gomolyfelhőből', ['a vékony fátyolfelhőből', 'a ködből', 'a kéményfüstből'], 'A nyári zivatarfelhő óriási, sötét toronyként nő az égen.'],
  [3, 'Mit jelent a fagypont alatti hőmérséklet?', '0 °C-nál hidegebb', ['0 °C-nál melegebb', 'pontosan 10 °C', 'amikor esik az eső'], '0 °C-on fagy meg a víz.']);
for (const [k, facts] of Object.entries(MORE)) K4[k] = withFacts(K4[k], facts, .5);

/* Folyóink és tavaink */
const RIVER_HL = ['Duna', 'Tisza', 'Rába', 'Körös', 'Maros', 'Zagyva', 'Sajó', 'Bodrog', 'Sió', 'Zala'];
const RIVER_HINT = { 'Duna': 'Hazánk legnagyobb folyója: északnyugatról érkezik, a Duna-kanyarnál dél felé fordul, és Budapesten is átfolyik.', 'Tisza': 'Északkeleten lép be, és dél felé kanyarog az Alföldön, Szegednél hagyja el az országot.', 'Rába': 'Nyugatról, Ausztriából érkezik, és Győrnél ömlik a Mosoni-Dunába.', 'Körös': 'Keletről, Romániából érkezik, és Csongrádnál ömlik a Tiszába.', 'Maros': 'Keletről, Romániából érkezik, és Szegednél ömlik a Tiszába.', 'Zagyva': 'Északról, a Mátra mellől folyik dél felé, és Szolnoknál ömlik a Tiszába.', 'Sajó': 'Északról, Szlovákiából érkezik, Miskolc mellett folyik el, és a Tiszába ömlik.', 'Bodrog': 'Északkeletről érkezik, és Tokajnál ömlik a Tiszába.', 'Sió': 'A Balatonból indul Siófoknál, és a Dunába ömlik.', 'Zala': 'Nyugatról érkezik, és a Balaton nyugati csücskébe ömlik.' };
const riverHl = () => { const r = pick(RIVER_HL); return { type: 'choice', prompt: 'Melyik folyó van kiemelve a térképen?', visual: mapRef({ hlRiver: r, rivers: false }), answer: r, options: shuffle([r, ...shuffle(RIVER_HL.filter(x => x !== r)).slice(0, 3)]).map(v => ({ value: v, html: v })), answerText: r, hint: RIVER_HINT[r] }; };
const TISZA_TRIB = ['Maros', 'Körös', 'Zagyva', 'Sajó', 'Bodrog'], DUNA_TRIB = ['Rába', 'Sió', 'Dráva', 'Ipoly'];
const tribQ = () => Math.random() < .5
  ? mcq('Melyik folyó a <b>Tisza</b> mellékfolyója?', pick(TISZA_TRIB), shuffle(DUNA_TRIB).slice(0, 3), { fmt: v => v, hint: 'A Tiszába ömlik: Szamos, Bodrog, Sajó, Zagyva, Körös, Maros. A Dunába ömlik: Rába, Sió, Ipoly, Dráva (és maga a Tisza is).' })
  : mcq('Melyik folyó a <b>Duna</b> mellékfolyója?', pick(DUNA_TRIB), shuffle(TISZA_TRIB).slice(0, 3), { fmt: v => v, hint: 'A Dunába ömlik: Rába, Sió, Ipoly, Dráva (és maga a Tisza is). A Tiszába ömlik: Bodrog, Sajó, Zagyva, Körös, Maros.' });
const RIVER_FACTS = [
  [1, 'Melyik folyó folyik át Budapesten?', 'a Duna', ['a Tisza', 'a Rába', 'a Zagyva'], 'Budapestet Budára és Pestre osztja.'],
  [1, 'Melyik a leghosszabb folyónk az országon belül?', 'a Tisza', ['a Duna', 'a Rába', 'a Körös'], 'Az Alföldet szeli át észak–déli irányban.'],
  [1, 'Hová ömlik a Duna?', 'a Fekete-tengerbe', ['a Balatonba', 'az Adriai-tengerbe', 'az Északi-tengerbe'], 'Sok országon át folyik keletre, a tengerig.'],
  [1, 'Hogy hívjuk azt a helyet, ahol a folyó ered?', 'forrás', ['torkolat', 'meder', 'gát'], 'A folyó a forrásnál „születik”.'],
  [1, 'Hogy hívjuk azt a helyet, ahol a folyó egy másik folyóba vagy a tengerbe ömlik?', 'torkolat', ['forrás', 'meder', 'part'], 'A torkolatnál ér véget a folyó útja.'],
  [1, 'Hogy hívjuk a folyót, amely egy nagyobb folyóba ömlik?', 'mellékfolyó', ['főfolyó', 'tenger', 'forrás'], 'A Zagyva például a Tisza mellékfolyója.'],
  [1, 'Milyen víz a Balaton?', 'állóvíz', ['folyóvíz', 'tenger', 'patak'], 'A tó vize egy helyben marad, nem folyik el egy irányba.'],
  [2, 'Melyik városnál ömlik a Maros a Tiszába?', 'Szegednél', ['Szolnoknál', 'Tokajnál', 'Győrnél'], 'Hazánk déli részén, a Tisza partján.'],
  [2, 'Melyik városnál ömlik a Zagyva a Tiszába?', 'Szolnoknál', ['Szegednél', 'Tokajnál', 'Győrnél'], 'Jász-Nagykun-Szolnok megye székhelyén.'],
  [2, 'Melyik városnál ömlik a Bodrog a Tiszába?', 'Tokajnál', ['Szegednél', 'Szolnoknál', 'Csongrádnál'], 'Ott, ahol a híres borvidék is van.'],
  [2, 'Melyik folyó vezeti le a Balaton vizét a Dunába?', 'a Sió', ['a Zala', 'a Rába', 'a Kapos'], 'Siófoknál indul ki a tóból.'],
  [2, 'Melyik folyó a Balaton legnagyobb befolyója?', 'a Zala', ['a Sió', 'a Rába', 'a Dráva'], 'Nyugatról, a Kis-Balatonon át érkezik.'],
  [2, 'Melyik folyó jelöli ki a határ egy részét Horvátország felé?', 'a Dráva', ['a Rába', 'a Zagyva', 'a Sió'], 'Hazánk déli határán folyik, Barcs mellett.'],
  [2, 'Melyik folyó jelöli ki a határ egy részét Szlovákia felé (a Duna mellett)?', 'az Ipoly', ['a Dráva', 'a Maros', 'a Rába'], 'Nógrád megye északi szélén folyik.'],
  [2, 'Melyik folyó partján fekszik Szeged?', 'a Tisza', ['a Duna', 'a Rába', 'a Zagyva'], 'Szeged az Alföld déli részén van.'],
  [2, 'A Duna melyik partján fekszik Buda?', 'a jobb partján', ['a bal partján', 'a forrásánál', 'a torkolatánál'], 'A partot mindig a folyás irányába nézve nevezzük meg. A Duna délre folyik; dél felé nézve jobb kéz felől van Buda.'],
  [2, 'Hogyan döntjük el, melyik a folyó jobb partja?', 'a folyás irányába nézve jobb kéz felőli part', ['a forrás felé nézve jobb kéz felőli part', 'mindig a nagyobb város felőli part', 'mindig a keleti part'], 'Képzeld el, hogy csónakban ülsz, és a víz visz előre.'],
  [3, 'Hol ered a Duna?', 'Németországban, a Fekete-erdőben', ['Ausztriában', 'Szlovákiában', 'Romániában'], 'Nyugaton ered, és keletre, a Fekete-tengerig folyik.'],
  [3, 'Hol ered a Tisza?', 'Ukrajnában, a Kárpátokban', ['Ausztriában, az Alpokban', 'Szlovákiában', 'Szerbiában'], 'Északkeletről érkezik hazánkba.'],
  [3, 'Hová ömlik a Tisza?', 'a Dunába, Szerbiában', ['a Balatonba', 'egyenesen a Fekete-tengerbe', 'a Marosba'], 'A Tisza is a Duna mellékfolyója.'],
  [3, 'Hány országon folyik át a Duna?', '10', ['4', '6', '15'], 'Ez a világ legtöbb országán átfolyó folyója.'],
  [3, 'Mi a tiszavirág?', 'egy rovar (kérész), amely júniusban tömegesen rajzik a Tisza felett', ['egy vízinövény', 'egy hal', 'egy madár'], 'Csak néhány óráig él kifejlett rovarként.'],
  [3, 'Mit nevezünk árvíznek?', 'amikor a folyó vize kilép a medréből', ['amikor kiszárad a folyó', 'amikor befagy a folyó', 'amikor tiszta a víz'], 'Hóolvadás vagy sok eső után történhet.'],
  [3, 'Mi védi a településeket az árvíztől?', 'a gát (töltés)', ['a híd', 'a kikötő', 'a vízimalom'], 'A folyó mentén magas földsáncot építenek.'],
  [3, 'Melyik tó vize gyógyvíz, és télen is meleg?', 'a Hévízi-tó', ['a Velencei-tó', 'a Fertő tó', 'a Tisza-tó'], 'Keszthely közelében, Zala megyében van.']
];
function riverSvg() {
  let s = `<rect x="0" y="0" width="240" height="300" fill="#d8f5a2"/><path d="M0 0 L240 0 L240 12 Q120 20 0 12Z" fill="#e7f5ff"/>`;
  s += `<path d="M0 72 L30 22 L58 58 L84 18 L118 70Z" fill="#a9845c" stroke="#7a5c3a" stroke-width="2"/><path d="M76 30 L84 18 L92 30Z" fill="#fff"/><path d="M24 32 L30 22 L36 32Z" fill="#fff"/>`;
  s += `<rect x="0" y="262" width="240" height="38" fill="#4dabf7"/><path d="M0 262 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="#4dabf7"/>`;
  s += `<path d="M60 62 C66 90 84 110 96 130" fill="none" stroke="#339af0" stroke-width="4" stroke-linecap="round"/>`;
  s += `<path d="M96 130 C110 155 118 170 120 190" fill="none" stroke="#339af0" stroke-width="8" stroke-linecap="round"/>`;
  s += `<path d="M120 190 C124 220 132 240 138 266" fill="none" stroke="#339af0" stroke-width="14" stroke-linecap="round"/>`;
  s += `<path d="M228 60 C200 90 180 120 168 150 C156 175 140 185 121 192" fill="none" stroke="#339af0" stroke-width="5" stroke-linecap="round"/>`;
  s += `<circle cx="60" cy="62" r="5" fill="#1c7ed6"/><path d="M128 210 l0 22 M124 226 l4 6 l4 -6" stroke="#1864ab" stroke-width="2" fill="none"/>`;
  s += `<text x="200" y="290" font-size="13" fill="#fff" font-weight="700">tenger</text>`;
  return svg(240, 300, s, 'riverfig');
}
const riverLabel = () => Math.random() < .55
  ? labelQ('Címkézd fel a folyó részeit!', riverSvg(), [{ name: 'forrás', x: 25, y: 21 }, { name: 'mellékfolyó', x: 71, y: 44 }, { name: 'főfolyó', x: 52, y: 72 }, { name: 'torkolat', x: 57, y: 88 }], { hint: 'A folyó a forrásnál ered, a torkolatnál ömlik a tengerbe. A mellékfolyó a nagyobb főfolyóba ömlik.' })
  : labelQ('Melyik a folyó jobb és bal partja? (A kis nyíl mutatja, merre folyik a víz.)', riverSvg(), [{ name: 'forrás', x: 25, y: 21 }, { name: 'jobb part', x: 37, y: 73 }, { name: 'bal part', x: 72, y: 73 }, { name: 'torkolat', x: 57, y: 88 }], { hint: 'A folyás irányába nézz (lefelé)! Ilyenkor a jobb kezed felé eső part a jobb part. Lefelé nézve a jobb kezed a kép bal oldalán van.' });
const RIVER_RIDDLES = [
  [['Rövid folyó vagyok a Dunántúlon.', 'Egy nagy üdülővárosból, a Balaton déli partjáról indulok.', 'Zsilip szabályozza a vizemet.', 'Én vezetem le a Balaton vizét a Dunába.'], 'Sió', ['Zala', 'Rába', 'Kapos']],
  [['Folyó vagyok a Dunántúl nyugati részén.', 'Göcsej dombjai között kanyargok.', 'A Kis-Balatonon át érkezem.', 'Én vagyok a Balaton legnagyobb befolyója.'], 'Zala', ['Sió', 'Rába', 'Mura']],
  [['Folyó vagyok, az Alpokban erednek a forrásaim.', 'Hazánk déli határán folyok.', 'Barcs városa mellett is elhaladok.', 'Horvátország és Magyarország között határt alkotok, aztán a Dunába ömlök.'], 'Dráva', ['Mura', 'Rába', 'Sió']],
  [['Szlovákiából érkezem.', 'Sárospatak mellett folyok el.', 'Tokajnál ömlök a Tiszába.', 'Rólam kapta a nevét a Bodrogköz.'], 'Bodrog', ['Sajó', 'Hernád', 'Zagyva']],
  [['Folyó vagyok, Ausztriából érkezem.', 'Szentgotthárdnál lépek be hazánkba.', 'Vas megyén kanyargok keresztül.', 'Győrnél ömlök a Mosoni-Dunába.'], 'Rába', ['Zala', 'Dráva', 'Lajta']]
];
const RIVER_SORT = L => sortQ('Folyó vagy tó? Válogasd szét!', { 'folyó': ['Duna', 'Tisza', 'Rába', 'Dráva', 'Körös', 'Zagyva', 'Maros', 'Sajó'], 'tó': ['Balaton', 'Velencei-tó', 'Fertő tó', 'Tisza-tó', 'Hévízi-tó'] }, 3, { hint: 'A folyó vize folyik egy irányba. A tó vize egy helyben marad. Vigyázz: a Tisza folyó, de a Tisza-tó tó!' });
const RIVER_BUILDS = [
  { prompt: 'Rakd sorba a víz útját a forrástól a tengerig! Koppints rájuk sorban.', answer: ['forrás', 'patak', 'folyó', 'torkolat'], hint: 'A forrásból kis patak lesz, a patakokból folyó, a folyó a torkolatnál ér a tengerbe.' },
  { prompt: 'Rakd sorba a víz körforgását! Kezdd a párolgással.', answer: ['párolgás', 'felhőképződés', 'csapadékhullás', 'lefolyás'], hint: 'A Nap melegére a víz elpárolog, a gőzből felhő lesz, a felhőből eső hull, az eső a patakokon, folyókon át visszafolyik a tengerbe.' }
];
K4.folyok = L => {
  const r = Math.random(), fact = () => factQ(pick(RIVER_FACTS.filter(f => f[0] === L || (L === 3 && f[0] === 2 && Math.random() < .3))));
  const rid = () => { const [cl, a, w] = pick(RIVER_RIDDLES); return riddleQ(cl, a, w); };
  const build = () => { const b = pick(RIVER_BUILDS); return { type: 'build', prompt: b.prompt, answer: b.answer, tiles: shuffle(b.answer), hint: b.hint, explain: b.answer.join(' → ') }; };
  if (L === 1) return r < .55 ? fact() : r < .7 ? RIVER_SORT(L) : r < .85 ? build() : riverLabel();
  if (L === 2) return r < .4 ? fact() : r < .6 ? riverHl() : r < .75 ? tribQ() : r < .9 ? riverLabel() : build();
  return r < .35 ? fact() : r < .55 ? riverHl() : r < .7 ? rid() : r < .85 ? tribQ() : build();
};

/* Föld, Nap, Hold */
function moonSvg(ph) {
  const lit = '#ffe066', dark = '#2b3550';
  let s = `<rect x="0" y="0" width="140" height="140" rx="16" fill="#101829"/><circle cx="24" cy="26" r="1.6" fill="#fff"/><circle cx="118" cy="114" r="1.4" fill="#fff"/><circle cx="112" cy="22" r="1.2" fill="#fff"/>`;
  s += `<circle cx="70" cy="70" r="48" fill="${ph === 'telihold' ? lit : dark}" stroke="#56627f" stroke-width="1.5"/>`;
  if (ph === 'növő') s += `<path d="M70 22 A48 48 0 0 1 70 118 Z" fill="${lit}"/>`;
  if (ph === 'fogyó') s += `<path d="M70 22 A48 48 0 0 0 70 118 Z" fill="${lit}"/>`;
  return svg(140, 140, s, 'moonfig');
}
const MOON = { 'újhold': 'újhold', 'növő': 'növő hold (első negyed)', 'telihold': 'telihold', 'fogyó': 'fogyó hold (utolsó negyed)' };
const moonQ = () => { const k = pick(Object.keys(MOON)); return { type: 'choice', prompt: 'Melyik holdfázist látod?', visual: moonSvg(k), answer: MOON[k], options: shuffle(Object.values(MOON)).map(v => ({ value: v, html: v })), answerText: MOON[k], hint: 'Ha a Hold világos része olyan, mint a D betű, akkor dagad, vagyis nő. Ha olyan, mint a C betű, akkor csökken, vagyis fogy. Újholdkor nem látjuk, teliholdkor kerek.' }; };
const SPACE_FACTS = [
  [1, 'Mi a Nap?', 'egy csillag', ['egy bolygó', 'egy hold', 'egy felhő'], 'A Nap egy hatalmas, izzó gázgömb: csillag. Fényt és meleget ad.'],
  [1, 'Mi a Föld?', 'egy bolygó', ['egy csillag', 'egy hold', 'egy üstökös'], 'A Föld a Nap körül keringő bolygó.'],
  [1, 'Melyik égitest kering a Föld körül?', 'a Hold', ['a Nap', 'a Mars', 'a Sarkcsillag'], 'A Hold a Föld kísérője.'],
  [1, 'Mi okozza, hogy váltakozik a nappal és az éjszaka?', 'a Föld forog a tengelye körül', ['a Hold eltakarja a Napot', 'a Nap éjszakára kialszik', 'a felhők'], 'A Földnek mindig az a fele van nappalban, amelyik a Nap felé néz.'],
  [1, 'Merre kel fel a Nap?', 'keleten', ['nyugaton', 'északon', 'délen'], 'Keleten kel, nyugaton nyugszik.'],
  [1, 'Merre nyugszik le a Nap?', 'nyugaton', ['keleten', 'északon', 'délen'], 'Keleten kel, nyugaton nyugszik.'],
  [1, 'Világít-e a Hold magától?', 'nem, a Nap fényét veri vissza', ['igen, mint egy lámpa', 'csak télen', 'csak teliholdkor'], 'A Hold olyan, mint egy tükör, a napfényt veri vissza.'],
  [1, 'Hány évszak van nálunk?', '4', ['2', '3', '6'], 'Tavasz, nyár, ősz, tél.'],
  [2, 'Mennyi idő alatt fordul meg a Föld egyszer a tengelye körül?', '1 nap (24 óra)', ['1 hét', '1 hónap', '1 év'], 'Ezért tart egy nap 24 óráig.'],
  [2, 'Mennyi idő alatt kerüli meg a Föld a Napot?', '1 év', ['1 nap', '1 hét', '1 hónap'], 'Egy év alatt egyszer kerüli meg, közben váltakoznak az évszakok.'],
  [2, 'Körülbelül mennyi idő alatt kerüli meg a Hold a Földet?', 'körülbelül 1 hónap', ['1 nap', '1 hét', '1 év'], 'A holdfázisok is ennyi idő alatt ismétlődnek.'],
  [2, 'Merre látjuk délben a Napot?', 'délen, a legmagasabban', ['északon, a legalacsonyabban', 'keleten, a látóhatáron', 'nyugaton, lenyugodva'], 'Délben a Nap delel: a legmagasabban áll az égen, déli irányban.'],
  [2, 'Hányadik bolygó a Föld a Naptól számítva?', 'a harmadik', ['az első', 'az ötödik', 'a nyolcadik'], 'Merkúr, Vénusz, Föld, Mars, Jupiter, Szaturnusz, Uránusz, Neptunusz.'],
  [2, 'Hány bolygó kering a Nap körül?', '8', ['5', '12', '20'], 'Merkúr, Vénusz, Föld, Mars, Jupiter, Szaturnusz, Uránusz, Neptunusz.'],
  [2, 'Mi okozza az évszakok váltakozását?', 'a Föld ferde tengellyel kering a Nap körül', ['a Hold néha eltakarja a Napot', 'a Nap néha erősebben ég', 'a felhők mennyisége'], 'Nyáron a mi oldalunk a Nap felé dől, ezért melegebb van és hosszabbak a nappalok.'],
  [3, 'Melyik a Naprendszer legnagyobb bolygója?', 'a Jupiter', ['a Föld', 'a Mars', 'a Merkúr'], 'Óriási gázbolygó, több mint ezer Föld férne el benne.'],
  [3, 'Melyik bolygó van a legközelebb a Naphoz?', 'a Merkúr', ['a Vénusz', 'a Föld', 'a Mars'], 'Az első bolygó a Naptól.'],
  [3, 'Melyiket hívják vörös bolygónak?', 'a Marsot', ['a Jupitert', 'a Vénuszt', 'a Szaturnuszt'], 'Vöröses színű a talaja miatt.'],
  [3, 'Melyik bolygónak vannak feltűnő, széles gyűrűi?', 'a Szaturnusznak', ['a Marsnak', 'a Merkúrnak', 'a Földnek'], 'A gyűrűk jégből és kőzetdarabokból állnak.'],
  [3, 'Mikor a leghosszabb nálunk a nappal?', 'június 21. körül, nyáron', ['december 21. körül', 'március 1-jén', 'november 1-jén'], 'Ez a nyári napforduló.'],
  [3, 'Mikor a legrövidebb nálunk a nappal?', 'december 21. körül, télen', ['június 21. körül', 'augusztus 20-án', 'április 1-jén'], 'Ez a téli napforduló.'],
  [3, 'Mi a napéjegyenlőség?', 'amikor a nappal és az éjszaka egyforma hosszú', ['amikor nincs éjszaka', 'amikor a Hold eltakarja a Napot', 'amikor telihold van'], 'Tavasszal (március 20–21. körül) és ősszel (szeptember 22–23. körül) van.'],
  [3, 'Melyik csillag segít éjszaka megtalálni az északi irányt?', 'a Sarkcsillag', ['a Nap', 'a Hold', 'a Vénusz'], 'A Göncölszekér segítségével lehet megtalálni.']
];
const SPACE_RIDDLES = [
  [['Égitest vagyok, éjszaka gyakran látsz.', 'Nem világítok magamtól, a Nap fényét verem vissza.', 'Néha kerek vagyok, néha csak egy vékony sarló.', 'A Föld körül keringek, nagyjából egy hónap alatt.'], 'Hold', ['Nap', 'Mars', 'Sarkcsillag']],
  [['Csillag vagyok.', 'Fényt és meleget adok.', 'A bolygók körülöttem keringenek.', 'Nappal az égen látsz, de belém nézni veszélyes!'], 'Nap', ['Hold', 'Föld', 'Jupiter']],
  [['Bolygó vagyok.', 'A harmadik vagyok a Naptól számítva.', 'Felszínem nagy részét víz borítja.', 'Rajtam élsz te is!'], 'Föld', ['Mars', 'Vénusz', 'Hold']],
  [['Bolygó vagyok, a Föld szomszédja.', 'Vöröses színű vagyok.', 'Robotjárművek kutatják a felszínemet.', 'Nevemet a háború római istenéről kaptam.'], 'Mars', ['Vénusz', 'Jupiter', 'Merkúr']]
];
const SPACE_SORT = L => sortQ('Csillag vagy bolygó? Válogasd szét!', { 'csillag': ['Nap', 'Sarkcsillag', 'Szíriusz'], 'bolygó': ['Föld', 'Mars', 'Jupiter', 'Vénusz', 'Szaturnusz', 'Merkúr'] }, L === 1 ? 2 : 3, { hint: 'A csillag maga világít (például a Nap). A bolygó egy csillag körül kering, és nem világít magától.' });
const planetBuild = L => { const ans = ['Merkúr', 'Vénusz', 'Föld', 'Mars', 'Jupiter'].slice(0, L === 3 ? 5 : 4); return { type: 'build', prompt: 'Rakd sorba a bolygókat a Naptól kezdve! Koppints rájuk sorban.', answer: ans, tiles: shuffle(ans), hint: 'A Naptól kifelé: Merkúr, Vénusz, Föld, Mars, Jupiter, Szaturnusz, Uránusz, Neptunusz.', explain: ans.join(' → ') }; };
K4.fold = L => {
  const r = Math.random(), fact = () => factQ(pick(SPACE_FACTS.filter(f => f[0] === L || (L === 3 && f[0] === 2 && Math.random() < .3))));
  if (L === 1) return r < .65 ? fact() : r < .8 ? SPACE_SORT(L) : (() => { const [cl, a, w] = pick(SPACE_RIDDLES); return riddleQ(cl, a, w); })();
  if (L === 2) return r < .5 ? fact() : r < .7 ? moonQ() : r < .85 ? planetBuild(L) : SPACE_SORT(L);
  return r < .5 ? fact() : r < .65 ? moonQ() : r < .8 ? planetBuild(L) : (() => { const [cl, a, w] = pick(SPACE_RIDDLES); return riddleQ(cl, a, w); })();
};

/* Térképolvasás */
const SYMBOLS = {
  'város': '<circle cx="70" cy="45" r="11" fill="#1d2742"/>',
  'hegycsúcs': '<path d="M52 60 L70 26 L88 60Z" fill="#7a4b26"/>',
  'folyó': '<path d="M14 54 C34 30 52 66 72 44 S108 26 126 44" fill="none" stroke="#1c7ed6" stroke-width="7" stroke-linecap="round"/>',
  'tó': '<path d="M36 46 C34 26 70 18 96 28 C120 38 110 64 80 66 C56 68 38 62 36 46Z" fill="#4dabf7" stroke="#1c7ed6" stroke-width="2"/>',
  'vasútvonal': '<line x1="10" y1="45" x2="130" y2="45" stroke="#1d2742" stroke-width="9"/><line x1="10" y1="45" x2="130" y2="45" stroke="#fff" stroke-width="4" stroke-dasharray="12 12"/>',
  'országhatár': '<line x1="10" y1="45" x2="130" y2="45" stroke="#c92a2a" stroke-width="5" stroke-dasharray="14 6 3 6"/>',
  'erdő': '<rect x="14" y="16" width="112" height="58" rx="8" fill="#b2f2bb"/>' + [[38, 52], [62, 40], [86, 54], [108, 40]].map(([x, y]) => `<path d="M${x} ${y - 16} L${x - 9} ${y + 2} L${x + 9} ${y + 2}Z" fill="#2b8a3e"/><rect x="${x - 2}" y="${y + 2}" width="4" height="6" fill="#7a4b26"/>`).join(''),
  'vár': '<path d="M50 66 L50 34 L56 34 L56 28 L62 28 L62 34 L68 34 L68 28 L74 28 L74 34 L80 34 L80 28 L86 28 L86 34 L90 34 L90 66Z" fill="#868e96" stroke="#1d2742" stroke-width="2"/><rect x="64" y="50" width="12" height="16" fill="#1d2742"/>'
};
const symQ = () => { const k = pick(Object.keys(SYMBOLS)); return { type: 'choice', prompt: 'Mit jelöl ez a térképjel?', visual: svg(140, 90, `<rect x="2" y="2" width="136" height="86" rx="10" fill="#fff" stroke="#ced4da" stroke-width="2"/>${SYMBOLS[k]}`, 'symfig'), answer: k, options: shuffle([k, ...shuffle(Object.keys(SYMBOLS).filter(x => x !== k)).slice(0, 3)]).map(v => ({ value: v, html: v })), answerText: k, hint: 'A térkép jeleit a jelmagyarázat magyarázza meg. Kék: víz. Barna háromszög: hegycsúcs. Pötty: település.' }; };
const COLORS = [['#69db7c', 'síkság (alföld)'], ['#ffe066', 'dombság'], ['#c0915e', 'hegység'], ['#4dabf7', 'víz (folyó, tó, tenger)']];
const colorQ = () => { const [c, a] = pick(COLORS); return { type: 'choice', prompt: 'Mit jelöl a domborzati térképen ez a szín?', visual: svg(140, 70, `<rect x="10" y="8" width="120" height="54" rx="10" fill="${c}" stroke="#1d2742" stroke-width="2"/>`, 'symfig'), answer: a, options: shuffle(COLORS.map(x => x[1])).map(v => ({ value: v, html: v })), answerText: a, hint: 'Zöld: síkság. Sárga: dombság. Barna: hegység; minél sötétebb, annál magasabb. Kék: víz; minél sötétebb, annál mélyebb.' }; };
const MAP_FACTS = [
  [1, 'Melyik irány van a térképen általában felül?', 'észak', ['dél', 'kelet', 'nyugat'], 'Fent az észak, lent a dél, jobbra a kelet, balra a nyugat.'],
  [1, 'Hogy hívjuk a térkép jeleinek magyarázatát?', 'jelmagyarázat', ['méretarány', 'iránytű', 'alaprajz'], 'A térkép szélén egy kis táblázat mondja meg, melyik jel mit jelent.'],
  [1, 'Hogy hívjuk a felülről nézett rajzot egy szobáról vagy egy házról?', 'alaprajz', ['jelmagyarázat', 'fénykép', 'domborzati térkép'], 'Felülről nézve a bútorok csak a „talpukat” mutatják.'],
  [1, 'Milyen színnel jelöli a térkép a vizeket?', 'kékkel', ['zölddel', 'barnával', 'sárgával'], 'A folyók, tavak és tengerek kékek.'],
  [2, 'Mit jelent, ha a barna szín egyre sötétebb?', 'a hegy egyre magasabb', ['a víz egyre mélyebb', 'a város egyre nagyobb', 'egyre több az erdő'], 'A domborzati térképen a sötétebb barna magasabb helyet jelöl.'],
  [2, 'Mit jelent, ha a kék szín egyre sötétebb?', 'a víz egyre mélyebb', ['a hegy egyre magasabb', 'egyre hidegebb van', 'a folyó egyre gyorsabb'], 'A sötétebb kék mélyebb vizet jelöl.'],
  [2, 'Mit mutat meg a méretarány?', 'hányszor kisebb a térkép a valóságnál', ['merre van észak', 'milyen magas a hegy', 'mi a város neve'], 'Például: 1 cm a térképen = 1 km a valóságban.'],
  [2, 'Mire használjuk az iránytűt?', 'a világtájak meghatározására', ['a hőmérséklet mérésére', 'a távolság mérésére', 'az idő mérésére'], 'Az iránytű tűje mindig észak felé mutat.'],
  [2, 'Mit tegyél, hogy a térkép iránya egyezzen a valósággal?', 'tájolom: a térkép északját észak felé fordítom', ['fejjel lefelé tartom', 'összehajtom', 'nem számít, hogyan tartom'], 'Ezt hívjuk a térkép tájolásának.']
];
const scaleQ = () => {
  const k = pick([1, 2, 5, 10]), n = ri(2, 9);
  return Math.random() < .6
    ? { type: 'input', prompt: `A térképen 1 cm a valóságban ${k} km. Két falu a térképen ${n} cm-re van egymástól. Hány km a távolság a valóságban?`, answer: n * k, hint: `Minden centiméter ${k} km. Szorozd meg: ${n} · ${k}.` }
    : { type: 'input', prompt: `A térképen 1 cm a valóságban ${k} km. Két város a valóságban ${n * k} km-re van egymástól. Hány cm a távolság a térképen?`, answer: n, hint: `Hányszor van meg ${azN(n * k)} ${n * k} km-ben ${azN(k)} ${k} km? Oszd el: ${n * k} : ${k}.` };
};
K4.terkepolv = L => {
  const r = Math.random(), fact = () => factQ(pick(MAP_FACTS.filter(f => f[0] === Math.min(L, 2))));
  if (L === 1) return r < .45 ? symQ() : r < .7 ? colorQ() : fact();
  if (L === 2) return r < .3 ? symQ() : r < .5 ? colorQ() : r < .8 ? fact() : scaleQ();
  return r < .5 ? scaleQ() : r < .7 ? symQ() : r < .85 ? colorQ() : fact();
};
/* ---------- NAT 2020 / kerettanterv: further units of grade 4 ---------- */
const topicFrom = (facts, extras) => L => { const ex = (extras[L] || []).filter(Boolean); if (ex.length && Math.random() < ex.length * .15) return pick(ex)(L); const pool = facts.filter(f => f[0] === L); return factQ(pick(pool.length ? pool : facts)); };

/* Hang és fény */
const SOUND_LIGHT = [
  [1, 'Mi továbbítja a hangot a fülünkig?', 'a levegő rezgése', ['a fény', 'a szél', 'a meleg'], 'A hangforrás rezeg, a rezgést a levegő viszi tovább a fülünkig.'],
  [1, 'Mivel érzékeljük a hangokat?', 'a fülünkkel', ['a szemünkkel', 'az orrunkkal', 'a nyelvünkkel'], 'A hallás érzékszerve a fül.'],
  [1, 'Mi keletkezik, ha egy tárgy útját állja a fénynek?', 'árnyék', ['szivárvány', 'visszhang', 'tükörkép'], 'A fény nem tud átmenni az átlátszatlan tárgyon, mögötte sötét folt, árnyék lesz.'],
  [1, 'Mi veri vissza a fényt, úgyhogy látjuk benne magunkat?', 'a tükör', ['a fal', 'a fa', 'a kő'], 'A sima, fényes felület visszaveri a fényt.'],
  [1, 'Melyik hang mély?', 'a medve brummogása', ['a kismadár csipogása', 'a síp hangja', 'a szúnyog zümmögése'], 'A nagy testű állatok és a nagy hangszerek hangja általában mély.'],
  [2, 'Mi a visszhang?', 'a hang visszaverődése egy falról vagy hegyoldalról', ['a nagyon halk hang', 'a madarak éneke', 'a fény visszaverődése'], 'A hang nekiütközik egy nagy felületnek, és visszajön hozzánk.'],
  [2, 'Hogyan terjed a fény?', 'egyenes vonalban', ['csak körbe-körbe', 'cikcakkban', 'csak felfelé'], 'Ezért nem látunk be a sarok mögé.'],
  [2, 'Mivé bontja a prizma a fehér fényt?', 'a szivárvány színeire', ['fekete és fehér csíkokra', 'hanggá', 'meleggé'], 'A fehér fény valójában sok szín keveréke.'],
  [2, 'Miért hallunk hangot, amikor megpendítjük a gitár húrját?', 'mert a húr rezeg', ['mert a húr világít', 'mert a húr meleg lesz', 'mert a húr elszakad'], 'Minden hang rezgésből születik.'],
  [2, 'Mit tehetsz a füled védelmében?', 'nem hallgatok túl hangos zenét fülhallgatóval', ['mindig nagyon hangosan hallgatok zenét', 'ceruzával tisztítom a fülem', 'semmit sem kell tennem'], 'A túl erős hang tartósan károsíthatja a hallást.'],
  [3, 'Miért nincs hang a világűrben?', 'mert nincs levegő, ami továbbítaná', ['mert túl hideg van', 'mert túl sötét van', 'mert túl messze van a Nap'], 'A hanghoz kell valami (levegő, víz), ami rezgésbe jön.'],
  [3, 'Mikor a legrövidebb az árnyékunk egy napsütéses napon?', 'délben', ['reggel', 'este', 'egész nap ugyanakkora'], 'Délben áll a Nap a legmagasabban, ezért ekkor a legrövidebb az árnyék.'],
  [3, 'Miért látjuk a Holdat éjszaka?', 'mert visszaveri a Nap fényét', ['mert maga világít', 'mert a Föld megvilágítja lámpákkal', 'mert benne tűz ég'], 'A Hold nem fényforrás, csak visszaveri a fényt.'],
  [3, 'Mi szükséges ahhoz, hogy lássunk egy tárgyat?', 'a tárgyról fény jusson a szemünkbe', ['a tárgy legyen hangos', 'a tárgy legyen meleg', 'csukott szem'], 'Sötétben ezért nem látunk semmit.']
];
const LIGHT_SORT = L => sortQ('Átlátszó, áttetsző vagy átlátszatlan? Válogasd szét!', { 'átlátszó': ['ablaküveg', 'tiszta víz', 'celofán', 'szemüveglencse'], 'áttetsző': ['tejüveg', 'sütőpapír', 'jégvirágos ablak', 'vékony függöny'], 'átlátszatlan': ['fa', 'kő', 'karton', 'tégla', 'vaslap'] }, L === 1 ? 1 : 2, { hint: 'Átlátszó: tisztán átlátsz rajta. Áttetsző: átjut a fény, de homályosan látsz. Átlátszatlan: a fény nem jut át.' });
K4.hangfeny = topicFrom(SOUND_LIGHT, { 1: [LIGHT_SORT], 2: [LIGHT_SORT], 3: [LIGHT_SORT] });

/* Mozgás */
const MOTION = [
  [1, 'Hogyan mozog a hal?', 'úszik', ['repül', 'ugrik', 'kúszik'], 'A hal uszonyaival úszik a vízben.'],
  [1, 'Hogyan mozog a kígyó?', 'kúszik', ['repül', 'fut', 'ugrik'], 'Nincs lába, a testével kígyózva halad.'],
  [1, 'Melyik állat repül?', 'a denevér', ['a vakond', 'a sün', 'a csiga'], 'A denevér emlős, de bőrszárnyaival repül.'],
  [1, 'Mi segíti a kacsát az úszásban?', 'az úszóhártyás lába', ['a hosszú farka', 'a csőre', 'a fülei'], 'Az ujjai között bőrhártya van, mint egy evező.'],
  [1, 'Mi segíti a vakondot az ásásban?', 'a lapátszerű mellső lába', ['a hosszú farka', 'a szárnya', 'a nagy füle'], 'Erős, széles mellső lábával túrja a földet.'],
  [2, 'Milyen mozgás, amikor az elinduló autó egyre gyorsabban megy?', 'gyorsuló mozgás', ['egyenletes mozgás', 'lassuló mozgás', 'nem mozog'], 'Ha egyre nagyobb lesz a sebesség, a mozgás gyorsuló.'],
  [2, 'Milyen mozgás, amikor a mozgólépcső mindig ugyanolyan sebesen halad?', 'egyenletes mozgás', ['gyorsuló mozgás', 'lassuló mozgás', 'ütközés'], 'Ha a sebesség nem változik, a mozgás egyenletes.'],
  [2, 'Mi történik, amikor a biciklis fékez?', 'lassul a mozgása', ['gyorsul a mozgása', 'egyenletesen halad tovább', 'felfelé repül'], 'A fékezés csökkenti a sebességet.'],
  [2, 'Mi segíti a madarat a repülésben?', 'a szárnya, a tollai és a könnyű csontjai', ['a nehéz csontjai', 'a négy lába', 'a pikkelyei'], 'A madár csontjai üregesek, ezért könnyűek.'],
  [2, 'Mivel kapaszkodik a mókus a fán?', 'éles karmaival', ['úszóhártyájával', 'a csőrével', 'a patájával'], 'Ügyesen fut fel a fatörzsön, és ágról ágra ugrál.'],
  [2, 'Melyik a ló leglassabb járásmódja?', 'lépés', ['ügetés', 'vágta', 'galopp'], 'A ló járásmódjai: lépés, ügetés, vágta (galopp).'],
  [3, 'Mi segíti a lovat a gyors futásban?', 'hosszú, erős lábai és kemény patái', ['rövid lábai', 'úszóhártyája', 'szárnyai'], 'A ló testfelépítése a gyors futáshoz alkalmazkodott.'],
  [3, 'Mi történik, amikor két biliárdgolyó összeütközik?', 'megváltozik a mozgásuk iránya és sebessége', ['mindkettő megáll örökre', 'összeolvadnak', 'semmi sem változik'], 'Ütközéskor a testek mozgása megváltozik.'],
  [3, 'Miért áramvonalas a hal teste?', 'hogy könnyebben haladjon a vízben', ['hogy jobban lásson', 'hogy repülni tudjon', 'hogy melegebb legyen'], 'A hegyes, sima test könnyen hasítja a vizet.'],
  [3, 'Melyik szárazföldi állat a leggyorsabb futó?', 'a gepárd', ['a ló', 'a nyúl', 'az elefánt'], 'Rövid távon a gepárd fut a leggyorsabban.']
];
const MOVE_SORT = L => sortQ('Hogyan mozognak? Válogasd szét!', { 'repül': [['fecske', '🐦'], ['denevér', '🦇'], ['lepke', '🦋'], ['méh', '🐝']], 'úszik': [['ponty', '🐟'], ['delfin', '🐬'], ['bálna', '🐋']], 'ugrik': [['béka', '🐸'], ['kenguru', '🦘'], ['szöcske', '🦗']], 'kúszik, csúszik': [['kígyó', '🐍'], ['csiga', '🐌'], ['giliszta', '🪱']] }, L === 3 ? 2 : 1, { hint: 'Gondold végig, mije van az állatnak: szárnya, uszonya, erős hátsó lába, vagy egyáltalán nincs lába.' });
K4.mozgas = topicFrom(MOTION, { 1: [MOVE_SORT], 2: [MOVE_SORT], 3: [MOVE_SORT] });

/* Haszonnövények, háziállatok, idénygyümölcsök */
const FARM = [
  [1, 'Mit kapunk a tehéntől?', 'tejet', ['gyapjút', 'tojást', 'mézet'], 'A tehén tejéből vaj, sajt, túró is készül.'],
  [1, 'Mit kapunk a juhtól?', 'gyapjút', ['tojást', 'mézet', 'tollat'], 'A juh gyapjából fonal, abból pulóver készül.'],
  [1, 'Mit kapunk a méhektől?', 'mézet', ['tejet', 'gyapjút', 'tojást'], 'A méhek a virágok nektárjából készítik.'],
  [1, 'Hogy hívják a tehén kicsinyét?', 'borjú', ['csikó', 'bárány', 'malac'], 'Tehén – borjú, ló – csikó, juh – bárány, disznó – malac.'],
  [1, 'Hogy hívják a ló kicsinyét?', 'csikó', ['borjú', 'gida', 'malac'], 'Tehén – borjú, ló – csikó, juh – bárány, disznó – malac.'],
  [1, 'Hogy hívják a juh kicsinyét?', 'bárány', ['csikó', 'borjú', 'gida'], 'Tehén – borjú, ló – csikó, juh – bárány, kecske – gida.'],
  [1, 'Hogy hívják a kecske kicsinyét?', 'gida', ['bárány', 'csikó', 'borjú'], 'A kecske kicsinye a gida.'],
  [1, 'Melyik növény magjából lesz a liszt, abból pedig a kenyér?', 'a búza', ['a napraforgó', 'a cukorrépa', 'a burgonya'], 'A búzát learatják, megőrlik, a lisztből kenyeret sütnek.'],
  [2, 'Miből készül a cukor nálunk?', 'cukorrépából', ['búzából', 'burgonyából', 'napraforgóból'], 'A cukorrépa gyökerében sok cukor van.'],
  [2, 'Melyik növény magjából préselnek étolajat?', 'a napraforgóéból', ['a búzáéból', 'a cukorrépáéból', 'a burgonyáéból'], 'A napraforgó és a repce magjából olaj készül.'],
  [2, 'Melyik részét esszük a burgonyának?', 'a gumóját', ['a virágát', 'a levelét', 'a termését'], 'A gumó a föld alatt fejlődik.'],
  [2, 'Mi a neve a tyúk párjának?', 'kakas', ['bika', 'kos', 'bak'], 'Tyúk – kakas, tehén – bika, juh – kos, kecske – bak.'],
  [2, 'Mi a neve a tehén párjának?', 'bika', ['kakas', 'kos', 'kan'], 'Tyúk – kakas, tehén – bika, juh – kos, disznó – kan.'],
  [2, 'Mi a neve a juh párjának?', 'kos', ['bika', 'bak', 'kakas'], 'Juh – kos, kecske – bak, tehén – bika.'],
  [2, 'Melyik gyümölcs érik nálunk ősszel?', 'a szőlő', ['a cseresznye', 'a kajszibarack', 'a görögdinnye'], 'Ősszel érik a szőlő, az alma, a dió.'],
  [2, 'Melyik gyümölcs érik nálunk kora nyáron?', 'a cseresznye', ['a szőlő', 'a dió', 'a gesztenye'], 'Júniusban érik a cseresznye.'],
  [3, 'Miért jó az idényzöldséget és -gyümölcsöt választani?', 'frissebb, és nem kell messziről szállítani', ['mert drágább', 'mert télen terem', 'mert nincs benne vitamin'], 'Ami nálunk éppen megérik, azt nem kell sokáig szállítani és tárolni.'],
  [3, 'Mi a háziállat?', 'olyan állat, amelyet az ember tart és gondoz', ['olyan állat, amely csak az erdőben él', 'csak a kutya', 'minden vadon élő állat'], 'A háziállatokat az ember szelídítette meg, és gondoskodik róluk.'],
  [3, 'Mi a haszonnövény?', 'olyan növény, amelyet az ember termeszt valamilyen haszonért', ['minden vadvirág', 'a gyom', 'csak a fa'], 'Például élelemnek, takarmánynak, olajnak, cukornak.'],
  [3, 'Miből készül a vászon (régen nagyon sokat termesztették)?', 'lenből vagy kenderből', ['búzából', 'cukorrépából', 'tökből'], 'A len és a kender szárának rostjaiból fonalat, abból vásznat szőttek.']
];
const BREAD = { type: 'build', prompt: 'Hogyan lesz a búzából kenyér? Rakd sorba! Koppints rájuk sorban.', answer: ['vetés', 'aratás', 'őrlés', 'sütés'], hint: 'Először elvetik a búzát, nyáron learatják, a malomban megőrlik lisztté, végül a pék kenyeret süt.', explain: 'vetés → aratás → őrlés → sütés' };
const breadQ = () => ({ ...BREAD, tiles: shuffle(BREAD.answer) });
const FARM_SORT = L => Math.random() < .5
  ? sortQ('Háziállat vagy vadon élő állat? Válogasd szét!', { 'háziállat': [['tehén', '🐄'], ['tyúk', '🐔'], ['kecske', '🐐'], ['liba', '🪿'], ['ló', '🐴'], ['juh', '🐑']], 'vadon élő': [['róka', '🦊'], ['őz', '🦌'], ['vaddisznó', '🐗'], ['mókus', '🐿️'], ['farkas', '🐺']] }, L === 1 ? 2 : 3, { hint: 'A háziállatokról az ember gondoskodik. A vadon élők maguk keresik a táplálékukat.' })
  : sortQ('Mikor érik nálunk? Válogasd szét!', { 'tavasszal': ['spárga', 'sóska', 'újhagyma', 'retek'], 'nyáron': ['cseresznye', 'kajszibarack', 'görögdinnye', 'paradicsom', 'uborka'], 'ősszel': ['szőlő', 'alma', 'dió', 'tök', 'gesztenye'] }, L === 3 ? 2 : 1, { hint: 'Tavasszal a korai zöldségek, nyáron a cseresznye, a barack és a dinnye, ősszel a szőlő, az alma és a dió.' });
K4.haszon = topicFrom(FARM, { 1: [FARM_SORT], 2: [FARM_SORT, breadQ], 3: [FARM_SORT, breadQ] });

/* Környezetvédelem */
const ECO = [
  [1, 'Melyik szelektív kukába dobod a régi újságot?', 'a kékbe (papír)', ['a sárgába (műanyag)', 'a zöldbe (üveg)', 'a barnába (bio)'], 'Kék: papír. Sárga: műanyag és fém. Zöld: üveg. Barna: komposztálható hulladék.'],
  [1, 'Melyik szelektív kukába dobod az üres műanyag flakont?', 'a sárgába (műanyag)', ['a kékbe (papír)', 'a zöldbe (üveg)', 'a barnába (bio)'], 'Kék: papír. Sárga: műanyag és fém. Zöld: üveg. Barna: komposztálható hulladék.'],
  [1, 'Melyik szelektív kukába dobod az üres befőttesüveget?', 'a zöldbe (üveg)', ['a kékbe (papír)', 'a sárgába (műanyag)', 'a barnába (bio)'], 'Kék: papír. Sárga: műanyag és fém. Zöld: üveg. Barna: komposztálható hulladék.'],
  [1, 'Hogyan takarékoskodhatsz a vízzel fogmosáskor?', 'elzárom a csapot, amíg mosom a fogam', ['végig folyatom a vizet', 'kétszer annyi vizet használok', 'nem mosok fogat'], 'Így sok liter víz marad meg minden nap.'],
  [1, 'Mit tegyél, ha kimész a szobából?', 'lekapcsolom a villanyt', ['égve hagyom a villanyt', 'bekapcsolom a tévét is', 'kinyitom az ablakot'], 'Így áramot takarítunk meg.'],
  [1, 'Szabad-e leszakítani egy védett virágot?', 'nem, a védett növényeket nem szabad leszedni', ['igen, ha szép', 'igen, ha csak egyet', 'igen, ha senki sem látja'], 'A védett növényeket és állatokat a törvény is óvja.'],
  [2, 'Mi kerülhet a komposztba?', 'almacsutka, krumplihéj, falevél', ['műanyag zacskó', 'elem', 'üvegpalack'], 'A komposztban a növényi maradékokból értékes táptalaj lesz.'],
  [2, 'Hová kerüljön a lemerült elem?', 'külön elemgyűjtőbe (például a boltban)', ['a kommunális kukába', 'a komposztba', 'a patakba'], 'Az elemben mérgező anyagok vannak.'],
  [2, 'Melyik bomlik le a leggyorsabban a természetben?', 'a banánhéj', ['a műanyag palack', 'az üvegpalack', 'az alumíniumdoboz'], 'A növényi maradékokat a lebontók néhány hét alatt lebontják.'],
  [2, 'Melyik megújuló energiaforrás?', 'a napenergia', ['a szén', 'a kőolaj', 'a földgáz'], 'Megújuló: nap, szél, víz. Ezek nem fogynak el.'],
  [2, 'Miért jó a szelektív hulladékgyűjtés?', 'mert a szétválogatott hulladékból új dolgok készülhetnek', ['mert így több lesz a szemét', 'mert így szebb a kuka', 'nem jó semmire'], 'Ezt hívjuk újrahasznosításnak.'],
  [2, 'Mi a nemzeti park célja?', 'hogy megvédje egy táj élővilágát és értékeit', ['hogy gyárat építsenek benne', 'hogy szemetet gyűjtsenek oda', 'hogy kivágják az erdőt'], 'Hazánkban 10 nemzeti park van.'],
  [3, 'Melyik nem megújuló energiaforrás?', 'a kőolaj', ['a szélenergia', 'a napenergia', 'a víz energiája'], 'A szén, a kőolaj és a földgáz egyszer elfogy, és szennyezi a levegőt.'],
  [3, 'Mi szennyezi a levegőt?', 'az autók és gyárak füstje', ['a fák', 'a szél', 'az eső'], 'Ezért jó gyalog, biciklivel vagy tömegközlekedéssel menni.'],
  [3, 'Mit jelent az újrahasznosítás?', 'a hulladékból új terméket készítenek', ['a szemetet elássák', 'a szemetet elégetik', 'mindent kidobunk'], 'Például a régi papírból új füzet lehet.'],
  [3, 'Hazánk legnagyobb (legnehezebb) repülő madara, fokozottan védett:', 'a túzok', ['a fecske', 'a veréb', 'a cinege'], 'A túzok az Alföld füves pusztáin él.'],
  [3, 'Mi volt az ártéri (fok-) gazdálkodás lényege?', 'az áradó folyó vizét csatornákon vezették az árterekre, és ott halásztak, legeltettek', ['a folyót teljesen elzárták', 'az ártéren gyárakat építettek', 'a folyóból kiszivattyúzták a vizet'], 'Az emberek a természet ritmusához igazodtak, és megőrizték az ártér élővilágát.']
];
const BIN_SORT = L => sortQ('Melyik kukába való? Válogasd szét!', { '🟦 papír': ['újság', 'kartondoboz', 'régi füzet', 'papírzacskó'], '🟨 műanyag': ['műanyag flakon', 'joghurtos pohár', 'fóliazacskó', 'üdítős kupak'], '🟩 üveg': ['befőttesüveg', 'üvegpalack', 'parfümös üveg'], '🟫 bio': ['almacsutka', 'banánhéj', 'krumplihéj', 'falevél'] }, L === 3 ? 2 : 1, { hint: 'Kék: papír. Sárga: műanyag. Zöld: üveg. Barna: komposztálható, növényi hulladék.' });
K4.kornyvedelem = topicFrom(ECO, { 1: [BIN_SORT], 2: [BIN_SORT], 3: [BIN_SORT] });

/* Idő és naptár */
const MONTHS = ['január', 'február', 'március', 'április', 'május', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december'];
const DAYS31 = ['január', 'március', 'május', 'július', 'augusztus', 'október', 'december'];
const TIME_FACTS = [
  [1, 'Hány nap van egy héten?', '7', ['5', '10', '12'], 'Hétfő, kedd, szerda, csütörtök, péntek, szombat, vasárnap.'],
  [1, 'Hány hónapból áll egy év?', '12', ['10', '7', '52'], 'Januártól decemberig 12 hónap.'],
  [1, 'Melyik a téli hónap?', 'január', ['július', 'április', 'szeptember'], 'Téli hónapok: december, január, február.'],
  [1, 'Melyik a nyári hónap?', 'július', ['január', 'október', 'március'], 'Nyári hónapok: június, július, augusztus.'],
  [1, 'Melyik napszak jön a délután után?', 'este', ['reggel', 'délelőtt', 'dél'], 'Reggel, délelőtt, dél, délután, este, éjszaka.'],
  [1, 'Melyik évszakban van a karácsony?', 'télen', ['nyáron', 'tavasszal', 'ősszel'], 'Karácsony december 24–26.'],
  [2, 'Hány napból áll egy év?', '365 (szökőévben 366)', ['100', '300', '52'], 'Szökőévben február 29 napos.'],
  [2, 'Hány napos a február szökőévben?', '29', ['28', '30', '31'], 'Négyévente van szökőév.'],
  [2, 'Hány év egy évtized?', '10', ['100', '5', '1000'], 'Évtized: 10 év. Évszázad: 100 év. Évezred: 1000 év.'],
  [2, 'Hány év egy évszázad?', '100', ['10', '50', '1000'], 'Évtized: 10 év. Évszázad: 100 év. Évezred: 1000 év.'],
  [2, 'Hány hét van körülbelül egy évben?', '52', ['12', '30', '100'], '365 nap : 7 = 52 hét és 1 nap.'],
  [3, 'Hány napos a november?', '30', ['31', '28', '29'], 'Az öklödön számolhatod: a bütyök 31 napos hónap, a mélyedés 30 (vagy február).'],
  [3, 'Melyik évszázadban élünk?', 'a 21. században', ['a 20. században', 'a 19. században', 'a 2. században'], 'A 2001 és 2100 közötti évek tartoznak a 21. századba.'],
  [3, 'Mit mutat a naptár?', 'az év napjait, heteit és hónapjait', ['a hőmérsékletet', 'a világtájakat', 'az időjárást'], 'A naptárban az ünnepeket és a fontos dátumokat is megtaláljuk.']
];
const monthsBuild = L => { const st = ri(0, L === 3 ? 11 : 8), n = L === 1 ? 3 : 4, ans = Array.from({ length: n }, (_, i) => MONTHS[(st + i) % 12]); return { type: 'build', prompt: 'Rakd sorba a hónapokat! Koppints rájuk sorban.', answer: ans, tiles: shuffle(ans), hint: 'Január, február, március, április, május, június, július, augusztus, szeptember, október, november, december.', explain: ans.join(' → ') }; };
const lifeBuild = () => { const ans = ['csecsemőkor', 'kisgyermekkor', 'iskoláskor', 'serdülőkor', 'felnőttkor', 'időskor']; const k = ri(0, 2), part = ans.slice(k, k + 4); return { type: 'build', prompt: 'Rakd sorba az ember életszakaszait! Koppints rájuk sorban.', answer: part, tiles: shuffle(part), hint: 'Csecsemőkor, kisgyermekkor, iskoláskor, serdülőkor, felnőttkor, időskor.', explain: part.join(' → ') }; };
const monthDays = () => { const m = pick(MONTHS), d = m === 'február' ? '28 vagy 29' : DAYS31.includes(m) ? '31' : '30'; return mcq(`Hány napos ${artOf(m)} <b>${m}</b>?`, d, ['31', '30', '28 vagy 29', '27'].filter(x => x !== d).slice(0, 3), { fmt: v => v, hint: 'Ökölszámolás: a bütykök a 31 napos hónapok, a mélyedések a 30 naposak (és a február).' }); };
K4.ido = topicFrom(TIME_FACTS, { 1: [monthsBuild], 2: [monthsBuild, lifeBuild], 3: [lifeBuild, monthDays] });

/* additions to existing topics */
SPACE_FACTS.push(
  [2, 'Mi az a csillagkép?', 'csillagok csoportja, amelyet egy alakzatnak képzelünk', ['egy bolygó', 'egy holdfázis', 'egy felhő'], 'Ilyen a Göncölszekér, az Orion vagy a Kis Göncöl.'],
  [2, 'Melyik csillagkép segít megtalálni a Sarkcsillagot?', 'a Göncölszekér', ['az Orion', 'a Skorpió', 'a Hattyú'], 'A Göncölszekér hátsó két csillagát meghosszabbítva eljutunk a Sarkcsillaghoz.'],
  [3, 'Ki fordította elsőként távcsövét az égbolt felé, és fedezte fel a Jupiter holdjait?', 'Galileo Galilei', ['Kolumbusz Kristóf', 'Isaac Newton', 'Neil Armstrong'], '1609-ben vizsgálta az eget távcsővel.'],
  [3, 'Ki volt az első magyar űrhajós?', 'Farkas Bertalan', ['Neil Armstrong', 'Jurij Gagarin', 'Kapu Tibor'], 'Farkas Bertalan 1980-ban repült az űrbe; Kapu Tibor 2025-ben, a második magyarként.'],
  [3, 'Mire való a távcső?', 'a távoli tárgyakat közelebbinek és nagyobbnak mutatja', ['a hőmérsékletet méri', 'a hangot erősíti', 'az időt méri'], 'A csillagászok távcsővel vizsgálják az égitesteket.']);
MAP_FACTS.push(
  [2, 'Melyik térkép mutatja a megyéket, a határokat és a településeket?', 'a közigazgatási térkép', ['a domborzati térkép', 'a turistatérkép', 'az alaprajz'], 'A közigazgatási térképen minden megye más színű.'],
  [2, 'Melyik térkép mutatja színekkel a hegyeket, dombokat és síkságokat?', 'a domborzati térkép', ['a közigazgatási térkép', 'az autóstérkép', 'az alaprajz'], 'Zöld: síkság, sárga: dombság, barna: hegység.'],
  [2, 'Melyik térképen találod a jelzett turistautakat?', 'a turistatérképen', ['az autóstérképen', 'a közigazgatási térképen', 'a földgömbön'], 'Az erdei utakat színes jelzések (pl. kék sáv, piros kereszt) mutatják.'],
  [2, 'Melyik térképet használod, ha autóval utazol?', 'az autóstérképet', ['a turistatérképet', 'a domborzati térképet', 'az alaprajzot'], 'Ezen az utak, az autópályák és a benzinkutak látszanak.']);
MORE.health.push(
  [1, 'Hová mész, ha beteg vagy, és meg kell vizsgálni?', 'a háziorvoshoz (körzeti orvoshoz)', ['a postára', 'a fodrászhoz', 'a pékségbe'], 'A háziorvos megvizsgál, és ha kell, gyógyszert ír fel.'],
  [1, 'Hol kapod meg az orvos által felírt gyógyszert?', 'a gyógyszertárban (patikában)', ['a könyvtárban', 'a játékboltban', 'az iskolában'], 'A gyógyszerész adja ki a gyógyszert.'],
  [2, 'Hogyan védheted a szemedet?', 'jó fénynél olvasok, és szünetet tartok a képernyő előtt', ['sötétben olvasok', 'egész nap a telefont nézem', 'a napba nézek'], 'A szem a legfontosabb érzékszervünk, vigyázz rá!'],
  [2, 'Mi okozhat túlsúlyt?', 'sok édesség és kevés mozgás', ['sok zöldség', 'sok víz', 'sok alvás'], 'A kiegyensúlyozott étrend és a mozgás segít megőrizni az egészséget.'],
  [3, 'Mi jellemző az influenzára?', 'magas láz, fáradtság, izomfájdalom', ['csak egy kis orrfolyás', 'viszkető pöttyök', 'fogfájás'], 'Az influenza súlyosabb a náthánál, ilyenkor pihenni kell.'],
  [3, 'Hová viszik a mentők a súlyos beteget?', 'a kórházba', ['a gyógyszertárba', 'az iskolába', 'a fogorvoshoz'], 'A kórházban orvosok és ápolók gyógyítják a betegeket.']);
/* item-based generators: many different questions from the sort lists */
const fromGroups = (groups, ask, hint, opts = {}) => () => { const bins = Object.keys(groups), b = pick(bins), it = pick(groups[b]), w = Array.isArray(it) ? it[0] : it, em = Array.isArray(it) ? it[1] : '';
  return { type: 'choice', prompt: ask(w), visual: em ? `<div class="big-emoji">${em}</div>` : undefined, answer: b, options: (opts.keep ? bins : shuffle(bins)).map(v => ({ value: v, html: v })), answerText: b, hint }; };
const lightItem = fromGroups({ 'átlátszó': ['ablaküveg', 'tiszta víz', 'celofán', 'szemüveglencse', 'befőttesüveg'], 'áttetsző': ['tejüveg', 'sütőpapír', 'jégvirágos ablak', 'vékony függöny', 'zsírpapír'], 'átlátszatlan': ['fa', 'kő', 'karton', 'tégla', 'vaslap', 'könyv'] },
  w => `Átlátszó, áttetsző vagy átlátszatlan: <b>${w}</b>?`, 'Átlátszó: tisztán átlátsz rajta. Áttetsző: átjut a fény, de homályosan látsz. Átlátszatlan: a fény nem jut át.', { keep: true });
const moveItem = fromGroups({ 'repül': [['fecske', '🐦'], ['denevér', '🦇'], ['lepke', '🦋'], ['méh', '🐝'], ['sas', '🦅'], ['katica', '🐞']], 'úszik': [['ponty', '🐟'], ['delfin', '🐬'], ['bálna', '🐋'], ['cápa', '🦈']], 'ugrik': [['béka', '🐸'], ['kenguru', '🦘'], ['szöcske', '🦗']], 'kúszik, csúszik': [['kígyó', '🐍'], ['csiga', '🐌'], ['giliszta', '🪱']] },
  w => `Hogyan mozog ${artOf(w)} <b>${w}</b>?`, 'Gondold végig, mije van az állatnak: szárnya, uszonya, erős hátsó lába, vagy egyáltalán nincs lába.');
const binItem = fromGroups({ 'kék (papír)': ['újság', 'kartondoboz', 'régi füzet', 'papírzacskó', 'tojástartó'], 'sárga (műanyag)': ['műanyag flakon', 'joghurtos pohár', 'fóliazacskó', 'üdítős kupak', 'samponos flakon'], 'zöld (üveg)': ['befőttesüveg', 'üvegpalack', 'parfümös üveg', 'lekváros üveg'], 'barna (bio)': ['almacsutka', 'banánhéj', 'krumplihéj', 'falevél', 'levágott fű'] },
  w => `Melyik szelektív kukába való: <b>${w}</b>?`, 'Kék: papír. Sárga: műanyag. Zöld: üveg. Barna: komposztálható, növényi hulladék.', { keep: true });
const YOUNG = [['tehén', 'borjú'], ['ló', 'csikó'], ['juh', 'bárány'], ['disznó', 'malac'], ['kecske', 'gida'], ['tyúk', 'csibe'], ['kutya', 'kölyökkutya'], ['macska', 'kiscica'], ['kacsa', 'kiskacsa']];
const youngItem = () => { const [a, y] = pick(YOUNG); return mcq(`Hogy hívják ${artOf(a)} <b>${a}</b> kicsinyét?`, y, shuffle(YOUNG.filter(x => x[1] !== y)).slice(0, 3).map(x => x[1]), { fmt: v => v, hint: 'Tehén – borjú, ló – csikó, juh – bárány, disznó – malac, kecske – gida, tyúk – csibe.' }); };
const PRODUCT = [['tehén', 'tej'], ['juh', 'gyapjú'], ['tyúk', 'tojás'], ['méh', 'méz'], ['liba', 'toll'], ['búza', 'liszt'], ['napraforgó', 'étolaj'], ['szőlő', 'must'], ['len', 'vászon']];
const productItem = () => { const [a, p] = pick(PRODUCT); return mcq(`Mit ad nekünk, vagy mi készül belőle: <b>${a}</b>?`, p, shuffle(PRODUCT.filter(x => x[1] !== p)).slice(0, 3).map(x => x[1]), { fmt: v => v, hint: 'Tehén – tej, juh – gyapjú, tyúk – tojás, méh – méz, búza – liszt, napraforgó – olaj, cukorrépa – cukor.' }); };
const monthAfter = () => { const i = ri(0, 11), m = MONTHS[i], nx = MONTHS[(i + 1) % 12]; return mcq(`Melyik hónap következik ${m} után?`, nx, shuffle(MONTHS.filter(x => x !== nx && x !== m)).slice(0, 3), { fmt: v => v, hint: MONTHS.join(', ') + '.' }); };
const seasonOf = () => { const i = ri(0, 11), m = MONTHS[i], s = ['tél', 'tél', 'tavasz', 'tavasz', 'tavasz', 'nyár', 'nyár', 'nyár', 'ősz', 'ősz', 'ősz', 'tél'][i]; return { type: 'choice', prompt: `Melyik évszakhoz tartozik <b>${m}</b>?`, answer: s, options: ['tavasz', 'nyár', 'ősz', 'tél'].map(v => ({ value: v, html: v })), answerText: s, hint: 'Tavasz: március, április, május. Nyár: június, július, augusztus. Ősz: szeptember, október, november. Tél: december, január, február.' }; };
K4.hangfeny = topicFrom(SOUND_LIGHT, { 1: [LIGHT_SORT, lightItem, lightItem], 2: [LIGHT_SORT, lightItem], 3: [LIGHT_SORT, lightItem] });
K4.mozgas = topicFrom(MOTION, { 1: [MOVE_SORT, moveItem, moveItem], 2: [MOVE_SORT, moveItem], 3: [MOVE_SORT, moveItem] });
K4.haszon = topicFrom(FARM, { 1: [FARM_SORT, youngItem, productItem], 2: [FARM_SORT, breadQ, productItem], 3: [FARM_SORT, breadQ, productItem] });
K4.kornyvedelem = topicFrom(ECO, { 1: [BIN_SORT, binItem, binItem], 2: [BIN_SORT, binItem], 3: [BIN_SORT, binItem] });
K4.ido = topicFrom(TIME_FACTS, { 1: [monthsBuild, monthAfter, seasonOf], 2: [monthsBuild, lifeBuild, monthAfter, seasonOf], 3: [lifeBuild, monthDays, monthAfter] });
/* ---------- Nagytájaink közelről: the six large regions, as taught in 4th grade notebooks ---------- */
// name, where, character, towns, sub-units, highest point [name, m, range], extras
const NT = [
  { n: 'Alpokalja', alt: 'Nyugat-magyarországi-peremvidék', where: 'az ország nyugati része', look: 'hegyek és dombok, erdők és rétek', climate: 'csapadékos, szeles', towns: ['Sopron', 'Kőszeg', 'Szombathely'], parts: ['Soproni-hegység', 'Kőszegi-hegység'], top: ['Írott-kő', 882, 'a Kőszegi-hegységben'] },
  { n: 'Dunántúli-dombvidék', alt: 'Dunántúli-dombság', where: 'az ország délnyugati része', look: 'dombságok és két kisebb hegység', climate: 'csapadékos', towns: ['Pécs', 'Kaposvár', 'Szekszárd'], parts: ['Somogyi-dombság', 'Zalai-dombság', 'Baranyai-dombság', 'Tolnai-dombság', 'Mecsek', 'Villányi-hegység'], top: ['Zengő', 680, 'a Mecsekben'], big: 'Pécs' },
  { n: 'Dunántúli-középhegység', alt: null, where: 'az ország északnyugati része, a Balaton északi oldalán', look: 'középhegységek, erdők', climate: 'csapadékos', towns: ['Veszprém', 'Tata', 'Tapolca'], parts: ['Keszthelyi-hegység', 'Balaton-felvidék', 'Bakony', 'Vértes', 'Gerecse', 'Budai-hegység', 'Pilis', 'Visegrádi-hegység'], top: ['Pilis-tető', 756, 'a Pilis hegységben'] },
  { n: 'Északi-középhegység', alt: null, where: 'az ország északi része', look: 'hazánk legmagasabb hegységei, erdők', climate: 'hűvösebb, csapadékos', towns: ['Eger', 'Miskolc', 'Gyöngyös', 'Salgótarján'], parts: ['Börzsöny', 'Cserhát', 'Mátra', 'Bükk', 'Zempléni-hegység', 'Aggteleki-karszt'], top: ['Kékes', 1014, 'a Mátrában'] },
  { n: 'Kisalföld', alt: null, where: 'az ország északnyugati sarka', look: 'sík vidék, folyók és szántóföldek', climate: 'mérsékelten csapadékos', towns: ['Győr', 'Mosonmagyaróvár'], parts: ['Szigetköz', 'Hanság'], top: null },
  { n: 'Alföld', alt: null, where: 'az ország középső és keleti része', look: 'hazánk legnagyobb, sík nagytája', climate: 'kevés csapadék, sok napsütés, forró nyár', towns: ['Debrecen', 'Szeged', 'Kecskemét', 'Szolnok'], parts: ['Hortobágy', 'Nyírség', 'Hajdúság', 'Kiskunság', 'Jászság'], top: null }
];
const NT3 = NT.slice(0, 3), ntName = r => r.n + (r.alt ? ` (${r.alt})` : '');
const ntHint = r => `${r.n}: ${r.where}; ${r.look}. Városai: ${r.towns.join(', ')}.${r.top ? ` Legmagasabb pontja: ${r.top[0]}, ${r.top[1]} m.` : ''}`;
const ntOthers = (r, pool) => shuffle(pool.filter(x => x !== r)).slice(0, 3).map(x => x.n);
const NT_GENS = {
  where: (r, pool) => mcq(`Hol fekszik hazánkban ${artOf(r.n)} <b>${r.n}</b>?`, r.where, shuffle(NT.filter(x => x !== r).map(x => x.where)).filter((v, i, a) => a.indexOf(v) === i && v !== r.where).slice(0, 3), { fmt: v => v, hint: ntHint(r) }),
  town: (r, pool) => { const t = pick(r.towns); return mcq(`Melyik nagytájon fekszik <b>${t}</b>?`, r.n, ntOthers(r, pool), { fmt: v => v, hint: ntHint(r) }); },
  part: (r, pool) => { const p = pick(r.parts); return mcq(`Melyik nagytájhoz tartozik: <b>${p}</b>?`, r.n, ntOthers(r, pool), { fmt: v => v, hint: ntHint(r) }); },
  top: (r, pool) => r.top ? mcq(`Mi ${artOf(r.n)} <b>${r.n}</b> legmagasabb pontja?`, r.top[0], NT.filter(x => x.top && x !== r).map(x => x.top[0]), { fmt: v => v, hint: `${r.top[0]} ${r.top[2]}, ${r.top[1]} m magas.` }) : null,
  height: (r, pool) => r.top ? mcq(`Milyen magas ${artOf(r.top[0])} <b>${r.top[0]}</b>, ${artOf(r.n)} ${r.n} legmagasabb pontja?`, `${r.top[1]} m`, NT.filter(x => x.top && x !== r).map(x => `${x.top[1]} m`), { fmt: v => v, hint: 'Írott-kő 882 m (Alpokalja), Pilis-tető 756 m (Dunántúli-középhegység), Zengő 680 m (Dunántúli-dombvidék), Kékes 1014 m (Északi-középhegység).' }) : null,
  peakOf: (r, pool) => r.top ? mcq(`Melyik nagytáj legmagasabb pontja ${artOf(r.top[0])} <b>${r.top[0]}</b> (${r.top[1]} m)?`, r.n, ntOthers(r, NT.filter(x => x.top)), { fmt: v => v, hint: ntHint(r) }) : null,
  look: (r, pool) => mcq(`Melyik nagytájra igaz: <b>${r.where}; ${r.look}</b>?`, r.n, ntOthers(r, pool), { fmt: v => v, hint: ntHint(r) })
};
const NT_FACTS = [
  [1, 'Melyik nagytáj fekszik a Balaton északi oldalán?', 'Dunántúli-középhegység', ['Dunántúli-dombvidék', 'Alpokalja', 'Kisalföld'], 'A Balaton-felvidék és a Bakony a Dunántúli-középhegység része.'],
  [1, 'Melyik nagytáj legnagyobb városa Pécs?', 'Dunántúli-dombvidék', ['Alpokalja', 'Dunántúli-középhegység', 'Alföld'], 'Pécs a Mecsek lábánál fekszik.'],
  [1, 'Mi a Dunántúli-dombvidék legnagyobb városa?', 'Pécs', ['Sopron', 'Győr', 'Veszprém'], 'A Mecsek déli lábánál fekszik.'],
  [1, 'Milyen az Alpokalja időjárása?', 'csapadékos, szeles', ['száraz, sok napsütéssel', 'egész évben forró', 'egész évben havas'], 'Az Alpok közelsége miatt sok eső esik.'],
  [2, 'Melyik két hegység tartozik az Alpokaljához?', 'a Soproni- és a Kőszegi-hegység', ['a Mecsek és a Villányi-hegység', 'a Bakony és a Vértes', 'a Mátra és a Bükk'], 'Mindkettő a nyugati határ mellett van.'],
  [2, 'Melyik két középhegység van a Dunántúli-dombvidéken?', 'a Mecsek és a Villányi-hegység', ['a Bakony és a Vértes', 'a Soproni- és a Kőszegi-hegység', 'a Mátra és a Bükk'], 'Mindkettő Baranya megyében van.'],
  [2, 'Melyik NEM a Dunántúli-dombvidék dombsága?', 'Cserhát', ['Somogyi-dombság', 'Baranyai-dombság', 'Tolnai-dombság'], 'A dombságai: Somogyi-, Zalai-, Baranyai- és Tolnai-dombság. A Cserhát az Északi-középhegység része.'],
  [2, 'Melyik hegységben van a Zengő?', 'a Mecsekben', ['a Bakonyban', 'a Kőszegi-hegységben', 'a Pilisben'], 'A Zengő a Mecsek legmagasabb csúcsa.'],
  [2, 'Melyik hegységben van az Írott-kő?', 'a Kőszegi-hegységben', ['a Soproni-hegységben', 'a Mecsekben', 'a Pilisben'], 'Az osztrák határon, Kőszeg közelében.'],
  [2, 'Melyik a Dunántúli-középhegység legnagyobb hegysége?', 'a Bakony', ['a Vértes', 'a Gerecse', 'a Pilis'], 'A Bakony a Balatontól északra húzódik.'],
  [3, 'Melyik a legmagasabb: Írott-kő, Pilis-tető vagy Zengő?', 'az Írott-kő (882 m)', ['a Pilis-tető (756 m)', 'a Zengő (680 m)', 'mind egyforma'], 'Írott-kő 882 m, Pilis-tető 756 m, Zengő 680 m.'],
  [3, 'Melyik a legalacsonyabb: Írott-kő, Pilis-tető vagy Zengő?', 'a Zengő (680 m)', ['az Írott-kő (882 m)', 'a Pilis-tető (756 m)', 'mind egyforma'], 'Írott-kő 882 m, Pilis-tető 756 m, Zengő 680 m.'],
  [3, 'Hány méterrel magasabb az Írott-kő (882 m) a Zengőnél (680 m)?', '202 méterrel', ['102 méterrel', '302 méterrel', '182 méterrel'], '882 − 680 = 202.'],
  [3, 'Hány méterrel magasabb a Pilis (756 m) a Zengőnél (680 m)?', '76 méterrel', ['56 méterrel', '86 méterrel', '176 méterrel'], '756 − 680 = 76.']
];
const NT_SORT = () => { const r3 = shuffle(NT3); return sortQ('Melyik nagytájhoz tartozik? Válogasd szét!', Object.fromEntries(r3.map(r => [r.n, [...new Set([...r.parts, ...r.towns])]])), 2, { hint: NT3.map(r => `${r.n}: ${[...r.parts, ...r.towns].join(', ')}`).join('. ') + '.' }); };
const NT_RIDDLES = [
  [['Nagytáj vagyok az ország nyugati részén.', 'Hegyek és dombok, erdők és rétek borítanak.', 'Csapadékos és szeles vagyok.', 'Rajtam van Sopron és Kőszeg, legmagasabb pontom az Írott-kő.'], 'Alpokalja', ['Dunántúli-dombvidék', 'Dunántúli-középhegység', 'Kisalföld']],
  [['Nagytáj vagyok az ország délnyugati részén.', 'Somogyi-, Zalai-, Baranyai- és Tolnai-dombság tartozik hozzám.', 'Két kisebb hegységem is van: a Mecsek és a Villányi-hegység.', 'Legnagyobb városom Pécs.'], 'Dunántúli-dombvidék', ['Alpokalja', 'Dunántúli-középhegység', 'Alföld']],
  [['Nagytáj vagyok a Dunántúlon.', 'A Balaton északi oldalán húzódom.', 'Legnagyobb hegységem a Bakony.', 'Legmagasabb pontom a Pilis, 756 m.'], 'Dunántúli-középhegység', ['Északi-középhegység', 'Alpokalja', 'Dunántúli-dombvidék']],
  [['Nagytáj vagyok az ország északi részén.', 'A Mátra, a Bükk és a Zempléni-hegység tartozik hozzám.', 'Eger és Miskolc is a közelemben van.', 'Rajtam van hazánk legmagasabb pontja, a Kékes.'], 'Északi-középhegység', ['Dunántúli-középhegység', 'Alpokalja', 'Kisalföld']]
];
K4.nagytaj = L => {
  const r = Math.random(), pool = L === 1 ? NT3 : NT, reg = pick(L === 3 ? NT : NT3);
  if (r < .12) return NT_SORT();
  if (r < .24) { const [cl, a, w] = pick(NT_RIDDLES.slice(0, L === 1 ? 3 : 4)); return riddleQ(cl, a, w); }
  if (r < .45) return factQ(pick(NT_FACTS.filter(f => f[0] === L)));
  const keys = L === 1 ? ['where', 'town', 'look', 'peakOf'] : L === 2 ? ['part', 'town', 'top', 'peakOf', 'where'] : ['height', 'part', 'top', 'peakOf', 'look'];
  for (;;) { const q = NT_GENS[pick(keys)](reg, pool); if (q) return q; }
};
/* ---------- separate quizzes: Hazánk folyói, Tavaink, Hegységeink, Dombságaink és síkságaink ---------- */
const isLakeFact = f => /tó\b|tava|Balaton|Hévíz/.test(f[1]) && !/Sió|Zala|Melyik tó vize gyógyvíz/.test(f[1]) || /Hévízi/.test(f[2]);
const isRiverFact = f => !isLakeFact(f) && /Duna|Tisza|Maros|Zagyva|Bodrog|Sió|Zala|Dráva|Ipoly|tiszavirág|Szeged|Budapest|leghosszabb folyó|Horvátország/.test(f[1] + ' ' + f[2]);
const GENERAL_WATER = RIVER_FACTS.filter(f => !isLakeFact(f) && !isRiverFact(f));
const RIVER_SPEC = RIVER_FACTS.filter(isRiverFact);

/* Hazánk folyói */
const RV = {
  'Duna': { into: 'a Fekete-tengerbe', towns: ['Budapest', 'Esztergom', 'Vác', 'Paks', 'Baja', 'Mohács', 'Dunaújváros'] },
  'Tisza': { into: 'a Dunába', towns: ['Szolnok', 'Szeged', 'Tiszaújváros', 'Vásárosnamény'] },
  'Rába': { into: 'a Mosoni-Dunába', towns: ['Szentgotthárd', 'Körmend', 'Sárvár'] },
  'Dráva': { into: 'a Dunába', towns: ['Barcs'] },
  'Mura': { into: 'a Drávába', towns: [] },
  'Ipoly': { into: 'a Dunába', towns: ['Balassagyarmat'] },
  'Sió': { into: 'a Dunába', towns: ['Siófok'] },
  'Zala': { into: 'a Balatonba', towns: ['Zalaegerszeg'] },
  'Kapos': { into: 'a Sióba', towns: ['Kaposvár'] },
  'Zagyva': { into: 'a Tiszába', towns: ['Hatvan', 'Jászberény'] },
  'Sajó': { into: 'a Tiszába', towns: ['Kazincbarcika'] },
  'Hernád': { into: 'a Sajóba', towns: [] },
  'Bodrog': { into: 'a Tiszába', towns: ['Sárospatak'] },
  'Szamos': { into: 'a Tiszába', towns: ['Csenger'] },
  'Körös': { into: 'a Tiszába', towns: ['Gyula', 'Békés', 'Szarvas'] },
  'Maros': { into: 'a Tiszába', towns: ['Makó'] }
};
const RV_NAMES = Object.keys(RV);
const RV_INTO = [...new Set(Object.values(RV).map(r => r.into))];
const INTO_NAME = { 'a Dunába': 'Duna', 'a Tiszába': 'Tisza', 'a Sajóba': 'Sajó', 'a Sióba': 'Sió', 'a Drávába': 'Dráva', 'a Mosoni-Dunába': 'Mosoni-Duna', 'a Balatonba': 'Balaton', 'a Fekete-tengerbe': 'Fekete-tenger' };
const DOWN = n => { const out = [n]; let cur = n; for (let k = 0; k < 8; k++) { const nx = RV[cur] ? INTO_NAME[RV[cur].into] : ({ 'Mosoni-Duna': 'Duna', 'Balaton': 'Sió', 'Duna': 'Fekete-tenger' })[cur]; if (!nx || out.includes(nx)) break; out.push(nx); cur = nx; } return out; };
const rvIntoQ = L => { const pool = L === 1 ? ['Duna', 'Tisza', 'Zagyva', 'Maros', 'Sió', 'Zala', 'Dráva', 'Körös'] : RV_NAMES, n = pick(pool), a = RV[n].into, down = DOWN(n); return mcq(`Hová ömlik ${artOf(n)} <b>${n}</b>?`, a, shuffle(RV_INTO.filter(x => x !== a && !down.includes(INTO_NAME[x]))).slice(0, 3), { fmt: v => v, hint: 'A Tiszába ömlik: Szamos, Bodrog, Sajó, Zagyva, Körös, Maros. A Dunába: Ipoly, Sió, Dráva és a Tisza. A Zala a Balatonba, a Rába a Mosoni-Dunába, a Hernád a Sajóba, a Kapos a Sióba, a Mura a Drávába ömlik.' }); };
const rvTowns = n => RV[n].towns.filter(t => !t.toLowerCase().startsWith(n.toLowerCase().slice(0, 4)));
const rvTownQ = L => { const pool = RV_NAMES.filter(n => rvTowns(n).length && (L > 1 || ['Duna', 'Tisza', 'Rába', 'Körös', 'Zala', 'Sió', 'Maros'].includes(n))), n = pick(pool), t = pick(rvTowns(n)); return mcq(`Melyik folyó partján fekszik <b>${t}</b>?`, n, shuffle(RV_NAMES.filter(x => x !== n && !RV[x].towns.includes(t))).slice(0, 3), { fmt: v => v, hint: RIVER_HINT[n] || `${t} ${artOf(n)} ${n} partján fekszik.` }); };
const RV_SORT = () => sortQ('A Duna vagy a Tisza mellékfolyója? Válogasd szét!', { 'Duna': ['Ipoly', 'Sió', 'Dráva', 'Tisza'], 'Tisza': ['Szamos', 'Bodrog', 'Sajó', 'Zagyva', 'Körös', 'Maros'] }, 3, { hint: 'A Dunába ömlik: Ipoly, Sió, Dráva és maga a Tisza is. A Tiszába ömlik: Szamos, Bodrog, Sajó, Zagyva, Körös, Maros.' });
const RV_EXTRA = [
  [1, 'Melyik folyónkból duzzasztották fel a Tisza-tavat?', 'a Tiszából', ['a Dunából', 'a Rábából', 'a Körösből'], 'A tó a folyóról kapta a nevét.'],
  [1, 'Melyik nagy folyónk szeli át az Alföldet észak–déli irányban?', 'a Tisza', ['a Rába', 'a Sió', 'a Zala'], 'Hazánk „legmagyarabb” folyója.'],
  [2, 'Melyik két folyó jelöl határt Horvátország felé?', 'a Dráva és a Mura', ['a Rába és a Zala', 'a Sajó és a Hernád', 'a Körös és a Maros'], 'Mindkettő hazánk délnyugati határán folyik.'],
  [2, 'Melyik folyó jelöli a határt Szlovákia felé a Duna mellett?', 'az Ipoly', ['a Dráva', 'a Maros', 'a Kapos'], 'Balassagyarmat mellett folyik, Szobnál ömlik a Dunába.'],
  [2, 'Melyik városnál ömlik a Körös a Tiszába?', 'Csongrádnál', ['Szegednél', 'Tokajnál', 'Szolnoknál'], 'A Körös keletről, Romániából érkezik.'],
  [3, 'Hány kilométer hosszan folyik a Tisza hazánkban?', 'kb. 600 km', ['kb. 60 km', 'kb. 6000 km', 'kb. 150 km'], 'A Tisza hosszabban folyik hazánkban, mint a Duna (kb. 417 km).'],
  [3, 'Melyik folyó partján fekszik Győr?', 'a Mosoni-Duna és a Rába partján', ['a Tisza partján', 'a Körös partján', 'a Zala partján'], 'Győr a „folyók városa”: itt találkozik a Mosoni-Duna, a Rába és a Rábca.'],
  [3, 'Melyik folyóba ömlik a Hernád?', 'a Sajóba', ['a Dunába', 'a Rábába', 'a Balatonba'], 'A Hernád Szlovákiából érkezik, és a Sajóba ömlik, a Sajó pedig a Tiszába.']
];
const RV_FACTS = [...RIVER_SPEC, ...RV_EXTRA];
K4.folyoink = L => {
  const r = Math.random(), fact = () => factQ(pick(RV_FACTS.filter(f => f[0] === L || (L === 3 && f[0] === 2 && Math.random() < .3))));
  if (L === 1) return r < .3 ? fact() : r < .5 ? rvTownQ(L) : r < .7 ? rvIntoQ(L) : r < .85 ? riverHl() : RV_SORT();
  if (L === 2) return r < .25 ? fact() : r < .45 ? rvTownQ(L) : r < .6 ? rvIntoQ(L) : r < .75 ? riverHl() : r < .87 ? tribQ() : RV_SORT();
  return r < .25 ? fact() : r < .45 ? rvIntoQ(L) : r < .6 ? rvTownQ(L) : r < .75 ? riverHl() : r < .88 ? (() => { const [cl, a, w] = pick(RIVER_RIDDLES); return riddleQ(cl, a, w); })() : RV_SORT();
};
/* the old topic keeps the general part: river parts, banks, water cycle */
K4.folyok = L => { const r = Math.random(), build = () => { const b = pick(RIVER_BUILDS); return { type: 'build', prompt: b.prompt, answer: b.answer, tiles: shuffle(b.answer), hint: b.hint, explain: b.answer.join(' → ') }; };
  const pool = GENERAL_WATER.filter(f => f[0] <= L); return r < .4 ? factQ(pick(pool)) : r < .65 ? riverLabel() : r < .85 ? build() : RIVER_SORT(L); };

/* Tavaink */
const LAKE_FACTS = [
  ...RIVER_FACTS.filter(isLakeFact),
  [1, 'Melyik hazánk legnagyobb tava?', 'a Balaton', ['a Velencei-tó', 'a Fertő tó', 'a Tisza-tó'], 'Közép-Európa legnagyobb tava; „magyar tengernek” is hívják.'],
  [1, 'Hogyan becézik a Balatont?', 'magyar tenger', ['kék Duna', 'szőke Tisza', 'puszta'], 'Olyan nagy, hogy sokszor nem látni át a túlsó partjára.'],
  [1, 'Melyik folyó a Balaton legnagyobb befolyója?', 'a Zala', ['a Sió', 'a Rába', 'a Duna'], 'Nyugatról, a Kis-Balatonon át érkezik.'],
  [1, 'Melyik folyó vezeti el a Balaton vizét?', 'a Sió', ['a Zala', 'a Tisza', 'a Rába'], 'Siófoknál indul ki a tóból, és a Dunába ömlik.'],
  [2, 'Hány megye határolja a Balatont?', '3', ['1', '2', '5'], 'Somogy, Veszprém és Zala megye.'],
  [2, 'Melyik megye fekszik a Balaton déli partján?', 'Somogy', ['Veszprém', 'Fejér', 'Vas'], 'Az északi parton Veszprém, a nyugatin Zala, a délin Somogy megye.'],
  [2, 'Milyen a Balaton vize?', 'sekély és édes vizű', ['nagyon mély és sós', 'forró gyógyvíz', 'jéghideg egész nyáron'], 'Átlagosan csak kb. 3 méter mély, ezért nyáron gyorsan felmelegszik.'],
  [2, 'Melyik tó fekszik Budapest és Székesfehérvár között?', 'a Velencei-tó', ['a Fertő tó', 'a Tisza-tó', 'a Hévízi-tó'], 'Fejér megyében van.'],
  [2, 'Melyik tavunk mesterséges, vagyis ember hozta létre?', 'a Tisza-tó', ['a Balaton', 'a Velencei-tó', 'a Fertő tó'], 'A Kiskörénél épült gát duzzasztotta fel a Tiszát.'],
  [2, 'Mi a Kis-Balaton?', 'mocsaras, nádas terület a Balaton nyugati végénél, sok madárral', ['egy kis sziget a Balaton közepén', 'egy hajó neve', 'egy balatoni város'], 'Szűri a Zala vizét, mielőtt a Balatonba ér.'],
  [3, 'Melyik balatoni félsziget nyúlik be legmesszebb a tóba?', 'a Tihanyi-félsziget', ['a Szigligeti-félsziget', 'a Keszthelyi-félsziget', 'a Siófoki-félsziget'], 'Tihanynál a legkeskenyebb a Balaton.'],
  [3, 'Melyik tó szerepel a világörökség listáján Ausztriával közösen?', 'a Fertő tó', ['a Balaton', 'a Velencei-tó', 'a Tisza-tó'], 'A Fertő tó és környéke 2001 óta világörökség.'],
  [3, 'Melyik tó vize télen is meleg, mert forrásból táplálkozik?', 'a Hévízi-tó', ['a Velencei-tó', 'a Fertő tó', 'a Balaton'], 'Gyógytó Zala megyében, Keszthely közelében.']
];
const LAKE_SORT = () => sortQ('A Balaton északi vagy déli partján van? Válogasd szét!', { 'északi part': ['Tihany', 'Balatonfüred', 'Badacsony', 'Balatonalmádi'], 'déli part': ['Siófok', 'Balatonlelle', 'Balatonboglár', 'Fonyód'] }, 3, { hint: 'Az északi parton dombok, hegyek és szőlők vannak (Veszprém megye). A déli part sík, homokos, sekély (Somogy megye).' });
const LAKE_RIDDLES = TAJ_RIDDLES.filter(r => /tó/.test(r[2]));
K4.tavaink = L => { const r = Math.random(); if (r < .15) return LAKE_SORT(); if (r < .3 && L > 1) { const [, cl, a, w] = pick(LAKE_RIDDLES); return riddleQ(cl, a, w); } const pool = LAKE_FACTS.filter(f => f[0] === L); return factQ(pick(pool.length ? pool : LAKE_FACTS)); };

/* Hegységeink */
const MTN = {
  'Bakony': { nt: 'Dunántúli-középhegység', top: ['Kőris-hegy', 709], near: 'Veszprém', fact: 'a Dunántúli-középhegység legnagyobb hegysége, sűrű erdőkkel' },
  'Vértes': { nt: 'Dunántúli-középhegység', near: 'Tatabánya', fact: 'a Bakony és a Gerecse között húzódik' },
  'Gerecse': { nt: 'Dunántúli-középhegység', near: 'Tata', fact: 'Tata és Tatabánya fölött emelkedik' },
  'Budai-hegység': { nt: 'Dunántúli-középhegység', top: ['János-hegy', 527], near: 'Budapest', fact: 'a fővárosban van, a János-hegyen áll az Erzsébet-kilátó' },
  'Pilis': { nt: 'Dunántúli-középhegység', top: ['Pilis-tető', 756], near: 'Esztergom', fact: 'a Dunántúli-középhegység legmagasabb pontja is itt van' },
  'Visegrádi-hegység': { nt: 'Dunántúli-középhegység', top: ['Dobogókő', 699], near: 'Visegrád', fact: 'a Duna-kanyar fölött, itt áll a visegrádi vár' },
  'Velencei-hegység': { nt: 'Dunántúli-középhegység', near: 'Velence', fact: 'gránitból áll, ezek hazánk legidősebb kőzetei közé tartoznak' },
  'Keszthelyi-hegység': { nt: 'Dunántúli-középhegység', near: 'Keszthely', fact: 'a Balaton nyugati csücske fölött emelkedik' },
  'Börzsöny': { nt: 'Északi-középhegység', top: ['Csóványos', 938], near: 'Szob', fact: 'vulkáni eredetű, a Duna-kanyartól északra' },
  'Cserhát': { nt: 'Északi-középhegység', near: 'Balassagyarmat', fact: 'itt fekszik Hollókő, a palóc falu' },
  'Mátra': { nt: 'Északi-középhegység', top: ['Kékes', 1014], near: 'Gyöngyös', fact: 'hazánk legmagasabb hegysége, itt van a Kékes és Galyatető' },
  'Bükk': { nt: 'Északi-középhegység', top: ['Istállós-kő', 959], near: 'Eger', fact: 'mészkőhegység barlangokkal, itt van a Szalajka-völgy és Lillafüred' },
  'Zempléni-hegység': { nt: 'Északi-középhegység', near: 'Sárospatak', fact: 'vulkáni hegység, a lábánál terem a tokaji bor szőlője' },
  'Soproni-hegység': { nt: 'Alpokalja', near: 'Sopron', fact: 'az Alpok nyúlványa a nyugati határon' },
  'Kőszegi-hegység': { nt: 'Alpokalja', top: ['Írott-kő', 882], near: 'Kőszeg', fact: 'itt van a Dunántúl legmagasabb pontja, az Írott-kő' },
  'Mecsek': { nt: 'Dunántúli-dombvidék', top: ['Zengő', 680], near: 'Pécs', fact: 'a Dunántúl déli részén, Pécs fölött emelkedik' },
  'Villányi-hegység': { nt: 'Dunántúli-dombvidék', near: 'Villány', fact: 'hazánk legdélebbi hegysége, híres borvidékkel' }
};
const sameStem = (a, b) => a.slice(0, 4).toLowerCase() === b.slice(0, 4).toLowerCase();
const PEAK_PLACE = { 'Pilis-tető': 'Pilis' };
const MTN_NAMES = Object.keys(MTN), MTN_EASY = ['Bakony', 'Budai-hegység', 'Pilis', 'Mátra', 'Bükk', 'Börzsöny', 'Mecsek', 'Kőszegi-hegység', 'Zempléni-hegység'];
const MTN_NT = ['Dunántúli-középhegység', 'Északi-középhegység', 'Alpokalja', 'Dunántúli-dombvidék'];
const mtnHint = n => `${n}: ${MTN[n].fact}. Nagytája: ${MTN[n].nt}.${MTN[n].top ? ` Legmagasabb pontja: ${MTN[n].top[0]} (${MTN[n].top[1]} m).` : ''}`;
const mtnPool = L => L === 1 ? MTN_EASY : MTN_NAMES;
const MTN_GENS = {
  nt: L => { const n = pick(mtnPool(L)); return mcq(`Melyik nagytájhoz tartozik ${artOf(n)} <b>${n}</b>?`, MTN[n].nt, MTN_NT.filter(x => x !== MTN[n].nt), { fmt: v => v, hint: mtnHint(n) }); },
  near: L => { const n = pick(mtnPool(L).filter(x => !sameStem(x, MTN[x].near))); return mcq(`Melyik hegység emelkedik <b>${MTN[n].near}</b> közelében?`, n, shuffle(MTN_NAMES.filter(x => MTN[x].nt !== MTN[n].nt)).slice(0, 3), { fmt: v => v, hint: mtnHint(n) }); },
  fact: L => { const n = pick(mtnPool(L)); return mcq(`Melyik hegységre igaz: <b>${MTN[n].fact}</b>?`, n, shuffle(MTN_NAMES.filter(x => x !== n)).slice(0, 3), { fmt: v => v, hint: mtnHint(n) }); },
  top: L => { const n = pick(MTN_NAMES.filter(x => MTN[x].top && !sameStem(x, MTN[x].top[0]) && (L > 1 || MTN_EASY.includes(x)))); return mcq(`Melyik hegységben van ${artOf(MTN[n].top[0])} <b>${MTN[n].top[0]}</b>${L === 3 ? '' : ` (${MTN[n].top[1]} m)`}?`, n, shuffle(MTN_NAMES.filter(x => x !== n && MTN[x].top)).slice(0, 3), { fmt: v => v, hint: mtnHint(n) }); },
  height: L => { const n = pick(MTN_NAMES.filter(x => MTN[x].top)), [p, m] = MTN[n].top; return mcq(`Milyen magas ${artOf(p)} <b>${p}</b>, ${artOf(n)} ${n} legmagasabb pontja?`, `${m} m`, shuffle(MTN_NAMES.filter(x => MTN[x].top && x !== n)).slice(0, 3).map(x => `${MTN[x].top[1]} m`), { fmt: v => v, hint: 'Kékes 1014 m, Istállós-kő 959 m, Csóványos 938 m, Írott-kő 882 m, Pilis-tető 756 m, Kőris-hegy 709 m, Dobogókő 699 m, Zengő 680 m, János-hegy 527 m.' }); },
  peakMap: L => { const peaks = ['Kékes', 'Istállós-kő', 'Csóványos', 'Írott-kő', 'Pilis', 'Zengő', 'Kőris-hegy', 'János-hegy'], p = pick(L === 1 ? ['Kékes', 'Írott-kő', 'Zengő', 'Istállós-kő'] : peaks), n = MTN_NAMES.find(x => MTN[x].top && (PEAK_PLACE[MTN[x].top[0]] || MTN[x].top[0]) === p), pn = MTN[n].top[0];
    const far = peaks.filter(x => x !== p && Math.hypot(MAPDATA.places[x][0] - MAPDATA.places[p][0], MAPDATA.places[x][1] - MAPDATA.places[p][1]) > 40);
    return mapQ(`Hol van ${artOf(pn)} <b>${pn}</b>, ${artOf(n)} ${n} legmagasabb pontja? Koppints a pontra!`, p, { pick: 'dot', dots: shuffle([p, ...shuffle(far).slice(0, 4)]), hint: mtnHint(n) }); }
};
const MTN_SORT = () => sortQ('Melyik nagytájhoz tartozik? Válogasd szét!', { 'Dunántúli-középhegység': ['Bakony', 'Vértes', 'Gerecse', 'Budai-hegység', 'Pilis', 'Keszthelyi-hegység'], 'Északi-középhegység': ['Börzsöny', 'Cserhát', 'Mátra', 'Bükk', 'Zempléni-hegység'] }, 3, { hint: 'A Dunántúli-középhegység a Balatontól északra a Dunáig húzódik. Az Északi-középhegység a Dunától keletre, az ország északi részén.' });
const peakBuild = () => { const pk = shuffle(MTN_NAMES.filter(x => MTN[x].top)).slice(0, 4).map(x => MTN[x].top).sort((a, b) => b[1] - a[1]); return { type: 'build', prompt: 'Rakd sorba a csúcsokat a legmagasabbtól a legalacsonyabbig! Koppints rájuk sorban.', answer: pk.map(p => p[0]), tiles: shuffle(pk.map(p => p[0])), hint: 'Kékes 1014 m, Istállós-kő 959 m, Csóványos 938 m, Írott-kő 882 m, Pilis-tető 756 m, Kőris-hegy 709 m, Dobogókő 699 m, Zengő 680 m, János-hegy 527 m.', explain: pk.map(p => `${p[0]} (${p[1]} m)`).join(' → ') }; };
const MTN_RIDDLES = [
  [['Hegység vagyok a Dunántúlon.', 'Sűrű erdeim vannak, a Balatontól északra húzódom.', 'Veszprém és Zirc is a közelemben van.', 'A Dunántúli-középhegység legnagyobb hegysége vagyok.'], 'Bakony', ['Vértes', 'Mecsek', 'Bükk']],
  [['Hegység vagyok az ország északi részén.', 'Mészkőből állok, sok barlangom van.', 'Bennem van a Szalajka-völgy és a Fátyol-vízesés.', 'Legmagasabb pontom az Istállós-kő.'], 'Bükk', ['Mátra', 'Börzsöny', 'Bakony']],
  [['Hegység vagyok az Északi-középhegységben.', 'Gyöngyös fölött emelkedem.', 'Galyatető is rajtam van.', 'Rajtam van hazánk legmagasabb pontja.'], 'Mátra', ['Bükk', 'Börzsöny', 'Cserhát']],
  [['Hegység vagyok a fővárosban.', 'Budapest nyugati részén, Budán emelkedem.', 'Libegővel és gyermekvasúttal is meg lehet közelíteni.', 'A János-hegyemen áll az Erzsébet-kilátó.'], 'Budai-hegység', ['Pilis', 'Gerecse', 'Vértes']],
  [['Hegység vagyok a Dunántúl déli részén.', 'Baranya megyében emelkedem.', 'Legmagasabb pontom a Zengő.', 'A lábamnál fekszik Pécs.'], 'Mecsek', ['Bakony', 'Villányi-hegység', 'Zselic']],
  [['Vulkáni eredetű hegység vagyok.', 'A Duna-kanyartól északra emelkedem.', 'Nagy erdeim vannak, sok vadon élő állattal.', 'Legmagasabb pontom a Csóványos.'], 'Börzsöny', ['Mátra', 'Pilis', 'Bükk']]
];
K4.hegyseg = L => { const r = Math.random(); if (r < .12) return MTN_SORT(); if (r < .22) return L === 1 ? MTN_GENS.peakMap(L) : peakBuild(); if (r < .32) { const [cl, a, w] = pick(MTN_RIDDLES); return riddleQ(cl, a, w); } if (r < .45) return MTN_GENS.peakMap(L);
  const keys = L === 1 ? ['nt', 'near', 'fact', 'top'] : L === 2 ? ['nt', 'near', 'fact', 'top'] : ['height', 'top', 'fact', 'near', 'nt']; return MTN_GENS[pick(keys)](L); };

/* Dombságaink és síkságaink */
const LOW = {
  'Somogyi-dombság': { kind: 'dombság', nt: 'Dunántúli-dombvidék', near: 'Kaposvár', fact: 'a Balatontól délre terül el, része a Zselic is' },
  'Zalai-dombság': { kind: 'dombság', nt: 'Dunántúli-dombvidék', near: 'Zalaegerszeg', fact: 'nyugaton, Zala megyében; része a Göcsej' },
  'Baranyai-dombság': { kind: 'dombság', nt: 'Dunántúli-dombvidék', near: 'Pécs', fact: 'Baranya megyében, a Mecsek és a Villányi-hegység környékén' },
  'Tolnai-dombság': { kind: 'dombság', nt: 'Dunántúli-dombvidék', near: 'Szekszárd', fact: 'a Duna jobb partján, híres a szekszárdi borvidék' },
  'Gödöllői-dombság': { kind: 'dombság', nt: 'Alföld', near: 'Gödöllő', fact: 'Budapesttől keletre, a Pest megyei dombvidék' },
  'Duna–Tisza köze': { kind: 'síkság', nt: 'Alföld', near: 'Kecskemét', fact: 'a Duna és a Tisza között, homokos talajjal' },
  'Hortobágy': { kind: 'síkság', nt: 'Alföld', near: 'Balmazújváros', fact: 'füves puszta, első nemzeti parkunk' },
  'Nyírség': { kind: 'síkság', nt: 'Alföld', near: 'Nyíregyháza', fact: 'homokos vidék, sok almát termesztenek' },
  'Hajdúság': { kind: 'síkság', nt: 'Alföld', near: 'Hajdúszoboszló', fact: 'jó termőföldű (löszös) síkság Debrecen környékén' },
  'Jászság': { kind: 'síkság', nt: 'Alföld', near: 'Jászberény', fact: 'a Zagyva mentén, a jászok földje' },
  'Mezőföld': { kind: 'síkság', nt: 'Alföld', near: 'Székesfehérvár', fact: 'a Dunától nyugatra, Fejér megyében, jó termőföld' },
  'Szigetköz': { kind: 'síkság', nt: 'Kisalföld', near: 'Mosonmagyaróvár', fact: 'a Duna és a Mosoni-Duna közötti szigetvilág' },
  'Hanság': { kind: 'síkság', nt: 'Kisalföld', near: 'Kapuvár', fact: 'egykor mocsaras, lápos vidék a Fertő tó mellett' },
  'Rábaköz': { kind: 'síkság', nt: 'Kisalföld', near: 'Csorna', fact: 'a Rába és a Rábca közötti síkság, híres népviselettel' }
};
const LOW_KIND = [['Hortobágy', 'síkság'], ['Nyírség', 'síkság'], ['Szigetköz', 'síkság'], ['Hanság', 'síkság'], ['Rábaköz', 'síkság'], ['Jászság', 'síkság'], ['Kiskunság', 'síkság'], ['Zselic', 'dombság'], ['Göcsej', 'dombság'], ['Őrség', 'dombság'], ['Bakony', 'hegység'], ['Mátra', 'hegység'], ['Bükk', 'hegység'], ['Mecsek', 'hegység'], ['Börzsöny', 'hegység'], ['Vértes', 'hegység']];
const LOW_NAMES = Object.keys(LOW), LOW_NT = ['Dunántúli-dombvidék', 'Alföld', 'Kisalföld', 'Alpokalja'];
const lowHint = n => `${n}: ${LOW[n].fact}. Nagytája: ${LOW[n].nt}.`;
const LOW_GENS = {
  nt: L => { const n = pick(LOW_NAMES); return mcq(`Melyik nagytájhoz tartozik ${artOf(n)} <b>${n}</b>?`, LOW[n].nt, LOW_NT.filter(x => x !== LOW[n].nt), { fmt: v => v, hint: lowHint(n) }); },
  near: L => { const n = pick(LOW_NAMES.filter(x => !sameStem(x, LOW[x].near))); return mcq(`Melyik táj terül el <b>${LOW[n].near}</b> környékén?`, n, shuffle(LOW_NAMES.filter(x => x !== n)).slice(0, 3), { fmt: v => v, hint: lowHint(n) }); },
  fact: L => { const n = pick(LOW_NAMES); return mcq(`Melyik tájra igaz: <b>${LOW[n].fact}</b>?`, n, shuffle(LOW_NAMES.filter(x => x !== n)).slice(0, 3), { fmt: v => v, hint: lowHint(n) }); },
  kind: L => { const [n, k] = pick(LOW_KIND); return { type: 'choice', prompt: `Mi ${artOf(n)} <b>${n}</b>: hegység, dombság vagy síkság?`, answer: k, options: ['hegység', 'dombság', 'síkság'].map(v => ({ value: v, html: v })), answerText: k, hint: 'A hegység magas, meredek (barna a térképen). A dombság lankás (sárga). A síkság sík (zöld).' }; }
};
const LOW_FACTS = [
  [1, 'Melyik magasabb általában: a domb vagy a hegy?', 'a hegy', ['a domb', 'egyforma magasak', 'a síkság'], 'A dombok alacsonyabbak és lankásabbak, mint a hegyek.'],
  [1, 'Milyen színnel jelöli a domborzati térkép a dombságot?', 'sárgával', ['zölddel', 'sötétbarnával', 'kékkel'], 'Zöld: síkság. Sárga: dombság. Barna: hegység.'],
  [1, 'Melyik hazánk legnagyobb síksága?', 'az Alföld', ['a Kisalföld', 'a Mezőföld', 'a Hanság'], 'Az ország középső és keleti részét foglalja el.'],
  [1, 'Melyik nagytáj négy dombságát tanuljuk: Somogyi-, Zalai-, Baranyai- és Tolnai-dombság?', 'Dunántúli-dombvidék', ['Alföld', 'Kisalföld', 'Északi-középhegység'], 'A Dunántúli-dombvidék az ország délnyugati részén van.'],
  [2, 'Melyik dombság van Budapesttől keletre?', 'a Gödöllői-dombság', ['a Somogyi-dombság', 'a Zalai-dombság', 'a Tolnai-dombság'], 'Pest megyében, Gödöllő környékén.'],
  [2, 'Melyik NEM dombság?', 'a Hortobágy', ['a Somogyi-dombság', 'a Tolnai-dombság', 'a Zalai-dombság'], 'A Hortobágy sík, füves puszta az Alföldön.'],
  [2, 'Melyik a Kisalföld legnagyobb városa?', 'Győr', ['Debrecen', 'Pécs', 'Szeged'], 'A Kisalföld az ország északnyugati sarkában van.'],
  [3, 'Melyik két nagy folyó között terül el a Duna–Tisza köze?', 'a Duna és a Tisza között', ['a Rába és a Zala között', 'a Körös és a Maros között', 'a Dráva és a Mura között'], 'A neve is elárulja!'],
  [3, 'Miért jó a mezőgazdaságnak az Alföld?', 'sík, és sok helyen termékeny a talaja', ['mert hegyes', 'mert mindig esik', 'mert sziklás'], 'Búzát, kukoricát, napraforgót termesztenek rajta.']
];
const LOW_SORT = () => sortQ('Hegység, dombság vagy síkság? Válogasd szét!', { 'hegység': ['Bakony', 'Mátra', 'Bükk', 'Mecsek', 'Börzsöny'], 'dombság': ['Somogyi-dombság', 'Zalai-dombság', 'Tolnai-dombság', 'Gödöllői-dombság'], 'síkság': ['Hortobágy', 'Nyírség', 'Szigetköz', 'Rábaköz', 'Jászság'] }, 2, { hint: 'A hegység magas, meredek. A dombság alacsonyabb, lankás. A síkság sík, nincsenek rajta dombok.' });
K4.dombsag = L => { const r = Math.random(); if (r < .15) return LOW_SORT(); if (r < .3) return factQ(pick(LOW_FACTS.filter(f => f[0] === L))); const keys = L === 1 ? ['kind', 'nt', 'near'] : L === 2 ? ['nt', 'near', 'fact', 'kind'] : ['fact', 'near', 'nt']; return LOW_GENS[pick(keys)](L); };
PAGES['kornyezet-4'] = {
  id: 'kornyezet-4', title: 'Környezetismeret', grade: 4,
  blurb: 'Halmazállapotok és mérés, időjárás, tűz, fény és mozgás, a növények és állatok, életközösségek, testünk és egészségünk, világtájak és térképolvasás, a Föld és a Naprendszer, folyóink és tavaink, hazánk tájai, megyéi és nevezetességei, Budapest hídjai. Egy kör 10 feladat.',
  topics: [
    { id: 'sorter', sample: '🧺', name: 'Válogató', desc: 'Válogasd szét a kártyákat a kosarakba!', gen: K4.sorter },
    { id: 'ki', sample: '❓', name: 'Ki vagyok én?', desc: 'Találós kérdések: minél kevesebb tippből!', gen: K4.ki },
    { id: 'lab', sample: '🧪', name: 'Kísérletező', desc: 'Mit gondolsz? Próbáld ki! Mit láttál?', gen: K4.lab },
    { id: 'state', sample: 'jég · víz · gőz', name: 'Halmazállapotok', desc: 'Szilárd, folyékony, légnemű; olvadás, fagyás; a hőmérő.', gen: K4.state },
    { id: 'ido', sample: '📅 ⏳', name: 'Idő és naptár', desc: 'Hónapok, napok, évszakok, életszakaszok.', gen: K4.ido },
    { id: 'measure', sample: '°C · kg · dl', name: 'Mérés', desc: 'Mérőeszközök és mértékegységek.', gen: K4.measure },
    { id: 'weather', sample: '☀️ 🌧️ 💨', name: 'Időjárás', desc: 'Időjárásjelek, csapadék, mérőeszközök.', gen: K4.weather },
    { id: 'energy', sample: '🔥 💡 🏃', name: 'Tűz, fény, mozgás', desc: 'Fényforrások, éghető anyagok, mozgásformák.', gen: K4.energy },
    { id: 'hangfeny', sample: '🔊 💡', name: 'Hang és fény', desc: 'Rezgés, visszhang; árnyék, tükör, átlátszó anyagok.', gen: K4.hangfeny },
    { id: 'mozgas', sample: '🐎 🐟 🦅', name: 'Mozgás', desc: 'Mozgásfajták; hogyan mozognak az állatok?', gen: K4.mozgas },
    { id: 'plant', sample: '🌱 🌼', name: 'A növények', desc: 'Részeik és szerepük, életszakaszok, ehető részek.', gen: K4.plant },
    { id: 'animal', sample: '🦇 🐋 🐧', name: 'Az állatok csoportjai', desc: 'Emlős, madár, hal, kétéltű, hüllő, rovar.', gen: K4.animal },
    { id: 'habitat', sample: '🌳 🌾 🌊', name: 'Életközösségek', desc: 'Erdő, mező, vízpart; tápláléklánc.', gen: K4.habitat },
    { id: 'haszon', sample: '🌾 🐄 🍎', name: 'Haszonnövények, háziállatok', desc: 'Búza, cukorrépa, napraforgó; háziállatok és kicsinyeik; idénygyümölcsök.', gen: K4.haszon },
    { id: 'kornyvedelem', sample: '♻️', name: 'Környezetvédelem', desc: 'Szelektív gyűjtés, komposzt, takarékosság, természetvédelem.', gen: K4.kornyvedelem },
    { id: 'body', sample: '👁️ 👂 ❤️', name: 'Testünk', desc: 'Érzékszervek, szervek és feladatuk.', gen: K4.body },
    { id: 'health', sample: '🩺 112', name: 'Egészségünk', desc: 'Egészséges szokások, betegségek, segélyhívás.', gen: K4.health },
    { id: 'compass', sample: 'É · K · D · Ny', name: 'Világtájak', desc: 'Fő- és mellékvilágtájak, tájékozódás.', gen: K4.compass },
    { id: 'terkepolv', sample: '🗺️ ▲ ●', name: 'Térképolvasás', desc: 'Térképjelek, színek, méretarány.', gen: K4.terkepolv },
    { id: 'fold', sample: '🌍 ☀️ 🌙', name: 'Föld, Nap, Hold', desc: 'Nappal és éjszaka, évszakok, holdfázisok, bolygók.', gen: K4.fold },
    { id: 'landform', sample: '⛰️ 〰️', name: 'Felszínformák és vizek', desc: 'Síkság, dombság, hegység; patak, folyó, tó.', gen: K4.landform },
    { id: 'nagytaj', sample: 'Írott-kő 882 m', name: 'Nagytájaink közelről', desc: 'Alpokalja, Dunántúli-dombvidék, Dunántúli-középhegység és a többi: városok, hegységek, legmagasabb pontok.', gen: K4.nagytaj },
    { id: 'hegyseg', sample: 'Mátra · Bükk · Bakony', name: 'Hegységeink', desc: 'Hegységek, nagytájuk, legmagasabb csúcsaik a térképen.', gen: K4.hegyseg },
    { id: 'dombsag', sample: 'Somogyi-dombság · Nyírség', name: 'Dombságaink és síkságaink', desc: 'Dombságok és alföldi, kisalföldi tájak.', gen: K4.dombsag },
    { id: 'folyoink', sample: 'Duna · Tisza · Rába', name: 'Hazánk folyói', desc: 'Folyóink, mellékfolyóik, torkolataik, partjukon fekvő városok.', gen: K4.folyoink },
    { id: 'tavaink', sample: 'Balaton · Velencei-tó', name: 'Tavaink', desc: 'Balaton, Velencei-tó, Fertő tó, Tisza-tó, Hévízi-tó.', gen: K4.tavaink },
    { id: 'folyok', sample: 'forrás → torkolat', name: 'A folyó és a víz körforgása', desc: 'A folyó részei, jobb és bal part, a víz körforgása.', gen: K4.folyok },
    { id: 'regions', sample: 'Alföld · Mátra', name: 'Hazánk nagytájai', desc: 'A hat nagytáj és jellemző tájaik.', gen: K4.regions },
    { id: 'country', sample: '🇭🇺', name: 'Magyarország', desc: 'Szomszédos országok, megyék és megyeszékhelyek.', gen: K4.country },
    { id: 'terkep', sample: '🗺️ 📍', name: 'Térképes kalandok', desc: 'Koppints a térképre: szomszédok, nevezetes helyek.', gen: K4.terkep },
    { id: 'megyek', sample: '19 megye', name: 'Megyék a térképen', desc: 'Keresd meg a megyéket, székhelyeket és városokat!', gen: K4.megyek },
    { id: 'tajak', sample: 'Alpokalja · Hortobágy', name: 'Tájak és nevezetességek', desc: 'Alpokalja, Őrség, Tokaj, Aggtelek, nemzeti parkok…', gen: K4.tajak },
    { id: 'hidak', sample: '🌉', name: 'Budapest hídjai', desc: 'A Duna-hidak sorrendje, története, érdekességei.', gen: K4.hidak }
  ]
};

/* ===== Környezetismeret, 3. osztály (NAT 2020 kerettanterv) ===== */
// Reuses the grade-4 helpers (factQ, topicFrom, fromGroups, sortQ, labs, maps) from kornyezet-4.js and lab.js.
const K3 = {};
const easier = gen => L => gen(Math.max(1, L - 1));

/* Élő és élettelen, érzékszervek */
const LIVING = [
  [1, 'Melyik élőlény?', 'a fa', ['a kő', 'a felhő', 'az autó'], 'Az élőlény táplálkozik, lélegzik, növekszik és szaporodik.'],
  [1, 'Melyik élettelen?', 'a kő', ['a gomba', 'a kutya', 'a fű'], 'Az élettelen dolgok nem táplálkoznak, nem nőnek, nem szaporodnak.'],
  [1, 'Mivel állapítod meg, hogy a citrom savanyú?', 'a nyelvemmel', ['a fülemmel', 'a szememmel', 'az orrommal'], 'Az ízeket a nyelvünkkel érezzük.'],
  [1, 'Mivel állapítod meg, milyen színű a labda?', 'a szememmel', ['a nyelvemmel', 'a fülemmel', 'az orrommal'], 'A színeket a szemünkkel látjuk.'],
  [1, 'Mivel állapítod meg, hogy a fa kérge érdes?', 'a bőrömmel, tapintással', ['a fülemmel', 'az orrommal', 'a nyelvemmel'], 'A tapintás érzékszerve a bőr.'],
  [1, 'Mivel állapítod meg, hogy finom illata van a kenyérnek?', 'az orrommal', ['a fülemmel', 'a szememmel', 'a bőrömmel'], 'A szaglás érzékszerve az orr.'],
  [2, 'Melyik NEM életjelenség?', 'a rozsdásodás', ['a táplálkozás', 'a növekedés', 'a szaporodás'], 'Életjelenségek: táplálkozás, légzés, növekedés, szaporodás, mozgás.'],
  [2, 'Mi kell minden élőlénynek az élethez?', 'víz, levegő, táplálék', ['csak napfény', 'csak kő', 'semmi'], 'Ezek az életfeltételek. A zöld növényeknek fény is kell.'],
  [2, 'Melyik tulajdonság mérhető?', 'a tömeg', ['az íz', 'az illat', 'a szépség'], 'Mérhető: hosszúság, tömeg, űrtartalom, hőmérséklet, idő.'],
  [2, 'Melyik tulajdonságot NEM tudjuk mérőeszközzel megmérni?', 'az illatot', ['a hosszúságot', 'a tömeget', 'a hőmérsékletet'], 'Az illatot csak érzékeljük, mérőszámmal nem adjuk meg.'],
  [3, 'Mi a különbség a növény és az állat táplálkozása között?', 'a zöld növény maga készíti a táplálékát, az állat másból táplálkozik', ['nincs különbség', 'a növény nem táplálkozik', 'az állat napfényből készít táplálékot'], 'A zöld növény a napfény segítségével táplálékot készít.'],
  [3, 'Melyik testrésze van a madárnak, de a halnak nincs?', 'szárny', ['szem', 'száj', 'farok'], 'A madár testét toll borítja, két lába és két szárnya van.']
];
const LIVE_SORT = L => sortQ('Élő vagy élettelen? Válogasd szét!', { 'élő': [['fa', '🌳'], ['gomba', '🍄'], ['kutya', '🐕'], ['virág', '🌷'], ['hal', '🐟'], ['katica', '🐞']], 'élettelen': [['kő', '🪨'], ['felhő', '☁️'], ['autó', '🚗'], ['víz', '💧'], ['labda', '⚽'], ['ház', '🏠']] }, L === 1 ? 2 : 3, { hint: 'Az élőlény táplálkozik, lélegzik, növekszik és szaporodik.' });
K3.elo = topicFrom(LIVING, { 1: [LIVE_SORT], 2: [LIVE_SORT], 3: [LIVE_SORT] });

/* Mérés */
K3.meres = L => { const r = Math.random(); if (L === 3 && r < .4) return K4.measure(3); return r < .55 ? factQ(pick(MORE.measure.filter(f => f[0] === Math.min(L, 2)))) : K4.measure(L === 3 ? 2 : 1); };

/* A víz */
const WATER3 = [
  [1, 'Milyen halmazállapotú a jég?', 'szilárd', ['folyékony', 'légnemű'], 'Jég: szilárd. Víz: folyékony. Vízgőz: légnemű.'],
  [1, 'Milyen halmazállapotú a vízgőz?', 'légnemű', ['szilárd', 'folyékony'], 'Jég: szilárd. Víz: folyékony. Vízgőz: légnemű.'],
  [1, 'Hogyan takarékoskodhatsz a vízzel?', 'zuhanyzom fürdés helyett', ['folyatom a csapot', 'naponta kétszer kádban fürdök', 'nyitva hagyom a csapot'], 'A zuhanyzás sokkal kevesebb vizet használ, mint a kádfürdő.'],
  [2, 'Melyik két folyamat ellentétes egymással?', 'a párolgás és a lecsapódás', ['az olvadás és a párolgás', 'a fagyás és a lecsapódás', 'a forrás és a párolgás'], 'Párolgás: folyadékból gőz. Lecsapódás: gőzből folyadék.'],
  [2, 'Mi történik a vízzel a víz körforgásában, amikor a Nap melegíti a tengert?', 'elpárolog', ['megfagy', 'eltűnik örökre', 'kővé válik'], 'A víz elpárolog, felhő lesz belőle, majd csapadékként visszahull.'],
  [2, 'Miből lesz a felhő?', 'apró vízcseppekből és jégkristályokból', ['füstből', 'vattából', 'porból'], 'A felszálló pára a magasban lehűl, és apró cseppekké csapódik le.'],
  [3, 'Miért kell vigyázni az ivóvízre?', 'mert a Föld vizének csak kis része iható édesvíz', ['mert a víz sosem fogy el', 'mert a víz drága festék', 'nem kell rá vigyázni'], 'A Föld vizének legnagyobb része sós tengervíz.'],
  [3, 'Milyen víz van a tengerekben?', 'sós víz', ['édesvíz', 'ásványvíz', 'esővíz'], 'A tengerek és óceánok vize sós; a folyók és a legtöbb tó vize édesvíz.']
];
const cycleBuild = () => { const b = RIVER_BUILDS[1]; return { type: 'build', prompt: b.prompt, answer: b.answer, tiles: shuffle(b.answer), hint: b.hint, explain: b.answer.join(' → ') }; };
K3.viz = topicFrom(WATER3, { 1: [() => SORTS.state(1), () => heatLab(1)], 2: [() => heatLab(2), cycleBuild, () => K4.state(2)], 3: [cycleBuild, () => heatLab(3), () => K4.state(2)] });

/* A különleges víz: keverékek, oldatok, változások */
const MIX = [
  [1, 'Mi történik a cukorral, ha a teába keverjük?', 'feloldódik', ['leülepszik', 'a tetején úszik', 'megfagy'], 'A cukor oldódik a vízben, ezért édes lesz a tea.'],
  [1, 'Milyen víz van a Balatonban?', 'édesvíz', ['sós víz', 'tengervíz', 'gyógyvíz'], 'A tavaink és folyóink vize édesvíz, a tengereké sós.'],
  [2, 'Melyik oldat?', 'sós víz', ['homokos víz', 'olajos víz', 'kavicsos víz'], 'Az oldatban az anyag teljesen eloszlik, nem látszanak a szemcséi.'],
  [2, 'Melyik változás fordítható vissza?', 'a jég olvadása', ['a fa elégése', 'a kenyér megsütése', 'a tojás megfőzése'], 'Az olvadt jég újra megfagyasztható, de az elégett fát nem kapjuk vissza.'],
  [2, 'Melyik változás NEM fordítható vissza?', 'a papír elégése', ['a víz megfagyása', 'a jég olvadása', 'a só feloldása'], 'Égés után az anyag nem kapható vissza.'],
  [3, 'Hogyan kaphatod vissza a sót a sós vízből?', 'hagyom elpárologni a vizet', ['lefagyasztom', 'megkeverem', 'szűrőn átöntöm'], 'Ha a víz elpárolog, a só kristályai a tál alján maradnak.'],
  [3, 'Miért fagy be később a tenger, mint egy tó?', 'mert a sós víz alacsonyabb hőmérsékleten fagy meg', ['mert a tenger mindig meleg', 'mert a tengerben sok hal van', 'mert a tenger nem víz'], 'Az édesvíz 0 °C-on fagy meg, a sós víz csak hidegebben.'],
  [3, 'Hogyan választhatod szét a homokot és a vizet?', 'szűréssel', ['keveréssel', 'rázással', 'sehogy'], 'A szűrőpapíron a víz átfolyik, a homok fennmarad.']
];
K3.oldat = topicFrom(MIX, { 1: [() => dissolveLab(1), () => floatLab(1)], 2: [() => dissolveLab(2), () => floatLab(2)], 3: [() => dissolveLab(3)] });

/* Mágnesesség */
const MAGNET = [
  [1, 'Mit vonz a mágnes?', 'a vasszöget', ['a fakanalat', 'a papírt', 'a műanyag poharat'], 'A mágnes a vasat és az acélt vonzza.'],
  [1, 'Melyiket NEM vonzza a mágnes?', 'a radírt', ['a gemkapcsot', 'a vasszöget', 'a vascsavart'], 'A mágnes a vasat és az acélt vonzza, a fát, a papírt, a műanyagot nem.'],
  [1, 'Merre mutat az iránytű tűje?', 'észak felé', ['mindig felém', 'kelet felé', 'mindig lefelé'], 'Az iránytű tűje egy kis mágnes, amely észak felé fordul.'],
  [2, 'Mit tesz két mágnes, ha azonos pólusukat (északit az északihoz) közelítjük?', 'taszítják egymást', ['vonzzák egymást', 'összeolvadnak', 'semmi sem történik'], 'Azonos pólusok taszítják, különböző pólusok vonzzák egymást.'],
  [2, 'Mit tesz két mágnes, ha az egyik északi pólusát a másik déli pólusához közelítjük?', 'vonzzák egymást', ['taszítják egymást', 'elolvadnak', 'semmi sem történik'], 'Különböző pólusok vonzzák egymást.'],
  [2, 'Miért fordul az iránytű tűje mindig észak felé?', 'mert a Föld is egy hatalmas mágnes', ['mert ott süt a Nap', 'mert arra fúj a szél', 'mert a tű nehéz'], 'A Föld mágnesessége fordítja észak felé a mágnestűt.'],
  [2, 'Kiknek segített régen sokat az iránytű?', 'a tengerészeknek', ['a pékeknek', 'a kertészeknek', 'a fodrászoknak'], 'A nyílt tengeren nincs mihez igazodni, az iránytűvel mégis tartották az irányt.'],
  [3, 'Hol a legerősebb a rúdmágnes?', 'a két végén, a pólusoknál', ['a közepén', 'mindenhol ugyanolyan', 'sehol'], 'A mágnes két végét pólusnak hívjuk: északi és déli pólus.'],
  [3, 'Vonzza-e a mágnes a vasszöget egy vékony papírlapon keresztül?', 'igen', ['nem', 'csak vízben', 'csak éjszaka'], 'A mágnes hatása átjut a papíron, a fán és a vízen is.'],
  [3, 'Vonzza-e a mágnes az alumínium üdítősdobozt?', 'nem', ['igen', 'csak ha üres', 'csak ha hideg'], 'Az alumínium fém, de nem vonzza a mágnes. Csak a vasat és az acélt vonzza.']
];
const MAG_SORT = L => sortQ('Vonzza a mágnes vagy nem? Válogasd szét!', { 'vonzza': ['vasszög', 'gemkapocs', 'vascsavar', 'acél olló', 'biztosítótű'], 'nem vonzza': ['fakanál', 'papír', 'radír', 'üvegpohár', 'alumíniumdoboz', 'műanyag vonalzó'] }, L === 1 ? 2 : 3, { hint: 'A mágnes a vasból és acélból készült tárgyakat vonzza. Az alumíniumot, a fát, a papírt és a műanyagot nem.' });
K3.magnes = topicFrom(MAGNET, { 1: [MAG_SORT], 2: [MAG_SORT], 3: [MAG_SORT] });

/* Mérd meg az időt! (óraolvasás, időmérők) */
const pad2c = n => String(n).padStart(2, '0');
const clockRead = L => {
  const hh = ri(1, 12), mm = L === 1 ? pick([0, 30]) : L === 2 ? pick([0, 15, 30, 45, 5, 10, 20, 25, 35, 40, 50, 55]) : ri(0, 59), ans = `${hh}:${pad2c(mm)}`;
  const o = new Set([ans]); o.add(`${mm === 0 ? 12 : Math.max(1, Math.round(mm / 5))}:${pad2c(hh * 5 % 60)}`); o.add(`${hh % 12 + 1}:${pad2c(mm)}`); o.add(`${hh}:${pad2c((mm + (L === 3 ? 5 : 30)) % 60)}`);
  while (o.size < 4) o.add(`${ri(1, 12)}:${pad2c(L === 1 ? pick([0, 30]) : ri(0, 11) * 5)}`);
  return mcq('Hány óra van? Válaszd ki a digitális órát!', ans, [...o].filter(x => x !== ans).slice(0, 3), { visual: clockSvg(hh, mm, 190), fmt: v => v, hint: 'A rövid mutató az órát, a hosszú mutató a percet mutatja. A hosszú mutató minden számnál 5 percet lép.' });
};
const TIMEF = [
  [1, 'Hány perc egy óra?', '60', ['100', '30', '24'], '1 óra = 60 perc.'],
  [1, 'Hány óra egy nap?', '24', ['12', '60', '7'], '1 nap = 24 óra.'],
  [1, 'Melyik mutató mutatja a perceket?', 'a hosszú mutató', ['a rövid mutató', 'egyik sem', 'a számlap'], 'Rövid mutató: óra. Hosszú mutató: perc.'],
  [2, 'Mivel mérték az időt régen, ha sütött a Nap?', 'napórával', ['homokórával', 'karórával', 'stopperrel'], 'A napóra a pálca árnyékával mutatja az időt.'],
  [2, 'Mikor nem működik a napóra?', 'éjszaka és borús időben', ['nyáron', 'délben', 'soha nem működik'], 'A napórához napfény kell, hogy árnyék legyen.'],
  [2, 'Hogyan mér időt a homokóra?', 'a homok egyenletesen lepereg egyik feléből a másikba', ['csörög', 'világít', 'mutatója van'], 'Ha lepergett, letelt a kimért idő.'],
  [2, 'Hány másodperc egy perc?', '60', ['100', '10', '24'], '1 perc = 60 másodperc.'],
  [3, 'Mit jelent, hogy háromnegyed 5?', '4 óra 45 perc', ['5 óra 45 perc', '3 óra 45 perc', '5 óra 15 perc'], 'Háromnegyed 5: még negyed óra van 5 óráig.'],
  [3, 'Mit jelent, hogy fél 8?', '7 óra 30 perc', ['8 óra 30 perc', '8 óra 15 perc', '7 óra 15 perc'], 'Fél 8: félúton vagyunk 7 és 8 óra között.'],
  [3, 'Mit jelent, hogy negyed 10?', '9 óra 15 perc', ['10 óra 15 perc', '9 óra 45 perc', '10 óra 25 perc'], 'Negyed 10: 9 óra után negyed órával.']
];
K3.ora = topicFrom(TIMEF, { 1: [clockRead, clockRead, clockRead], 2: [clockRead, clockRead, clockRead], 3: [clockRead, clockRead] });

/* Napok, hónapok, évszakok, kalendárium */
const CAL = [
  [1, 'Melyik évszakban van húsvét?', 'tavasszal', ['nyáron', 'ősszel', 'télen'], 'Húsvétkor a tavasz érkezését is ünnepeljük.'],
  [1, 'Melyik évszakban van a szüret?', 'ősszel', ['tavasszal', 'nyáron', 'télen'], 'Ősszel szedik le a szőlőt.'],
  [1, 'Melyik nap jön a szerda után?', 'csütörtök', ['kedd', 'péntek', 'vasárnap'], 'Hétfő, kedd, szerda, csütörtök, péntek, szombat, vasárnap.'],
  [1, 'Melyik napszak van, amikor felkel a Nap?', 'reggel', ['este', 'éjszaka', 'délután'], 'Reggel, délelőtt, dél, délután, este, éjszaka.'],
  [2, 'Melyik napon ünnepeljük a Föld napját?', 'április 22-én', ['december 24-én', 'március 15-én', 'augusztus 20-án'], 'Ezen a napon a bolygónk védelmére figyelünk.'],
  [2, 'Mikor van a madarak és fák napja?', 'május 10-én', ['január 1-jén', 'október 23-án', 'november 11-én'], 'Ilyenkor madárodúkat készítünk, fát ültetünk.'],
  [2, 'Mikor van a víz világnapja?', 'március 22-én', ['július 1-jén', 'december 6-án', 'november 1-jén'], 'A tiszta víz fontosságára hívja fel a figyelmet.'],
  [2, 'Mikor van az állatok világnapja?', 'október 4-én', ['április 1-jén', 'május 1-jén', 'december 31-én'], 'Ezen a napon az állatok védelmére figyelünk.'],
  [2, 'Melyik ünnephez tartozik a télbúcsúztató jelmezes mulatság?', 'a farsanghoz', ['a szürethez', 'a húsvéthoz', 'a karácsonyhoz'], 'A mohácsi busójárás is farsangi szokás.'],
  [3, 'Melyik napon esznek hagyományosan libát?', 'Márton-napon (november 11.)', ['húsvétkor', 'Szent Iván-éjjel', 'farsangkor'], 'Aki Márton-napon libát eszik, egész évben jóllakik, tartja a mondás.'],
  [3, 'Mit ültetnek Luca-napon (december 13.) egy tányérba, hogy karácsonyra kizöldelljen?', 'búzát', ['krumplit', 'almafát', 'tulipánt'], 'A Luca-búza az újjászülető természetet jelképezi.'],
  [3, 'Mikor ugrálják át hagyományosan a tüzet, a nyári napforduló idején?', 'Szent Iván éjjelén (június 24. körül)', ['karácsonykor', 'Luca-napon', 'Márton-napon'], 'Ez az év egyik legrövidebb éjszakája.'],
  [3, 'Augusztus 20-án az államalapítás mellett melyiket ünnepeljük?', 'az új kenyeret', ['az első hóesést', 'a szüretet', 'a tavasz kezdetét'], 'Nyáron aratnak, az új búzából sütik az első kenyeret.']
];
const WEEKDAYS = ['hétfő', 'kedd', 'szerda', 'csütörtök', 'péntek', 'szombat', 'vasárnap'];
const daysBuild = () => { const st = ri(0, 6), ans = Array.from({ length: 4 }, (_, i) => WEEKDAYS[(st + i) % 7]); return { type: 'build', prompt: 'Rakd sorba a hét napjait! Koppints rájuk sorban.', answer: ans, tiles: shuffle(ans), hint: WEEKDAYS.join(', ') + '.', explain: ans.join(' → ') }; };
const partsBuild = () => { const ans = ['reggel', 'délelőtt', 'délután', 'este']; return { type: 'build', prompt: 'Rakd sorba a napszakokat! Koppints rájuk sorban.', answer: ans, tiles: shuffle(ans), hint: 'Reggel, délelőtt, dél, délután, este, éjszaka.', explain: ans.join(' → ') }; };
K3.naptar = topicFrom(CAL, { 1: [daysBuild, partsBuild, seasonOf, () => monthsBuild(1)], 2: [monthAfter, seasonOf, lifeBuild], 3: [lifeBuild, monthDays] });

/* Föld, Nap, Hold */
const EARTH3 = [
  [1, 'Mi okozza, hogy váltakozik a nappal és az éjszaka?', 'a Föld forog a tengelye körül', ['a Nap éjszakára kialszik', 'a felhők eltakarják a Napot', 'a Hold eltakarja a Napot'], 'A Földnek mindig az a fele van nappalban, amelyik a Nap felé néz.'],
  [2, 'Ha nálunk dél van, mi van a Föld túlsó oldalán?', 'éjszaka', ['szintén dél', 'reggel 8 óra', 'nincs semmi'], 'Ezért van az, hogy a Föld különböző helyein más-más az idő (időzónák).'],
  [2, 'Miért nem ugyanannyi az idő a világ minden pontján?', 'mert a Föld forog, és mindig csak egyik felét éri a napfény', ['mert az órák rosszak', 'mert máshol lassabban telik a nap', 'mert a Hold zavarja'], 'A Földet időzónákra osztották.']
];
K3.egitest = L => Math.random() < .25 ? factQ(pick(EARTH3.filter(f => f[0] <= Math.max(1, L)))) : L === 3 && Math.random() < .3 ? moonQ() : K4.fold(Math.min(L, 2));

/* Lakóhelyünk, közlekedés */
const TOWN = [
  [1, 'Mi Magyarország fővárosa?', 'Budapest', ['Debrecen', 'Szeged', 'Pécs'], 'A főváros a Duna két partján fekszik.'],
  [1, 'Hogy hívjuk a kisebb, falusi települést?', 'község (falu)', ['főváros', 'nagyváros', 'megye'], 'Települések: főváros, város, község (falu), tanya.'],
  [1, 'Mi a tanya?', 'egy-egy ház gazdasági épületekkel, a falvaktól távol', ['egy nagy bevásárlóközpont', 'a város közepe', 'egy hegycsúcs'], 'Tanyák főleg az Alföldön vannak.'],
  [2, 'Hogy hívjuk a város legrégebbi, központi részét?', 'belváros', ['kertváros', 'külváros', 'tanya'], 'A belvárosban vannak a fontos hivatalok, templomok, üzletek.'],
  [2, 'Hogy hívjuk a családi házas, kertes városrészt?', 'kertváros', ['belváros', 'ipari negyed', 'tanya'], 'A kertvárosban kertes családi házak állnak.'],
  [2, 'Melyik a környezetkímélőbb közlekedés?', 'busszal menni sok emberrel együtt', ['mindenki külön autóval megy', 'üresen járatni a motort', 'repülővel menni a szomszéd utcába'], 'A tömegközlekedés, a kerékpár és a gyaloglás kevésbé szennyezi a levegőt.'],
  [3, 'Mi az agglomeráció?', 'egy nagyváros körüli települések, amelyek szorosan kapcsolódnak hozzá', ['a város legmagasabb háza', 'egy hegység neve', 'egy folyó torkolata'], 'Sokan a környező településekről járnak be dolgozni a nagyvárosba.'],
  [3, 'Mit tudsz meg a menetrendből?', 'mikor indul és érkezik a busz vagy a vonat', ['milyen idő lesz holnap', 'mennyibe kerül a kenyér', 'merre van észak'], 'Utazás előtt érdemes megnézni a menetrendet.']
];
const TRANSPORT_SORT = L => sortQ('Szárazföldi, vízi vagy légi közlekedés? Válogasd szét!', { 'szárazföldi': [['vonat', '🚆'], ['busz', '🚌'], ['villamos', '🚋'], ['kerékpár', '🚲'], ['autó', '🚗']], 'vízi': [['hajó', '🚢'], ['komp', '⛴️'], ['csónak', '🛶']], 'légi': [['repülőgép', '✈️'], ['helikopter', '🚁'], ['hőlégballon', '🎈']] }, L === 1 ? 1 : 2, { hint: 'Szárazföldön: utakon, síneken. Vízen: folyón, tavon, tengeren. Levegőben: repülve.' });
K3.lakohely = topicFrom(TOWN, { 1: [TRANSPORT_SORT], 2: [TRANSPORT_SORT], 3: [TRANSPORT_SORT] });

/* Világtájak és térkép */
K3.vilagtaj = L => { const r = Math.random(); if (L === 1) return r < .35 ? K4.compass(1) : r < .55 ? LABELS.compass4() : r < .75 ? compassSet(1) : factQ(pick(MAP_FACTS.filter(f => f[0] === 1))); if (L === 2) return r < .3 ? K4.compass(2) : r < .5 ? LABELS.compassX() : r < .7 ? symQ() : factQ(pick(MAP_FACTS.filter(f => f[0] === 1))); return r < .3 ? K4.compass(3) : r < .5 ? colorQ() : r < .7 ? symQ() : factQ(pick(MAP_FACTS)); };

/* Budapest */
const BP = [
  [1, 'Melyik folyó folyik át Budapesten?', 'a Duna', ['a Tisza', 'a Rába', 'a Dráva'], 'A Duna osztja ketté a várost.'],
  [1, 'A Duna melyik partján van Buda, ahol a Várhegy áll?', 'a nyugati (jobb) partján', ['a keleti (bal) partján', 'a Margit-szigeten', 'a Csepel-szigeten'], 'Buda dombos, Pest sík terület.'],
  [1, 'Hol ülésezik az Országgyűlés Budapesten?', 'az Országházban (Parlamentben)', ['a Halászbástyán', 'a Hősök terén', 'a Margit-szigeten'], 'Az Országház a Duna pesti partján áll.'],
  [1, 'Melyik sziget van Budapesten a Duna közepén, nagy parkkal?', 'a Margit-sziget', ['a Tihanyi-félsziget', 'a Szigetköz', 'a Szentendrei-sziget'], 'A Margit híd és az Árpád híd is érinti.'],
  [2, 'Mikor egyesült Buda, Pest és Óbuda Budapestté?', '1873-ban', ['1000-ben', '1848-ban', '1956-ban'], 'Azóta hívjuk a fővárost Budapestnek.'],
  [2, 'Hány kerülete van Budapestnek?', '23', ['10', '19', '50'], 'A kerületeket római számokkal jelöljük.'],
  [2, 'Melyik budai nevezetesség?', 'a Halászbástya', ['az Országház', 'a Hősök tere', 'a Szent István-bazilika'], 'A Halászbástya és a Mátyás-templom a budai Várnegyedben van.'],
  [2, 'Melyik hegyen áll a Szabadság-szobor?', 'a Gellért-hegyen', ['a Kékesen', 'a Várhegyen', 'a Mecseken'], 'A Gellért-hegyről szép kilátás nyílik a városra.'],
  [3, 'Melyik pesti nevezetesség?', 'a Hősök tere', ['a Halászbástya', 'a Budai Vár', 'a Mátyás-templom'], 'A Hősök tere a Városliget bejáratánál van.'],
  [3, 'Mire volt büszke Budapest 1896-ban?', 'az európai kontinens első földalatti vasútjára', ['az első repülőtérre', 'a világ legmagasabb házára', 'az első autópályára'], 'A kisföldalatti (M1) ma is jár az Andrássy út alatt.'],
  [3, 'Hogy hívjuk Budapest két legnagyobb szigetét?', 'Csepel-sziget és Margit-sziget', ['Szigetköz és Tihany', 'Hanság és Csepel', 'Margit-sziget és Szigetköz'], 'A Csepel-sziget a déli, a Margit-sziget a belső városrészben van.']
];
K3.budapest = topicFrom(BP, { 2: [() => brHl(1)], 3: [() => brHl(1)] });

/* Gyümölcsök, zöldségek, gyógy- és fűszernövények; a kenyér */
const HERBS = [
  [1, 'Melyik növényből főzünk teát hasfájás vagy megfázás ellen?', 'kamilla', ['pipacs', 'nárcisz', 'búza'], 'A kamilla virágából gyógyteát készítünk.'],
  [1, 'Melyik fűszernövény zöld levelét szórjuk a levesbe?', 'petrezselyem', ['tulipán', 'tölgy', 'napraforgó'], 'A petrezselyem gyökerét és levelét is esszük.'],
  [1, 'Melyik részét esszük a répának?', 'a gyökerét', ['a levelét', 'a virágát', 'a termését'], 'A répa a föld alatt nő.'],
  [1, 'Melyik részét esszük az almának?', 'a termését', ['a gyökerét', 'a szárát', 'a levelét'], 'A termés a virágból fejlődik.'],
  [2, 'Melyik gyógynövény termésében van sok C-vitamin?', 'csipkebogyó', ['pipacs', 'gyermekláncfű', 'kamilla'], 'A csipkebogyóból teát és lekvárt is készítenek.'],
  [2, 'Melyik fa virágából készül megfázás elleni tea?', 'hársfa', ['tölgyfa', 'fenyőfa', 'diófa'], 'A hárs nyár elején virágzik, illata messzire érződik.'],
  [2, 'Melyik fűszer híres Szegedről és Kalocsáról?', 'a pirospaprika', ['a fahéj', 'a bors', 'a vanília'], 'A fűszerpaprika hungarikum.'],
  [2, 'Mi történik a lehullott levelekkel és a konyhai növényi hulladékkal a komposztban?', 'lebomlanak, és értékes földdé válnak', ['kővé válnak', 'műanyaggá válnak', 'eltűnnek nyom nélkül'], 'A lebontók (gombák, giliszták) végzik el ezt a munkát.'],
  [3, 'Melyik NEM gyógynövény?', 'a tulipán', ['a kamilla', 'a menta', 'a hárs'], 'Gyógynövény: kamilla, menta, citromfű, hárs, csipkebogyó, kakukkfű.'],
  [3, 'Mitől kel meg a kenyértészta?', 'az élesztőtől', ['a sótól', 'a víztől', 'a liszttől'], 'Az élesztő gázt termel, attól lesz a tészta laza és puha.']
];
const BREAD3 = () => { const ans = ['aratás', 'őrlés', 'dagasztás', 'sütés']; return { type: 'build', prompt: 'Hogyan lesz a búzából kenyér? Rakd sorba! Koppints rájuk sorban.', answer: ans, tiles: shuffle(ans), hint: 'Learatják a búzát, a malomban megőrlik lisztté, a pék megdagasztja a tésztát, végül kisüti.', explain: ans.join(' → ') }; };
const HERB_SORT = L => sortQ('Gyógynövény vagy fűszernövény? Válogasd szét!', { 'gyógynövény (tea)': ['kamilla', 'hárs', 'csipkebogyó', 'citromfű'], 'fűszernövény': ['petrezselyem', 'kapor', 'bazsalikom', 'majoránna'] }, 2, { hint: 'A gyógynövényekből főleg teát főzünk. A fűszernövényekkel az ételt ízesítjük.' });
K3.noveny = topicFrom(HERBS, { 1: [() => LABELS.plant(), () => K4.plant(1)], 2: [BREAD3, HERB_SORT, () => SORTS.edible(2)], 3: [BREAD3, HERB_SORT, () => K4.plant(3)] });

/* Háziállatok, vadon élő állatok */
K3.allat = L => { const r = Math.random(); if (r < .3) return youngItem(); if (r < .5) return productItem(); if (r < .65) return FARM_SORT(1); return K4.animal(L === 3 ? 2 : 1); };

/* Erdő, mező, vízpart */
const FOREST = [
  [1, 'Melyik állat él az erdőben?', 'az őz', ['a ponty', 'a tehén', 'a teve'], 'Az erdő lakói: őz, szarvas, vaddisznó, róka, mókus, harkály.'],
  [1, 'Melyik növény nő a vízparton?', 'a nád', ['a kaktusz', 'a búza', 'a fenyő'], 'A vízpart növényei: nád, gyékény, sás, fűz.'],
  [2, 'Melyik az erdő legfelső szintje?', 'a lombkoronaszint', ['a cserjeszint', 'a gyepszint', 'a mohaszint'], 'Felülről lefelé: lombkoronaszint, cserjeszint, gyepszint, mohaszint.'],
  [2, 'Mi a mesterséges életközösség?', 'amit az ember hozott létre és gondoz, például a park', ['az ősi erdő', 'a vadon élő tó', 'a hegyi rét'], 'Természetes: erdő, mező, vízpart. Mesterséges: park, kert, gyümölcsös, szántóföld.'],
  [3, 'Miért van az őznek és a nyúlnak szemben a halnak más testfelépítése?', 'mert más az élőhelyük és az életmódjuk', ['mert más a színük', 'véletlenül', 'mert más a nevük'], 'Az élőlények testfelépítése az élőhelyükhöz alkalmazkodott.']
];
const layersBuild = () => { const ans = ['lombkoronaszint', 'cserjeszint', 'gyepszint', 'mohaszint']; return { type: 'build', prompt: 'Rakd sorba az erdő szintjeit felülről lefelé! Koppints rájuk sorban.', answer: ans, tiles: shuffle(ans), hint: 'Legfelül a fák lombja, alatta a bokrok, aztán a fű és a virágok, legalul a moha.', explain: ans.join(' → ') }; };
K3.eletkoz = topicFrom(FOREST, { 1: [() => K4.habitat(1), () => SORTS.habitat(1)], 2: [() => K4.habitat(2), layersBuild], 3: [layersBuild, () => K4.habitat(3)] });

/* Testünk, egészségünk */
const REST_SORT = L => sortQ('Aktív vagy passzív pihenés? Válogasd szét!', { 'aktív pihenés': ['kirándulás', 'biciklizés', 'labdázás', 'úszás', 'táncolás'], 'passzív pihenés': ['alvás', 'olvasás', 'zenehallgatás', 'pihenés a kanapén'] }, L === 1 ? 2 : 3, { hint: 'Aktív pihenés: mozgással pihenünk. Passzív pihenés: nyugalomban pihenünk.' });
K3.test = L => { const r = Math.random(); if (r < .2) return REST_SORT(L); if (r < .55) return K4.body(1); return K4.health(Math.min(L, 2)); };

/* Válogató és Ki vagyok én? a 3. osztálynak */
const SORTS3 = [LIVE_SORT, MAG_SORT, TRANSPORT_SORT, REST_SORT, HERB_SORT, L => SORTS.state(L), L => SORTS.light(L), L => SORTS.water(L)];
K3.sorter = L => pick(SORTS3)(L);
K3.ki = L => { const pool = RIDDLES.filter(r => (L === 1 ? ['állat', 'növény'] : ['állat', 'növény', 'test', 'jelenség']).includes(r[0])); const [, cl, a, w] = pick(pool); return riddleQ(cl, a, w); };

/* item-based questions to give every topic enough variety */
const liveItem = fromGroups({ 'élő': [['fa', '🌳'], ['gomba', '🍄'], ['kutya', '🐕'], ['virág', '🌷'], ['hal', '🐟'], ['katica', '🐞'], ['fű', '🌱'], ['ember', '🧒'], ['madár', '🐦']], 'élettelen': [['kő', '🪨'], ['felhő', '☁️'], ['autó', '🚗'], ['víz', '💧'], ['labda', '⚽'], ['ház', '🏠'], ['homok', '⏳'], ['szék', '🪑']] },
  w => `Élő vagy élettelen: <b>${w}</b>?`, 'Az élőlény táplálkozik, lélegzik, növekszik és szaporodik.', { keep: true });
const SENSE = [['a citrom savanyú', 'a nyelvemmel (ízlelés)'], ['a cukor édes', 'a nyelvemmel (ízlelés)'], ['milyen színű az alma', 'a szememmel (látás)'], ['milyen alakú a felhő', 'a szememmel (látás)'], ['csörög a kulcscsomó', 'a fülemmel (hallás)'], ['énekel a madár', 'a fülemmel (hallás)'], ['illatos a rózsa', 'az orrommal (szaglás)'], ['füstszag van', 'az orrommal (szaglás)'], ['sima az üveg', 'a bőrömmel (tapintás)'], ['hideg a jégkocka', 'a bőrömmel (tapintás)']];
const senseItem = () => { const [w, a] = pick(SENSE); return mcq(`Mivel érzékeled, hogy ${w}?`, a, ['a nyelvemmel (ízlelés)', 'a szememmel (látás)', 'a fülemmel (hallás)', 'az orrommal (szaglás)', 'a bőrömmel (tapintás)'].filter(x => x !== a).sort(() => Math.random() - .5).slice(0, 3), { fmt: v => v, hint: 'Szem: látás. Fül: hallás. Orr: szaglás. Nyelv: ízlelés. Bőr: tapintás.' }); };
const magnetItem = fromGroups({ 'igen, vonzza': ['vasszög', 'gemkapocs', 'vascsavar', 'acél olló', 'biztosítótű', 'vasreszelék'], 'nem vonzza': ['fakanál', 'papír', 'radír', 'üvegpohár', 'alumíniumdoboz', 'műanyag vonalzó', 'gumilabda'] },
  w => `Vonzza a mágnes: <b>${w}</b>?`, 'A mágnes a vasat és az acélt vonzza. A fát, a papírt, a műanyagot, az üveget és az alumíniumot nem.', { keep: true });
const transportItem = fromGroups({ 'szárazföldön': [['vonat', '🚆'], ['busz', '🚌'], ['villamos', '🚋'], ['kerékpár', '🚲'], ['autó', '🚗'], ['metró', '🚇'], ['traktor', '🚜']], 'vízen': [['hajó', '🚢'], ['komp', '⛴️'], ['csónak', '🛶'], ['vitorlás', '⛵']], 'levegőben': [['repülőgép', '✈️'], ['helikopter', '🚁'], ['hőlégballon', '🎈']] },
  w => `Hol közlekedik ${artOf(w)} <b>${w}</b>?`, 'Szárazföldön: utakon, síneken. Vízen: folyón, tavon, tengeren. Levegőben: repülve.', { keep: true });
const bpItem = fromGroups({ 'Budán': ['a Budavári Palota', 'a Halászbástya', 'a Mátyás-templom', 'a Gellért-hegy', 'a Citadella'], 'Pesten': ['az Országház', 'a Szent István-bazilika', 'a Hősök tere', 'a Városliget', 'az Operaház', 'az Andrássy út'] },
  w => `Budán vagy Pesten van ${w}?`, 'Buda a Duna nyugati, dombos partján van (Vár, Gellért-hegy). Pest a keleti, sík parton (Országház, Hősök tere).', { keep: true });
TOWN.push(
  [1, 'Melyik szárazföldi közlekedési eszköz?', 'a villamos', ['a komp', 'a helikopter', 'a vitorlás'], 'A villamos síneken jár a városban.'],
  [1, 'Mivel lehet a legkörnyezetkímélőbben iskolába menni a közeli lakásból?', 'gyalog vagy kerékpárral', ['taxival', 'helikopterrel', 'motorcsónakkal'], 'Ez nem szennyezi a levegőt, és egészséges is.'],
  [2, 'Hogy hívjuk a város szélén lévő városrészt?', 'külváros', ['belváros', 'városközpont', 'tanya'], 'A külváros a város szélén van, gyakran ott vannak a gyárak és a raktárak.'],
  [2, 'Melyik vízi közlekedési eszköz visz át autókat is a folyón, ahol nincs híd?', 'a komp', ['a metró', 'a villamos', 'a helikopter'], 'A komp folyón vagy tavon szállít embereket és járműveket.']);
BP.push([1, 'Melyik a legrégebbi budapesti Duna-híd?', 'a Lánchíd', ['a Megyeri híd', 'a Petőfi híd', 'a Rákóczi híd'], '1849-ben adták át, kőoroszlánok őrzik.'],
  [1, 'Melyik épületben őrzik a Szent Koronát?', 'az Országházban', ['a Halászbástyán', 'a Nagyvásárcsarnokban', 'a Hősök terén'], 'Az Országház a Duna pesti partján álló, nagy kupolás épület.']);
LIVING.push([2, 'Milyen életjelenség, amikor a kiscica egyre nagyobb lesz?', 'növekedés', ['szaporodás', 'táplálkozás', 'légzés'], 'Életjelenségek: táplálkozás, légzés, növekedés, szaporodás, mozgás.'],
  [3, 'Milyen életjelenség, amikor a növény magot hoz, és abból új növény lesz?', 'szaporodás', ['növekedés', 'légzés', 'mozgás'], 'Életjelenségek: táplálkozás, légzés, növekedés, szaporodás, mozgás.'],
  [3, 'Mi a közös a fában és a kutyában?', 'mindkettő élőlény: táplálkozik, nő, szaporodik', ['mindkettő tud futni', 'mindkettőnek van levele', 'semmi'], 'Az élőlények közös jellemzői az életjelenségek.']);
MAGNET.push([1, 'Miből készül a mágnes által vonzott gemkapocs?', 'acélból (vasból)', ['fából', 'műanyagból', 'papírból'], 'A mágnes a vasat és az acélt vonzza.']);
K3.elo = topicFrom(LIVING, { 1: [LIVE_SORT, liveItem, senseItem], 2: [LIVE_SORT, liveItem, senseItem], 3: [LIVE_SORT, senseItem] });
K3.magnes = topicFrom(MAGNET, { 1: [MAG_SORT, magnetItem, magnetItem], 2: [MAG_SORT, magnetItem, magnetItem], 3: [MAG_SORT, magnetItem] });
K3.lakohely = topicFrom(TOWN, { 1: [TRANSPORT_SORT, transportItem, transportItem], 2: [TRANSPORT_SORT, transportItem], 3: [TRANSPORT_SORT, transportItem] });
K3.budapest = topicFrom(BP, { 1: [bpItem], 2: [() => brHl(1), bpItem], 3: [() => brHl(1), bpItem] });
K3.viz = topicFrom(WATER3, { 1: [() => SORTS.state(1), () => heatLab(1), () => K4.state(1), () => K4.state(1)], 2: [() => heatLab(2), cycleBuild, () => K4.state(2)], 3: [cycleBuild, () => heatLab(3), () => K4.state(2)] });
SORTS3.push(L => SORTS.burn(L), L => SORTS.health(L), L => SORTS.habitat(L), L => FARM_SORT(L), L => MOVE_SORT(1), L => BIN_SORT(1), L => SORTS.edible(L));
PAGES['kornyezet-3'] = {
  id: 'kornyezet-3', title: 'Környezetismeret', grade: 3,
  blurb: 'Élő és élettelen, mérés, a víz és halmazállapotai, mágnesesség, az idő mérése és a naptár, Föld, Nap, Hold, lakóhelyünk és Budapest, világtájak, növények és állatok, életközösségek, egészségünk. Egy kör 10 feladat.',
  topics: [
    { id: 'sorter', sample: '🧺', name: 'Válogató', desc: 'Válogasd szét a kártyákat a kosarakba!', gen: K3.sorter },
    { id: 'ki', sample: '❓', name: 'Ki vagyok én?', desc: 'Találós kérdések: minél kevesebb tippből!', gen: K3.ki },
    { id: 'elo', sample: '🌳 🪨', name: 'Élő és élettelen', desc: 'Életjelenségek, érzékszervek, tulajdonságok.', gen: L => K3.elo(L) },
    { id: 'meres', sample: 'cm · kg · l', name: 'Mérés', desc: 'Mérőeszközök és mértékegységek.', gen: K3.meres },
    { id: 'viz', sample: '🧊 💧 ☁️', name: 'A víz', desc: 'Halmazállapotok, a víz körforgása, víztakarékosság.', gen: L => K3.viz(L) },
    { id: 'oldat', sample: '🧂 🥄', name: 'A különleges víz', desc: 'Oldatok, keverékek, visszafordítható változások.', gen: K3.oldat },
    { id: 'magnes', sample: '🧲', name: 'Mágnesesség', desc: 'Mit vonz a mágnes? Pólusok, iránytű.', gen: L => K3.magnes(L) },
    { id: 'ora', sample: '🕒', name: 'Mérd meg az időt!', desc: 'Óraolvasás, időmérő eszközök.', gen: K3.ora },
    { id: 'naptar', sample: '📅', name: 'Naptár és jeles napok', desc: 'Napok, hónapok, évszakok, ünnepek, életszakaszok.', gen: K3.naptar },
    { id: 'egitest', sample: '🌍 ☀️ 🌙', name: 'Föld, Nap, Hold', desc: 'Nappal és éjszaka, évszakok, holdfázisok.', gen: K3.egitest },
    { id: 'lakohely', sample: '🏘️ 🚌', name: 'Lakóhelyünk, közlekedés', desc: 'Település, városrészek, közlekedés.', gen: L => K3.lakohely(L) },
    { id: 'vilagtaj', sample: 'É · K · D · Ny', name: 'Világtájak és térkép', desc: 'Iránytű, alaprajz, térképjelek.', gen: K3.vilagtaj },
    { id: 'budapest', sample: '🏛️', name: 'Budapest, a fővárosunk', desc: 'Buda és Pest, nevezetességek, hidak.', gen: L => K3.budapest(L) },
    { id: 'noveny', sample: '🍎 🌿 🍞', name: 'Növények, gyógynövények', desc: 'Növényi részek, gyógy- és fűszernövények, a kenyér útja.', gen: K3.noveny },
    { id: 'allat', sample: '🐄 🦊', name: 'Háziállatok, vadállatok', desc: 'Háziállatok és kicsinyeik, állatcsoportok.', gen: K3.allat },
    { id: 'eletkoz', sample: '🌳 🌾 🌊', name: 'Erdő, mező, vízpart', desc: 'Életközösségek, az erdő szintjei.', gen: K3.eletkoz },
    { id: 'test', sample: '👁️ 🩺', name: 'Testünk, egészségünk', desc: 'Érzékszervek, egészséges életmód, pihenés.', gen: K3.test }
  ]
};

/* ===== extra questions, so that repeated rounds stay fresh =====
   Loaded after all subject files: adds to their lists and wraps some topics' generators. */

const topicOf = (pid, tid) => PAGES[pid] && PAGES[pid].topics.find(t => t.id === tid);
// mix a list of [level, question, answer, wrongs, hint] facts into a topic; p = share of the new facts
function addFacts(pid, tid, facts, p = .5) {
  const t = topicOf(pid, tid); if (!t) return;
  const base = t.gen;
  t.gen = L => { const pool = facts.filter(f => f[0] === L); return pool.length && Math.random() < p ? factQ(pick(pool)) : base(L); };
}
function setGen(pid, tid, gen) { const t = topicOf(pid, tid); if (t) t.gen = gen; }

/* ---------- reading comprehension: more texts, and up to three questions per text ---------- */
// level 1: the first questions, level 3: the last (harder) ones, level 2: any
const compPick = (t, L) => { const n = t.q.length; return t.q[L === 1 ? ri(0, Math.max(0, n - 2)) : L === 3 ? ri(Math.min(1, n - 1), n - 1) : ri(0, n - 1)]; };
const compGen = list => L => { const t = pick(list), [q, a, wr] = compPick(t, L); return { ...mcq('Olvasd el figyelmesen, és válaszolj!', a, wr, { fmt: v => v, visual: `<div><div class="passage">${t.t}</div><div class="qline">${q}</div></div>`, hint: 'Olvasd el a szöveget még egyszer, és keresd meg benne a választ.' }), key: undefined }; };

COMP2.push(
  { t: 'Zoli a parkban sétált a nagypapájával. Egy padon ültek le, és kenyérmorzsát szórtak a galamboknak. Hazafelé fagyit is ettek.', q: [['Kivel sétált Zoli?', 'A nagypapájával.', ['Az anyukájával.', 'A barátjával.']], ['Mit szórtak a galamboknak?', 'Kenyérmorzsát.', ['Magot.', 'Kekszet.']], ['Mit ettek hazafelé?', 'Fagyit.', ['Pogácsát.', 'Almát.']]] },
  { t: 'Réka kertjében három tyúk és egy kakas él. A tyúkok minden reggel tojnak. Réka gyűjti össze a tojásokat egy kosárba.', q: [['Hány tyúk él Réka kertjében?', 'Három.', ['Egy.', 'Öt.']], ['Ki gyűjti össze a tojásokat?', 'Réka.', ['A kakas.', 'Réka anyukája.']], ['Mibe gyűjti Réka a tojásokat?', 'Egy kosárba.', ['Egy dobozba.', 'Egy vödörbe.']]] },
  { t: 'Csütörtökön Tomi születésnapja volt. Kapott egy piros kisautót és egy könyvet a dinoszauruszokról. A tortáján hét gyertya égett.', q: [['Melyik napon volt Tomi születésnapja?', 'Csütörtökön.', ['Kedden.', 'Vasárnap.']], ['Milyen színű kisautót kapott Tomi?', 'Pirosat.', ['Kéket.', 'Zöldet.']], ['Hány éves lett Tomi?', 'Hét.', ['Hat.', 'Nyolc.']]] },
  { t: 'Télen nagy hó esett. Emma és Dani hóembert építettek az udvaron. A szeme két darab szén lett, az orra egy sárgarépa.', q: [['Mit építettek a gyerekek?', 'Hóembert.', ['Hóvárat.', 'Szánkót.']], ['Hol építették?', 'Az udvaron.', ['A parkban.', 'Az iskolában.']], ['Mi lett a hóember orra?', 'Egy sárgarépa.', ['Egy darab szén.', 'Egy gomb.']]] },
  { t: 'Ancsa minden este fogat mos, aztán pizsamát vesz. Lefekvés előtt anya mesét olvas neki. Ancsa kedvenc meséje a Kisgömböc.', q: [['Mit csinál Ancsa először este?', 'Fogat mos.', ['Pizsamát vesz.', 'Mesét olvas.']], ['Ki olvas mesét Ancsának?', 'Anya.', ['Apa.', 'A nagymama.']], ['Melyik Ancsa kedvenc meséje?', 'A Kisgömböc.', ['A Hamupipőke.', 'A Piroska és a farkas.']]] },
  { t: 'A piacon anya krumplit, hagymát és paprikát vett. Bálint vitte a kosarat. Otthon paprikás krumpli lett az ebéd.', q: [['Hol vásárolt anya?', 'A piacon.', ['A boltban.', 'A pékségben.']], ['Ki vitte a kosarat?', 'Bálint.', ['Anya.', 'Az árus.']], ['Mi lett az ebéd?', 'Paprikás krumpli.', ['Gulyásleves.', 'Rántott hús.']]] },
  { t: 'Nyáron a család a Balatonhoz utazott. A gyerekek egész nap fürödtek és homokvárat építettek. Este lángost ettek.', q: [['Hová utazott a család?', 'A Balatonhoz.', ['A hegyekbe.', 'A nagymamához.']], ['Mit építettek a gyerekek?', 'Homokvárat.', ['Hóembert.', 'Hidat.']], ['Mit ettek este?', 'Lángost.', ['Pizzát.', 'Palacsintát.']]] },
  { t: 'Kati kiskertjében sok virág nyílik. A tulipán piros, a nárcisz sárga, a jácint lila. Kati minden reggel meglocsolja őket.', q: [['Milyen színű a tulipán?', 'Piros.', ['Sárga.', 'Lila.']], ['Melyik virág lila?', 'A jácint.', ['A nárcisz.', 'A tulipán.']], ['Mikor locsolja meg Kati a virágokat?', 'Minden reggel.', ['Minden este.', 'Vasárnaponként.']]] },
  { t: 'Az osztály állatkertbe ment. Láttak elefántot, zsiráfot és majmokat. A gyerekeknek a majmok tetszettek a legjobban, mert nagyon viccesek voltak.', q: [['Hová ment az osztály?', 'Az állatkertbe.', ['A cirkuszba.', 'A múzeumba.']], ['Melyik állatok tetszettek a legjobban?', 'A majmok.', ['Az elefántok.', 'A zsiráfok.']], ['Miért tetszettek a majmok?', 'Mert viccesek voltak.', ['Mert nagyok voltak.', 'Mert énekeltek.']]] },
  { t: 'Vili, a papagáj, tud beszélni. Reggel azt mondja: „Jó reggelt!” Ha éhes, hangosan kiabál: „Kérek kekszet!”', q: [['Milyen állat Vili?', 'Papagáj.', ['Kutya.', 'Macska.']], ['Mit mond Vili reggel?', '„Jó reggelt!”', ['„Kérek kekszet!”', '„Jó éjszakát!”']], ['Mit kér Vili, ha éhes?', 'Kekszet.', ['Almát.', 'Magot.']]] },
  { t: 'Ádám elejtette a poharat, és az eltört. Gyorsan szólt anyának. Anya segített feltakarítani a szilánkokat, és megdicsérte Ádámot, hogy szólt.', q: [['Mi tört el?', 'A pohár.', ['A tányér.', 'Az ablak.']], ['Kinek szólt Ádám?', 'Anyának.', ['Apának.', 'A testvérének.']], ['Miért dicsérte meg anya Ádámot?', 'Mert szólt neki.', ['Mert nem tört el semmi.', 'Mert egyedül feltakarított.']]] },
  { t: 'Ősszel Gabi és apa sárkányt eregettek a dombon. Erős szél fújt, így a sárkány nagyon magasra szállt. A sárkány farka színes masnikból készült.', q: [['Mikor eregettek sárkányt?', 'Ősszel.', ['Tavasszal.', 'Télen.']], ['Miből készült a sárkány farka?', 'Színes masnikból.', ['Papírból.', 'Madzagból.']], ['Miért szállt magasra a sárkány?', 'Mert erős szél fújt.', ['Mert könnyű volt.', 'Mert apa feldobta.']]] },
  { t: 'Juli a könyvtárba ment. Két könyvet kölcsönzött ki: egyet a lovakról, egyet a csillagokról. Két hét múlva vissza kell vinnie őket.', q: [['Hová ment Juli?', 'A könyvtárba.', ['Az iskolába.', 'A boltba.']], ['Hány könyvet kölcsönzött ki?', 'Kettőt.', ['Egyet.', 'Hármat.']], ['Mikor kell visszavinnie a könyveket?', 'Két hét múlva.', ['Holnap.', 'Egy év múlva.']]] },
  { t: 'Reggel köd volt, ezért a busz lassan ment. Marci így tíz percet késett az iskolából. A tanító néni megértette, és nem haragudott.', q: [['Milyen idő volt reggel?', 'Köd volt.', ['Esett a hó.', 'Sütött a nap.']], ['Mennyit késett Marci?', 'Tíz percet.', ['Öt percet.', 'Egy órát.']], ['Miért késett Marci?', 'Mert a köd miatt lassan ment a busz.', ['Mert elaludt.', 'Mert otthon felejtette a táskáját.']]] }
);
COMP3.push(
  { t: 'A tűzoltók nemcsak a tüzet oltják el. Ha egy macska fennragad a fán, vagy árvíz van, akkor is segítenek. A tűzoltóautón létra, tömlő és sok szerszám van. Az általános segélyhívó szám: 112.', q: [['Mi az általános segélyhívó szám?', '112.', ['911.', '123.']], ['Mi van a tűzoltóautón?', 'Létra, tömlő és szerszámok.', ['Ágyak és párnák.', 'Csak víz.']], ['Mit tudunk meg a tűzoltókról?', 'Nemcsak tüzet oltanak, hanem más bajban is segítenek.', ['Csak tüzet oltanak.', 'Csak állatokat mentenek.']]] },
  { t: 'Kata nagymamája régen falun élt. Akkor még nem volt a házukban vízvezeték, ezért a kútról hordták a vizet. Este petróleumlámpa világított, mert villany sem volt.', q: [['Hol élt régen Kata nagymamája?', 'Falun.', ['Budapesten.', 'Egy hajón.']], ['Honnan hordták a vizet?', 'A kútról.', ['A folyóból.', 'A csapból.']], ['Miért petróleumlámpa világított?', 'Mert nem volt villany.', ['Mert szebb volt.', 'Mert olcsóbb volt a villanynál.']]] },
  { t: 'A hangyák nagy családokban, bolyokban élnek. Minden hangyának megvan a feladata: vannak, akik élelmet gyűjtenek, mások a bolyt építik vagy a petéket gondozzák. A királynő petéket rak.', q: [['Hogy hívjuk a hangyák otthonát?', 'Boly.', ['Kaptár.', 'Odú.']], ['Mi a királynő feladata?', 'Petéket rak.', ['Élelmet gyűjt.', 'A bolyt építi.']], ['Mit mutat a szöveg a hangyákról?', 'Hogy közösen, munkamegosztásban dolgoznak.', ['Hogy egyedül élnek.', 'Hogy csak játszanak.']]] },
  { t: 'Bálint először ment egyedül a pékségbe. Anya adott neki egy listát: egy kenyér, hat kifli és egy kakaós csiga. A pénztárnál Bálint rájött, hogy a csigát elfelejtette, ezért visszament érte.', q: [['Hány kiflit kellett venni?', 'Hatot.', ['Egyet.', 'Négyet.']], ['Mit felejtett el Bálint először?', 'A kakaós csigát.', ['A kenyeret.', 'A kiflit.']], ['Hol vette észre Bálint a hibát?', 'A pénztárnál.', ['Otthon.', 'Az utcán.']]] },
  { t: 'A vakond a föld alatt él. Mellső lábaival ássa a hosszú járatokat. A szeme nagyon kicsi, alig lát, de a szaglása és a hallása kiváló. Gilisztákat és rovarokat eszik.', q: [['Mivel ás a vakond?', 'A mellső lábaival.', ['Az orrával.', 'A fogaival.']], ['Mit eszik a vakond?', 'Gilisztákat és rovarokat.', ['Füvet és gyökereket.', 'Halakat.']], ['Melyik érzékszerve gyenge a vakondnak?', 'A látása.', ['A szaglása.', 'A hallása.']]] },
  { t: 'Március 15-én Zsófi kokárdát tűzött a kabátjára. Az iskolában ünnepséget tartottak, ahol a negyedikesek verset mondtak. Zsófi is szerepelt: ő a Nemzeti dalt szavalta.', q: [['Mit tűzött Zsófi a kabátjára?', 'Kokárdát.', ['Virágot.', 'Jelvényt.']], ['Kik mondtak verset az ünnepségen?', 'A negyedikesek.', ['A tanárok.', 'Az elsősök.']], ['Melyik verset szavalta Zsófi?', 'A Nemzeti dalt.', ['A Himnuszt.', 'A Szózatot.']]] },
  { t: 'A busz megállt a megállóban. Egy idős néni szállt fel nehéz szatyrokkal. Peti felállt, és átadta neki a helyét. A néni megköszönte, és mosolyogva leült.', q: [['Ki szállt fel a buszra?', 'Egy idős néni.', ['Egy kisfiú.', 'Egy rendőr.']], ['Mit csinált Peti?', 'Átadta a helyét.', ['Segített leszállni.', 'Megvette a jegyet.']], ['Milyen volt Peti?', 'Udvarias és segítőkész.', ['Szemtelen.', 'Ijedős.']]] },
  { t: 'Idén nyáron nagyon meleg volt, és sokáig nem esett az eső. A kertben a növények elhervadtak volna, ezért Lőrinc minden este meglocsolta őket. A paradicsomok így szépen megértek.', q: [['Mikor locsolt Lőrinc?', 'Minden este.', ['Minden reggel.', 'Hetente egyszer.']], ['Mi lett a paradicsomokkal?', 'Szépen megértek.', ['Elhervadtak.', 'Elfagytak.']], ['Miért kellett locsolni?', 'Mert sokáig nem esett az eső.', ['Mert túl sok eső esett.', 'Mert hideg volt.']]] },
  { t: 'A sün éjszaka indul táplálékot keresni. Csigákat, bogarakat és gilisztákat eszik. Ha veszélyben van, gombóccá gömbölyödik, és a tüskéi megvédik. Télen avarkupacban alszik.', q: [['Mikor keres táplálékot a sün?', 'Éjszaka.', ['Délben.', 'Reggel.']], ['Hol tölti a telet a sün?', 'Avarkupacban.', ['Fa odújában.', 'A tó jegén.']], ['Mit csinál a sün, ha veszélyben van?', 'Gombóccá gömbölyödik.', ['Elszalad.', 'Elbújik a vízben.']]] },
  { t: 'Eszter hegedülni tanul. Hetente kétszer jár zeneiskolába, otthon pedig minden nap gyakorol fél órát. Decemberben a karácsonyi hangversenyen fog játszani.', q: [['Milyen hangszeren tanul Eszter?', 'Hegedűn.', ['Zongorán.', 'Furulyán.']], ['Hányszor jár zeneiskolába egy héten?', 'Kétszer.', ['Egyszer.', 'Minden nap.']], ['Mennyit gyakorol otthon naponta?', 'Fél órát.', ['Két órát.', 'Öt percet.']]] },
  { t: 'A hóvirág az egyik első tavaszi virág. Már februárban kidugja a fejét a hó alól. Fehér, lecsüngő virága kis harangra hasonlít. Védett növény, ezért nem szabad leszedni.', q: [['Mikor nyílik a hóvirág?', 'Már februárban.', ['Nyár közepén.', 'Ősszel.']], ['Mire hasonlít a virága?', 'Egy kis harangra.', ['Egy csillagra.', 'Egy labdára.']], ['Miért nem szabad leszedni a hóvirágot?', 'Mert védett növény.', ['Mert mérgező.', 'Mert szúr.']]] },
  { t: 'Dávid kedvenc sportja a foci. Szombatonként meccse van a csapatával. A legutóbbi meccsen ő lőtte a győztes gólt az utolsó percben. A csapat 2:1-re nyert.', q: [['Mikor vannak Dávid meccsei?', 'Szombatonként.', ['Vasárnaponként.', 'Hétfőnként.']], ['Mikor lőtte Dávid a gólt?', 'Az utolsó percben.', ['Az első percben.', 'A szünetben.']], ['Mi lett a meccs eredménye?', 'Dávidék 2:1-re nyertek.', ['Döntetlen lett.', 'Dávidék kikaptak.']]] }
);
COMP.push(
  { t: 'Magyarország leghíresebb barlangja az Aggteleki-karszt Baradla-barlangja. A cseppkövek úgy keletkeznek, hogy a mészkövön átszivárgó víz cseppenként lerakja az oldott anyagot. Egy cseppkő száz év alatt csak körülbelül egy centimétert nő.', q: [['Hogy hívják Aggtelek leghíresebb barlangját?', 'Baradla.', ['Pál-völgyi-barlang.', 'Szemlő-hegyi-barlang.']], ['Hogyan keletkeznek a cseppkövek?', 'A szivárgó víz lerakja az oldott anyagot.', ['A szél hordja össze őket.', 'Az emberek faragják ki őket.']], ['Mit tudunk meg a cseppkövek növekedéséről?', 'Nagyon lassan nőnek.', ['Néhány nap alatt megnőnek.', 'Télen gyorsabban nőnek.']]] },
  { t: 'Mátyás király sokszor álruhában járta az országot. Így tudta meg, hogyan élnek az emberek, és kik bánnak velük igazságtalanul. A nép ezért nevezte őt igazságos Mátyásnak. Sok mese szól róla.', q: [['Milyen jelzőt kapott Mátyás a néptől?', 'Igazságos.', ['Bátor.', 'Gazdag.']], ['Miért járt Mátyás álruhában?', 'Hogy megtudja, hogyan élnek az emberek.', ['Hogy elbújjon az ellenség elől.', 'Mert szerette a jelmezeket.']], ['Mit tudunk meg a szöveg végén?', 'Hogy sok mese szól róla.', ['Hogy sosem hagyta el a palotát.', 'Hogy nem szerette a népet.']]] },
  { t: 'A szelektív hulladékgyűjtés azt jelenti, hogy a szemetet anyag szerint külön gyűjtjük. A sárga kukába a műanyag és a fém, a kékbe a papír kerül. Az üveget külön konténerbe visszük. Így a hulladék nagy részét újra fel lehet használni.', q: [['Milyen színű kukába kerül a papír?', 'Kékbe.', ['Sárgába.', 'Zöldbe.']], ['Hová visszük az üveget?', 'Külön konténerbe.', ['A kék kukába.', 'A sárga kukába.']], ['Miért jó a szelektív gyűjtés?', 'Mert a hulladékot újra fel lehet használni.', ['Mert kevesebb kuka kell.', 'Mert így nem kell kivinni a szemetet.']]] },
  { t: 'Kristóf a nyári szünetben a nagyszüleinél volt a tanyán. Reggelente segített megetetni az állatokat: a tyúkokat, a kecskéket és a lovat. A ló neve Csillag volt, mert fehér folt volt a homlokán. A szünet végére Kristóf már egyedül is meg tudta nyergelni.', q: [['Hol töltötte Kristóf a nyári szünetet?', 'A nagyszüleinél a tanyán.', ['Táborban.', 'A tengerparton.']], ['Miért hívták a lovat Csillagnak?', 'Mert fehér folt volt a homlokán.', ['Mert éjjel szeretett futni.', 'Mert nagyon gyors volt.']], ['Mit tanult meg Kristóf a szünet végére?', 'Egyedül megnyergelni a lovat.', ['Megfejni a kecskét.', 'Traktort vezetni.']]] },
  { t: 'A Holdon nincs levegő, ezért ott hang sem terjed. Az űrhajósoknak szkafandert kell viselniük. Mivel a Hold vonzása hatszor gyengébb a Földénél, az űrhajósok ott nagyokat tudnak ugrani.', q: [['Mit kell viselniük az űrhajósoknak?', 'Szkafandert.', ['Esőkabátot.', 'Búvárruhát.']], ['Miért nem terjed a hang a Holdon?', 'Mert nincs levegő.', ['Mert túl hideg van.', 'Mert sötét van.']], ['Miért tudnak az űrhajósok nagyokat ugrani a Holdon?', 'Mert gyengébb a Hold vonzása.', ['Mert erősebbek lettek.', 'Mert rugós a cipőjük.']]] },
  { t: 'Hanna osztálya újságot készít. Hanna írja az iskolai híreket, Levente rajzolja a képregényt, Boróka pedig a rejtvényeket állítja össze. Az újság havonta egyszer jelenik meg, és mindenki kap belőle egy példányt.', q: [['Mit csinál Levente?', 'Képregényt rajzol.', ['Híreket ír.', 'Rejtvényeket készít.']], ['Ki állítja össze a rejtvényeket?', 'Boróka.', ['Hanna.', 'Levente.']], ['Milyen gyakran jelenik meg az újság?', 'Havonta egyszer.', ['Hetente.', 'Évente egyszer.']]] },
  { t: 'A fecskék sárból építik a fészküket, gyakran házak eresze alá. Repülés közben kapják el a rovarokat. Ősszel, mielőtt elindulnak Afrikába, a villanydrótokon gyülekeznek. A népi mondás szerint ha alacsonyan repülnek, eső várható.', q: [['Miből építik a fecskék a fészküket?', 'Sárból.', ['Gallyakból.', 'Tollból.']], ['Hol gyülekeznek ősszel a fecskék?', 'A villanydrótokon.', ['A háztetőkön.', 'A tó partján.']], ['Mit jelez a népi mondás szerint, ha a fecskék alacsonyan repülnek?', 'Hogy eső várható.', ['Hogy jön a tél.', 'Hogy nagy meleg lesz.']]] },
  { t: 'Zsombor megtalálta a padláson nagyapja régi fényképezőgépét. Ebben még film volt, nem memóriakártya. A képeket nem lehetett azonnal megnézni: a filmet előbb elő kellett hívatni. Zsombor kipróbálta, és két hét múlva kapta meg a képeit.', q: [['Mit talált Zsombor a padláson?', 'Egy régi fényképezőgépet.', ['Egy régi rádiót.', 'Egy régi telefont.']], ['Mi volt a gépben memóriakártya helyett?', 'Film.', ['Elem.', 'Papír.']], ['Mennyi idő múlva kapta meg Zsombor a képeket?', 'Két hét múlva.', ['Azonnal.', 'Egy év múlva.']]] },
  { t: 'Egy kísérletben a gyerekek két egyforma növényt ültettek. Az egyiket napos ablakba tették, a másikat egy sötét szekrénybe. Mindkettőt ugyanannyit locsolták. Két hét múlva a napon lévő növény zöld és erős lett, a szekrényben lévő sárga és gyenge.', q: [['Hová tették a második növényt?', 'Egy sötét szekrénybe.', ['A hűtőbe.', 'A kertbe.']], ['Mi volt ugyanaz a két növénynél?', 'A locsolás.', ['A fény.', 'A hely.']], ['Mit bizonyít a kísérlet?', 'Hogy a növénynek fény kell a fejlődéshez.', ['Hogy a növénynek nem kell víz.', 'Hogy a sötétben jobban nő.']]] },
  { t: 'A piacon szombat reggel nagy a nyüzsgés. A termelők friss zöldséget, gyümölcsöt, tojást és sajtot árulnak. Sokan azért járnak ide, mert az áru a környékről érkezik, így frissebb, mint a boltban.', q: [['Melyik napon nagy a nyüzsgés a piacon?', 'Szombaton.', ['Hétfőn.', 'Vasárnap.']], ['Kik árulnak a piacon?', 'A termelők.', ['A tanárok.', 'A turisták.']], ['Miért járnak sokan a piacra?', 'Mert az áru frissebb, mint a boltban.', ['Mert ott olcsó a játék.', 'Mert ott van a mozi.']]] },
  { t: 'Lóci nagyon szerette volna megnyerni az iskolai rajzversenyt. Egy hétig dolgozott a képén, amely a Balatont ábrázolta naplementében. Végül második lett. Először csalódott volt, de amikor meglátta a győztes képet, gratulált a nyertesnek.', q: [['Mit ábrázolt Lóci képe?', 'A Balatont naplementében.', ['Egy hegyet télen.', 'Az iskolát.']], ['Hányadik lett Lóci?', 'Második.', ['Első.', 'Harmadik.']], ['Mit mutat Lóci viselkedése a végén?', 'Hogy sportszerű volt.', ['Hogy irigy volt.', 'Hogy nem érdekelte a verseny.']]] },
  { t: 'Régen a hírek lassan terjedtek. A leveleket postakocsi vitte, amely napokig is úton volt. Ma egy üzenet néhány másodperc alatt átér a világ másik végére is.', q: [['Mi vitte régen a leveleket?', 'A postakocsi.', ['A vonat.', 'A repülő.']], ['Mennyi ideig lehetett úton régen egy levél?', 'Napokig.', ['Néhány percig.', 'Egy óráig.']], ['Mit hasonlít össze a szöveg?', 'A régi és a mai hírközlést.', ['A falut és a várost.', 'A nyarat és a telet.']]] }
);
setGen('magyar-2', 'comp', compGen(COMP2));
setGen('magyar-3', 'comp', compGen(COMP3));
setGen('magyar-4', 'comp', compGen(COMP));

/* ---------- capital letters, punctuation (grade 2) ---------- */
CAPS2.push('Bence a Tisza partján horgászik.', 'A macskánk neve Pöttyös.', 'Debrecenben él a keresztanyám.', 'Szombaton Kecskemétre utaztunk.', 'Gábor bácsi a szomszédunk.',
  'Nagyapa Pécsen született.', 'Misi és Bori ikrek.', 'A tehenünket Riskának hívják.', 'Dorka Győrben jár iskolába.', 'Este Tomival társasoztunk.', 'Az osztályunk Esztergomba kirándult.',
  'Kati néni finom pogácsát süt.', 'Holnap Visegrádra megyünk hajóval.', 'Ábel a Mátrában túrázott.', 'Vasárnap meglátogatjuk Évi nénit.', 'Robi és Ella a parkban fociznak.',
  'Szegeden sok a híd.', 'Marcsi a Velencei-tónál nyaral.', 'A kiskutyánkat Bundásnak neveztük el.', 'Egerben láttuk a várat.', 'Lackó a Dunába dobott egy kavicsot.', 'Ildikó óvónéni mesét olvasott.');
PUNCT2['.'].push('A nagymamám kertjében sok virág nyílik.', 'Péter minden nap biciklivel jár.', 'Holnap kirándulni megyünk.', 'A kutya a kerítés mellett alszik.', 'Télen gyakran esik a hó.', 'Ma palacsinta lesz vacsorára.', 'Az osztályunkban huszonöt gyerek van.', 'A vonat pontosan érkezett.');
PUNCT2['?'].push('Hová tetted a ceruzámat?', 'Szereted a fagyit?', 'Milyen színű a kabátod?', 'Ki hívott telefonon?', 'Meddig tart a szünet?', 'Eljössz holnap hozzánk?', 'Miért sír a kisbaba?', 'Kié ez a sapka?');
PUNCT2['!'].push('Vigyázz, jön az autó!', 'Hurrá, győztünk!', 'Gyere ide gyorsan!', 'Ne fuss a folyosón!', 'Boldog születésnapot!', 'Jaj, eltört a vázám!', 'Add ide a labdát!', 'De finom ez a leves!');

/* ---------- grade 4 Hungarian: capitals, meaning, word roots, -val/-vel ---------- */
CAPS.push(...['Pécs', 'Győr', 'Miskolc', 'Eger', 'Szentendre', 'Kékes', 'Bakony', 'Mecsek', 'Zala', 'Rába', 'Hortobágy', 'Ausztria', 'Szlovákia', 'Európa', 'Afrika', 'Zsófia', 'Dávid', 'Réka', 'Bodri', 'Cirmi'].map(w => [w, 1]),
  ...['kedd', 'csütörtök', 'péntek', 'szombat', 'vasárnap', 'február', 'március', 'április', 'június', 'július', 'augusztus', 'szeptember', 'október', 'november', 'december', 'nyár', 'ősz', 'tél', 'angol', 'francia', 'olasz', 'lengyel', 'szlovák', 'karácsony', 'húsvét', 'hegy', 'tenger', 'iskola'].map(w => [w, 2]),
  ...['budapesti', 'balatoni', 'debreceni', 'szegedi', 'magyarországi', 'dunai', 'tiszai', 'mátrai', 'európai', 'egri'].map(w => [w, 3]));
setGen('magyar-4', 'caps', L => {
  const pool = CAPS.filter(c => L === 1 ? c[1] === 1 : L === 2 ? c[1] === 2 : true), [w, kind] = pick(pool);
  const flipped = kind === 1 ? w[0].toLowerCase() + w.slice(1) : w[0].toUpperCase() + w.slice(1);
  const hint = kind === 1 ? 'A földrajzi neveket, a személyneveket és az állatneveket nagy kezdőbetűvel írjuk.' : kind === 2 ? 'A hónapok, napok, évszakok, ünnepek és a nemzetiségek neve kis kezdőbetűvel íródik.' : 'A földrajzi névből képzett -i végű szót kis kezdőbetűvel írjuk: budapesti, balatoni.';
  return mcq(kind === 3 ? 'Melyik a helyes írásmód? (Ez egy -i végű melléknév.)' : 'Melyik a helyes írásmód?', w, [flipped, w.toUpperCase()], { fmt: v => v, hint });
});
IDIOM.push(['Hallgatni arany.', 'Néha jobb csendben maradni.'], ['Sok kicsi sokra megy.', 'Apránként is sok gyűlik össze.'], ['Lassan járj, tovább érsz.', 'Ha nem kapkodsz, jobb eredményt érsz el.'],
  ['Aki másnak vermet ás, maga esik bele.', 'Aki másnak rosszat akar, maga jár pórul.'], ['Madarat tolláról, embert barátjáról.', 'Az embert a barátairól lehet megismerni.'], ['Ajándék lónak ne nézd a fogát.', 'Az ajándékot ne kritizáld.'],
  ['Bagoly mondja verébnek, hogy nagyfejű.', 'Olyan hibát kifogásol, ami neki is megvan.'], ['Két legyet üt egy csapásra.', 'Egyszerre két dolgot intéz el.'], ['Kákán is csomót keres.', 'Ott is hibát keres, ahol nincs.'],
  ['Falra hányt borsó.', 'Hiába mondják neki, nem fogadja meg.'], ['Vaj van a fején.', 'Neki is van takargatnivalója.'], ['Ég a keze alatt a munka.', 'Gyorsan és ügyesen dolgozik.'],
  ['Rossz fát tett a tűzre.', 'Valami rosszat csinált.'], ['Itt van a kutya elásva.', 'Ez a dolog lényege, a baj oka.'], ['Sok lúd disznót győz.', 'Többen az erősebbet is legyőzik.'], ['Nem zörög a haraszt, ha a szél nem fújja.', 'Minden pletykának van valami alapja.']);
SYN.push(['dühös', 'mérges'], ['ijedt', 'rémült'], ['lusta', 'rest'], ['fut', 'szalad'], ['autó', 'gépkocsi'], ['orvos', 'doktor'], ['csúnya', 'ronda'], ['halk', 'csendes'], ['szomorú', 'bánatos'], ['kerek', 'gömbölyű'], ['piszkos', 'koszos'], ['beszélget', 'társalog']);
ROOTS2.push(['padokon', 'pad', 'ok', 'on'], ['székeket', 'szék', 'ek', 'et'], ['képeken', 'kép', 'ek', 'en'], ['virágokat', 'virág', 'ok', 'at'], ['hegyeken', 'hegy', 'ek', 'en'], ['dobozokban', 'doboz', 'ok', 'ban'],
  ['gombokat', 'gomb', 'ok', 'at'], ['ágyakon', 'ágy', 'ak', 'on'], ['könyvekből', 'könyv', 'ek', 'ből'], ['falakon', 'fal', 'ak', 'on'], ['vonatokon', 'vonat', 'ok', 'on'], ['erdőkben', 'erdő', 'k', 'ben'], ['autókban', 'autó', 'k', 'ban'], ['hajókon', 'hajó', 'k', 'on']);
VAL.push(['zebra', 'zebrával', 1], ['kifli', 'kiflivel', 1], ['kocsi', 'kocsival', 1], ['mese', 'mesével', 1], ['kefe', 'kefével', 1], ['zene', 'zenével', 1], ['autó', 'autóval', 1], ['rádió', 'rádióval', 1],
  ['hajó', 'hajóval', 1], ['cipő', 'cipővel', 1], ['teve', 'tevével', 1], ['bögre', 'bögrével', 1], ['kréta', 'krétával', 1]);
setGen('magyar-4', 'val', L => {
  const pool = VAL.filter(v => L === 1 ? v[2] === 1 : L === 2 ? v[2] === 2 : true), [stem, ok] = pick(pool);
  const vow = ok.endsWith('al') ? 'a' : 'e', other = vow === 'a' ? 'e' : 'a';
  const wr = [...new Set([stem + 'v' + vow + 'l', stem + 'v' + other + 'l', stem + vow + 'l', ok.replace(/(.)\1/, '$1')])].filter(x => x !== ok && x !== stem);
  return mcq(`Melyik a helyes: ${stem} + -val / -vel?`, ok, shuffle(wr).slice(0, 2), { fmt: v => v, explain: `Helyesen: <b>${ok}</b>.`, hint: 'Ha a szó mássalhangzóra végződik, a v hasonul hozzá: kéz + vel = kézzel. Magánhangzó után a v megmarad: kutya + val = kutyával (az a-ból á lesz, az e-ből é).' });
});

/* ---------- maths ---------- */
SOLID_FACTS.push(
  [1, 'Milyen test a dobókocka?', 'kocka', ['gömb', 'henger', 'gúla'], 'A kockának 6 egyforma négyzet lapja van.'],
  [1, 'Milyen test a narancs?', 'gömb', ['kocka', 'kúp', 'henger'], 'A narancs gömbölyű.'],
  [1, 'Milyen test egy vastag, egyenes gyertya?', 'henger', ['kúp', 'gömb', 'kocka'], 'Az alja és a teteje kör, az oldala gömbölyű: henger.'],
  [1, 'Milyen test a tégla?', 'téglatest', ['kocka', 'gömb', 'kúp'], 'A téglatest a nevét is a tégláról kapta.'],
  [1, 'Milyen test a bohócsipka?', 'kúp', ['henger', 'kocka', 'gömb'], 'A kúpnak egy csúcsa és egy kör alakú lapja van.'],
  [2, 'Melyik testnek van csúcsa?', 'a kúpnak', ['a gömbnek', 'a hengernek'], 'A kúp hegyes vége a csúcs.'],
  [2, 'Melyik testnek van két kör alakú lapja?', 'a hengernek', ['a kúpnak', 'a kockának', 'a gömbnek'], 'A henger alja és teteje is kör.'],
  [2, 'Hány lapja van a téglatestnek?', '6', ['4', '8', '12'], 'Ugyanannyi, mint a kockának.'],
  [2, 'Melyik test tud gurulni is, és megállni is a talpán?', 'a henger', ['a gömb', 'a kocka', 'a gúla'], 'Az oldalán gurul, az alján megáll.'],
  [3, 'Hány éle van a téglatestnek?', '12', ['8', '6', '10'], 'Mint a kockának: 12 él.'],
  [3, 'Hány csúcsa van a négyzet alapú gúlának?', '5', ['4', '8', '6'], 'Az alap 4 csúcsa és a gúla hegye: 5.'],
  [3, 'Hány éle van a négyzet alapú gúlának?', '8', ['4', '5', '12'], 'Az alapon 4, a hegyéhez futó 4: összesen 8.'],
  [3, 'Milyen alakú a henger palástja kiterítve?', 'téglalap', ['kör', 'háromszög', 'ötszög'], 'Ha egy konzervdoboz címkéjét levágod és kiteríted, téglalapot kapsz.'],
  [3, 'Hány négyzetből áll a kocka kiterített hálója?', '6', ['4', '8', '12'], 'Minden lapja egy négyzet.']
);
const PROB2 = [['Egy zsákban 3 piros golyó van. Kék golyót húzunk.', 'lehetetlen'], ['Két dobókockával dobunk. A dobott számok összege 13.', 'lehetetlen'], ['Két dobókockával dobunk. A dobott számok összege 12.', 'lehetséges, de nem biztos'],
  ['Két dobókockával dobunk. A dobott számok összege legalább 2.', 'biztos'], ['Dobókockával dobunk. Páros számot dobunk.', 'lehetséges, de nem biztos'], ['Dobókockával dobunk. 0-t dobunk.', 'lehetetlen'], ['Dobókockával dobunk. 7-nél kisebb számot dobunk.', 'biztos'],
  ['Egy dobozban 5 piros és 1 zöld golyó van. Pirosat húzunk.', 'lehetséges, de nem biztos'], ['Pénzt dobunk fel kétszer. Mindkétszer fejet kapunk.', 'lehetséges, de nem biztos'],
  ['Egy osztályba 30 gyerek jár. Van köztük kettő, akinek ugyanabban a hónapban van a születésnapja.', 'biztos'], ['Kinyitjuk a naptárt, és 32-e van.', 'lehetetlen'],
  ['Számkártyák: 2, 4, 6, 8. Húzunk egyet, és páros számot kapunk.', 'biztos'], ['Számkártyák: 2, 4, 6, 8. Húzunk egyet, és páratlan számot kapunk.', 'lehetetlen'], ['Számkártyák: 1, 2, 3, 4. Húzunk egyet, és 3-nál nagyobb számot kapunk.', 'lehetséges, de nem biztos']];
{ const t = topicOf('matek-4', 'prob'); if (t) { const base = t.gen; t.gen = L => L === 2 && Math.random() < .7 ? (it => mcq(it[0], it[1], ['biztos', 'lehetetlen', 'lehetséges, de nem biztos'], { fmt: v => v, hint: 'Biztos: mindig megtörténik. Lehetetlen: soha nem történhet meg. A kettő között: lehet, hogy megtörténik, de nem biztos.' }))(pick(PROB2)) : base(L); } }

/* ---------- Környezet 4 ---------- */
MORE.weather.push(
  [1, 'Melyik évszak követi a telet?', 'a tavasz', ['a nyár', 'az ősz'], 'Tavasz, nyár, ősz, tél – ez az évszakok sorrendje.'],
  [1, 'Melyik évszakban a legrövidebbek a nappalok?', 'télen', ['nyáron', 'tavasszal', 'ősszel'], 'Télen korán sötétedik és későn világosodik.'],
  [1, 'Mit láthatunk az égen, ha eső után kisüt a nap?', 'szivárványt', ['holdat', 'villámot', 'ködöt'], 'A napfény az esőcseppekben színeire bomlik.'],
  [1, 'Melyik hónap nyári hónap?', 'július', ['január', 'október', 'március'], 'A nyári hónapok: június, július, augusztus.'],
  [1, 'Melyik hónap téli hónap?', 'január', ['május', 'augusztus', 'szeptember'], 'A téli hónapok: december, január, február.'],
  [2, 'Mivel mérjük a szél erősségét?', 'szélmérővel', ['hőmérővel', 'csapadékmérővel', 'vonalzóval'], 'A szélmérő forgó kanalai annál gyorsabban pörögnek, minél erősebb a szél.'],
  [2, 'Mi a felhő?', 'a levegőben lebegő apró vízcseppek és jégkristályok tömege', ['füst', 'vatta', 'a levegő színe'], 'A felszálló vízgőz a magasban lehűl, és apró cseppekké sűrűsödik.'],
  [2, 'Honnan fúj az északi szél?', 'észak felől', ['dél felől', 'kelet felől', 'nyugat felől'], 'A szelet arról az égtájról nevezzük el, ahonnan fúj.'],
  [2, 'Hogy hívják az időjárással foglalkozó szakembert?', 'meteorológus', ['csillagász', 'geológus', 'orvos'], 'A meteorológus méri és előre jelzi az időjárást.'],
  [2, 'Mi a zúzmara?', 'a fák ágaira fagyott jégkristályok ködös, fagyos időben', ['nyári eső', 'meleg szél', 'egy virág'], 'Ködös, fagyos időben a pára az ágakra fagy.'],
  [2, 'Melyik évszakban gyakori a köd?', 'ősszel', ['nyáron', 'július végén'], 'Ősszel a hűvös éjszakák után reggel gyakran ködös az idő.'],
  [3, 'Hogyan keletkezik a szél?', 'a meleg levegő felszáll, és a helyére hidegebb levegő áramlik', ['a fák lengetik', 'a felhők fújják', 'a hullámok keltik'], 'A levegő mozgása a szél.'],
  [3, 'Melyik vidékünkön esik a legtöbb csapadék?', 'nyugaton, az Alpokalján', ['az Alföld közepén', 'a Hortobágyon', 'a Duna–Tisza közén'], 'A nyugati szelek nedves levegőt hoznak.'],
  [3, 'Melyik vidékünk a legszárazabb?', 'az Alföld közepe', ['az Alpokalja', 'a Bakony', 'az Őrség'], 'Az Alföld közepén kevés a csapadék, és sok a napsütés.'],
  [3, 'Mi a különbség a dér és a harmat között?', 'a dér apró jégkristályokból, a harmat vízcseppekből áll', ['nincs különbség', 'a harmat fagyott', 'a dér nyáron keletkezik'], 'Fagypont alatt a pára dérré, fölötte harmattá csapódik ki.'],
  [3, 'Miért hűvösebb a hegytetőn, mint a völgyben?', 'mert felfelé haladva hűl a levegő', ['mert a hegyen nem süt a nap', 'mert ott mindig esik', 'mert közelebb van a Holdhoz'], 'Körülbelül 100 méterenként fél fokkal hűvösebb.'],
  [3, 'Mit jelent az, hogy hazánk éghajlata mérsékelt?', 'se nagyon forró, se nagyon hideg, és négy évszak van', ['egész évben tél van', 'egész évben nyár van', 'csak két évszak van'], 'A mérsékelt övben négy évszak váltja egymást.'],
  [3, 'Villámlás után 3 másodperc múlva dörög. Körülbelül milyen messze van a vihar?', 'kb. 1 km-re', ['kb. 100 km-re', 'a fejünk fölött', 'kb. 10 km-re'], 'A hang kb. 3 másodperc alatt tesz meg 1 kilométert.']
);
addFacts('kornyezet-4', 'energy', [
  [1, 'Melyik ad meleget?', 'a kályha', ['a hűtő', 'a jégkocka', 'a hó'], 'A kályhában a tüzelő elégésekor hő keletkezik.'],
  [1, 'Melyik működik árammal?', 'a hűtőszekrény', ['a kerékpár', 'a gyertya', 'a papírsárkány'], 'A hűtő elektromos árammal működik.'],
  [1, 'Mikor gyújthat tüzet egy gyerek?', 'csak felnőtt jelenlétében', ['egyedül a szobában', 'bárhol, bármikor', 'az erdőben egyedül'], 'A tűz veszélyes, gyerek csak felnőtt felügyeletével gyújthat.'],
  [1, 'Melyik a legerősebb természetes fényforrás?', 'a Nap', ['a Hold', 'a szentjánosbogár', 'a gyertya'], 'A Nap ad fényt és meleget a Földnek.'],
  [2, 'Honnan kapja a Hold a fényét?', 'a Naptól, annak fényét veri vissza', ['saját fénye van', 'villany világítja', 'tűz ég rajta'], 'A Holdnak nincs saját fénye.'],
  [2, 'Mi történik a fénnyel a tükrön?', 'visszaverődik', ['eltűnik', 'megfagy', 'átmegy rajta'], 'A sima, fényes felület visszaveri a fényt.'],
  [2, 'Mikor keletkezik árnyék?', 'ha egy tárgy útját állja a fénynek', ['ha esik az eső', 'ha fúj a szél', 'ha meleg van'], 'A fény egyenes vonalban halad; a tárgy mögött árnyék marad.'],
  [2, 'Melyik megújuló energiaforrás?', 'a napenergia', ['a kőolaj', 'a szén', 'a földgáz'], 'A napfény, a szél és a víz energiája nem fogy el.'],
  [2, 'Hogyan takaríthatsz meg energiát?', 'lekapcsolom a villanyt, ha kimegyek', ['nyitva hagyom a hűtőt', 'egész nap megy a tévé', 'télen nyitva hagyom az ablakot'], 'Ami nem kell, azt kapcsold ki!'],
  [3, 'Melyik NEM megújuló energiaforrás?', 'a kőszén', ['a szél', 'a napfény', 'a folyóvíz'], 'A szén, a kőolaj és a földgáz egyszer elfogy.'],
  [3, 'Mire alakítja át a napelem a napfényt?', 'elektromos áramra', ['szélre', 'vízre', 'hangra'], 'A napelem a napfény energiájából áramot termel.'],
  [3, 'Mi lassítja meg a gurulni hagyott labdát?', 'a súrlódás és a légellenállás', ['semmi, örökké gurul', 'a fény', 'a hang'], 'A talaj és a levegő fékezi a mozgást.'],
  [3, 'Mit vonz magához a mágnes?', 'a vasat', ['a fát', 'a papírt', 'a műanyagot'], 'A mágnes a vasból készült tárgyakat vonzza.'],
  [3, 'Mi keletkezik égéskor?', 'füst, hamu és gázok', ['víz és jég', 'csak fény', 'semmi'], 'Égéskor új anyagok jönnek létre.']
], .45);
MORE.country.push(
  [1, 'Ki írta a magyar Himnuszt?', 'Kölcsey Ferenc', ['Petőfi Sándor', 'Arany János', 'Vörösmarty Mihály'], 'A Himnuszt Kölcsey Ferenc írta, Erkel Ferenc zenésítette meg.'],
  [1, 'Mi a magyar pénz neve?', 'forint', ['euró', 'korona', 'dollár'], 'Magyarország pénze a forint.'],
  [1, 'Melyik ünnepünk március 15.?', 'az 1848-as forradalom ünnepe', ['az államalapítás ünnepe', 'az 1956-os forradalom ünnepe', 'karácsony'], 'Március 15-én az 1848–49-es forradalomra és szabadságharcra emlékezünk.'],
  [1, 'Mikor ünnepeljük az államalapítást?', 'augusztus 20-án', ['március 15-én', 'október 23-án', 'május 1-jén'], 'Augusztus 20. az államalapítás és Szent István király ünnepe.'],
  [2, 'Mikor emlékezünk az 1956-os forradalomra?', 'október 23-án', ['március 15-én', 'augusztus 20-án', 'december 24-én'], 'Október 23. az 1956-os forradalom és szabadságharc emléknapja.'],
  [2, 'Hol ülésezik az Országgyűlés?', 'az Országházban', ['a Budai Várban', 'a Hősök terén', 'a Városligetben'], 'Az Országház a Duna partján áll, Budapesten.'],
  [2, 'Melyik ország fővárosa Bukarest?', 'Románia', ['Szerbia', 'Szlovákia', 'Ukrajna'], 'Románia fővárosa Bukarest.'],
  [2, 'Melyik ország fővárosa Zágráb?', 'Horvátország', ['Szlovénia', 'Szerbia', 'Ausztria'], 'Horvátország fővárosa Zágráb.'],
  [2, 'Melyik ország fővárosa Ljubljana?', 'Szlovénia', ['Horvátország', 'Ausztria', 'Szlovákia'], 'Szlovénia fővárosa Ljubljana.'],
  [2, 'Melyik ország fővárosa Belgrád?', 'Szerbia', ['Románia', 'Horvátország', 'Ukrajna'], 'Szerbia fővárosa Belgrád, a Duna partján.'],
  [2, 'Melyik ország fővárosa Kijev?', 'Ukrajna', ['Románia', 'Szlovákia', 'Szerbia'], 'Ukrajna fővárosa Kijev.'],
  [3, 'Ki szerezte a Himnusz zenéjét?', 'Erkel Ferenc', ['Liszt Ferenc', 'Kodály Zoltán', 'Bartók Béla'], 'A Himnusz zenéjét Erkel Ferenc szerezte.'],
  [3, 'Melyik városban koronázták az Árpád-házi királyokat?', 'Székesfehérváron', ['Debrecenben', 'Szegeden', 'Győrben'], 'Székesfehérvár volt a koronázó város.'],
  [3, 'Mi Magyarország államformája?', 'köztársaság', ['királyság', 'császárság', 'fejedelemség'], 'Magyarország köztársaság, élén a köztársasági elnök áll.']
);
MORE.regions.push(
  [1, 'Hány nagytájra osztjuk Magyarországot?', '6', ['4', '3', '10'], 'Alföld, Kisalföld, Alpokalja, Dunántúli-dombvidék, Dunántúli-középhegység, Északi-középhegység.'],
  [1, 'Melyik nagytájon fekszik Szeged?', 'Alföld', ['Kisalföld', 'Dunántúli-dombvidék', 'Északi-középhegység'], 'Szeged délen, a Tisza partján, a síkságon fekszik.'],
  [1, 'Melyik nagytájon fekszik Sopron?', 'Alpokalja', ['Alföld', 'Dunántúli-dombvidék', 'Északi-középhegység'], 'Sopron az ország nyugati szélén, az Alpok lábánál van.'],
  [1, 'Melyik nagytájon fekszik Miskolc?', 'Északi-középhegység', ['Alföld', 'Kisalföld', 'Dunántúli-dombvidék'], 'Miskolc a Bükk lábánál fekszik.'],
  [2, 'Melyik nagytájon fekszik Veszprém?', 'Dunántúli-középhegység', ['Alföld', 'Kisalföld', 'Alpokalja'], 'Veszprém a Bakony szélén van.'],
  [2, 'Melyik nagytájon fekszik Kaposvár?', 'Dunántúli-dombvidék', ['Kisalföld', 'Alföld', 'Északi-középhegység'], 'Kaposvár a Somogyi-dombságon van.'],
  [2, 'Melyik nagytájon fekszik Kecskemét?', 'Alföld', ['Kisalföld', 'Dunántúli-dombvidék', 'Alpokalja'], 'Kecskemét a Duna–Tisza közén van.'],
  [2, 'Melyik nagytájon fekszik Szombathely?', 'Alpokalja', ['Alföld', 'Dunántúli-középhegység', 'Északi-középhegység'], 'Szombathely az ország nyugati részén van.'],
  [3, 'Melyik nagytájon folyik a Rába és a Mosoni-Duna?', 'Kisalföld', ['Alföld', 'Északi-középhegység', 'Dunántúli-dombvidék'], 'A Kisalföld az ország északnyugati sarkában van.'],
  [3, 'Melyik két nagytájat választja el a Duna-kanyar?', 'a Dunántúli- és az Északi-középhegységet', ['az Alföldet és a Kisalföldet', 'az Alpokalját és a Kisalföldet', 'a Dunántúli-dombvidéket és az Alföldet'], 'A Duna a Visegrádi-hegység és a Börzsöny között tör át.'],
  [3, 'Melyik nagytájunk a legkisebb?', 'az Alpokalja', ['az Alföld', 'a Kisalföld', 'az Északi-középhegység'], 'Az Alpokalja keskeny sáv az ország nyugati határán.'],
  [3, 'Melyik nagytájunkon van a legtöbb szántóföld?', 'az Alföldön', ['az Alpokalján', 'az Északi-középhegységben', 'a Dunántúli-középhegységben'], 'Az Alföld sík, jó termőföldje van – hazánk éléskamrája.']
);
addFacts('kornyezet-4', 'compass', [
  [1, 'Merre kel fel a Nap?', 'keleten', ['nyugaton', 'északon', 'délen'], 'A Nap keleten kel és nyugaton nyugszik.'],
  [1, 'Merre nyugszik le a Nap?', 'nyugaton', ['keleten', 'északon', 'délen'], 'Este a Nap nyugaton bukik le.'],
  [1, 'Hol van a térképen az észak?', 'fent', ['lent', 'balra', 'jobbra'], 'A térképeken az észak általában felül van.'],
  [1, 'Melyik eszköz mutatja az északi irányt?', 'az iránytű', ['a hőmérő', 'a vonalzó', 'az óra'], 'Az iránytű mágneses tűje mindig észak felé fordul.'],
  [2, 'Merre jár a Nap délben?', 'délen', ['északon', 'keleten', 'nyugaton'], 'Nálunk délben a Nap délen jár, a legmagasabban az égen.'],
  [2, 'Mi az északkelet rövidítése?', 'ÉK', ['ÉNy', 'DK', 'KÉ'], 'Észak + kelet = ÉK.'],
  [2, 'Melyik mellékvilágtáj van észak és nyugat között?', 'északnyugat', ['északkelet', 'délnyugat', 'délkelet'], 'É + Ny = északnyugat (ÉNy).'],
  [2, 'Melyik mellékvilágtáj van dél és kelet között?', 'délkelet', ['délnyugat', 'északkelet', 'északnyugat'], 'D + K = délkelet (DK).'],
  [2, 'Délben merre mutat az árnyékunk?', 'észak felé', ['dél felé', 'kelet felé', 'nyugat felé'], 'Délben a Nap délen van, ezért az árnyék észak felé esik.']
], .4);
MORE.body.push(
  [1, 'Mivel látunk?', 'a szemünkkel', ['a fülünkkel', 'az orrunkkal', 'a kezünkkel'], 'A szem a látás érzékszerve.'],
  [1, 'Mivel hallunk?', 'a fülünkkel', ['a szemünkkel', 'a nyelvünkkel', 'a bőrünkkel'], 'A fül a hallás érzékszerve.'],
  [1, 'Hány ujj van egy kezünkön?', '5', ['4', '6', '10'], 'Egy kézen öt ujj van.'],
  [1, 'Melyik testrész van a fejünkön?', 'a fül', ['a térd', 'a könyök', 'a boka'], 'A fejen van a szem, a fül, az orr és a száj.'],
  [2, 'Körülbelül hány csont van egy felnőtt ember testében?', '206', ['20', '50', '1000'], 'A felnőtt csontváza kb. 206 csontból áll.'],
  [2, 'Melyik a leghosszabb csontunk?', 'a combcsont', ['az ujjperc', 'a borda', 'a koponya'], 'A combcsont a comb belsejében van.'],
  [2, 'Mit csinálnak az izmok?', 'összehúzódnak és elernyednek, így mozgatják a testet', ['vért termelnek', 'gondolkodnak', 'látnak'], 'Az izmok a csontokhoz tapadnak, és mozgatják őket.'],
  [2, 'Mit érzékel a bőrünk?', 'a meleget, a hideget, a fájdalmat és az érintést', ['a színeket', 'a hangokat', 'az illatokat'], 'A bőr a tapintás érzékszerve.'],
  [3, 'Mi történik a levegővel a tüdőben?', 'az oxigén a vérbe jut', ['megfagy', 'étellé alakul', 'eltűnik'], 'A tüdőben a vér oxigént vesz fel, és szén-dioxidot ad le.'],
  [3, 'Merre halad az étel lenyelés után?', 'nyelőcső → gyomor → belek', ['tüdő → szív → agy', 'gyomor → szív → fül', 'belek → nyelőcső → száj'], 'A tápcsatorna: száj, nyelőcső, gyomor, vékonybél, vastagbél.'],
  [3, 'Mit nevezünk pulzusnak?', 'a szívverés lüktetését, amit a csuklón is érezhetünk', ['a lélegzetvételt', 'a testhőmérsékletet', 'a köhögést'], 'A pulzust a csuklón vagy a nyakon tapinthatjuk.'],
  [3, 'Miért ver gyorsabban a szívünk futás közben?', 'mert az izmoknak több oxigén kell', ['mert fázunk', 'mert éhesek vagyunk', 'mert álmosak vagyunk'], 'A szív gyorsabban pumpálja az oxigéndús vért az izmokhoz.']
);
MORE.landform.push(
  [1, 'Hogy hívjuk a folyó két szélét?', 'part', ['csúcs', 'völgy', 'forrás'], 'A folyónak jobb és bal partja van.'],
  [1, 'Mi a tó?', 'szárazfölddel körülvett állóvíz', ['folyóvíz', 'hegy', 'erdő'], 'A tó vize nem folyik el.'],
  [1, 'Hogy hívjuk a kisebb, lankás kiemelkedést?', 'domb', ['hegy', 'völgy', 'síkság'], 'A domb alacsonyabb és lankásabb a hegynél.'],
  [2, 'Mi a meder?', 'a mélyedés, amelyben a folyó vize folyik', ['a folyó forrása', 'a folyó partján álló fa', 'egy hal'], 'A folyó a medrében folyik.'],
  [2, 'Mi a torkolat?', 'ahol a folyó egy másik folyóba, tóba vagy tengerbe ömlik', ['ahol a folyó ered', 'a folyó partja', 'egy híd'], 'A Tisza torkolata például Szerbiában van, a Dunában.'],
  [2, 'Mi a vízesés?', 'ahol a víz egy magas sziklafalról lezúdul', ['egy állóvíz', 'egy barlang', 'egy sziget'], 'Hazánk legmagasabb vízesése a Lillafüredi-vízesés.'],
  [2, 'Melyik mesterséges állóvíz?', 'a víztározó', ['a forrás', 'a patak', 'a folyó'], 'A víztározót az ember hozza létre gáttal, ilyen a Tisza-tó.'],
  [3, 'Mi a holtág?', 'a folyó levágott, lefűzött kanyarulata', ['a folyó forrása', 'egy mesterséges csatorna', 'egy hegyi patak'], 'A folyószabályozáskor levágott kanyarokból holtágak lettek.'],
  [3, 'Miért szabályozták a Tiszát?', 'hogy kevesebb legyen az árvíz, és több a termőföld', ['hogy kiszárítsák', 'hogy halakat telepítsenek', 'hogy gyorsabban folyjon a tengerbe'], 'Széchenyi István és Vásárhelyi Pál tervei alapján szabályozták a 19. században.'],
  [3, 'Mi keletkezik, ha a víz kioldja a mészkövet a föld alatt?', 'barlang', ['vulkán', 'sziget', 'síkság'], 'Az Aggteleki-karszt barlangjai így jöttek létre.'],
  [3, 'Mi a vulkán?', 'olyan hegy, amelyből a föld mélyéről izzó láva tör fel', ['egy völgy', 'egy folyó', 'egy tó'], 'Hazánkban ma nincs működő vulkán, de régi vulkáni hegyek vannak, például a Badacsony.']
);
MORE.plant.push(
  [1, 'Melyik zöldség?', 'a sárgarépa', ['az alma', 'a körte', 'a szilva'], 'A sárgarépának a gyökerét esszük.'],
  [1, 'Melyik gyümölcs?', 'a cseresznye', ['a hagyma', 'a krumpli', 'a káposzta'], 'A cseresznye a cseresznyefa termése.'],
  [1, 'Milyen színű a legtöbb növény levele?', 'zöld', ['kék', 'fekete', 'lila'], 'A levelek a nyáron zöldek, ősszel sárgulnak.'],
  [1, 'Melyik virág nyílik már kora tavasszal?', 'a hóvirág', ['a napraforgó', 'a kukorica', 'a krizantém'], 'A hóvirág már februárban nyílik.'],
  [2, 'Melyik tűlevelű fa?', 'a lucfenyő', ['a tölgy', 'a bükk', 'a nyír'], 'A fenyők levele tű alakú, és télen is zöld.'],
  [2, 'Melyik gyógynövény?', 'a kamilla', ['a pipacs', 'a búza', 'a kukorica'], 'A kamillateát megfázáskor és hasfájásra isszák.'],
  [2, 'Melyik mérgező növény?', 'a nadragulya', ['a kamilla', 'a szamóca', 'a petrezselyem'], 'A nadragulya fekete bogyója nagyon mérgező!'],
  [2, 'Hogyan terjed a pitypang magja?', 'a szél repíti', ['a víz viszi', 'gurul', 'a földben kúszik'], 'A pitypang magját kis ernyő repíti a széllel.'],
  [2, 'Mi a rügy?', 'a levél vagy a virág kezdeménye az ágon', ['a fa gyökere', 'egy termés', 'egy rovar'], 'Tavasszal a rügyekből levelek és virágok fakadnak.'],
  [3, 'Mit nevezünk beporzásnak?', 'a virágpor eljuttatását egyik virágról a másikra', ['a növény locsolását', 'a levelek lehullását', 'a mag elültetését'], 'Beporzás nélkül nem fejlődik termés.'],
  [3, 'Miért hullatják le a lombos fák ősszel a leveleiket?', 'hogy télen kevesebb vizet párologtassanak', ['mert megunják', 'hogy több fényt kapjanak', 'mert a madarak leszedik'], 'Télen a fagyos talajból nehéz vizet felvenni.'],
  [3, 'Hogyan tudhatjuk meg egy kivágott fa korát?', 'megszámoljuk az évgyűrűit', ['megmérjük a magasságát', 'megszámoljuk a leveleit', 'megnézzük a kérge színét'], 'Minden évben egy új évgyűrű nő.'],
  [3, 'Mi kell a magnak a csírázáshoz?', 'víz, levegő és megfelelő hőmérséklet', ['csak fény', 'csak hideg', 'semmi'], 'A csírázáshoz víz és meleg kell.']
);
MORE.health.push(
  [1, 'Miből egyél többet?', 'zöldségből és gyümölcsből', ['cukorkából', 'chipsből', 'csokiból'], 'A zöldség és a gyümölcs sok vitamint ad.'],
  [1, 'Mit tegyél, ha piros a gyalogos lámpa?', 'megállok és várok', ['átszaladok', 'gyorsan átmegyek', 'becsukom a szemem'], 'Pirosnál várni kell. Zöldnél mehetsz, de akkor is nézz körül!'],
  [2, 'Hol menj át az úton?', 'a zebrán (gyalogátkelőhelyen)', ['ahol éppen állok', 'két parkoló autó között', 'a kanyarban'], 'A zebra a gyalogosok átkelőhelye.'],
  [2, 'Melyik vitamint készíti a bőrünk napfény hatására?', 'a D-vitamint', ['a C-vitamint', 'az A-vitamint', 'a B-vitamint'], 'A napfény segíti a D-vitamin képződését.'],
  [2, 'Miben van sok C-vitamin?', 'a citromban és a paprikában', ['a cukorkában', 'a sóban', 'a vajban'], 'A C-vitamin segíti a szervezet védekezését.'],
  [2, 'Mit tegyél, ha egy kutya morogva közeledik feléd?', 'nyugodtan megállok, nem futok el, és felnőttet hívok', ['elszaladok sikítva', 'megsimogatom', 'megdobom'], 'A futás üldözésre ingerelheti a kutyát.'],
  [3, 'Mire jó az antibiotikum?', 'baktériumok okozta betegségek gyógyítására', ['vírusos náthára', 'napégésre', 'fáradtságra'], 'Antibiotikumot csak orvos írhat fel, és vírus ellen nem hat.'],
  [3, 'Mi a rendszeres testmozgás hatása?', 'erősíti a szívet, az izmokat és a csontokat', ['elgyengülnek tőle az izmok', 'rontja az alvást', 'semmi'], 'Naponta legalább egy órát mozogj!'],
  [3, 'Mit jelent, hogy egy betegség fertőző?', 'emberről emberre terjedhet', ['nem lehet elkapni', 'csak az időseket érinti', 'csak nyáron van'], 'A fertőző betegségeket kórokozók okozzák.']
);
MORE.measure.push(
  [1, 'Mivel mérjük meg, milyen magas a testvéred?', 'mérőszalaggal', ['mérleggel', 'hőmérővel', 'órával'], 'A magasságot centiméterben mérjük.'],
  [1, 'Mivel mérjük meg, milyen nehéz a táskád?', 'mérleggel', ['vonalzóval', 'hőmérővel', 'mérőpohárral'], 'A tömeget mérleggel, kilogrammban mérjük.'],
  [1, 'Mit mér a hőmérő?', 'hogy milyen meleg vagy hideg van', ['hogy milyen hosszú valami', 'hogy milyen nehéz valami', 'hogy mennyi az idő'], 'A hőmérséklet mértékegysége a Celsius-fok (°C).'],
  [1, 'Mit mér a mérleg?', 'a tömeget, vagyis hogy milyen nehéz valami', ['a hosszúságot', 'az időt', 'a hőmérsékletet'], 'Mérleggel kilót, dekát mérünk.'],
  [2, 'Hány nap egy hét?', '7', ['5', '10', '30'], 'Hétfőtől vasárnapig 7 nap.'],
  [2, 'Hány hónap egy év?', '12', ['10', '7', '52'], 'Januártól decemberig 12 hónap.'],
  [2, 'Mennyi fél óra?', '30 perc', ['50 perc', '15 perc', '60 perc'], '1 óra 60 perc, ennek a fele 30 perc.']
);
addFacts('kornyezet-4', 'state', [
  [2, 'Hány fokon forr a víz?', '100 °C-on', ['0 °C-on', '50 °C-on', '10 °C-on'], 'A víz 100 °C-on forr.'],
  [2, 'Hány fokon fagy meg a víz?', '0 °C-on', ['10 °C-on', '100 °C-on', '−50 °C-on'], 'A víz 0 °C-on fagy meg.'],
  [2, 'Mi a párolgás?', 'amikor a folyadék lassan légneművé válik', ['amikor a víz jéggé válik', 'amikor a jég vízzé válik', 'amikor a gőz vízzé válik'], 'Párolog a víz a tócsából és a vizes ruhából.'],
  [2, 'Mi jellemző a folyadékokra?', 'felveszik az edény alakját', ['megtartják a saját alakjukat', 'kitöltik az egész szobát', 'kemények'], 'A folyadék alakját az edény adja.'],
  [2, 'Mi jellemző a szilárd anyagokra?', 'megtartják az alakjukat', ['felveszik az edény alakját', 'szétterjednek a levegőben', 'folynak'], 'A kő, a fa és a jég alakja magától nem változik.'],
  [2, 'Mi jellemző a légnemű anyagokra?', 'kitöltik a rendelkezésükre álló teret', ['megtartják az alakjukat', 'kemények', 'folynak az asztalon'], 'A levegő kitölti az egész lufit.'],
  [2, 'Hol szárad gyorsabban a vizes ruha?', 'a meleg napon', ['a hideg pincében', 'a hűtőben', 'egy zacskóban'], 'Melegben gyorsabb a párolgás.']
], .4);
LAKE_FACTS.push(
  [1, 'Mi a tó?', 'szárazfölddel körülvett állóvíz', ['folyóvíz', 'tenger', 'patak'], 'A tó vize nem folyik tovább.'],
  [1, 'Melyik állóvíz?', 'a Balaton', ['a Duna', 'a Tisza', 'a Rába'], 'A Balaton tó, a többi folyó.'],
  [1, 'Melyik város fekszik a Balaton déli partján?', 'Siófok', ['Tihany', 'Badacsony', 'Balatonfüred'], 'Siófok a déli part legnagyobb városa.'],
  [1, 'Melyik város fekszik a Balaton északi partján?', 'Balatonfüred', ['Siófok', 'Fonyód', 'Balatonlelle'], 'Balatonfüred az északi parton van.'],
  [1, 'Melyik tó van közelebb Budapesthez?', 'a Velencei-tó', ['a Balaton', 'a Fertő tó', 'a Hévízi-tó'], 'A Velencei-tó Budapest és Székesfehérvár között van.'],
  [1, 'Melyik évszakban fagyhat be a Balaton?', 'télen', ['nyáron', 'ősz elején', 'tavasz végén'], 'Kemény télen a Balaton jege vastag lehet.'],
  [2, 'Melyik tó partján fekszik Keszthely?', 'a Balaton', ['a Velencei-tó', 'a Fertő tó', 'a Tisza-tó'], 'Keszthely a Balaton nyugati csücskében van.'],
  [2, 'Melyik nagytájon van a Tisza-tó?', 'az Alföldön', ['a Kisalföldön', 'az Alpokalján', 'a Dunántúli-dombvidéken'], 'A Tisza-tó a Tiszán, az Alföld északi részén van. A Kiskörei-víztározót hívjuk így.'],
  [2, 'Melyik tavunk közös Ausztriával?', 'a Fertő tó', ['a Balaton', 'a Velencei-tó', 'a Tisza-tó'], 'A Fertő tó nagyobbik része Ausztriában van.'],
  [2, 'Milyen növény nő sűrűn a Velencei-tó és a Fertő tó partján?', 'nád', ['fenyő', 'tulipán', 'kukorica'], 'A nádasokban sok madár fészkel.'],
  [2, 'Melyik balatoni hegy egy régi vulkán, lapos tetejű tanúhegy?', 'a Badacsony', ['a Kékes', 'a Mecsek', 'az Írott-kő'], 'A Badacsony a Balaton északi partján áll.'],
  [3, 'Körülbelül milyen hosszú a Balaton?', 'kb. 77 km', ['kb. 7 km', 'kb. 770 km', 'kb. 17 km'], 'A Balaton kb. 77 km hosszú.'],
  [3, 'Átlagosan milyen mély a Balaton?', 'kb. 3 méter', ['kb. 30 méter', 'kb. 300 méter', 'kb. 1 méter'], 'A Balaton sekély: átlagosan kb. 3 méter, a legmélyebb pontja a Tihanyi-kút, kb. 12 m.'],
  [3, 'Mi a Kis-Balaton feladata?', 'megszűri a Zala vizét, mielőtt a Balatonba jut', ['áramot termel', 'ivóvizet ad Budapestnek', 'kikötő a hajóknak'], 'A Kis-Balaton mocsárvilága tisztítja a vizet.'],
  [3, 'Melyik nemzeti parkhoz tartozik a Fertő tó?', 'a Fertő–Hanság Nemzeti Parkhoz', ['a Hortobágyi Nemzeti Parkhoz', 'a Bükki Nemzeti Parkhoz', 'az Aggteleki Nemzeti Parkhoz'], 'A Fertő tó és a Hanság védett terület.']
);
GENERAL_WATER.push(
  [1, 'Honnan kapják a vizüket a folyók?', 'esőből, hóolvadásból és forrásokból', ['a tengerből', 'a csapból', 'a homokból'], 'A csapadék és a források táplálják a patakokat, a patakok a folyókat.'],
  [1, 'Mi lesz sok kis patakból?', 'folyó', ['tó', 'forrás', 'hegy'], 'A patakok összefolynak, és folyóvá nőnek.'],
  [1, 'Merre folyik a víz?', 'lejtőn lefelé', ['hegynek felfelé', 'mindig észak felé', 'körbe-körbe'], 'A víz mindig a mélyebb hely felé folyik.'],
  [2, 'Milyen a folyó a felső szakaszán, a hegyekben?', 'keskeny és gyors folyású', ['széles és lassú', 'mozdulatlan', 'sós'], 'A hegyekben a víz meredeken, sebesen zúdul lefelé.'],
  [2, 'Milyen a folyó az alsó szakaszán, a síkságon?', 'széles és lassú folyású', ['keskeny és gyors', 'vízeséses', 'száraz'], 'A síkságon a folyó lelassul és kanyarog.'],
  [2, 'Mit szállít a folyó a vízen kívül?', 'hordalékot: homokot, kavicsot, iszapot', ['vasat', 'fényt', 'semmit'], 'A folyó koptatja a medrét, és máshol lerakja a hordalékot.'],
  [2, 'Mi a gát?', 'a víz visszatartására épített fal vagy töltés', ['egy hal', 'egy hajó', 'egy fa'], 'A gát megvéd az árvíztől, vagy felduzzasztja a vizet.'],
  [3, 'Mi a vízgyűjtő terület?', 'az a terület, ahonnan a víz egy folyóba folyik', ['ahol a folyó ered', 'egy nagy tó', 'egy víztorony'], 'Szinte egész Magyarország a Duna vízgyűjtő területén van.'],
  [3, 'Mi az aszály?', 'hosszan tartó csapadékhiány, szárazság', ['nagy árvíz', 'erős szél', 'hideg tél'], 'Aszálykor kiszáradnak a növények, és apadnak a folyók.'],
  [3, 'Mi a belvíz?', 'a földeken megálló, el nem szikkadó víz', ['a folyó medre', 'a tenger vize', 'a csapvíz'], 'Az Alföldön tavasszal a belvíz elöntheti a földeket.'],
  [3, 'Miért fontos a folyók tisztasága?', 'mert ivóvizet és élőhelyet adnak', ['mert szebb a színük', 'mert gyorsabban folynak', 'mert így nem fagynak be'], 'A szennyezés elpusztítja a halakat és a vízi élővilágot.']
);
addFacts('kornyezet-4', 'fold', [
  [1, 'Milyen alakú a Föld?', 'gömb alakú', ['lapos', 'kocka alakú', 'háromszög alakú'], 'A Föld közel gömb alakú, ezt az űrből készült képek is mutatják.'],
  [1, 'Mi kering a Föld körül?', 'a Hold', ['a Nap', 'a Mars', 'a csillagok'], 'A Hold a Föld kísérője.'],
  [1, 'Mi a Nap?', 'egy csillag', ['egy bolygó', 'egy hold', 'egy üstökös'], 'A Nap a hozzánk legközelebbi csillag.'],
  [2, 'Mennyi idő alatt fordul meg a Föld a tengelye körül?', 'egy nap, 24 óra alatt', ['egy év alatt', 'egy hét alatt', 'egy óra alatt'], 'Ettől váltakozik a nappal és az éjszaka.'],
  [2, 'Mennyi idő alatt kerüli meg a Föld a Napot?', 'egy év alatt', ['egy nap alatt', 'egy hónap alatt', 'tíz év alatt'], 'Egy keringés egy év.'],
  [2, 'Mi a földgömb?', 'a Föld kicsinyített mása', ['egy labda', 'egy csillag', 'a város térképe'], 'A földgömbön a kontinensek és az óceánok láthatók.'],
  [2, 'Melyik a Naprendszer legnagyobb bolygója?', 'a Jupiter', ['a Föld', 'a Mars', 'a Merkúr'], 'A Jupiter óriási gázbolygó.'],
  [3, 'Melyik bolygó van a legközelebb a Naphoz?', 'a Merkúr', ['a Vénusz', 'a Föld', 'a Mars'], 'Merkúr, Vénusz, Föld, Mars, Jupiter, Szaturnusz, Uránusz, Neptunusz.'],
  [3, 'Melyik bolygót hívják vörös bolygónak?', 'a Marsot', ['a Jupitert', 'a Vénuszt', 'a Szaturnuszt'], 'A Mars talaja vörös színű.'],
  [3, 'Melyik bolygónak vannak feltűnő gyűrűi?', 'a Szaturnusznak', ['a Marsnak', 'a Merkúrnak', 'a Földnek'], 'A Szaturnusz gyűrűi jégből és kőzetdarabokból állnak.'],
  [3, 'Hány bolygója van a Naprendszernek?', '8', ['9', '7', '12'], 'Nyolc bolygó kering a Nap körül.'],
  [3, 'Mi az Egyenlítő?', 'a Földet északi és déli félgömbre osztó képzeletbeli vonal', ['egy folyó', 'egy hegység', 'egy város'], 'Az Egyenlítő mentén mindig meleg van.'],
  [3, 'Melyik kontinensen van Magyarország?', 'Európában', ['Ázsiában', 'Afrikában', 'Amerikában'], 'Magyarország Közép-Európában van.']
], .4);

/* ---------- Környezet 3 ---------- */
addFacts('kornyezet-3', 'noveny', [
  [1, 'Melyik virág?', 'a tulipán', ['a búza', 'a fenyő', 'a kukorica'], 'A tulipán tavaszi virág.'],
  [2, 'Mit csinál a szár?', 'tartja a növényt, és szállítja a vizet', ['termést hoz', 'beporoz', 'a földben kapaszkodik'], 'A szár köti össze a gyökeret a levelekkel.'],
  [2, 'Melyik növénynek fás a szára?', 'a diófának', ['a pipacsnak', 'a búzának', 'a tulipánnak'], 'A fák és a bokrok szára fás.'],
  [2, 'Melyik növénynek lágy a szára?', 'a tulipánnak', ['a tölgyfának', 'a mogyorónak', 'a diófának'], 'A lágyszárú növények szára zöld és puha.'],
  [2, 'Mi a cserje?', 'fás szárú növény, amelynek a tövétől több szára nő', ['egy virág', 'egy gomba', 'egy fűfajta'], 'Ilyen a mogyoró, a bodza, a csipkebogyó.'],
  [2, 'Melyik cserje?', 'a mogyoró', ['a tölgy', 'a búza', 'a pipacs'], 'A mogyoróbokornak sok szára nő a tövéből.'],
  [2, 'Melyik részét esszük a krumplinak?', 'a föld alatti gumóját', ['a termését', 'a levelét', 'a virágát'], 'A krumpligumó a föld alatt fejlődik.'],
  [2, 'Mikor érik a cseresznye?', 'május végén, júniusban', ['decemberben', 'februárban', 'októberben'], 'A cseresznye a korai nyári gyümölcsök közé tartozik.'],
  [2, 'Melyik gyümölcs érik ősszel?', 'a szőlő', ['a cseresznye', 'az eper', 'a meggy'], 'A szüret szeptemberben és októberben van.'],
  [2, 'Melyik zöldségnek a levelét esszük?', 'a salátának', ['a répának', 'a borsónak', 'a krumplinak'], 'A saláta, a sóska és a káposzta levélzöldség.'],
  [3, 'Miért nem nő jól a növény sötétben?', 'mert fény nélkül nem tud táplálékot készíteni', ['mert fázik', 'mert nincs elég zene', 'mert túl sok a levegő'], 'A levél a napfény segítségével készít táplálékot.'],
  [3, 'Mi a különbség a fa és a cserje között?', 'a fának egy vastag törzse van, a cserjének több vékony szára', ['a cserje mindig magasabb', 'a fa lágyszárú', 'nincs különbség'], 'A fa törzse csak magasabban ágazik el.']
], .45);
addFacts('kornyezet-3', 'oldat', [
  [3, 'Hogyan választhatjuk szét a homokot és a vizet?', 'szűréssel', ['keveréssel', 'rázással', 'fagyasztással'], 'A szűrőpapír átengedi a vizet, a homokot visszatartja.'],
  [3, 'Hogyan kaphatjuk vissza a sót a sós vízből?', 'elpárologtatjuk a vizet', ['megszűrjük', 'összerázzuk', 'mágnest teszünk bele'], 'Párolgás után a só kristályok formájában visszamarad.'],
  [3, 'Miben oldódik gyorsabban a cukor?', 'a meleg teában', ['a hideg vízben', 'a jeges limonádéban', 'ugyanúgy mindegyikben'], 'Melegben és keveréssel gyorsabb az oldódás.'],
  [3, 'Melyik NEM oldódik vízben?', 'az olaj', ['a só', 'a cukor', 'a szörp'], 'Az olaj a víz tetején úszik, nem keveredik vele.'],
  [3, 'Mi gyorsítja az oldódást?', 'a keverés és a melegítés', ['a hűtés', 'a sötét', 'a csend'], 'Kavargatással a cukor hamarabb eltűnik a teában.'],
  [3, 'Hogyan választod szét a vasreszeléket és a homokot?', 'mágnessel', ['szűréssel', 'vízzel', 'fújással'], 'A mágnes magához vonzza a vasat.'],
  [3, 'Hogyan választod szét a borsót és a lisztet?', 'szitával', ['mágnessel', 'párologtatással', 'vízzel'], 'A szita lyukain a liszt átesik, a borsó fennmarad.']
], .5);
addFacts('kornyezet-3', 'meres', [
  [1, 'Mivel mérjük meg, milyen hosszú a padunk?', 'mérőszalaggal', ['mérleggel', 'hőmérővel', 'órával'], 'A hosszúságot centiméterben vagy méterben mérjük.'],
  [1, 'Mit mérünk literben?', 'a folyadék mennyiségét', ['a hosszúságot', 'a tömeget', 'az időt'], 'Például 1 liter tej.'],
  [1, 'Mit mérünk kilogrammban?', 'a tömeget', ['a hosszúságot', 'az időt', 'a folyadékot'], 'Például 1 kg liszt.'],
  [1, 'Mit mérünk méterben?', 'a hosszúságot', ['a tömeget', 'az időt', 'a hőmérsékletet'], 'Például a szoba 4 méter hosszú.'],
  [1, 'Melyik a hosszabb: 1 méter vagy 1 centiméter?', '1 méter', ['1 centiméter', 'egyformák'], '1 m = 100 cm.'],
  [1, 'Melyik nehezebb: 1 kg toll vagy 1 kg vas?', 'egyformák', ['a vas', 'a toll'], 'Mindkettő 1 kg – csak a vas kisebb helyet foglal.']
], .45);
addFacts('kornyezet-3', 'egitest', [
  [1, 'Mikor látjuk a Holdat a legjobban?', 'éjszaka', ['délben', 'soha'], 'Éjjel sötét van, ezért jól látszik.'],
  [1, 'Mit ad nekünk a Nap?', 'fényt és meleget', ['esőt', 'havat', 'szelet'], 'A Nap nélkül nem lenne élet a Földön.'],
  [1, 'Mi a csillag?', 'saját fénnyel világító égitest', ['egy hold', 'egy felhő', 'egy repülő'], 'A Nap is egy csillag.'],
  [2, 'Mit jelent a telihold?', 'a Hold egész korongja világos', ['a Hold nem látszik', 'csak a fele látszik', 'két hold van'], 'Teliholdkor a Nap a Hold felénk forduló egész oldalát megvilágítja.'],
  [2, 'Mit jelent az újhold?', 'a Hold nem látszik az égen', ['a Hold egész korongja világos', 'két hold van', 'a Hold nagyobb'], 'Újholdkor a Hold sötét oldala néz felénk.'],
  [2, 'Mennyi idő alatt változnak végig a holdfázisok?', 'kb. egy hónap alatt', ['egy nap alatt', 'egy év alatt', 'egy óra alatt'], 'Újhold, növekvő hold, telihold, fogyó hold – kb. 29 és fél nap.'],
  [2, 'Melyik csillagkép segít megtalálni a Sarkcsillagot?', 'a Göncölszekér', ['a Skorpió', 'a Halak', 'a Rák'], 'A Göncölszekér hátsó két csillagát meghosszabbítva találjuk meg a Sarkcsillagot.'],
  [3, 'Merre van a Sarkcsillag?', 'északon', ['délen', 'keleten', 'nyugaton'], 'A Sarkcsillag az északi irányt mutatja.'],
  [3, 'Miért nem látjuk nappal a csillagokat?', 'mert a Nap fénye elnyomja őket', ['mert nappal kialszanak', 'mert elbújnak', 'mert mindig felhős az ég'], 'Ott vannak, csak a napfény mellett nem látszanak.'],
  [3, 'Mi az Esthajnalcsillag?', 'a Vénusz bolygó', ['a Sarkcsillag', 'a Hold', 'egy üstökös'], 'A Vénusz nem csillag, hanem bolygó: a Nap fényét veri vissza.'],
  [3, 'Mi a hullócsillag?', 'a légkörben elégő apró kődarab', ['egy leeső csillag', 'egy villám', 'egy madár'], 'A meteor a légkörben izzik fel – nem igazi csillag.']
], .45);
addFacts('kornyezet-3', 'vilagtaj', [
  [1, 'Merre kel fel a Nap?', 'keleten', ['nyugaton', 'északon', 'délen'], 'A Nap keleten kel és nyugaton nyugszik.'],
  [1, 'Merre nyugszik le a Nap?', 'nyugaton', ['keleten', 'északon', 'délen'], 'Este a Nap nyugaton bukik le.'],
  [1, 'Hol van a térképen az észak?', 'fent', ['lent', 'balra', 'jobbra'], 'A térképeken az észak felül van.'],
  [1, 'Melyik eszköz mutatja az északi irányt?', 'az iránytű', ['a hőmérő', 'a vonalzó', 'az óra'], 'Az iránytű mágneses tűje észak felé fordul.'],
  [1, 'Mi a négy fővilágtáj?', 'észak, kelet, dél, nyugat', ['fel, le, jobbra, balra', 'tavasz, nyár, ősz, tél', 'reggel, dél, este, éjjel'], 'A fővilágtájak rövidítése: É, K, D, Ny.']
], .4);
addFacts('kornyezet-3', 'eletkoz', [
  [3, 'Mi a tápláléklánc első tagja?', 'a zöld növény', ['a ragadozó', 'a gomba', 'a víz'], 'A zöld növény a napfény segítségével táplálékot készít, ő a termelő.'],
  [3, 'Melyik ragadozó madár?', 'az egerészölyv', ['a galamb', 'a veréb', 'a fácán'], 'Az ölyv egerekre, pockokra vadászik.'],
  [3, 'Melyik növényevő állat?', 'a mezei nyúl', ['a róka', 'a farkas', 'a bagoly'], 'A nyúl füvet, lóherét és kérget eszik.'],
  [3, 'Melyik mindenevő állat?', 'a vaddisznó', ['az őz', 'a nyúl', 'a szarvas'], 'A vaddisznó makkot, gyökeret, férget és apró állatokat is eszik.'],
  [3, 'Mi az életközösség?', 'egy helyen együtt élő növények és állatok, amelyek hatnak egymásra', ['egy állatcsalád', 'egy város lakói', 'egyetlen fajta növény'], 'Ilyen az erdő, a mező és a vízpart.'],
  [3, 'Miért fontosak a giliszták a talajban?', 'lazítják és termékenyebbé teszik a talajt', ['megeszik a gyökereket', 'kiszárítják a földet', 'mérgezik a növényeket'], 'A giliszták járatain levegő és víz jut a talajba.'],
  [3, 'Miért hívják a harkályt az erdő doktorának?', 'mert kiszedi a fák kérge alól a kártevő rovarokat', ['mert gyógynövényt gyűjt', 'mert fehér a tolla', 'mert kopog'], 'A harkály a kéreg alatt élő lárvákat eszi.']
], .45);

addFacts('kornyezet-4', 'animal', [
  [2, 'Melyik állat emlős, pedig a vízben él?', 'a delfin', ['a ponty', 'a cápa', 'a csuka'], 'A delfin tüdővel lélegzik, és szoptatja a kicsinyét.'],
  [2, 'Mivel lélegzik a hal?', 'kopoltyúval', ['tüdővel', 'a bőrével', 'az orrával'], 'A kopoltyú a vízből veszi ki az oxigént.'],
  [2, 'Mi lesz az ebihalból?', 'béka', ['hal', 'gyík', 'csiga'], 'A béka petéiből ebihalak kelnek, és ezek alakulnak át békává.'],
  [2, 'Mi lesz a hernyóból?', 'lepke', ['méh', 'katica', 'pók'], 'A hernyó bebábozódik, és lepke lesz belőle.'],
  [2, 'Melyik állat vadászik éjszaka?', 'a bagoly', ['a pacsirta', 'a galamb', 'a fecske'], 'A bagoly éjjel vadászik, kiváló a látása és a hallása.'],
  [2, 'Melyik háziállat tejét isszuk?', 'a tehénét', ['a tyúkét', 'a kutyáét', 'a macskáét'], 'A tehén, a kecske és a juh tejét isszuk.'],
  [2, 'Hogy hívják a ló kicsinyét?', 'csikó', ['borjú', 'gida', 'malac'], 'A ló kicsinye a csikó, a tehéné a borjú, a kecskéé a gida.'],
  [2, 'Hogy hívják a kecske kicsinyét?', 'gida', ['csikó', 'bárány', 'malac'], 'A kecske kicsinye a gida, a juhé a bárány.'],
  [2, 'Hogy hívják a tehén kicsinyét?', 'borjú', ['csikó', 'gida', 'bárány'], 'A tehén kicsinye a borjú.']
], .5);
addFacts('kornyezet-4', 'habitat', [
  [3, 'Mit nevezünk fogyasztónak a táplálékláncban?', 'az élőlényt, amely más élőlényeket eszik', ['a zöld növényt', 'a napfényt', 'a vizet'], 'Az állatok fogyasztók: növényevők vagy ragadozók.'],
  [3, 'Melyik a ragadozó ebben a láncban: fű → nyúl → róka?', 'a róka', ['a fű', 'a nyúl'], 'A róka a nyulat eszi.'],
  [3, 'Melyik a növényevő ebben a láncban: makk → mókus → nyest?', 'a mókus', ['a makk', 'a nyest'], 'A mókus a makkot eszi, a mókust a nyest.'],
  [3, 'Mi történne, ha eltűnnének a méhek?', 'sok növény nem hozna termést', ['több gyümölcs teremne', 'semmi', 'több virág nyílna'], 'A méhek porozzák be a virágokat.'],
  [3, 'Melyik vízparti madár fog halat és békát?', 'a szürke gém', ['a pacsirta', 'a fácán', 'a galamb'], 'A gém hosszú lábán gázol a sekély vízben.'],
  [3, 'Hogyan alkalmazkodott a vidra a vízi élethez?', 'úszóhártyás a lába, és sűrű a bundája', ['szárnya van', 'kopoltyúval lélegzik', 'páncélja van'], 'A vidra kiválóan úszik és búvárkodik.'],
  [3, 'Miért veszélyes a szemetelés az erdőben?', 'mert az állatok megsérülhetnek, vagy megehetik a hulladékot', ['mert a szemét elolvad', 'mert a fák megnőnek tőle', 'nem veszélyes'], 'A műanyag évszázadokig nem bomlik le.']
], .5);
GENERAL_WATER.push(
  [1, 'Mi a forrás?', 'ahol a víz a földből a felszínre tör', ['ahol a folyó a tengerbe ömlik', 'egy tó', 'egy híd'], 'A patakok és a folyók forrásnál erednek.'],
  [1, 'Hogy hívjuk a nagyon nagy, sok vizet szállító folyót, például a Dunát?', 'folyam', ['patak', 'ér', 'tó'], 'Ér, patak, folyó, folyam: egyre nagyobbak.'],
  [1, 'Melyik a legkisebb folyóvíz?', 'az ér', ['a patak', 'a folyó', 'a folyam'], 'Ér, patak, folyó, folyam: egyre nagyobbak.']
);

/* ---------- blind map: tap where a mountain range, lake or plain is ---------- */
const BLIND_MTN = { 1: ['Mátra', 'Bükk', 'Börzsöny', 'Bakony', 'Mecsek', 'Zempléni-hegység'], 2: ['Vértes', 'Gerecse', 'Budai-hegység', 'Pilis', 'Kőszegi-hegység', 'Cserhát'], 3: ['Keszthelyi-hegység', 'Velencei-hegység', 'Visegrádi-hegység', 'Villányi-hegység', 'Soproni-hegység'] };
const BLIND_LAKE = ['Balaton', 'Velencei-tó', 'Fertő tó', 'Tisza-tó'];
const BLIND_LOW = { 1: ['Hortobágy', 'Nyírség', 'Kiskunság', 'Szigetköz'], 2: ['Jászság', 'Hanság', 'Mezőföld', 'Somogyi-dombság', 'Zalai-dombság'], 3: ['Tolnai-dombság', 'Gödöllői-dombság', 'Őrség'] };
const BLIND_ALL = [...Object.values(BLIND_MTN).flat(), ...BLIND_LAKE, ...Object.values(BLIND_LOW).flat()];
const BLIND_HINT = { 'Kiskunság': 'A Duna–Tisza közén, Kecskeméttől délnyugatra.', 'Őrség': 'Az ország délnyugati sarkában, az osztrák és a szlovén határ közelében.',
  'Balaton': 'A Dunántúl közepén elnyúló nagy tó.', 'Velencei-tó': 'Budapest és Székesfehérvár között.', 'Fertő tó': 'Az ország északnyugati sarkában, az osztrák határon.', 'Tisza-tó': 'Az Alföld északi részén, a Tiszán, Eger és Debrecen között.' };
const blindHint = p => BLIND_HINT[p] || (typeof MTN !== 'undefined' && MTN[p] ? `${p}: ${MTN[p].nt}, ${MTN[p].near} közelében.` : typeof LOW !== 'undefined' && LOW[p] ? `${p}: ${LOW[p].nt}, ${LOW[p].near} környékén.` : '');
const upTo = (byL, L) => [1, 2, 3].filter(k => k <= L).flatMap(k => byL[k]);
function blindQ(pool, L) {
  const P = MAPDATA.places, p = pick(pool), d = (a, b) => Math.hypot(P[a][0] - P[b][0], P[a][1] - P[b][1]);
  const dots = [p];
  for (const x of shuffle(BLIND_ALL)) { if (dots.length >= (L === 1 ? 4 : 5)) break; if (P[x] && dots.every(y => d(x, y) > 38)) dots.push(x); }
  return mapQ(`Vaktérkép: hol van ${artOf(p)} <b>${p}</b>? Koppints a pontra!`, p, { pick: 'dot', dots: shuffle(dots), hint: blindHint(p) });
}
const blindMtn = L => blindQ(upTo(BLIND_MTN, L), L), blindLow = L => blindQ(upTo(BLIND_LOW, L), L), blindLake = L => blindQ(BLIND_LAKE, L);
const blindAny = L => (pick([blindMtn, blindMtn, blindLow, blindLake]))(L);
const withExtra = (pid, tid, extra, p) => { const t = topicOf(pid, tid); if (!t) return; const base = t.gen; t.gen = L => Math.random() < p ? extra(L) : base(L); };
withExtra('kornyezet-4', 'hegyseg', blindMtn, .2);
withExtra('kornyezet-4', 'dombsag', blindLow, .2);
withExtra('kornyezet-4', 'tavaink', blindLake, .12);
withExtra('kornyezet-4', 'regions', blindAny, .15);

/* ---------- a mixed geography test, like a real class test ---------- */
const GEO_TEST = ['regions', 'nagytaj', 'hegyseg', 'dombsag', 'folyoink', 'tavaink', 'country', 'megyek', 'tajak', 'landform'];
PAGES['kornyezet-4'].topics.push({ id: 'dolgozat', sample: '📝 🗺️', name: 'Nagy földrajzdolgozat', total: 15, desc: 'Vegyes feladatok hazánk tájairól, hegyeiről, vizeiről, megyéiről, vaktérképpel – mint egy igazi dolgozat. 15 kérdés.',
  gen: L => Math.random() < .15 ? blindAny(L) : (topicOf('kornyezet-4', pick(GEO_TEST)) || topicOf('kornyezet-4', 'regions')).gen(L) });

/* ===== Vaktérkép: every question is a tap on an unlabelled map (Környezet 4) =====
   Reuses the map questions of kornyezet-4.js and more.js; the same questions still appear mixed into the regular topics. */
const VAK_P = MAPDATA.places;
const vakDist = (a, b) => Math.hypot(VAK_P[a][0] - VAK_P[b][0], VAK_P[a][1] - VAK_P[b][1]);

/* towns: big cities first, then every county seat, then well-known smaller towns */
const VAK_BIG = ['Budapest', 'Debrecen', 'Szeged', 'Miskolc', 'Pécs', 'Győr'];
const VAK_SEATS = [...new Set(Object.values(SEATS))].filter(t => VAK_P[t]);
const VAK_MORE = [...new Set([...Object.keys(TOWNS), 'Kőszeg', 'Tokaj', 'Visegrád', 'Szentendre'])].filter(t => VAK_P[t] && !VAK_SEATS.includes(t) && t !== 'Budapest');
const VAK_EASY = [...VAK_BIG, 'Kecskemét', 'Nyíregyháza', 'Székesfehérvár', 'Eger'].filter(t => VAK_P[t]);
const VAK_TOWN_POOL = { 1: VAK_EASY, 2: [...new Set([...VAK_BIG, ...VAK_SEATS])], 3: [...new Set([...VAK_BIG, ...VAK_SEATS, ...VAK_MORE])] };
const SEAT_OF = Object.fromEntries(Object.entries(SEATS).map(([c, t]) => [t, c]));
const townHint = t => t === 'Budapest' ? 'Az ország fővárosa, a Duna két partján, az ország közepén, kicsit északabbra.'
  : SEAT_OF[t] ? `${t} ${SEAT_OF[t]} megye székhelye. ${MAP_HINTS[SEAT_OF[t]] || ''}`.trim()
  : TOWNS[t] ? `${t} ${TOWNS[t]} megyében van. ${MAP_HINTS[TOWNS[t]] || ''}`.trim()
  : SIGHT_HINT[t] || '';
function vakTown(L) {
  const pool = VAK_TOWN_POOL[L] || VAK_TOWN_POOL[3], t = pick(pool), dots = [t];
  for (const x of shuffle(VAK_TOWN_POOL[3])) { if (dots.length >= (L === 1 ? 4 : 5)) break; if (dots.every(y => vakDist(x, y) > 40)) dots.push(x); }
  return mapQ(`Vaktérkép: hol van <b>${t}</b>? Koppints a pontra!`, t, { pick: 'dot', dots: shuffle(dots), hint: townHint(t), speak: `Hol van ${t}? Koppints a pontra!` });
}

/* neighbouring countries */
const nbOptions = (a, pool) => shuffle([a, ...shuffle(pool.filter(x => x !== a)).slice(0, 3)]).map(v => ({ value: v, html: v }));
const vakNeighbour = L => {
  const r = Math.random(), n = pick(NEIGHBOURS);
  if (r < .3) { const [d, m] = pick(DIR_NB); return mapQ(`Vaktérkép: koppints arra az országra, amelyik Magyarországtól <b>${d}</b> van!`, m, { map: 'region', hint: 'Az északi irány a térképen felfelé van, a keleti jobbra, a déli lefelé, a nyugati balra.' }); }
  if (L === 3 && r < .5) return { type: 'choice', prompt: 'Vaktérkép: melyik ország van kiemelve? Mi a fővárosa?', visual: mapRef({ hl: n }, true), answer: CAPITALS[n], options: nbOptions(CAPITALS[n], Object.values(CAPITALS)), answerText: `${n}, fővárosa ${CAPITALS[n]}`, hint: NB_HINT };
  if (r < .7) return mapQ(`Vaktérkép: hol van <b>${n}</b>? Koppints rá a térképen!`, n, { map: 'region', hint: NB_HINT, speak: `Hol van ${n}? Koppints rá a térképen!` });
  return { type: 'choice', prompt: 'Vaktérkép: melyik szomszédos ország van kiemelve?', visual: mapRef({ hl: n }, true), answer: n, options: nbOptions(n, NEIGHBOURS), answerText: n, hint: NB_HINT };
};

/* counties: tap the county, or the county a town is in */
const vakCounty = L => {
  if (L === 3 && Math.random() < .4) { const [t, c] = pick(Object.entries(TOWNS)); return mapQ(`Vaktérkép: melyik megyében van <b>${t}</b>? Koppints a megyére!`, c, { hint: MAP_HINTS[c] }); }
  const pool = L === 1 ? BIG_COUNTIES : COUNTIES;
  return Math.random() < .65 ? countyTap(pick(pool)) : { ...hlChoice(pick(pool)), prompt: 'Vaktérkép: melyik megye van kiemelve a térképen?' };
};

/* the reverse question: one place is marked on the map, which one is it? */
function vakMarked(pool, what, hintOf) {
  const p = pick(pool.filter(x => VAK_P[x])), others = shuffle(pool.filter(x => x !== p && VAK_P[x])).slice(0, 3);
  return { type: 'choice', prompt: `Vaktérkép: melyik ${what} van megjelölve a térképen?`, visual: mapRef({ dots: [p], mark: p }), answer: p,
    options: shuffle([p, ...others]).map(v => ({ value: v, html: v })), answerText: p, hint: hintOf(p) };
}
const markedTown = L => vakMarked(VAK_TOWN_POOL[L] || VAK_TOWN_POOL[3], 'város', townHint);

/* mountains (ranges and their highest peaks), lowlands, waters, sights: tap the place, or name the marked one */
const vakMountain = L => { const r = Math.random(); return r < .25 ? MTN_GENS.peakMap(L) : r < .6 ? blindMtn(L) : vakMarked(upTo(BLIND_MTN, Math.max(L, 2)), 'hegység', blindHint); };
const VAK_LOW = L => upTo(BLIND_LOW, Math.max(L, 2));   // only four easy lowlands, so level 1 also gets the level-2 ones
const vakLow = L => Math.random() < .5 ? blindQ(VAK_LOW(L), L) : vakMarked(VAK_LOW(L), 'táj', blindHint);
const vakWater = L => { const r = Math.random(); return r < .3 ? blindLake(L) : r < .55 ? vakMarked(BLIND_LAKE, 'tó', blindHint) : riverHl(); };
const vakSight = () => Math.random() < .5 ? sightTap() : vakMarked(Object.keys(SIGHTS), 'hely', p => SIGHT_HINT[p] || '');
const vakTownAny = L => Math.random() < .6 ? vakTown(L) : markedTown(L);

const VAK_GENS = [vakTownAny, vakTownAny, vakMountain, vakMountain, vakLow, vakWater, vakSight, vakCounty, vakNeighbour];
const VAK_TOPICS = [
  { id: 'vakvegyes', sample: '🗺️ ❓', name: 'Vaktérkép – vegyes', desc: 'Városok, hegységek, tájak, vizek, megyék és szomszédaink keverve, minden kérdés a térképen.', gen: L => pick(VAK_GENS)(L) },
  { id: 'vakvaros', sample: 'Debrecen · Pécs', name: 'Városok a vaktérképen', desc: 'Keresd meg a nagyvárosokat, a megyeszékhelyeket és más ismert városokat!', gen: vakTownAny },
  { id: 'vakhegy', sample: 'Mátra · Bükk · Kékes', name: 'Hegységek a vaktérképen', desc: 'Hol van a Mátra, a Bakony, a Mecsek? Feljebb a legmagasabb csúcsok is.', gen: vakMountain },
  { id: 'vakalfold', sample: 'Hortobágy · Nyírség', name: 'Dombságok és síkságok a vaktérképen', desc: 'Hortobágy, Kiskunság, Jászság, Zalai-dombság és a többiek.', gen: vakLow },
  { id: 'vakviz', sample: 'Balaton · Tisza', name: 'Tavak és folyók a vaktérképen', desc: 'Keresd meg a tavakat, és ismerd fel a kiemelt folyót!', gen: vakWater },
  { id: 'vaklatnivalo', sample: 'Tihany · Tokaj', name: 'Nevezetességek a vaktérképen', desc: 'Tihany, Tokaj, Aggtelek, Hollókő, Pannonhalma és más híres helyek.', gen: vakSight },
  { id: 'vakmegye', sample: '19 megye', name: 'Megyék a vaktérképen', desc: 'Koppints a megyére! Feljebb: melyik megyében van a város?', gen: vakCounty },
  { id: 'vakszomszed', sample: '7 szomszéd', name: 'Szomszédaink a vaktérképen', desc: 'Keresd meg a szomszédos országokat! Feljebb az égtájak és a fővárosok is.', gen: vakNeighbour }
];
PAGES['kornyezet-4'].topics.push(...VAK_TOPICS);

/* ===== Környezet 4: more content for the topics that had few different questions =====
   Rows: [level, question, right answer, [three wrong answers], hint]. Mixed into the topic with addFacts (more.js). */

addFacts('kornyezet-4', 'country', [
  [1, 'Melyik kontinensen van Magyarország?', 'Európában', ['Ázsiában', 'Afrikában', 'Amerikában'], 'Hazánk Közép-Európában fekszik.'],
  [1, 'Európa melyik részén fekszik Magyarország?', 'Közép-Európában', ['Észak-Európában', 'Nyugat-Európában', 'Dél-Európában'], 'Hazánk Európa közepén, a Kárpát-medencében van.'],
  [1, 'Melyik medencében fekszik hazánk?', 'a Kárpát-medencében', ['a Pó-síkságon', 'az Alpokban', 'a Balkán-félszigeten'], 'A Kárpátok, az Alpok és a Dinári-hegység veszi körül.'],
  [1, 'Van-e tengerpartja Magyarországnak?', 'nincs, hazánk nem határos tengerrel', ['van, az Adriai-tengernél', 'van, a Fekete-tengernél', 'van, az Északi-tengernél'], 'Hazánk szárazföldi ország, legnagyobb vize a Balaton.'],
  [1, 'Melyik a legnagyobb tavunk?', 'a Balaton', ['a Velencei-tó', 'a Fertő tó', 'a Tisza-tó'], 'A Balaton Közép-Európa legnagyobb tava.'],
  [1, 'Melyik két folyó a legnagyobb hazánkban?', 'a Duna és a Tisza', ['a Rába és a Dráva', 'a Körös és a Maros', 'a Zagyva és a Sajó'], 'A Duna és a Tisza szeli át az országot észak–déli irányban.'],
  [1, 'Milyen színű a magyar zászló középső csíkja?', 'fehér', ['piros', 'zöld', 'kék'], 'Piros, fehér, zöld: a fehér van középen.'],
  [1, 'Milyen színű a magyar zászló alsó csíkja?', 'zöld', ['piros', 'fehér', 'kék'], 'Fentről lefelé: piros, fehér, zöld.'],
  [1, 'Mi a magyar Himnusz kezdősora?', 'Isten, áldd meg a magyart', ['Talpra magyar, hí a haza!', 'Hazádnak rendületlenül', 'Szép vagy, gyönyörű vagy, Magyarország'], 'A Himnuszt Kölcsey Ferenc írta.'],
  [1, 'Ki volt az első magyar király?', 'Szent István', ['Szent László', 'Mátyás király', 'IV. Béla'], 'István királyt 1000-ben vagy 1001-ben koronázták meg.'],
  [1, 'Melyik ünnepünk október 23.?', 'az 1956-os forradalom és szabadságharc emléknapja', ['az államalapítás ünnepe', 'az 1848-as forradalom ünnepe', 'karácsony'], 'Október 23-án az 1956-os forradalomra emlékezünk.'],
  [1, 'Melyik ünnepen tűzünk kokárdát?', 'március 15-én', ['karácsonykor', 'húsvétkor', 'szilveszterkor'], 'Március 15-én az 1848-as forradalomra emlékezünk.'],
  [1, 'Hogy hívjuk a piros-fehér-zöld szalagból készült kitűzőt?', 'kokárda', ['bross', 'érem', 'karkötő'], 'A kokárdát a szívünk fölé, a bal oldalra tűzzük.'],
  [1, 'Melyik sziget van Budapesten, a Dunán, ahol nagy park van?', 'a Margitsziget', ['a Csepel-sziget', 'a Tihanyi-félsziget', 'a Szigetköz'], 'A Margitsziget Buda és Pest között, a Duna közepén van.'],
  [1, 'Melyik híres magyar étel főhet bográcsban is?', 'a gulyásleves', ['a pizza', 'a sushi', 'a hamburger'], 'A gulyás a pásztorok étele volt, ma világszerte ismert.'],
  [1, 'Melyik fűszer híres magyar termék?', 'a pirospaprika', ['a fahéj', 'a vanília', 'a szegfűszeg'], 'A szegedi és a kalocsai fűszerpaprika híres.'],
  [1, 'Mi a puli?', 'magyar kutyafajta', ['magyar macskafajta', 'magyar lófajta', 'magyar madár'], 'A puli bundája zsinóros. Magyar kutyafajta a vizsla és a komondor is.'],
  [1, 'Melyik magyar kutyafajta?', 'a vizsla', ['a labrador', 'a tacskó', 'a bernáthegyi'], 'A magyar vizsla vörösesbarna vadászkutya.'],
  [1, 'Ki találta fel a Rubik-kockát?', 'Rubik Ernő, egy magyar feltaláló', ['egy japán mérnök', 'egy amerikai tanár', 'egy német orvos'], 'A Rubik-kocka a világ egyik legismertebb játéka.'],
  [2, 'Ki írta a Szózatot?', 'Vörösmarty Mihály', ['Petőfi Sándor', 'Kölcsey Ferenc', 'Arany János'], 'A Szózat kezdete: „Hazádnak rendületlenül légy híve, ó magyar”.'],
  [2, 'Hány nagytája van hazánknak?', '6', ['4', '5', '8'], 'Alföld, Kisalföld, Alpokalja, Dunántúli-dombság, Dunántúli-középhegység, Északi-középhegység.'],
  [2, 'Mi látható a magyar címer tetején?', 'a Szent Korona', ['egy sas', 'egy oroszlán', 'egy csillag'], 'A címer pajzsa fölött a Szent Korona van.'],
  [2, 'Mi a magyar parlament neve?', 'Országgyűlés', ['Kormány', 'Szenátus', 'Tanács'], 'Az Országgyűlés hozza a törvényeket.'],
  [2, 'Ki vezeti a települést, a várost vagy a falut?', 'a polgármester', ['a miniszterelnök', 'a tanító', 'a rendőrkapitány'], 'A polgármestert a település lakói választják.'],
  [2, 'Melyik NEM magyar pénzérme?', 'a 3 forintos', ['az 5 forintos', 'a 10 forintos', 'a 200 forintos'], 'Érmék: 5, 10, 20, 50, 100 és 200 forintos.'],
  [2, 'Melyik a legnagyobb szigetünk?', 'a Csepel-sziget', ['a Margitsziget', 'a Szentendrei-sziget', 'a Tihanyi-félsziget'], 'A Csepel-sziget a Dunán, Budapesttől délre nyúlik el.'],
  [2, 'Hány nemzeti parkunk van?', '10', ['5', '7', '15'], 'A legelső a Hortobágyi Nemzeti Park volt.'],
  [2, 'Melyik nemzeti park védi a Baradla-barlangot?', 'az Aggteleki Nemzeti Park', ['a Bükki Nemzeti Park', 'a Hortobágyi Nemzeti Park', 'az Őrségi Nemzeti Park'], 'A Baradla-barlang Aggteleknél, a szlovák határ mellett van.'],
  [2, 'Melyik nemzeti park védi a Bükk hegységet?', 'a Bükki Nemzeti Park', ['az Aggteleki Nemzeti Park', 'a Kiskunsági Nemzeti Park', 'a Duna–Dráva Nemzeti Park'], 'A Bükk az Északi-középhegységben van, Eger közelében.'],
  [2, 'Mi a magyar szürke?', 'őshonos magyar szarvasmarha', ['magyar kutyafajta', 'magyar lófajta', 'egy szürke madár'], 'Hosszú, kunkori szarvú, szürke marha, a Hortobágyon is látható.'],
  [2, 'Mi a mangalica?', 'göndör szőrű magyar sertésfajta', ['magyar kutyafajta', 'magyar tyúkfajta', 'magyar almafajta'], 'A mangalica szőre göndör, mint a báránygyapjú.'],
  [2, 'Mi a rovásírás?', 'régi magyar írás, amelyet fába róttak', ['egy japán írás', 'a gyorsírás', 'a vakok pontírása'], 'A rovásírás betűit késsel vésték (rótták) fapálcára.'],
  [2, 'Melyik nagy folyó folyik át Szegeden?', 'a Tisza', ['a Duna', 'a Rába', 'a Dráva'], 'Szeged a Tisza partján, az ország déli részén van.'],
  [3, 'Ki a magyar állam feje?', 'a köztársasági elnök', ['a király', 'a polgármester', 'a miniszterelnök'], 'Hazánk köztársaság, az állam feje a köztársasági elnök.'],
  [3, 'Ki vezeti a kormányt?', 'a miniszterelnök', ['a köztársasági elnök', 'a polgármester', 'a házelnök'], 'A kormány az ország ügyeit intézi, élén a miniszterelnök áll.'],
  [3, 'Hol őrzik ma a Szent Koronát?', 'az Országházban', ['a budai várban', 'Esztergomban', 'Debrecenben'], 'A Szent Korona 2000 óta az Országház kupolacsarnokában látható.'],
  [3, 'Mikor egyesült Buda, Pest és Óbuda Budapestté?', '1873-ban', ['1848-ban', '1896-ban', '1920-ban'], 'Az egyesítés óta hívják a fővárost Budapestnek.'],
  [3, 'Melyik várat védte meg Dobó István a törökök ellen 1552-ben?', 'az egri várat', ['a budai várat', 'a visegrádi várat', 'a szigetvári várat'], 'Erről szól Gárdonyi Géza regénye, az Egri csillagok.'],
  [3, 'Melyik vár védője volt Zrínyi Miklós 1566-ban?', 'Szigetvár', ['Eger', 'Kőszeg', 'Buda'], 'Zrínyi Miklós hősi halált halt Szigetvár ostrománál.'],
  [3, 'Melyik a legrégebbi nemzeti parkunk?', 'a Hortobágyi Nemzeti Park', ['a Kiskunsági Nemzeti Park', 'a Bükki Nemzeti Park', 'az Aggteleki Nemzeti Park'], 'A Hortobágyi Nemzeti Parkot 1973-ban alapították.'],
  [3, 'Melyik nemzeti parkhoz tartozik a bugaci puszta?', 'a Kiskunsági Nemzeti Parkhoz', ['a Hortobágyi Nemzeti Parkhoz', 'a Körös–Maros Nemzeti Parkhoz', 'a Bükki Nemzeti Parkhoz'], 'Bugac a Duna–Tisza közén, Kecskemét közelében van.'],
  [3, 'Melyik nemzeti parkhoz tartozik a Fertő tó?', 'a Fertő–Hanság Nemzeti Parkhoz', ['a Balaton-felvidéki Nemzeti Parkhoz', 'az Őrségi Nemzeti Parkhoz', 'a Duna–Ipoly Nemzeti Parkhoz'], 'A Fertő tó az ország északnyugati sarkában van.'],
  [3, 'Melyik nemzeti parkhoz tartozik a gemenci erdő?', 'a Duna–Dráva Nemzeti Parkhoz', ['a Duna–Ipoly Nemzeti Parkhoz', 'a Kiskunsági Nemzeti Parkhoz', 'a Bükki Nemzeti Parkhoz'], 'Gemenc a Duna menti ártéri erdő, az ország déli részén.'],
  [3, 'Melyik nemzeti parkhoz tartozik a Pilis és a Börzsöny?', 'a Duna–Ipoly Nemzeti Parkhoz', ['a Duna–Dráva Nemzeti Parkhoz', 'a Bükki Nemzeti Parkhoz', 'a Fertő–Hanság Nemzeti Parkhoz'], 'A Duna-kanyar két oldalán emelkedő hegyek.'],
  [3, 'Melyik nemzeti park van a Balaton északi partja mögött?', 'a Balaton-felvidéki Nemzeti Park', ['az Őrségi Nemzeti Park', 'a Fertő–Hanság Nemzeti Park', 'a Duna–Dráva Nemzeti Park'], 'Ide tartozik a Tihanyi-félsziget és a tanúhegyek is.'],
  [3, 'Melyik nemzeti park van Békés megyében, a Körösök vidékén?', 'a Körös–Maros Nemzeti Park', ['a Hortobágyi Nemzeti Park', 'a Kiskunsági Nemzeti Park', 'az Aggteleki Nemzeti Park'], 'A Körös és a Maros folyók mentén húzódik.'],
  [3, 'Melyik nemzeti park van az ország délnyugati sarkában, Vas megyében?', 'az Őrségi Nemzeti Park', ['a Fertő–Hanság Nemzeti Park', 'a Balaton-felvidéki Nemzeti Park', 'a Duna–Dráva Nemzeti Park'], 'Az Őrség erdős, dimbes-dombos vidék a szlovén és az osztrák határ közelében.'],
  [3, 'Mely hegyek veszik körül a Kárpát-medencét?', 'a Kárpátok, az Alpok és a Dinári-hegység', ['a Pireneusok és az Alpok', 'az Urál és a Kaukázus', 'a Himalája és az Andok'], 'A medencét minden oldalról hegyek ölelik körül, innen a neve.']
], .6);

addFacts('kornyezet-4', 'compass', [
  [1, 'Hány fővilágtáj van?', '4', ['2', '6', '8'], 'Észak, kelet, dél, nyugat.'],
  [1, 'Melyik NEM fővilágtáj?', 'északkelet', ['észak', 'dél', 'nyugat'], 'Az északkelet mellékvilágtáj: az észak és a kelet között van.'],
  [1, 'Milyen sorrendben követik egymást a fővilágtájak az óramutató járása szerint, északtól?', 'észak, kelet, dél, nyugat', ['észak, nyugat, dél, kelet', 'észak, dél, kelet, nyugat', 'kelet, észak, nyugat, dél'], 'Jegyezd meg: É, K, D, Ny.'],
  [1, 'Mi az észak rövidítése a térképen?', 'É', ['Ész', 'N', 'ÉK'], 'A fővilágtájak rövidítése: É, K, D, Ny.'],
  [1, 'Mi a nyugat rövidítése a térképen?', 'Ny', ['N', 'Nyu', 'D'], 'A fővilágtájak rövidítése: É, K, D, Ny.'],
  [1, 'Mi a dél rövidítése a térképen?', 'D', ['É', 'Dé', 'Dl'], 'A fővilágtájak rövidítése: É, K, D, Ny.'],
  [1, 'Mi a kelet rövidítése a térképen?', 'K', ['Ke', 'Kl', 'Ny'], 'A fővilágtájak rövidítése: É, K, D, Ny.'],
  [1, 'Merre van a térképen a dél?', 'lent', ['fent', 'jobbra', 'balra'], 'Fent az észak, lent a dél.'],
  [1, 'Merre van a térképen a kelet?', 'jobbra', ['balra', 'fent', 'lent'], 'Jobbra a kelet, balra a nyugat.'],
  [1, 'Merre van a térképen a nyugat?', 'balra', ['jobbra', 'fent', 'lent'], 'Jobbra a kelet, balra a nyugat.'],
  [1, 'Merre mutat mindig az iránytű színes tűje?', 'észak felé', ['dél felé', 'kelet felé', 'nyugat felé'], 'Az iránytű mágnestűje észak felé áll be.'],
  [1, 'Ha reggel a Nap felé fordulsz, merre nézel?', 'kelet felé', ['nyugat felé', 'dél felé', 'észak felé'], 'A Nap keleten kel fel.'],
  [1, 'Ha este, naplementekor a Nap felé fordulsz, merre nézel?', 'nyugat felé', ['kelet felé', 'dél felé', 'észak felé'], 'A Nap nyugaton nyugszik le.'],
  [1, 'Mivel tudod megállapítani a világtájakat felhős időben is?', 'iránytűvel', ['a Nap állásával', 'vonalzóval', 'hőmérővel'], 'Felhős időben nem látszik a Nap, de az iránytű akkor is működik.'],
  [1, 'Melyik világtáj van a nyugattal szemben?', 'kelet', ['észak', 'dél', 'nyugat'], 'A kelet és a nyugat egymással szemben van.'],
  [1, 'Melyik világtáj van az északkal szemben?', 'dél', ['kelet', 'nyugat', 'észak'], 'Az észak és a dél egymással szemben van.'],
  [2, 'Hány mellékvilágtáj van?', '4', ['2', '6', '8'], 'Északkelet, délkelet, délnyugat, északnyugat.'],
  [2, 'Melyik mellékvilágtáj van észak és kelet között?', 'északkelet', ['délkelet', 'északnyugat', 'délnyugat'], 'A neve is megmondja: észak + kelet.'],
  [2, 'Melyik mellékvilágtáj van dél és nyugat között?', 'délnyugat', ['délkelet', 'északnyugat', 'északkelet'], 'A neve is megmondja: dél + nyugat.'],
  [2, 'Mi a délnyugat rövidítése?', 'DNy', ['DN', 'NyD', 'DK'], 'A mellékvilágtájak rövidítése: ÉK, DK, DNy, ÉNy.'],
  [2, 'Mi az északnyugat rövidítése?', 'ÉNy', ['ÉN', 'NyÉ', 'ÉK'], 'A mellékvilágtájak rövidítése: ÉK, DK, DNy, ÉNy.'],
  [2, 'Mi a délkelet rövidítése?', 'DK', ['DKe', 'KD', 'DNy'], 'A mellékvilágtájak rövidítése: ÉK, DK, DNy, ÉNy.'],
  [2, 'Melyik világtáj van az északkelettel szemben?', 'délnyugat', ['délkelet', 'északnyugat', 'dél'], 'Szemben: észak helyett dél, kelet helyett nyugat.'],
  [2, 'Melyik világtáj van a délkelettel szemben?', 'északnyugat', ['északkelet', 'délnyugat', 'nyugat'], 'Szemben: dél helyett észak, kelet helyett nyugat.'],
  [2, 'Reggel merre esik az árnyékunk?', 'nyugat felé', ['kelet felé', 'dél felé', 'észak felé'], 'Reggel a Nap keleten van, az árnyék az ellenkező irányba esik.'],
  [2, 'Délután, napnyugta előtt merre esik az árnyékunk?', 'kelet felé', ['nyugat felé', 'dél felé', 'észak felé'], 'Este a Nap nyugaton van, az árnyék az ellenkező irányba esik.'],
  [2, 'Melyik csillag mutatja éjjel az északi irányt?', 'a Sarkcsillag', ['a Nap', 'a Hold', 'az Esthajnalcsillag'], 'A Sarkcsillag mindig északon látszik.'],
  [2, 'Mit mutat a szélrózsa?', 'a világtájakat', ['a hőmérsékletet', 'a szél erősségét', 'a pontos időt'], 'A szélrózsa a világtájakat jelölő csillag alakú rajz.'],
  [2, 'Debrecentől milyen irányban van Budapest?', 'nyugat', ['kelet', 'észak', 'dél'], 'Debrecen keleten van, onnan Budapest nyugatra esik.'],
  [2, 'Soprontól milyen irányban van Budapest?', 'kelet', ['nyugat', 'észak', 'dél'], 'Sopron a nyugati határon van, onnan Budapest keletre esik.'],
  [2, 'Miskolctól milyen irányban van Budapest?', 'délnyugat', ['északkelet', 'délkelet', 'északnyugat'], 'Miskolc Budapesttől északkeletre van, így fordítva délnyugat.'],
  [2, 'Szegedtől milyen irányban van Budapest?', 'északnyugat', ['délkelet', 'északkelet', 'délnyugat'], 'Szeged Budapesttől délkeletre van, így fordítva északnyugat.'],
  [3, 'Melyik csillagkép segít megtalálni a Sarkcsillagot?', 'a Göncölszekér (Nagy Medve)', ['a Skorpió', 'az Ikrek', 'az Oroszlán'], 'A Göncölszekér hátsó két csillaga felé meghosszabbított vonal a Sarkcsillagra mutat.'],
  [3, 'Északról délre fordulsz. Mekkorát fordultál?', 'egy félfordulatot', ['egy negyedfordulatot', 'egy egész fordulatot', 'háromnegyed fordulatot'], 'Az észak és a dél egymással szemben van.'],
  [3, 'Északról keletre fordulsz jobbra. Mekkorát fordultál?', 'egy negyedfordulatot', ['egy félfordulatot', 'egy egész fordulatot', 'háromnegyed fordulatot'], 'A szomszédos fővilágtájak között negyedfordulat van.'],
  [3, 'Melyik világtájon nem látjuk soha a Napot nálunk, Magyarországon?', 'pontosan északon', ['keleten', 'délen', 'nyugaton'], 'Nálunk a Nap keleten (nyáron északkeleten) kel, délben délen jár, és nyugaton nyugszik.']
], .55);

addFacts('kornyezet-4', 'landform', [
  [1, 'Mi a hegy?', 'a környezeténél jóval magasabb kiemelkedés', ['mélyedés a földben', 'nagy, sík terület', 'szárazfölddel körülvett állóvíz'], 'A hegy magasabb és meredekebb, mint a domb.'],
  [1, 'Mi a síkság?', 'nagy kiterjedésű, sík, alacsony terület', ['magas hegyek csoportja', 'víz alatti terület', 'két hegy közötti mélyedés'], 'Hazánk legnagyobb síksága az Alföld.'],
  [1, 'Mi a völgy?', 'két hegy vagy domb közötti mélyedés', ['a hegy teteje', 'egy állóvíz', 'egy nagy síkság'], 'A völgyekben gyakran patak vagy folyó folyik.'],
  [1, 'Mi a domb?', 'kisebb, lankás kiemelkedés', ['magas, meredek hegy', 'mélyedés a földben', 'állóvíz'], 'A domb alacsonyabb és lankásabb, mint a hegy.'],
  [1, 'Mi a csúcs?', 'a hegy legmagasabb pontja', ['a hegy alja', 'a völgy alja', 'a folyó vége'], 'Hazánk legmagasabb csúcsa a Kékes.'],
  [1, 'Mi a lejtő?', 'a hegy vagy domb oldala', ['a hegy teteje', 'a folyó medre', 'a tó partja'], 'A lejtőn felfelé kapaszkodunk, lefelé szánkózunk.'],
  [1, 'Mi a hegység?', 'egymás melletti hegyek csoportja', ['egyetlen magas hegy', 'egymás melletti dombok csoportja', 'nagy síkság'], 'Például a Mátra, a Bükk, a Bakony.'],
  [1, 'Mi a dombság?', 'egymás melletti dombok csoportja', ['egymás melletti hegyek csoportja', 'nagy síkság', 'sok tó egy helyen'], 'Például a Zalai-dombság vagy a Somogyi-dombság.'],
  [1, 'Mi a patak?', 'kis, keskeny folyóvíz', ['nagy állóvíz', 'mesterséges tó', 'föld alatti üreg'], 'A patakok összefolyva folyóvá válnak.'],
  [1, 'Mi a sziget?', 'vízzel minden oldalról körülvett szárazföld', ['három oldalról víz veszi körül', 'szárazfölddel körülvett víz', 'a folyó vége'], 'Például a Margitsziget a Dunán.'],
  [1, 'Mi a folyó kezdete?', 'a forrás', ['a torkolat', 'a meder', 'a part'], 'A folyó a forrásnál ered, és a torkolatnál ér véget.'],
  [1, 'Mi a folyó vége, ahol egy másik vízbe ömlik?', 'a torkolat', ['a forrás', 'a meder', 'a part'], 'A folyó a forrásnál ered, és a torkolatnál ér véget.'],
  [1, 'Melyik a legmagasabb felszínforma?', 'a hegy', ['a domb', 'a síkság', 'a völgy'], 'Síkság, domb, hegy: egyre magasabbak.'],
  [1, 'Melyik felszínforma a legalacsonyabb és leglaposabb?', 'a síkság', ['a domb', 'a hegy', 'a hegység'], 'Síkság, domb, hegy: egyre magasabbak.'],
  [1, 'Mi a különbség a hegy és a domb között?', 'a hegy magasabb és meredekebb', ['a domb magasabb', 'nincs különbség', 'a hegyen mindig hó van'], 'A domb alacsonyabb, lankásabb kiemelkedés.'],
  [1, 'Hogy hívjuk a hegy alját?', 'hegyláb', ['csúcs', 'gerinc', 'nyereg'], 'A hegy aljától a csúcsig a lejtőn jutunk fel.'],
  [1, 'Mi a tenger?', 'nagy kiterjedésű, sós víz', ['kis, édesvizű tó', 'folyó', 'forrás'], 'Hazánknak nincs tengerpartja.'],
  [1, 'Hogy hívjuk azt, amikor a víz egy magas sziklafalról lezúdul?', 'vízesés', ['forrás', 'torkolat', 'gát'], 'A vízesés hegyvidéken, sziklás helyen alakul ki.'],
  [1, 'Hogy hívjuk a földbe mélyített, vízzel teli gödröt, amelyből vizet húzunk?', 'kút', ['forrás', 'tó', 'csatorna'], 'A kút vizét régen vödörrel húzták fel.'],
  [2, 'Mi az árvíz?', 'amikor a folyó vize kilép a medréből, és elönti a környéket', ['amikor kiszárad a folyó', 'amikor befagy a tó', 'amikor sok hó esik'], 'Árvíz hóolvadáskor és sok eső után lehet.'],
  [2, 'Mi a gát (töltés)?', 'a folyó mentén épített földsánc, amely az árvíztől véd', ['egy híd', 'egy tó', 'egy vízesés'], 'A Tisza és a Duna mentén hosszú gátak vannak.'],
  [2, 'Mi a halastó?', 'ember által kialakított tó halak nevelésére', ['természetes sós tó', 'folyó', 'tenger'], 'Sok halastó van például a Hortobágyon.'],
  [2, 'Melyik a legnagyobb mesterséges tavunk?', 'a Tisza-tó', ['a Balaton', 'a Velencei-tó', 'a Fertő tó'], 'A Tisza-tó a Tisza elgátolásával jött létre.'],
  [2, 'Melyik tavunk egy része Ausztriában van?', 'a Fertő tó', ['a Balaton', 'a Velencei-tó', 'a Tisza-tó'], 'A Fertő tó nagyobb része Ausztriához tartozik.'],
  [2, 'Melyik tó van Budapest és Székesfehérvár között?', 'a Velencei-tó', ['a Balaton', 'a Fertő tó', 'a Tisza-tó'], 'A Velencei-tó Fejér megyében van.'],
  [2, 'Hogy hívjuk a hegyek hosszan elnyúló felső vonalát?', 'hegygerinc', ['hegyláb', 'völgy', 'lejtő'], 'A gerincen gyakran turistaút vezet.'],
  [3, 'Mi a homokbucka?', 'a szél által felhalmozott homokdomb', ['vulkáni kúp', 'folyami sziget', 'cseppkő'], 'Homokbuckák vannak a Kiskunságban és a Nyírségben.'],
  [3, 'Mi a kráter?', 'a vulkán tetején lévő tölcsér alakú mélyedés', ['a folyó torkolata', 'a barlang bejárata', 'a völgy alja'], 'A kráterből tör fel a láva.'],
  [3, 'Mi a cseppkő?', 'a barlangban a csepegő vízből kiváló mészkőképződmény', ['jégcsap a barlangban', 'vulkáni kő', 'folyami kavics'], 'A cseppkő nagyon lassan, évezredek alatt nő.'],
  [3, 'Hogy hívjuk a barlang mennyezetéről lelógó cseppkövet?', 'függőcseppkő', ['állócseppkő', 'kristály', 'kavics'], 'A függőcseppkő lelóg, az állócseppkő a barlang aljáról nő felfelé.'],
  [3, 'Mi az ártér?', 'a folyó menti terület, amelyet áradáskor elönt a víz', ['a hegy teteje', 'a tó közepe', 'a barlang belseje'], 'Az ártéren ártéri erdők nőnek, például Gemencben.'],
  [3, 'Mi a Hévízi-tó különlegessége?', 'meleg vizű gyógytó, télen is lehet benne fürödni', ['sós tengervíz van benne', 'télen mindig befagy', 'mesterséges tó'], 'A Hévízi-tó a Balaton nyugati vége közelében van.'],
  [3, 'Hogy hívjuk két hegycsúcs közötti alacsonyabb, átjárható részt?', 'nyereg (hágó)', ['csúcs', 'hegyláb', 'kráter'], 'A hágókon gyakran utak vezetnek át a hegyeken.'],
  [3, 'Hogyan keletkeztek a Balaton-felvidék tanúhegyei?', 'vulkánok működése során kihűlt lávából', ['a szél hordta össze őket', 'az ember építette őket', 'a jég faragta ki őket'], 'Ilyen tanúhegy a Badacsony és a Szent György-hegy.']
], .6);

addFacts('kornyezet-4', 'measure', [
  [1, 'Mit mutat az óra?', 'az időt', ['a hőmérsékletet', 'a tömeget', 'a hosszúságot'], 'Az óra az idő mérésére szolgál.'],
  [1, 'Mit mérünk a vonalzóval?', 'a hosszúságot', ['a tömeget', 'az időt', 'a hőmérsékletet'], 'A vonalzón centiméterek és milliméterek vannak.'],
  [1, 'Mit mérünk a mérőpohárral?', 'a folyadék mennyiségét', ['a hosszúságot', 'a hőmérsékletet', 'az időt'], 'A mérőpoháron deciliterek vannak.'],
  [1, 'Mit mérünk a lázmérővel?', 'a testhőmérsékletet', ['a testmagasságot', 'a testtömeget', 'a pulzust'], 'Az egészséges ember testhőmérséklete körülbelül 36,5 °C.'],
  [1, 'Mit mérünk a stopperórával?', 'hogy mennyi idő telt el', ['hogy milyen meleg van', 'hogy milyen nehéz valami', 'hogy milyen hosszú valami'], 'A stopperórát elindíthatjuk és megállíthatjuk.'],
  [1, 'Mivel mérik a boltban a gyümölcsöt?', 'mérleggel', ['vonalzóval', 'hőmérővel', 'órával'], 'A gyümölcs árát a tömege alapján fizetjük.'],
  [1, 'Mivel mérjük meg, mennyi víz fér egy vödörbe?', 'literes mérőedénnyel', ['vonalzóval', 'hőmérővel', 'órával'], 'A vödörbe általában 10 liter víz fér.'],
  [1, 'Mivel mérjük meg a kert hosszát?', 'mérőszalaggal', ['mérleggel', 'hőmérővel', 'mérőpohárral'], 'Hosszabb távolságot mérőszalaggal mérünk.'],
  [1, 'Melyik eszközzel mérhetünk időt?', 'homokórával', ['vonalzóval', 'mérleggel', 'mérőpohárral'], 'A homokórában a homok meghatározott idő alatt pereg le.'],
  [1, 'Mivel mérjük meg, hány kilogramm vagy?', 'személymérleggel', ['mérőszalaggal', 'hőmérővel', 'órával'], 'A fürdőszobai mérlegre ráállunk.'],
  [1, 'Mire jó a naptár?', 'a napok, hetek és hónapok követésére', ['a hőmérséklet mérésére', 'a tömeg mérésére', 'a hosszúság mérésére'], 'A naptárban látjuk, hányadika van ma.'],
  [1, 'Mivel mérték régen az időt a Nap árnyéka alapján?', 'napórával', ['mérleggel', 'hőmérővel', 'iránytűvel'], 'A napóra mutatójának árnyéka mutatja az időt.'],
  [1, 'Mivel mérjük meg a fürdővíz hőmérsékletét?', 'vízhőmérővel', ['vonalzóval', 'mérleggel', 'órával'], 'A kisbabák fürdővize körülbelül 37 °C legyen.'],
  [2, 'Melyik NEM hosszúság-mértékegység?', 'kg', ['m', 'cm', 'km'], 'A kg a tömeg mértékegysége.'],
  [2, 'Melyik NEM tömeg-mértékegység?', 'liter', ['kg', 'dkg', 'g'], 'A liter az űrtartalom mértékegysége.'],
  [2, 'Melyik NEM űrtartalom-mértékegység?', 'méter', ['l', 'dl', 'cl'], 'A méter a hosszúság mértékegysége.'],
  [2, 'Melyik NEM idő-mértékegység?', 'kilogramm', ['óra', 'perc', 'másodperc'], 'A kilogramm a tömeg mértékegysége.'],
  [2, 'Mennyi 1 óra?', '60 perc', ['100 perc', '30 perc', '24 perc'], '1 óra = 60 perc.'],
  [2, 'Mennyi 1 perc?', '60 másodperc', ['100 másodperc', '10 másodperc', '30 másodperc'], '1 perc = 60 másodperc.'],
  [2, 'Mennyi 1 km?', '1000 m', ['100 m', '10 m', '10 000 m'], '1 km = 1000 m.'],
  [2, 'Mennyi 1 dkg?', '10 g', ['100 g', '1 g', '1000 g'], '1 dkg = 10 g, 1 kg = 100 dkg.'],
  [2, 'Mennyi 1 cm?', '10 mm', ['100 mm', '1 mm', '1000 mm'], '1 cm = 10 mm.'],
  [2, 'Mennyi negyed óra?', '15 perc', ['25 perc', '45 perc', '4 perc'], 'Az óra negyede: 60 : 4 = 15 perc.'],
  [2, 'Mennyi háromnegyed óra?', '45 perc', ['30 perc', '34 perc', '75 perc'], 'Három negyed: 3 · 15 = 45 perc.'],
  [2, 'Mennyi fél liter?', '5 dl', ['2 dl', '50 dl', '1 dl'], '1 l = 10 dl, ennek a fele 5 dl.'],
  [2, 'Mennyi fél kilogramm?', '50 dkg', ['5 dkg', '500 dkg', '20 dkg'], '1 kg = 100 dkg, ennek a fele 50 dkg.'],
  [2, 'Hány nap van egy szökőévben?', '366', ['365', '360', '364'], 'Szökőévben a február 29 napos.'],
  [2, 'Hány nap van egy évben, ha nem szökőév?', '365', ['366', '360', '300'], 'Négyévente van szökőév, akkor 366 nap.'],
  [2, 'Körülbelül milyen nehéz egy kenyér?', '1 kg', ['1 g', '100 kg', '1 dkg'], 'Egy egész kenyér általában 1 kg körül van.'],
  [2, 'Körülbelül milyen hosszú egy új ceruza?', '18 cm', ['18 m', '18 mm', '18 km'], 'Egy ceruza körülbelül egy arasznyi hosszú.'],
  [2, 'Körülbelül mennyi víz fér egy pohárba?', '2 dl', ['2 l', '20 l', '200 l'], 'Egy átlagos pohárba 2 dl fér.'],
  [2, 'Körülbelül milyen magas egy 10 éves gyerek?', '140 cm', ['14 cm', '14 m', '1400 m'], 'Egy 10 éves gyerek többnyire 130 és 150 cm között van.'],
  [2, 'Körülbelül milyen nehéz egy alma?', '20 dkg', ['20 kg', '2 g', '200 kg'], 'Egy közepes alma 15–25 dkg.'],
  [2, 'Melyik több: 1 liter vagy 5 dl?', '1 liter', ['5 dl', 'egyforma', 'nem lehet tudni'], '1 liter = 10 dl, ez több, mint 5 dl.'],
  [2, 'Melyik nehezebb: 1 kg vagy 50 dkg?', '1 kg', ['50 dkg', 'egyforma', 'nem lehet tudni'], '1 kg = 100 dkg, ez több, mint 50 dkg.'],
  [2, 'Melyik nehezebb: 1 kg vas vagy 1 kg toll?', 'egyforma nehéz', ['a vas', 'a toll', 'nem lehet tudni'], 'Mindkettő 1 kg, csak a toll sokkal több helyet foglal el.'],
  [3, 'Mennyi 1 kg 20 dkg dekagrammban?', '120 dkg', ['102 dkg', '12 dkg', '1200 dkg'], '1 kg = 100 dkg, ehhez jön még 20 dkg.'],
  [3, 'Mennyi 2 m 5 cm centiméterben?', '205 cm', ['25 cm', '250 cm', '2005 cm'], '2 m = 200 cm, ehhez jön még 5 cm.'],
  [3, 'Mennyi 1 óra 15 perc percben?', '75 perc', ['115 perc', '65 perc', '90 perc'], '1 óra = 60 perc, ehhez jön még 15 perc.'],
  [3, 'Mennyi 2 l 3 dl deciliterben?', '23 dl', ['203 dl', '5 dl', '230 dl'], '2 l = 20 dl, ehhez jön még 3 dl.'],
  [3, 'Mennyi 1 km 500 m méterben?', '1500 m', ['1050 m', '15 000 m', '150 m'], '1 km = 1000 m, ehhez jön még 500 m.'],
  [3, 'Mennyi 1 perc 30 másodperc másodpercben?', '90 másodperc', ['130 másodperc', '60 másodperc', '100 másodperc'], '1 perc = 60 másodperc, ehhez jön még 30.'],
  [3, 'Hány nap 2 hét?', '14', ['12', '10', '20'], '1 hét = 7 nap, 2 hét = 14 nap.'],
  [3, 'Hány óra 2 nap?', '48', ['24', '36', '72'], '1 nap = 24 óra, 2 nap = 48 óra.'],
  [3, 'Hány gramm 1 kg?', '1000 g', ['100 g', '10 g', '10 000 g'], '1 kg = 100 dkg = 1000 g.'],
  [3, 'Mennyi 250 cm méterben és centiméterben?', '2 m 50 cm', ['25 m', '2 m 5 cm', '250 m'], '200 cm = 2 m, marad 50 cm.'],
  [3, 'Mennyi 125 perc órában és percben?', '2 óra 5 perc', ['1 óra 25 perc', '12 óra 5 perc', '2 óra 25 perc'], '120 perc = 2 óra, marad 5 perc.'],
  [3, 'Egy 1 literes üvegből 2 dl-es poharakat töltünk. Hány pohár telik meg?', '5', ['2', '10', '4'], '1 l = 10 dl, 10 : 2 = 5.'],
  [3, 'Egy film 18:30-kor kezdődik, és másfél óráig tart. Mikor ér véget?', '20:00-kor', ['19:30-kor', '20:30-kor', '19:00-kor'], '18:30 + 1 óra = 19:30, + fél óra = 20:00.'],
  [3, 'Reggel −3 °C volt, délben 5 °C. Hány fokot melegedett az idő?', '8 fokot', ['2 fokot', '5 fokot', '3 fokot'], '−3-tól 0-ig 3 fok, 0-tól 5-ig még 5 fok: összesen 8.'],
  [3, 'Hány fokkal melegebb a 25 °C, mint a 18 °C?', '7 fokkal', ['43 fokkal', '17 fokkal', '10 fokkal'], '25 − 18 = 7.']
], .55);

addFacts('kornyezet-4', 'body', [
  [1, 'Mit érzékel a fülünk?', 'a hangokat', ['a fényt', 'az ízeket', 'a szagokat'], 'A fülünkkel hallunk.'],
  [1, 'Mit érzékel az orrunk?', 'a szagokat és az illatokat', ['a hangokat', 'a színeket', 'az ízeket'], 'Az orrunkkal szagolunk.'],
  [1, 'Mit érzékel a nyelvünk?', 'az ízeket', ['a hangokat', 'a színeket', 'a fényt'], 'A nyelvünkkel ízlelünk.'],
  [1, 'Mit érzékel a szemünk?', 'a fényt, a színeket és a formákat', ['a hangokat', 'az ízeket', 'a szagokat'], 'A szemünkkel látunk.'],
  [1, 'Milyen ízű a cukor?', 'édes', ['savanyú', 'sós', 'keserű'], 'Az édes ízt a cukor, a méz adja.'],
  [1, 'Milyen ízű a citrom?', 'savanyú', ['édes', 'sós', 'keserű'], 'A citrom, az ecet és a savanyú káposzta savanyú.'],
  [1, 'Milyen ízű a sósperec?', 'sós', ['édes', 'savanyú', 'keserű'], 'A sós ízt a só adja.'],
  [1, 'Milyen ízű a cukor nélküli kávé?', 'keserű', ['édes', 'sós', 'savanyú'], 'Keserű például a cukor nélküli kávé és a grapefruit.'],
  [1, 'Mi a szemhéj feladata?', 'becsukódva védi a szemet', ['segít hallani', 'segít szagolni', 'segít ízlelni'], 'Pislogáskor a szemhéj nedvesen tartja és tisztítja a szemet.'],
  [1, 'Hol van a szívünk?', 'a mellkasunkban', ['a hasunkban', 'a fejünkben', 'a lábunkban'], 'A szív a mellkas bal oldalán, a bordák mögött van.'],
  [1, 'Hol van az agyunk?', 'a fejünkben, a koponyában', ['a mellkasunkban', 'a hasunkban', 'a hátunkban'], 'A kemény koponya védi az agyat.'],
  [1, 'Melyik testrészünk köti össze a fejet a törzzsel?', 'a nyak', ['a váll', 'a könyök', 'a csukló'], 'A nyakban fut a gerinc felső része is.'],
  [1, 'Melyik ízület van a kar közepén?', 'a könyök', ['a térd', 'a boka', 'a csukló'], 'A könyökben hajlítjuk be a karunkat.'],
  [1, 'Melyik ízület van a láb közepén?', 'a térd', ['a könyök', 'a csukló', 'a váll'], 'A térdben hajlítjuk be a lábunkat.'],
  [1, 'Melyik ízület köti össze a kézfejet és az alkart?', 'a csukló', ['a boka', 'a térd', 'a könyök'], 'A csuklón érezhetjük a pulzusunkat is.'],
  [1, 'Melyik ízület köti össze a lábfejet és a lábszárat?', 'a boka', ['a csukló', 'a könyök', 'a váll'], 'A bokát könnyű kificamítani, ha rosszul lépünk.'],
  [1, 'Mivel rágjuk meg az ételt?', 'a fogainkkal', ['a nyelvünkkel', 'az ajkunkkal', 'az orrunkkal'], 'A fogak felaprítják az ételt.'],
  [1, 'Mire jó a szemüveg?', 'segít élesen látni', ['segít jobban hallani', 'segít jobban szagolni', 'segít gyorsabban futni'], 'Aki rövidlátó vagy távollátó, annak a szemüveg segít.'],
  [2, 'Mi a nyelőcső feladata?', 'a lenyelt ételt a gyomorba juttatja', ['levegőt visz a tüdőbe', 'vért pumpál', 'gondolkodik'], 'A nyelőcső a torkunktól a gyomorig vezető cső.'],
  [2, 'Hol jutnak a tápanyagok az ételből a vérbe?', 'a belekben', ['a tüdőben', 'a szívben', 'a bőrben'], 'A belekben szívódnak fel a tápanyagok.'],
  [2, 'Mi a vese feladata?', 'megtisztítja a vért, és vizeletet készít', ['levegőt szív be', 'megemészti az ételt', 'pumpálja a vért'], 'Két vesénk van, a hátunk alsó részén.'],
  [2, 'Hány tüdőnk van?', 'kettő', ['egy', 'három', 'négy'], 'A két tüdő a mellkasban, a szív két oldalán van.'],
  [2, 'Hány vesénk van?', 'kettő', ['egy', 'három', 'négy'], 'A két vese a hátunk alsó részén van.'],
  [2, 'Mi az erek feladata?', 'szállítják a vért az egész testben', ['levegőt tárolnak', 'megemésztik az ételt', 'mozgatják a csontokat'], 'Az erekben a szív hajtja körbe a vért.'],
  [2, 'Mi az idegek feladata?', 'jeleket visznek az agy és a test között', ['vért szállítanak', 'ételt emésztenek', 'levegőt szűrnek'], 'Az idegek révén érezzük, ha megégetjük az ujjunkat.'],
  [2, 'Mi a nyál feladata?', 'nedvesíti az ételt, és elkezdi az emésztést', ['vért szállít', 'levegőt tisztít', 'csontot épít'], 'A nyál a szájban termelődik.'],
  [2, 'Körülbelül hány éves korban kezdenek kihullani a tejfogak?', '6 éves korban', ['1 éves korban', '15 éves korban', '20 éves korban'], 'A tejfogak helyére maradó fogak nőnek.'],
  [2, 'Mik a maradó fogak?', 'a tejfogak helyére nőtt fogak, amelyek egész életünkben megmaradnak', ['a kisbabák első fogai', 'a műfogak', 'a kihullott fogak'], 'A maradó fogakra különösen vigyázni kell, mert nem nőnek újra.'],
  [2, 'Miért izzadunk?', 'hogy lehűljön a testünk', ['hogy melegebb legyen', 'hogy jobban lássunk', 'hogy erősebbek legyenek a csontjaink'], 'A verejték elpárolog a bőrünkről, és közben hűt.'],
  [2, 'Melyik izmunk dolgozik egész életünkben szünet nélkül?', 'a szívizom', ['a combizom', 'a karizom', 'a hasizom'], 'A szív éjjel-nappal ver.'],
  [2, 'Hol vannak a hangszalagok?', 'a gégében, a torkunkban', ['a fülünkben', 'az orrunkban', 'a tüdőnkben'], 'A kiáramló levegő rezegteti a hangszalagokat, így beszélünk.'],
  [2, 'Mit tanulnak meg a vakok, hogy olvasni tudjanak?', 'a kitapintható pontokból álló Braille-írást', ['a jelnyelvet', 'a rovásírást', 'a gyorsírást'], 'A Braille-írás betűit az ujjbegyükkel tapintják ki.'],
  [3, 'Mi a máj egyik feladata?', 'méregtelenít, és segíti az emésztést', ['pumpálja a vért', 'levegőt szív be', 'mozgatja a csontokat'], 'A máj a has jobb felső részén van.'],
  [3, 'Melyik ér viszi a vért a szívből a test felé?', 'az artéria (verőér)', ['a véna (gyűjtőér)', 'az ideg', 'az ín'], 'A verőér a szívből indul, a gyűjtőér visszaviszi a vért a szívbe.'],
  [3, 'Mit véd a gerincoszlop?', 'a gerincvelőt', ['a szívet', 'a gyomrot', 'a tüdőt'], 'A gerincvelő a gerinccsatornában húzódik.'],
  [3, 'Melyik a testünk legkisebb csontja?', 'a kengyel a fülünkben', ['az ujjperc', 'a borda', 'a csigolya'], 'A kengyel csak néhány milliméteres.'],
  [3, 'Mi alkotja a mozgás szervrendszerét?', 'a csontok, az ízületek és az izmok', ['a szív és az erek', 'a tüdő és a légcső', 'a gyomor és a belek'], 'A csontok tartanak, az izmok mozgatnak, az ízületekben hajlunk.'],
  [3, 'Melyik szervrendszerhez tartozik a gyomor?', 'az emésztőrendszerhez', ['a légzőrendszerhez', 'a keringési rendszerhez', 'az idegrendszerhez'], 'Száj, nyelőcső, gyomor, belek: az emésztés útja.'],
  [3, 'Melyik szervrendszerhez tartozik a tüdő?', 'a légzőrendszerhez', ['az emésztőrendszerhez', 'a keringési rendszerhez', 'az idegrendszerhez'], 'Orr, légcső, tüdő: a levegő útja.'],
  [3, 'Melyik szervrendszerhez tartozik a szív?', 'a keringési rendszerhez', ['az emésztőrendszerhez', 'a légzőrendszerhez', 'az idegrendszerhez'], 'A szív és az erek keringetik a vért.'],
  [3, 'Melyik szervrendszerhez tartozik az agy?', 'az idegrendszerhez', ['az emésztőrendszerhez', 'a légzőrendszerhez', 'a keringési rendszerhez'], 'Az agy, a gerincvelő és az idegek alkotják.'],
  [3, 'Milyen gázt veszünk fel a levegőből belégzéskor?', 'oxigént', ['szén-dioxidot', 'füstöt', 'héliumot'], 'Az oxigén a tüdőben jut a vérbe.'],
  [3, 'Milyen gázt adunk le kilégzéskor?', 'szén-dioxidot', ['csak oxigént', 'héliumot', 'füstöt'], 'A szén-dioxid a vérből jut a tüdőbe, onnan kifújjuk.'],
  [3, 'Mi szállítja az oxigént a vérben?', 'a vörösvértestek', ['a fehérvérsejtek', 'a vérlemezkék', 'az idegsejtek'], 'A vörösvértestektől piros a vér.'],
  [3, 'Mi a fehérvérsejtek feladata?', 'védekeznek a kórokozók ellen', ['oxigént szállítanak', 'elállítják a vérzést', 'emésztenek'], 'A fehérvérsejtek a test védőkatonái.'],
  [3, 'Mi segít elállítani a vérzést, ha megvágjuk magunkat?', 'a vérlemezkék', ['a vörösvértestek', 'a fehérvérsejtek', 'az izmok'], 'A vérlemezkék összetapadva elzárják a sebet.'],
  [3, 'Körülbelül hányat ver egy kisiskolás szíve percenként nyugalomban?', '70–110-et', ['10–20-at', '300–400-at', '1000-et'], 'Futás után ennél sokkal gyorsabb.']
], .6);

addFacts('kornyezet-4', 'weather', [
  [1, 'Melyik évszak jön a tavasz után?', 'a nyár', ['az ősz', 'a tél', 'a tavasz'], 'Tavasz, nyár, ősz, tél.'],
  [1, 'Melyik évszak jön az ősz után?', 'a tél', ['a tavasz', 'a nyár', 'az ősz'], 'Tavasz, nyár, ősz, tél.'],
  [1, 'Melyik hónap tavaszi hónap?', 'április', ['július', 'október', 'január'], 'Tavaszi hónapok: március, április, május.'],
  [1, 'Melyik hónap őszi hónap?', 'október', ['április', 'július', 'január'], 'Őszi hónapok: szeptember, október, november.'],
  [1, 'Melyik hónap NEM nyári hónap?', 'szeptember', ['június', 'július', 'augusztus'], 'Nyári hónapok: június, július, augusztus.'],
  [1, 'Melyik évszakban szüretelik a szőlőt?', 'ősszel', ['tavasszal', 'nyáron', 'télen'], 'A szőlő ősszel érik be.'],
  [1, 'Melyik évszakban lehet szánkózni?', 'télen', ['tavasszal', 'nyáron', 'ősszel'], 'Télen esik a hó.'],
  [1, 'Melyik évszakban a legmelegebb az idő?', 'nyáron', ['tavasszal', 'ősszel', 'télen'], 'Nyáron a legmelegebb, télen a leghidegebb.'],
  [1, 'Melyik évszakban a leghidegebb az idő?', 'télen', ['tavasszal', 'nyáron', 'ősszel'], 'Nyáron a legmelegebb, télen a leghidegebb.'],
  [1, 'Mi a csapadék?', 'a felhőkből a földre hulló víz: eső, hó, jégeső', ['a szél', 'a napfény', 'a villám'], 'Csapadék az eső, a hó és a jégeső.'],
  [1, 'Melyik csapadék hullik télen, fagyban?', 'a hó', ['a harmat', 'a köd', 'a szivárvány'], 'A hó apró jégkristályokból álló pelyhes csapadék.'],
  [1, 'Milyen az idő, ha az ég felhőtlen?', 'derült, napos', ['borult', 'ködös', 'esős'], 'Ha nincs felhő az égen, derült az idő.'],
  [1, 'Mit viselj télen, nagy hidegben?', 'sapkát, sálat és kesztyűt', ['rövidnadrágot', 'fürdőruhát', 'szandált'], 'Réteges öltözködéssel melegen tarthatjuk magunkat.'],
  [1, 'Hogy hívjuk a nagyon erős szelet?', 'vihar', ['szellő', 'köd', 'dér'], 'A vihar fákat is kidönthet.'],
  [1, 'Hogy hívjuk a gyenge, kellemes szelet?', 'szellő', ['vihar', 'orkán', 'forgószél'], 'A szellő éppen csak meglebbenti a leveleket.'],
  [1, 'Mi a mennydörgés?', 'a villám hangja', ['az eső hangja', 'a szél hangja', 'a jég hangja'], 'A villám után hallatszik.'],
  [1, 'Hány színe van a szivárványnak, ahogy az iskolában tanuljuk?', '7', ['3', '5', '10'], 'Piros, narancs, sárga, zöld, kék, indigó, ibolya.'],
  [1, 'Mit mutat a hőmérő, ha fagy van?', '0 °C-nál kevesebbet', ['100 °C-ot', '30 °C-ot', '20 °C-ot'], 'A víz 0 °C-on fagy meg.'],
  [1, 'Hol nézhetjük meg, milyen idő lesz holnap?', 'az időjárás-jelentésben', ['a menetrendben', 'a szakácskönyvben', 'a telefonkönyvben'], 'Az időjárás-jelentést meteorológusok készítik.'],
  [2, 'Mi az időjárás?', 'a levegő pillanatnyi állapota egy helyen', ['egy ország hegyei és folyói', 'az évszakok sorrendje', 'a naptár'], 'Az időjárás óráról órára változhat.'],
  [2, 'Melyek az időjárás elemei?', 'a hőmérséklet, a csapadék, a szél és a felhőzet', ['a hegyek, a folyók és a tavak', 'a fák és a virágok', 'a hónapok és a napok'], 'Ezeket mérik a meteorológusok.'],
  [2, 'Hogy hívjuk a vattaszerű, fehér felhőket?', 'gomolyfelhő', ['rétegfelhő', 'fátyolfelhő', 'köd'], 'A gomolyfelhőből nagyra nőve zivatarfelhő is lehet.'],
  [2, 'Mi a hóvihar?', 'erős széllel kísért havazás', ['nagy nyári hőség', 'enyhe tavaszi eső', 'reggeli köd'], 'Hóviharban alig lehet látni.'],
  [2, 'Mi a szélcsend?', 'amikor egyáltalán nem fúj a szél', ['nagyon erős szél', 'eső szél nélkül', 'hóesés'], 'Szélcsendben a fák levele sem mozdul.'],
  [2, 'Mi az aszály?', 'hosszan tartó csapadékhiány, szárazság', ['nagy árvíz', 'erős fagy', 'sűrű köd'], 'Aszálykor kiszárad a föld, és rosszul terem a növény.'],
  [2, 'Mi a felhőszakadás?', 'rövid idő alatt lehulló nagyon sok eső', ['enyhe szitálás', 'havazás', 'reggeli harmat'], 'Felhőszakadás után megáradhatnak a patakok.'],
  [2, 'Mi a kánikula?', 'tartós, nagy nyári hőség', ['téli fagy', 'őszi köd', 'tavaszi eső'], 'Kánikulában sokat kell inni, és az árnyékban kell maradni.'],
  [2, 'Mit tegyél kánikulában?', 'sok vizet iszom, és az árnyékban maradok', ['délben a tűző napon futok', 'nem iszom semmit', 'vastag kabátot veszek'], 'A hőségben könnyen kiszárad a szervezet.'],
  [2, 'Melyik évszakban gyakori a zivatar?', 'nyáron', ['télen', 'tavasszal', 'ősszel'], 'A zivatarok a meleg, párás nyári napokon alakulnak ki.'],
  [2, 'Mi a jégcsap?', 'a csöpögő víz megfagyásából keletkező jégrúd', ['egy jégkrém', 'jégeső', 'a hó egy fajtája'], 'Jégcsap az ereszről lógva keletkezik, ha olvad, majd újra fagy.'],
  [2, 'Mire figyelmeztet a viharjelzés a Balatonon?', 'hogy erős szél jön, ki kell jönni a vízből', ['hogy meleg lesz a víz', 'hogy indul a hajó', 'hogy nyit a strand'], 'A villogó fények figyelmeztetnek a viharra.'],
  [2, 'Mi az időjárás-előrejelzés?', 'a várható időjárás megjóslása', ['a tegnapi időjárás leírása', 'egy térkép a hegyekről', 'egy naptár'], 'A meteorológusok mérések alapján jelzik előre az időt.'],
  [2, 'Mit mérünk a légnyomásmérővel (barométerrel)?', 'a levegő nyomását', ['a csapadék mennyiségét', 'a szél irányát', 'a hőmérsékletet'], 'A légnyomás változása időjárás-változást jelez.'],
  [2, 'Merre fúj a déli szél?', 'dél felől észak felé', ['észak felől dél felé', 'kelet felől nyugat felé', 'nyugat felől kelet felé'], 'A szelet arról nevezzük el, ahonnan fúj.'],
  [3, 'Hogy hívjuk a szürke, egybefüggő felhőréteget, amelyből gyakran tartós eső esik?', 'rétegfelhő', ['gomolyfelhő', 'fátyolfelhő', 'szivárvány'], 'A rétegfelhő beborítja az egész eget.'],
  [3, 'Hogy hívjuk a vékony, magasan úszó, tollszerű felhőket?', 'fátyolfelhő', ['gomolyfelhő', 'rétegfelhő', 'zivatarfelhő'], 'A fátyolfelhők jégkristályokból állnak.'],
  [3, 'Mi az ónos eső?', 'a fagyos talajra hulló, azonnal jéggé fagyó eső', ['meleg nyári eső', 'jégeső', 'hó és eső keveréke nyáron'], 'Ónos esőben nagyon csúszós minden.'],
  [3, 'Milyen mértékegységben adják meg a lehullott csapadék mennyiségét?', 'milliméterben (mm)', ['kilogrammban', 'Celsius-fokban', 'percben'], 'A csapadékmérőben összegyűlt víz magasságát mérik.'],
  [3, 'Mi okozza az évszakok váltakozását?', 'a Föld ferde tengelye, miközben a Nap körül kering', ['a Hold járása', 'a szél iránya', 'a felhők'], 'Nyáron a mi félgömbünk jobban a Nap felé hajlik.'],
  [3, 'Mikor van a téli napforduló, az év legrövidebb nappala?', 'december 21–22. körül', ['június 21. körül', 'március 21. körül', 'szeptember 23. körül'], 'Utána a nappalok újra hosszabbodnak.'],
  [3, 'Mikor van a nyári napforduló, az év leghosszabb nappala?', 'június 21. körül', ['december 21. körül', 'március 21. körül', 'szeptember 23. körül'], 'Utána a nappalok rövidülni kezdenek.'],
  [3, 'Mikor van a tavaszi napéjegyenlőség, amikor a nappal és az éjszaka egyforma hosszú?', 'március 20–21. körül', ['június 21. körül', 'december 21. körül', 'január 1-jén'], 'Ősszel szeptember 22–23. körül van újra napéjegyenlőség.']
], .55);

addFacts('kornyezet-4', 'health', [
  [2, 'Mi okozza a fogszuvasodást?', 'a sok édesség és a rendszertelen fogmosás', ['a sok víz', 'a zöldségek', 'a sok alvás'], 'A cukorból a baktériumok savat termelnek, ez rontja a fogat.'],
  [2, 'Hány percig moss fogat?', 'legalább 2 percig', ['10 másodpercig', 'fél óráig', 'egy óráig'], 'Minden fogat alaposan meg kell mosni, kívül-belül.'],
  [2, 'Miért fontos a rendszeres fogorvosi ellenőrzés?', 'hogy időben észrevegyék a fogak bajait', ['hogy fehérebb legyen a fog', 'hogy ne kelljen fogat mosni', 'hogy gyorsabban nőjön a fog'], 'A kis lyukat könnyebb kezelni, mint a nagyot.'],
  [2, 'Miért fontos a kézmosás?', 'mert lemossa a kórokozókat', ['mert a kéz így melegebb lesz', 'mert így gyorsabban nő a köröm', 'nem fontos'], 'Szappannal, alaposan mossunk kezet.'],
  [2, 'Miért kell bekötni a biztonsági övet az autóban?', 'mert baleset esetén megvéd a súlyos sérüléstől', ['mert kényelmesebb', 'mert így gyorsabban megy az autó', 'csak a sofőrnek kell'], 'Mindenkinek be kell kötnie magát, rövid úton is.'],
  [2, 'Mit vegyél fel, ha sötétben gyalogolsz vagy biciklizel az út mellett?', 'fényvisszaverő mellényt', ['sötét kabátot', 'napszemüveget', 'papucsot'], 'A fényvisszaverő mellény messziről látszik az autók lámpájának fényében.'],
  [2, 'Mit tegyél, ha egy idegen hívna, hogy szállj be az autójába?', 'nem megyek vele, és szólok egy felnőttnek', ['beszállok, ha kedves', 'beszállok, ha cukrot ad', 'megkérdezem, hova megy'], 'Idegennel soha ne menj el, még ha kedves is.'],
  [2, 'Mit tegyél, ha megcsíp egy darázs?', 'szólok egy felnőttnek, és hideg borogatást teszek rá', ['megvakarom', 'nem szólok senkinek', 'bekenem sárral'], 'Ha valaki allergiás, vagy a szájában csípték meg, azonnal orvos kell.'],
  [2, 'Mit tegyél, ha lehorzsolod a térdedet?', 'megtisztítom a sebet, és sebtapaszt teszek rá', ['bekenem földdel', 'nem törődöm vele', 'levakarom a varat'], 'A tiszta seb gyorsabban gyógyul.'],
  [2, 'Mit tegyél, ha valaki rosszul lesz, és nem mozdul?', 'azonnal szólok egy felnőttnek, vagy hívom a 112-t', ['elmegyek onnan', 'megvárom, amíg magához tér', 'lefényképezem'], 'A gyors segítség életet menthet.'],
  [2, 'Mit tegyél, ha tüzet látsz?', 'eltávolodom a tűztől, és szólok egy felnőttnek, vagy hívom a 112-t', ['közelebb megyek megnézni', 'egyedül próbálom eloltani', 'elbújok a szekrényben'], 'Tűz esetén a 105-öt vagy a 112-t hívjuk.'],
  [2, 'Miért fontos az elegendő alvás?', 'mert pihen a test és az agy, és jobban tudunk tanulni', ['mert így kevesebbet kell enni', 'nem fontos', 'mert így gyorsabban nő a hajunk'], 'Egy kisiskolásnak körülbelül 10 óra alvás kell.'],
  [2, 'Melyik ételben van sok fehérje?', 'a tojásban, a húsban és a babban', ['a cukorkában', 'az üdítőben', 'a vízben'], 'A fehérje az izmok építéséhez kell.'],
  [2, 'Melyik ételben van sok rost?', 'a teljes kiőrlésű kenyérben és a zöldségekben', ['a cukorban', 'a vajban', 'az üdítőben'], 'A rost segíti az emésztést.'],
  [2, 'Melyikben van a legtöbb cukor?', 'a szénsavas üdítőben', ['a brokkoliban', 'a vízben', 'a tojásban'], 'Egy pohár üdítőben akár 5 kockacukornyi cukor is lehet.'],
  [2, 'Miért káros a dohányzás?', 'mert árt a tüdőnek és a szívnek', ['mert erősebbek lesznek az izmok', 'nem káros', 'mert jobban lehet tőle aludni'], 'A cigarettafüst a körülöttünk lévőknek is árt.'],
  [2, 'Hogyan előzheted meg a megfázást télen?', 'réteges öltözködéssel, kézmosással, sok gyümölccsel', ['vékony pólóban járok kint', 'nem mosok kezet', 'egész nap a tévé előtt ülök'], 'Az ellenálló szervezet ritkábban betegszik meg.'],
  [2, 'Melyik képernyőhasználati szokás egészséges?', 'időnként szünetet tartok, és mozgok', ['egész nap a képernyőt nézem', 'sötétben, közelről nézem', 'evés közben is játszom'], 'A szemnek és a testnek is kell a pihenés.'],
  [2, 'Mit tegyél, ha valaki az interneten a címedet vagy a jelszavadat kéri?', 'nem adom meg, és szólok a szüleimnek', ['megadom, ha kedves', 'megadom, ha ismerősnek tűnik', 'elküldöm a barátaimnak is'], 'Személyes adatot soha ne adj meg idegennek.'],
  [2, 'Miért kell megmosni a gyümölcsöt evés előtt?', 'hogy lemossuk róla a szennyeződést', ['hogy édesebb legyen', 'hogy nagyobb legyen', 'nem kell megmosni'], 'A gyümölcsön por és vegyszer is lehet.'],
  [3, 'Mi a járvány?', 'amikor egy fertőző betegség rövid idő alatt sok emberre átterjed', ['egy fajta gyógyszer', 'egy védőoltás', 'egy egészséges étel'], 'Járvány idején különösen fontos a kézmosás.'],
  [3, 'Mi a lázcsillapító?', 'olyan gyógyszer, amely csökkenti a lázat', ['egy fajta vitamin', 'egy védőoltás', 'egy hőmérő'], 'Gyógyszert csak felnőtt adhat a gyereknek.'],
  [3, 'Ki írhat fel gyógyszert?', 'az orvos', ['a tanító', 'a postás', 'bárki'], 'A gyógyszertárban a gyógyszerész adja ki a felírt gyógyszert.'],
  [3, 'Melyik orvos vizsgálja a szemet?', 'a szemorvos', ['a fogorvos', 'a fül-orr-gégész', 'az állatorvos'], 'A szemorvos megmondja, kell-e szemüveg.'],
  [3, 'Melyik orvos vizsgálja a fület, az orrot és a torkot?', 'a fül-orr-gégész', ['a szemorvos', 'a fogorvos', 'a bőrgyógyász'], 'A neve is elárulja, mit vizsgál.'],
  [3, 'Miért veszélyes a kullancs?', 'mert betegségeket terjeszthet', ['mert megeszi a növényeket', 'mert harap, mint a kutya', 'nem veszélyes'], 'Erdőjárás után alaposan nézd át a bőrödet.'],
  [3, 'Hogyan terjed a fejtetű?', 'közvetlen érintkezéssel, közös sapkával, fésűvel', ['a vízzel', 'az étellel', 'a levegővel nagy távolságra'], 'Ne használj mások fésűjét és sapkáját.'],
  [3, 'Miért kell alaposan megsütni vagy megfőzni a húst?', 'hogy elpusztuljanak benne a kórokozók', ['hogy hidegebb legyen', 'hogy több vitamin legyen benne', 'nem kell'], 'A nyers hús betegséget okozhat.'],
  [3, 'Melyik vitamin fontos a jó látáshoz, és sok van belőle a sárgarépában?', 'az A-vitamin', ['a C-vitamin', 'a D-vitamin', 'a B-vitamin'], 'A sárgarépában lévő narancssárga anyagból a szervezetünk A-vitamint készít.'],
  [3, 'Mi az allergia?', 'a szervezet túlzott érzékenysége valamire, például virágporra', ['egy csonttörés', 'egy fajta vitamin', 'egy védőoltás'], 'Allergiát okozhat a virágpor, a por vagy egy étel.'],
  [3, 'Mi a parlagfű?', 'gyomnövény, amelynek virágpora sok embernél allergiát okoz', ['gyógytea', 'egy fajta fűszer', 'egy fenyőfa'], 'A parlagfű nyár végén virágzik.'],
  [3, 'Mi a stabil oldalfekvés?', 'az eszméletlen, de lélegző ember biztonságos fektetése', ['egy alvási póz', 'egy tornagyakorlat', 'egy úszásnem'], 'Így nem fullad meg, ha hány.'],
  [3, 'Mi van az elsősegélydobozban?', 'kötszer, sebtapasz, olló és gumikesztyű', ['játékok', 'édességek', 'szerszámok'], 'Az autóban és az iskolában is van elsősegélydoboz.'],
  [3, 'Mit tegyél erős vérzésnél?', 'a sebet tiszta kötszerrel leszorítom, és segítséget hívok', ['nem csinálok semmit', 'lemosom sárral', 'megvárom, hogy magától elálljon'], 'A leszorítás csökkenti a vérzést.'],
  [3, 'Miért nem segít az antibiotikum a náthára?', 'mert a náthát vírus okozza, és a vírusokra az antibiotikum nem hat', ['mert túl erős', 'mert a nátha nem betegség', 'de segít'], 'Az antibiotikum csak a baktériumok ellen hatásos.'],
  [3, 'Mit nevezünk láznak?', 'a szokásosnál magasabb testhőmérsékletet, általában 38 °C fölött', ['a 36 °C-ot', 'a hideg kezet', 'a gyors szívverést'], 'A láz a szervezet védekezése a kórokozók ellen.'],
  [3, 'Mi tartozik az egészséges életmódhoz?', 'változatos étkezés, mozgás, elég alvás és tisztálkodás', ['sok édesség és tévézés', 'kevés alvás', 'csak a sport'], 'Ezek együtt tartanak egészségesen.'],
  [3, 'Mit csinál a gyógyszerész?', 'kiadja és elmagyarázza a gyógyszereket a gyógyszertárban', ['műtétet végez', 'fogat húz', 'állatokat gyógyít'], 'A gyógyszerész megmondja, hogyan kell szedni a gyógyszert.']
], .6);

addFacts('kornyezet-4', 'plant', [
  [1, 'Melyik növény virága sárga, és a magját is megesszük?', 'a napraforgó', ['a pipacs', 'a búzavirág', 'az ibolya'], 'A napraforgó magjából olaj is készül.'],
  [1, 'Milyen színű a pipacs virága?', 'piros', ['kék', 'sárga', 'fehér'], 'A pipacs a búzaföldek szélén nyílik.'],
  [1, 'Milyen színű a búzavirág?', 'kék', ['piros', 'sárga', 'fehér'], 'A búzavirág a nevét onnan kapta, hogy a gabonaföldeken nő.'],
  [1, 'Melyik növény nő a vízben?', 'a tavirózsa', ['a napraforgó', 'a kaktusz', 'a búza'], 'A tavirózsa levele a víz tetején úszik.'],
  [1, 'Melyik növény bírja a sivatagi szárazságot?', 'a kaktusz', ['a tavirózsa', 'a nád', 'a moha'], 'A kaktusz a szárában raktározza a vizet.'],
  [1, 'Melyik gabonanövény?', 'a búza', ['a tulipán', 'az alma', 'az uborka'], 'Gabonanövény a búza, a rozs, az árpa és a kukorica.'],
  [1, 'Mit készítenek a búzából?', 'lisztet, abból kenyeret', ['olajat', 'cukrot', 'teát'], 'A búza magját megőrlik, így lesz liszt.'],
  [1, 'Melyik gyümölcs?', 'a szilva', ['a hagyma', 'a krumpli', 'a káposzta'], 'A szilva fán terem, és ősszel érik.'],
  [1, 'Melyik gyümölcs?', 'a körte', ['a répa', 'a borsó', 'a saláta'], 'A körte gyümölcsfán terem.'],
  [1, 'Melyik gyümölcs?', 'a szőlő', ['a karfiol', 'a retek', 'a hagyma'], 'A szőlő tőkén terem, fürtökben.'],
  [1, 'Melyik zöldség?', 'az uborka', ['a cseresznye', 'a körte', 'a szilva'], 'Az uborkát kertben termesztjük, savanyítani is lehet.'],
  [1, 'Melyik zöldség?', 'a borsó', ['az alma', 'a barack', 'a meggy'], 'A borsó magját esszük.'],
  [1, 'Mikor virágoznak a gyümölcsfák?', 'tavasszal', ['nyáron', 'ősszel', 'télen'], 'Tavasszal virágzanak, nyáron és ősszel érik a termés.'],
  [1, 'Milyen levele van a fenyőnek?', 'tűlevele', ['széles, lapos levele', 'nincs levele', 'szúrós tüskéje a szárán'], 'A fenyő tűlevelei télen is zöldek.'],
  [1, 'Mire van szüksége a cserepes virágnak?', 'rendszeres öntözésre és fényre', ['sötétre és szárazságra', 'semmire', 'csak sóra'], 'Fény és víz nélkül a növény elszárad.'],
  [1, 'Melyik a legmagasabbra növő növény ezek közül?', 'a fa', ['a fű', 'a pipacs', 'a bokor'], 'A fák sok méter magasra is megnőnek.'],
  [1, 'Melyik virágnak illatos a virága, és tüskés a szára?', 'a rózsának', ['a tulipánnak', 'a pipacsnak', 'a hóvirágnak'], 'A rózsa tüskéi védik a növényt.'],
  [1, 'Melyik növény levele csíp, ha hozzáérünk?', 'a csalán', ['a saláta', 'a fű', 'a lóhere'], 'A csalán szőrei csípős anyagot tartalmaznak.'],
  [1, 'Melyik növény másik neve gyermekláncfű?', 'a pitypang', ['a pipacs', 'a kamilla', 'a lóhere'], 'A pitypang szárából láncot fűznek a gyerekek.'],
  [1, 'Mikor fakadnak a rügyek a fákon?', 'tavasszal', ['nyáron', 'ősszel', 'télen'], 'Tavasszal a rügyekből levelek és virágok bomlanak ki.'],
  [2, 'Melyik növény termesztett növény?', 'a kukorica', ['a pipacs', 'a csalán', 'a pitypang'], 'A termesztett növényt az ember veti el és gondozza.'],
  [2, 'Melyik lombhullató fa?', 'a tölgy', ['a lucfenyő', 'az erdeifenyő', 'a tiszafa'], 'A lombhullató fák ősszel elhullajtják a leveleiket.'],
  [2, 'Melyik gyógynövény teáját isszák köhögéskor?', 'a kakukkfűét', ['a pipacsét', 'a nadragulyáét', 'a gyöngyvirágét'], 'A kakukkfű tea segít felköhögni a váladékot.'],
  [2, 'Melyik növény mérgező?', 'a gyöngyvirág', ['a kamilla', 'a menta', 'a hárs'], 'Szép, illatos virág, de minden része mérgező.'],
  [2, 'Hogyan terjed a bojtorján termése?', 'horgaival beleakad az állatok szőrébe', ['a víz viszi', 'a szél pörgetve viszi', 'magától szétpattan'], 'Így jut messzire a növény magja.'],
  [2, 'Hogyan terjed a cseresznye magja?', 'a madarak megeszik a termést, és máshol hullatják el a magot', ['a szél repíti', 'a víz sodorja', 'a földben kúszik'], 'A madarak így segítik a fák terjedését.'],
  [2, 'Hogyan terjed a juhar termése?', 'a szél pörgetve viszi el', ['az állatok szőrébe akad', 'a víz sodorja', 'magától elgurul'], 'A juhar termésének szárnya van, mint egy propellernek.'],
  [2, 'Mi a virágpor?', 'a virág porzójában keletkező apró szemcsék', ['a levél pora', 'a föld pora', 'a gyökér nedve'], 'A virágport a rovarok viszik el egyik virágról a másikra.'],
  [2, 'Mi a csírázás?', 'amikor a magból kibújik az új kis növény', ['amikor a fa lehullatja a leveleit', 'amikor a virág elhervad', 'amikor a termés megérik'], 'A csírázáshoz víz, levegő és meleg kell.'],
  [2, 'Melyik növénynek a gumóját esszük?', 'a burgonyának (krumplinak)', ['az almának', 'a salátának', 'a borsónak'], 'A burgonya gumója a föld alatt fejlődik.'],
  [2, 'Mi a moha?', 'apró, nedves helyen élő zöld növény, amelynek nincs virága', ['egy fajta gomba', 'egy fa', 'egy rovar'], 'A moha párnaszerűen borítja a köveket és a fák tövét.'],
  [2, 'Mi a páfrány?', 'virág nélküli, árnyas erdőben élő növény', ['egy gyümölcsfa', 'egy vízi virág', 'egy gabonanövény'], 'A páfrány spórákkal szaporodik.'],
  [2, 'Melyik növény örökzöld?', 'a borostyán', ['a tölgy', 'a bükk', 'az akác'], 'A borostyán télen is zöld, a falakra is felkúszik.'],
  [2, 'Melyik fa kérge fehér?', 'a nyírfáé', ['a tölgyé', 'a fenyőé', 'a diófáé'], 'A nyírfa fehér kérgén fekete foltok vannak.'],
  [2, 'Melyik fa virágából gyűjtik a méhek az akácmézet?', 'az akácéból', ['a fenyőéből', 'a tölgyéből', 'a bükkéből'], 'Az akácméz világos és nagyon kedvelt.'],
  [2, 'Melyik fa virágából készül a hárstea?', 'a hársfáéból', ['az akácéból', 'a tölgyéből', 'a fenyőéből'], 'A hársfa nyár elején virágzik, nagyon illatos.'],
  [2, 'Melyik növényből készül nálunk a cukor?', 'a cukorrépából', ['a burgonyából', 'a búzából', 'a napraforgóból'], 'A cukorrépa gyökeréből vonják ki a cukrot.'],
  [2, 'Mi a gyom?', 'a termesztett növények között nem kívánt, vadon nőtt növény', ['egy gyümölcsfa', 'egy gyógynövény', 'egy virágfajta a vázában'], 'A gyomot kigyomláljuk a kertből.']
], .6);

addFacts('kornyezet-4', 'state', [
  [2, 'Mi a fagyás?', 'amikor a folyadék szilárddá válik', ['amikor a szilárd anyag folyékonnyá válik', 'amikor a folyadék gőzzé válik', 'amikor a gőz vízzé válik'], 'A víz 0 °C-on fagy meg.'],
  [2, 'Mi az olvadás?', 'amikor a szilárd anyag folyékonnyá válik', ['amikor a folyadék szilárddá válik', 'amikor a folyadék gőzzé válik', 'amikor a gőz vízzé válik'], 'A jég 0 °C fölött elolvad.'],
  [2, 'Mi a lecsapódás?', 'amikor a gőz lehűl, és vízcseppekké válik', ['amikor a víz megfagy', 'amikor a jég elolvad', 'amikor a víz forr'], 'Így párásodik be a hideg ablak.'],
  [2, 'Melyik folyamatban lesz a jégből víz?', 'olvadás', ['fagyás', 'párolgás', 'lecsapódás'], 'Melegben a jég elolvad.'],
  [2, 'Melyik folyamatban lesz a vízből jég?', 'fagyás', ['olvadás', 'párolgás', 'forrás'], 'Hidegben a víz megfagy.'],
  [2, 'Melyik folyamatban lesz a vízgőzből víz?', 'lecsapódás', ['fagyás', 'olvadás', 'párolgás'], 'A gőz a hideg felületen vízcseppekké válik.'],
  [2, 'Miért párásodik be a szemüveg, ha hidegről meleg szobába lépünk?', 'mert a szoba levegőjének vízgőze lecsapódik a hideg üvegen', ['mert a szemüveg megolvad', 'mert a szemüveg megfagy', 'mert a szemünk könnyezik'], 'A hideg üveg lehűti a meleg, párás levegőt.'],
  [2, 'Miért nem szabad vízzel teli üveget a mélyhűtőbe tenni?', 'mert a víz megfagyva kitágul, és szétrepesztheti az üveget', ['mert a víz elpárolog', 'mert a víz megmelegszik', 'mert az üveg megolvad'], 'A jég több helyet foglal el, mint ugyanannyi víz.'],
  [2, 'Mi történik a vajjal a meleg serpenyőben?', 'megolvad', ['megfagy', 'elpárolog', 'kemény lesz'], 'A vaj melegben folyékonnyá válik.'],
  [2, 'Mi történik a csokoládéval a tűző napon?', 'megolvad', ['megfagy', 'keményebb lesz', 'gőzzé válik'], 'A csokoládé már a kezünk melegétől is olvadni kezd.'],
  [2, 'Mi történik a gyertya viaszával, amikor ég a gyertya?', 'a láng körül megolvad', ['megfagy', 'vízzé válik', 'semmi'], 'Ha elfújjuk a gyertyát, a viasz újra megszilárdul.'],
  [2, 'Mikor párolog gyorsabban a víz?', 'ha meleg van, és fúj a szél', ['ha hideg van, és szélcsend', 'ha sötét van', 'soha nem párolog'], 'Ezért szárad meg gyorsan a ruha a szeles, napos időben.'],
  [2, 'Melyik anyag NEM szilárd szobahőmérsékleten?', 'a tej', ['a kő', 'a vas', 'a fa'], 'A tej folyékony.'],
  [2, 'Melyik anyag NEM folyékony szobahőmérsékleten?', 'a só', ['a víz', 'az olaj', 'a tej'], 'A só szilárd, apró kristályokból áll.'],
  [2, 'Hány halmazállapotot tanultunk?', 'hármat: szilárd, folyékony, légnemű', ['kettőt: kemény és puha', 'négyet: hideg, meleg, kemény, puha', 'egyet'], 'Szilárd, folyékony, légnemű.'],
  [2, 'Milyen halmazállapotú az az anyag, amely kitölti az egész szobát?', 'légnemű', ['szilárd', 'folyékony', 'egyik sem'], 'A légnemű anyagok kitöltik a rendelkezésükre álló teret.'],
  [2, 'Mi tölti ki a felfújt lufit?', 'levegő, vagyis légnemű anyag', ['víz', 'homok', 'semmi'], 'A levegő láthatatlan, de helyet foglal el.'],
  [2, 'Kinyitunk egy parfümös üveget a szoba sarkában. Mi történik egy idő múlva?', 'az egész szobában érezni az illatát', ['csak az üveg mellett érezni', 'az illat lehull a földre', 'semmi'], 'A légnemű anyagok szétterjednek a térben.'],
  [2, 'Miért úszik a jég a vízen?', 'mert a jég könnyebb, mint ugyanannyi víz', ['mert a jég melegebb', 'mert a jég kemény', 'nem úszik, elsüllyed'], 'Ezért fagynak be a tavak felülről.'],
  [2, 'Mi történik a víz térfogatával, amikor megfagy?', 'megnő', ['csökken', 'nem változik', 'eltűnik'], 'A jég több helyet foglal el, ezért repedhet szét a cső fagyban.'],
  [2, 'Melyik légnemű anyag buborékol a szódavízben?', 'a szén-dioxid', ['az oxigén', 'a vízgőz', 'a füst'], 'A szódavízbe szén-dioxidot nyomnak.']
], .55);

addFacts('kornyezet-4', 'habitat', [
  [3, 'Mi a tápláléklánc?', 'élőlények sora, amelyben mindegyik a következő tápláléka', ['egy állat nyakörve', 'egy erdei ösvény', 'a növények sora a kertben'], 'Például: fű → nyúl → róka.'],
  [3, 'Melyik ragadozó madár vadászik egerekre a mező fölött?', 'az egerészölyv', ['a galamb', 'a fecske', 'a veréb'], 'Az egerészölyv sokat köröz a mezők felett.'],
  [3, 'Melyik erdei állat gyűjt télire makkot és diót?', 'a mókus', ['a róka', 'a farkas', 'a harkály'], 'A mókus elrejti a makkot, és télen megkeresi.'],
  [3, 'Melyik állat alszik téli álmot?', 'a sün', ['az őz', 'a róka', 'a vaddisznó'], 'Téli álmot alszik a sün, a medve, az ürge és a denevér is.'],
  [3, 'Melyik madár költözik el ősszel melegebb vidékre?', 'a fecske', ['a veréb', 'a széncinege', 'a szarka'], 'A fecske és a gólya Afrikában telel.'],
  [3, 'Melyik madár marad télen is nálunk?', 'a széncinege', ['a fecske', 'a gólya', 'a kakukk'], 'A cinegék télen szívesen jönnek a madáretetőre.'],
  [3, 'Mivel segíthetünk télen a madaraknak?', 'madáretetővel és napraforgómaggal', ['kenyérhéjjal és sós étellel', 'semmivel', 'azzal, hogy elzavarjuk őket'], 'Sós ételt és penészes kenyeret ne adjunk a madaraknak.'],
  [3, 'Melyik az erdő legmagasabb szintje?', 'a lombkoronaszint', ['a cserjeszint', 'a gyepszint', 'a mohaszint'], 'Lentről felfelé: mohaszint, gyepszint, cserjeszint, lombkoronaszint.'],
  [3, 'Melyik erdei szinthez tartozik a mogyoróbokor?', 'a cserjeszinthez', ['a lombkoronaszinthez', 'a gyepszinthez', 'a mohaszinthez'], 'A cserjék a fák alatt, de a fű fölött nőnek.'],
  [3, 'Mi az avar?', 'a lehullott, korhadó levelek rétege az erdő talaján', ['a fák kérge', 'egy erdei állat', 'egy gombafajta'], 'Az avarban sok apró élőlény él.'],
  [3, 'Mi az odú?', 'a fa törzsében lévő üreg, ahol állatok laknak', ['egy madárfészek a földön', 'egy barlang', 'egy hangyaboly'], 'Odúban lakik például a harkály és a bagoly.'],
  [3, 'Melyik vízparti fa vesszőjéből fonnak kosarat?', 'a fűzfáéból', ['a tölgyéből', 'a fenyőéből', 'a bükkéből'], 'A fűzfa hajlékony vesszeje könnyen fonható.'],
  [3, 'Mivel táplálkozik a gólya?', 'békával, hallal, rovarokkal és egérrel', ['csak fűvel', 'gyümölccsel', 'magvakkal'], 'A gólya a réteken és a vizes helyeken vadászik.'],
  [3, 'Melyik állat kártevő a szántóföldön?', 'a mezei pocok', ['a méh', 'a katica', 'a giliszta'], 'A mezei pocok megrágja a növények gyökerét és termését.'],
  [3, 'Miért hasznos a giliszta a talajnak?', 'lazítja és termékenyíti a talajt', ['megeszi a növények gyökerét', 'kiszárítja a földet', 'nem hasznos'], 'A giliszta járatain át a víz és a levegő is a talajba jut.'],
  [3, 'Hogyan védekezik a sün a ragadozó ellen?', 'összegömbölyödik, és kimereszti a tüskéit', ['elrepül', 'elbújik a vízben', 'mérget fúj'], 'A tüskés gombócot nehéz megtámadni.'],
  [3, 'Mit tesz a gyík, ha megfogják a farkát?', 'ledobja a farkát, amely később visszanő', ['harap, mint a kígyó', 'mérget fúj', 'elrepül'], 'A ledobott farok még mozog, így eltereli a ragadozó figyelmét.'],
  [3, 'Melyik halunk ragadozó?', 'a csuka', ['a ponty', 'az amur', 'a keszeg'], 'A csuka más halakat és békákat eszik.'],
  [3, 'Melyik állat készít odút a fa törzsébe?', 'a harkály', ['a fecske', 'a gólya', 'a pacsirta'], 'A harkály erős csőrével vájja ki az odút.'],
  [3, 'Melyik vízinövény gyökerezik a meder alján, és levele a víz tetején úszik?', 'a tavirózsa', ['a nád', 'a fűzfa', 'a moha'], 'A tavirózsa levelén a béka is megpihenhet.']
], .5);

addFacts('kornyezet-4', 'hidak', [
  [1, 'Ki kezdeményezte a Lánchíd megépítését?', 'gróf Széchenyi István', ['Kossuth Lajos', 'Petőfi Sándor', 'Deák Ferenc'], 'Széchenyi Istvánt „a legnagyobb magyarnak” is nevezik.'],
  [1, 'Kiről kapta a nevét az Erzsébet híd?', 'Erzsébet királynéról, Sisiről', ['Szent Erzsébetről', 'egy hajóról', 'egy utcáról'], 'Erzsébet királyné nagyon szerette Magyarországot.'],
  [1, 'Milyen madarak szobrai díszítik a Szabadság híd tetejét?', 'turulmadarak', ['sasok', 'galambok', 'gólyák'], 'A turul a magyar mondák madara.'],
  [1, 'Melyik hegy lábánál van az Erzsébet híd budai hídfője?', 'a Gellért-hegy', ['a János-hegy', 'a Kékes', 'a Rózsadomb'], 'A Gellért-hegy tetején a Citadella és a Szabadság-szobor áll.'],
  [1, 'Melyik híd van a legészakabbra Budapesten?', 'a Megyeri híd', ['a Margit híd', 'a Lánchíd', 'a Rákóczi híd'], 'A Megyeri híd az M0-s autóút hídja.'],
  [1, 'Melyik pesti térre vezet a Szabadság híd?', 'a Fővám térre, a Nagyvásárcsarnokhoz', ['a Hősök terére', 'a Deák térre', 'a Széll Kálmán térre'], 'A Nagyvásárcsarnok a híd pesti lábánál áll.'],
  [1, 'Melyik hidat nevezték el egy híres költőről?', 'a Petőfi hidat', ['az Erzsébet hidat', 'a Margit hidat', 'a Szabadság hidat'], 'Petőfi Sándor a Nemzeti dal költője.'],
  [1, 'Melyik híd van a Lánchíd és a Szabadság híd között?', 'az Erzsébet híd', ['a Margit híd', 'a Petőfi híd', 'az Árpád híd'], 'Északról délre: Margit híd, Lánchíd, Erzsébet híd, Szabadság híd, Petőfi híd, Rákóczi híd.'],
  [1, 'Melyik budai térre érkezik a Lánchíd, ahonnan a Sikló indul a várba?', 'a Clark Ádám térre', ['a Moszkva térre', 'a Batthyány térre', 'a Móricz Zsigmond körtérre'], 'Clark Ádám skót mérnök vezette a Lánchíd építését.']
], .5);

addFacts('kornyezet-4', 'terkepolv', [
  [1, 'Milyen színnel jelöli a domborzati térkép az alföldet (síkságot)?', 'zölddel', ['barnával', 'kékkel', 'pirossal'], 'Zöld a síkság, sárga a dombság, barna a hegység.'],
  [1, 'Milyen színnel jelöli a domborzati térkép a hegységeket?', 'barnával', ['zölddel', 'kékkel', 'sárgával'], 'Minél sötétebb a barna, annál magasabb a hegy.'],
  [1, 'Milyen színnel jelöli a domborzati térkép a dombságokat?', 'sárgával (világosbarnával)', ['zölddel', 'kékkel', 'sötétbarnával'], 'Zöld a síkság, sárga a dombság, barna a hegység.'],
  [1, 'Mit jelöl a kék szín a térképen?', 'a vizeket', ['a hegyeket', 'a síkságokat', 'a városokat'], 'Kék a folyó, a tó és a tenger.'],
  [1, 'Mit ábrázol a térkép?', 'a tájat felülről nézve, kicsinyítve', ['a tájat oldalról nézve', 'a tájat életnagyságban', 'egy festményt'], 'A térkép a valóság kicsinyített, felülnézeti képe.'],
  [1, 'Honnan nézzük a tájat a térképen?', 'felülről', ['oldalról', 'alulról', 'belülről'], 'A térkép felülnézeti rajz, mint amit egy madár lát.'],
  [1, 'Mi a jelmagyarázat?', 'a térképjelek magyarázata', ['a térkép címe', 'a térkép kerete', 'egy iránytű'], 'A jelmagyarázat általában a térkép sarkában van.'],
  [1, 'Mi a földgömb?', 'a Föld kicsinyített, gömb alakú mása', ['egy labda', 'egy térkép a városról', 'egy iránytű'], 'A földgömbön látjuk a kontinenseket és az óceánokat.'],
  [1, 'Mi az atlasz?', 'térképeket tartalmazó könyv', ['egy szótár', 'egy mesekönyv', 'egy naptár'], 'Az iskolai atlaszban sokféle térkép van.'],
  [1, 'Melyik térkép mutatja egy város utcáit?', 'a várostérkép', ['a domborzati térkép', 'a világtérkép', 'a földgömb'], 'A várostérképen megtalálod az utcák nevét.'],
  [1, 'Melyik térkép mutatja az egész Földet?', 'a világtérkép', ['a várostérkép', 'az alaprajz', 'a turistatérkép'], 'A világtérképen minden kontinens rajta van.'],
  [1, 'Mire jó a térkép?', 'hogy eligazodjunk, és megtaláljuk az utat', ['hogy megmérjük a hőmérsékletet', 'hogy megtudjuk az időt', 'hogy főzzünk belőle'], 'A térkép segít tájékozódni.'],
  [1, 'Kik készítik a térképeket?', 'a térképészek', ['a meteorológusok', 'a csillagászok', 'a postások'], 'A térképészek felmérik és lerajzolják a tájat.'],
  [2, 'Melyik ábrázolja pontosabban a Föld egészét: a földgömb vagy a síkra rajzolt világtérkép?', 'a földgömb', ['a síkra rajzolt világtérkép', 'egyformán pontosak', 'egyik sem'], 'A gömb alakú Földet síkban nem lehet torzítás nélkül lerajzolni.'],
  [2, 'Hogy hívjuk a térkép alján lévő beosztott vonalat, amellyel távolságot mérünk?', 'aránymérték (vonalas mérték)', ['jelmagyarázat', 'szélrózsa', 'fokhálózat'], 'Az aránymértékről leolvasható, hány km a valóságban egy szakasz.'],
  [2, 'Mit jelent a hegycsúcs mellé írt szám a térképen?', 'a csúcs tengerszint feletti magasságát méterben', ['a csúcs nevét', 'a turisták számát', 'a hőmérsékletet'], 'A Kékes mellett például 1014 áll.'],
  [2, 'Honnan mérjük a hegyek magasságát?', 'a tengerszinttől', ['a hegy aljától', 'a legközelebbi folyótól', 'a város főterétől'], 'Ezt hívjuk tengerszint feletti magasságnak.'],
  [2, 'Mire jó a GPS?', 'megmutatja, hol vagyunk a Földön', ['megméri a hőmérsékletet', 'megmondja, milyen idő lesz', 'megméri a tömeget'], 'A GPS műholdak jelei alapján határozza meg a helyünket.'],
  [3, 'Mit jelent az 1:100 000 méretarány?', 'a térképen 1 cm a valóságban 1 km', ['a térképen 1 cm a valóságban 100 km', 'a térképen 1 cm a valóságban 1 m', 'a térkép 100 000 cm hosszú'], '100 000 cm = 1000 m = 1 km.'],
  [3, 'Mit jelent az 1:10 000 méretarány?', 'a térképen 1 cm a valóságban 100 m', ['a térképen 1 cm a valóságban 10 km', 'a térképen 1 cm a valóságban 1 km', 'a térképen 1 cm a valóságban 10 m'], '10 000 cm = 100 m.'],
  [3, 'Ugyanakkora lapon melyik térkép mutat nagyobb területet?', 'az 1:1 000 000 méretarányú', ['az 1:10 000 méretarányú', 'egyforma nagyot mutatnak', 'nem lehet tudni'], 'Minél nagyobb a második szám, annál jobban kicsinyít a térkép.'],
  [3, 'Mi a szintvonal?', 'az azonos magasságú pontokat összekötő vonal', ['a folyó vonala', 'az országhatár', 'a vasútvonal'], 'Ahol sűrűn vannak a szintvonalak, ott meredek a lejtő.']
], .55);

/* ---------- more riddles for "Ki vagyok én?" (categories as in kornyezet-4.js) ---------- */
RIDDLES.push(
  ['állat', ['Ragadozó emlős vagyok, az erdő szélén élek.', 'Vörös a bundám, és hosszú, bozontos a farkam.', 'A mesékben ravasznak tartanak.', 'Egereket és nyulakat vadászom.'], 'róka', ['farkas', 'borz', 'mókus']],
  ['állat', ['Háziállat vagyok, szeretek a napon lustálkodni.', 'Szeretem a tejet, és ha jól érzem magam, dorombolok.', 'Egeret fogok.', 'Nyávogok.'], 'macska', ['kutya', 'nyúl', 'egér']],
  ['állat', ['Szárnyas háziállat vagyok, az udvarban kapirgálok.', 'Magokat és kukacokat eszem.', 'Tojást tojok.', 'Kotkodácsolok.'], 'tyúk', ['kacsa', 'liba', 'pulyka']],
  ['állat', ['Rovar vagyok, színes a szárnyam.', 'Hernyóból bábozódtam be.', 'Virágról virágra szállok.', 'Hosszú, pödrött szívókámmal nektárt szívok.'], 'lepke', ['méh', 'katica', 'szitakötő']],
  ['állat', ['Madár vagyok, fekete-fehér a tollam.', 'Hosszú a farkam.', 'A mesék szerint szeretem a csillogó tárgyakat.', 'Hangosan cserregek.'], 'szarka', ['holló', 'fecske', 'gólya']],
  ['állat', ['Emlős vagyok, hosszú a fülem.', 'Gyorsan futok, és nagyokat ugrom.', 'Füvet, lucernát és répát eszem.', 'Húsvétkor a mesékben én hozom a tojást.'], 'nyúl', ['mókus', 'őz', 'egér']],
  ['állat', ['Patás emlős vagyok, az erdőben élek.', 'A hímnek nagy, ágas agancsa van.', 'Az agancsomat minden évben elhullajtom.', 'Ősszel messzire hallatszik a bőgésem.'], 'szarvas', ['őz', 'vaddisznó', 'muflon']],
  ['állat', ['Kétéltű vagyok, de nem vagyok béka.', 'Fekete bőrömön sárga foltok vannak.', 'Nedves, árnyas erdőkben élek.', 'Eső után gyakran előbújok.'], 'foltos szalamandra', ['gyík', 'béka', 'csiga']],
  ['állat', ['Hüllő vagyok, szeretek napozni.', 'Négy lábam van, és hosszú a farkam.', 'Ha megfognak, ledobom a farkamat.', 'Villámgyorsan elszaladok a kövek közé.'], 'gyík', ['kígyó', 'béka', 'teknős']],
  ['állat', ['Emlős vagyok, de kiválóan úszom.', 'Úszóhártyás a lábam, sűrű a bundám.', 'Halat fogok.', 'A folyó partjába vájom a lakásomat.'], 'vidra', ['róka', 'kacsa', 'ponty']],
  ['állat', ['Madár vagyok, tavasszal érkezem meg hozzánk.', 'Az eresz alá sárból építek fészket.', 'Villás a farkam.', 'Repülés közben kapom el a szúnyogokat.'], 'fecske', ['gólya', 'veréb', 'cinege']],
  ['növény', ['Fa vagyok, fehér a kérgem.', 'Kérgemen fekete foltok vannak.', 'Vékony ágaim lecsüngenek.', 'Vesszőimből régen seprűt kötöttek.'], 'nyírfa', ['fűzfa', 'bükkfa', 'tölgyfa']],
  ['növény', ['Örökzöld fa vagyok.', 'Tűleveleim vannak.', 'Termésem a toboz.', 'Karácsonykor feldíszítenek.'], 'fenyő', ['tölgy', 'bükk', 'akác']],
  ['növény', ['Gyümölcsfa vagyok, tavasszal fehéren virágzom.', 'Termésem kicsi, kerek és piros.', 'Hosszú szárú termésem nyár elején érik.', 'Párosával is lógok, fülbevalónak is szokták akasztani.'], 'cseresznye', ['alma', 'körte', 'szilva']],
  ['növény', ['Zöldség vagyok, a föld alatt növök.', 'Narancssárga vagyok.', 'A zöld levelem kilóg a földből.', 'A nyuszik is szeretnek.'], 'sárgarépa', ['retek', 'krumpli', 'cékla']],
  ['növény', ['Gabonanövény vagyok.', 'Magasra nő a szárom.', 'A csövemen sárga szemek vannak.', 'Pattogatni is lehet a szemeimet.'], 'kukorica', ['búza', 'árpa', 'rozs']],
  ['növény', ['Virág vagyok, kora tavasszal nyílok.', 'Fehér, lehajló fejecském van.', 'Néha még hó is van, amikor kibújok.', 'A nevemben is benne van a hó.'], 'hóvirág', ['tulipán', 'ibolya', 'gyöngyvirág']],
  ['növény', ['Gyógynövény vagyok, a mezőn és az út szélén növök.', 'Fehér szirmaim és sárga közepem van.', 'A teámat hasfájásra isszák.', 'Kellemes, jellegzetes illatom van.'], 'kamilla', ['pipacs', 'menta', 'pitypang']],
  ['test', ['A szádban vagyok.', 'Kemény és fehér vagyok.', 'Velem rágod meg az ételt.', 'Naponta legalább kétszer megmosnak.'], 'fog', ['nyelv', 'ajak', 'íny']],
  ['test', ['A fejedben lakom.', 'A koponyád véd.', 'Velem gondolkodsz és emlékszel.', 'Én irányítom az egész testedet.'], 'agy', ['szív', 'tüdő', 'gyomor']],
  ['test', ['A hasadban vagyok.', 'Zsák alakú szerv vagyok.', 'Ide jut az étel a nyelőcsövön át.', 'Ha üres vagyok, korgok.'], 'gyomor', ['szív', 'tüdő', 'máj']],
  ['test', ['A szádban vagyok, de nem vagyok fog.', 'Velem ízlelsz.', 'Segítek beszélni.', 'Ki is tudod nyújtani.'], 'nyelv', ['fog', 'orr', 'ajak']],
  ['test', ['Az arcod közepén vagyok.', 'Két lyuk van rajtam.', 'Velem szagolsz.', 'Ha megfázol, folyok.'], 'orr', ['fül', 'száj', 'szem']],
  ['test', ['A bőröd alatt vagyok, az egész testedben.', 'Összehúzódom és elernyedek.', 'Én mozgatom a csontjaidat.', 'Ha edzel, erősebb leszek.'], 'izom', ['csont', 'ér', 'ideg']],
  ['jelenség', ['Nyári zivatarban hullok az égből.', 'Kemény vagyok, mint a kő.', 'Kis golyó alakú jég vagyok.', 'Elverhetem a termést.'], 'jégeső', ['hó', 'eső', 'dér']],
  ['jelenség', ['Az éjszakai égen látsz.', 'Hol kerek vagyok, hol sarló alakú.', 'A Föld körül keringek.', 'A Nap fényét verem vissza.'], 'Hold', ['Nap', 'csillag', 'felhő']],
  ['jelenség', ['Reggel látsz a fűszálakon.', 'Apró vízcsepp vagyok.', 'Hűvös hajnalon csapódom ki a levegőből.', 'Ha fagy van, dér lesz belőlem.'], 'harmat', ['dér', 'eső', 'köd']],
  ['jelenség', ['A föld közelében lebegek.', 'Szürke vagyok, alig látni miattam.', 'Ősszel gyakran megjelenek.', 'Apró vízcseppekből állok.'], 'köd', ['felhő', 'füst', 'harmat']],
  ['jelenség', ['Fényes, cikázó csík vagyok az égen.', 'Zivatarban jelenek meg.', 'Utánam mennydörgés hallatszik.', 'Elektromos szikra vagyok.'], 'villám', ['szivárvány', 'napfény', 'hullócsillag']]
);

/* Környezet 3: more content for the thin topics. Each row: [level, question, answer, wrong answers, hint]. */

/* A víz */
WATER3.push(
  [2, 'Hol párolog el gyorsabban a pocsolya?', 'napos, szeles helyen', ['árnyékban, szélcsendben', 'egy hideg pincében', 'éjszaka a hidegben'], 'A meleg és a szél gyorsítja a párolgást.'],
  [2, 'Mi a csapadék?', 'a felhőből lehulló víz: eső, hó, jégeső', ['a folyó vize', 'a tenger hulláma', 'a forrás vize'], 'A felhőben a cseppek összeállnak, és ha elég nehezek, lehullanak.'],
  [2, 'Melyik csapadék?', 'a hó', ['a szél', 'a villám', 'a szivárvány'], 'Csapadék az eső, a hó, a jégeső, de a harmat és a dér is.'],
  [2, 'Mi a jégeső?', 'a felhőből hulló jégdarabok', ['a befagyott tó', 'a jégcsap', 'a hóember'], 'Nyári zivatarban is eshet: a felhő magasában a cseppek megfagynak.'],
  [2, 'Mi a harmat?', 'a hajnalra a fűszálakon lecsapódott vízcseppek', ['a reggeli eső', 'a jég olvadéka', 'a fák nedve'], 'Éjszaka lehűl a talaj, és a levegő párája a hideg fűre csapódik le.'],
  [2, 'Mi a dér?', 'a fagyos éjszaka után a növényekre rakódott jégkristályok', ['a nyári zápor', 'a meleg pára', 'a hó olvadéka'], 'Ha fagypont alá hűl a felszín, a pára jégkristályként rakódik le.'],
  [2, 'Mi a köd?', 'a talaj közelében lebegő apró vízcseppek, mintha a felhő a földre szállt volna', ['füst', 'por', 'hó'], 'Ködben nehéz messzire látni, ezért autóban ilyenkor ködlámpát kapcsolnak.'],
  [2, 'Honnan kapják a vizet a folyók?', 'a csapadékból, a forrásokból és a hóolvadásból', ['a tengerből folyik beléjük', 'a gyárakból', 'a sivatagból'], 'A patakok egyesülnek, folyóvá válnak.'],
  [2, 'Hová folyik végül a legtöbb folyó vize?', 'a tengerbe', ['a felhőkbe', 'vissza a forráshoz', 'a sivatagba'], 'A Duna például a Fekete-tengerbe ömlik.'],
  [2, 'Mi a forrás?', 'ahol a föld alatti víz a felszínre tör', ['a folyó torkolata', 'egy mesterséges tó', 'a tenger hulláma'], 'A forrásból patak indulhat.'],
  [3, 'Miért úszik a jég a víz tetején?', 'mert a jég könnyebb, mint ugyanannyi víz', ['mert a jég meleg', 'mert a víz taszítja a jeget', 'mert a jég mindig mozog'], 'Fagyáskor a víz kitágul, ezért egy pohárnyi jég könnyebb, mint egy pohárnyi víz.'],
  [3, 'Miért repedhet szét a vízzel teli üveg a fagyban?', 'mert a víz fagyáskor kitágul', ['mert a jég összehúzódik', 'mert az üveg megolvad', 'mert a víz elpárolog'], 'A jég több helyet foglal, mint a víz, amiből lett.'],
  [3, 'Miért élik túl a halak a telet a befagyott tóban?', 'mert a jég csak a tó tetején képződik, alatta víz marad', ['mert a halak melegek', 'mert a halak elköltöznek', 'mert a halak is megfagynak, majd tavasszal felolvadnak'], 'A jégréteg alatt a tó mélyén nem fagy meg a víz.'],
  [3, 'Milyen víz az ivóvíz?', 'tiszta, egészségre ártalmatlan víz', ['bármilyen víz', 'a tengervíz', 'a pocsolya vize'], 'A vízművek ellenőrzik, hogy a csapvíz iható legyen.'],
  [3, 'Mit csinál a szennyvíztisztító telep?', 'megtisztítja a használt vizet, mielőtt visszaengedik a folyóba', ['vizet gyárt', 'befagyasztja a vizet', 'sót tesz a vízbe'], 'A tisztítás nélkül a szennyvíz megmérgezné a folyók élővilágát.'],
  [3, 'Mi szennyezi a vizeket?', 'a vízbe öntött vegyszer és a szemét', ['a halak', 'a vízinövények', 'a kavicsok'], 'Olajat, festéket, gyógyszert soha ne öntsünk a lefolyóba.'],
  [3, 'Melyik Magyarország legnagyobb tava?', 'a Balaton', ['a Velencei-tó', 'a Tisza-tó', 'a Hévízi-tó'], 'A Balaton Közép-Európa legnagyobb tava.'],
  [3, 'Hogyan lesz a felhőből eső?', 'a felhő apró cseppjei összeállnak, és nehézzé válnak', ['a szél kirázza a felhőből', 'a Nap kiszívja a felhőből', 'a felhő elolvad'], 'A nagy, nehéz cseppek már nem tudnak lebegni, lehullanak.'],
  [3, 'Mi a termálvíz?', 'a föld mélyéből feltörő meleg víz', ['a hűtőben tartott víz', 'a tengervíz', 'a hólé'], 'Magyarország gazdag termálvízben. Termálfürdők: Hévíz, Bük, Hajdúszoboszló.'],
  [3, 'Mi a gyógyvíz?', 'olyan termálvíz, amelynek ásványai jót tesznek az egészségnek', ['a csapvíz', 'a tengervíz', 'az esővíz'], 'A gyógyvizekben sokféle ásványi anyag van oldva.'],
  [3, 'Melyik tavunk vize meleg még télen is, mert meleg forrás táplálja?', 'a Hévízi-tó', ['a Balaton', 'a Velencei-tó', 'a Tisza-tó'], 'A Hévízi-tó a világ egyik legnagyobb természetes termáltava.'],
  [3, 'A Föld vizének körülbelül mekkora része sós víz?', 'kb. 97%', ['kb. 3%', 'kb. 50%', 'kb. 10%'], 'A Föld vizének legnagyobb része a sós tengerekben és óceánokban van.']);

/* A különleges víz: keverékek, oldatok, változások.
   The two level-3 rows about getting salt back and filtering sand are also in more.js, so they leave this list. */
for (const q of ['Hogyan kaphatod vissza a sót a sós vízből?', 'Hogyan választhatod szét a homokot és a vizet?']) { const i = MIX.findIndex(f => f[1] === q); if (i >= 0) MIX.splice(i, 1); }
MIX.push(
  [1, 'Milyen ízű lesz a víz, ha sót oldunk fel benne?', 'sós', ['édes', 'savanyú', 'keserű'], 'A só eltűnik a vízben, de az íze megmarad.'],
  [1, 'Melyik oldódik fel a vízben?', 'a cukor', ['a homok', 'a kavics', 'az olaj'], 'A cukor és a só oldódik, a homok és a kavics leülepszik, az olaj a víz tetején marad.'],
  [1, 'Melyiket NEM tudjuk vízben feloldani?', 'a kavicsot', ['a sót', 'a cukrot', 'a szörpöt'], 'A kavics leül a pohár aljára, bármeddig keverjük.'],
  [1, 'Milyen lesz a víz, ha szörpöt keverünk bele?', 'színes és édes', ['sós és átlátszó', 'kemény', 'jéghideg'], 'A szörp elkeveredik a vízzel.'],
  [1, 'Milyen víz folyik a Dunában?', 'édesvíz', ['sós víz', 'tengervíz', 'szódavíz'], 'A folyóink vize édesvíz.'],
  [1, 'Mi lesz a jégkockával egy pohár vízben a meleg szobában?', 'elolvad', ['megnő', 'kővé válik', 'sós lesz'], 'A melegben a jég megolvad, vízzé válik.'],
  [1, 'Mit tegyél, hogy hamarabb feloldódjon a cukor a teában?', 'kanállal megkeverem', ['beteszem a hűtőbe', 'letakarom', 'várok egy hetet'], 'A keverés gyorsítja az oldódást.'],
  [2, 'Melyik keverék NEM oldat?', 'a homokos víz', ['a sós víz', 'a cukros víz', 'a szörp'], 'A homok szemcséi látszanak, és leülepednek. Az oldatban nem látszanak a szemcsék.'],
  [2, 'Mi a keverék?', 'több anyag összekeverve', ['egyetlen tiszta anyag', 'egy fajta fém', 'a víz gőze'], 'Keverék például a gyümölcssaláta vagy a homokos víz.'],
  [2, 'Mi történik a tojással főzéskor?', 'megkeményedik, és nem lesz újra folyós', ['megolvad', 'feloldódik', 'elpárolog'], 'Ez a változás nem fordítható vissza.'],
  [2, 'Mi marad a fa elégése után?', 'hamu', ['jég', 'gőz', 'só'], 'Az égés nem fordítható vissza: a fát nem kapjuk vissza a hamuból.'],
  [3, 'Melyik oldódik fel gyorsabban a teában?', 'a kristálycukor', ['a kockacukor', 'egyforma gyorsan'], 'Az apró szemcsék hamarabb feloldódnak, mint egy nagy darab.'],
  [3, 'Mi történik, ha nagyon sok sót teszünk egy pohár vízbe?', 'egy idő után nem oldódik több, a só leül az aljára', ['a víz megfagy', 'a víz édes lesz', 'akármennyi só feloldódik'], 'Egy pohár víz csak bizonyos mennyiségű sót tud feloldani.'],
  [3, 'Hogyan választod szét az olajat és a vizet?', 'hagyom állni, és a felső olajréteget óvatosan leöntöm', ['szitával', 'mágnessel', 'erős keveréssel'], 'Az olaj a víz tetején gyűlik össze.'],
  [3, 'Melyik változás során keletkezik új anyag?', 'a fa elégésekor', ['a jég olvadásakor', 'a víz forrásakor', 'a cukor oldódásakor'], 'Égéskor hamu és füst keletkezik. Olvadás, forrás és oldódás után az anyag ugyanaz marad.'],
  [3, 'Mi történik a vasszöggel, ha sokáig nedves helyen van?', 'megrozsdásodik', ['megolvad', 'feloldódik', 'kizöldül'], 'A rozsda a vasból keletkezik víz és levegő hatására.'],
  [3, 'Miért szórnak sót télen a jeges útra?', 'mert a sós víz csak hidegebben fagy meg, így a jég elolvad', ['hogy jobban csússzon', 'hogy a madarak megegyék', 'hogy fehér legyen az út'], 'Az édesvíz 0 °C-on fagy meg, a sós víz csak hidegebben.'],
  [3, 'Hogyan tisztítja meg a természet a földbe szivárgó esővizet?', 'a talaj és a kavics rétegei megszűrik', ['a halak megisszák a piszkot', 'a szél kifújja belőle a piszkot', 'a Nap kifehéríti'], 'Ezért tiszta a mélyből feltörő forrásvíz.']);

/* Napok, hónapok, évszakok, kalendárium */
CAL.push(
  [1, 'Melyik napon kezdődik az új év?', 'január 1-jén', ['december 24-én', 'március 1-jén', 'szeptember 1-jén'], 'Szilveszter éjfélkor kezdődik az új év.'],
  [1, 'Mikor van szilveszter?', 'december 31-én', ['január 1-jén', 'december 24-én', 'december 6-án'], 'Az év utolsó napja.'],
  [1, 'Melyik napon jön a Mikulás?', 'december 6-án', ['december 24-én', 'november 11-én', 'január 6-án'], 'Előtte este kitisztítjuk a cipőnket, és kitesszük az ablakba.'],
  [1, 'Melyik évszak után jön a tavasz?', 'a tél után', ['a nyár után', 'az ősz után'], 'Tavasz, nyár, ősz, tél, aztán újra tavasz.'],
  [2, 'Melyik napon ünnepeljük az 1848-as forradalmat?', 'március 15-én', ['augusztus 20-án', 'október 23-án', 'május 1-jén'], 'Ilyenkor kokárdát tűzünk a ruhánkra.'],
  [2, 'Mikor van anyák napja Magyarországon?', 'május első vasárnapján', ['március 8-án', 'december 24-én', 'június 1-jén'], 'Ilyenkor verssel és virággal köszöntjük az anyukákat és a nagymamákat.'],
  [2, 'Melyik hónapban van a gyereknap?', 'májusban', ['decemberben', 'márciusban', 'októberben'], 'Magyarországon május utolsó vasárnapja a gyereknap.'],
  [2, 'Mikor van mindenszentek?', 'november 1-jén', ['november 11-én', 'október 23-án', 'december 24-én'], 'Ilyenkor gyertyát gyújtunk elhunyt szeretteink emlékére.'],
  [3, 'Hány napból áll egy év, ha nem szökőév?', '365', ['360', '366', '300'], 'Szökőévben 366 nap van, mert a február 29 napos.'],
  [3, 'Hány napos a február szökőévben?', '29', ['28', '30', '31'], 'Más években a február 28 napos.'],
  [3, 'Milyen gyakran van szökőév?', 'négyévente', ['minden évben', 'kétévente', 'tízévente'], 'Ilyenkor a február 29 napos, az év 366 napos.'],
  [3, 'Körülbelül hány hét egy év?', '52', ['12', '30', '100'], '365 nap : 7 nap = 52 hét és még 1 nap.'],
  [3, 'Melyik napon emlékezünk az 1956-os forradalomra?', 'október 23-án', ['március 15-én', 'augusztus 20-án', 'december 6-án'], 'Október 23. nemzeti ünnepünk.'],
  [3, 'Mikor a leghosszabb a nappal?', 'június 21. körül, a nyári napfordulókor', ['december 21. körül', 'március 21. körül', 'szeptember 23. körül'], 'Ilyenkor kel fel legkorábban és nyugszik le legkésőbb a Nap.'],
  [3, 'Mikor a legrövidebb a nappal?', 'december 21. körül, a téli napfordulókor', ['június 21. körül', 'március 21. körül', 'augusztus 20-án'], 'Ezután a nappalok már újra hosszabbodnak.'],
  [3, 'Mikor egyforma hosszú a nappal és az éjszaka?', 'a tavaszi és az őszi napéjegyenlőségkor', ['a nyári napfordulókor', 'a téli napfordulókor', 'soha'], 'Március 21. és szeptember 23. körül 12 óra a nappal és 12 óra az éjszaka.']);

/* Budapest */
BP.push(
  [1, 'Melyik közlekedési eszköz jár Budapesten a föld alatt?', 'a metró', ['a villamos', 'a hajó', 'a trolibusz'], 'Budapesten négy metróvonal van.'],
  [1, 'Milyen terület Pest?', 'sík', ['hegyes', 'dombos', 'sziget'], 'Pest a Duna keleti partján, sík területen fekszik, Buda dombos.'],
  [1, 'Hol van a budai Vár?', 'a Várhegyen', ['a Városligetben', 'a Margit-szigeten', 'a Csepel-szigeten'], 'A Várhegyen áll a Budavári Palota, a Mátyás-templom és a Halászbástya.'],
  [1, 'Melyik megye veszi körül Budapestet?', 'Pest megye', ['Fejér megye', 'Baranya megye', 'Heves megye'], 'Budapest Pest megye közepén fekszik, de nem tartozik a megyéhez.'],
  [1, 'Hol van Budapesten az állatkert?', 'a Városligetben', ['a Gellért-hegyen', 'a Várhegyen', 'a Csepel-szigeten'], 'A Fővárosi Állat- és Növénykert az ország egyik legrégebbi állatkertje.'],
  [2, 'Hány metróvonal van Budapesten?', '4', ['1', '2', '10'], 'M1, M2, M3, M4. A legrégebbi az M1, a kisföldalatti.'],
  [2, 'Melyik a legmagasabb pont Budapesten?', 'a János-hegy', ['a Gellért-hegy', 'a Várhegy', 'a Kékes'], 'A János-hegy 528 méter magas.'],
  [2, 'Hová visz fel a Budavári Sikló?', 'a Várhegyre', ['a Gellért-hegyre', 'a János-hegyre', 'a Margit-szigetre'], 'A sikló a Lánchíd budai hídfőjétől indul.'],
  [2, 'Mi a budapesti Gyermekvasút?', 'kisvasút a budai hegyekben, amelyen gyerekek dolgoznak', ['egy játszótér', 'egy játékbolt', 'egy földalatti'], 'A jegykezelők és a forgalmisták iskolás gyerekek, felnőttek felügyeletével.'],
  [2, 'Melyik nagy gyógyfürdő van a Városligetben?', 'a Széchenyi fürdő', ['a Gellért fürdő', 'a Rudas fürdő', 'a Hévízi-tó'], 'A Széchenyi fürdő Európa egyik legnagyobb fürdője.'],
  [2, 'Melyik nagy, fedett piac áll a Szabadság híd pesti hídfőjénél?', 'a Nagyvásárcsarnok', ['az Országház', 'az Operaház', 'a Vigadó'], 'Itt zöldséget, gyümölcsöt, húst és fűszerpaprikát is árulnak.'],
  [3, 'Ki tervezte az Országházat?', 'Steindl Imre', ['Ybl Miklós', 'Petőfi Sándor', 'Széchenyi István'], 'Az Országház Magyarország legnagyobb épülete.'],
  [3, 'Ki kezdeményezte a Lánchíd megépítését?', 'Széchenyi István', ['Kossuth Lajos', 'Petőfi Sándor', 'Mátyás király'], 'Ezért hivatalos neve Széchenyi Lánchíd.'],
  [3, 'Mikor adták át a Lánchidat?', '1849-ben', ['1000-ben', '1873-ban', '1956-ban'], 'Ez volt az első állandó híd Buda és Pest között.'],
  [3, 'Mire utal, hogy az Országház és a Szent István-bazilika kupolája is 96 méter magas?', 'a honfoglalás évére, 896-ra', ['a város lakóinak számára', 'a hidak számára', 'semmire'], 'Így emlékeznek a honfoglalásra, amelynek 1000. évfordulóját 1896-ban ünnepelték.'],
  [3, 'Mi áll a Hősök terén?', 'a Millenniumi emlékmű a honfoglaló vezérek szobraival', ['a Lánchíd', 'az Országház', 'a Citadella'], 'Középen Árpád és a vezérek lovas szobrai állnak.'],
  [3, 'Melyik kilátó áll a János-hegyen?', 'az Erzsébet-kilátó', ['a Citadella', 'a Halászbástya', 'a Szabadság-szobor'], 'Erzsébet királynéról nevezték el.']);

/* Növények */
HERBS.push(
  [1, 'Melyik növény friss leveléből készül hűsítő tea?', 'a menta', ['a pipacs', 'a búza', 'a tölgy'], 'A menta levele illatos, a teája frissítő.'],
  [1, 'Miből őrlik a lisztet?', 'a búza szeméből', ['a krumpliból', 'a cukorrépából', 'a fakéregből'], 'A malomban a gabona szemét megőrlik.'],
  [1, 'Melyik növény mérgező, nem szabad megenni?', 'a gyöngyvirág', ['a petrezselyem', 'a sárgarépa', 'az alma'], 'A gyöngyvirág szép és illatos, de minden része mérgező.'],
  [1, 'Melyik gyümölcs nő fán?', 'az alma', ['az eper', 'a görögdinnye', 'a szőlő'], 'Az eper a földön nő, a dinnye a földön kúszik, a szőlő tőkén, kapaszkodva nő.'],
  [1, 'Melyik gyümölcs nő a földön kúszó növényen?', 'a görögdinnye', ['a cseresznye', 'a körte', 'a szilva'], 'A dinnye indái a földön kúsznak.'],
  [1, 'Melyik termés kemény héját kell feltörni, hogy megehessük a belsejét?', 'a dióét', ['a szilváét', 'a szőlőét', 'az eperét'], 'A diót diótörővel törjük fel.'],
  [1, 'Melyik nagy sárga virágú növény magjából készül étolaj?', 'a napraforgó', ['a pipacs', 'a tulipán', 'a búza'], 'A napraforgó nagy, sárga virágából sok mag lesz.'],
  [1, 'Melyik zöldségtől könnyezik a szemünk, amikor felvágjuk?', 'a vöröshagymától', ['a sárgarépától', 'a krumplitól', 'a salátától'], 'A hagymából csípős anyag száll fel, ez csípi a szemünket.'],
  [2, 'Melyik növényből készül nálunk a cukor?', 'a cukorrépából', ['a napraforgóból', 'a búzából', 'a burgonyából'], 'A cukorrépa gyökerében sok cukor van.'],
  [2, 'Melyik illatos, lila virágú növényt varrják kis párnába a szekrénybe?', 'a levendulát', ['a petrezselymet', 'a kaprot', 'a búzát'], 'A levendula illata nyugtató, a molyokat is távol tartja.'],
  [2, 'Melyik gyümölcsnek van a belsejében egy nagy, kemény magja?', 'az őszibaracknak', ['a szőlőnek', 'az epernek', 'a banánnak'], 'Csonthéjas gyümölcs a barack, a szilva, a cseresznye és a meggy.']);

/* Erdő, mező, vízpart */
FOREST.push(
  [2, 'Miért kell az erdőben csendben lenni?', 'hogy ne zavarjuk az állatokat', ['hogy meghalljuk a buszt', 'mert a fák alszanak', 'mert tilos beszélni'], 'Az erdő az állatok otthona, mi csak vendégek vagyunk.'],
  [2, 'Hol szabad tüzet rakni az erdőben?', 'csak a kijelölt tűzrakó helyen', ['bárhol', 'a száraz avarban', 'egy fa tövében'], 'Egy elhagyott tűzből könnyen erdőtűz lesz.'],
  [2, 'Melyik állat alszik téli álmot?', 'a sün', ['az őz', 'a róka', 'a vaddisznó'], 'A sün avarkupacban alussza át a telet.'],
  [2, 'Hogyan vészeli át a telet a gólya?', 'elköltözik melegebb tájakra', ['téli álmot alszik', 'a nádasban bújik el', 'fehér tollat növeszt'], 'A gólya ősszel Afrikába repül, tavasszal visszatér.'],
  [2, 'Melyik fa nő szívesen a vízparton?', 'a fűz', ['a bükk', 'a lucfenyő', 'a tölgy'], 'A fűz és a nyár a vizes talajt szereti.'],
  [2, 'Melyik lombhullató fa?', 'a tölgy', ['a lucfenyő', 'az erdeifenyő', 'a tiszafa'], 'A tűlevelűek többsége télen is zöld, a lombos fák ősszel lehullatják a levelüket.'],
  [3, 'Melyik a tápláléklánc helyes sorrendje?', 'fű → nyúl → róka', ['róka → fű → nyúl', 'nyúl → róka → fű', 'fű → róka → nyúl'], 'Elöl a növény, utána a növényevő, végül a ragadozó.'],
  [3, 'Melyik lebontó élőlény?', 'a gomba', ['a róka', 'a tölgy', 'az őz'], 'A gombák és a baktériumok lebontják az elhalt növényeket és állatokat.'],
  [3, 'Miért fontosak a lebontók az erdőben?', 'az elhalt leveleket és állatokat termőfölddé alakítják', ['megeszik a fák rügyeit', 'elűzik a madarakat', 'kiszárítják a talajt'], 'Nélkülük az erdőt ellepné a lehullott avar.'],
  [3, 'Miért épít gátat a hód?', 'hogy felduzzassza a vizet, és a vára bejárata víz alatt legyen', ['hogy napozzon rajta', 'hogy átkeljen a folyón', 'hogy halat fogjon'], 'A víz alatti bejárat védi a ragadozóktól.'],
  [3, 'Mi történne, ha egy területről eltűnnének a rókák?', 'elszaporodnának az egerek és a nyulak', ['azonnal kipusztulna a fű', 'több róka lenne', 'semmi sem változna'], 'A ragadozók szabályozzák a növényevők számát.'],
  [3, 'Mi a közös a nádban, a sásban és a gyékényben?', 'jól bírják, ha a tövük vízben áll', ['mind fák', 'télen is virágoznak', 'a sivatagban élnek'], 'Ezek a vízpart jellegzetes növényei.'],
  [3, 'Milyen kapcsolat van a méh és a virág között?', 'a méh nektárt gyűjt, és közben beporozza a virágot', ['a méh megeszi a virágot', 'a virág megeszi a méhet', 'semmilyen'], 'Beporzás nélkül nem lenne termés.'],
  [3, 'Miért hasznos a katica a kertben?', 'megeszi a növényeket károsító levéltetveket', ['beporozza a fákat', 'mézet készít', 'lazítja a talajt'], 'A katica a kertész barátja.']);

/* Világtájak és térkép */
addFacts('kornyezet-3', 'vilagtaj', [
  [1, 'Merre jár nálunk a Nap délben?', 'délen', ['északon', 'keleten', 'nyugaton'], 'Délben a Nap déli irányban, a legmagasabban jár.'],
  [1, 'Hol van a térképen a dél?', 'lent', ['fent', 'balra', 'jobbra'], 'Fent az észak, lent a dél, jobbra a kelet, balra a nyugat.'],
  [1, 'Hol van a térképen a kelet?', 'jobbra', ['balra', 'fent', 'lent'], 'Fent az észak, lent a dél, jobbra a kelet, balra a nyugat.'],
  [1, 'Hol van a térképen a nyugat?', 'balra', ['jobbra', 'fent', 'lent'], 'Fent az észak, lent a dél, jobbra a kelet, balra a nyugat.'],
  [1, 'Mit jelent az É betű az iránytűn?', 'észak', ['kelet', 'dél', 'nyugat'], 'É: észak, K: kelet, D: dél, Ny: nyugat.'],
  [1, 'Mit jelent a K betű az iránytűn?', 'kelet', ['észak', 'dél', 'nyugat'], 'É: észak, K: kelet, D: dél, Ny: nyugat.'],
  [1, 'Mit jelent a D betű az iránytűn?', 'dél', ['észak', 'kelet', 'nyugat'], 'É: észak, K: kelet, D: dél, Ny: nyugat.'],
  [1, 'Mit jelent az Ny rövidítés az iránytűn?', 'nyugat', ['észak', 'kelet', 'dél'], 'É: észak, K: kelet, D: dél, Ny: nyugat.'],
  [1, 'Melyik napszakban van a Nap keleten?', 'reggel', ['délben', 'este', 'éjfélkor'], 'Reggel keleten kel fel a Nap.'],
  [1, 'Melyik napszakban van a Nap nyugaton?', 'este', ['reggel', 'délben', 'éjfélkor'], 'Este nyugaton nyugszik le a Nap.'],
  [1, 'Mi a térkép?', 'a táj kicsinyített, felülről nézett rajza', ['egy fénykép oldalról', 'egy festmény', 'egy útleírás'], 'A térkép jeleit a jelmagyarázat magyarázza meg.'],
  [2, 'Merre esik délben az árnyékunk?', 'észak felé', ['dél felé', 'kelet felé', 'nyugat felé'], 'Délben a Nap délen van, ezért az árnyék az ellenkező irányba, észak felé esik.'],
  [2, 'Melyik mellékvilágtáj van észak és kelet között?', 'északkelet', ['délkelet', 'északnyugat', 'délnyugat'], 'Mellékvilágtájak: északkelet, délkelet, délnyugat, északnyugat.'],
  [2, 'Melyik mellékvilágtáj van dél és nyugat között?', 'délnyugat', ['délkelet', 'északnyugat', 'északkelet'], 'Mellékvilágtájak: északkelet, délkelet, délnyugat, északnyugat.'],
  [2, 'Hány mellékvilágtáj van?', '4', ['2', '6', '8'], 'Északkelet, délkelet, délnyugat, északnyugat.'],
  [2, 'Mi az északnyugat rövidítése?', 'ÉNy', ['ÉK', 'DNy', 'DK'], 'ÉK: északkelet, DK: délkelet, DNy: délnyugat, ÉNy: északnyugat.']
], .35);

/* Mérés */
addFacts('kornyezet-3', 'meres', [
  [1, 'Melyik a könnyebb?', 'egy toll', ['egy tégla', 'egy dinnye', 'egy vastag könyv'], 'A toll nagyon könnyű.'],
  [1, 'Melyik a nehezebb?', 'egy görögdinnye', ['egy szilva', 'egy dió', 'egy szem szőlő'], 'A görögdinnye több kilogramm is lehet.'],
  [1, 'Melyik a magasabb?', 'egy fa', ['egy virág', 'egy fűszál', 'egy gomba'], 'A fák sok méter magasra nőnek.'],
  [1, 'Melyik a hosszabb?', 'egy autóbusz', ['egy ceruza', 'egy kanál', 'egy cipő'], 'Egy autóbusz kb. 12 méter hosszú.'],
  [1, 'Melyikbe fér a legkevesebb víz?', 'egy kávéscsészébe', ['egy vödörbe', 'egy fürdőkádba', 'egy locsolókannába'], 'A kávéscsésze a legkisebb edény.'],
  [2, 'Körülbelül mennyi egy kenyér tömege?', 'kb. 1 kg', ['kb. 1 dkg', 'kb. 10 kg', 'kb. 100 kg'], 'A boltban 1 kg-os és fél kilós kenyeret is kapunk.'],
  [2, 'Körülbelül milyen hosszú egy új ceruza?', 'kb. 18 cm', ['kb. 2 cm', 'kb. 2 m', 'kb. 20 m'], 'Egy új grafitceruza kb. 17–19 cm hosszú.'],
  [2, 'Körülbelül milyen magas egy felnőtt ember?', 'kb. 170 cm', ['kb. 17 cm', 'kb. 70 cm', 'kb. 17 m'], '170 cm = 1 m 70 cm.'],
  [2, 'Körülbelül mennyi víz fér egy pohárba?', 'kb. 2 dl', ['kb. 2 l', 'kb. 20 l', 'kb. 200 l'], 'Egy pohárba 2–3 dl fér.'],
  [2, 'Körülbelül mennyi víz fér egy vödörbe?', 'kb. 10 l', ['kb. 1 dl', 'kb. 100 l', 'kb. 1000 l'], 'Egy vödör 10–12 literes.'],
  [2, 'Körülbelül milyen hosszú egy focipálya?', 'kb. 100 m', ['kb. 10 m', 'kb. 100 cm', 'kb. 10 km'], 'A nagy focipálya 100–110 méter hosszú.'],
  [2, 'Mennyi az egészséges ember testhőmérséklete?', 'kb. 36–37 °C', ['kb. 20 °C', 'kb. 50 °C', 'kb. 0 °C'], 'Ha a lázmérő 38 °C fölött mutat, lázas vagy.'],
  [2, 'Milyen idő van, ha a hőmérő 30 °C-ot mutat?', 'nagy meleg, nyári idő', ['fagy', 'hóesés', 'hűvös tavaszi reggel'], '30 °C-ban jólesik a fürdés.'],
  [2, 'Mit mutat a hőmérő, ha fagy van?', '0 °C-nál kevesebbet', ['30 °C-ot', '20 °C-ot', '100 °C-ot'], '0 °C alatt a víz megfagy.'],
  [2, 'Melyik mértékegységgel mérnéd két város távolságát?', 'kilométerrel', ['centiméterrel', 'literrel', 'kilogrammal'], 'Nagy távolságot kilométerben (km) mérünk.'],
  [2, 'Melyik mértékegységgel mérnéd egy hangya hosszát?', 'milliméterrel', ['kilométerrel', 'méterrel', 'literrel'], 'Az egészen kicsi hosszúságot milliméterben (mm) mérjük. 1 cm = 10 mm.'],
  [2, 'Melyik mértékegységgel mérnéd egy alma tömegét?', 'dekagrammal', ['tonnával', 'kilométerrel', 'literrel'], 'Egy alma kb. 15–20 dkg.'],
  [2, 'Melyik mértékegységgel mérik egy teherautó rakományát?', 'tonnával', ['dekagrammal', 'centiméterrel', 'deciliterrel'], '1 tonna = 1000 kg.']
], .4);

/* ===== Magyar: more words and sentences for the topics that had few different questions ===== */

/* j vagy ly? Each word has exactly one j or ly. Grade 2 gets the simpler words, grades 3–4 all of them. */
const JLY_EASY = [['gally', 'ly'], ['gulyás', 'ly'], ['tavaly', 'ly'], ['olyan', 'ly'], ['milyen', 'ly'], ['ilyen', 'ly'], ['súly', 'ly'], ['folyosó', 'ly'], ['folyik', 'ly'],
  ['sirály', 'ly'], ['lyukas', 'ly'], ['melyik', 'ly'], ['bivaly', 'ly'], ['erkély', 'ly'], ['kályha', 'ly'], ['osztály', 'ly'], ['szabály', 'ly'],
  ['papagáj', 'j'], ['muszáj', 'j'], ['hajnal', 'j'], ['baj', 'j'], ['zaj', 'j'], ['száj', 'j'], ['ajándék', 'j'], ['pajta', 'j'], ['bója', 'j'], ['kajak', 'j'],
  ['jelmez', 'j'], ['jegy', 'j'], ['máj', 'j'], ['bújócska', 'j'], ['bajnok', 'j']];
const JLY_MORE = [['karvaly', 'ly'], ['boglya', 'ly'], ['pehely', 'ly'], ['mosolyog', 'ly'], ['harkály', 'ly'], ['gerely', 'ly'], ['vályú', 'ly'],
  ['apály', 'ly'], ['dagály', 'ly'], ['akadály', 'ly'], ['keselyű', 'ly'], ['esély', 'ly'], ['gólya', 'ly'], ['folyó', 'ly'], ['pálya', 'ly'],
  ['tolvaj', 'j'], ['karaj', 'j'], ['fürj', 'j'], ['rejtvény', 'j'], ['pajzs', 'j'], ['szója', 'j'], ['gyújt', 'j'], ['ajak', 'j'], ['olaj', 'j'], ['tojás', 'j'], ['vaj', 'j'], ['fejsze', 'j']];
const jlyHas = (list, w) => list.some(x => x[0] === w);
JLY2.push(...JLY_EASY.filter(x => !jlyHas(JLY2, x[0])));
JLY.push(...[...JLY_EASY, ...JLY_MORE].filter(x => !jlyHas(JLY, x[0])));

/* Mondatfajták (grades 3–4) */
SENT['kijelentő'].push('A Nap keleten kel fel.', 'Nagyapa a kertben dolgozik.', 'Ma matekóra is lesz.', 'A macska a kanapén alszik.', 'Péter a kerékpárját javítja.',
  'Ősszel lehullanak a levelek.', 'A vonat nyolc órakor indul.', 'Lili szereti a csokoládét.', 'A Balaton vize nyáron meleg.', 'Este mesét olvasunk.');
SENT['kérdő'].push('Hol van a táskám?', 'Mit eszünk vacsorára?', 'Eljössz velem a parkba?', 'Melyik a kedvenc színed?', 'Miért sír a kisbaba?',
  'Hány testvéred van?', 'Ki hozta ezt a virágot?', 'Kész a házi feladatod?', 'Mikor kezdődik a szünet?', 'Honnan jöttél?');
SENT['felkiáltó'].push('Jaj, de fáj a fogam!', 'Milyen gyönyörű a naplemente!', 'Hű, de gyors ez az autó!', 'De jó, hogy itt vagy!', 'Micsoda gól volt!',
  'Ó, de aranyos kiscica!', 'Milyen finom ez a leves!', 'Juj, de hideg a víz!', 'Hurrá, itt a nyári szünet!', 'De nagyot nőttél!');
SENT['felszólító'].push('Csukd be az ajtót!', 'Moss kezet evés előtt!', 'Ülj le a helyedre!', 'Add ide a ceruzát, kérlek!', 'Figyeljetek rám!',
  'Ne kiabálj!', 'Vedd fel a kabátodat!', 'Írd le a házi feladatot!', 'Kapcsold le a villanyt!', 'Siess, mert elkésünk!');
SENT['óhajtó'].push('Bárcsak kapnék egy kiskutyát!', 'Bárcsak tudnék repülni!', 'Bárcsak sokáig tartana a szünet!', 'Bárcsak esne a hó karácsonyra!', 'Bárcsak megnyernénk a meccset!',
  'Bárcsak itt lenne a barátom!', 'Bár megjönne már a postás!', 'Bárcsak sikerülne a dolgozat!', 'Bárcsak láthatnám a tengert!', 'Bárcsak mindig nyár lenne!');

/* Mit fejez ki a szó? (grade 4) — only uninflected words in bold */
KIND.push(
  ['A <b>nyuszi</b> füvet rágcsál.', 'név'], ['A nyuszi füvet <b>rágcsál</b>.', 'cs'], ['A <b>fehér</b> nyuszi ugrál.', 'tul'], ['<b>Öt</b> nyuszi ugrál a réten.', 'menny'],
  ['A <b>csillag</b> fényesen ragyog.', 'név'], ['A csillag fényesen <b>ragyog</b>.', 'cs'], ['A <b>fényes</b> csillag ragyog.', 'tul'], ['Az <b>okos</b> bagoly huhog.', 'tul'],
  ['A bagoly <b>huhog</b>.', 'cs'], ['<b>Sok</b> madár ül a fán.', 'menny'], ['Dóri <b>énekel</b> a kórusban.', 'cs'], ['<b>Kevés</b> tej maradt a pohárban.', 'menny'],
  ['A <b>gyors</b> futó nyert.', 'tul'], ['A <b>futó</b> célba ért.', 'név'], ['Apa <b>két</b> jegyet vett.', 'menny'], ['A <b>hideg</b> víz frissít.', 'tul'],
  ['A gyerekek a parkban <b>szaladgálnak</b>.', 'cs'], ['A <b>hóember</b> megolvadt.', 'név'], ['<b>Négy</b> évszak van.', 'menny'], ['A <b>szorgalmas</b> méhek dolgoznak.', 'tul'],
  ['A méhek szorgalmasan <b>dolgoznak</b>.', 'cs'], ['A <b>torta</b> finom.', 'név'], ['A torta <b>finom</b>.', 'tul'], ['<b>Húsz</b> gyerek jár az osztályba.', 'menny']
);

/* Szótő és toldalék (grade 4): stems that do not change when the ending is added */
ROOTS1.push(['virágot', 'virág', 'ot'], ['autóban', 'autó', 'ban'], ['ágyon', 'ágy', 'on'], ['pohárban', 'pohár', 'ban'], ['erdőben', 'erdő', 'ben'], ['kapun', 'kapu', 'n'],
  ['folyón', 'folyó', 'n'], ['hajóra', 'hajó', 'ra'], ['tükörben', 'tükör', 'ben'], ['buszon', 'busz', 'on'], ['padon', 'pad', 'on'], ['ajtót', 'ajtó', 't'],
  ['szekrényben', 'szekrény', 'ben'], ['parkban', 'park', 'ban'], ['boltba', 'bolt', 'ba'], ['könyvtárban', 'könyvtár', 'ban'], ['testvérem', 'testvér', 'em'],
  ['füzetbe', 'füzet', 'be'], ['villamoson', 'villamos', 'on'], ['fiúk', 'fiú', 'k'], ['gyerekek', 'gyerek', 'ek'], ['székek', 'szék', 'ek']);
ROOTS2.push(['székeken', 'szék', 'ek', 'en'], ['buszokon', 'busz', 'ok', 'on'], ['boltokban', 'bolt', 'ok', 'ban'], ['játékokat', 'játék', 'ok', 'at'], ['parkokban', 'park', 'ok', 'ban'],
  ['füzetekbe', 'füzet', 'ek', 'be'], ['fiúkkal', 'fiú', 'k', 'kal'], ['kapukon', 'kapu', 'k', 'on'], ['folyókban', 'folyó', 'k', 'ban']);

/* Tulajdonnév (grade 3): written in lower case in the question */
PROPER.push(['rába', 'folyó'], ['körös', 'folyó'], ['pécs', 'város'], ['győr', 'város'], ['sopron', 'város'], ['miskolc', 'város'], ['kecskemét', 'város'],
  ['bence', 'fiú'], ['lili', 'lány'], ['zsófi', 'lány'], ['dávid', 'fiú'], ['nóra', 'lány'], ['morzsi', 'kutya'], ['frakk', 'kutya'], ['ausztria', 'ország'],
  ['németország', 'ország'], ['európa', 'földrész'], ['afrika', 'földrész'], ['mecsek', 'hegység'], ['börzsöny', 'hegység'], ['margitsziget', 'sziget'], ['tihany', 'település']);

/* -val, -vel (grade 4) */
VAL.push(['kert', 'kerttel', 2], ['bot', 'bottal', 2], ['kalap', 'kalappal', 2], ['kosár', 'kosárral', 2], ['papír', 'papírral', 2], ['rajz', 'rajzzal', 2],
  ['virág', 'virággal', 2], ['kés', 'késsel', 2], ['tál', 'tállal', 2], ['pohár', 'pohárral', 2], ['gomb', 'gombbal', 2], ['szem', 'szemmel', 2],
  ['kulcs', 'kulccsal', 2], ['ecset', 'ecsettel', 2], ['radír', 'radírral', 2], ['roller', 'rollerrel', 2], ['könyv', 'könyvvel', 2], ['tükör', 'tükörrel', 2],
  ['vonalzó', 'vonalzóval', 1], ['olló', 'ollóval', 1], ['táska', 'táskával', 1], ['szánkó', 'szánkóval', 1], ['bicikli', 'biciklivel', 1], ['metró', 'metróval', 1], ['repülő', 'repülővel', 1]);

/* Igeidők (grades 3–4) */
TENSE.push(['Lili táncol.', 'Lili táncolt.', 'Lili táncolni fog.'], ['A baba sír.', 'A baba sírt.', 'A baba sírni fog.'], ['A szél fúj.', 'A szél fújt.', 'A szél fújni fog.'],
  ['Marci focizik.', 'Marci focizott.', 'Marci focizni fog.'], ['A ló vágtat.', 'A ló vágtatott.', 'A ló vágtatni fog.'], ['Emma ír.', 'Emma írt.', 'Emma írni fog.'],
  ['A béka ugrik.', 'A béka ugrott.', 'A béka ugrani fog.'], ['Anya telefonál.', 'Anya telefonált.', 'Anya telefonálni fog.'],
  ['A gyerekek énekelnek.', 'A gyerekek énekeltek.', 'A gyerekek énekelni fognak.'], ['Nagyapa horgászik.', 'Nagyapa horgászott.', 'Nagyapa horgászni fog.']);

/* Szavak jelentése: antonyms and synonyms whose words appear in no other pair, so no wrong option is secretly right */
OPP.push(['bátor', 'gyáva'], ['okos', 'buta'], ['tiszta', 'piszkos'], ['hangos', 'halk'], ['édes', 'keserű'], ['széles', 'keskeny'], ['mély', 'sekély'],
  ['gazdag', 'szegény'], ['fiatal', 'idős'], ['korán', 'későn'], ['közel', 'messze'], ['fent', 'lent'], ['eleje', 'vége'], 
  ['nevet', 'sír'], ['kinyit', 'becsuk'], ['jön', 'megy'], ['felmegy', 'lemegy'], ['egészséges', 'beteg'], ['szorgalmas', 'lusta'], ['éhes', 'jóllakott'], ['sima', 'érdes']);
SYN.push(['ló', 'paripa'], ['kutya', 'eb'], ['ragyog', 'csillog'], ['bolt', 'üzlet'], ['finom', 'ízletes'], ['ugrál', 'szökdécsel'],
  ['kiabál', 'ordít'], ['ruha', 'öltözék'], ['hibátlan', 'tökéletes'], ['gyakran', 'sokszor'], ['azonnal', 'rögtön']);

/* ===== topic sections: long topic lists are shown in groups with headings ===== */
const SECTIONS = {
  'matek-1': [
    ['Számok és számolás', ['count', 'add', 'sub', 'split', 'rel', 'neigh', 'seq', 'dbl', 'numline', 'order']],
    ['Gondolkodj!', ['word', 'open', 'pattern', 'pyramid', 'match', 'data']],
    ['Alakzatok és az óra', ['shape', 'clock', 'clockset']]],
  'matek-2': [
    ['Számok 100-ig', ['place', 'numline', 'order', 'digits', 'parity', 'even', 'seq']],
    ['Műveletek', ['add', 'sub', 'mul', 'div', 'pyramid', 'match', 'open', 'machine']],
    ['Szöveges feladatok, gondolkodás', ['word', 'combi', 'data']],
    ['Mérés, idő, pénz, alakzatok', ['units', 'money', 'clock', 'clockset', 'shape']]],
  'matek-3': [
    ['Számok 1000-ig', ['place', 'round', 'roman', 'numline', 'order', 'digits']],
    ['Műveletek', ['mental', 'add', 'sub', 'mul', 'div', 'pyramid', 'match', 'magic', 'open', 'machine']],
    ['Törtek, mérés, idő', ['frac', 'units', 'span', 'clockset']],
    ['Geometria', ['perim', 'solids', 'sym']],
    ['Szöveges feladatok, gondolkodás', ['word', 'combi', 'data']]],
  'matek-4': [
    ['Számok', ['place', 'round', 'neg', 'numline', 'digits', 'divis', 'estim']],
    ['Műveletek', ['add', 'sub', 'mul', 'div', 'pyramid', 'magic', 'machine']],
    ['Törtek, mérés, idő', ['frac', 'units', 'span']],
    ['Geometria', ['area', 'solids', 'sym']],
    ['Szöveges feladatok, adatok, valószínűség', ['word', 'prob', 'combi', 'data']]],
  'magyar-2': [
    ['Betűk és hangok', ['abc', 'letters', 'vowel', 'double', 'syl']],
    ['Helyesírás', ['jly', 'caps', 'punct']],
    ['Szavak és szövegek', ['group', 'meaning', 'comp']]],
  'magyar-3': [
    ['Betűrend, elválasztás', ['abc', 'syl', 'plural']],
    ['Helyesírás', ['jly', 'proper']],
    ['Nyelvtan', ['pos', 'tense', 'hol', 'sent']],
    ['Szavak és szövegek', ['meaning', 'comp']]],
  'magyar-4': [
    ['Betűrend, szótagolás', ['abc', 'syl']],
    ['Helyesírás', ['jly', 'val', 'caps']],
    ['Nyelvtan', ['root', 'sent', 'kind', 'tense']],
    ['Szavak és szövegek', ['meaning', 'comp']]],
  'kornyezet-4': [
    ['Hazánk földrajza', ['dolgozat', 'regions', 'nagytaj', 'hegyseg', 'dombsag', 'folyoink', 'tavaink', 'folyok', 'landform', 'country', 'megyek', 'tajak', 'hidak']],
    ['Vaktérkép', ['vakvegyes', 'vakvaros', 'vakhegy', 'vakalfold', 'vakviz', 'vaklatnivalo', 'vakmegye', 'vakszomszed']],
    ['Tájékozódás, térkép, Föld', ['compass', 'terkepolv', 'terkep', 'fold']],
    ['Élővilág', ['plant', 'animal', 'habitat', 'haszon', 'kornyvedelem']],
    ['Testünk, egészségünk', ['body', 'health']],
    ['Anyagok, mérés, időjárás', ['state', 'measure', 'ido', 'weather']],
    ['Tűz, fény, hang, mozgás', ['energy', 'hangfeny', 'mozgas']],
    ['Játékos gyakorlók', ['sorter', 'ki', 'lab']]],
  'kornyezet-3': [
    ['Lakóhelyünk, tájékozódás', ['lakohely', 'vilagtaj', 'budapest']],
    ['Élővilág és testünk', ['noveny', 'allat', 'eletkoz', 'test']],
    ['Anyagok és mérés', ['elo', 'meres', 'viz', 'oldat', 'magnes']],
    ['Idő, naptár, égitestek', ['ora', 'naptar', 'egitest']],
    ['Játékos gyakorlók', ['sorter', 'ki']]]
};
for (const [pid, secs] of Object.entries(SECTIONS)) if (PAGES[pid]) PAGES[pid].sections = secs;

// [title, topics] groups for the topic list; anything not listed lands in "Egyéb" at the end
function topicGroups(page) {
  if (!page.sections) return [[null, page.topics]];
  const groups = page.sections.map(([title, ids]) => [title, ids.map(id => page.topics.find(t => t.id === id)).filter(Boolean)]).filter(g => g[1].length);
  const used = new Set(groups.flatMap(g => g[1])), rest = page.topics.filter(t => !used.has(t));
  if (rest.length) groups.push(['Egyéb', rest]);
  return groups;
}

/* ===== Játékok: Szorzótábla-bajnok, Óra-mester, Pénzszámolás, Hibáim ===== */
const pad2 = n => String(n).padStart(2, '0');
const dig = (hh, mm) => `${hh}:${pad2(mm)}`;

/* ---------- Óra-mester ---------- */
const ORA = {
  half(L) {
    const hh = ri(1, 12), mm = L === 1 ? 0 : pick([0, 30]);
    if (L === 3) return M2.clock(1);
    const ans = dig(hh, mm), o = new Set([ans]); while (o.size < 4) o.add(dig(ri(1, 12), L === 1 ? 0 : pick([0, 30])));
    return mcq('Hány óra van?', ans, [...o].filter(x => x !== ans), { visual: clockSvg(hh, mm), fmt: v => v, hint: 'A kismutató az órát mutatja. Ha a nagymutató a 12-esen áll, egész óra van; ha a 6-oson, fél.' });
  },
  quarter(L) { return M2.clock(L); },
  five(L) {
    const hh = ri(1, 12), mm = L === 1 ? pick([5, 10, 20, 25, 35, 40, 50, 55]) : ri(0, 11) * 5, ans = dig(hh, mm);
    if (L === 3) return { type: 'input', prompt: 'Hány perc van az egész óra után? (Nézd a nagymutatót!)', visual: clockSvg(hh, mm), answer: mm, hint: 'A nagymutató minden számnál 5 percet lép: 1 → 5 perc, 2 → 10 perc, 3 → 15 perc…' };
    const o = new Set([ans]); let g = 0;
    while (o.size < 4 && g++ < 50) o.add(dig(pick([hh, hh % 12 + 1, ri(1, 12)]), pick([mm, (mm + 5) % 60, (mm + 55) % 60, (60 - mm) % 60, ri(0, 11) * 5])));
    return mcq('Hány óra van?', ans, [...o].filter(x => x !== ans), { visual: clockSvg(hh, mm), fmt: v => v, hint: 'Számold a nagymutatót ötösével: a 3-as 15 perc, a 6-os 30 perc, a 9-es 45 perc.' });
  },
  minute(L) {
    const hh = ri(1, 12), mm = L === 1 ? ri(0, 11) * 5 + pick([1, 2, 3, 4]) : ri(0, 59);
    if (L === 1) { const ans = dig(hh, mm), o = new Set([ans]); while (o.size < 4) o.add(dig(hh, Math.max(0, Math.min(59, mm + pick([-2, -1, 1, 2, 5, -5]))))); return mcq('Hány óra van? Figyeld a kis vonalakat is!', ans, [...o].filter(x => x !== ans), { visual: clockSvg(hh, mm, 200), fmt: v => v, hint: 'Keresd meg a legközelebbi számot, és onnan számold tovább a kis vonalakat egyesével.' }); }
    return { type: 'input', prompt: L === 2 ? 'Hány perc van az egész óra után?' : 'Hány perc múlva lesz a következő egész óra?', visual: clockSvg(hh, mm, 200), answer: L === 2 ? mm : (60 - mm) % 60 || 60, hint: 'A nagymutató egy kis vonalnyi lépése 1 perc, két szám között 5 perc van.' };
  },
  elapsed(L) {
    const h1 = ri(7, 17), m1 = L === 1 ? 0 : pick([0, 15, 30, 45]), d = L === 1 ? 60 * ri(1, 4) : L === 2 ? pick([15, 30, 45, 60, 75, 90]) : ri(5, 150);
    const tot = h1 * 60 + m1 + d, h2 = Math.floor(tot / 60), m2 = tot % 60;
    return { type: 'input', prompt: `Az edzés ${dig(h1, m1)}-kor kezdődött, és ${dig(h2, m2)}-kor ért véget. Hány percig tartott?`, answer: d, hint: 'Számolj az egész óráig, aztán tovább a végéig. 1 óra = 60 perc.' };
  },
  day(L) {
    const pm = Math.random() < .6, hh = pm ? ri(1, 10) : ri(6, 11), mm = L === 1 ? 0 : pick([0, 15, 30, 45]), h24 = pm ? hh + 12 : hh;
    const part = pm ? (hh <= 5 ? 'délután' : 'este') : (hh <= 8 ? 'reggel' : 'délelőtt');
    if (L === 3) return { type: 'input', prompt: `Hány óra ez a 24 órás számlapon? <b>${part} ${hh} óra</b>`, answer: h24, hint: 'Délután és este 12-t adunk hozzá: délután 3 óra = 15 óra.' };
    const ans = dig(h24, mm), o = new Set([ans]); o.add(dig(pm ? hh : hh + 12, mm)); while (o.size < 4) o.add(dig(ri(1, 23), mm));
    return mcq(`Melyik időpont ez? <b>${part} ${mm ? huTime(hh, mm) : hh + ' óra'}</b>`, ans, [...o].filter(x => x !== ans), { fmt: v => v, hint: 'Délben 12 óra van. Délután és este 12-t adunk hozzá: délután 2 óra = 14:00. Negyed 3 = 2:15, fél 3 = 2:30.' });
  }
};
PAGES['jatek-ora'] = {
  id: 'jatek-ora', title: 'Óra-mester', grade: 0,
  blurb: 'Az óra leolvasása lépésről lépésre: egész és fél órák, negyedek, 5 perces és percre pontos idő, eltelt idő, 24 órás időpontok.',
  topics: [
    { id: 'half', sample: '3:00 · 3:30', name: 'Egész és fél', desc: 'A legegyszerűbb időpontok.', gen: ORA.half },
    { id: 'quarter', sample: 'negyed 4', name: 'Negyedórák', desc: 'Negyed, fél, háromnegyed.', gen: ORA.quarter },
    { id: 'five', sample: '7:25', name: 'Öt perc pontossággal', desc: 'A nagymutató ötösével lép.', gen: ORA.five },
    { id: 'minute', sample: '8:47', name: 'Percre pontosan', desc: 'A kis vonalak is számítanak.', gen: ORA.minute },
    { id: 'elapsed', sample: '9:15 → 10:00', name: 'Eltelt idő', desc: 'Mennyi ideig tartott?', gen: ORA.elapsed },
    { id: 'day', sample: '15:00', name: 'Délelőtt, délután', desc: 'A 24 órás időpontok.', gen: ORA.day }
  ]
};

/* ---------- Pénzszámolás ---------- */
const sumOf = l => l.reduce((a, b) => a + b, 0);
const wallet = (vals, k, max) => { let l, g = 0; do { l = Array.from({ length: k }, () => pick(vals)).sort((a, b) => b - a); } while (sumOf(l) > max && g++ < 80); return l; };
const PENZ = {
  sum(L) {
    const l = L === 1 ? wallet([5, 10, 20, 50], ri(2, 4), 100) : L === 2 ? wallet([10, 20, 50, 100, 200], ri(3, 5), 500) : wallet([20, 50, 100, 200, 500, 1000, 2000], ri(3, 5), 5000);
    return { type: 'input', prompt: 'Mennyi pénz van a képen? (Ft)', visual: moneySvg(l), answer: sumOf(l), hint: 'Kezdd a legnagyobb címlettel, és sorban add hozzá a többit.' };
  },
  change(L) {
    const pay = L === 1 ? pick([50, 100]) : L === 2 ? pick([200, 500]) : pick([1000, 2000, 5000]);
    const step = L === 3 ? 10 : 5, price = ri(Math.ceil(pay * .3 / step), Math.floor((pay - step) / step)) * step;
    const item = pick(['egy füzetet', 'egy uzsonnát', 'egy könyvet', 'egy labdát', 'egy jégkrémet', 'egy társasjátékot']);
    return { type: 'input', prompt: `Veszel ${item} ${fmt(price)} Ft-ért. Ezzel fizetsz. Mennyi a visszajáró? (Ft)`, visual: moneySvg([pay]), answer: pay - price, hint: `Számolj felfelé az árból a kifizetett összegig: ${fmt(price)} → ${fmt(pay)}.` };
  },
  enough(L) {
    const l = L === 1 ? wallet([5, 10, 20, 50], ri(2, 4), 100) : L === 2 ? wallet([10, 20, 50, 100, 200], ri(3, 5), 500) : wallet([50, 100, 200, 500, 1000], ri(3, 5), 3000);
    const s = sumOf(l), step = L === 1 ? 5 : 10, price = Math.max(step, s + pick([-3, -2, -1, 1, 2, 3]) * step * (L === 3 ? 5 : 1));
    const ok = s >= price;
    return { type: 'choice', prompt: `Elég ennyi pénz egy ${fmt(price)} Ft-os ajándékra?`, visual: moneySvg(l), answer: ok ? 'igen' : 'nem', options: [{ value: 'igen', html: 'Igen, elég' }, { value: 'nem', html: 'Nem elég' }], answerText: ok ? `Igen, elég (${fmt(s)} Ft van)` : `Nem elég (csak ${fmt(s)} Ft van)`, hint: 'Számold össze a pénzt, és hasonlítsd össze az árral.' };
  },
  exact(L) {
    const vals = L === 1 ? [5, 10, 20, 50] : L === 2 ? [10, 20, 50, 100, 200] : [50, 100, 200, 500, 1000];
    const right = wallet(vals, ri(2, 3), L === 1 ? 100 : L === 2 ? 500 : 3000), price = sumOf(right), seen = new Set([price]), opts = [{ value: 'ok', html: moneySvg(right) }]; let g = 0;
    while (opts.length < 3 && g++ < 80) { const w = wallet(vals, ri(2, 3), price * 2); const s = sumOf(w); if (!seen.has(s)) { seen.add(s); opts.push({ value: 'x' + s, html: moneySvg(w) }); } }
    return { type: 'choice', prompt: `Melyik pénzzel tudsz pontosan fizetni, ha az ár <b>${fmt(price)} Ft</b>?`, answer: 'ok', options: shuffle(opts), answerText: `ami pontosan ${fmt(price)} Ft`, hint: 'Számold össze mindegyik csoportot, és keresd azt, amelyik pontosan annyi, mint az ár.' };
  }
};
PAGES['jatek-penz'] = {
  id: 'jatek-penz', title: 'Pénzszámolás', grade: 0,
  blurb: 'Forint érmék és bankjegyek: összeadás, visszajáró, elég-e a pénz, pontos fizetés.',
  topics: [
    { id: 'sum', sample: '20 + 50 Ft', name: 'Mennyi pénz?', desc: 'Érmék és bankjegyek összeadása.', gen: PENZ.sum },
    { id: 'change', sample: 'visszajáró', name: 'Visszajáró', desc: 'Mennyit kapsz vissza a boltban?', gen: PENZ.change },
    { id: 'enough', sample: 'elég?', name: 'Elég a pénz?', desc: 'Megveheted, vagy még gyűjteni kell?', gen: PENZ.enough },
    { id: 'exact', sample: 'pontosan', name: 'Pontos fizetés', desc: 'Melyik pénzzel fizetsz pontosan?', gen: PENZ.exact }
  ]
};

/* ---------- Szorzótábla-bajnok ---------- */
PAGES['jatek-szorzo'] = {
  id: 'jatek-szorzo', title: 'Szorzótábla-bajnok', grade: 0, topics: [],
  blurb: 'Hány szorzást vagy osztást tudsz megoldani egy perc alatt? Döntsd meg a saját rekordodat!',
  render: page => szorzoSetup(page)
};
const SZ_KEY = () => `tt.${active}.szorzo`;
function szorzoSetup(page) {
  runCleanups();
  const cfg = store.get(SZ_KEY() + '.cfg', { tables: [2, 3, 4, 5, 6, 7, 8, 9, 10], op: 'mul', secs: 60 });
  const save = () => store.set(SZ_KEY() + '.cfg', cfg);
  const key = () => `${cfg.op}.${cfg.secs}.${cfg.tables.join('-')}`;
  const best = () => store.get(SZ_KEY() + '.best.' + key(), 0);
  const tbl = h('div', { class: 'chips' });
  const drawT = () => { tbl.replaceChildren(...[2, 3, 4, 5, 6, 7, 8, 9, 10].map(t => h('button', { class: 'chip letter', 'aria-pressed': String(cfg.tables.includes(t)), onclick: () => { cfg.tables = cfg.tables.includes(t) ? cfg.tables.filter(x => x !== t) : [...cfg.tables, t].sort((a, b) => a - b); if (!cfg.tables.length) cfg.tables = [t]; save(); redraw(); } }, `${t}`))); };
  const seg = (opts, k) => h('div', { class: 'chips' }, opts.map(([v, lab]) => h('button', { class: 'chip', 'aria-pressed': String(cfg[k] === v), onclick: () => { cfg[k] = v; save(); szorzoSetup(page); } }, lab)));
  const bestEl = h('p', { class: 'mute' });
  const redraw = () => { drawT(); bestEl.textContent = best() ? `Rekordod ezzel a beállítással: ${best()} jó válasz.` : 'Ezzel a beállítással még nincs rekordod.'; };
  redraw();
  mount(
    h('div', { class: 'bar' }, h('nav', { class: 'crumbs', 'aria-label': 'Útvonal' }, h('a', { href: BASE }, 'Főoldal'), h('span', { class: 'sep' }, '›'), h('a', { href: BASE + '#jatekok' }, 'Játékok'), h('span', { class: 'sep' }, '›'), h('span', { 'aria-current': 'page' }, page.title)), h('span', { class: 'whochip' }, 'Játszik: ' + profiles[active].name)),
    h('header', { class: 'page-head' }, h('span', { class: 'subj-ico', html: SUBJ_ICON.jatek }), h('div', null, h('h1', null, page.title), h('p', { class: 'mute' }, page.blurb))),
    h('div', { class: 'panel sz-setup' },
      h('h3', null, 'Melyik szorzótáblák?'), tbl,
      h('div', { class: 'chips' }, h('button', { class: 'btn small', onclick: () => { cfg.tables = [2, 5, 10]; save(); redraw(); } }, '2, 5, 10'), h('button', { class: 'btn small', onclick: () => { cfg.tables = [3, 4, 6, 8]; save(); redraw(); } }, '3, 4, 6, 8'), h('button', { class: 'btn small', onclick: () => { cfg.tables = [6, 7, 8, 9]; save(); redraw(); } }, '6, 7, 8, 9'), h('button', { class: 'btn small', onclick: () => { cfg.tables = [2, 3, 4, 5, 6, 7, 8, 9, 10]; save(); redraw(); } }, 'Mind')),
      h('h3', null, 'Mit gyakorolsz?'), seg([['mul', 'Szorzás'], ['div', 'Osztás'], ['mix', 'Vegyes']], 'op'),
      h('h3', null, 'Mennyi idő?'), seg([[60, '1 perc'], [120, '2 perc']], 'secs'),
      bestEl,
      h('div', { class: 'actions', style: 'justify-content:flex-start' }, h('button', { class: 'btn primary', onclick: () => szorzoPlay(page, cfg, key()) }, 'Indulás!'))));
}
function szorzoPlay(page, cfg, key) {
  runCleanups();
  let score = 0, wrong = [], val = '', q = null, left = cfg.secs, over = false, last = '', pause = false, deck = [];
  const timeEl = h('span', { class: 'sz-time' }), bar = h('i'), scoreEl = h('span', { class: 'sz-score' }), qEl = h('div', { class: 'sz-q' }), disp = h('div', { class: 'numdisp' }), card = h('div', { class: 'qcard sz-card' });
  const next = () => {
    // shuffled deck: every fact of the chosen tables comes once before any of them repeats
    if (!deck.length) { deck = shuffle(cfg.tables.flatMap(t => Array.from({ length: 10 }, (_, i) => Math.random() < .5 ? [t, i + 1] : [i + 1, t]))); if (deck.length > 1 && `${deck[deck.length - 1][0]}·${deck[deck.length - 1][1]}` === last) deck.unshift(deck.pop()); }
    let [a, b] = deck.pop();
    last = `${a}·${b}`;
    const div = cfg.op === 'div' || (cfg.op === 'mix' && Math.random() < .5);
    q = div ? { t: `${a * b} : ${b}`, ans: a, fact: `${a * b} : ${b} = ${a}` } : { t: `${a} · ${b}`, ans: a * b, fact: `${a} · ${b} = ${a * b}` };
    val = ''; pause = false; qEl.innerHTML = `${q.t} = <span class="blank">?</span>`; draw();
  };
  const draw = () => { disp.replaceChildren(document.createTextNode(val), h('span', { class: 'caret' })); scoreEl.textContent = `${score} jó`; };
  const flash = cls => { card.classList.remove('flash-good', 'flash-bad'); void card.offsetWidth; card.classList.add(cls); };
  const check = () => {
    if (over || pause || val === '') return;
    if (Number(val) === q.ans) { score++; beep(true); flash('flash-good'); next(); }
    else { pause = true; beep(false); flash('flash-bad'); wrong.push(q.fact); qEl.innerHTML = `${q.fact}`; val = ''; draw(); const keep = q; setTimeout(() => { if (!over && q === keep) next(); }, 900); }
  };
  const press = k => { if (over || pause) return; if (k === 'del') val = val.slice(0, -1); else if (val.length < 3) val += k; draw(); if (val.length >= String(q.ans).length) check(); };
  const pad = h('div', { class: 'pad' }, ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'ok'].map(k => h('button', { class: 'key' + (k === 'ok' ? ' ok' : ''), 'aria-label': k === 'del' ? 'Törlés' : k === 'ok' ? 'Kész' : null, onclick: () => k === 'ok' ? check() : press(k) }, k === 'del' ? '⌫' : k === 'ok' ? 'Kész' : k)));
  const onKey = e => { if (/^\d$/.test(e.key)) press(e.key); else if (e.key === 'Backspace') press('del'); else if (e.key === 'Enter') check(); };
  document.addEventListener('keydown', onKey);
  const t0 = Date.now();
  const tick = setInterval(() => {
    left = Math.max(0, cfg.secs - (Date.now() - t0) / 1000);
    timeEl.textContent = `${Math.ceil(left)} mp`; bar.style.width = `${left / cfg.secs * 100}%`;
    if (left <= 0) { over = true; clearInterval(tick); document.removeEventListener('keydown', onKey); szorzoEnd(page, cfg, key, score, wrong); }
  }, 100);
  cleanups.push(() => { clearInterval(tick); document.removeEventListener('keydown', onKey); });
  card.append(qEl, disp, pad);
  mount(h('div', { class: 'bar' }, h('button', { class: 'btn small', onclick: () => szorzoSetup(page) }, '← Kilépés'), scoreEl, timeEl), h('div', { class: 'sz-bar' }, bar), card);
  next();
}
function szorzoEnd(page, cfg, key, score, wrong) {
  runCleanups();
  const bk = SZ_KEY() + '.best.' + key, best = store.get(bk, 0), rec = score > best;
  if (rec) store.set(bk, score);
  markDay();
  const uniq = [...new Set(wrong)];
  uniq.forEach(f => { const [lhs, ans] = f.split(' = '); if (typeof rememberMistake === 'function') rememberMistake(page, { id: 'play', name: 'Szorzótábla-bajnok' }, { type: 'input', prompt: `${lhs} = <span class="blank">?</span>`, answer: Number(ans) }); });
  mount(h('div', { class: 'qcard results' },
    h('h2', null, `${score} jó válasz ${cfg.secs === 60 ? '1 perc' : '2 perc'} alatt`),
    h('div', { class: 'pop sz-trophy', html: rec && score > 0 ? '🏆' : '⭐' }),
    h('p', { class: 'mute' }, rec && score > 0 ? (best ? `Új rekord! Az előző ${best} volt.` : 'Ez az első rekordod!') : `A rekordod: ${best}. Próbáld meg újra!`),
    uniq.length ? h('div', { class: 'hint', html: `<b>Ezeket érdemes gyakorolni:</b><br>${uniq.join('<br>')}` }) : h('p', { class: 'mute' }, 'Egyetlen hiba sem volt!'),
    h('div', { class: 'actions' }, h('button', { class: 'btn primary', onclick: () => szorzoPlay(page, cfg, key) }, 'Újra'), h('button', { class: 'btn', onclick: () => szorzoSetup(page) }, 'Beállítások'))));
}

/* ---------- Hibáim gyakorlása ---------- */
PAGES['jatek-hibak'] = {
  id: 'jatek-hibak', title: 'Hibáim gyakorlása', grade: 0, topics: [],
  blurb: 'Azok a feladatok, amelyeket elsőre nem sikerült megoldani. Ha most elsőre jó, lekerül a listáról.',
  render: page => hibakView(page)
};
function hibakView(page) {
  runCleanups();
  const list = getMistakes();
  const byPage = {}; list.forEach(m => { byPage[m.p] = (byPage[m.p] || 0) + 1; });
  let armed = false;
  const clear = h('button', { class: 'btn small', onclick: () => { if (!armed) { armed = true; clear.textContent = 'Biztosan törlöd az egész listát?'; return; } setMistakes([]); hibakView(page); } }, 'Lista törlése');
  mount(
    h('div', { class: 'bar' }, h('nav', { class: 'crumbs', 'aria-label': 'Útvonal' }, h('a', { href: BASE }, 'Főoldal'), h('span', { class: 'sep' }, '›'), h('a', { href: BASE + '#jatekok' }, 'Játékok'), h('span', { class: 'sep' }, '›'), h('span', { 'aria-current': 'page' }, page.title)), h('span', { class: 'whochip' }, 'Gyakorol: ' + profiles[active].name)),
    h('header', { class: 'page-head' }, h('span', { class: 'subj-ico', html: SUBJ_ICON.jatek }), h('div', null, h('h1', null, page.title), h('p', { class: 'mute' }, page.blurb))),
    list.length ? h('div', { class: 'panel' },
      h('h3', null, `${list.length} feladat vár gyakorlásra`),
      h('ul', { class: 'misslist' }, Object.entries(byPage).map(([p, n]) => h('li', null, h('span', null, pageLabel(p)), h('b', null, `${n} db`)))),
      h('div', { class: 'actions', style: 'justify-content:flex-start' }, h('button', { class: 'btn primary', onclick: () => startMistakes(page) }, `Gyakorlás (${Math.min(10, list.length)} feladat)`), clear))
      : h('div', { class: 'panel empty' }, h('div', { class: 'big-emoji' }, '🎉'), h('h3', null, 'Nincs hibás feladat!'), h('p', { class: 'mute' }, 'Ha egy feladat elsőre nem sikerül, ide kerül, és később újra gyakorolhatod.'), h('a', { class: 'btn primary', href: BASE, style: 'text-decoration:none;align-self:flex-start' }, 'Gyakorlás'))
  );
}
function startMistakes(page) {
  const all = getMistakes(), pickd = shuffle(all).slice(0, 10);
  let fixed = 0;
  startList({
    page, title: 'Hibáim', list: pickd.map(m => ({ ...m.q, _page: m.p, _topic: m.t, _mk: m.k })), back: () => hibakView(page),
    onAnswer: (q, first) => { if (first) { fixed++; setMistakes(getMistakes().filter(m => m.k !== q._mk)); } },
    onFinish: s => {
      const left = getMistakes().length; markDay();
      mount(h('div', { class: 'qcard results' },
        h('h2', null, `${fixed} hibát kijavítottál`),
        h('div', { class: 'pop sz-trophy', html: fixed === s.total ? '🏆' : '⭐' }),
        h('p', { class: 'mute' }, left ? `Még ${left} feladat van a listán.` : 'Elfogyott a lista, szép munka!'),
        h('div', { class: 'actions' }, left ? h('button', { class: 'btn primary', onclick: () => startMistakes(page) }, 'Még egy kör') : null, h('button', { class: 'btn', onclick: () => hibakView(page) }, 'Vissza'))));
    }
  });
}

/* ---------- hub section ---------- */
const pageLabel = id => { const p = PAGES[id]; if (!p) return id; return p.grade ? `${SUBJ_NAV[subjOf(id)][0]} · ${p.grade}. osztály` : p.title; };
function hubExtras() {
  const n = getMistakes().length;
  const cards = [
    ['jatek-szorzo', '🏆', 'Szorzótábla-bajnok', 'Egy perc, minél több szorzás. Döntsd meg a rekordodat!'],
    ['jatek-ora', '🕒', 'Óra-mester', 'Egész és fél óráktól a percre pontos időig.'],
    ['jatek-penz', '🪙', 'Pénzszámolás', 'Forint érmék és bankjegyek, visszajáró.'],
    ['jatek-hibak', '🔁', 'Hibáim gyakorlása', n ? `${n} feladat vár újra rád.` : 'Ide kerülnek a nehezebb feladatok.']
  ];
  return [h('section', { class: 'subject subj-jatek', id: 'jatekok' },
    h('div', { class: 'subj-head' }, h('span', { class: 'subj-ico', html: SUBJ_ICON.jatek }), h('div', null, h('h2', null, 'Játékok és gyakorló módok'), h('p', { class: 'mute' }, 'Minden osztálynak: szorzótábla, óra, pénz és a saját hibáid.'))),
    h('div', { class: 'grades modes' }, cards.map(([id, em, t, d]) => h('a', { class: 'grade mode', href: pageUrl(id) }, h('span', { class: 'mode-ico', 'aria-hidden': 'true' }, em), h('span', { class: 'mode-t' }, t), h('span', { class: 'mute' }, d), h('span', { class: 'go' }, 'Indítás →'))))),
    h('a', { class: 'parent-cta', href: BASE + 'szuloknek/' }, h('span', { class: 'pc-ico', 'aria-hidden': 'true' }, '👪'), h('span', null, h('b', null, 'Szülőknek és tanítóknak'), h('span', { class: 'mute' }, 'Haladás gyerekenként, nyomtatható feladatlapok, megosztható feladatsorok, telepítés offline használatra.')), h('span', { class: 'go' }, '→'))];
}

/* ===== Szülőknek és tanítóknak: hibák, haladás, nyomtatás, megosztás, telepítés ===== */

/* ---------- remembered mistakes (per child, on this device) ---------- */
const MKEY = () => `tt.${active}.miss`;
const getMistakes = () => store.get(MKEY(), []);
const setMistakes = l => store.set(MKEY(), l);
function rememberMistake(page, topic, q) {
  if (!page || !q || q.type === 'read' || q.autoSpeak || page.id === 'jatek-hibak') return;
  const clean = JSON.parse(JSON.stringify(q)); delete clean._mk; delete clean._page; delete clean._topic;
  const k = (String(q.prompt) + '|' + JSON.stringify(q.answer) + '|' + String(q.visual || '').length).slice(0, 400);
  const l = getMistakes().filter(m => m.k !== k);
  l.push({ k, p: page.id, t: topic && topic.id, q: clean, d: Date.now() });
  setMistakes(l.slice(-40));
}

/* ---------- reproducible question sets (same seed → same questions on every device) ---------- */
function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function withSeed(seed, fn) { const orig = Math.random; Math.random = mulberry32(seed); try { return fn(); } finally { Math.random = orig; } }
const newSeed = () => Math.floor(Math.random() * 1e9) + 1;
function printable(t) {
  if (t._printable === undefined) {
    try { const q = withSeed(7, () => t.gen(1)); t._printable = !!q && q.type !== 'read' && !q.autoSpeak; } catch (e) { t._printable = false; }
  }
  return t._printable;
}
const SET_PAGES = () => Object.values(PAGES).filter(p => p.topics && p.topics.some(t => t.gen && printable(t)));
function readSpec() {
  const u = new URLSearchParams(location.search), page = PAGES[u.get('p')];
  if (!page || !page.topics) return null;
  const ids = (u.get('t') || '').split(',').filter(Boolean);
  const topics = page.topics.filter(t => ids.includes(t.id) && t.gen && printable(t));
  if (!topics.length) return null;
  const level = Math.min(3, Math.max(1, Number(u.get('l')) || 1)), n = Math.min(40, Math.max(5, Number(u.get('n')) || 10)), seed = (Number(u.get('s')) >>> 0) || 1;
  const letters = u.get('b') ? u.get('b').split(',').filter(g => ALL_G.includes(g)) : null;
  return { page, topics, level, n, seed, letters: letters && letters.length >= 4 ? letters : null, key: u.get('k') !== '0' };
}
function specQuery(sp) {
  const q = new URLSearchParams({ p: sp.page.id, t: sp.topics.map(t => t.id).join(','), l: sp.level, n: sp.n, s: sp.seed });
  if (sp.letters) q.set('b', sp.letters.join(','));
  if (sp.key === false) q.set('k', '0');
  return q.toString();
}
function genList(sp) {
  if (sp.letters) window.LETTERS_OVERRIDE = sp.letters;
  try {
    return withSeed(sp.seed, () => {
      const out = [], seen = new Set(), per = Math.ceil(sp.n / sp.topics.length);
      for (const t of sp.topics) for (let i = 0; i < per && out.length < sp.n; i++) {
        let q, key, g = 0;
        for (const L of [sp.level, sp.level - 1, sp.level + 1, sp.level - 2, sp.level + 2].filter(L => L >= 1 && L <= 3)) { g = 0; do { q = t.gen(L); key = qKey(q); } while (seen.has(key) && g++ < 40); if (!seen.has(key)) break; }
        seen.add(key); out.push({ ...q, _topic: t.id });
      }
      return out;
    });
  } finally { if (sp.letters) delete window.LETTERS_OVERRIDE; }
}
const levelName = l => ['', 'könnyű', 'közepes', 'nehéz'][l];

/* ---------- static (printable) rendering of a question ---------- */
const stripTags = s => String(s ?? '').replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const printPrompt = s => String(s || '')
  .replace(/Koppints az összes/g, 'Karikázd be az összes')
  .replace('Rakd ki a szót a képhez!', 'Írd le a kép nevét ezekből a betűkből!')
  .replace('Rakd betűrendbe a szavakat! Koppints rájuk sorban.', 'Írd le a szavakat betűrendben!')
  .replace(/ Koppints (rá a térképen|a pontra|a megyére)!/g, '').replace(/Koppints arra az országra/g, 'Színezd ki azt az országot').replace(/ Koppints rájuk sorban\./g, ' Írd le őket sorban!');
function staticQ(q, i) {
  if (q.type === 'lab') q = { ...q, type: 'choice' };
  const body = h('div', { class: 'pq-b' }, h('div', { class: 'pq-p', html: printPrompt(q.prompt) }));
  if (q.visual) body.append(h('div', { class: 'pq-v', html: expandVis(q.visual) }));
  if (q.type === 'choice') body.append(h('div', { class: 'pq-o' }, q.options.map((o, k) => h('span', { class: 'pq-opt' }, h('b', null, 'ABCDEF'[k] + ')'), h('span', { html: o.html })))));
  else if (q.type === 'input') body.append(h('div', { class: 'pq-a' }, 'Válasz: ', h('span', { class: 'pq-line' })));
  else if (q.type === 'find') body.append(h('div', { class: 'pq-grid' }, q.cells.map(c => h('span', null, c))));
  else if (q.type === 'sort') body.append(h('div', { class: 'pq-words' }, q.items.map(it => h('span', null, it.text))), h('div', { class: 'pq-sort', style: `--n:${q.bins.length}` }, q.bins.map(b => h('div', null, b.label))));
  else if (q.type === 'label') { const f = h('div', { class: 'pq-lfig', html: q.img }); q.spots.forEach((s, k) => f.append(h('span', { style: `left:${s.x}%;top:${s.y}%` }, String(k + 1)))); body.append(f, h('div', { class: 'pq-words' }, 'Írd a számok mellé: ', ...q.labels.map(l => h('span', null, l.text)))); }
  else if (q.type === 'numline') body.append(h('div', { class: 'pq-v pq-map', html: numlineSvg({ ...q, type: 'x' }, null) }), h('div', { class: 'pq-a' }, 'Jelöld be nyíllal a számegyenesen!'));
  else if (q.type === 'set' && q.kind === 'clock') body.append(h('div', { class: 'pq-v', html: clockSvg(12, 0, 150).replace(/<line x1="70" y1="70"[^>]*\/>/g, '') }), h('div', { class: 'pq-a' }, 'Rajzold be a mutatókat!'));
  else if (q.type === 'set') body.append(h('div', { class: 'pq-v', html: q.kind === 'thermo' ? thermo(-10).replace(/<rect x="52"[^>]*class="f-red"\/>/, '') : compass(null, [0, 2, 4, 6]) }), h('div', { class: 'pq-a' }, q.kind === 'thermo' ? 'Színezd be a hőmérőt a megfelelő magasságig!' : 'Rajzold be a nyilat!'));
  else if (q.type === 'map') body.append(h('div', { class: 'pq-v pq-map', html: q.map === 'region' ? regionMap() : huMap({ dots: q.dots, labels: q.pick === 'dot' ? 'num' : false }) }), h('div', { class: 'pq-a' }, q.pick === 'dot' ? 'Írd ide a helyes pont számát: ' : 'Színezd ki a térképen!', q.pick === 'dot' ? h('span', { class: 'pq-box' }) : ''));
  else if (q.type === 'riddle') body.append(h('ol', { class: 'pq-clues' }, q.clues.map(c => h('li', null, c))), h('div', { class: 'pq-o' }, q.options.map((o, k) => h('span', { class: 'pq-opt' }, h('b', null, 'ABCDEF'[k] + ')'), h('span', { html: o.html })))));
  else if (q.type === 'build') {
    const words = q.answer.some(x => x.length > 3);
    body.append(h('div', { class: 'pq-tiles' }, q.tiles.map(t => h('span', null, t))), h('div', { class: 'pq-a' }, words ? h('span', { class: 'pq-line wide' }) : q.answer.map(() => h('span', { class: 'pq-box' }))));
  }
  return h('div', { class: 'pq' }, h('div', { class: 'pq-n' }, `${i + 1}.`), body);
}
function keyText(q) {
  if (q.type === 'lab') q = { ...q, type: 'choice' };
  if (q.type === 'choice') { const k = q.options.findIndex(o => o.value === q.answer); const txt = stripTags(q.options[k] && q.options[k].html); return `${'ABCDEF'[k]})${txt ? ' ' + txt : q.answerText ? ' ' + stripTags(q.answerText) : ''}`; }
  if (q.type === 'find') return `${q.targets.length} db: ${q.targets.map(i => i + 1).join(', ')}. hely`;
  if (q.type === 'build') return q.answer.join(q.answer.some(x => x.length > 3) ? ', ' : '');
  if (q.type === 'sort' || q.type === 'label' || q.type === 'set') return stripTags(String(q.answerText).replace(/<br>/g, '; '));
  if (q.type === 'numline') return String(q.answer).replace('-', '−');
  if (q.type === 'map') return q.pick === 'dot' ? `${q.dots.indexOf(q.answer) + 1}. pont: ${q.answer}` : q.answer;
  if (q.type === 'riddle') { const k = q.options.findIndex(o => o.value === q.answer); return `${'ABCDEF'[k]}) ${q.answer}`; }
  return String(q.answer).replace('-', '−');
}

/* ---------- /nyomtatas/ : printable worksheet ---------- */
VIEWS.nyomtatas = () => {
  runCleanups();
  const sp = readSpec();
  if (!sp) return mount(h('div', { class: 'panel' }, h('h2', null, 'Hiányos feladatlap-beállítás'), h('p', { class: 'mute' }, 'Állítsd össze a feladatlapot a szülői oldalon.'), h('a', { class: 'btn primary', href: BASE + 'szuloknek/', style: 'text-decoration:none;align-self:flex-start' }, 'Szülőknek és tanítóknak')));
  const qs = genList(sp);
  const keyBox = h('input', { type: 'checkbox', id: 'withkey' }); keyBox.checked = sp.key;
  const keyEl = h('section', { class: 'pkey' }, h('h2', null, 'Megoldókulcs'), h('ol', null, qs.map(q => h('li', { html: keyText(q) }))));
  keyEl.hidden = !sp.key;
  keyBox.addEventListener('change', () => { keyEl.hidden = !keyBox.checked; sp.key = keyBox.checked; history.replaceState(null, '', '?' + specQuery(sp)); });
  const label = pageLabel(sp.page.id);
  mount(
    h('div', { class: 'bar no-print' },
      h('a', { class: 'btn small', href: BASE + 'szuloknek/', style: 'text-decoration:none' }, '← Vissza'),
      h('div', { class: 'chips' },
        h('label', { class: 'chip', for: 'withkey' }, keyBox, ' Megoldókulcs'),
        h('button', { class: 'btn small', onclick: () => { sp.seed = newSeed(); history.replaceState(null, '', '?' + specQuery(sp)); VIEWS.nyomtatas(); } }, 'Új feladatok'),
        h('button', { class: 'btn primary small', onclick: () => window.print() }, '🖨 Nyomtatás'))),
    h('article', { class: 'sheet' },
      h('header', { class: 'sheet-head' },
        h('div', null, h('div', { class: 'sheet-brand', html: `${LOGO_SMALL} Kockafüzet` }), h('h1', null, label), h('p', null, `${sp.topics.map(t => t.name).join(', ')} · ${qs.length} feladat · ${levelName(sp.level)}`)),
        h('div', { class: 'sheet-name' }, h('span', null, 'Név:'), h('span', { class: 'pq-line' }), h('span', null, 'Dátum:'), h('span', { class: 'pq-line' }))),
      h('div', { class: 'pqs' }, qs.map(staticQ))),
    keyEl);
};
const LOGO_SMALL = '<svg viewBox="0 0 40 40" width="20" height="20" aria-hidden="true"><rect width="40" height="40" rx="11" fill="#3563e9"/><path d="M12 21l5.5 5.5L29 14" fill="none" stroke="#ffc93c" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* ---------- /feladatsor/ : shared set for a class ---------- */
VIEWS.feladatsor = () => {
  runCleanups();
  const sp = readSpec();
  if (!sp) return mount(h('div', { class: 'panel' }, h('h2', null, 'Ez a feladatsor-link hiányos'), h('p', { class: 'mute' }, 'Kérd el újra a linket a tanítótól, vagy gyakorolj a főoldalon.'), h('a', { class: 'btn primary', href: BASE, style: 'text-decoration:none;align-self:flex-start' }, 'Főoldal')));
  const list = genList(sp), rkey = `tt.${active}.set.${sp.page.id}.${sp.seed}`, prev = store.get(rkey, null);
  const start = () => startList({
    page: sp.page, title: 'Feladatsor', list, level: sp.level, back: () => VIEWS.feladatsor(),
    onAnswer: (q, first) => { if (!first) rememberMistake(sp.page, { id: q._topic }, q); },
    onFinish: s => {
      const res = { c: s.correct, n: s.total, d: Date.now() }; store.set(rkey, res); markDay();
      const when = new Date(res.d).toLocaleString('hu-HU', { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });
      mount(h('div', { class: 'qcard results' },
        h('p', { class: 'mute' }, `Feladatsor · ${pageLabel(sp.page.id)}`),
        h('h2', null, `${s.correct} / ${s.total} jó válasz`),
        h('div', { class: 'dots big', 'aria-hidden': 'true' }, s.res.map(r => h('i', { class: r }))),
        h('p', { class: 'mute' }, `${profiles[active].name} · ${when}. Ezt az eredményt megmutathatod a tanítódnak.`),
        h('div', { class: 'actions' }, h('button', { class: 'btn primary', onclick: start }, 'Újra'), h('a', { class: 'btn', href: BASE, style: 'text-decoration:none' }, 'Főoldal'))));
    }
  });
  mount(
    h('header', { class: 'page-head' }, h('span', { class: 'subj-ico', html: SUBJ_ICON[subjOf(sp.page.id)] || SUBJ_ICON.jatek }), h('div', null, h('p', { class: 'mute' }, 'Tanítói feladatsor'), h('h1', null, pageLabel(sp.page.id)), h('p', { class: 'mute' }, `${sp.topics.map(t => t.name).join(', ')} · ${list.length} feladat · ${levelName(sp.level)}`))),
    profileBar(() => VIEWS.feladatsor()),
    h('div', { class: 'panel' },
      h('p', null, 'Mindenki ugyanazokat a feladatokat kapja. A végén megjelenik az eredményed.'),
      prev ? h('p', { class: 'mute' }, `Legutóbbi eredményed: ${prev.c} / ${prev.n}.`) : null,
      h('div', { class: 'actions', style: 'justify-content:flex-start' }, h('button', { class: 'btn primary', onclick: start }, 'Kezdés'))));
};

/* ---------- /szuloknek/ : progress, worksheets, share links, install ---------- */
let installEvt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (document.body.dataset.page === 'szulo' && !S) VIEWS.szulo(); });

function progressPanel() {
  const rows = [];
  let rounds = 0, stars = 0;
  for (const p of Object.values(PAGES)) for (const t of p.topics || []) {
    const plays = store.get(pk(p.id, t.id, 'plays'), 0); if (!plays) continue;
    const last = store.get(pk(p.id, t.id, 'last'), null), st = store.get(pk(p.id, t.id, 'stars'), 0), d = store.get(pk(p.id, t.id, 'date'), 0);
    rounds += plays; stars += st; rows.push({ p, t, plays, last, st, d, of: t.total || 10 });
  }
  const miss = getMistakes().length;
  if (!rows.length) return h('div', { class: 'panel empty' }, h('h3', null, 'Még nincs eredmény ezen az eszközön'), h('p', { class: 'mute' }, 'Amint a gyerek befejez egy kört, itt látod, melyik téma megy jól, és melyiket érdemes még gyakorolni.'));
  rows.sort((a, b) => b.d - a.d);
  const weak = rows.filter(r => r.last !== null && r.last / r.of < .7);
  const fmtD = d => d ? new Date(d).toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' }) : '';
  return h('div', { class: 'panel' },
    h('div', { class: 'kpis' },
      h('div', null, h('b', null, `${weekInfo().count} / ${GOAL}`), h('span', null, 'gyakorló nap ezen a héten')),
      h('div', null, h('b', null, String(rounds)), h('span', null, 'befejezett kör')),
      h('div', null, h('b', null, String(stars)), h('span', null, 'csillag')),
      h('div', null, h('b', null, String(weak.length)), h('span', null, 'gyakorlandó téma')),
      h('a', { href: pageUrl('jatek-hibak') }, h('b', null, String(miss)), h('span', null, 'hibás feladat a listán'))),
    weak.length ? h('div', { class: 'hint' }, h('b', null, 'Érdemes gyakorolni: '), weak.slice(0, 6).map(r => `${r.t.name} (${pageLabel(r.p.id)})`).join(', ') + '.') : null,
    h('div', { class: 'scroll' }, h('table', { class: 'prog stack' },
      h('thead', null, h('tr', null, ['Téma', 'Csillag', 'Legutóbb', 'Körök', 'Dátum'].map(x => h('th', null, x)))),
      h('tbody', null, rows.map(r => h('tr', { class: r.last !== null && r.last / r.of < .7 ? 'weak' : '' },
        h('td', { 'data-l': 'Téma' }, h('a', { href: pageUrl(r.p.id) }, r.t.name), h('small', null, pageLabel(r.p.id))),
        h('td', { 'data-l': 'Csillag', html: starsHtml(r.st) }), h('td', { 'data-l': 'Legutóbb' }, r.last === null ? '–' : `${r.last} / ${r.of}`), h('td', { 'data-l': 'Körök' }, String(r.plays)), h('td', { 'data-l': 'Dátum' }, fmtD(r.d))))))));
}

function setBuilder() {
  const pages = SET_PAGES();
  const st = store.get('tt.builder', { p: 'matek-2', t: [], l: 1, n: 10 });
  let page = PAGES[st.p] && pages.includes(PAGES[st.p]) ? PAGES[st.p] : pages[0];
  let chosen = new Set(st.t.filter(id => page.topics.some(t => t.id === id)));
  if (!chosen.size) chosen.add(page.topics.find(t => printable(t)).id);
  let level = st.l, n = st.n;
  const save = () => store.set('tt.builder', { p: page.id, t: [...chosen], l: level, n });
  const wrap = h('div', { class: 'panel builder' });
  const out = h('div', { class: 'share-out', hidden: true });
  const spec = () => ({ page, topics: page.topics.filter(t => chosen.has(t.id)), level, n, seed: newSeed(), letters: page.id === 'magyar-1' ? [...Lset()] : null, key: true });
  const draw = () => {
    const sel = h('select', { id: 'b-page', onchange: e => { page = PAGES[e.target.value]; chosen = new Set([page.topics.find(t => printable(t)).id]); save(); draw(); } });
    [['Matematika', 'matek'], ['Magyar', 'magyar'], ['Környezetismeret', 'kornyezet'], ['Játékok', 'jatek']].forEach(([lab, s]) => {
      const g = h('optgroup', { label: lab });
      pages.filter(p => subjOf(p.id) === s).forEach(p => { const o = h('option', { value: p.id }, pageLabel(p.id)); if (p === page) o.selected = true; g.append(o); });
      if (g.children.length) sel.append(g);
    });
    const tchips = h('div', { class: 'chips' }, page.topics.filter(t => printable(t)).map(t => h('button', { class: 'chip', 'aria-pressed': String(chosen.has(t.id)), onclick: () => { chosen.has(t.id) ? chosen.size > 1 && chosen.delete(t.id) : chosen.add(t.id); save(); draw(); } }, t.name)));
    const seg = (opts, cur, set) => h('div', { class: 'chips' }, opts.map(([v, lab]) => h('button', { class: 'chip', 'aria-pressed': String(cur === v), onclick: () => { set(v); save(); draw(); } }, lab)));
    wrap.replaceChildren(
      h('h3', null, 'Feladatlap és megosztható feladatsor'),
      h('p', { class: 'mute' }, 'Válaszd ki az évfolyamot és a témákat. Nyomtatható lapot kapsz megoldókulccsal, vagy linket, amellyel minden gyerek ugyanazokat a feladatokat oldja meg a saját eszközén.'),
      h('label', { class: 'field-l', for: 'b-page' }, 'Évfolyam és tantárgy'), sel,
      h('div', { class: 'field-l' }, 'Témák'), tchips,
      h('div', { class: 'field-l' }, 'Nehézség'), seg([[1, 'Könnyű'], [2, 'Közepes'], [3, 'Nehéz']], level, v => level = v),
      h('div', { class: 'field-l' }, 'Feladatok száma'), seg([[10, '10'], [20, '20'], [30, '30']], n, v => n = v),
      h('div', { class: 'actions', style: 'justify-content:flex-start' },
        h('a', { class: 'btn primary', href: '#', onclick: e => { e.preventDefault(); location.href = BASE + 'nyomtatas/?' + specQuery(spec()); } }, '🖨 Feladatlap nyomtatáshoz'),
        h('button', { class: 'btn', onclick: () => showLink(spec()) }, '🔗 Megosztható link')),
      out);
  };
  const showLink = sp => {
    const url = `${location.origin}${BASE}feladatsor/?${specQuery(sp)}`;
    const inp = h('input', { type: 'text', readonly: true, value: url, 'aria-label': 'Feladatsor linkje', onfocus: e => e.target.select() });
    const msg = h('span', { class: 'mute', 'aria-live': 'polite' });
    out.hidden = false;
    out.replaceChildren(h('div', { class: 'field' }, inp, h('button', { class: 'btn small', onclick: async () => { try { await navigator.clipboard.writeText(url); msg.textContent = 'Kimásolva!'; } catch (e) { inp.select(); msg.textContent = 'Jelöld ki és másold ki a linket.'; } } }, 'Másolás')),
      msg, h('p', { class: 'mute' }, 'Küldd el a linket a szülőknek vagy a gyerekeknek. Mindenki ugyanazt a feladatsort kapja; a végén megjelenik az eredmény, amit megmutathatnak.'),
      h('a', { href: url, target: '_blank', rel: 'noopener' }, 'Kipróbálom →'));
  };
  draw();
  return wrap;
}

function installPanel() {
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const ready = 'serviceWorker' in navigator && navigator.serviceWorker.controller;
  return h('div', { class: 'panel' },
    h('h3', null, 'Telepítés és használat internet nélkül'),
    h('p', null, standalone ? 'A Kockafüzet már telepítve van ezen az eszközön.' : 'A Kockafüzet alkalmazásként is telepíthető: ikon kerül a kezdőképernyőre, és az első betöltés után internet nélkül is működik.'),
    h('p', { class: 'mute' }, ready ? '✓ Ezen az eszközön már internet nélkül is használható.' : 'Az oldal az első látogatás után elmenti magát; egy újratöltés után internet nélkül is megy.'),
    standalone ? null : installEvt ? h('div', { class: 'actions', style: 'justify-content:flex-start' }, h('button', { class: 'btn primary', onclick: async () => { installEvt.prompt(); try { await installEvt.userChoice; } catch (e) {} installEvt = null; VIEWS.szulo(); } }, '⬇ Telepítés'))
      : h('ul', { class: 'howto' }, ios ? h('li', null, 'iPhone, iPad (Safari): koppints a Megosztás gombra, majd a „Főképernyőhöz adás” pontra.') : null,
        h('li', null, 'Android (Chrome): a jobb felső menüben válaszd az „Alkalmazás telepítése” vagy „Hozzáadás a kezdőképernyőhöz” pontot.'),
        h('li', null, 'Számítógépen (Chrome, Edge): a címsor jobb oldalán lévő telepítés ikonra kattints.')));
}

VIEWS.szulo = () => {
  runCleanups();
  mount(
    h('div', { class: 'bar' }, h('nav', { class: 'crumbs', 'aria-label': 'Útvonal' }, h('a', { href: BASE }, 'Főoldal'), h('span', { class: 'sep' }, '›'), h('span', { 'aria-current': 'page' }, 'Szülőknek és tanítóknak'))),
    h('header', { class: 'page-head parent' }, h('span', { class: 'subj-ico' }, '👪'), h('div', null, h('h1', null, 'Szülőknek és tanítóknak'), h('p', { class: 'mute' }, 'Haladás gyerekenként, nyomtatható feladatlapok, megosztható feladatsorok. Minden adat csak ezen az eszközön marad.'))),
    h('h2', null, 'Haladás'),
    profileBar(() => VIEWS.szulo()),
    progressPanel(),
    setBuilder(),
    installPanel());
};

/* ===== Így működik: step-by-step worked examples ===== */
// Hungarian suffix -n/-on/-en/-ön after a clock number (a 3-on, az 5-ön, a 12-n)
const onN = n => n + '-' + ({ 1: 'en', 2: 'n', 3: 'on', 4: 'en', 5: 'ön', 6: 'on', 7: 'en', 8: 'on', 9: 'en', 10: 'en', 11: 'en', 12: 'n' }[n] || 'n');
const PLACES = ['egyesek', 'tízesek', 'százasok', 'ezresek', 'tízezresek'];
const num = s => Number(String(s).replace(/[\s ]/g, ''));

/* ---------- work out which explanation fits a question ---------- */
function deriveEx(q, pageId, topicId) {
  if (!q) return null;
  const P = String(q.prompt || ''), V = String(q.visual || ''), A = q.answer;
  let m;
  if ((m = V.match(/<div class="col"><div>\s*([\d]+)<\/div><div class="u">\s*([+−·])\s+(\d+)<\/div>/))) {
    const a = num(m[1]), b = num(m[3]);
    if (m[2] === '+') return { k: 'coladd', a, b };
    if (m[2] === '−' && a >= b) return { k: 'colsub', a, b };
    return null;
  }
  if (topicId !== 'place' && (m = P.match(/^(\d[\d\s]*) ([+−]) (\d[\d\s]*) = <span class="blank">/))) {
    const a = num(m[1]), b = num(m[3]);
    if (m[2] === '+') return { k: 'add', a, b };
    if (a >= b) return { k: 'sub', a, b };
  }
  if ((m = P.match(/^(\d+) · (\d+) = <span class="blank">/)) && +m[1] <= 10 && +m[2] <= 10) return { k: 'mul', a: +m[1], b: +m[2] };
  if ((m = P.match(/^(\d+) : (\d+) = /)) && +m[1] <= 100 && +m[2] <= 10 && +m[2] >= 2) return { k: 'divrem', a: +m[1], b: +m[2] };
  if ((m = P.match(/^Mennyi az? (\d+) (fele|harmada|negyede|ötöde|hatoda|nyolcada|tizede)\?/))) {
    const n = { fele: 2, harmada: 3, negyede: 4, 'ötöde': 5, hatoda: 6, nyolcada: 8, tizede: 10 }[m[2]];
    return +m[1] <= 100 ? { k: 'fracof', W: +m[1], n, kk: 1 } : null;
  }
  if ((m = P.match(/(\d+) <span class="frac"><span>(\d+)<\/span><span>(\d+)<\/span><\/span> része/)) && +m[1] <= 100) return { k: 'fracof', W: +m[1], n: +m[3], kk: +m[2] };
  if (/^Mekkora része van/.test(P) && typeof A === 'string' && (m = A.match(/^(\d+)\/(\d+)$/))) return { k: 'pie', kk: +m[1], n: +m[2] };
  const clockTopic = ['matek-1/clock', 'matek-2/clock', 'jatek-ora/half', 'jatek-ora/quarter', 'jatek-ora/five'].includes(`${pageId}/${topicId}`);
  if (clockTopic && typeof A === 'string') {
    if ((m = A.match(/^(\d{1,2}):(\d\d)$/))) return { k: 'clock', hh: +m[1], mm: +m[2] };
    if ((m = A.match(/^(\d+) óra$/))) return { k: 'clock', hh: +m[1], mm: 0 };
    if ((m = A.match(/^(negyed|fél|háromnegyed) (\d+)$/))) { const nx = +m[2], hh = nx === 1 ? 12 : nx - 1; return { k: 'clock', hh, mm: { negyed: 15, 'fél': 30, 'háromnegyed': 45 }[m[1]] }; }
  }
  if ((m = P.match(/^Melyik (?:betű )?hiányzik\? <b>(.*?)<span class="blank">…<\/span>(.*?)<\/b>/)) && typeof A === 'string') {
    const w = m[1] + A + m[2], i = m[1].length, vowel = /^[aáeéiíoóöőuúüű]$/.test(A), dbl = /^(.)\1$/.test(A);
    if (vowel || dbl || (A.length === 1 && q.options && q.options.some(o => o.value === A + A))) return { k: 'length', w, i, g: A, vowel };
  }
  if ((m = P.match(/(?:Hány szótagú ez a szó|Hogyan választjuk el ezt a szót): <b>([^<]+)<\/b>/) || P.match(/(?:Hány szótagú|Hogyan választjuk el) az? <b>([^<]+)<\/b> szó/))) {
    const plain = m[1], hy = (typeof HYPH2 !== 'undefined' ? HYPH2 : []).concat(HYPH).find(x => x.replace(/-/g, '') === plain);
    if (hy) return { k: 'syl', w: hy };
  }
  return null;
}

/* ---------- drawing helpers ---------- */
function jumpLine(start, jumps, upto) {
  const pts = [start]; let v = start; jumps.forEach(j => { v += j; pts.push(v); });
  const lo0 = Math.min(...pts), hi0 = Math.max(...pts), span = hi0 - lo0;
  const unit = span > 300 ? 100 : span > 30 ? 10 : 1;
  const lo = Math.floor(lo0 / (unit * (unit === 1 ? 5 : 1))) * unit * (unit === 1 ? 5 : 1), hi = Math.ceil(hi0 / (unit * (unit === 1 ? 5 : 1))) * unit * (unit === 1 ? 5 : 1) || lo + 10;
  const W = 560, x = n => 24 + (n - lo) / (hi - lo) * (W - 48), y = 96;
  const tick = unit === 1 ? 1 : unit === 10 ? (hi - lo <= 120 ? 1 : 10) : 10, lab = unit === 1 ? 5 : unit === 10 ? 10 : 100;
  let s = `<line x1="${x(lo) - 12}" y1="${y}" x2="${x(hi) + 12}" y2="${y}" class="s-ink" stroke-width="3"/>`;
  if ((hi - lo) / tick <= 160) for (let n = lo; n <= hi; n += tick) { const big = n % lab === 0; s += `<line x1="${x(n)}" y1="${y - (big ? 9 : 5)}" x2="${x(n)}" y2="${y + (big ? 9 : 5)}" class="s-ink" stroke-width="${big ? 2.5 : 1.2}"/>`; }
  for (let n = lo; n <= hi; n += lab) s += `<text x="${x(n)}" y="${y + 30}" text-anchor="middle" font-size="14" class="f-ink">${n}</text>`;
  let p = start;
  jumps.slice(0, upto).forEach((j, i) => {
    const a = x(p), b = x(p + j), mid = (a + b) / 2, hgt = Math.min(60, Math.max(26, Math.abs(b - a) * .45));
    s += `<path d="M${a} ${y - 4} Q${mid} ${y - 4 - hgt * 2} ${b} ${y - 4}" fill="none" class="${j > 0 ? 's-blue' : 's-red'} ${i === upto - 1 ? 'ex-new' : ''}" stroke-width="3" marker-end="url(#ah)"/>`;
    s += `<text x="${mid}" y="${y - 10 - hgt}" text-anchor="middle" font-size="16" class="${j > 0 ? 'f-blue' : 'f-red'}" font-weight="700">${j > 0 ? '+' : '−'}${Math.abs(j)}</text>`;
    p += j;
  });
  s += `<circle cx="${x(start)}" cy="${y}" r="7" class="f-ink"/><circle cx="${x(p)}" cy="${y}" r="9" class="f-hi s-ink" stroke-width="2.5"/>`;
  s += `<text x="${x(p)}" y="${y + 52}" text-anchor="middle" font-size="18" font-weight="700" class="f-ink">${p}</text>`;
  return svg(W, 160, `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke" class="f-ink"/></marker></defs>${s}`, 'ex-svg');
}
function dotRows(rows, cols, showRows) {
  const r = 11, gap = 30, w = cols * gap + 20, hh = rows * gap + 20; let s = '';
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) s += `<circle cx="${20 + j * gap}" cy="${20 + i * gap}" r="${r}" class="${i < showRows ? (i === showRows - 1 ? 'f-hi s-ink ex-new' : 'f-blue') : 'f-none s-line'}" stroke-width="2"/>`;
  for (let i = 0; i < showRows; i++) s += `<text x="${cols * gap + 4}" y="${26 + i * gap}" font-size="14" class="f-ink">${(i + 1) * cols}</text>`;
  return svg(w + 30, hh, s, 'ex-svg');
}
function groupDots(total, size, showGroups) {
  const q = Math.floor(total / size), r = total % size, cols = Math.min(size, 5), rowsIn = Math.ceil(size / cols);
  const gw = cols * 18 + 14, gh = rowsIn * 18 + 14, per = Math.max(1, Math.floor(540 / (gw + 10)));
  let s = '', gi = 0;
  const place = k => [6 + (k % per) * (gw + 10), 6 + Math.floor(k / per) * (gh + 10)];
  for (; gi < q; gi++) {
    const [ox, oy] = place(gi), on = gi < showGroups;
    if (on) s += `<rect x="${ox}" y="${oy}" width="${gw}" height="${gh}" rx="10" class="f-soft s-blue ${gi === showGroups - 1 ? 'ex-new' : ''}" stroke-width="2"/>`;
    for (let d = 0; d < size; d++) s += `<circle cx="${ox + 14 + (d % cols) * 18}" cy="${oy + 14 + Math.floor(d / cols) * 18}" r="6.5" class="${on ? 'f-blue' : 'f-none s-line'}" stroke-width="1.5"/>`;
  }
  if (r) { const [ox, oy] = place(gi); for (let d = 0; d < r; d++) s += `<circle cx="${ox + 14 + (d % cols) * 18}" cy="${oy + 14 + Math.floor(d / cols) * 18}" r="6.5" class="${showGroups >= q ? 'f-red' : 'f-none s-line'}" stroke-width="1.5"/>`; }
  const rowsTot = Math.ceil((q + (r ? 1 : 0)) / per);
  return svg(Math.min(per, q + (r ? 1 : 0)) * (gw + 10) + 8, rowsTot * (gh + 10) + 8, s, 'ex-svg');
}
function colGrid(a, op, b, opt) {   // opt: { res: digits shown from right, cur: column index, carries: {col: '1'}, bplus: {col: '+1'} }
  const A = String(a), B = String(b), R = String(opt.full), n = Math.max(A.length, B.length, R.length);
  const cell = (txt, cls = '') => `<span class="cg ${cls}">${txt}</span>`;
  const colCls = i => (i === opt.cur ? ' cur' : '');
  const row = (str, from) => Array.from({ length: n }, (_, k) => { const i = n - 1 - k, ch = str[str.length - 1 - i]; return cell(ch !== undefined ? ch : '', colCls(i) + (from ? ' ' + from : '')); }).join('');
  const carry = Array.from({ length: n }, (_, k) => { const i = n - 1 - k; return cell(opt.carries && opt.carries[i] ? opt.carries[i] : '', 'carry' + colCls(i)); }).join('');
  const brow = Array.from({ length: n }, (_, k) => { const i = n - 1 - k, ch = B[B.length - 1 - i]; return cell((ch !== undefined ? ch : '') + (opt.bplus && opt.bplus[i] ? `<sup>${opt.bplus[i]}</sup>` : ''), colCls(i)); }).join('');
  const res = Array.from({ length: n }, (_, k) => { const i = n - 1 - k, ch = R[R.length - 1 - i]; return cell(i < opt.res && ch !== undefined ? ch : '', 'res' + colCls(i) + (i === opt.res - 1 ? ' ex-new' : '')); }).join('');
  return `<div class="cgrid" style="--n:${n}">${cell('')}${carry}${cell('')}${row(A)}${cell(op, 'op')}${brow}<span class="cline"></span>${cell('')}${res}</div>`;
}
function clockEx(hh, mm, mode) {
  let s = `<circle cx="70" cy="70" r="66" class="f-card s-ink" stroke-width="4"/>`;
  if (mode === 'min' || mode === 'all') { const ma = mm * 6 * Math.PI / 180, big = mm > 30 ? 1 : 0; if (mm > 0) s += `<path d="M70 70 L70 12 A58 58 0 ${big} 1 ${70 + 58 * Math.sin(ma)} ${70 - 58 * Math.cos(ma)} Z" class="f-hi ex-new" opacity=".55"/>`; }
  for (let i = 0; i < 60; i++) { const a = i * 6 * Math.PI / 180, r1 = i % 5 ? 60 : 56; s += `<line x1="${70 + r1 * Math.sin(a)}" y1="${70 - r1 * Math.cos(a)}" x2="${70 + 63 * Math.sin(a)}" y2="${70 - 63 * Math.cos(a)}" class="s-ink" stroke-width="${i % 5 ? 1 : 2.5}"/>`; }
  for (let i = 1; i <= 12; i++) { const a = i * 30 * Math.PI / 180; s += `<text x="${70 + 45 * Math.sin(a)}" y="${70 - 45 * Math.cos(a) + 5}" text-anchor="middle" font-size="15" class="f-ink">${i}</text>`; }
  const ha = ((hh % 12) * 30 + mm * .5) * Math.PI / 180, ma = mm * 6 * Math.PI / 180;
  const hourOn = mode !== 'min', minOn = mode !== 'hour';
  s += `<line x1="70" y1="70" x2="${70 + 30 * Math.sin(ha)}" y2="${70 - 30 * Math.cos(ha)}" class="${hourOn ? 's-red' : 's-line'}" stroke-width="${mode === 'hour' ? 8 : 6}" stroke-linecap="round"/>`;
  s += `<line x1="70" y1="70" x2="${70 + 50 * Math.sin(ma)}" y2="${70 - 50 * Math.cos(ma)}" class="${minOn ? 's-blue' : 's-line'}" stroke-width="${mode === 'min' ? 6 : 3.5}" stroke-linecap="round"/>`;
  s += `<circle cx="70" cy="70" r="4" class="f-ink"/>`;
  return svg(140, 140, s, 'ex-svg ex-clock');
}
const tiles = (toks, cls = () => '', divs = new Set()) => `<div class="ltiles">${toks.map((g, i) => (divs.has(i) ? '<span class="ldiv ex-new">-</span>' : '') + `<span class="lt ${cls(i)}">${g}</span>`).join('')}</div>`;

/* ---------- explanations: each returns [{ v: visual html, t: caption }] ---------- */
const EXPLAIN = {
  add({ a, b }) {
    const s = a + b;
    if (a < 10 && b < 10 && s > 10) {
      const need = 10 - a, rest = b - need;
      return [
        { v: frames([[a, 'f-blue']]), t: `${a} + ${b} = ? Van ${a} kék pötty.` },
        { v: frames([[a, 'f-blue'], [need, 'f-red']]), t: `Töltsük fel a tízes keretet! A 10-hez még ${need} kell: ${a} + ${need} = 10.` },
        { v: frames([[a, 'f-blue'], [need, 'f-red'], [rest, 'f-hi']]), t: `A második számból már ${need} elfogyott, még ${rest} maradt.` },
        { v: frames([[a, 'f-blue'], [need, 'f-red'], [rest, 'f-hi']]), t: `10 + ${rest} = ${s}. Tehát ${a} + ${b} = ${s}.` }];
    }
    if (s <= 20) return [{ v: frames([[a, 'f-blue']]), t: `Van ${a} pötty.` }, { v: frames([[a, 'f-blue'], [b, 'f-red']]), t: `Hozzáteszünk még ${b} pöttyöt.` }, { v: frames([[a, 'f-blue'], [b, 'f-red']]), t: `Összesen ${s}. Tehát ${a} + ${b} = ${s}.` }];
    const unit = a >= 100 && b % 10 === 0 && b >= 100 ? 100 : 10;
    const t = b - b % unit, e = b % unit, nextR = Math.ceil((a + t) / unit) * unit, x = Math.min(e, nextR - (a + t)), y = e - x;
    const jumps = [t, x, y].filter(j => j > 0), steps = [{ v: jumpLine(a, jumps, 0), t: `${a} + ${b} = ? Induljunk el az első számtól a számegyenesen.` }];
    let cur = a, k = 0;
    if (t) { k++; steps.push({ v: jumpLine(a, jumps, k), t: `Előbb hozzáadjuk a ${unit === 100 ? 'százasokat' : 'tízeseket'}: ${cur} + ${t} = ${cur + t}.` }); cur += t; }
    if (x) { k++; steps.push({ v: jumpLine(a, jumps, k), t: y ? `Kiegészítjük a következő kerek ${unit === 100 ? 'százasig' : 'tízesig'}: ${cur} + ${x} = ${cur + x}.` : `Hozzáadjuk az egyeseket: ${cur} + ${x} = ${cur + x}.` }); cur += x; }
    if (y) { k++; steps.push({ v: jumpLine(a, jumps, k), t: `Hozzáadjuk, ami még maradt: ${cur} + ${y} = ${cur + y}.` }); cur += y; }
    steps.push({ v: jumpLine(a, jumps, jumps.length), t: `Megérkeztünk: ${a} + ${b} = ${s}.` });
    return steps;
  },
  sub({ a, b }) {
    const d = a - b;
    if (a <= 20 && b < 10 && a > 10 && a - b < 10) {
      const u = a - 10, rest = b - u;
      return [
        { v: frames([[a, 'f-blue']]), t: `${a} − ${b} = ? Van ${a} pötty: egy teli tízes keret és még ${u}.` },
        { v: frames([[10, 'f-blue'], [u, 'f-none s-red']]), t: `Előbb elveszünk ${u} pöttyöt, hogy éppen 10 maradjon.` },
        { v: frames([[10 - rest, 'f-blue'], [rest, 'f-none s-red']]), t: `Még ${rest} pöttyöt kell elvenni: 10 − ${rest} = ${d}.` },
        { v: frames([[d, 'f-blue']]), t: `Tehát ${a} − ${b} = ${d}.` }];
    }
    if (a <= 20) return [{ v: frames([[a, 'f-blue']]), t: `Van ${a} pötty.` }, { v: frames([[d, 'f-blue'], [b, 'f-none s-red']]), t: `Elveszünk ${b} pöttyöt.` }, { v: frames([[d, 'f-blue']]), t: `Maradt ${d}. Tehát ${a} − ${b} = ${d}.` }];
    const unit = a >= 100 && b % 100 === 0 ? 100 : 10;
    const t = b - b % unit, e = b % unit, low = Math.floor((a - t) / unit) * unit, x = Math.min(e, (a - t) - low), y = e - x;
    const jumps = [-t, -x, -y].filter(j => j < 0), steps = [{ v: jumpLine(a, jumps, 0), t: `${a} − ${b} = ? Induljunk el ${azN(a)} ${a} számtól, és lépjünk visszafelé.` }];
    let cur = a, k = 0;
    if (t) { k++; steps.push({ v: jumpLine(a, jumps, k), t: `Előbb elvesszük a ${unit === 100 ? 'százasokat' : 'tízeseket'}: ${cur} − ${t} = ${cur - t}.` }); cur -= t; }
    if (x) { k++; steps.push({ v: jumpLine(a, jumps, k), t: y ? `Visszalépünk a kerek ${unit === 100 ? 'százasig' : 'tízesig'}: ${cur} − ${x} = ${cur - x}.` : `Elvesszük az egyeseket: ${cur} − ${x} = ${cur - x}.` }); cur -= x; }
    if (y) { k++; steps.push({ v: jumpLine(a, jumps, k), t: `Elvesszük, ami még maradt: ${cur} − ${y} = ${cur - y}.` }); cur -= y; }
    steps.push({ v: jumpLine(a, jumps, jumps.length), t: `Megérkeztünk: ${a} − ${b} = ${d}.` });
    return steps;
  },
  mul({ a, b }) {
    const show = a <= 5 ? Array.from({ length: a }, (_, i) => i + 1) : [1, 2, 5, a].filter((v, i, arr) => arr.indexOf(v) === i);
    const st = show.map(k => ({ v: dotRows(a, b, k), t: k === a ? `${a === 1 ? `${a} · ${b} azt jelenti: 1 sor, benne ${b} pötty. ` : ''}${a} sor: ${a} · ${b} = ${a * b}.` : k === 1 ? `${a} · ${b} azt jelenti: ${a} sor, mindegyikben ${b} pötty. Az első sor: ${b}.` : k === 5 && a > 5 ? `5 sor: 5 · ${b} = ${5 * b}. Ezt könnyű megjegyezni!` : `${k} sor: ${Array(k).fill(b).join(' + ')} = ${k * b}.` }));
    if (a > 5 && a < 10) st.splice(st.length - 1, 0, { v: dotRows(a, b, a), t: `5 sorhoz jön még ${a - 5} sor: ${5 * b} + ${(a - 5) * b} = ${a * b}.` });
    if (a === 9) st.push({ v: dotRows(a, b, a), t: `Trükk: 9 sor = 10 sor − 1 sor: ${10 * b} − ${b} = ${9 * b}.` });
    return st;
  },
  divrem({ a, b }) {
    const q = Math.floor(a / b), r = a % b, small = a <= 60;
    const pic = k => small ? groupDots(a, b, k) : `<div class="ex-big">${a} : ${b}</div>`;
    const st = [{ v: pic(0), t: `${a} : ${b} = ? Hány ${esN(b)} csoportot tudunk kirakni ${a} pöttyből?` }];
    if (small) st.push({ v: pic(1), t: `Az első csoport: ${b} pötty.` });
    st.push({ v: pic(q), t: `Gondolj a szorzótáblára: ${q} · ${b} = ${q * b}${q < 10 && (q + 1) * b <= a + b - 1 ? `, de ${q + 1} · ${b} = ${(q + 1) * b} már több, mint ${a}` : ''}. Tehát ${q} csoport lesz.` });
    st.push({ v: pic(q), t: r ? `Kimaradt ${a} − ${q * b} = ${r} pötty: ez a maradék. A maradék mindig kisebb, mint ${b}. Tehát ${a} : ${b} = ${q}, maradék ${r}.` : `Nem maradt ki semmi. Tehát ${a} : ${b} = ${q}.` });
    return st;
  },
  coladd({ a, b }) {
    const A = String(a), B = String(b), full = a + b, n = Math.max(A.length, B.length), st = [];
    const carries = {}; let c = 0;
    st.push({ v: colGrid(a, '+', b, { full, res: 0, cur: -1, carries: {} }), t: 'Az azonos helyiértékek pontosan egymás alatt vannak. Jobbról balra, az egyesekkel kezdünk.' });
    for (let i = 0; i < n; i++) {
      const x = +(A[A.length - 1 - i] || 0), y = +(B[B.length - 1 - i] || 0), s = x + y + c;
      const parts = [x, y].concat(c ? [c] : []).join(' + ');
      const msg = `${cap(PLACES[i])}: ${parts} = ${s}. ` + (s >= 10 ? (i === n - 1 ? `Leírjuk: ${s}.` : `Leírjuk alulra: ${s % 10}, és maradt az 1. Ezt a következő oszlophoz adjuk.`) : `Leírjuk alulra: ${s}.`);
      c = s >= 10 ? 1 : 0;
      if (c && i < n - 1) carries[i + 1] = '1';
      st.push({ v: colGrid(a, '+', b, { full, res: s >= 10 && i === n - 1 ? i + 2 : i + 1, cur: i, carries: { ...carries } }), t: msg });
    }
    st.push({ v: colGrid(a, '+', b, { full, res: String(full).length, cur: -1, carries }), t: `Kész: ${a} + ${b} = ${full}.` });
    return st;
  },
  colsub({ a, b }) {
    const A = String(a), B = String(b), full = a - b, n = A.length, st = [], plus = {};
    let c = 0;
    st.push({ v: colGrid(a, '−', b, { full, res: 0, cur: -1 }), t: 'Jobbról balra haladunk. Minden oszlopban azt keressük: az alsó számhoz mennyit kell adni, hogy a felsőt kapjuk?' });
    for (let i = 0; i < n; i++) {
      const x = +A[A.length - 1 - i], y0 = +(B[B.length - 1 - i] || 0), y = y0 + c, big = y > x, target = big ? x + 10 : x, d = target - y;
      let msg = `${cap(PLACES[i])}: `;
      if (c) msg += `az alsó számjegyhez hozzáadjuk a maradt 1-et: ${y0} + 1 = ${y}. `;
      msg += `${hozN(y)} mennyit kell adni, hogy ${target} legyen? ${d}. `;
      msg += big ? `Leírjuk alulra: ${d}, és maradt az 1.` : `Leírjuk alulra: ${d}.`;
      if (c) plus[i] = '+1';
      st.push({ v: colGrid(a, '−', b, { full, res: i + 1, cur: i, bplus: { ...plus } }), t: msg.replace(/^(.)/, ch => ch.toUpperCase()) });
      c = big ? 1 : 0;
    }
    st.push({ v: colGrid(a, '−', b, { full, res: n, cur: -1, bplus: plus }), t: `Kész: ${a} − ${b} = ${full}. Ellenőrzés: ${full} + ${b} = ${a}.` });
    return st;
  },
  fracof({ W, n, kk }) {
    const one = W / n;
    const pic = k => { const cols = n, per = one, dcol = Math.min(per, 5), rws = Math.ceil(per / dcol); let s = ''; for (let g = 0; g < cols; g++) { const ox = 6 + g * (dcol * 16 + 18); s += `<rect x="${ox}" y="6" width="${dcol * 16 + 8}" height="${rws * 16 + 8}" rx="8" class="${k && g < kk ? 'f-hi' : 'f-soft'} s-line ${k && g === kk - 1 ? 'ex-new' : ''}" stroke-width="1.5"/>`; for (let d = 0; d < per; d++) s += `<circle cx="${ox + 12 + (d % dcol) * 16}" cy="${18 + Math.floor(d / dcol) * 16}" r="5.5" class="f-blue"/>`; } return svg(cols * (dcol * 16 + 18) + 6, rws * 16 + 22, s, 'ex-svg'); };
    const st = [{ v: pic(0), t: `${W} pöttyöt ${n} egyenlő részre osztunk.` }, { v: pic(1), t: `Egy rész: ${W} : ${n} = ${one}.` }];
    if (kk > 1) st.push({ v: pic(kk), t: `${kk} rész: ${one} · ${kk} = ${one * kk}.` });
    return st;
  },
  pie({ kk, n }) {
    return [{ v: pieSvg(n, 0).replace('class="vis', 'class="vis ex-svg'), t: `A kört ${n} egyenlő részre vágtuk. Ez a nevező: alul áll.` },
      { v: pieSvg(n, kk).replace('class="vis', 'class="vis ex-svg'), t: `Ebből ${kk} rész színes. Ez a számláló: felül áll.` },
      { v: `<div class="ex-big">${fr(kk, n)}</div>`, t: `Tehát a kör ${kk}/${n} része színes.` }];
  },
  clock({ hh, mm }) {
    const nx = hh % 12 + 1, pos = mm / 5;
    const st = [{ v: clockEx(hh, mm, 'hour'), t: mm === 0 ? `Először a kismutatót nézzük (piros, rövid). Pontosan ${azN(hh)} ${onN(hh)} áll.` : `Először a kismutatót nézzük (piros, rövid). ${cap(azN(hh))} ${hh} és ${azN(nx)} ${nx} között van, tehát már elmúlt ${hh} óra.` }];
    if (mm === 0) st.push({ v: clockEx(hh, mm, 'min'), t: 'A nagymutató (kék, hosszú) a 12-n áll: egész óra van.' });
    else if (Number.isInteger(pos)) st.push({ v: clockEx(hh, mm, 'min'), t: `A nagymutató (kék, hosszú) ${azN(pos)} ${onN(pos)} áll. Minden szám 5 perc, így ${pos} · 5 = ${mm} perc telt el.` });
    else st.push({ v: clockEx(hh, mm, 'min'), t: `A nagymutató (kék, hosszú) ${mm} percnél áll: számold ötösével a számokat, aztán egyesével a kis vonalakat.` });
    const say = mm === 0 ? `${hh} óra` : mm === 15 ? `Negyedóra telt el ${hh} óra után, úton vagyunk ${nx} óra felé. Ezért ezt mondjuk: negyed ${nx}.` : mm === 30 ? `Fél óra telt el: félúton vagyunk ${nx} óra felé. Ezért ezt mondjuk: fél ${nx}.` : mm === 45 ? `Háromnegyed óra telt el, mindjárt ${nx} óra. Ezért ezt mondjuk: háromnegyed ${nx}.` : `${hh} óra ${mm} perc van.`;
    st.push({ v: clockEx(hh, mm, 'all'), t: (mm === 0 ? `Tehát ${say} van.` : say) + ` Digitálisan: ${hh}:${String(mm).padStart(2, '0')}.` });
    return st;
  },
  length({ w, i, g, vowel }) {
    const tk = tok(w); let pos = 0, ti = 0; for (; ti < tk.length; ti++) { if (pos === i) break; pos += tk[ti].length; }
    const doubled = !vowel && /^(.)\1$/.test(g), isLong = vowel ? /[áéíóőúű]/.test(g) : doubled;
    const shortG = vowel ? ({ á: 'a', é: 'e', í: 'i', ó: 'o', ő: 'ö', ú: 'u', ű: 'ü' }[g] || g) : g[0], longG = vowel ? ({ a: 'á', e: 'é', i: 'í', o: 'ó', ö: 'ő', u: 'ú', ü: 'ű' }[g] || g) : g[0] + g[0];
    const hl = k => k === ti || (doubled && k === ti + 1) ? 'hl' : '';
    const bar = long => `<div class="lenbar ex-new"><span style="width:${long ? 86 : 32}%"></span><b>${long ? 'hosszú hang' : 'rövid hang'}</b></div>`;
    return [
      { v: tiles(tk), t: `Mondd ki lassan, hangosan: ${w}. Figyeld, melyik hang hogyan szól!`, say: w },
      { v: tiles(tk, hl) + bar(isLong), t: `A kiemelt hang ${isLong ? 'hosszan' : 'röviden'} szól.`, say: w },
      { v: tiles(tk, hl), t: vowel ? (isLong ? `Hosszú magánhangzó: ékezettel írjuk: ${longG}.` : `Rövid magánhangzó: ékezet nélkül írjuk: ${shortG}.`) : (isLong ? `Hosszú mássalhangzó: két betűvel írjuk: ${longG}.` : `Rövid mássalhangzó: egy betűvel írjuk: ${shortG}.`) + ` Helyesen: ${w}.` }];
  },
  syl({ w }) {
    const plain = w.replace(/-/g, ''), tk = tok(plain), V = new Set(['a', 'á', 'e', 'é', 'i', 'í', 'o', 'ó', 'ö', 'ő', 'u', 'ú', 'ü', 'ű']);
    const vi = tk.map((g, i) => V.has(g) ? i : -1).filter(i => i >= 0), bounds = []; w.split('-').reduce((acc, x) => { acc += tok(x).length; bounds.push(acc); return acc; }, 0); bounds.pop();
    const vcls = k => V.has(tk[k]) ? 'hl' : '';
    const st = [{ v: tiles(tk), t: `Bontsuk betűkre: ${plain}. A kétjegyű betűk (cs, sz, ny…) egy betűnek számítanak.` },
      { v: tiles(tk, vcls), t: `Keressük meg a magánhangzókat! ${vi.length} van, tehát a szó ${vi.length} szótagú.` }];
    const shown = new Set();
    bounds.forEach((bd, j) => {
      const left = vi[j], right = vi[j + 1], between = tk.slice(left + 1, right);
      shown.add(bd);
      const why = between.length === 0 ? 'Két magánhangzó áll egymás mellett: közöttük választunk el.' : between.length === 1 ? `Két magánhangzó között egy mássalhangzó van (${between[0]}): az átmegy a következő szótagba.` : `Két magánhangzó között ${between.length} mássalhangzó van (${between.join(', ')}): csak az utolsó megy át a következő szótagba.`;
      st.push({ v: tiles(tk, vcls, new Set(shown)), t: why });
    });
    st.push({ v: tiles(tk, () => '', new Set(bounds)), t: `Így választjuk el: ${w}.` });
    return st;
  }
};

/* ---------- player (modal) ---------- */
let expOpen = null;
function openExplain(ex, title) {
  if (!ex || !EXPLAIN[ex.k]) return;
  const steps = EXPLAIN[ex.k](ex); let i = 0;
  const prevFocus = document.activeElement;
  const vis = h('div', { class: 'exp-vis', 'aria-live': 'polite' }), txt = h('p', { class: 'exp-txt' }), dots = h('div', { class: 'exp-dots', 'aria-hidden': 'true' });
  const back = h('button', { class: 'btn', onclick: () => go(i - 1) }, '◀ Vissza'), fwd = h('button', { class: 'btn primary', onclick: () => i < steps.length - 1 ? go(i + 1) : close() });
  const sp = canSpeak() ? h('button', { class: 'btn small', onclick: () => speak(steps[i].t) }, '🔊') : null;
  const card = h('div', { class: 'exp-card', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Így működik' },
    h('div', { class: 'exp-head' }, h('span', { class: 'exp-badge' }, '💡 Így működik'), title ? h('span', { class: 'mute' }, title) : null, h('button', { class: 'exp-x', 'aria-label': 'Bezárás', onclick: () => close() }, '✕')),
    vis, txt, dots, h('div', { class: 'actions' }, back, sp, fwd));
  const ov = h('div', { class: 'exp-ov', onclick: e => { if (e.target === ov) close(); } }, card);
  const go = k => {
    i = Math.max(0, Math.min(steps.length - 1, k));
    vis.innerHTML = steps[i].v; txt.textContent = steps[i].t;
    dots.replaceChildren(...steps.map((_, j) => h('i', { class: j === i ? 'now' : j < i ? 'ok' : '' })));
    back.disabled = i === 0; fwd.textContent = i < steps.length - 1 ? 'Tovább ▶' : 'Értem!';
    if (autoRead() && canSpeak()) speak(steps[i].t);
  };
  const onKey = e => {
    e.stopImmediatePropagation();
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') { if (e.target.tagName !== 'BUTTON' || e.key === 'ArrowRight') { e.preventDefault(); fwd.click(); } }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
  };
  const close = () => { window.removeEventListener('keydown', onKey, true); ov.remove(); expOpen = null; try { speechSynthesis.cancel(); } catch (e) {} if (prevFocus && prevFocus.focus) prevFocus.focus(); };
  window.addEventListener('keydown', onKey, true);
  document.body.append(ov); expOpen = close;
  go(0); fwd.focus();
}
// a similar example (different numbers) from the same topic, so the explanation does not give the answer away
function exSource(q) {
  if (!S || !q) return null;
  const pid = q._page || (S.page && S.page.id), tid = q._topic || (S.topic && S.topic.id);
  const ex = deriveEx(q, pid, tid); if (!ex || !EXPLAIN[ex.k]) return null;
  const page = PAGES[pid], t = page && page.topics && page.topics.find(x => x.id === tid);
  return { pid, tid, ex, gen: t && t.gen };
}
function similarEx(q, gen, level, pid, tid) {
  const ex = deriveEx(q, pid, tid);
  if (!ex || !gen) return null;
  const key = JSON.stringify(ex);
  for (let g = 0; g < 25; g++) {
    let q2; try { q2 = gen(level); } catch (e) { return null; }
    const e2 = deriveEx(q2, pid, tid);
    if (e2 && e2.k === ex.k && JSON.stringify(e2) !== key) return e2;
  }
  return null;
}

/* ===== auto-advance and looking back at earlier answers ===== */

// --- auto-advance: after an answer the "Tovább" button counts down and then moves on by itself ---
const AUTO_STEPS = [3, 5, 8, 0, 2];   // tapping the ⏱ chip steps through these; 0 = off
const autoSecs = () => { const v = Number(store.get('tt.autonext', 3)); return AUTO_STEPS.includes(v) ? v : 3; };
let autoTimer = null;
function stopAuto() {
  if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
  if (S && S.autoBtn) { S.autoBtn.textContent = S.autoLabel; S.autoBtn.classList.remove('counting'); }
  document.removeEventListener('pointerdown', autoInterrupt, true);
}
// the child tapping anything else (hint, explanation, a dot, scrolling the answer) means "wait, I'm reading"
function autoInterrupt(e) {
  if (!S || !S.autoBtn) return;
  if (e.target.closest && (e.target.closest('.next') || e.target.closest('.autochip'))) return;
  stopAuto();
}
function startAuto(btn, label, firstTryOk) {
  stopAuto();
  S.autoBtn = btn; S.autoLabel = label;
  const secs = autoSecs();
  if (S.autoChip) S.autoChip.textContent = secs ? `⏱ ${secs} mp` : '⏱ ki';
  if (!secs) return;
  // the same wait after right and wrong answers (Beállítások → "Következő feladat magától"); tapping anything pauses it
  let left = secs;
  const q = S.q;
  const show = () => { btn.textContent = `${label} (${left})`; btn.classList.add('counting'); };
  show();
  autoTimer = setInterval(() => {
    if (!S || S.q !== q || !btn.isConnected || expOpen) { if (expOpen) return; stopAuto(); return; }
    left--;
    if (left <= 0) { stopAuto(); btn.click(); } else show();
  }, 1000);
  setTimeout(() => document.addEventListener('pointerdown', autoInterrupt, true), 0);
  cleanups.push(stopAuto);
}

// --- what the child answered, per question of the round ---
const cloneResp = r => r instanceof Set ? [...r] : Array.isArray(r) ? r.slice() : r && typeof r === 'object' ? { ...r } : r;
function recordTry(i, q, resp, ok) {
  S.hist = S.hist || [];
  const rec = S.hist[i] && S.hist[i].q === q ? S.hist[i] : (S.hist[i] = { q, tries: [] });
  rec.tries.push({ r: cloneResp(resp), ok });
}
const buildJoin = q => q.joiner != null ? q.joiner : q.tiles && q.tiles.every(t => [...String(t)].length === 1) ? '' : ' → ';
function answerTextOf(q) {
  if (q.answerText) return q.answerText;
  if (q.type === 'read') return q.text;
  if (q.type === 'choice' || q.type === 'riddle' || q.type === 'lab') return (q.options.find(o => o.value === q.answer) || {}).html;
  if (q.type === 'build') return q.answer.join(buildJoin(q));
  if (q.type === 'find') return q.targets.map(i => q.cells[i]).join(', ');
  return String(q.answer);
}
function respText(q, r) {
  const neg = x => String(x).replace('-', '−');
  switch (q.type) {
    case 'choice': case 'riddle': case 'lab': { const o = q.options.find(o => o.value === r); return o ? o.html : String(r); }
    case 'input': case 'numline': return r == null || r === '' ? '(üres)' : neg(r);
    case 'set': return q.kind === 'thermo' ? `${neg(r)} °C` : q.kind === 'clock' ? `${Math.floor(r / 60) || 12}:${String(r % 60).padStart(2, '0')}` : DIRS[r];
    case 'find': { const a = [...(r || [])]; return a.length ? a.map(i => q.cells[i]).join(', ') : '(semmit nem jelöltél)'; }
    case 'build': return (r || []).join(buildJoin(q));
    case 'sort': {
      const bad = q.items.filter(it => r && r[it.id] !== it.bin);
      return bad.length ? bad.map(it => `${it.text} → ${(q.bins.find(b => b.id === r[it.id]) || {}).label || '?'}`).join('<br>') : 'mindet jó helyre tetted';
    }
    case 'label': {
      const lab = Object.fromEntries(q.labels.map(l => [l.id, l.text]));
      return q.spots.map((s, i) => `${i + 1}. ${lab[r && r[s.id]] || '?'}`).join(', ');
    }
    case 'map': return r || '(nem jelöltél)';
    case 'read': return r ? 'felolvastad' : 'nem sikerült';
  }
  return String(r);
}

// --- the dots: a finished question's dot can be tapped to look at it again ---
function reviewDot(i) {
  const cls = S.res[i] || (i === S.n - 1 ? 'now' : '');
  const d = h('i', { class: cls });
  if (S.res[i] && S.hist && S.hist[i]) makeTappable(d, i);
  return d;
}
function makeTappable(d, i) {
  if (d.classList.contains('tap')) return;
  d.classList.add('tap'); d.setAttribute('role', 'button'); d.setAttribute('tabindex', '0');
  d.setAttribute('aria-label', `${i + 1}. kérdés megnézése (${S.res[i] === 'ok' ? 'jó' : 'hibás'})`);
  d.addEventListener('click', () => openReview(i));
  d.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openReview(i); } });
}
function refreshDot(i) {
  if (!S.dotsEl) return;
  const d = S.dotsEl.children[i]; if (!d) return;
  d.className = S.res[i] || '';
  if (S.res[i] && S.hist && S.hist[i]) makeTappable(d, i);
}
function reviewRow() {
  if (!S || !S.hist || !S.hist.some(Boolean)) return null;
  const dots = h('div', { class: 'dots big' });
  for (let i = 0; i < S.total; i++) { const d = h('i', { class: S.res[i] || '' }); if (S.res[i] && S.hist[i]) makeTappable(d, i); dots.append(d); }
  const bad = S.res.filter(x => x === 'no').length;
  return h('div', { class: 'revrow' }, dots, h('p', { class: 'mute small' }, bad ? 'Koppints egy pöttyre, és megnézheted a válaszodat. A narancssárgák a hibásak.' : 'Koppints egy pöttyre, és megnézheted a válaszodat.'));
}

// --- the look-back card ---
function reviewBody(rec, i) {
  const q = rec.q, res = S.res[i];
  const status = res === 'ok' ? '✓ Elsőre jó' : rec.tries.some(t => t.ok) ? '✓ Másodikra jó' : '✗ Nem sikerült';
  const body = h('div', { class: 'rev-body' });
  body.append(h('div', { class: 'rev-status ' + (res === 'ok' ? 'good' : 'bad') }, `${i + 1}. kérdés · ${status}`));
  body.append(h('div', { class: 'prompt', html: q.prompt }));
  if (q.type === 'riddle') body.append(h('ol', { class: 'clues' }, q.clues.map(c => h('li', null, c))));
  if (q.visual) body.append(h('div', { class: 'visual', html: expandVis(q.visual) }));
  const tried = rec.tries.map(t => t.r);
  if (q.type === 'choice' || q.type === 'riddle' || q.type === 'lab') {
    body.append(h('div', { class: 'opts long' }, q.options.map(o => h('button', { class: 'opt' + (o.value === q.answer ? ' right' : tried.includes(o.value) ? ' wrong' : ''), disabled: true, html: o.html }))));
  } else if (q.type === 'map') {
    const before = cleanups.length;
    try { const ui = UI.map(q, () => {}); const w = tried.filter(r => r !== q.answer).pop(); ui.lock(w, !w); ui.el.querySelectorAll('.ihelp').forEach(x => x.remove()); body.append(ui.el); } catch (e) {}
    cleanups.splice(before).forEach(f => { try { f(); } catch (e) {} });
  }
  const lines = h('div', { class: 'rev-lines' });
  rec.tries.forEach((t, k) => lines.append(h('p', { class: t.ok ? 'good' : 'bad', html: `${rec.tries.length > 1 ? (k ? 'Második' : 'Első') + ' válaszod' : 'A válaszod'}: <b>${respText(q, t.r)}</b> ${t.ok ? '✓' : '✗'}` })));
  if (!rec.tries.some(t => t.ok) || res !== 'ok') lines.append(h('p', { html: `A helyes válasz: <b>${answerTextOf(q)}</b>` }));
  if (q.explain) lines.append(h('p', { class: 'mute', html: q.explain }));
  body.append(lines);
  return body;
}
function openReview(i) {
  if (!S || !S.hist || !S.hist[i]) return;
  stopAuto();
  try { speechSynthesis.cancel(); } catch (e) {}
  const idx = S.hist.map((r, k) => r && S.res[k] ? k : -1).filter(k => k >= 0);
  let at = idx.indexOf(i); if (at < 0) return;
  const prevFocus = document.activeElement;
  const holder = h('div');
  const prev = h('button', { class: 'btn', onclick: () => go(at - 1) }, '◀ Előző');
  const nextB = h('button', { class: 'btn', onclick: () => go(at + 1) }, 'Következő ▶');
  const closeB = h('button', { class: 'btn primary', onclick: () => close() }, 'Vissza');
  const card = h('div', { class: 'exp-card rev-card', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Korábbi válasz' },
    h('div', { class: 'exp-head' }, h('span', { class: 'exp-badge' }, '👀 Visszanézés'), h('button', { class: 'exp-x', 'aria-label': 'Bezárás', onclick: () => close() }, '✕')),
    holder, h('div', { class: 'actions' }, prev, closeB, nextB));
  const ov = h('div', { class: 'exp-ov', onclick: e => { if (e.target === ov) close(); } }, card);
  const go = k => {
    at = Math.max(0, Math.min(idx.length - 1, k));
    holder.replaceChildren(reviewBody(S.hist[idx[at]], idx[at]));
    prev.disabled = at === 0; nextB.disabled = at === idx.length - 1;
    card.scrollTop = 0;
  };
  const onKey = e => {
    e.stopImmediatePropagation();
    if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); go(at + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(at - 1); }
  };
  const close = () => { window.removeEventListener('keydown', onKey, true); ov.remove(); expOpen = null; if (prevFocus && prevFocus.focus) prevFocus.focus(); };
  window.addEventListener('keydown', onKey, true);
  document.body.append(ov); expOpen = close;
  go(at); closeB.focus();
}

/* ===== Napi 5 perc: spaced daily review and weekly goal ===== */
// Each practised topic sits in a "box" 1–5. A good round moves it up (seen less often), a weak one back to box 1.
const INTERVAL = [0, 1, 2, 4, 7, 14];          // days until the next review, by box
const GOAL = 4;                                 // practice days per week
const WD = ['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'];
const dayNo = (t = Date.now()) => Math.floor((t - new Date(t).getTimezoneOffset() * 6e4) / 864e5);
const RVK = () => `tt.${active}.rv`, DAYS = () => `tt.${active}.days`, DONE = () => `tt.${active}.daily`;
const getRv = () => store.get(RVK(), {});
function markDay() { const d = dayNo(), l = store.get(DAYS(), []); if (!l.includes(d)) { l.push(d); store.set(DAYS(), l.slice(-120)); } }
function rvUpdate(pid, tid, ok) {          // ok: true = step up, false = back to box 1, null = stay
  const rv = getRv(), k = `${pid}/${tid}`, e = rv[k] || { b: 1, d: dayNo(), n: 0 };
  if (ok === true) e.b = Math.min(5, e.b + 1); else if (ok === false) e.b = 1;
  e.d = dayNo() + INTERVAL[e.b]; e.n = (e.n || 0) + 1; rv[k] = e; store.set(RVK(), rv);
}
function reviewAfterRound(page, topic, correct) {
  markDay();
  if (!page || !topic || !page.topics || !topic.gen) return;
  rvUpdate(page.id, topic.id, correct >= 9 ? true : correct < 7 ? false : null);
}
function weekInfo() {
  const wd = (new Date().getDay() + 6) % 7, today = dayNo(), start = today - wd, days = new Set(store.get(DAYS(), []));
  const arr = WD.map((_, i) => ({ on: days.has(start + i), today: start + i === today, future: start + i > today }));
  return { arr, count: arr.filter(x => x.on).length };
}
function weekEl() {
  const { arr, count } = weekInfo();
  return h('div', { class: 'week' },
    h('div', { class: 'wdots', 'aria-label': `Ezen a héten ${count} napon gyakoroltál` }, arr.map((x, i) => h('span', { class: 'wd' + (x.on ? ' on' : '') + (x.today ? ' today' : '') + (x.future ? ' fut' : '') }, h('i', null, x.on ? '✓' : ''), h('small', null, WD[i])))),
    h('span', { class: 'wgoal' }, count >= GOAL ? `Heti cél teljesítve: ${count} nap! 🎉` : `Heti cél: ${count} / ${GOAL} nap`));
}
function dailyList() {
  const rv = getRv(), today = dayNo();
  const entries = Object.entries(rv).map(([k, e]) => {
    const [pid, tid] = k.split('/'), p = PAGES[pid], t = p && p.topics && p.topics.find(x => x.id === tid);
    return t && t.gen && printable(t) ? { pid, tid, t, e } : null;
  }).filter(Boolean);
  if (!entries.length) return null;
  const order = (a, b) => a.e.b - b.e.b || a.e.d - b.e.d;
  const due = entries.filter(x => x.e.d <= today).sort(order), later = entries.filter(x => x.e.d > today).sort(order);
  const pool = due.length >= 3 ? due.slice(0, 6) : due.concat(later).slice(0, 4);
  const items = shuffle(getMistakes()).slice(0, 3).map(m => ({ ...m.q, _page: m.p, _topic: m.t, _mk: m.k }));
  const seen = new Set(items.map(qKey));
  let i = 0, guard = 0;
  while (items.length < 10 && guard++ < 80) {
    const x = pool[i++ % pool.length], lvl = Math.max(1, store.get(pk(x.pid, x.tid, 'lvl'), 1) - (x.e.b === 1 ? 1 : 0));
    try { const q = x.t.gen(lvl), key = q && qKey(q); if (q && q.type !== 'read' && !q.autoSpeak && !seen.has(key)) { seen.add(key); items.push({ ...q, _page: x.pid, _topic: x.tid }); } } catch (e) {}
  }
  return shuffle(items);
}
function startDaily() {
  const list = dailyList(); if (!list || !list.length) return;
  const res = {};
  startList({
    page: { id: 'napi', title: 'Napi 5 perc', topics: [] }, title: 'Napi 5 perc', list,
    back: () => { S = null; showHub(); },
    onAnswer: (q, first) => {
      if (q._mk) { if (first) setMistakes(getMistakes().filter(m => m.k !== q._mk)); return; }
      if (!first) rememberMistake(PAGES[q._page], { id: q._topic }, q);
      const k = q._page + '/' + q._topic; res[k] = res[k] === false ? false : first;
    },
    onFinish: s => {
      Object.entries(res).forEach(([k, ok]) => { const [p, t] = k.split('/'); rvUpdate(p, t, ok); });
      store.set(DONE(), dayNo()); markDay();
      const { count } = weekInfo();
      mount(h('div', { class: 'qcard results' },
        h('p', { class: 'mute' }, 'Napi 5 perc'),
        h('h2', null, `${s.correct} / ${s.total} jó elsőre`),
        h('div', { class: 'pop sz-trophy', html: count >= GOAL ? '🏆' : s.correct >= s.total - 1 ? '🌟' : '⭐' }),
        weekEl(),
        h('p', { class: 'mute' }, count >= GOAL ? 'Megvan a heti cél! Holnap új ismétlés vár.' : `Holnap új ismétlés vár. Még ${GOAL - count} nap, és megvan a heti cél.`),
        h('div', { class: 'actions' }, h('button', { class: 'btn primary', onclick: () => { S = null; showHub(); } }, 'Főoldal'), h('button', { class: 'btn', onclick: startDaily }, 'Még egy kör'))));
    }
  });
}
function hubTop() {
  const done = store.get(DONE(), -1) === dayNo(), any = Object.keys(getRv()).length > 0;
  return [h('section', { class: 'daily' + (done ? ' done' : '') },
    h('div', { class: 'daily-main' },
      h('span', { class: 'daily-ico', 'aria-hidden': 'true' }, done ? '✅' : '⏱️'),
      h('div', { class: 'daily-txt' }, h('h2', null, done ? 'Mára kész a Napi 5 perc!' : 'Napi 5 perc'),
        h('p', { class: 'mute' }, !any ? 'Gyakorolj néhány témát, és innentől minden nap összeállítom a legfontosabb ismétlést.' : done ? 'Holnap új ismétlés vár. Ha van kedved, jöhet még egy kör.' : 'Rövid, vegyes ismétlés abból, amit már tanultál. Ami nehezebb volt, gyakrabban visszajön.')),
      any ? h('button', { class: 'btn primary', onclick: startDaily }, done ? 'Még egy kör' : 'Indulás') : null),
    weekEl())];
}

window.STANDALONE = true;
route();
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  addEventListener('load', () => navigator.serviceWorker.register(BASE + 'sw.js').catch(() => {}));
}

/* ===== Vaktérkép: every question is a tap on an unlabelled map (Környezet 4) =====
   Reuses the map questions of kornyezet-4.js and more.js; the same questions still appear mixed into the regular topics. */
const VAK_P = MAPDATA.places;
const vakDist = (a, b) => Math.hypot(VAK_P[a][0] - VAK_P[b][0], VAK_P[a][1] - VAK_P[b][1]);

/* towns: big cities first, then every county seat, then well-known smaller towns */
const VAK_BIG = ['Budapest', 'Debrecen', 'Szeged', 'Miskolc', 'Pécs', 'Győr'];
const VAK_SEATS = [...new Set(Object.values(SEATS))].filter(t => VAK_P[t]);
const VAK_MORE = [...new Set([...Object.keys(TOWNS), 'Kőszeg', 'Tokaj', 'Visegrád', 'Szentendre'])].filter(t => VAK_P[t] && !VAK_SEATS.includes(t) && t !== 'Budapest');
const VAK_EASY = [...VAK_BIG, 'Kecskemét', 'Nyíregyháza', 'Székesfehérvár', 'Eger'].filter(t => VAK_P[t]);
const VAK_TOWN_POOL = { 1: VAK_EASY, 2: [...VAK_BIG, ...VAK_SEATS], 3: [...VAK_BIG, ...VAK_SEATS, ...VAK_MORE] };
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
  if (L > 1 && r < .3) { const [d, m] = pick(DIR_NB); return mapQ(`Vaktérkép: koppints arra az országra, amelyik Magyarországtól <b>${d}</b> van!`, m, { map: 'region', hint: 'Az északi irány a térképen felfelé van, a keleti jobbra, a déli lefelé, a nyugati balra.' }); }
  if (L === 3 && r < .5) return { type: 'choice', prompt: 'Vaktérkép: melyik ország van kiemelve? Mi a fővárosa?', visual: mapRef({ hl: n }, true), answer: CAPITALS[n], options: nbOptions(CAPITALS[n], Object.values(CAPITALS)), answerText: `${n}, fővárosa ${CAPITALS[n]}`, hint: NB_HINT };
  if (r < .7) return mapQ(`Vaktérkép: hol van <b>${n}</b>? Koppints rá a térképen!`, n, { map: 'region', hint: NB_HINT, speak: `Hol van ${n}? Koppints rá a térképen!` });
  return { type: 'choice', prompt: 'Vaktérkép: melyik szomszédos ország van kiemelve?', visual: mapRef({ hl: n }, true), answer: n, options: nbOptions(n, NEIGHBOURS), answerText: n, hint: NB_HINT };
};

/* counties: tap the county, or the county a town is in */
const vakCounty = L => {
  if (L === 3 && Math.random() < .4) { const [t, c] = pick(Object.entries(TOWNS)); return mapQ(`Vaktérkép: melyik megyében van <b>${t}</b>? Koppints a megyére!`, c, { hint: MAP_HINTS[c] }); }
  return countyTap(pick(L === 1 ? BIG_COUNTIES : COUNTIES));
};

/* mountains (ranges, and their highest peaks from level 2), lowlands, waters, sights */
const vakMountain = L => Math.random() < .3 ? MTN_GENS.peakMap(L) : blindMtn(L);
const vakWater = L => Math.random() < .5 ? blindLake(L) : riverHl();
const vakSight = () => sightTap();

const VAK_GENS = [vakTown, vakTown, vakMountain, vakMountain, blindLow, vakWater, vakSight, vakCounty, vakNeighbour];
const VAK_TOPICS = [
  { id: 'vakvegyes', sample: '🗺️ ❓', name: 'Vaktérkép – vegyes', desc: 'Városok, hegységek, tájak, vizek, megyék és szomszédaink keverve, minden kérdés a térképen.', gen: L => pick(VAK_GENS)(L) },
  { id: 'vakvaros', sample: 'Debrecen · Pécs', name: 'Városok a vaktérképen', desc: 'Keresd meg a nagyvárosokat, a megyeszékhelyeket és más ismert városokat!', gen: vakTown },
  { id: 'vakhegy', sample: 'Mátra · Bükk · Kékes', name: 'Hegységek a vaktérképen', desc: 'Hol van a Mátra, a Bakony, a Mecsek? Feljebb a legmagasabb csúcsok is.', gen: vakMountain },
  { id: 'vakalfold', sample: 'Hortobágy · Nyírség', name: 'Dombságok és síkságok a vaktérképen', desc: 'Hortobágy, Kiskunság, Jászság, Zalai-dombság és a többiek.', gen: blindLow },
  { id: 'vakviz', sample: 'Balaton · Tisza', name: 'Tavak és folyók a vaktérképen', desc: 'Keresd meg a tavakat, és ismerd fel a kiemelt folyót!', gen: vakWater },
  { id: 'vaklatnivalo', sample: 'Tihany · Tokaj', name: 'Nevezetességek a vaktérképen', desc: 'Tihany, Tokaj, Aggtelek, Hollókő, Pannonhalma és más híres helyek.', gen: vakSight },
  { id: 'vakmegye', sample: '19 megye', name: 'Megyék a vaktérképen', desc: 'Koppints a megyére! Feljebb: melyik megyében van a város?', gen: vakCounty },
  { id: 'vakszomszed', sample: '7 szomszéd', name: 'Szomszédaink a vaktérképen', desc: 'Keresd meg a szomszédos országokat! Feljebb az égtájak és a fővárosok is.', gen: vakNeighbour }
];
PAGES['kornyezet-4'].topics.push(...VAK_TOPICS);

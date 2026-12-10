/* Carnet de recettes v2 — logique de l'appli. */
{
const R = window.RECETTES || [], B = window.DEBUTANT || {}, LEXD = window.LEXIQUE || [];
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/œ/g,'oe');
const ic = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const app = $('#app'), cookEl = $('#cook'), root = document.documentElement;
const plural = (n,w) => n + ' ' + w + (n > 1 ? 's' : '');
const rd = (k,d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch(e) { return d; } };
const wr = (k,v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e) {} };

/* ───── état (favoris, courses, photos, mode débutant) ───── */
const KEY = 'carnet-recettes-v2';
const S = {fav:[], cart:{}, chk:{}, deb:false};
Object.assign(S, rd(KEY, null) || rd('carnet-recettes-v1', {}));
let LP = rd('carnet-photos', {});             // photos de l'utilisateur, gardées sur l'appareil
const P = rd('carnet-prefs', {theme:'auto', snd:true});
const save = () => wr(KEY, {fav:S.fav, cart:S.cart, chk:S.chk, deb:S.deb});

/* ───── données dérivées ───── */
const byId = {};
const DIFF = ['', 'Facile', 'Moyen', 'Difficile'];
const isVeg = r => r.tags.includes('vegetarien') || r.tags.includes('vegan');
const act = r => r.prep + r.cuis, tot = r => r.prep + r.cuis + r.repos;
const hm = m => m < 60 ? m + ' min' : Math.floor(m/60) + ' h' + (m % 60 ? ' ' + String(m % 60).padStart(2,'0') : '');
R.forEach(r => {
  r.tags = r.tags || []; byId[r.id] = r;
  r.hay = norm([r.nom, r.pays, r.zone, r.cat, DIFF[r.diff], r.desc, isVeg(r) ? 'vegetarien' : '', r.tags.join(' '), ...r.ing.filter(Array.isArray).map(i => i[2])].join(' '));
});
S.fav = S.fav.filter(id => byId[id]);
const photo = id => LP[id] || '';

/* ───── quantités ───── */
const KEEP = new Set(['frais','pois','jus','antillais','gros','épais','dos','riz']);
const STOP = /^(de|du|des|à|au|aux|en|ou|pour|et)$|^d'|^\(/;
const sing = s => { let stop = false; return s.split(' ').map(w => {
  if (stop || STOP.test(w)) { stop = true; return w; }
  if (KEEP.has(w)) return w;
  return /eaux$/.test(w) ? w.slice(0,-1) : (w.length > 3 && /[^s]s$/.test(w)) ? w.slice(0,-1) : w;
}).join(' '); };
const dec = (v,d) => String(+v.toFixed(d)).replace('.', ',');
const frac = v => { const i = Math.floor(v), c = {0.25:'¼',0.5:'½',0.75:'¾'}[v - i] || ''; return i && c ? i + ' ' + c : c || String(i); };
function base(q,u){ if(u==='kg')return[q*1000,'g']; if(u==='l')return[q*100,'cl']; if(u==='ml')return[q/10,'cl']; return[q,u]; }
function line(q,u,n,f){
  if (q == null) return {q:'', t:n};
  let [v,bu] = base(q*f,u), s;
  if (bu === 'g') s = v >= 1000 ? dec(v/1000,1) + ' kg' : (v >= 100 ? Math.round(v/5)*5 : v >= 10 ? Math.round(v) : dec(v,1)) + ' g';
  else if (bu === 'cl') s = v >= 100 ? dec(v/100,2) + ' l' : (v >= 10 ? Math.round(v) : dec(v,1)) + ' cl';
  else { const st = /^c\. à/.test(bu) ? 2 : v >= 3 ? 1 : v >= 1 ? 2 : 4; v = Math.max(.25, Math.round(v*st)/st); s = frac(v) + (bu ? ' ' + (v < 2 ? sing(bu) : bu) : ''); if (!bu && v < 2) n = sing(n); }
  return {q:s, t:n};
}
const ingHTML = (r,p) => r.ing.map(i => typeof i === 'string' ? `<li class="sub">${esc(i)}</li>`
  : (x => `<li><label><input type="checkbox"><span>${x.q ? `<b>${esc(x.q)}</b> ` : ''}${esc(x.t)}</span></label></li>`)(line(i[0], i[1], i[2], p / r.pers))).join('');

/* ───── texte enrichi : minuteurs (toujours) + lexique (mode débutant) ───── */
const TRX = /(\d+(?:,\d+)?)(?:\s*à\s*(\d+(?:,\d+)?))?\s*(heures?|h|minutes?|min|secondes?|s)(?![\p{L}\d])(?:\s(\d{1,2})(?![\d\p{L}])(?!\s*(?:°|%|à\s*\d)))?/gu;
const unitS = u => /^h/.test(u) ? 3600 : /^m/.test(u) ? 60 : 1;
const num = s => parseFloat(s.replace(',', '.'));
const LEX = LEXD.map(([p, w, d]) => ({re: new RegExp('(^|[^\\p{L}])(' + p + ')(?![\\p{L}])', 'giu'), w, d}));
function marks(txt, lex){
  const out = [];
  for (const m of txt.matchAll(TRX)) {
    const sec = Math.round(num(m[1]) * unitS(m[3]) + (m[4] && /^h/.test(m[3]) ? +m[4] * 60 : 0));
    if (sec >= 5 && sec <= 48 * 3600 && !/(toutes les|moins)\s*$/.test(txt.slice(Math.max(0, m.index - 12), m.index))) out.push({a:m.index, b:m.index + m[0].length, tm:sec});
  }
  if (lex) LEX.forEach((L, k) => { L.re.lastIndex = 0; const m = L.re.exec(txt); if (m) { const a = m.index + m[1].length; out.push({a, b:a + m[2].length, lx:k}); } });
  out.sort((x,y) => x.a - y.a || (y.b - y.a) - (x.b - x.a));
  const keep = []; let end = -1;
  for (const o of out) if (o.a >= end) { keep.push(o); end = o.b; }
  return keep;
}
function rich(txt, label, noTm){
  let h = '', i = 0;
  for (const o of marks(txt, S.deb)) {
    if (noTm && o.tm) continue;
    h += esc(txt.slice(i, o.a)); const s = txt.slice(o.a, o.b);
    h += o.tm ? `<button class="tm" data-tm="${o.tm}" data-lab="${esc(label)}" aria-label="Lancer un minuteur de ${esc(s)}">${ic('timer')}${esc(s)}</button>`
              : `<button class="lx" data-lx="${o.lx}" aria-expanded="false">${esc(s)}</button>`;
    i = o.b;
  }
  return h + esc(txt.slice(i));
}
const stepsOf = r => S.deb && B[r.id] && B[r.id].e ? B[r.id].e : r.et;
function lexOf(r){
  const t = stepsOf(r).join(' ') + ' ' + r.ing.filter(Array.isArray).map(i => (i[1] || '') + ' ' + i[2]).join(' ');
  return LEX.map((L,k) => (L.re.lastIndex = 0, L.re.test(t) ? k : -1)).filter(k => k >= 0);
}

/* ───── minuteurs ───── */
let T = rd('carnet-timers', []).filter(t => t && t.end), tick = null, actx = null, ringAt = 0;
const fmt = s => { s = Math.max(0, Math.ceil(s)); const h = Math.floor(s/3600), m = Math.floor(s % 3600 / 60), x = s % 60;
  return (h ? h + ':' + String(m).padStart(2,'0') : m) + ':' + String(x).padStart(2,'0'); };
const leftOf = t => t.pz != null ? t.pz : (t.end - Date.now()) / 1000;
function audio(){ try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch(e) {} }
function beep(){
  if (!P.snd || !actx) return;
  try { const t0 = actx.currentTime; [0, .25, .5].forEach(d => { const o = actx.createOscillator(), g = actx.createGain();
    o.frequency.value = 880; g.gain.setValueAtTime(.0001, t0 + d); g.gain.exponentialRampToValueAtTime(.3, t0 + d + .02); g.gain.exponentialRampToValueAtTime(.0001, t0 + d + .18);
    o.connect(g).connect(actx.destination); o.start(t0 + d); o.stop(t0 + d + .2); }); } catch(e) {}
}
function startTimer(sec, lab){
  audio();
  T.push({id: Date.now().toString(36) + Math.random().toString(36).slice(2,5), lab, end: Date.now() + sec*1000, pz: null});
  wr('carnet-timers', T); drawTimers(); toast('Minuteur lancé : ' + fmt(sec));
}
function drawTimers(){
  $('#timers').innerHTML = T.map(t => { const l = leftOf(t), done = l <= 0;
    return `<div class="tmr${done ? ' end' : ''}" data-id="${t.id}"><span class="lab">${esc(t.lab)}</span><span class="t">${done ? 'Terminé' : fmt(l)}</span>
    ${done ? '' : `<button class="iconbtn" data-tp="${t.id}" aria-label="${t.pz != null ? 'Reprendre' : 'Pause'}">${ic(t.pz != null ? 'play' : 'pause')}</button>`}
    <button class="iconbtn" data-tx="${t.id}" aria-label="${done ? 'Arrêter la sonnerie' : 'Annuler le minuteur'}">${ic('x')}</button></div>`; }).join('');
  const run = T.some(t => t.pz == null);
  if (run && !tick) tick = setInterval(tickT, 1000);
  if (!run && tick) { clearInterval(tick); tick = null; }
}
function tickT(){
  let redraw = false;
  T.forEach(t => { if (t.pz != null) return; const l = leftOf(t), el = document.querySelector(`.tmr[data-id="${t.id}"]`);
    if (l <= 0 && el && !el.classList.contains('end')) { redraw = true; try { navigator.vibrate && navigator.vibrate([300,150,300]); } catch(e) {} }
    else if (el && l > 0) el.querySelector('.t').textContent = fmt(l); });
  if (redraw) drawTimers();
  if (T.some(t => t.pz == null && leftOf(t) <= 0) && Date.now() - ringAt > 2500) { ringAt = Date.now(); beep(); }
}

/* ───── filtres ───── */
const G = [['cat','Catégorie',['Entrée','Plat','Accompagnement','Dessert','Boisson']],
  ['zone','Origine',['Europe','Afrique & Moyen-Orient','Asie','Amériques']],
  ['diff','Difficulté',[['1','Facile'],['2','Moyen'],['3','Difficile']]],
  ['duree','Temps en cuisine',[['a','30 min max'],['b','30 min à 1 h'],['c','1 à 2 h'],['d','Plus de 2 h']]],
  ['reg','Régime',[['vegetarien','Végétarien'],['vegan','Vegan']]]
].map(([k,l,o]) => [k, l, o.map(x => Array.isArray(x) ? x : [x,x])]);
const F = {}; G.forEach(([k]) => F[k] = new Set());
let q = '', sort = 'nom', homeY = 0, view = '', cur = null;
const PERS = {};
const dk = r => { const t = act(r); return t <= 30 ? 'a' : t <= 60 ? 'b' : t <= 120 ? 'c' : 'd'; };
const val = {cat: r => [r.cat], zone: r => [r.zone], diff: r => [String(r.diff)], duree: r => [dk(r)],
  reg: r => [isVeg(r) ? 'vegetarien' : '', r.tags.includes('vegan') ? 'vegan' : '']};
const nFilt = () => G.reduce((s,[k]) => s + F[k].size, 0);
function list(){
  const w = norm(q).split(/\s+/).filter(Boolean);
  const cmp = {nom:(a,b) => a.nom.localeCompare(b.nom,'fr'), rapide:(a,b) => act(a)-act(b), facile:(a,b) => a.diff-b.diff || act(a)-act(b)}[sort];
  return R.filter(r => w.every(x => r.hay.includes(x)) && G.every(([k]) => !F[k].size || val[k](r).some(v => F[k].has(v)))).sort(cmp);
}

/* ───── cartes ───── */
const ill = (r, c='') => { const p = photo(r.id);
  return `<div class="ill ${c}" style="--h:${+r.h || 30}">${p ? `<img src="${esc(p)}" alt="" loading="lazy" decoding="async">` : `<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#g-${esc(r.ill)}"/></svg>`}</div>`; };
const card = (r, h='h2') => { const f = S.fav.includes(r.id); return `<article class="card"><a href="#r-${r.id}">${ill(r)}<div class="ct"><${h}>${esc(r.nom)}</${h}><p>${esc(r.pays)} · ${esc(r.cat)}</p>
  <p class="m">${ic('clock')}${hm(act(r))}${r.repos ? '<span class="rp">+ repos</span>' : ''}<span class="dif d${r.diff}">${DIFF[r.diff]}</span></p></div></a>
  <button class="fav${f ? ' on' : ''}" data-f="${r.id}" aria-pressed="${f}" aria-label="Favori : ${esc(r.nom)}">${ic('heart')}</button></article>`; };

/* ───── accueil ───── */
const CATS = [['Entrée','Entrées','bol',28],['Plat','Plats','cocotte',20],['Accompagnement','Accomp.','galette',38],['Dessert','Desserts','gateau',350],['Boisson','Boissons','the',130],['veg','Végé','salade',95]];
function featured(){
  const day = Math.floor(Date.now() / 864e5), seen = new Set(), world = [];
  const others = R.filter(r => r.pays !== 'France');
  for (let k = 0; k < others.length; k++) { const r = others[(k + day * 7) % others.length]; if (!seen.has(r.pays)) { seen.add(r.pays); world.push(r); } }
  return [
    ['f30', 'Prêt en 30 min', 'Du début à l\'assiette, repos compris.', R.filter(r => tot(r) <= 30).sort((a,b) => tot(a) - tot(b))],
    ['fdeb', 'Pour débuter', 'Faciles, peu d\'étapes, sans technique piège.', R.filter(r => r.diff === 1 && r.et.length <= 5 && act(r) <= 60).sort((a,b) => act(a) - act(b))],
    ['fmonde', 'Du monde', 'Un plat par pays, renouvelé chaque jour.', world.slice(0, 12)]];
}
function home(){
  app.innerHTML = `<section class="hero"><div class="wrap"><div class="brand"><svg viewBox="0 0 64 64" aria-hidden="true"><use href="#g-cocotte"/></svg>Carnet de recettes</div>
  <h1>Qu'est-ce qu'on cuisine&nbsp;?</h1><p>${R.length} recettes du monde entier, des plus simples aux plus longues.</p>
  <div class="sbar"><label class="search">${ic('search')}<input id="q" type="search" placeholder="Recette, ingrédient, pays…" autocomplete="off" enterkeyhint="search" value="${esc(q)}" aria-label="Rechercher une recette"></label>
  <button class="btn fbtn" id="fbtn">${ic('filter')}<span>Filtres</span><b id="nf"></b></button></div></div></section>
  <div class="wrap"><nav class="cats" aria-label="Catégories">${CATS.map(([v,l,g,h]) => `<button class="cat" data-cat="${v}" aria-pressed="false"><span class="ill" style="--h:${h}"><svg viewBox="0 0 64 64" aria-hidden="true"><use href="#g-${g}"/></svg></span>${l}</button>`).join('')}</nav>
  <div id="feat">${featured().map(([id,t,s,a]) => `<section class="feat"><div class="fhd"><div><h2 class="h">${t}</h2><p>${s}</p></div>
    <div class="arrows"><button class="iconbtn" data-rail="${id}" data-d="-1" aria-label="Précédent">${ic('back')}</button><button class="iconbtn" data-rail="${id}" data-d="1" aria-label="Suivant">${ic('next')}</button></div></div>
    <div class="rail" id="${id}">${a.map(r => card(r,'h3')).join('')}</div></section>`).join('')}</div>
  <div class="layout" id="all"><div id="scrim"></div><aside id="filters" aria-label="Filtres">
  <div class="fh">Filtres<button class="iconbtn" id="fclose" aria-label="Fermer">${ic('x')}</button></div>
  ${G.map(([k,l,o]) => `<div class="fg"><h3>${l}</h3><div class="chips">${o.map(([v,t]) => `<button class="chip" data-g="${k}" data-v="${v}" aria-pressed="false">${esc(t)}</button>`).join('')}</div></div>`).join('')}
  <div class="ff"><button class="btn ghost" id="freset">Tout effacer</button><button class="btn" id="fdone">Voir</button></div></aside>
  <section><h2 class="ttl">Toutes les recettes</h2><div class="rbar"><span id="count" aria-live="polite"></span><label class="sort">Trier<select id="sort"><option value="nom">De A à Z</option><option value="rapide">Plus rapides</option><option value="facile">Plus faciles</option></select></label></div>
  <div id="grid" class="grid"></div></section></div></div>`;
  $('#sort').value = sort;
  $('#q').addEventListener('input', e => { q = e.target.value; grid(); });
  $('#sort').addEventListener('change', e => { sort = e.target.value; grid(); });
  grid();
  requestAnimationFrame(() => scrollTo(0, homeY));
}
function grid(){
  const a = list(), n = nFilt();
  $('#count').textContent = plural(a.length, 'recette');
  $('#nf').textContent = n || '';
  $('#fdone').textContent = 'Voir ' + plural(a.length, 'recette');
  $('#feat').hidden = !!(n || q.trim());
  $('#grid').innerHTML = a.length ? a.map(r => card(r)).join('') : `<div class="empty"><p>Aucune recette ne correspond à ta recherche.</p><button class="btn ghost" data-reset>Effacer les filtres</button></div>`;
  document.querySelectorAll('#filters [data-g]').forEach(b => b.setAttribute('aria-pressed', F[b.dataset.g].has(b.dataset.v)));
  document.querySelectorAll('[data-cat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === 'veg' ? F.reg.has('vegetarien') : F.cat.size === 1 && F.cat.has(b.dataset.cat)));
}

/* ───── favoris ───── */
function favs(){
  const a = R.filter(r => S.fav.includes(r.id)).sort((x,y) => x.nom.localeCompare(y.nom,'fr'));
  app.innerHTML = `<section class="wrap page"><h1>Favoris</h1><p class="lead">${a.length ? plural(a.length, 'recette') + ' gardée' + (a.length > 1 ? 's' : '') + ' de côté.' : ''}</p>
  <div class="grid">${a.length ? a.map(r => card(r)).join('') : `<div class="empty"><p>Pas encore de favori. Touche le cœur d'une recette pour la retrouver ici, sur tous tes appareils.</p><a class="btn" href="#recettes">Voir les recettes</a></div>`}</div></section>`;
}

/* ───── fiche recette ───── */
function before(r){
  const d = B[r.id] || {};
  const prep = ['Lis toute la recette une fois jusqu\'au bout.', 'Lave-toi les mains et dégage le plan de travail.',
    'Sors, pèse et mesure tous les ingrédients avant d\'allumer le feu : c\'est la « mise en place ».', ...(d.p || [])];
  return `<section class="before" aria-labelledby="avh"><h2 id="avh">Avant de commencer</h2>
  <p style="margin:0;color:var(--mut);font-size:15px">Compte ${hm(tot(r))} en tout${r.repos ? ', dont ' + hm(r.repos) + ' d\'attente sans rien faire' : ''}.</p>
  <div class="bcols">${d.u ? `<div><h3>Ustensiles</h3><ul>${d.u.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
  <div><h3>Préparation</h3><ul>${prep.map(x => `<li>${rich(x, r.nom, true)}</li>`).join('')}</ul></div></div></section>`;
}
const stepHTML = (r, s, i) => `<li><div class="step"><button class="n" aria-pressed="false" aria-label="Étape ${i+1} : marquer comme faite">${i+1}</button><div class="tx">${rich(s, r.nom + ' · étape ' + (i+1))}</div></div></li>`;
function recipe(r){
  cur = r; const f = S.fav.includes(r.id), p = photo(r.id), lx = S.deb ? lexOf(r) : [];
  const tag = r.tags.includes('vegan') ? '<span class="tag g">Vegan</span>' : isVeg(r) ? '<span class="tag g">Végétarien</span>' : '';
  app.innerHTML = `<article class="wrap page rec">
  <nav class="rnav"><a href="#recettes" class="btn ghost back" aria-label="Retour aux recettes">${ic('back')}<span>Recettes</span></a><div class="acts">
    <button class="btn ghost${f ? ' on' : ''}" data-f="${r.id}" aria-pressed="${f}">${ic('heart')}<span>Favori</span></button>
    <button class="btn ghost" id="addcart">${ic('basket')}<span>Ajouter aux courses</span></button>
    <button class="btn" id="cookbtn">${ic('play')}Mode cuisine</button></div></nav>
  <header class="rh"><div class="pic">${ill(r,'big')}<label class="picbtn" title="${p ? 'Changer ma photo' : 'Mettre ma photo'}">${ic('camera')}<input type="file" id="photo" accept="image/*" aria-label="${p ? 'Changer ma photo' : 'Mettre ma photo'}"></label>
    ${p ? '<div><button class="btn ghost picrm" id="picrm">Retirer ma photo</button></div>' : ''}</div>
    <div><p class="kick">${esc(r.pays)} · ${esc(r.cat)}</p><h1>${esc(r.nom)}</h1><p class="desc">${esc(r.desc)}</p>
    <span class="tag">${DIFF[r.diff]}</span><span class="tag">${esc(r.zone)}</span>${tag}</div></header>
  <dl class="times">${[['Préparation',r.prep],['Cuisson',r.cuis],['Repos',r.repos]].filter(x => x[1]).map(([l,v]) => `<div><dt>${l}</dt><dd>${hm(v)}</dd></div>`).join('')}<div class="tot"><dt>Total</dt><dd>${hm(tot(r))}</dd></div></dl>
  <label class="mode sw"><b>Mode « nuls en cuisine »</b><input type="checkbox" id="debsw"${S.deb ? ' checked' : ''}></label>
  ${S.deb ? before(r) : ''}
  <div class="cols"><section class="side panel"><div class="ih"><h2 class="h">Ingrédients</h2>
    <div class="stepper"><button class="iconbtn" data-p="-1" aria-label="Une personne de moins">${ic('minus')}</button><span id="pers"></span><button class="iconbtn" data-p="1" aria-label="Une personne de plus">${ic('plus')}</button></div></div><ul class="il" id="ings"></ul></section>
  <section><h2 class="h">Préparation</h2><ol class="sl">${stepsOf(r).map((s,i) => stepHTML(r,s,i)).join('')}</ol>
  ${r.astuce ? `<aside class="tip"><strong>Astuce</strong>${esc(r.astuce)}</aside>` : ''}
  ${lx.length ? `<section class="lex"><h2 class="h">Lexique de la recette</h2><dl>${lx.map(k => `<div><dt>${esc(LEX[k].w)}</dt><dd>${esc(LEX[k].d)}</dd></div>`).join('')}</dl></section>` : ''}
  </section></div></article>`;
  ings();
}
const pers = r => PERS[r.id] || r.pers;
function ings(){ const p = pers(cur); $('#pers').textContent = plural(p, 'personne'); $('#ings').innerHTML = ingHTML(cur, p); }

/* ───── photos ───── */
async function shrink(file, max){
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas');
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height); bmp.close && bmp.close();
  const blob = await new Promise(res => c.toBlob(b => b ? res(b) : c.toBlob(res, 'image/jpeg', .8), 'image/webp', .8));
  return {blob, c};
}
async function setPhoto(r, file){
  try {
    const {c} = await shrink(file, 640);
    LP[r.id] = c.toDataURL('image/jpeg', .72); wr('carnet-photos', LP);
    toast('Photo ajoutée sur cet appareil');
  } catch(e) { toast('Impossible d\'ajouter cette photo'); }
  if (view === 'rec' && cur === r) refresh();
}
function rmPhoto(r){
  delete LP[r.id]; wr('carnet-photos', LP);
  refresh(); toast('Photo retirée');
}

/* ───── liste de courses ───── */
const RAYONS = ['Fruits & légumes','Boucherie & volaille','Poissonnerie','Charcuterie','Crèmerie & frais','Boulangerie','Épicerie salée','Épicerie sucrée','Produits du monde','Surgelés','Boissons','Divers'];
const RULES = [
  ['x', /^eau\b/],
  ['P', /^(sel|poivre|muscade|piment d'espelette|paprika|cumin|curcuma|cannelle|garam|origan|chili en poudre|piment en poudre|coriandre moulue|gingembre moulu|carvi|badiane|clous? de girofle|graines|safran|poudre de colombo|sucre|cassonade|farine|huile|vinaigre|sauce soja|sauce de poisson|levure chimique|bicarbonate|extrait de vanille|miel|concentre de tomate|cubes? de bouillon|bouillon|cacao|harissa|rayu|bouquets? garnis?)/],
  ['Produits du monde', /^(tahini|sauce hoisin|galettes de riz|nouilles de riz|vermicelles de riz|gyoza|pate de curry|pate de tamarin|combava|basilic thai|gochujang|algue|miso|citrons confits|pate d'arachide)/],
  ['Épicerie sucrée', /^(chocolat|biscuits|confiture|pistaches|beurre de cacahuete|cafe|the vert|levure boulangere|rhum ou fleur|vanille)/],
  ['Poissonnerie', /^(crevettes|gambas|moules|calamars|poisson|filets de cabillaud|cabillaud)/],
  ['Charcuterie', /^(lardons|jambon|guanciale|pancetta)/],
  ['Boucherie & volaille', /(^| )(boeuf|veau|agneau|porc|poulets?|os de)( |$)/],
  ['Crèmerie & frais', /^(beurre|lait\b(?! de coco)|creme|oeufs|yaourt|feta|mozzarella|parmesan|pecorino|gruyere|emmental|mascarpone|fromage|kefalotyri|tofu|pate feuilletee|pate filo|saindoux)/],
  ['Surgelés', /^petits pois/],
  ['Boissons', /^(vin|biere|marsala)/],
  ['Épicerie salée', /^(riz|spaghetti|lasagne|nouilles|vermicelles|pois chiches|lentilles|boulgour|haricots rouges|tomates concassees|lait de coco|olives|cacahuetes)/],
  ['Boulangerie', /^pain/],
  ['Fruits & légumes', /./]];
const ALIAS = [[/^(jaunes d'oeufs|oeufs entiers)/, 'œufs'], [/^oignons piques/, 'oignons'], [/^pommes de terre a chair ferme/, 'pommes de terre'], [/^rouleaux de pate feuilletee/, 'pâte feuilletée'],
  [/^beurre(?! de)/, 'beurre'], [/^lait\b(?! de coco)/, 'lait'], [/^(coriandre|menthe|basilic) frais|^(coriandre|menthe) fraiche/, null], [/^creme liquide/, 'crème liquide'], [/^creme fraiche/, 'crème fraîche'], [/^(coriandre|menthe|basilic)$/, null]];
const COUNTN = /^(bottes|gousses|tranches|feuilles|branches|étoiles|bâtons|doses|sachets|pincées|rouleaux)$/;
// formats du commerce : [motif, unité, [[taille, nom du format, libellé]]]
const PACKS = [
  [/^beurre(?! de)/, 'g', [[125,'plaquette','de 125 g'],[250,'plaquette','de 250 g']]],
  [/^creme aigre|^creme fraiche/, 'cl', [[20,'pot','de 20 cl'],[40,'pot','de 40 cl']]],
  [/^creme/, 'cl', [[20,'brique','de 20 cl'],[50,'brique','de 50 cl'],[100,'brique','de 1 l']]],
  [/^lait de coco/, 'cl', [[40,'boîte','de 40 cl']]],
  [/^lait/, 'cl', [[100,'bouteille','de 1 l']]],
  [/^oeufs/, '', [[6,'boîte','de 6'],[12,'boîte','de 12']]],
  [/^chocolat/, 'g', [[100,'tablette','de 100 g'],[200,'tablette','de 200 g']]],
  [/^mascarpone/, 'g', [[250,'pot','de 250 g'],[500,'pot','de 500 g']]],
  [/^fromage frais/, 'g', [[150,'pot','de 150 g'],[300,'pot','de 300 g']]],
  [/^feta/, 'g', [[200,'paquet','de 200 g']]],
  [/^mozzarella/, 'g', [[125,'boule','de 125 g']]],
  [/^yaourt/, 'g', [[125,'pot','de 125 g']]],
  [/^tofu/, 'g', [[300,'bloc','de 300 g']]],
  [/^(parmesan|pecorino|gruyere|emmental|kefalotyri)/, 'g', [[100,'sachet','de 100 g'],[200,'sachet','de 200 g']]],
  [/^lardons/, 'g', [[100,'barquette','de 100 g'],[200,'barquette','de 200 g']]],
  [/^jambon en des/, 'g', [[150,'barquette','de 150 g']]],
  [/^jambon/, 'tranches', [[4,'paquet','de 4 tranches'],[6,'paquet','de 6 tranches']]],
  [/^tomates concassees/, 'g', [[400,'boîte','de 400 g'],[800,'boîte','de 800 g']]],
  [/^pois chiches cuits/, 'g', [[265,'boîte','de 400 g']]],
  [/^haricots rouges/, 'g', [[250,'boîte','de 400 g'],[500,'boîte','de 800 g']]],
  [/^(riz|boulgour|lentilles|pois chiches secs)/, 'g', [[500,'paquet','de 500 g'],[1000,'paquet','de 1 kg']]],
  [/^spaghetti/, 'g', [[500,'paquet','de 500 g']]],
  [/^(nouilles|vermicelles)/, 'g', [[200,'paquet','de 200 g'],[400,'paquet','de 400 g']]],
  [/^lasagne/, 'feuilles', [[20,'boîte','(environ 20 feuilles)']]],
  [/^pate filo/, 'feuilles', [[10,'paquet','de 10 feuilles']]],
  [/^gyoza/, 'feuilles', [[30,'paquet','de 30 feuilles']]],
  [/^galettes de riz/, '', [[22,'paquet','(environ 22 galettes)']]],
  [/^pain de mie/, 'tranches', [[14,'paquet','(environ 14 tranches)']]],
  [/^pain de campagne/, 'tranches', [[12,'pain','(environ 12 tranches)']]],
  [/^ail/, 'gousses', [[10,'tête','(environ 10 gousses)']]],
  [/^biscuits a la cuillere/, '', [[30,'paquet','(environ 30 biscuits)']]],
  [/^biscuits/, 'g', [[250,'paquet','de 250 g'],[400,'paquet','de 400 g']]],
  [/^champignons/, 'g', [[250,'barquette','de 250 g'],[500,'barquette','de 500 g']]],
  [/^pousses de soja/, 'g', [[200,'sachet','de 200 g']]],
  [/^epinards/, 'g', [[200,'sachet','de 200 g']]],
  [/^olives/, 'g', [[150,'bocal','de 150 g']]],
  [/^(cacahuetes|pistaches)/, 'g', [[125,'sachet','de 125 g'],[250,'sachet','de 250 g']]],
  [/^petits pois/, 'g', [[500,'sachet','de 500 g']]],
  [/^(tahini|pate d'arachide)/, 'g', [[250,'pot','de 250 g'],[500,'pot','de 500 g']]],
  [/^levure boulangere/, 'g', [[5.5,'sachet','de 5,5 g']]],
  [/^vin/, 'cl', [[75,'bouteille','de 75 cl']]],
  [/^biere/, 'cl', [[33,'bouteille','de 33 cl']]],
  [/^marsala/, '*', [[1,'bouteille','']]],
  [/^(confiture|sauce hoisin|gochujang|pate de curry|pate de tamarin|miso|beurre de cacahuete|citrons confits)/, '*', [[1,'pot','']]],
  [/^(algue|combava)/, '*', [[1,'sachet','']]],
  [/^the/, '*', [[1,'paquet','']]],
  [/^pate feuilletee/, '', [[1,'rouleau','']]],
  [/^(chou chinois|chou vert)/, 'g', [[800,'chou','']]]];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const strip = n => n.replace(/^(de |d'|à )/, '').trim();
const ADJ = / (bien froide|bien mûres|très frais|chaude?|froide?|tiède|glacée|entière?|fondu|fort)$/;
const clean = n => { n = n.replace(/\s*\([^)]*\)/g, '').split(',')[0].trim(); let o; do { o = n; n = n.replace(ADJ, ''); } while (n !== o); return n; };
const SP = {'c. à s.':1.5, 'c. à c.':.5};
function pk(key, u, v){
  for (const [re, pu, sizes] of PACKS) {
    if (!re.test(key)) continue;
    if (pu === '*') return {parts:[[1, sizes[0]]], w:1};
    if (pu !== u) return null;
    let best = null;
    const cand = parts => { const tot = parts.reduce((s,[n,z]) => s + n*z[0], 0), w = tot - v, c = parts.reduce((s,[n]) => s + n, 0);
      if (w < -1e-9) return; if (!best || w < best.w - 1e-9 || (Math.abs(w - best.w) < 1e-9 && c < best.c)) best = {parts: parts.filter(p => p[0] > 0), w, c}; };
    sizes.forEach(z => cand([[Math.ceil(v / z[0] - 1e-9), z]]));
    sizes.forEach(L => sizes.forEach(Sm => { if (L[0] > Sm[0]) for (let a = 1; a * L[0] < v + L[0]; a++) cand([[a, L], [Math.max(0, Math.ceil((v - a*L[0]) / Sm[0] - 1e-9)), Sm]]); }));
    return best;
  }
  return null;
}
const pl = w => w === 'bocal' ? 'bocaux' : /[sx]$/.test(w) ? w : w + 's';
function shopping(){
  const ids = Object.keys(S.cart).filter(id => byId[id]), m = new Map();
  const add = (v, u, n, dn) => {
    n = clean(n); if (dn) dn = clean(dn);
    let k = norm(strip(n)); const kk = k;
    ALIAS.forEach(([re, to]) => { if (to && re.test(kk)) { k = norm(to); n = dn = to; } });
    const sk = k.replace(/ (fraiche|frais)$/, '').split(' ').map(w => /^(pois|riz|frais|gros)$/.test(w) || w.length < 4 ? w : w.replace(/s$/, '')).join(' ');
    const rule = RULES.find(([, re]) => re.test(k))[0];
    if (rule === 'x') return;
    const key = (rule === 'P' ? 'P|' : 'A|') + sk + '|' + (rule === 'P' ? '' : u);
    const e = m.get(key) || {key, k, rule, n, dn, u, v:0, per:{}, any:false};
    if (v == null) e.any = true; else { e.v += v; e.per[u] = (e.per[u] || 0) + v; if (!m.has(key) || e.any) { e.n = n; e.dn = dn; } }
    m.set(key, e);
  };
  ids.forEach(id => { const r = byId[id], f = S.cart[id] / r.pers;
    r.ing.forEach(i => { if (typeof i === 'string') return;
      if (i[0] == null) return i[2].split(/,\s*/).forEach(x => add(null, '~', x));
      const [v, u] = base(i[0] * f, i[1]);
      COUNTN.test(u) ? add(v, u, strip(i[2]), u === 'feuilles' ? 'feuilles ' + i[2] : strip(i[2])) : add(v, u, i[2]); }); });
  [...m.values()].forEach(e => { if (e.u === '~' && e.rule !== 'P' && [...m.values()].some(o => o !== e && o.key.split('|')[1] === e.key.split('|')[1] && o.rule === e.rule)) m.delete(e.key); });
  const items = [...m.values()].map(e => {
    const nm = cap(e.dn || e.n.replace(/^(de |d')/, ''));
    if (e.rule === 'P') {
      let per = e.per;
      if (/^(huile|vinaigre|sauce)/.test(e.k)) { let cl = 0; const o = {}; Object.entries(per).forEach(([u,v]) => SP[u] ? cl += v * SP[u] : u === 'cl' ? cl += v : o[u] = v);
        if (cl) cl >= 6 ? o.cl = Math.ceil(cl) : o['c. à s.'] = Math.ceil(cl / 1.5); per = o; }
      const need = Object.entries(per).map(([u,v]) => line(v, u, '', 1).q).filter(Boolean).join(' + ');
      return {...e, nm, html: esc(nm) + (need ? ` <small>· ${esc(need)}</small>` : ''), txt: nm + (need ? ' (' + need + ')' : '')};
    }
    const u = e.u === '~' ? '' : e.u, cnt = u === '' || COUNTN.test(u);
    if (e.u === '~' || !e.v) return {...e, nm, html: esc(nm), txt: nm};
    const p = pk(e.k, u, e.v), need = line(e.v, u, '', 1).q;
    if (p) {
      const buy = p.parts.map(([n, z]) => n + ' ' + (n > 1 ? z[1].replace(/^\S+/, pl) : z[1]) + (z[2] ? ' ' + z[2] : '')).join(' + ');
      const desc = p.parts.some(([, z]) => z[2]);
      return {...e, nm, html: `${esc(nm)} · <b>${esc(buy)}</b>${p.w > 1e-6 && desc ? ` <small>(il en faut ${esc(need)})</small>` : ''}`, txt: nm + ' : ' + buy};
    }
    const qq = cnt ? line(Math.ceil(e.v - 1e-9), u, '', 1).q : need;
    return {...e, nm, html: `${esc(nm)} · <b>${esc(qq)}</b>`, txt: nm + ' : ' + qq};
  }).sort((a,b) => a.nm.localeCompare(b.nm, 'fr'));
  return {ids, groups: RAYONS.map(ry => [ry, items.filter(x => x.rule === ry)]).filter(g => g[1].length), pan: items.filter(x => x.rule === 'P')};
}
const li = x => `<li><label><input type="checkbox" data-k="${esc(x.key)}"${S.chk[x.key] ? ' checked' : ''}><span>${x.html}</span></label></li>`;
function courses(){
  const L = shopping(); courses.L = L;
  app.innerHTML = `<section class="wrap page cs"><h1>Liste de courses</h1>
  ${L.ids.length ? `<p class="lead">Quantités arrondies aux formats vendus en magasin, rangées par rayon.</p>
  <div class="cr">${L.ids.map(id => `<span class="pill"><a href="#r-${id}">${esc(byId[id].nom)}</a> · ${S.cart[id]} pers.<button class="iconbtn" data-rm="${id}" aria-label="Retirer ${esc(byId[id].nom)}">${ic('x')}</button></span>`).join('')}</div>
  <div class="shop"><div class="panel ray">${L.groups.map(([ry, a]) => `<h2>${ry}</h2><ul class="il">${a.map(li).join('')}</ul>`).join('') || '<p>Rien à acheter : tout est dans le placard.</p>'}</div>
  ${L.pan.length ? `<div class="panel pan"><h2 class="h">Placard à vérifier</h2><p>Coche ce que tu as déjà à la maison.</p><ul class="il">${L.pan.map(li).join('')}</ul></div>` : ''}</div>
  <div class="acts"><button class="btn" id="copy">${ic('copy')}Copier la liste</button><button class="btn ghost" id="clear">Vider la liste</button></div>`
  : `<div class="empty"><p>Ta liste est vide. Ouvre une recette et touche « Ajouter aux courses » : ses ingrédients s'additionnent ici, rangés par rayon.</p><a class="btn" href="#recettes">Voir les recettes</a></div>`}</section>`;
}

/* ───── réglages ───── */
function settings(){
  const nPh = Object.keys(LP).length;
  app.innerHTML = `<section class="wrap page"><h1>Réglages</h1><div class="set">
  <div class="panel"><h2>Apparence</h2><p>Auto suit le réglage clair ou sombre de ton appareil. OLED est un noir pur, qui économise la batterie des écrans OLED.</p>
    <div class="seg" role="group" aria-label="Thème">${[['auto','Auto'],['papier','Papier'],['oled','OLED']].map(([v,l]) => `<button data-th="${v}" aria-pressed="${P.theme === v}">${l}</button>`).join('')}</div></div>
  <div class="panel"><label class="sw"><span><h2>Mode « nuls en cuisine »</h2><p style="margin:0">Étapes réécrites en détail avec des repères concrets, mots techniques expliqués d'un toucher, et une partie « Avant de commencer » avec les ustensiles.</p></span><input type="checkbox" id="debsw"${S.deb ? ' checked' : ''}></label></div>
  <div class="panel"><label class="sw"><span><h2>Son des minuteurs</h2><p style="margin:0">Les durées écrites dans les étapes se touchent pour lancer un minuteur. Le téléphone sonne et vibre à la fin.</p></span><input type="checkbox" id="sndsw"${P.snd ? ' checked' : ''}></label></div>
  <div class="panel"><h2>Données</h2><p style="margin:0">Favoris, liste de courses, photos et réglages sont gardés sur cet appareil, et l'appli marche sans réseau.</p></div>
  <div class="panel"><h2>Mes photos</h2><p style="margin:0">${nPh ? plural(nPh, 'recette') + ' avec ta propre photo.' : 'Aucune pour l\'instant : touche l\'appareil photo sur une fiche recette pour mettre la tienne.'}</p></div>
  <p style="color:var(--mut);font-size:14px;margin:0">Carnet de recettes · version 2 · ${R.length} recettes</p></div></section>`;
}
function applyTheme(){
  P.theme === 'auto' ? delete root.dataset.skin : root.dataset.skin = P.theme;
  try { localStorage.setItem('carnet-theme', P.theme); } catch(e) {}
  const dark = P.theme === 'oled' || (P.theme === 'auto' && (root.dataset.theme === 'dark' || (!root.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches)));
  document.querySelector('meta[name=theme-color]').content = dark ? '#000000' : '#2f5d34';
}

/* ───── mode cuisine ───── */
let ci = 0, wl = null;
const lock = async () => { try { wl = await navigator.wakeLock?.request('screen'); } catch(e) {} };
function openCook(){ ci = 0; cookEl.hidden = false; document.body.classList.add('cooking'); $('#cil').innerHTML = ingHTML(cur, pers(cur)); $('#cbody').classList.remove('ing'); drawCook(); lock(); $('#cnext').focus(); }
function closeCook(){ cookEl.hidden = true; document.body.classList.remove('cooking'); try { wl && wl.release(); } catch(e) {} wl = null; }
function drawCook(){ const st = stepsOf(cur), n = st.length;
  $('#ctitle').textContent = cur.nom; $('#cstep').textContent = `Étape ${ci+1} sur ${n}`; $('#ctext').innerHTML = rich(st[ci], cur.nom + ' · étape ' + (ci+1));
  $('#cbar').style.width = ((ci+1) / n * 100) + '%'; $('#cprev').disabled = ci === 0; $('#cnext').textContent = ci === n-1 ? 'Terminé' : 'Suivant'; }
const go = d => { const n = stepsOf(cur).length; if (ci + d >= n) return closeCook(); ci = Math.max(0, ci + d); $('#cbody').classList.remove('ing'); $('#cingbtn').textContent = 'Ingrédients'; drawCook(); };

/* ───── divers ───── */
let tt;
const toast = t => { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 2400); };
function badges(){ $('#cartn').textContent = Object.keys(S.cart).filter(id => byId[id]).length || ''; $('#favn').textContent = ''; }
function toggleFav(id){
  const i = S.fav.indexOf(id); i < 0 ? S.fav.push(id) : S.fav.splice(i,1); save();
  const on = i < 0;
  document.querySelectorAll(`[data-f="${id}"]`).forEach(b => { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  if (view === 'favoris') favs();
}
function setDeb(on){ S.deb = on; save(); refresh(true); toast(on ? 'Mode « nuls en cuisine » activé' : 'Mode « nuls en cuisine » désactivé'); }
function refresh(full){
  const y = scrollY;
  if (view === 'rec') { if (full !== false) recipe(cur); }
  else if (view === 'home') home();
  else if (view === 'favoris') favs();
  else if (view === 'courses') courses();
  else if (view === 'reglages') settings();
  if (view === 'home') homeY = y; else requestAnimationFrame(() => scrollTo(0, y));
}

/* ───── événements ───── */
document.addEventListener('click', e => {
  if (e.target.id === 'scrim') return document.body.classList.remove('fopen');
  const t = e.target.closest('button');
  if (!t) { const st = e.target.closest('.step'); if (st && !e.target.closest('a,label')) { const n = st.querySelector('.n'); st.classList.toggle('done'); n.setAttribute('aria-pressed', st.classList.contains('done')); } return; }
  const d = t.dataset;
  if (d.tm) { startTimer(+d.tm, d.lab); t.classList.add('run'); }
  else if (d.lx) { const box = t.closest('.tx, .ctext, li'), ex = box.querySelector(`.def[data-for="${d.lx}"]`);
    if (ex) { ex.remove(); t.setAttribute('aria-expanded', 'false'); }
    else { const s = document.createElement('span'); s.className = 'def'; s.dataset.for = d.lx; const b = document.createElement('b'); b.textContent = LEX[+d.lx].w; s.append(b, ' : ' + LEX[+d.lx].d); box.append(s); t.setAttribute('aria-expanded', 'true'); } }
  else if (t.classList.contains('n')) { const st = t.closest('.step'); st.classList.toggle('done'); t.setAttribute('aria-pressed', st.classList.contains('done')); }
  else if (d.tp) { const x = T.find(y => y.id === d.tp); if (x) { if (x.pz != null) { x.end = Date.now() + x.pz * 1000; x.pz = null; } else x.pz = leftOf(x); wr('carnet-timers', T); drawTimers(); } }
  else if (d.tx) { T = T.filter(y => y.id !== d.tx); wr('carnet-timers', T); drawTimers(); }
  else if (d.cat) { const v = d.cat;
    if (v === 'veg') F.reg.has('vegetarien') ? F.reg.delete('vegetarien') : F.reg.add('vegetarien');
    else { const on = F.cat.size === 1 && F.cat.has(v); F.cat.clear(); if (!on) F.cat.add(v); }
    grid(); $('#all').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}); }
  else if (d.rail) { const r = document.getElementById(d.rail); r.scrollBy({left: +d.d * r.clientWidth * .85, behavior:'smooth'}); }
  else if (d.g) { const s = F[d.g]; s.has(d.v) ? s.delete(d.v) : s.add(d.v); grid(); }
  else if (d.f) toggleFav(d.f);
  else if (d.p) { PERS[cur.id] = Math.min(40, Math.max(1, pers(cur) + +d.p)); ings(); }
  else if (d.rm) { delete S.cart[d.rm]; save(); badges(); courses(); }
  else if (d.th) { P.theme = d.th; wr('carnet-prefs', P); applyTheme(); settings(); }
  else if ('reset' in d || t.id === 'freset') { G.forEach(([k]) => F[k].clear()); q = ''; $('#q').value = ''; grid(); }
  else if (t.id === 'fbtn') document.body.classList.add('fopen');
  else if (t.id === 'fclose' || t.id === 'fdone') document.body.classList.remove('fopen');
  else if (t.id === 'addcart') { S.cart[cur.id] = pers(cur); save(); badges(); toast(`Ajouté aux courses pour ${plural(pers(cur),'personne')}`); }
  else if (t.id === 'picrm') rmPhoto(cur);
  else if (t.id === 'cookbtn') openCook();
  else if (t.id === 'cclose') closeCook();
  else if (t.id === 'cnext') go(1);
  else if (t.id === 'cprev') go(-1);
  else if (t.id === 'cingbtn') { const on = $('#cbody').classList.toggle('ing'); t.textContent = on ? 'Étape' : 'Ingrédients'; }
  else if (t.id === 'copy') { const L = courses.L, un = a => a.filter(x => !S.chk[x.key]);
    const txt = [...L.groups.map(([ry,a]) => [ry, un(a)]), ['Placard à vérifier', un(L.pan)]].filter(g => g[1].length).map(([ry,a]) => ry + '\n' + a.map(x => '- ' + x.txt).join('\n')).join('\n\n');
    navigator.clipboard.writeText(txt).then(() => toast('Liste copiée'), () => toast('Copie impossible ici')); }
  else if (t.id === 'clear') { if (!d.c) { d.c = 1; t.textContent = 'Confirmer : tout vider'; return; } S.cart = {}; S.chk = {}; save(); badges(); courses(); }
});
document.addEventListener('change', e => {
  const el = e.target, k = el.dataset.k;
  if (k) { el.checked ? S.chk[k] = 1 : delete S.chk[k]; save(); }
  else if (el.id === 'debsw') setDeb(el.checked);
  else if (el.id === 'sndsw') { P.snd = el.checked; wr('carnet-prefs', P); if (P.snd) { audio(); beep(); } }
  else if (el.id === 'photo' && el.files && el.files[0]) setPhoto(cur, el.files[0]);
});
document.addEventListener('keydown', e => {
  if (!cookEl.hidden) { if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1); else if (e.key === 'Escape') closeCook(); }
  else if (e.key === 'Escape') document.body.classList.remove('fopen');
  else if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && e.target.closest && e.target.closest('.rail')) { const r = e.target.closest('.rail'); r.scrollBy({left: (e.key === 'ArrowRight' ? 1 : -1) * r.clientWidth * .85, behavior:'smooth'}); }
});
let x0 = null;
$('#cbody').addEventListener('pointerdown', e => x0 = e.clientX);
$('#cbody').addEventListener('pointerup', e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { if (!cookEl.hidden) lock(); tickT(); } });
new MutationObserver(applyTheme).observe(root, {attributes: true, attributeFilter: ['data-theme']});
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);

/* ───── navigation ───── */
function route(){
  if (view === 'home') homeY = scrollY;
  document.body.classList.remove('fopen'); if (!cookEl.hidden) closeCook();
  const h = decodeURIComponent(location.hash.slice(1));
  let tab = 'recettes';
  if (h.startsWith('r-') && byId[h.slice(2)]) { view = 'rec'; recipe(byId[h.slice(2)]); scrollTo(0,0); document.title = byId[h.slice(2)].nom + ' · Carnet de recettes'; }
  else if (h === 'favoris') { view = tab = 'favoris'; favs(); scrollTo(0,0); document.title = 'Favoris · Carnet de recettes'; }
  else if (h === 'courses') { view = tab = 'courses'; courses(); scrollTo(0,0); document.title = 'Liste de courses · Carnet de recettes'; }
  else if (h === 'reglages') { view = tab = 'reglages'; settings(); scrollTo(0,0); document.title = 'Réglages · Carnet de recettes'; }
  else { view = 'home'; home(); document.title = 'Carnet de recettes'; }
  document.querySelectorAll('.tab').forEach(a => a.dataset.tab === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
}
addEventListener('hashchange', route);
applyTheme(); badges(); route(); drawTimers();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
}

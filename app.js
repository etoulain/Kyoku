'use strict';
const $ = (s, r = document) => r.querySelector(s);
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
let lang = store.get('kyokushin-lang', (navigator.language || '').startsWith('fr') ? 'fr' : 'en');
let myBelt = store.get('kyokushin-my-belt', 'orange');
const ORDER = ['orange', 'blue', 'blue8', 'yellow', 'green', 'brown', 'brown1', 'black', 'brown2kyu', 'brown1kyu', 'shodan'];
if (!belts.find(b => b.id === 'blue8') && typeof SHEETS !== 'undefined') {
  const ex = SHEETS.blue8.sections.flatMap(s => s.lines.filter(l => l[0] !== '§').map(l => s.h.toUpperCase() + ' — ' + l));
  belts.push({ id: 'blue8', name: { en: 'Blue Belt', fr: 'Ceinture Bleue' }, nameJP: '青帯', kyu: '8th Kyu', color: '#2F6FD6',
    desc: { en: 'The aim of Karate-Do: mastering the mind through mastering the body. (Requirements shown in the dojo\'s original French.)', fr: 'Le but du Karate-Do : la maîtrise de l\'esprit à travers celle du corps.' },
    examRequirements: { en: ex, fr: ex }, techniques: [], kata: [{ name: 'Pinan Sono Ichi', meaning: 'Pinan 1' }] });
}
const BELTS = ORDER.map(id => belts.find(b => b.id === id)).filter(Boolean);
const T = {
  en: { belts: 'Belts', kata: 'Kata', gloss: 'Glossary', chapter: 'Chapter', ready: 'Ready', exam: 'Exam checklist', tech: 'Techniques', katas: 'Kata', done: 'done', mine: 'My belt', play: 'Play', pause: 'Pause', replay: 'Replay', prev: 'Prev', next: 'Next', soon: 'soon', moves: 'Moves', embusen: 'Embusen — floor path', search: 'Search a term…', watch: 'Watch', animate: 'Watch the kata animated', animateD: 'Taikyoku Sono Ichi & Ni — step by step', sheet: 'Dojo sheet', sheetNote: 'Transcribed from the dojo\'s printed sheet — original French.', criteria: 'Evaluation criteria:', libTitle: 'Kyokushin katas', set: 'Set as my belt', verify: 'Sequence from public sources — check it with your sensei.', now: 'Move', of: 'of', ttl: 'Path of the Belt', sub: 'Kyokushin study guide' },
  fr: { belts: 'Ceintures', kata: 'Kata', gloss: 'Glossaire', chapter: 'Chapitre', ready: 'Prêt', exam: 'Liste d\'examen', tech: 'Techniques', katas: 'Kata', done: 'fait', mine: 'Ma ceinture', play: 'Lecture', pause: 'Pause', replay: 'Rejouer', prev: 'Préc.', next: 'Suiv.', soon: 'bientôt', moves: 'Mouvements', embusen: 'Embusen — tracé au sol', search: 'Chercher un terme…', watch: 'Voir', animate: 'Voir le kata animé', animateD: 'Taikyoku Sono Ichi & Ni — pas à pas', sheet: 'Fiche du dojo', sheetNote: '', criteria: 'Critères d\'évaluation :', libTitle: 'Katas Kyokushin', set: 'Définir comme ma ceinture', verify: 'Séquence issue de sources publiques — à vérifier avec ton sensei.', now: 'Mouvement', of: 'sur', ttl: 'La Voie de la Ceinture', sub: 'Guide d\'étude Kyokushin' }
};
const t = k => T[lang][k];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const KFR = { 'Low block': 'Blocage bas', 'Stepping punch to the body': 'Coup de poing au corps en avançant', 'Stepping punch to the head': 'Coup de poing au visage en avançant', 'Ready — yoi': 'Prêt — yoi', 'Finished': 'Terminé', 'Ready': 'Prêt' };
const kt = s => (lang === 'fr' && KFR[s]) || s;

// glossary tooltips
const GKEYS = Object.keys(GLOSSARY).sort((a, b) => b.length - a.length);
const GRX = new RegExp('\\b(' + GKEYS.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b', 'gi');
const GLOW = {}; GKEYS.forEach(k => GLOW[k.toLowerCase()] = GLOSSARY[k]);
function tips(text) {
  return esc(text).replace(GRX, m => `<span class="jp-tip" tabindex="0" data-tip="${esc(GLOW[m.toLowerCase()] || '')}">${m}</span>`);
}
function groups(reqs) {
  const out = [];
  reqs.forEach(r => {
    const i = r.lastIndexOf(' — ');
    const label = i < 0 ? '' : r.slice(0, i), content = i < 0 ? r : r.slice(i + 3);
    let g = out[out.length - 1];
    if (!g || g.label !== label) { g = { label, items: [] }; out.push(g); }
    content.split(' · ').map(s => s.trim()).filter(Boolean).forEach(s => g.items.push(s));
  });
  return out;
}
function trH(s) {
  if (lang === 'fr') return s;
  return s.replace('Connaître la signification de', 'Vocabulary').replace(/Tachikata \([^)]*\)/, 'Tachikata — stances').replace('Kihon en', 'Kihon in').replace('statique', 'static')
    .replace('Ido Keiko', 'Ido keiko — moving practice').replace('Kata (sur 20 temps)', 'Kata (20 counts)').replace(/^Avec /, 'With ').replace('En position de combat', 'In fighting position')
    .replace(/^En /, 'In ').replace('Critères d\'évaluation', 'Evaluation criteria').replace('Présentation', 'Introduction');
}
function sheetGroups(sh) {
  const out = [];
  if (sh.intro.length) out.push({ label: lang === 'fr' ? 'Présentation' : 'Introduction', items: sh.intro.slice() });
  sh.sections.forEach(s => {
    let cur = { label: trH(s.h), items: [] };
    s.lines.forEach(l => {
      if (l[0] === '§') { if (cur.items.length) out.push(cur); cur = { label: trH(s.h) + ' — ' + trH(l.slice(1).trim()), items: [] }; }
      else l.split(' · ').map(x => x.trim()).filter(Boolean).forEach(x => cur.items.push(x));
    });
    if (cur.items.length) out.push(cur);
  });
  out.push({ label: lang === 'fr' ? 'Critères d\'évaluation' : 'Evaluation criteria', items: [sh.criteria] });
  return out;
}
const chk = id => { try { return JSON.parse(store.get('kyokushin-check-' + id, '[]')); } catch (e) { return []; } };

function chrome(route) {
  document.documentElement.lang = lang;
  $('#ttl').innerHTML = esc(t('ttl')) + '<small>' + esc(t('sub')) + '</small>';
  const links = [['belts', t('belts'), '帯'], ['kata', t('kata'), '型'], ['glossary', t('gloss'), '語']];
  $('#nav').innerHTML = links.map(l => `<a href="#/${l[0]}" class="${route === l[0] ? 'on' : ''}">${l[1]}</a>`).join('');
  $('#tabbar').innerHTML = links.map(l => `<a href="#/${l[0]}" class="${route === l[0] ? 'on' : ''}"><span class="jp">${l[2]}</span>${l[1]}</a>`).join('');
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.l === lang));
}

/* ---------- belts ---------- */
function viewBelts(id) {
  const belt = BELTS.find(b => b.id === id) || BELTS.find(b => b.id === myBelt) || BELTS[0];
  const idx = BELTS.indexOf(belt);
  const reqs = belt.examRequirements[lang];
  const sh = typeof SHEETS !== 'undefined' && (lang === 'en' && typeof SHEETS_EN !== 'undefined' ? SHEETS_EN : SHEETS)[belt.id];
  const g = sh ? sheetGroups(sh) : groups(reqs);
  const state = chk(belt.id);
  const total = g.reduce((n, x) => n + x.items.length, 0);
  let n = 0;
  const examHtml = g.map((x, gi) => `<div class="eg"><h4>${tips(x.label || t('exam'))}</h4><ul>${x.items.map((it, ii) => {
    const key = gi + '.' + ii; n++;
    return `<li><label><input type="checkbox" data-k="${key}" ${state.includes(key) ? 'checked' : ''}><span>${tips(it)}</span></label></li>`;
  }).join('')}</ul></div>`).join('');
  const done = state.length > total ? total : state.length;
  const pct = total ? done / total : 0;
  const C = 2 * Math.PI * 62;
  const rail = BELTS.map(b => {
    const cs = chk(b.id).length;
    return `<a class="chip ${b.id === belt.id ? 'on' : ''}" href="#/belts/${b.id}" style="text-decoration:none"><i style="background:${b.color}"></i>${esc(b.name[lang])}${b.id === myBelt ? `<span class="you">${UI[lang].youLabel}</span>` : ''}</a>`;
  }).join('');
  const techs = belt.techniques.map((tc, i) => {
    const img = (typeof getTechniqueFig === 'function' && getTechniqueFig(tc.posterKey || tc.romaji, tc.romaji)) || '';
    return `<button class="panel tc" data-t="${i}"><div class="im">${img || `<span class="jp" style="font-size:40px;color:var(--acc)">${esc(tc.japanese.slice(0, 2))}</span>`}</div><div class="tx"><div class="jpn">${esc(tc.japanese)}</div><h3>${esc(tc.romaji)}</h3><div class="fr">${esc(lang === 'fr' ? tc.french : tc.english)}</div><span class="tag">${esc(tc.tag)}</span><p>${esc(tc.desc[lang])}</p></div></button>`;
  }).join('');
  const hasKata = (belt.kata || []).some(k => /Taikyoku Sono (Ichi|Ni)/.test(k.name));
  $('#app').innerHTML = `<div class="layout"><aside class="rail"><h3>${t('belts')}</h3>${rail}</aside><div>
  <section class="panel hero" style="--bc:${belt.color}"><div><span class="ch">${t('chapter')} ${idx + 1} · ${esc(belt.kyu)}</span>
    <h1>${esc(belt.name[lang])} <span class="jp">${esc(belt.nameJP)}</span></h1><p>${esc(belt.desc[lang])}</p>
    ${belt.id !== myBelt ? `<p><button class="btn sm" id="setmine">★ ${t('set')}</button></p>` : ''}</div>
    <div class="ring"><svg viewBox="0 0 132 132"><circle cx="66" cy="66" r="62" fill="none" stroke="#E7E3DA" stroke-width="7"/><circle cx="66" cy="66" r="62" fill="none" stroke="${belt.color}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(C * pct).toFixed(1)} ${C.toFixed(1)}"/></svg><div><b id="cnt">${done}/${total}</b><small>${t('done')}</small></div></div></section>
  ${hasKata ? `<a class="panel banner" href="#/kata" style="text-decoration:none;margin:0 0 10px"><div><h3>${t('animate')} 型</h3><div style="opacity:.8">${t('animateD')}</div></div><span class="btn">▶ ${t('play')}</span></a>` : ''}
  <div class="sec"><h2>${t('exam')}</h2><span class="jp">試験</span></div><div class="exam">${examHtml}</div>
  ${techs ? `<div class="sec"><h2>${t('tech')}</h2><span class="jp">技</span></div><div class="techs">${techs}</div>` : ''}
  ${(belt.kata || []).length ? `<div class="sec"><h2>${t('katas')}</h2><span class="jp">型</span></div><div class="krow">${belt.kata.map(k => `<div class="kc"><div><b>${esc(k.name)}</b><span>${esc(k.meaning || '')}</span></div></div>`).join('')}</div>` : ''}
  </div></div>`;
  const app = $('#app');
  app.querySelectorAll('.eg input').forEach(cb => cb.addEventListener('change', () => {
    const s = new Set(chk(belt.id)); cb.checked ? s.add(cb.dataset.k) : s.delete(cb.dataset.k);
    store.set('kyokushin-check-' + belt.id, JSON.stringify([...s]));
    const d = Math.min(s.size, total);
    $('#cnt').textContent = d + '/' + total;
    app.querySelector('.ring circle:last-of-type').setAttribute('stroke-dasharray', (C * (total ? d / total : 0)).toFixed(1) + ' ' + C.toFixed(1));
  }));
  app.querySelectorAll('.tc').forEach(b => b.addEventListener('click', () => {
    const tc = belt.techniques[+b.dataset.t];
    openModal(`<h2>${esc(tc.romaji)} <span class="jp">${esc(tc.japanese)}</span></h2><p>${esc(tc.desc[lang])}</p>` +
      (typeof getTechniqueFig === 'function' ? (getTechniqueFig(tc.posterKey || tc.romaji, tc.romaji) || '') : '') + (tc.video ? `<p><a class="btn" target="_blank" rel="noopener" href="${esc(tc.video)}">▶ ${UI[lang].watchShort.replace('▶ ', '')}</a></p>` : ''));
  }));
  const sm = $('#setmine'); if (sm) sm.onclick = () => { myBelt = belt.id; store.set('kyokushin-my-belt', myBelt); route(); };
  const ra = $('.rail .chip.on'); if (ra && ra.scrollIntoView) ra.scrollIntoView({ block: 'nearest', inline: 'center' });
}

/* ---------- kata ---------- */
let comp = null;
function viewKata() {
  const lib = KATA_LIBRARY.map(c => `<section><h2>${esc(c.label[lang])} <small>${c.count}</small></h2><div class="krow">${c.katas.map(k => `<div class="kc"><div><b>${esc(k.name)}</b><span>${esc(k.meaning[lang])}</span></div><a class="btn sm" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=kyokushin+${encodeURIComponent(k.name)}+kata">▶</a></div>`).join('')}</div></section>`).join('');
  $('#app').innerHTML = `<div class="kata-wrap"><div class="kh"><div><div class="jp" id="kjp"></div><h1 id="kname"></h1><div style="color:var(--sub)" id="ksub"></div></div><div class="pills" id="kvar"></div></div>
  <div class="kgrid"><div class="panel stage" id="fig"></div><div style="display:grid;gap:14px;align-content:start">
   <div class="panel now" id="now"></div><div class="panel embw" style="padding:14px"><div class="n" style="font:800 12px Inter;text-transform:uppercase;letter-spacing:.1em;color:var(--sub)">${t('embusen')}</div><div id="emb"></div></div></div></div>
  <div class="ctl" id="ctl"></div><div><div class="n" style="font:800 12px Inter;text-transform:uppercase;letter-spacing:.1em;color:var(--sub);margin-bottom:6px">${t('moves')}</div><div class="moves" id="moves"></div></div>
  <p style="color:var(--sub);font-size:13px;margin:0">⚠ ${t('verify')}</p>
  <div class="sec"><h2>${t('libTitle')}</h2><span class="jp">型</span></div><div class="lib">${lib}</div></div>`;
  if (comp) comp.componentWillUnmount();
  comp = new KataEngine.Component({ accent: '#E8731A' });
  comp.state.playing = true;
  const mv = $('#moves');
  mv.innerHTML = KataEngine.SEQ.map((m, i) => `<button class="mv ${m[2] === 'g' ? '' : 'p'}" data-i="${i}">${i + 1}${m[4] ? '<i></i>' : ''}</button>`).join('');
  mv.addEventListener('click', e => { const b = e.target.closest('.mv'); if (b) comp.setState({ P: +b.dataset.i + 0.0001, playing: false }); });
  let sig = '';
  const upd = () => {
    if (!$('#fig')) return;
    const v = comp.renderVals();
    $('#fig').innerHTML = KataEngine.render(KataEngine.TPL.figure, v);
    $('#emb').innerHTML = KataEngine.render(KataEngine.TPL.embusen, v);
    const c = v.cur;
    $('#now').innerHTML = `<div class="n">${t('now')} ${c.num} ${t('of')} 20 · ${esc(kt(c.progressLabel))}</div><div class="jp">${esc(c.jp)}</div><h2>${esc(c.romaji)}</h2><div>${esc(kt(c.en))} · ${esc(c.stance)}</div><div class="bar" aria-hidden="true"><i style="width:${c.pct}%;display:block"></i></div>`;
    const s = [v.kata.name, v.playLabel, v.variants.map(x => x.active).join(), v.speeds.map(x => x.active).join()].join('|');
    if (s !== sig) {
      sig = s;
      $('#kjp').textContent = v.kata.jp; $('#kname').textContent = v.kata.name;
      $('#ksub').textContent = lang === 'fr' ? (comp.state.variant === 'ni' ? 'Même tracé, coups de poing au visage' : '20 mouvements — blocage bas puis coup de poing au corps') : v.kata.sub;
      $('#kvar').innerHTML = v.variants.map((x, i) => `<button class="pill ${x.active ? 'on' : ''}" data-v="${i}" ${i === 2 ? 'disabled' : ''}>${x.label.replace('soon', t('soon'))}</button>`).join('');
      const pl = v.playLabel === 'Pause' ? t('pause') : v.playLabel === 'Replay' ? t('replay') : t('play');
      $('#ctl').innerHTML = `<button class="btn pri" data-a="toggle">${v.playLabel === 'Pause' ? '⏸' : '▶'} ${pl}</button><button class="btn" data-a="prev">◀ ${t('prev')}</button><button class="btn" data-a="next">${t('next')} ▶</button><span class="sp"></span>${v.speeds.map((x, i) => `<button class="pill ${x.active ? 'on' : ''}" data-s="${i}">${x.label}</button>`).join('')}`;
    }
    mv.querySelectorAll('.mv').forEach((b, i) => b.classList.toggle('on', v.chips[i].active));
  };
  comp.onChange = upd;
  document.addEventListener('click', kataClick);
  comp.componentDidMount(); upd();
  comp._v = () => comp.renderVals();
}
function kataClick(e) {
  if (!comp || !$('#ctl')) return document.removeEventListener('click', kataClick);
  const v = comp.renderVals(), b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.a) v[b.dataset.a]();
  else if (b.dataset.s) v.speeds[+b.dataset.s].on();
  else if (b.dataset.v && b.dataset.v !== '2') v.variants[+b.dataset.v].on();
}

/* ---------- glossary ---------- */
function viewGlossary() {
  const keys = Object.keys(GLOSSARY).sort((a, b) => a.localeCompare(b));
  $('#app').innerHTML = `<div class="sec" style="margin-top:0"><h2>${t('gloss')}</h2><span class="jp">用語</span></div><input class="search" id="q" type="search" placeholder="${esc(t('search'))}" aria-label="${esc(t('search'))}"><div class="gl" id="gl"></div>`;
  const draw = q => { $('#gl').innerHTML = keys.filter(k => (k + ' ' + GLOSSARY[k]).toLowerCase().includes(q)).map(k => `<div><b>${esc(k)}</b><span>${esc(GLOSSARY[k])}</span></div>`).join(''); };
  draw(''); $('#q').addEventListener('input', e => draw(e.target.value.trim().toLowerCase()));
}

function openModal(html) { $('#mb').innerHTML = html; $('#modal').hidden = false; $('#mx').focus(); }
$('#mx').onclick = () => $('#modal').hidden = true;
$('#modal').onclick = e => { if (e.target.id === 'modal') e.target.hidden = true; };
document.addEventListener('keydown', e => { if (e.key === 'Escape') $('#modal').hidden = true; });
document.querySelectorAll('.lang button').forEach(b => b.onclick = () => { lang = b.dataset.l; store.set('kyokushin-lang', lang); route(); });

function route() {
  const [r, a] = (location.hash.replace(/^#\/?/, '') || 'belts').split('/');
  if (comp && r !== 'kata') { comp.componentWillUnmount(); comp = null; }
  const name = ['belts', 'kata', 'glossary'].includes(r) ? r : 'belts';
  chrome(name);
  if (name === 'kata') viewKata(); else if (name === 'glossary') viewGlossary(); else viewBelts(a || myBelt);
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
route();

/* install banner + SW */
let dip = null;
addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); dip = e;
  if (store.get('kyokushin-install-dismissed', '') === '1') return;
  $('#it').textContent = UI[lang].installTitle; $('#id').textContent = UI[lang].installDesc; $('#install').hidden = false;
});
$('#ib').onclick = async () => { if (dip) { dip.prompt(); await dip.userChoice; dip = null; } $('#install').hidden = true; };
$('#ic').onclick = () => { $('#install').hidden = true; store.set('kyokushin-install-dismissed', '1'); };
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

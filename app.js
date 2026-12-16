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
  en: { belts: 'Belts', kata: 'Kata', gloss: 'Glossary', chapter: 'Chapter', ready: 'Ready', exam: 'Exam checklist', tech: 'Techniques', katas: 'Kata', done: 'done', mine: 'My belt', play: 'Play', pause: 'Pause', replay: 'Replay', prev: 'Prev', next: 'Next', soon: 'soon', moves: 'Moves', embusen: 'Embusen — floor path', refVideo: 'Reference video (YouTube)', search: 'Search a term…', watch: 'Watch', animate: 'Watch the kata animated', animateD: 'Taikyoku Sono Ichi & Ni — step by step', flipHint: 'tap to flip', learned: 'Learned', sheet: 'Dojo sheet', sheetNote: 'Transcribed from the dojo\'s printed sheet — original French.', criteria: 'Evaluation criteria:', libTitle: 'Kyokushin katas', set: 'Set as my belt', verify: 'Sequence from public sources — check it with your sensei.', now: 'Move', of: 'of', ttl: 'Path of the Belt', sub: 'Kyokushin study guide' },
  fr: { belts: 'Ceintures', kata: 'Kata', gloss: 'Glossaire', chapter: 'Chapitre', ready: 'Prêt', exam: 'Liste d\'examen', tech: 'Techniques', katas: 'Kata', done: 'fait', mine: 'Ma ceinture', play: 'Lecture', pause: 'Pause', replay: 'Rejouer', prev: 'Préc.', next: 'Suiv.', soon: 'bientôt', moves: 'Mouvements', embusen: 'Embusen — tracé au sol', refVideo: 'Vidéo de référence (YouTube)', search: 'Chercher un terme…', watch: 'Voir', animate: 'Voir le kata animé', animateD: 'Taikyoku Sono Ichi & Ni — pas à pas', flipHint: 'touche pour retourner', learned: 'Appris', sheet: 'Fiche du dojo', sheetNote: '', criteria: 'Critères d\'évaluation :', libTitle: 'Katas Kyokushin', set: 'Définir comme ma ceinture', verify: 'Séquence issue de sources publiques — à vérifier avec ton sensei.', now: 'Mouvement', of: 'sur', ttl: 'La Voie de la Ceinture', sub: 'Guide d\'étude Kyokushin' }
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
    if (!g || g.label !== label) { g = { label, items: [], vocab: /^vocab/i.test(label) }; out.push(g); }
    content.split(' · ').map(s => s.trim()).filter(Boolean).forEach(s => g.items.push(s));
  });
  return out;
}
const KW = {
 seiken:'正拳',jodan:'上段',chudan:'中段',gedan:'下段',tsuki:'突き',zuki:'突き',uke:'受け',geri:'蹴り',keri:'蹴り',barai:'払い',dachi:'立ち',soto:'外',oi:'追い',gyaku:'逆',mae:'前',ushiro:'後ろ',yoko:'横',mawashi:'回し',keage:'蹴上げ',kekomi:'蹴込み',
 kin:'金',kinteki:'金的',kansetsu:'関節',shuto:'手刀',haito:'背刀',tettsui:'鉄槌',uraken:'裏拳',shotei:'掌底',teisho:'底掌',koken:'弧拳',nukite:'貫手',empi:'猿臂',hiji:'肘',age:'上げ',oroshi:'下ろし',otoshi:'落とし',kake:'掛け',kagi:'鉤',shita:'下',ago:'顎',ganmen:'顔面',hizo:'脾臓',sayu:'左右',sakotsu:'鎖骨',hiza:'膝',kakato:'踵',ura:'裏',morote:'諸手',juji:'十字',kosa:'交差',
 heiko:'平行',heisoku:'閉足',fudo:'不動',zenkutsu:'前屈',kokutsu:'後屈',kiba:'騎馬',sanchin:'三戦',neko:'猫',ashi:'足',hachiji:'八字',musubi:'結び',yoi:'用意',shizen:'自然',tai:'体',hangetsu:'半月',moro:'諸',shiko:'四股',hantai:'反対',hajime:'始め',yame:'止め',naore:'直れ',yasume:'休め',
 dogi:'道着',obi:'帯',kihon:'基本',kata:'型',kumite:'組手',randori:'乱取り',jiyu:'自由',sensei:'先生',sempai:'先輩',kohai:'後輩',shihan:'師範',shidoin:'指導員',sosai:'総裁',kancho:'館長',rei:'礼',osu:'押忍',dojo:'道場',karate:'空手',do:'道',kyokushin:'極真',kai:'会',
 taikyoku:'太極',sono:'その',ichi:'一',ni:'二',san:'三',yon:'四',go:'五',pinan:'平安',gekisai:'撃砕',tekki:'鉄騎',sokugi:'足技',yakusoku:'約束',ippon:'一本',sanbon:'三本',tori:'取り',ido:'移動',keiko:'稽古',kaiten:'回転',maeni:'前に',sagari:'下がり',mawatte:'回って',migi:'右',hidari:'左',kamae:'構え',tameshiwari:'試割り',waza:'技',hikite:'引き手',sokuto:'足刀',haisoku:'足背',chusoku:'中足',teisoku:'底足',
 kiai:'気合',kime:'決め',zanshin:'残心',ibuki:'息吹',kokyu:'呼吸',ho:'法',dan:'段',kyu:'級',aka:'赤',shiro:'白',chui:'注意',hansoku:'反則',shikkaku:'失格',hantei:'判定',kachi:'勝ち',jogai:'場外',zoko:'続行',shiai:'試合',jun:'順',nihon:'二本',yonhon:'四本',haishu:'背手',hiraken:'平拳',tobi:'飛び',renraku:'連絡',ryu:'流',mokuso:'黙想',anza:'安座',seiza:'正座',osae:'押え',ma:'間',ai:'合い',no:'の',waza:'技',kara:'空',te:'手',shin:'真',kyoku:'極',hiji:'肘',yonjugo:'四十五',kyuju:'九十',osai:'押さえ',moroashi:'諸足',wakatta:'分かった',bunkai:'分解',nihon:'二本'
};
const KP = {'yonjugo do':'四十五度','yonju go do':'四十五度','kyuju do':'九十度','hyaku hachiju do':'百八十度','yonjugo':'四十五','reno ji dachi':'レの字立ち','re no ji dachi':'レの字立ち','karate do':'空手道','shizen tai':'自然体','waza ari':'技あり','keiko gi':'稽古着','karate gi':'空手着','sanchin dachi':'三戦立ち','kyokushin kai':'極真会','tsuruashi dachi':'鶴足立ち','kake ashi dachi':'掛け足立ち','jiyu kumite':'自由組手','shin':'真'};
function kanjiOf(text) {
  let s = String(text).replace(/\(.*?\)/g, '').split(' : ')[0].split(/\s*=\s*/)[0].trim();
  if (!s || s.length > 40 || /[0-9]/.test(s)) return '';
  const n = nrm(s);
  if (KP[n]) return KP[n];
  const tk = n.split(' ');
  if (tk.length > 6) return '';
  let out = '';
  for (let i = 0; i < tk.length; i++) {
    let w = tk[i], k;
    if (w === 'uchi') k = (i === 0 || /^(uke|mawashi|hachiji)$/.test(tk[i + 1] || '')) ? '内' : '打ち';
    else if (w === 'ura' && tk[i + 1] === 'ken') { k = '裏拳'; i++; }
    else k = KW[w];
    if (!k) return '';
    out += k;
  }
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
  const intro = sh.intro.filter(l => !/^(La pratique|Martial arts practice|Le but du|The aim of)/.test(l));
  if (intro.length) out.push({ label: lang === 'fr' ? 'Présentation' : 'Introduction', items: intro });
  sh.sections.forEach(s => {
    const voc = /signification/i.test(s.h);
    let cur = { label: trH(s.h), items: [], vocab: voc };
    s.lines.forEach(l => {
      if (l[0] === '§') { if (cur.items.length) out.push(cur); cur = { label: trH(s.h) + ' — ' + trH(l.slice(1).trim()), items: [] }; }
      else if (voc && /^[A-Z-]+ : [A-Z]{1,6} = /.test(l)) cur.items.push(l);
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

const nrm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const GN = {}; Object.keys(GLOSSARY).forEach(k => GN[nrm(k)] = GLOSSARY[k]);
const EXTRA = {
  'mokuso': ['Silent meditation (start/end of class)', 'Méditation silencieuse (début/fin de cours)'], 'mokuso yame': ['End of meditation', 'Fin de la méditation'],
  'morote uke': ['Double block (both forearms)', 'Blocage double (deux avant-bras)'], 'mae te tsuki': ['Punch with the front hand', 'Coup de poing de la main avant'],
  'hiza': ['Knee', 'Genou'], 'kake': ['Hook (as in Kake Geri, hooking kick)', 'Crochet (Kake Geri : coup de pied en crochet)'], 'ago': ['Chin', 'Menton'], 'age': ['Rising / upward', 'Montant, vers le haut'],
  'keiko geiko': ['Practice, training', 'Entraînement, pratique'], 'keiko': ['Practice, training', 'Entraînement, pratique'], 'kohai sempai': ['Junior student – senior student', 'Élève junior – élève plus ancien'],
  'kyu': ['Student grade (below black belt)', 'Grade d\'élève (avant la ceinture noire)'], 'dan': ['Black-belt grade', 'Grade de ceinture noire'],
  'shidoin': ['Instructor', 'Instructeur'], 'sensei': ['Teacher', 'Professeur'], 'shihan': ['Expert / master teacher', 'Expert, maître'],
  'kokyu ho': ['Breathing method', 'Méthode de respiration'], 'shinkokyu ho': ['Deep-breathing method', 'Méthode de respiration profonde'],
  'nukite': ['Spear hand (fingertip thrust); nihon = 2 fingers, yonhon = 4 fingers', 'Main en lance (pointe des doigts) ; nihon = 2 doigts, yonhon = 4 doigts'],
  'sakutsu': ['Collarbone (sakotsu), a striking target', 'Clavicule (sakotsu), cible de frappe'], 'migi ashi mae': ['Right foot forward', 'Pied droit devant'], 'hidari ashi ushiro': ['Left foot back', 'Pied gauche derrière'],
  'shiai': ['Tournament match', 'Combat de compétition'], 'kata en ura': ['Kata performed in reverse (ura)', 'Kata exécuté en inversé (ura)'],
  'kaiten maeni': ['Turning movement, advancing', 'Rotation en avançant'], 'kaiten sagari': ['Turning movement, retreating', 'Rotation en reculant'],
  'yonjugo do': ['45 degrees', '45 degrés'], 'aka': ['Red', 'Rouge'], 'shiro': ['White', 'Blanc'], 'jogai': ['Out of the ring / out of bounds', 'Hors de l\'aire de combat'],
  'zoko': ['Continue (resume the fight)', 'Continuer (reprendre le combat)'], 'kachi': ['Win, victory', 'Victoire'], 'chui': ['Warning', 'Avertissement'],
  'enkei': ['Circular / round', 'Circulaire'], 'ryu': ['Style, school', 'Style, école'],
};
const INSTR = /^(savoir|be able|vos explications|your explanation)/i;
function flipData(item) {
  let term = item, meaning = '';
  let m = item.match(/^(.+?) +: +(.+)$/);
  if (m) { term = m[1]; meaning = m[2]; }
  else if ((m = item.match(/^([A-Z]{1,6}) = (.+)$/))) { term = m[1]; meaning = m[2]; }
  const key = nrm(term.replace(/\(.*?\)/g, ''));
  const ex = EXTRA[key];
  if (ex) meaning = ex[lang === 'fr' ? 1 : 0];
  if (!meaning) { const p = term.match(/^(.*?)\s*\((.+)\)\s*$/); if (p) { term = p[1]; meaning = p[2]; } }
  if (!meaning) { const parts = term.split(/\s*=\s*/); for (const p of parts) { const g = GN[nrm(p)] || (EXTRA[nrm(p)] || [])[lang === 'fr' ? 1 : 0]; if (g) { meaning = g; break; } } }
  if (!meaning) meaning = GN[key] || (lang === 'fr' ? 'Pas encore défini ici — demande à ton sensei.' : 'Not defined here yet — ask your sensei.');
  return { term: term.trim(), meaning: meaning.charAt(0).toUpperCase() + meaning.slice(1) };
}

function viewBelts(id) {
  const belt = BELTS.find(b => b.id === id) || BELTS.find(b => b.id === myBelt) || BELTS[0];
  const idx = BELTS.indexOf(belt);
  const reqs = belt.examRequirements[lang];
  const sh = typeof SHEETS !== 'undefined' && (lang === 'en' && typeof SHEETS_EN !== 'undefined' ? SHEETS_EN : SHEETS)[belt.id];
  const g0 = sh ? sheetGroups(sh) : groups(reqs);
  const techKeys = belt.techniques.map(tc => nrm(tc.romaji));
  const itemKeys = it => it.replace(/\(.*?\)/g, '').split(' : ')[0].split(/\s*=\s*/).map(nrm);
  const g = [];
  g0.forEach(x => {
    if (x.vocab) {
      const cards = x.items.filter(it => !INSTR.test(it)), rest = x.items.filter(it => INSTR.test(it));
      if (cards.length) g.push({ label: x.label, vocab: true, items: cards });
      if (rest.length) g.push({ label: x.label, items: rest });
    } else if (x.items.length) g.push({ label: x.label, items: x.items.slice() });
  });
  // map item -> technique index (exact name first, then contained name in short items)
  const used = new Set(), itemTech = {};
  g.forEach((x, gi) => { if (!x.vocab) x.items.forEach((it, ii) => { const k = techKeys.findIndex((tk, ti) => !used.has(ti) && itemKeys(it).includes(tk)); if (k >= 0) { used.add(k); itemTech[gi + '.' + ii] = k; } }); });
  g.forEach((x, gi) => { if (!x.vocab) x.items.forEach((it, ii) => { const key = gi + '.' + ii; if (key in itemTech || it.length > 60 || /suivi|followed/i.test(it)) return; const n = ' ' + nrm(it) + ' '; let best = -1; techKeys.forEach((tk, ti) => { if (!used.has(ti) && n.includes(' ' + tk + ' ') && (best < 0 || tk.length > techKeys[best].length)) best = ti; }); if (best >= 0) { used.add(best); itemTech[key] = best; } }); });
  // leftover techniques join the most relevant group
  const extra = {};
  belt.techniques.forEach((tc, ti) => {
    if (used.has(ti)) return;
    const re = tc.tag === 'kata' ? /^kata/i : (tc.tag === 'kumite' || tc.tag === 'kihon-waza') ? /^kumite/i : /kihon|ido/i;
    let gi = g.findIndex(x => !x.vocab && re.test(x.label));
    if (gi < 0) gi = g.length - 1 - [...g].reverse().findIndex(x => !x.vocab);
    (extra[gi] = extra[gi] || []).push(ti); used.add(ti);
  });
  const state = chk(belt.id);
  const total = g.reduce((n, x) => n + (x.vocab ? 0 : x.items.length), 0) + Object.values(extra).reduce((n, l) => n + l.length, 0);
  const findImg = text => {
    if (typeof getTechniqueFig !== 'function' || text.length > 48 || /suivi|followed| et | and /i.test(text)) return '';
    const tk = nrm(text).split(' ');
    for (let len = tk.length; len >= 2; len--) for (let s = 0; s + len <= tk.length; s++) {
      const c = tk.slice(s, s + len).join('-');
      if (TECHNIQUE_IMAGE_PATHS[c] || TECHNIQUE_IMAGE_ALIASES[c]) return getTechniqueFig(c, text) || '';
    }
    return '';
  };
  const yt = q => `<a class="yt" target="_blank" rel="noopener" href="${q}" title="YouTube">▶ YouTube</a>`;
  const ytq = s => 'https://www.youtube.com/results?search_query=' + encodeURIComponent('kyokushin ' + s.replace(/\(.*?\)/g, '').split(' : ')[0].trim());
  const learned = (key, link) => (key || link) ? `<div class="tcd">${key ? `<label><input type="checkbox" data-k="${key}" ${state.includes(key) ? 'checked' : ''}><span>${t('learned')}</span></label>` : ''}${link ? yt(link) : ''}</div>` : '';
  const OLD_learned = key => key ? `<label class="tcd"><input type="checkbox" data-k="${key}" ${state.includes(key) ? 'checked' : ''}><span>${t('learned')}</span></label>` : '';
  const tcHtml = (i, key) => {
    const tc = belt.techniques[i];
    const img = (typeof getTechniqueFig === 'function' && getTechniqueFig(tc.posterKey || tc.romaji, tc.romaji)) || '';
    return `<div class="panel tc"><button class="tcb" data-t="${i}"><div class="im">${img || `<span class="jp" style="font-size:40px;color:var(--acc)">${esc(tc.japanese.slice(0, 2))}</span>`}</div><div class="tx"><div class="jpn">${esc(tc.japanese)}</div><h3>${esc(tc.romaji)}</h3><div class="fr">${esc(lang === 'fr' ? tc.french : tc.english)}</div><span class="tag">${esc(tc.tag)}</span><p>${esc(tc.desc[lang])}</p></div></button>${learned(key, tc.video || ytq(tc.romaji))}</div>`;
  };
  const miniCard = (it, key) => { const img = findImg(it); return `<div class="panel mc${it.length > 70 ? ' wide' : ''}">${img ? `<div class="im">${img}</div>` : ''}<div class="tx">${kanjiOf(it) ? `<div class="jpn">${kanjiOf(it)}</div>` : ''}<b>${tips(it)}</b></div>${learned(key, it.length <= 48 && !/suivi|followed|^(L'|Attitude)/i.test(it) ? ytq(it) : '')}</div>`; };
  const examHtml = g.map((x, gi) => x.vocab ? `<div class="eg vocab"><h4>${esc(x.label || t('exam'))}</h4><div class="flips">${x.items.map(it => { const f = flipData(it); return `<button class="flip" aria-pressed="false" aria-label="${esc(f.term)}"><span class="fi"><span class="ff">${kanjiOf(f.term) ? `<em class="kj">${kanjiOf(f.term)}</em>` : ''}${esc(f.term)}<small>${t('flipHint')}</small></span><span class="fb">${esc(f.meaning)}</span></span></button>`; }).join('')}</div></div>` : `<div class="eg cards"><h4>${tips(x.label || t('exam'))}</h4><div class="cardgrid">${x.items.map((it, ii) => { const key = gi + '.' + ii, k = itemTech[key]; return k !== undefined ? tcHtml(k, key) : miniCard(it, key); }).join('')}${(extra[gi] || []).map(ti => tcHtml(ti, 't' + ti)).join('')}</div></div>`).join('');
  const done = state.length > total ? total : state.length;
  const pct = total ? done / total : 0;
  const C = 2 * Math.PI * 62;
  const rail = BELTS.map(b => {
    const cs = chk(b.id).length;
    return `<a class="chip ${b.id === belt.id ? 'on' : ''}" href="#/belts/${b.id}" style="text-decoration:none"><i style="background:${b.color}"></i>${esc(b.name[lang])}${b.id === myBelt ? `<span class="you">${UI[lang].youLabel}</span>` : ''}</a>`;
  }).join('');
  const hasKata = (belt.kata || []).some(k => /Taikyoku Sono (Ichi|Ni)/.test(k.name));
  $('#app').innerHTML = `<div class="layout"><aside class="rail"><h3>${t('belts')}</h3>${rail}</aside><div>
  <section class="panel hero" style="--bc:${belt.color}"><div><span class="ch">${t('chapter')} ${idx + 1} · ${esc(belt.kyu)}</span>
    <h1>${esc(belt.name[lang])} <span class="jp">${esc(belt.nameJP)}</span></h1><p>${esc(belt.desc[lang])}</p>
    ${belt.id !== myBelt ? `<p><button class="btn sm" id="setmine">★ ${t('set')}</button></p>` : ''}</div>
    <div class="ring"><svg viewBox="0 0 132 132"><circle cx="66" cy="66" r="62" fill="none" stroke="#E7E3DA" stroke-width="7"/><circle cx="66" cy="66" r="62" fill="none" stroke="${belt.color}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(C * pct).toFixed(1)} ${C.toFixed(1)}"/></svg><div><b id="cnt">${done}/${total}</b><small>${t('done')}</small></div></div></section>
  ${hasKata ? `<a class="panel banner" href="#/kata" style="text-decoration:none;margin:0 0 10px"><div><h3>${t('animate')} 型</h3><div style="opacity:.8">${t('animateD')}</div></div><span class="btn">▶ ${t('play')}</span></a>` : ''}
  <div class="sec"><h2>${t('exam')}</h2><span class="jp">試験</span></div><div class="exam">${examHtml}</div>
  </div></div>`;
  const app = $('#app');
  app.querySelectorAll('.tcd input').forEach(cb => cb.addEventListener('change', () => {
    const s = new Set(chk(belt.id)); cb.checked ? s.add(cb.dataset.k) : s.delete(cb.dataset.k);
    store.set('kyokushin-check-' + belt.id, JSON.stringify([...s]));
    const d = Math.min(s.size, total);
    $('#cnt').textContent = d + '/' + total;
    app.querySelector('.ring circle:last-of-type').setAttribute('stroke-dasharray', (C * (total ? d / total : 0)).toFixed(1) + ' ' + C.toFixed(1));
  }));
  app.querySelectorAll('.tcb').forEach(b => b.addEventListener('click', () => {
    const tc = belt.techniques[+b.dataset.t];
    openModal(`<h2>${esc(tc.romaji)} <span class="jp">${esc(tc.japanese)}</span></h2><p>${esc(tc.desc[lang])}</p>` +
      (typeof getTechniqueFig === 'function' ? (getTechniqueFig(tc.posterKey || tc.romaji, tc.romaji) || '') : '') + (tc.video ? `<p><a class="btn" target="_blank" rel="noopener" href="${esc(tc.video)}">▶ ${UI[lang].watchShort.replace('▶ ', '')}</a></p>` : ''));
  }));
  app.querySelectorAll('.flip').forEach(f => f.addEventListener('click', () => { const on = f.classList.toggle('on'); f.setAttribute('aria-pressed', on); }));
  const sm = $('#setmine'); if (sm) sm.onclick = () => { myBelt = belt.id; store.set('kyokushin-my-belt', myBelt); route(); };
  const ra = $('.rail .chip.on'); if (ra && ra.scrollIntoView) ra.scrollIntoView({ block: 'nearest', inline: 'center' });
}


const MATW = 620, MATH = 480;
const proj = (x, y) => { const s = 1 - 0.11 * y; return [310 + x * 118 * s, 410 - y * 58, s]; };
function matScene(v) {
  const nv = v.nav, pj = p => proj(p[0], p[1]);
  const poly = pts => pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  let s = `<svg viewBox="0 0 ${MATW} ${MATH}" role="img" aria-label="Kata floor path">`;
  const c = [[-2.6, -0.7], [2.6, -0.7], [2.6, 4.7], [-2.6, 4.7]].map(pj);
  s += `<polygon points="${poly(c)}" fill="#F6E7C1" stroke="#14110F" stroke-width="4" stroke-linejoin="round"/>`;
  for (let x = -2; x <= 2; x++) s += `<polyline points="${poly([pj([x, -0.7]), pj([x, 4.7])])}" stroke="rgba(120,80,20,.25)" stroke-width="2" fill="none"/>`;
  for (let y = 0; y <= 4; y++) s += `<polyline points="${poly([pj([-2.6, y]), pj([2.6, y])])}" stroke="rgba(120,80,20,.25)" stroke-width="2" fill="none"/>`;
  s += `<text x="310" y="44" text-anchor="middle" font-family="Inter" font-weight="800" font-size="14" fill="#8F3F05">▲ N · ${lang === 'fr' ? 'avant du dojo' : 'front of dojo'}</text>`;
  const full = KataEngine.POS.map(pj);
  s += `<polyline points="${poly(full)}" fill="none" stroke="rgba(20,17,15,.35)" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>`;
  const done = KataEngine.POS.slice(0, nv.i + 1).map(pj); done.push(proj(nv.x, nv.y));
  s += `<polyline points="${poly(done)}" fill="none" stroke="#E8731A" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`;
  KataEngine.POS.forEach((p, k) => {
    if (k === 0) return; const q = pj(p), r = 9 * q[2], on = k <= nv.i;
    s += `<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${r.toFixed(1)}" fill="${on ? '#14110F' : '#fff'}" stroke="#14110F" stroke-width="2"/><text x="${q[0].toFixed(1)}" y="${(q[1] + 3.5 * q[2]).toFixed(1)}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${(9.5 * q[2]).toFixed(1)}" fill="${on ? '#fff' : '#14110F'}">${k}</text>`;
  });
  const q0 = pj(KataEngine.POS[0]);
  s += `<ellipse cx="${q0[0]}" cy="${q0[1]}" rx="22" ry="8" fill="none" stroke="#14110F" stroke-width="2.5" stroke-dasharray="4 3"/><text x="${q0[0]}" y="${q0[1] + 26}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="12" fill="#14110F">${lang === 'fr' ? 'Départ · yoi' : 'Start · yoi'}</text>`;
  // performer
  const [X, Y, sc] = proj(nv.x, nv.y);
  const rad = nv.ang * Math.PI / 180, hx = Math.sin(rad), hy = -Math.cos(rad);
  s += `<ellipse cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" rx="${(48 * sc).toFixed(1)}" ry="${(14 * sc).toFixed(1)}" fill="rgba(20,17,15,.22)"/>`;
  const ax = X + hx * 74 * sc, ay = Y + hy * 36 * sc, px = -hy * 14 * sc, py = hx * 7 * sc;
  s += `<path d="M ${ax.toFixed(1)} ${ay.toFixed(1)} L ${(X + hx * 44 * sc + px).toFixed(1)} ${(Y + hy * 22 * sc + py).toFixed(1)} L ${(X + hx * 44 * sc - px).toFixed(1)} ${(Y + hy * 22 * sc - py).toFixed(1)} Z" fill="#E8731A" stroke="#14110F" stroke-width="3" stroke-linejoin="round"/>`;
  const w = 260 * sc, h = 254 * sc, flip = (hx < -0.05) ? -1 : 1, fx = flip * Math.max(0.6, Math.abs(hx));
  let fig = KataEngine.render(KataEngine.TPL.figure, v).replace('<svg viewBox="0 0 420 410"', `<svg viewBox="0 0 420 410" x="${(X - w * 205 / 420).toFixed(1)}" y="${(Y - h * 389 / 410).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" overflow="visible"`);
  fig = fig.replace(/<ellipse cx="205" cy="389"[^>]*><\/ellipse>/, '').replace(/<line x1="20" y1="388"[^>]*><\/line>/, '');
  s += `<g transform="translate(${X.toFixed(1)} 0) scale(${fx.toFixed(3)} 1) translate(${(-X).toFixed(1)} 0)">${fig}</g>`;
  // turn banner
  const tn = nv.turn, left = tn === -90 || tn === 270, right = tn === 90 || tn === -270;
  const lab = tn === 0 ? (lang === 'fr' ? '⬆ Pas en avant' : '⬆ Step forward') : tn === 180 || tn === -180 ? (lang === 'fr' ? '↻ Demi-tour' : '↻ About turn') : left ? (lang === 'fr' ? '↶ Tourne à gauche' : '↶ Turn left') : (lang === 'fr' ? '↷ Tourne à droite' : '↷ Turn right');
  s += `<g><rect x="14" y="14" width="190" height="34" rx="10" fill="${tn === 0 ? '#fff' : '#FFD23F'}" stroke="#14110F" stroke-width="3"/><text x="109" y="37" text-anchor="middle" font-family="Inter" font-weight="800" font-size="15" fill="#14110F">${lab}</text></g>`;
  return s + '</svg>';
}

/* ---------- kata ---------- */
let comp = null;
function viewKata() {
  const lib = KATA_LIBRARY.map(c => `<section><h2>${esc(c.label[lang])} <small>${c.count}</small></h2><div class="krow">${c.katas.map(k => `<div class="kc"><div><b>${esc(k.name)}</b><span>${esc(k.meaning[lang])}</span></div><a class="btn sm" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=kyokushin+${encodeURIComponent(k.name)}+kata">▶</a></div>`).join('')}</div></section>`).join('');
  $('#app').innerHTML = `<div class="kata-wrap"><div class="kh"><div><div class="jp" id="kjp"></div><h1 id="kname"></h1><div style="color:var(--sub)" id="ksub"></div></div><div class="pills" id="kvar"></div></div>
  <div class="kgrid"><div class="panel stage" id="fig"></div><div style="display:grid;gap:14px;align-content:start"><div class="panel now" id="now"></div><a class="btn" target="_blank" rel="noopener" href="https://youtu.be/NCS6QB3ODnM">▶ ${t('refVideo')}</a></div></div>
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
    $('#fig').innerHTML = matScene(v);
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
  const draw = q => { $('#gl').innerHTML = keys.filter(k => (k + ' ' + GLOSSARY[k]).toLowerCase().includes(q)).map(k => `<div><b>${esc(k)}</b>${kanjiOf(k) ? `<em class="kj">${kanjiOf(k)}</em>` : ''}<span>${esc(GLOSSARY[k])}</span></div>`).join(''); };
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

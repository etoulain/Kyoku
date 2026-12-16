/* Kata animation engine. Generated from the approved design (Design canvas, KataPlayer).
   Pure logic + SVG templates: no DOM access here. */
const KataEngine = (() => {
  class DCLogic {
    constructor(props) { this.props = props || {}; }
    setState(s) { Object.assign(this.state, s); if (this.onChange) this.onChange(); }
  }

const D = { N: [0, 1], E: [1, 0], S: [0, -1], W: [-1, 0] };
const FULLDIR = { N: 'north', E: 'east', S: 'south', W: 'west' };
// [facing, turn(deg, - = left), g=block / p=punch, front/acting side, kiai]
const SEQ = [
  ['W', -90, 'g', 'L'], ['W', 0, 'p', 'R'], ['E', 180, 'g', 'R'], ['E', 0, 'p', 'L'],
  ['N', -90, 'g', 'L'], ['N', 0, 'p', 'R'], ['N', 0, 'p', 'L'], ['N', 0, 'p', 'R', 1],
  ['E', -270, 'g', 'L'], ['E', 0, 'p', 'R'], ['W', 180, 'g', 'R'], ['W', 0, 'p', 'L'],
  ['S', -90, 'g', 'L'], ['S', 0, 'p', 'R'], ['S', 0, 'p', 'L'], ['S', 0, 'p', 'R', 1],
  ['W', -270, 'g', 'L'], ['W', 0, 'p', 'R'], ['E', 180, 'g', 'R'], ['E', 0, 'p', 'L']
];
const POS = [[0, 0]];
const ANG = [0];
SEQ.forEach((m, i) => {
  POS.push([POS[i][0] + D[m[0]][0], POS[i][1] + D[m[0]][1]]);
  ANG.push(ANG[i] + m[1]);
});
const ex = (x) => 170 + x * 60;
const ey = (y) => 300 - y * 60;
const GRID = [];
for (let gx = -2; gx <= 2; gx++) for (let gy = 0; gy <= 4; gy++) GRID.push({ x: ex(gx), y: ey(gy) });
const FULLPTS = POS.map((p) => ex(p[0]) + ',' + ey(p[1])).join(' ');

const T = {
  ready: { head: [200, 94], neck: [200, 122], shoulder: [200, 132], hip: [200, 222] },
  zen: { head: [218, 98], neck: [216, 126], shoulder: [214, 140], hip: [206, 236] }
};
const ARM = {
  hipReady: { elbow: [158, 184], fist: [188, 218] },
  hip: { elbow: [170, 190], fist: [200, 224] },
  prep: { elbow: [246, 172], fist: [230, 112] },
  g: { elbow: [256, 204], fist: [294, 264] },
  chudan: { elbow: [284, 150], fist: [352, 160] },
  jodan: { elbow: [284, 130], fist: [352, 116] }
};
const LEG = {
  standA: { knee: [203, 306], ankle: [199, 380], toe: [227, 380] },
  standB: { knee: [197, 306], ankle: [191, 380], toe: [219, 380] },
  front: { knee: [270, 288], ankle: [286, 380], toe: [314, 380] },
  rear: { knee: [172, 312], ankle: [128, 380], toe: [156, 380] }
};
function ready() {
  return Object.assign({}, T.ready, {
    L: Object.assign({}, ARM.hipReady, LEG.standB),
    R: Object.assign({}, ARM.hipReady, LEG.standA)
  });
}
function stance(front, armFront, punchKind) {
  const other = front === 'L' ? 'R' : 'L';
  const o = Object.assign({}, T.zen);
  o[front] = Object.assign({}, armFront, LEG.front);
  o[other] = Object.assign({}, ARM.hip, LEG.rear);
  return o;
}
function lerp(a, b, t) {
  if (typeof a === 'number') return a + (b - a) * t;
  if (Array.isArray(a)) return a.map((v, i) => lerp(v, b[i], t));
  const o = {};
  Object.keys(a).forEach((k) => { o[k] = lerp(a[k], b[k], t); });
  return o;
}
const ease = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const endPose = (i, jodan) => {
  if (i < 0) return ready();
  const m = SEQ[i];
  return stance(m[3], m[2] === 'g' ? ARM.g : (jodan ? ARM.jodan : ARM.chudan));
};
const prepPose = (i) => {
  const m = SEQ[i];
  return stance(m[3], m[2] === 'g' ? ARM.prep : ARM.hip);
};
const isGnow = (m) => m[2] === 'g';
const KC = { leg: 0.82, arm: 0.86, torso: 0.78 };
function cute(pose) {
  const H = pose.hip, S0 = pose.shoulder;
  const S = [H[0] + (S0[0] - H[0]) * KC.torso, H[1] + (S0[1] - H[1]) * KC.torso];
  const sc = (o, p, k, t) => [t[0] + (p[0] - o[0]) * k, t[1] + (p[1] - o[1]) * k];
  const out = { hip: H.slice(), shoulder: S };
  ['L', 'R'].forEach((s) => {
    const q = pose[s];
    out[s] = {
      knee: sc(H, q.knee, KC.leg, H), ankle: sc(H, q.ankle, KC.leg, H), toe: sc(H, q.toe, KC.leg, H),
      elbow: sc(S0, q.elbow, KC.arm, S), fist: sc(S0, q.fist, KC.arm, S)
    };
  });
  const dy = 382 - Math.max(out.L.ankle[1], out.R.ankle[1]);
  const mv = (p) => [p[0], p[1] + dy];
  out.hip = mv(out.hip); out.shoulder = mv(out.shoulder);
  ['L', 'R'].forEach((s) => { Object.keys(out[s]).forEach((k) => { out[s][k] = mv(out[s][k]); }); });
  return out;
}
const pts = (arr) => arr.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { P: 0, playing: true, speed: 1, variant: 'ichi' };
  }
  componentDidMount() {
    this._t = setInterval(() => {
      if (!this.state.playing) return;
      const np = this.state.P + (0.033 / 1.7) * this.state.speed;
      if (np >= 20) this.setState({ P: 20, playing: false });
      else this.setState({ P: np });
    }, 33);
  }
  componentWillUnmount() { clearInterval(this._t); }
  renderVals() {
    const accent = this.props.accent ?? '#E8731A';
    const { P, playing, speed, variant } = this.state;
    const jodan = variant === 'ni';
    const i = Math.min(19, Math.floor(P));
    const ph = P >= 20 ? 1 : P - i;
    const m = SEQ[i];
    const atStart = P === 0;

    // embusen
    const pa = POS[i], pb = POS[i + 1];
    const k = ease((ph - 0.25) / 0.6);
    const cx = pa[0] + (pb[0] - pa[0]) * k, cy = pa[1] + (pb[1] - pa[1]) * k;
    const ang = ph < 0.3 ? ANG[i] + (ANG[i + 1] - ANG[i]) * ease(ph / 0.3) : ANG[i + 1];
    const done = POS.slice(0, i + 1).map((p) => ex(p[0]) + ',' + ey(p[1]));
    done.push(ex(cx) + ',' + ey(cy));

    // figure
    const A = endPose(i - 1, jodan), B = prepPose(i), C = endPose(i, jodan);
    let pose;
    if (ph < 0.4) pose = lerp(A, B, ease(ph / 0.4));
    else if (ph < 0.62) pose = lerp(B, C, ease((ph - 0.4) / 0.22));
    else pose = C;
    if (this.props.pose) pose = this.props.pose;
    const ch = cute(pose);
    const hp = ch.hip, sh = ch.shoulder;
    const nvx = sh[0] - hp[0], nvy = sh[1] - hp[1], nl = Math.hypot(nvx, nvy) || 1;
    const nx = nvx / nl, ny = nvy / nl;
    const headC = [sh[0] + nx * 52 + 10, sh[1] + ny * 52];
    const tilt = Math.atan2(nx, -ny) * 57.3 * 0.5;
    const sway = Math.sin(P * 9) * 5;
    const px = -ny, py = nx;
    const bc = [hp[0] + nx * 4, hp[1] + ny * 4];
    const dirSign = px > 0 ? 1 : -1;
    const knot = [bc[0] + px * 12 * dirSign, bc[1] + py * 12 * dirSign];
    const seg = (a, b, dx, dy) => 'M ' + (a[0] + (dx || 0)).toFixed(1) + ' ' + (a[1] + (dy || 0)).toFixed(1) + ' L ' + (b[0] + (dx || 0)).toFixed(1) + ' ' + (b[1] + (dy || 0)).toFixed(1);
    const mixp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    const side = (s) => {
      const q = ch[s];
      const wr = mixp(q.fist, q.elbow, 0.45);
      const wr2 = mixp(wr, q.fist, 0.28);
      const hemA = mixp(q.knee, q.ankle, 0.62);
      return {
        thigh: seg(hp, q.knee), shin: seg(q.knee, q.ankle), foot: seg(q.ankle, q.toe), hem: seg(hemA, q.ankle),
        up: seg(sh, q.elbow), fore: seg(q.elbow, q.fist), wrap: seg(wr, q.fist), cuff: seg(wr, wr2),
        thighS: seg(hp, q.knee, 5, 3), shinS: seg(hemA, q.ankle, 6, 3), upS: seg(sh, q.elbow, 3, 3)
      };
    };
    const Lm = side('L'), Rm = side('R');
    const mkCurl = (x, y, r, k) => {
      const ox = sway * k * 0.9, oy = Math.abs(sway) * k * 0.25;
      const cx = x + ox, cy = y + oy;
      return { x: cx.toFixed(1), y: cy.toFixed(1), r, sx: (cx + r * 0.22).toFixed(1), sy: (cy + r * 0.28).toFixed(1), sr: (r * 0.7).toFixed(1),
               hx: (cx - r * 0.35).toFixed(1), hy: (cy - r * 0.42).toFixed(1), hr: (r * 0.24).toFixed(1) };
    };
    const arcOf = (c) => {
      const x = parseFloat(c.x), y = parseFloat(c.y), r = c.r;
      return 'M ' + (x - r * 0.55).toFixed(1) + ' ' + (y - r * 0.05).toFixed(1) + ' Q ' + (x - r * 0.45).toFixed(1) + ' ' + (y - r * 0.6).toFixed(1) + ' ' + (x + r * 0.15).toFixed(1) + ' ' + (y - r * 0.62).toFixed(1);
    };
    const mk2 = (a) => { const c = mkCurl(a[0], a[1], a[2], a[3]); c.arc = arcOf(c); return c; };
    const curlsB = [
      [-44, 18, 10.5, 1.0], [-38, 33, 10, 1.2], [-27, 37, 9.5, 0.9], [-38, 3, 13, 0.5], [-31, 20, 12, 0.7],
      [-33, -13, 13, 0.3], [-20, -27, 14, 0.1], [-5, -33, 14, 0], [10, -32, 13, 0], [22, -24, 10.5, 0]
    ].map(mk2);
    const curlsF = [[-22, -12, 10.5, 0.2], [-27, -2, 7.5, 0.4], [-13, -19, 9.5, 0], [2, -25, 9.5, 0], [16, -21, 8.5, 0], [29, -13, 7, 0]].map(mk2);
    const actSide = m[3];
    const actFist = ch[actSide].fist;
    const showImpact = !isGnow(m) && ph > 0.5 && ph < 0.8;
    const impactS = 0.6 + 0.6 * Math.sin(Math.min(1, (ph - 0.5) / 0.3) * Math.PI * 0.6);
    const cB = cute(B)[actSide].fist, cC = cute(C)[actSide].fist;
    const showSwoosh = isGnow(m) && ph > 0.38 && ph < 0.78;
    const swooshO = showSwoosh ? Math.max(0, 1 - Math.abs(ph - 0.55) / 0.25).toFixed(2) : 0;
    const swooshD = 'M ' + cB[0].toFixed(1) + ' ' + cB[1].toFixed(1) + ' Q ' + ((cB[0] + cC[0]) / 2 + 46).toFixed(1) + ' ' + ((cB[1] + cC[1]) / 2 - 6).toFixed(1) + ' ' + cC[0].toFixed(1) + ' ' + cC[1].toFixed(1);

    // caption
    const tn = m[1];
    const turnText = tn === 0 ? 'Step forward' : (Math.abs(tn) === 270 ? 'Turn 90° ' + (tn < 0 ? 'right' : 'left') : 'Turn ' + Math.abs(tn) + '° ' + (tn < 0 ? 'left' : 'right'));
    const isG = m[2] === 'g';
    const sideWord = m[3] === 'L' ? 'Left' : 'Right';
    const cur = {
      num: P >= 20 ? 20 : i + 1,
      facing: FULLDIR[m[0]].replace(/^./, (c) => c.toUpperCase()),
      turn: turnText,
      kiai: !!m[4] && ph > 0.4,
      jp: isG ? '下段払い' : (jodan ? '上段追い突き' : '中段追い突き'),
      romaji: isG ? 'Gedan barai' : (jodan ? 'Jodan oi tsuki' : 'Chudan oi tsuki'),
      en: isG ? 'Low block' : (jodan ? 'Stepping punch to the head' : 'Stepping punch to the body'),
      stance: 'Zenkutsu dachi',
      side: sideWord + ' ' + (isG ? 'block' : 'punch'),
      pct: Math.min(100, (P / 20) * 100).toFixed(1),
      progressLabel: P >= 20 ? 'Finished' : (atStart && !playing ? 'Ready' : turnText)
    };
    if (atStart && !playing) { cur.turn = 'Ready — yoi'; }

    const chips = SEQ.map((mm, idx) => {
      const active = P < 20 && idx === i;
      const passed = P >= 20 || idx < i;
      const g = mm[2] === 'g';
      return {
        n: idx + 1,
        aria: 'Move ' + (idx + 1) + (g ? ', gedan barai' : (jodan ? ', jodan oi tsuki' : ', chudan oi tsuki')),
        active,
        on: () => this.setState({ P: idx + 0.0001, playing: false }),
        style: 'position:relative;min-width:44px;height:44px;border-radius:12px;font-weight:600;font-size:14px;border:1px solid ' + (active ? '#1B1F27' : (g ? '#B9CDE8' : '#F2C39B')) + ';background:' + (active ? '#1B1F27' : (g ? '#E3ECF8' : '#FCE9D8')) + ';color:' + (active ? '#fff' : (g ? '#1F4E8C' : '#8F3F05')) + ';opacity:' + (passed || active ? 1 : 0.7),
        dot: mm[4] ? 'position:absolute;top:5px;right:5px;width:8px;height:8px;border-radius:50%;background:#C9382B' : 'display:none'
      };
    });

    const mkPill = (label, active, on, disabled) => ({
      label, active, on,
      style: 'min-height:44px;padding:0 16px;border-radius:999px;font-size:14px;font-weight:600;border:1px solid ' + (active ? '#1B1F27' : '#E7E3DA') + ';background:' + (active ? '#1B1F27' : '#fff') + ';color:' + (disabled ? '#8A8F9A' : (active ? '#fff' : '#1B1F27'))
    });
    const variants = [
      mkPill('Sono Ichi', variant === 'ichi', () => this.setState({ variant: 'ichi', P: 0, playing: true })),
      mkPill('Sono Ni', variant === 'ni', () => this.setState({ variant: 'ni', P: 0, playing: true })),
      mkPill('Sokugi · soon', false, () => {}, true)
    ];
    const speeds = [0.5, 1, 1.5].map((v) => ({
      label: v + '×', active: speed === v, on: () => this.setState({ speed: v }),
      style: 'min-width:44px;min-height:44px;padding:0 12px;border-radius:12px;font-size:14px;font-weight:600;border:1px solid ' + (speed === v ? '#1B1F27' : '#E7E3DA') + ';background:' + (speed === v ? '#1B1F27' : '#fff') + ';color:' + (speed === v ? '#fff' : '#1B1F27')
    }));

    const kata = variant === 'ni'
      ? { jp: '太極その二', name: 'Taikyoku Sono Ni', sub: 'First cause, number two — same path, punches go to the head' }
      : { jp: '太極その一', name: 'Taikyoku Sono Ichi', sub: 'First cause, number one — 20 moves, low block then body punch' };

    return {
      accent, pad: this.props.pad ?? '32px 40px', kata, variants, speeds, chips, cur,
      punchName: jodan ? 'jodan oi tsuki' : 'chudan oi tsuki',
      playing, paused: !playing,
      playLabel: playing ? 'Pause' : (P >= 20 ? 'Replay' : 'Play'),
      toggle: () => { if (P >= 20) this.setState({ P: 0, playing: true }); else this.setState({ playing: !playing }); },
      restart: () => this.setState({ P: 0, playing: true }),
      prev: () => this.setState({ P: Math.max(0, (P >= 20 ? 20 : i) - 1) + 0.0001, playing: false }),
      next: () => this.setState({ P: Math.min(19, (P >= 20 ? 19 : i) + 1) + 0.0001, playing: false }),
      nav: { x: cx, y: cy, ang, i, ph, turn: tn, doneIdx: i, P },
      emb: {
        grid: GRID, full: FULLPTS, done: done.join(' '),
        markerT: 'translate(' + ex(cx).toFixed(1) + ' ' + ey(cy).toFixed(1) + ') rotate(' + ang.toFixed(1) + ')'
      },
      face: { open: !(m[4] && ph > 0.4), kiai: !!(m[4] && ph > 0.4) },
      sparks: [[64, 104, 1.5, 0], [362, 168, 1.1, 2], [346, 312, 1.3, 4], [70, 274, 1.0, 1]].map((q) => {
        const ph2 = 0.5 + 0.5 * Math.sin(P * 6 + q[3]);
        return { t: 'translate(' + q[0] + ' ' + q[1] + ') scale(' + (q[2] * (0.55 + 0.6 * ph2)).toFixed(2) + ') rotate(' + (ph2 * 25).toFixed(0) + ')', o: (0.35 + 0.65 * ph2).toFixed(2) };
      }),
      curlsB, curlsF,
      fig: {
        Lthigh: Lm.thigh, Lshin: Lm.shin, Lfoot: Lm.foot, Lhem: Lm.hem, Lup: Lm.up, Lfore: Lm.fore, Lwrap: Lm.wrap, Lcuff: Lm.cuff,
        LthighS: Lm.thighS, LshinS: Lm.shinS, LupS: Lm.upS,
        Rthigh: Rm.thigh, Rshin: Rm.shin, Rfoot: Rm.foot, Rhem: Rm.hem, Rup: Rm.up, Rfore: Rm.fore, Rwrap: Rm.wrap, Rcuff: Rm.cuff,
        RthighS: Rm.thighS, RshinS: Rm.shinS, RupS: Rm.upS,
        torso: seg(hp, sh), torsoS: seg(hp, sh, 6, 3),
        skirt: seg(bc, [bc[0] - nx * 16, bc[1] - ny * 16]),
        neck: 'M ' + (sh[0] - 10) + ' ' + (sh[1] + 1) + ' L ' + (sh[0] + 11) + ' ' + (sh[1] + 1) + ' L ' + (sh[0] + 1) + ' ' + (sh[1] + 22) + ' Z',
        lapel1: 'M ' + (sh[0] - 10) + ' ' + (sh[1] + 1) + ' L ' + (bc[0] + 3) + ' ' + (bc[1] - 6),
        lapel2: 'M ' + (sh[0] + 11) + ' ' + (sh[1] + 1) + ' L ' + (bc[0] - 7) + ' ' + (bc[1] - 6),
        belt: seg([bc[0] - px * 20, bc[1] - py * 20], [bc[0] + px * 20, bc[1] + py * 20]),
        tail1: 'M ' + knot[0].toFixed(1) + ' ' + knot[1].toFixed(1) + ' Q ' + (knot[0] + 4 + sway).toFixed(1) + ' ' + (knot[1] + 28).toFixed(1) + ' ' + (knot[0] + 3 + sway * 1.3).toFixed(1) + ' ' + (knot[1] + 54).toFixed(1),
        tail2: 'M ' + knot[0].toFixed(1) + ' ' + knot[1].toFixed(1) + ' Q ' + (knot[0] - 7 + sway * 0.6).toFixed(1) + ' ' + (knot[1] + 26).toFixed(1) + ' ' + (knot[0] - 9 + sway).toFixed(1) + ' ' + (knot[1] + 46).toFixed(1),
        knotX: knot[0].toFixed(1), knotY: knot[1].toFixed(1),
        headT: 'translate(' + headC[0].toFixed(1) + ' ' + headC[1].toFixed(1) + ') rotate(' + tilt.toFixed(1) + ') scale(1.8)',
        ahoge: 'M 3 -36 C ' + (-1 + sway * 0.3).toFixed(1) + ' -62 ' + (26 + sway * 0.4).toFixed(1) + ' -64 ' + (22 + sway * 0.3).toFixed(1) + ' -50 C ' + (20 + sway * 0.3).toFixed(1) + ' -43 ' + (12 + sway * 0.3).toFixed(1) + ' -46 ' + (15 + sway * 0.3).toFixed(1) + ' -52',
        auraT: 'translate(205 386) scale(' + (1 + Math.sin(P * 40) * 0.05).toFixed(3) + ' ' + (1 + Math.sin(P * 33) * 0.06).toFixed(3) + ') translate(-205 -386)',
        LfistX: ch.L.fist[0].toFixed(1), LfistY: ch.L.fist[1].toFixed(1), LknX: (ch.L.fist[0] + 3).toFixed(1), LknY: (ch.L.fist[1] - 4).toFixed(1),
        RfistX: ch.R.fist[0].toFixed(1), RfistY: ch.R.fist[1].toFixed(1), RknX: (ch.R.fist[0] + 3).toFixed(1), RknY: (ch.R.fist[1] - 4).toFixed(1),
        impact: showImpact, impactT: 'translate(' + (actFist[0] + 24).toFixed(1) + ' ' + actFist[1].toFixed(1) + ') scale(' + impactS.toFixed(2) + ')',
        swoosh: showSwoosh, swooshO, swooshD
      }
    };
  }
}

  const TPL = { embusen: "<svg viewBox=\"0 0 340 380\">\n        <text x=\"170\" y=\"26\" text-anchor=\"middle\" font-family=\"Inter\" font-size=\"13\" font-weight=\"600\" fill=\"#5B6270\">N \u00b7 front of dojo</text>\n        <sc-for list=\"{{emb.grid}}\" as=\"g\" hint-placeholder-count=\"25\">\n          <circle cx=\"{{g.x}}\" cy=\"{{g.y}}\" r=\"3\" fill=\"#D9D4C7\"></circle>\n        </sc-for>\n        <polyline points=\"{{emb.full}}\" fill=\"none\" stroke=\"#D9D4C7\" stroke-width=\"3\" stroke-dasharray=\"1 9\" stroke-linecap=\"round\"></polyline>\n        <polyline points=\"{{emb.done}}\" fill=\"none\" stroke=\"{{accent}}\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\"0.9\"></polyline>\n        <circle cx=\"170\" cy=\"300\" r=\"9\" fill=\"none\" stroke=\"#1B1F27\" stroke-width=\"2\"></circle>\n        <text x=\"170\" y=\"336\" text-anchor=\"middle\" font-family=\"Inter\" font-size=\"12\" font-weight=\"600\" fill=\"#1B1F27\">Start \u00b7 yoi</text>\n        <g transform=\"{{emb.markerT}}\">\n          <circle r=\"17\" fill=\"{{accent}}\"></circle>\n          <path d=\"M0 -29 L10 -13 L-10 -13 Z\" fill=\"#1B1F27\"></path>\n        </g>\n      </svg>", figure: "<svg viewBox=\"0 0 420 410\">\n        <ellipse cx=\"205\" cy=\"389\" rx=\"150\" ry=\"9\" fill=\"#E9E4D8\"></ellipse>\n        <line x1=\"20\" y1=\"388\" x2=\"400\" y2=\"388\" stroke=\"#D9D4C7\" stroke-width=\"2\" stroke-dasharray=\"2 8\" stroke-linecap=\"round\"></line>\n\n        <sc-if value=\"{{cur.kiai}}\" hint-placeholder-val=\"{{ false }}\">\n          <g transform=\"{{fig.auraT}}\">\n            <polygon points=\"92,386 112,300 94,250 130,214 116,150 160,176 168,96 196,150 214,56 236,148 268,86 276,170 312,128 296,214 332,246 306,300 324,386\" fill=\"#FF9A45\" stroke=\"#4A3B35\" stroke-width=\"3\" stroke-linejoin=\"round\" opacity=\"0.92\"></polygon>\n            <polygon points=\"132,386 142,312 130,262 160,236 156,178 186,198 200,134 220,196 246,160 250,226 282,252 266,312 276,386\" fill=\"#FFE9A8\" stroke=\"#4A3B35\" stroke-width=\"2.6\" stroke-linejoin=\"round\"></polygon>\n          </g>\n        </sc-if>\n\n        <g fill=\"#FFE08A\" stroke=\"#4A3B35\" stroke-width=\"2\" stroke-linejoin=\"round\">\n          <sc-for list=\"{{sparks}}\" as=\"k\" hint-placeholder-count=\"4\">\n            <path d=\"M 0 -9 L 2.2 -2.2 L 9 0 L 2.2 2.2 L 0 9 L -2.2 2.2 L -9 0 L -2.2 -2.2 Z\" transform=\"{{k.t}}\" opacity=\"{{k.o}}\"></path>\n          </sc-for>\n        </g>\n\n        <g fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n          <path d=\"{{fig.Rthigh}}\" stroke=\"#4A3B35\" stroke-width=\"35\"></path><path d=\"{{fig.Rshin}}\" stroke=\"#4A3B35\" stroke-width=\"40\"></path><path d=\"{{fig.Rfoot}}\" stroke=\"#4A3B35\" stroke-width=\"17\"></path>\n          <path d=\"{{fig.Rthigh}}\" stroke=\"#F9FBFF\" stroke-width=\"31\"></path><path d=\"{{fig.Rshin}}\" stroke=\"#F9FBFF\" stroke-width=\"36\"></path><path d=\"{{fig.Rfoot}}\" stroke=\"#FDE3D2\" stroke-width=\"13\"></path>\n          <path d=\"{{fig.Rhem}}\" stroke=\"#E9EEF8\" stroke-width=\"35\"></path>\n          <path d=\"{{fig.RthighS}}\" stroke=\"#E1E7F3\" stroke-width=\"8\"></path><path d=\"{{fig.RshinS}}\" stroke=\"#E1E7F3\" stroke-width=\"9\"></path>\n          <path d=\"{{fig.Rup}}\" stroke=\"#4A3B35\" stroke-width=\"21\"></path><path d=\"{{fig.Rfore}}\" stroke=\"#4A3B35\" stroke-width=\"19\"></path>\n          <path d=\"{{fig.Rup}}\" stroke=\"#FDE3D2\" stroke-width=\"16\"></path><path d=\"{{fig.Rfore}}\" stroke=\"#FDE3D2\" stroke-width=\"14\"></path>\n          <path d=\"{{fig.RupS}}\" stroke=\"#F2BFA9\" stroke-width=\"5\"></path>\n          <path d=\"{{fig.Rwrap}}\" stroke=\"#4A3B35\" stroke-width=\"23\"></path><path d=\"{{fig.Rwrap}}\" stroke=\"#FFFFFF\" stroke-width=\"18\"></path>\n          <path d=\"{{fig.Rcuff}}\" stroke=\"#2F6FD0\" stroke-width=\"18\"></path>\n        </g>\n        <circle cx=\"{{fig.RfistX}}\" cy=\"{{fig.RfistY}}\" r=\"11.5\" fill=\"#FFFFFF\" stroke=\"#4A3B35\" stroke-width=\"3\"></circle>\n        <circle cx=\"{{fig.RknX}}\" cy=\"{{fig.RknY}}\" r=\"5.5\" fill=\"#FDE3D2\" stroke=\"#4A3B35\" stroke-width=\"2\"></circle>\n\n        <g fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n          <path d=\"{{fig.skirt}}\" stroke=\"#4A3B35\" stroke-width=\"45\"></path>\n          <path d=\"{{fig.torso}}\" stroke=\"#4A3B35\" stroke-width=\"42\"></path>\n          <path d=\"{{fig.skirt}}\" stroke=\"#F9FBFF\" stroke-width=\"38\"></path>\n          <path d=\"{{fig.torso}}\" stroke=\"#F9FBFF\" stroke-width=\"35\"></path>\n          <path d=\"{{fig.torsoS}}\" stroke=\"#E1E7F3\" stroke-width=\"8\"></path>\n          <path d=\"{{fig.neck}}\" fill=\"#FDE3D2\" stroke=\"#4A3B35\" stroke-width=\"2.4\"></path>\n          <path d=\"{{fig.lapel1}}\" stroke=\"#4A3B35\" stroke-width=\"2.4\"></path>\n          <path d=\"{{fig.lapel2}}\" stroke=\"#4A3B35\" stroke-width=\"2.4\"></path>\n          <path d=\"{{fig.tail1}}\" stroke=\"#4A3B35\" stroke-width=\"12\"></path><path d=\"{{fig.tail1}}\" stroke=\"{{accent}}\" stroke-width=\"8\"></path>\n          <path d=\"{{fig.tail2}}\" stroke=\"#4A3B35\" stroke-width=\"12\"></path><path d=\"{{fig.tail2}}\" stroke=\"{{accent}}\" stroke-width=\"8\"></path>\n          <path d=\"{{fig.belt}}\" stroke=\"#4A3B35\" stroke-width=\"17\"></path>\n          <path d=\"{{fig.belt}}\" stroke=\"{{accent}}\" stroke-width=\"11\"></path>\n        </g>\n        <circle cx=\"{{fig.knotX}}\" cy=\"{{fig.knotY}}\" r=\"9\" fill=\"{{accent}}\" stroke=\"#4A3B35\" stroke-width=\"3\"></circle>\n\n        <g fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n          <path d=\"{{fig.Lthigh}}\" stroke=\"#4A3B35\" stroke-width=\"35\"></path><path d=\"{{fig.Lshin}}\" stroke=\"#4A3B35\" stroke-width=\"40\"></path><path d=\"{{fig.Lfoot}}\" stroke=\"#4A3B35\" stroke-width=\"17\"></path>\n          <path d=\"{{fig.Lthigh}}\" stroke=\"#F9FBFF\" stroke-width=\"31\"></path><path d=\"{{fig.Lshin}}\" stroke=\"#F9FBFF\" stroke-width=\"36\"></path><path d=\"{{fig.Lfoot}}\" stroke=\"#FDE3D2\" stroke-width=\"13\"></path>\n          <path d=\"{{fig.Lhem}}\" stroke=\"#E9EEF8\" stroke-width=\"35\"></path>\n          <path d=\"{{fig.LthighS}}\" stroke=\"#E1E7F3\" stroke-width=\"8\"></path><path d=\"{{fig.LshinS}}\" stroke=\"#E1E7F3\" stroke-width=\"9\"></path>\n          <path d=\"{{fig.Lup}}\" stroke=\"#4A3B35\" stroke-width=\"21\"></path><path d=\"{{fig.Lfore}}\" stroke=\"#4A3B35\" stroke-width=\"19\"></path>\n          <path d=\"{{fig.Lup}}\" stroke=\"#FDE3D2\" stroke-width=\"16\"></path><path d=\"{{fig.Lfore}}\" stroke=\"#FDE3D2\" stroke-width=\"14\"></path>\n          <path d=\"{{fig.LupS}}\" stroke=\"#F2BFA9\" stroke-width=\"5\"></path>\n          <path d=\"{{fig.Lwrap}}\" stroke=\"#4A3B35\" stroke-width=\"23\"></path><path d=\"{{fig.Lwrap}}\" stroke=\"#FFFFFF\" stroke-width=\"18\"></path>\n          <path d=\"{{fig.Lcuff}}\" stroke=\"{{accent}}\" stroke-width=\"18\"></path>\n        </g>\n        <circle cx=\"{{fig.LfistX}}\" cy=\"{{fig.LfistY}}\" r=\"11.5\" fill=\"#FFFFFF\" stroke=\"#4A3B35\" stroke-width=\"3\"></circle>\n        <circle cx=\"{{fig.LknX}}\" cy=\"{{fig.LknY}}\" r=\"5.5\" fill=\"#FDE3D2\" stroke=\"#4A3B35\" stroke-width=\"2\"></circle>\n\n        <sc-if value=\"{{fig.swoosh}}\" hint-placeholder-val=\"{{ false }}\">\n          <g fill=\"none\" stroke-linecap=\"round\" opacity=\"{{fig.swooshO}}\">\n            <path d=\"{{fig.swooshD}}\" stroke=\"#4A3B35\" stroke-width=\"12\"></path>\n            <path d=\"{{fig.swooshD}}\" stroke=\"#FFFFFF\" stroke-width=\"7\"></path>\n          </g>\n        </sc-if>\n        <sc-if value=\"{{fig.impact}}\" hint-placeholder-val=\"{{ false }}\">\n          <g transform=\"{{fig.impactT}}\">\n            <polygon points=\"0,-40 7,-14 36,-22 15,-3 40,12 12,13 16,40 0,20 -16,40 -12,13 -40,12 -15,-3 -36,-22 -7,-14\" fill=\"#FFF3B0\" stroke=\"#4A3B35\" stroke-width=\"3\" stroke-linejoin=\"round\"></polygon>\n            <path d=\"M -62 -2 L -46 -2 M -58 14 L -44 10 M -58 -18 L -44 -12\" stroke=\"#4A3B35\" stroke-width=\"3.4\" stroke-linecap=\"round\"></path>\n          </g>\n        </sc-if>\n\n        <g transform=\"{{fig.headT}}\">\n          <sc-for list=\"{{curlsB}}\" as=\"c\" hint-placeholder-count=\"8\">\n            <g>\n              <circle cx=\"{{c.x}}\" cy=\"{{c.y}}\" r=\"{{c.r}}\" fill=\"#2E2522\" stroke=\"#120D0A\" stroke-width=\"2.6\"></circle>\n              <circle cx=\"{{c.sx}}\" cy=\"{{c.sy}}\" r=\"{{c.sr}}\" fill=\"#120D0A\" opacity=\"0.55\"></circle>\n              <path d=\"{{c.arc}}\" stroke=\"#7B6660\" stroke-width=\"2.2\" stroke-linecap=\"round\" fill=\"none\"></path>\n            </g>\n          </sc-for>\n          <path d=\"M -28 -6 C -30 -30 30 -34 32 -4 C 32 12 22 27 4 29 C -14 29 -28 16 -28 -6 Z\" fill=\"#FDE3D2\" stroke=\"#4A3B35\" stroke-width=\"2.4\" stroke-linejoin=\"round\"></path>\n          <path d=\"M -18 21 Q -4 31 12 28 Q 24 23 29 11 Q 22 26 4 27 Q -10 27 -18 21 Z\" fill=\"#F2BFA9\"></path>\n          <circle cx=\"-23\" cy=\"7\" r=\"5.5\" fill=\"#FDE3D2\" stroke=\"#4A3B35\" stroke-width=\"2.2\"></circle>\n          <sc-if value=\"{{face.open}}\" hint-placeholder-val=\"{{ true }}\">\n            <g>\n              <ellipse cx=\"-6\" cy=\"4\" rx=\"7.2\" ry=\"8.6\" fill=\"#A55A26\" stroke=\"#3A2A24\" stroke-width=\"2\"></ellipse>\n              <ellipse cx=\"21\" cy=\"4\" rx=\"6.6\" ry=\"8.2\" fill=\"#A55A26\" stroke=\"#3A2A24\" stroke-width=\"2\"></ellipse>\n              <ellipse cx=\"-5.4\" cy=\"5.4\" rx=\"3.5\" ry=\"4.7\" fill=\"#3A1E10\"></ellipse><ellipse cx=\"21.6\" cy=\"5.4\" rx=\"3.2\" ry=\"4.4\" fill=\"#3A1E10\"></ellipse>\n              <ellipse cx=\"-6\" cy=\"9\" rx=\"4.4\" ry=\"2.4\" fill=\"#D18A4A\" opacity=\"0.8\"></ellipse><ellipse cx=\"21\" cy=\"9\" rx=\"4\" ry=\"2.3\" fill=\"#D18A4A\" opacity=\"0.8\"></ellipse>\n              <circle cx=\"-3\" cy=\"0.8\" r=\"2.7\" fill=\"#FFFFFF\"></circle><circle cx=\"-7\" cy=\"8\" r=\"1.2\" fill=\"#FFFFFF\"></circle>\n              <circle cx=\"23.8\" cy=\"0.8\" r=\"2.4\" fill=\"#FFFFFF\"></circle><circle cx=\"19.6\" cy=\"8\" r=\"1.1\" fill=\"#FFFFFF\"></circle>\n              <path d=\"M -13 -2 Q -6 -8 1 -4 M 14 -4 Q 21 -8 28 -2\" stroke=\"#3A2A24\" stroke-width=\"2.8\" stroke-linecap=\"round\" fill=\"none\"></path>\n              <path d=\"M -12 -12 L 2 -8 M 14 -8 L 28 -12\" stroke=\"#2E2522\" stroke-width=\"2.4\" stroke-linecap=\"round\" fill=\"none\"></path>\n              <ellipse cx=\"-10\" cy=\"17\" rx=\"6\" ry=\"3.8\" fill=\"#F4A6A0\" opacity=\"0.6\"></ellipse>\n              <ellipse cx=\"27\" cy=\"16\" rx=\"5\" ry=\"3.6\" fill=\"#F4A6A0\" opacity=\"0.6\"></ellipse>\n              <circle cx=\"30\" cy=\"11\" r=\"1\" fill=\"#C98763\"></circle>\n              <ellipse cx=\"10\" cy=\"21\" rx=\"3.2\" ry=\"3.6\" fill=\"#C85A4E\" stroke=\"#4A3B35\" stroke-width=\"1.8\"></ellipse>\n            </g>\n          </sc-if>\n          <sc-if value=\"{{face.kiai}}\" hint-placeholder-val=\"{{ false }}\">\n            <g>\n              <path d=\"M -13 7 Q -6 -3 1 7 M 14 7 Q 21 -3 28 7\" stroke=\"#3A2A24\" stroke-width=\"3.8\" stroke-linecap=\"round\" fill=\"none\"></path>\n              <path d=\"M -12 -11 L 2 -7 M 15 -7 L 29 -11\" stroke=\"#2E2522\" stroke-width=\"2.6\" stroke-linecap=\"round\" fill=\"none\"></path>\n              <ellipse cx=\"-10\" cy=\"17\" rx=\"6.2\" ry=\"4\" fill=\"#F4A6A0\" opacity=\"0.75\"></ellipse>\n              <ellipse cx=\"27\" cy=\"16\" rx=\"5.2\" ry=\"3.8\" fill=\"#F4A6A0\" opacity=\"0.75\"></ellipse>\n              <path d=\"M 3 17 Q 11 17 19 17 Q 17 29 11 29 Q 5 29 3 17 Z\" fill=\"#8A2A22\" stroke=\"#4A3B35\" stroke-width=\"2.2\" stroke-linejoin=\"round\"></path>\n              <path d=\"M 6 25 Q 11 22 16 25 Q 14 29 11 29 Q 8 29 6 25 Z\" fill=\"#F0846E\"></path>\n            </g>\n          </sc-if>\n          <sc-for list=\"{{curlsF}}\" as=\"c\" hint-placeholder-count=\"8\">\n            <g>\n              <circle cx=\"{{c.x}}\" cy=\"{{c.y}}\" r=\"{{c.r}}\" fill=\"#2E2522\" stroke=\"#120D0A\" stroke-width=\"2.6\"></circle>\n              <circle cx=\"{{c.sx}}\" cy=\"{{c.sy}}\" r=\"{{c.sr}}\" fill=\"#120D0A\" opacity=\"0.55\"></circle>\n              <path d=\"{{c.arc}}\" stroke=\"#7B6660\" stroke-width=\"2.2\" stroke-linecap=\"round\" fill=\"none\"></path>\n            </g>\n          </sc-for>\n          <path d=\"{{fig.ahoge}}\" stroke=\"#120D0A\" stroke-width=\"5.4\" stroke-linecap=\"round\" fill=\"none\"></path>\n          <path d=\"{{fig.ahoge}}\" stroke=\"#2E2522\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"></path>\n        </g>\n\n        <sc-if value=\"{{cur.kiai}}\" hint-placeholder-val=\"{{ false }}\">\n          <g>\n            <polygon points=\"344,30 358,60 390,52 374,82 402,100 368,106 372,140 344,120 316,140 320,106 286,100 314,82 298,52 330,60\" fill=\"#D9473A\" stroke=\"#4A3B35\" stroke-width=\"3\" stroke-linejoin=\"round\"></polygon>\n            <text x=\"344\" y=\"96\" text-anchor=\"middle\" font-family=\"Noto Serif JP\" font-weight=\"600\" font-size=\"24\" fill=\"#fff\">\u6c17\u5408</text>\n          </g>\n        </sc-if>\n      </svg>" };

  // Minimal template renderer for <sc-for>, <sc-if> and {{path}} holes.
  const get = (o, p) => p.split('.').reduce((x, k) => (x == null ? x : x[k]), o);
  function render(tpl, v) {
    let t = tpl.replace(/<sc-for list="\{\{([^}]+)\}\}" as="(\w+)"[^>]*>([\s\S]*?)<\/sc-for>/g, (m, p, as, inner) => {
      const rx = new RegExp('\\{\\{' + as + '\\.([^}]+)\\}\\}', 'g');
      return (get(v, p.trim()) || []).map((it) => inner.replace(rx, (mm, k) => (it[k] == null ? '' : it[k]))).join('');
    });
    t = t.replace(/<sc-if value="\{\{([^}]+)\}\}"[^>]*>([\s\S]*?)<\/sc-if>/g, (m, p, inner) => (get(v, p.trim()) ? inner : ''));
    return t.replace(/\{\{([^}]+)\}\}/g, (m, p) => { const x = get(v, p.trim()); return x == null ? '' : x; });
  }
  return { Component, TPL, render, SEQ, cute, POS, ANG };
})();

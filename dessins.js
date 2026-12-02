// Dessins des créatures (2.0.8, demande d'Emma du 2/12) : un SVG 100 × 100 par créature et par stade (1 à 4),
// d'après son caractère (PERSONNALITES de serveur/worker.js). La couleur vient de --c (la créature) : rien n'est en dur
// sauf les accessoires. Classes : c (corps), fo (foncé), cl (clair), n (yeux et traits), bl (blanc) ; voir app.css.

const attrs = o => Object.entries(o).map(([k, v]) => ` ${k}="${v}"`).join('');
const el = (tag, cls, o) => `<${tag}${cls ? ` class="${cls}"` : ''}${attrs(o)}/>`;
const c = (cls, cx, cy, r, o = {}) => el('circle', cls, { cx, cy, r, ...o });
const e = (cls, cx, cy, rx, ry, rot = 0, o = {}) => el('ellipse', cls, { cx, cy, rx, ry, ...(rot ? { transform: `rotate(${rot} ${cx} ${cy})` } : {}), ...o });
const p = (cls, d, o = {}) => el('path', cls, { d, ...o });
const r = (cls, x, y, w, h, rx = 0, o = {}) => el('rect', cls, { x, y, width: w, height: h, rx, ...o });
const f = (fill, d, o = {}) => el('path', null, { d, fill, ...o });          // une forme d'une couleur fixe
const fc = (fill, cx, cy, rr, o = {}) => el('circle', null, { cx, cy, r: rr, fill, ...o });
const t = (d, w = 2.5, cls = 't') => p(cls, d, { 'stroke-width': w });     // un trait (t : sombre, tc : couleur, tb : blanc, tf : foncé)
const ts = (stroke, d, w = 2.5) => el('path', null, { d, stroke, 'stroke-width': w, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
const g = (cls, inner, o = {}) => `<g${cls ? ` class="${cls}"` : ''}${attrs(o)}>${inner}</g>`;
const ombre = (rx = 22, y = 92) => e('ombre', 50, y, rx, 3.2);
const etoile = (x, y, s, fill = '#FFD447') => f(fill, `M${x} ${y - s}L${x + s * .3} ${y - s * .3}L${x + s} ${y}L${x + s * .3} ${y + s * .3}L${x} ${y + s}L${x - s * .3} ${y + s * .3}L${x - s} ${y}L${x - s * .3} ${y - s * .3}Z`);

// Les yeux : un groupe « yeux » qui cligne (app.css).
function yeux(type, x, y, ec = 8, rr = 4) {
  const deux = fn => fn(x - ec, -1) + fn(x + ec, 1);
  const perle = (cx, dy = 0) => c('n', cx, y + dy, rr) + c('bl', cx - rr * .35, y + dy - rr * .4, rr * .32);
  const s = {
    perle: () => deux(cx => perle(cx)),
    grand: () => deux(cx => c('bl', cx, y, rr * 1.5) + c('n', cx + .6, y + .6, rr * 1.05) + c('bl', cx - rr * .2, y - rr * .45, rr * .38)),
    dodo: () => deux(cx => t(`M${cx - rr} ${y}Q${cx} ${y + rr * 1.1} ${cx + rr} ${y}`, 2.3)),
    joie: () => deux(cx => t(`M${cx - rr} ${y + 1}Q${cx} ${y - rr * 1.2} ${cx + rr} ${y + 1}`, 2.3)),
    mi: () => deux(cx => p('n', `M${cx - rr} ${y}A${rr} ${rr} 0 0 0 ${cx + rr} ${y}Z`) + t(`M${cx - rr - 1} ${y}h${rr * 2 + 2}`, 2)),
    fache: () => deux((cx, s) => perle(cx, 1) + t(`M${cx - rr * 1.2 * s} ${y - rr * 1.2}L${cx + rr * 1.1 * s} ${y - rr * 1.9}`, 2.3)),
    inquiet: () => deux((cx, s) => perle(cx, 1) + t(`M${cx - rr * 1.2 * s} ${y - rr * 1.9}L${cx + rr * 1.1 * s} ${y - rr * 1.2}`, 2)),
    etoile: () => deux(cx => etoile(cx, y, rr * 1.4, '#FFE066') + c('n', cx, y, rr * .35)),
    lunettes: () => deux(cx => perle(cx)) + t(`M${x - ec - rr * 1.9} ${y}a${rr * 1.9} ${rr * 1.9} 0 1 0 ${rr * 3.8} 0a${rr * 1.9} ${rr * 1.9} 0 1 0 ${-rr * 3.8} 0M${x + ec - rr * 1.9} ${y}a${rr * 1.9} ${rr * 1.9} 0 1 0 ${rr * 3.8} 0a${rr * 1.9} ${rr * 1.9} 0 1 0 ${-rr * 3.8} 0M${x - ec + rr * 1.9} ${y - .5}Q${x} ${y - 2.5} ${x + ec - rr * 1.9} ${y - .5}`, 1.8),
    clin: () => perle(x - ec) + t(`M${x + ec - rr} ${y + 1}Q${x + ec} ${y - rr * 1.2} ${x + ec + rr} ${y + 1}`, 2.3),
    reveur: () => deux(cx => c('bl', cx, y, rr * 1.3) + c('n', cx + .5, y - rr * .5, rr * .75)),
    timide: () => deux(cx => perle(cx, 1.2)) + deux(cx => e('rose', cx, y + rr * 2.2, rr * 1.2, rr * .7)),
    intense: () => deux((cx, s) => c('bl', cx, y, rr * 1.4) + c('n', cx, y, rr * .55) + t(`M${cx - rr * 1.5 * s} ${y - rr * 1.4}L${cx + rr * 1.3 * s} ${y - rr * 2.1}`, 2.6)),
    lunettesSoleil: () => p('n', `M${x - ec - rr * 2} ${y - rr}h${rr * 4}q0 ${rr * 2.4} ${-rr * 2} ${rr * 2.4}t${-rr * 2} ${-rr * 2.4}ZM${x + ec - rr * 2} ${y - rr}h${rr * 4}q0 ${rr * 2.4} ${-rr * 2} ${rr * 2.4}t${-rr * 2} ${-rr * 2.4}Z`) + t(`M${x - ec + rr * 2} ${y - rr + .5}H${x + ec - rr * 2}`, 1.8),
  };
  return g('yeux', s[type]());
}
const joues = (x, y, ec = 13, rr = 3.2) => e('rose', x - ec, y, rr, rr * .6) + e('rose', x + ec, y, rr, rr * .6);
function bouche(type, x, y, w = 4) {
  const s = {
    sourire: () => t(`M${x - w} ${y}Q${x} ${y + w} ${x + w} ${y}`, 2.3),
    grand: () => p('n', `M${x - w} ${y}Q${x} ${y + w * 1.7} ${x + w} ${y}Z`) + e('rose', x, y + w * .55, w * .45, w * .3),
    o: () => e('n', x, y + 1, w * .45, w * .6),
    ligne: () => t(`M${x - w} ${y}h${w * 2}`, 2.3),
    moue: () => t(`M${x - w} ${y + 1.5}Q${x} ${y - w * .6} ${x + w} ${y + 1.5}`, 2.3),
    chat: () => t(`M${x - w} ${y}q${w / 2} ${w * .8} ${w} 0q${w / 2} ${w * .8} ${w} 0`, 2.1),
    croc: () => t(`M${x - w} ${y}Q${x} ${y + w} ${x + w} ${y}`, 2.3) + f('#fff', `M${x + w * .3} ${y + w * .35}l1.2 3.2l1.6 -3.6Z`),
    dents: () => p('n', `M${x - w} ${y}Q${x} ${y + w * 1.6} ${x + w} ${y}Z`) + r('bl', x - w * .6, y, w * 1.2, w * .45, 1),
    bec: () => f('#FFB13D', `M${x - w} ${y}L${x + w} ${y}L${x} ${y + w * 1.3}Z`),
    baille: () => e('n', x, y + 2, w * .8, w * 1.1) + e('rose', x, y + 3.2, w * .5, w * .45),
  };
  return s[type]();
}
const zzz = (x, y, k = 1) => g('zz', `<text x="${x}" y="${y}" font-size="${9 * k}" font-weight="800">z</text><text x="${x + 6 * k}" y="${y - 7 * k}" font-size="${7 * k}" font-weight="800">z</text>`);
const vitesse = (x, y, n = 3, l = 14) => Array.from({ length: n }, (_, i) => ts('#fff', `M${x} ${y + i * 6}h${-l + i * 3}`, 2.2)).join('');

const crayon = (x, y, l, rot, col = '#FFD447') => g(null, r(null, x, y - 2.5, l, 5, 1, { fill: col }) + f('#F3D9B1', `M${x + l} ${y - 2.5}l6 2.5l-6 2.5Z`) + f('#2A2230', `M${x + l + 4} ${y - .8}l2 .8l-2 .8Z`) + r(null, x - 4, y - 2.5, 5, 5, 1.5, { fill: '#FF8AC1' }), { transform: `rotate(${rot} ${x} ${y})` });
const rouage = (x, y, rr, fill = '#9AA1AE') => f(fill, Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8, k = i % 2 ? rr * .78 : rr; return `${i ? 'L' : 'M'}${(x + k * Math.cos(a)).toFixed(1)} ${(y + k * Math.sin(a)).toFixed(1)}`; }).join('') + 'Z') + fc('rgba(0,0,0,.25)', x, y, rr * .35);
const feuille = (x, y, l, rot, fill = '#5FBF4A') => f(fill, `M${x} ${y}Q${x + l / 2} ${y - l / 2.4} ${x + l} ${y}Q${x + l / 2} ${y + l / 2.4} ${x} ${y}Z`, { transform: `rotate(${rot} ${x} ${y})` });
const fleur = (x, y, rr, fill = '#FF8AC1') => [0, 72, 144, 216, 288].map(a => fc(fill, x + rr * Math.cos(a * Math.PI / 180), y + rr * Math.sin(a * Math.PI / 180), rr * .7)).join('') + fc('#FFE066', x, y, rr * .55);
const note = (x, y, k = 1, fill = '#2A2230') => f(fill, `M${x} ${y}v${-12 * k}l${8 * k} ${-3 * k}v${3 * k}l${-6 * k} ${2 * k}v${10 * k}Z`) + e(null, x - 2.5 * k, y, 3.2 * k, 2.4 * k, -20, { fill });

// Les créatures : pour chacune, ses 4 stades (bébé, jeune, grand, adulte).
const DESSINS = {
  // Ronfleur : parle au ralenti, bâille, voudrait retourner dormir.
  ronfleur: [
    () => ombre(18) + e('corps', 50, 70, 21, 18) + yeux('dodo', 50, 68, 7, 3.4) + bouche('sourire', 50, 76, 2.5) + zzz(66, 52),
    () => ombre(21) + e('corps', 50, 66, 25, 22) + e('cl', 50, 76, 14, 9) + yeux('dodo', 50, 62, 8, 3.6) + bouche('o', 50, 70, 3)
      + f('#4B5BD6', 'M27 50Q36 26 66 34Q58 42 73 50Z') + ts('#fff', 'M38 40l6 -6M47 37l6 -5M56 37l6 -3', 2) + fc('#fff', 74, 51, 4.5) + zzz(72, 30),
    () => ombre(25) + c('corps', 31, 38, 7) + c('corps', 69, 38, 7) + c('fo', 31, 38, 3.5) + c('fo', 69, 38, 3.5) + e('corps', 50, 62, 28, 27) + e('cl', 50, 72, 17, 14)
      + yeux('mi', 50, 55, 9, 3.8) + bouche('baille', 50, 64, 3.5) + r(null, 58, 66, 26, 16, 7, { fill: '#F4F1FF', transform: 'rotate(-12 71 74)' })
      + f('#4B5BD6', 'M30 38Q40 16 70 26Q62 30 80 40Q60 32 30 38Z') + fc('#fff', 82, 41, 4.5) + zzz(76, 22),
    () => ombre(30) + f('#6A4BD6', 'M20 88Q16 52 50 44Q84 52 80 88Z') + ts('#FFD447', 'M26 70l4 2M70 60l3 3M36 82l3 -2', 2) + c('corps', 28, 30, 8) + c('corps', 72, 30, 8)
      + c('fo', 28, 30, 4) + c('fo', 72, 30, 4) + e('corps', 50, 52, 26, 24) + e('cl', 50, 62, 13, 9) + yeux('dodo', 50, 48, 9, 4) + bouche('sourire', 50, 60, 3)
      + f('#4B5BD6', 'M24 34Q36 4 74 16Q90 22 92 50Q82 28 70 30Q54 28 24 34Z') + ts('#fff', 'M36 22l5 -6M48 18l5 -5M60 18l6 -4', 2) + fc('#fff', 92, 52, 5.5)
      + f('#FFE066', 'M14 18a9 9 0 1 0 10 13a7 7 0 1 1 -10 -13Z') + etoile(84, 76, 3) + etoile(14, 52, 2.5) + zzz(70, 10, 1.2),
  ],
  // Sprintou : phrases courtes, toujours pressé, tout est une course.
  sprintou: [
    () => ombre(16) + vitesse(30, 62, 3, 12) + p('corps', 'M38 82Q30 60 52 56Q70 54 68 72Q66 84 50 85Q42 86 38 82Z') + yeux('perle', 55, 68, 6, 3) + bouche('sourire', 56, 76, 2.5),
    () => ombre(19) + vitesse(26, 56, 3, 14) + p('corps', 'M34 80Q24 50 52 46Q76 44 72 68Q70 84 52 85Q40 86 34 80Z') + f('#EC4A46', 'M35 56Q52 50 73 55l-1 6Q52 56 35 62Z')
      + f('#EC4A46', 'M35 58l-12 -4l2 6l-8 4l13 0Z') + yeux('fache', 56, 66, 7, 3.2) + bouche('sourire', 57, 76, 3)
      + r(null, 36, 84, 13, 6, 3, { fill: '#fff' }) + r(null, 56, 84, 13, 6, 3, { fill: '#fff' }),
    () => ombre(22) + vitesse(20, 44, 4, 16) + p('corps', 'M30 70Q22 36 54 32Q80 32 76 56Q72 74 52 74Q36 76 30 70Z') + f('#EC4A46', 'M30 44Q52 36 78 42l-1 6Q52 42 30 50Z')
      + f('#EC4A46', 'M30 46l-16 -8l2 8l-10 6l16 -1Z') + yeux('fache', 58, 52, 7, 3.2) + bouche('grand', 60, 62, 4)
      + ts('var(--fonce)', 'M44 72l-8 12M60 72l10 10', 6) + r(null, 26, 82, 15, 7, 3.5, { fill: '#fff' }) + r(null, 64, 80, 15, 7, 3.5, { fill: '#fff', transform: 'rotate(20 71 83)' }),
    () => ombre(26) + vitesse(14, 34, 5, 18) + p('corps', 'M28 66Q18 28 56 24Q86 24 82 52Q78 72 54 72Q34 74 28 66Z') + f('#FFE066', 'M52 40L44 54L52 54L46 66L62 48L54 48L60 40Z')
      + f('#EC4A46', 'M28 36Q56 26 84 34l-1 6Q56 32 28 42Z') + f('#EC4A46', 'M28 38l-20 -10l2 10l-12 8l20 -2Z') + yeux('intense', 62, 46, 7, 3)
      + bouche('croc', 66, 58, 4) + ts('var(--fonce)', 'M44 70l-10 12M64 70l12 9', 6.5)
      + r(null, 22, 80, 16, 7, 3.5, { fill: '#fff' }) + f('#fff', 'M24 80l-6 -8l10 4Z') + r(null, 68, 78, 16, 7, 3.5, { fill: '#fff', transform: 'rotate(20 76 81)' }) + f('#fff', 'M70 76l-2 -10l7 6Z'),
  ],
  // Papilla : douce, virevolte. Chenille, cocon, petit papillon, grand papillon.
  papilla: [
    () => ombre(24) + c('corps', 30, 78, 8) + c('corps', 42, 76, 9) + c('corps', 55, 74, 10) + c('cl', 30, 80, 3) + c('cl', 42, 79, 3) + c('corps', 68, 66, 12)
      + ts('var(--fonce)', 'M64 56l-3 -8M72 55l3 -8', 2) + fc('var(--fonce)', 61, 47, 2) + fc('var(--fonce)', 75, 46, 2) + yeux('perle', 68, 65, 5, 2.6) + joues(68, 70, 8, 2.2) + bouche('sourire', 68, 72, 2),
    () => ts('#7A5A3A', 'M50 4V18', 2.5) + p('cl', 'M50 16Q30 30 34 56Q38 82 50 86Q62 82 66 56Q70 30 50 16Z') + ts('var(--fonce)', 'M38 40Q50 46 62 40M36 56Q50 62 64 56M40 72Q50 77 60 72', 2)
      + yeux('dodo', 50, 32, 6, 3) + joues(50, 37, 9, 2.4) + bouche('sourire', 50, 39, 2) + ombre(12, 94),
    () => ombre(14, 94) + g('aile', e('cl', 30, 42, 16, 20, -20) + e('corps', 32, 66, 11, 13, 20) + c('fo', 28, 40, 5)) + g('aile droite', e('cl', 70, 42, 16, 20, 20) + e('corps', 68, 66, 11, 13, -20) + c('fo', 72, 40, 5))
      + e('fo', 50, 56, 6, 20) + c('corps', 50, 34, 9) + ts('var(--fonce)', 'M46 26l-5 -10M54 26l5 -10', 2) + fc('var(--fonce)', 41, 16, 2) + fc('var(--fonce)', 59, 16, 2)
      + yeux('joie', 50, 34, 4, 2.4) + bouche('sourire', 50, 38, 1.8),
    () => ombre(16, 95) + g('aile', p('corps', 'M48 46Q14 4 6 30Q2 52 46 54Z') + p('corps', 'M48 56Q8 60 16 82Q30 96 48 64Z') + c('cl', 22, 30, 7) + c('bl', 22, 30, 3) + c('cl', 26, 74, 5))
      + g('aile droite', p('corps', 'M52 46Q86 4 94 30Q98 52 54 54Z') + p('corps', 'M52 56Q92 60 84 82Q70 96 52 64Z') + c('cl', 78, 30, 7) + c('bl', 78, 30, 3) + c('cl', 74, 74, 5))
      + e('fo', 50, 60, 5, 22) + c('corps', 50, 38, 9) + ts('var(--fonce)', 'M46 30l-7 -14M54 30l7 -14', 2) + etoile(39, 15, 3, '#FFD447') + etoile(61, 15, 3, '#FFD447')
      + yeux('joie', 50, 38, 4, 2.4) + joues(50, 43, 6, 2) + bouche('sourire', 50, 42, 1.8) + fc('#FF8AC1', 12, 90, 3) + fc('#FFD447', 88, 92, 2.5),
  ],
  // Cactou : piquant et franc, refuse les câlins, mais de bon conseil.
  cactou: [
    () => ombre(16) + c('corps', 50, 70, 17) + [[38, 60], [50, 54], [62, 60], [36, 74], [64, 74]].map(([x, y]) => t(`M${x} ${y}l-2 -3M${x} ${y}l2 -3`, 1.5)).join('')
      + yeux('fache', 50, 70, 6, 2.6) + bouche('moue', 50, 78, 2.5),
    () => ombre(18) + r('corps', 36, 38, 28, 52, 14) + r('corps', 18, 52, 12, 20, 6) + r('corps', 22, 62, 16, 8, 4) + t('M44 44v40M56 44v40', 1.6, 'tf')
      + [[40, 48], [60, 50], [40, 66], [60, 70], [24, 56]].map(([x, y]) => t(`M${x} ${y}l-3 -2M${x} ${y}l3 -2`, 1.5)).join('') + fc('#FF8AC1', 50, 37, 4)
      + yeux('fache', 50, 58, 6, 2.8) + bouche('ligne', 50, 68, 3),
    () => f('#C96A3E', 'M28 76h44l-5 18H33Z') + r(null, 25, 72, 50, 7, 3, { fill: '#DB7E4E' }) + r('corps', 38, 22, 24, 54, 12) + r('corps', 16, 34, 11, 24, 5.5) + r('corps', 20, 50, 20, 8, 4)
      + r('corps', 73, 28, 11, 22, 5.5) + r('corps', 60, 44, 20, 8, 4) + t('M45 28v44M55 28v44', 1.6, 'tf')
      + [[40, 32], [60, 34], [40, 54], [60, 58], [21, 40], [79, 34]].map(([x, y]) => t(`M${x} ${y}l-3 -2M${x} ${y}l3 -2`, 1.5)).join('')
      + yeux('fache', 50, 40, 6, 2.8) + bouche('moue', 50, 50, 3),
    () => f('#C96A3E', 'M24 76h52l-6 18H30Z') + r(null, 21, 72, 58, 7, 3, { fill: '#DB7E4E' }) + r('corps', 36, 20, 28, 56, 14) + r('corps', 12, 30, 12, 28, 6) + r('corps', 16, 50, 24, 9, 4.5)
      + r('corps', 76, 22, 12, 28, 6) + r('corps', 60, 42, 24, 9, 4.5) + t('M44 26v46M56 26v46', 1.6, 'tf')
      + [[40, 30], [60, 30], [40, 50], [60, 56], [40, 66], [18, 36], [82, 28], [18, 46], [82, 40]].map(([x, y]) => t(`M${x} ${y}l-3 -2M${x} ${y}l3 -2`, 1.5)).join('')
      + [[38, 18], [50, 13], [62, 18]].map(([x, y]) => fc('#FF5FA2', x, y, 5) + fc('#FFE066', x, y, 2)).join('') + yeux('lunettesSoleil', 50, 38, 7, 3.4) + bouche('ligne', 50, 50, 3.5)
      + r(null, 36, 82, 28, 9, 2, { fill: '#F3E9D2' }) + t('M42 86.5h16', 1.6),
  ],
  // Draconet : se prend pour un grand dragon, fanfaronne. Œuf fêlé, bébé, dragon, « grand » dragon.
  draconet: [
    () => ombre(17) + p('cl', 'M50 34Q30 34 30 66Q30 88 50 88Q70 88 70 66Q70 34 50 34Z') + c('fo', 40, 54, 3) + c('fo', 60, 72, 4) + c('fo', 44, 78, 2.5)
      + t('M32 60l8 4l6 -6l7 6l7 -5l8 5', 1.8) + p('corps', 'M38 62q12 -10 24 0q0 6 -12 6q-12 0 -12 -6Z') + yeux('perle', 50, 62, 5, 2.4) + f('#FFE066', 'M58 26l2 -6l2 6l6 2l-6 2l-2 6l-2 -6l-6 -2Z'),
    () => ombre(19) + g('aile', p('fo', 'M34 58Q16 42 18 64Q24 62 30 68Z')) + g('aile droite', p('fo', 'M66 58Q84 42 82 64Q76 62 70 68Z'))
      + p('corps', 'M70 80Q86 84 88 72Q84 78 72 72Z') + e('corps', 50, 68, 20, 19) + e('cl', 50, 74, 11, 10) + f('#F3E9D2', 'M40 52l2 -9l5 7Z') + f('#F3E9D2', 'M60 52l-2 -9l-5 7Z')
      + yeux('perle', 50, 62, 7, 3) + bouche('croc', 50, 71, 3) + fc('#C9D1DC', 30, 50, 4, { opacity: .8 }) + fc('#C9D1DC', 24, 44, 3, { opacity: .6 }),
    () => ombre(24) + g('aile', p('fo', 'M34 50Q6 18 8 54Q16 48 20 58Q24 50 30 60Z')) + g('aile droite', p('fo', 'M66 50Q94 18 92 54Q84 48 80 58Q76 50 70 60Z'))
      + p('corps', 'M68 80Q90 88 94 68l-6 2Q84 78 70 72Z') + f('#F3E9D2', 'M92 66l4 -8l-1 10Z') + e('corps', 50, 64, 23, 24) + e('cl', 50, 72, 13, 13)
      + t('M42 66h16M43 72h14M44 78h12', 1.4, 'tf') + f('#F3E9D2', 'M38 44l1 -13l7 9Z') + f('#F3E9D2', 'M62 44l-1 -13l-7 9Z')
      + yeux('fache', 50, 56, 7, 3) + bouche('croc', 50, 66, 3.5) + f('#FF8A3D', 'M58 66Q66 62 70 66Q66 70 58 68Z'),
    () => ombre(30) + g('aile', p('fo', 'M34 44Q-2 0 2 52Q12 42 16 54Q20 44 26 56Q28 48 34 56Z')) + g('aile droite', p('fo', 'M66 44Q102 0 98 52Q88 42 84 54Q80 44 74 56Q72 48 66 56Z'))
      + p('corps', 'M66 82Q92 92 98 70l-6 2Q88 82 68 74Z') + e('corps', 50, 60, 26, 28) + e('cl', 50, 70, 15, 16) + t('M40 62h20M41 69h18M42 76h16M44 83h12', 1.4, 'tf')
      + f('#D9A520', 'M36 26l4 -12l5 8l5 -10l5 10l5 -8l4 12Z') + f('#F3E9D2', 'M32 40l-4 -14l10 8Z') + f('#F3E9D2', 'M68 40l4 -14l-10 8Z')
      + yeux('mi', 50, 48, 8, 3.4) + bouche('croc', 50, 60, 4) + f('#FF6A3D', 'M4 62Q14 52 30 60Q14 64 6 74Q14 66 4 62Z') + f('#FFD447', 'M12 62Q20 58 28 61Q20 64 14 68Z'),
  ],
  // Gratte-papier : note tout, cite son carnet, numérote même les broutilles.
  gratte: [
    () => ombre(16) + e('corps', 50, 70, 17, 19) + crayon(56, 52, 16, -30) + yeux('perle', 50, 68, 6, 2.8) + bouche('sourire', 50, 77, 2.4),
    () => ombre(19) + e('corps', 50, 66, 21, 24) + e('cl', 50, 76, 12, 10) + crayon(58, 44, 18, -35) + yeux('lunettes', 50, 62, 8, 2.6) + bouche('sourire', 50, 73, 2.6),
    () => ombre(22) + p('corps', 'M30 84Q26 30 50 26Q74 30 70 84Z') + yeux('lunettes', 50, 42, 8, 2.8) + bouche('sourire', 50, 52, 2.6)
      + r(null, 34, 56, 26, 30, 2, { fill: '#fff', transform: 'rotate(-8 47 71)' }) + t('M39 64h14M39 70h16M39 76h12', 1.4) + r(null, 33, 56, 4, 30, 1, { fill: '#EC4A46', transform: 'rotate(-8 47 71)' }) + crayon(64, 72, 16, -120),
    () => ombre(26) + f('#F3E9D2', 'M14 90q0 -10 8 -10h56q8 0 8 10Z') + f('#fff', 'M18 82q16 -6 32 2q16 -8 32 -2v8q-16 -6 -32 2q-16 -8 -32 -2Z') + t('M50 84v8', 1.2)
      + p('corps', 'M30 80Q24 30 50 26Q76 30 70 80Z') + e('cl', 50, 64, 12, 12) + f('#2A2230', 'M28 24L50 14L72 24L50 32Z') + r(null, 38, 25, 24, 7, 1, { fill: '#2A2230' }) + ts('#FFD447', 'M50 22L66 26V38', 1.8) + fc('#FFD447', 66, 39, 2)
      + yeux('lunettes', 50, 44, 8, 2.8) + bouche('sourire', 50, 54, 2.6) + f('#fff', 'M76 46Q92 20 88 12Q80 22 74 44Z') + ts('#C9D1DC', 'M75 46L88 14', 1.2) + r(null, 6, 40, 14, 24, 4, { fill: '#F3E9D2' }) + t('M9 46h8M9 51h8M9 56h6', 1.2),
  ],
  // Grignote : ramène tout à la nourriture, négocie avec des goûters.
  grignote: [
    () => ombre(17) + c('corps', 50, 72, 17) + e('cl', 36, 76, 6, 5) + e('cl', 64, 76, 6, 5) + yeux('perle', 50, 68, 6, 2.6) + bouche('chat', 50, 76, 2.4) + fc('#D9A520', 30, 88, 1.5) + fc('#D9A520', 72, 90, 1.2) + fc('#D9A520', 66, 87, 1),
    () => ombre(20) + c('corps', 50, 66, 22) + e('cl', 33, 72, 8, 7) + e('cl', 67, 72, 8, 7) + yeux('perle', 50, 60, 8, 3) + bouche('grand', 50, 70, 3.5)
      + fc('#C08457', 60, 80, 9) + fc('#6B4428', 57, 77, 1.6) + fc('#6B4428', 63, 82, 1.6) + fc('#6B4428', 61, 76, 1.2) + f('#1C2028', 'M66 74a4 4 0 0 1 3 7Z'),
    () => ombre(23) + c('corps', 32, 38, 6) + c('corps', 68, 38, 6) + c('rose', 32, 38, 3) + c('rose', 68, 38, 3) + e('corps', 50, 62, 26, 25) + e('cl', 30, 64, 8, 7) + e('cl', 70, 64, 8, 7)
      + f('#fff', 'M36 68h28l-14 18Z') + ts('#EC4A46', 'M36 68h28', 2.5) + yeux('grand', 50, 54, 8, 2.8) + bouche('chat', 50, 63, 2.6)
      + fc('#EC4A46', 76, 80, 8) + ts('#6B4428', 'M76 72v-4', 2) + feuille(77, 69, 8, -30),
    () => ombre(28) + c('corps', 28, 30, 6) + c('corps', 72, 30, 6) + e('corps', 50, 60, 30, 30) + e('cl', 50, 70, 18, 16) + f('#fff', 'M32 26Q28 8 40 12Q44 2 52 8Q62 2 66 12Q76 10 70 26Z') + r(null, 32, 22, 38, 8, 3, { fill: '#fff' })
      + yeux('joie', 50, 46, 9, 3) + bouche('dents', 50, 56, 4.5) + joues(50, 54, 16)
      + r(null, 64, 72, 26, 16, 3, { fill: '#FF9ED1' }) + r(null, 64, 72, 26, 5, 2, { fill: '#fff' }) + ts('#7FD3F7', 'M77 72v-8', 2.5) + f('#FFD447', 'M77 63q-2 -4 0 -6q2 2 0 6Z')
      + ts('#C9D1DC', 'M18 84L26 60M14 64l2 6M22 62l0 6', 2),
  ],
  // Plumette : légère, rit facilement, dédramatise, s'éparpille un peu.
  plumette: [
    () => ombre(15) + c('corps', 50, 72, 15) + ts('var(--fonce)', 'M50 57q-4 -8 2 -10', 2.2) + yeux('joie', 50, 70, 5, 2.4) + bouche('bec', 50, 74, 3),
    () => ombre(18) + g('aile', e('cl', 30, 70, 7, 11, 30)) + g('aile droite', e('cl', 70, 70, 7, 11, -30)) + c('corps', 50, 68, 19) + ts('var(--fonce)', 'M46 50q-6 -10 0 -14M52 49q0 -10 6 -12M57 51q6 -8 10 -6', 2.2)
      + yeux('joie', 50, 65, 6, 2.6) + bouche('bec', 50, 70, 3.4) + joues(50, 71, 11, 2.4) + f('var(--fonce)', 'M80 50q4 -6 8 -2q-4 2 -8 2Z', { opacity: .7 }),
    () => ombre(14, 94) + f('var(--fonce)', 'M64 72Q86 80 92 66Q80 70 70 64Z') + g('aile', p('cl', 'M36 56Q6 40 12 64Q24 64 36 70Z')) + g('aile droite', p('cl', 'M64 56Q94 40 88 64Q76 64 64 70Z'))
      + e('corps', 50, 60, 20, 22) + e('cl', 50, 68, 11, 12) + ts('var(--fonce)', 'M46 38q-8 -12 0 -18M52 38q2 -12 10 -14', 2.2) + yeux('joie', 50, 54, 7, 2.6) + bouche('bec', 50, 60, 3.6)
      + f('var(--c)', 'M14 26q6 -8 12 -2q-6 3 -12 2Z') + f('var(--c)', 'M78 20q6 -8 12 -2q-6 3 -12 2Z'),
    () => ombre(14, 96) + f('var(--fonce)', 'M58 72Q70 96 94 94Q76 86 66 68Z') + f('var(--c)', 'M54 74Q52 98 74 98Q60 90 60 72Z') + g('aile', p('cl', 'M38 50Q2 8 4 50Q8 64 38 64Z') + ts('var(--fonce)', 'M34 54Q18 40 10 30M34 58Q16 52 8 46', 1.4))
      + g('aile droite', p('cl', 'M62 50Q98 8 96 50Q92 64 62 64Z') + ts('var(--fonce)', 'M66 54Q82 40 90 30M66 58Q84 52 92 46', 1.4)) + e('corps', 50, 54, 18, 22) + e('cl', 50, 62, 10, 12)
      + ts('var(--fonce)', 'M46 32q-10 -14 -2 -24M50 32q0 -16 8 -22M54 33q8 -10 16 -8', 2.4) + fc('#FFD447', 44, 8, 2.5) + fc('#FFD447', 58, 10, 2.5)
      + yeux('joie', 50, 48, 6.5, 2.6) + bouche('bec', 50, 54, 3.6) + joues(50, 55, 10, 2.2) + f('var(--c)', 'M8 80q6 -8 12 -2q-6 3 -12 2Z') + f('var(--c)', 'M82 8q6 -8 12 -2q-6 3 -12 2Z') + f('var(--c)', 'M20 14q4 -6 9 -2q-4 2 -9 2Z'),
  ],
  // Flânou : rien ne presse, puis avoue qu'il faudra s'y mettre.
  flanou: [
    () => ombre(24) + e('corps', 50, 80, 24, 11) + yeux('mi', 50, 78, 8, 3) + bouche('sourire', 50, 84, 2.5),
    () => ombre(26) + e('corps', 50, 78, 27, 13) + f('#E8C46A', 'M24 70Q30 50 52 56Q62 58 64 66Z') + e(null, 40, 68, 22, 5, -8, { fill: '#D9B05A' }) + ts('#EC4A46', 'M30 66Q44 60 58 64', 2.5)
      + yeux('mi', 54, 76, 8, 3) + bouche('sourire', 54, 83, 2.5),
    () => ts('#C9A46A', 'M18 90L34 56M82 90L64 60M26 76h52', 3) + f('#5FBF4A', 'M30 58L70 62L82 88L22 86Z', { opacity: .9 }) + ts('#fff', 'M38 60l-6 26M50 61l-2 26M62 62l2 25', 3)
      + e('corps', 52, 66, 22, 13, -8) + f('#2A2230', 'M44 52h18l-2 4h-14Z', { opacity: 0 }) + yeux('lunettesSoleil', 54, 62, 7, 2.6) + bouche('sourire', 54, 70, 2.5)
      + r(null, 80, 62, 8, 12, 2, { fill: '#7FD3F7', opacity: .85 }) + ts('#EC4A46', 'M85 62l4 -10', 1.8) + fc('#FFD447', 84, 66, 2),
    () => c(null, 84, 16, 9, { fill: '#FFD447' }) + ts('#FFD447', 'M84 2v4M70 16h4M74 6l3 3M94 6l-3 3', 2) + ts('#8B6A3E', 'M10 92V30M90 92V34', 4) + f('#5FBF4A', 'M10 30q-8 -6 -6 -12q6 4 6 12q2 -10 12 -12q-4 8 -12 12Z')
      + ts('#E8D3A8', 'M10 44Q50 84 90 46', 2) + p(null, 'M14 46Q50 92 86 48Q50 72 14 46Z', { fill: '#FF9B3D', opacity: .9 }) + ts('#fff', 'M24 56l4 10M40 64l2 10M58 64l-2 10M74 56l-4 10', 2)
      + e('corps', 50, 58, 22, 12) + e(null, 46, 48, 20, 4, -6, { fill: '#D9B05A' }) + f('#E8C46A', 'M32 48Q36 32 52 36Q60 38 62 46Z') + ts('#EC4A46', 'M34 46Q48 40 60 44', 2.5)
      + yeux('lunettesSoleil', 52, 56, 7, 2.6) + bouche('sourire', 52, 64, 2.5) + zzz(70, 40, .8),
  ],
  // Bricolo : voit chaque souci comme une panne, parle outils et réparations.
  bricolo: [
    () => ombre(17) + r('corps', 34, 56, 32, 32, 11) + yeux('perle', 50, 68, 7, 2.8) + bouche('sourire', 50, 77, 2.5) + ts('#9AA1AE', 'M70 86l10 -12', 3.5) + c(null, 81, 72, 4, { fill: 'none', stroke: '#9AA1AE', 'stroke-width': 3 }),
    () => ombre(20) + r('corps', 30, 50, 40, 38, 13) + f('#FFD447', 'M28 52Q30 34 50 34Q70 34 72 52Z') + r(null, 24, 50, 52, 5, 2.5, { fill: '#F2B33D' }) + r(null, 46, 34, 8, 6, 2, { fill: '#F2B33D' })
      + yeux('perle', 50, 64, 8, 3) + bouche('sourire', 50, 74, 3) + ts('#9AA1AE', 'M72 84l12 -14', 4) + c(null, 85, 68, 5, { fill: 'none', stroke: '#9AA1AE', 'stroke-width': 3.5 }),
    () => ombre(23) + r('corps', 28, 34, 44, 52, 15) + f('#3C8CE7', 'M28 62h44v12q0 12 -15 12h-14q-15 0 -15 -12Z') + r(null, 40, 56, 20, 12, 2, { fill: '#3C8CE7' }) + ts('#3C8CE7', 'M36 34v24M64 34v24', 3)
      + r(null, 44, 66, 12, 8, 1.5, { fill: '#2F70BF' }) + fc('#FFD447', 36, 58, 2) + fc('#FFD447', 64, 58, 2) + f('#FFD447', 'M26 36Q28 18 50 18Q72 18 74 36Z') + r(null, 22, 34, 56, 5, 2.5, { fill: '#F2B33D' })
      + yeux('perle', 50, 46, 8, 3) + bouche('sourire', 50, 54, 3) + ts('#9AA1AE', 'M80 80l8 -18', 4) + c(null, 89, 60, 5, { fill: 'none', stroke: '#9AA1AE', 'stroke-width': 3.5 }) + ts('#EC4A46', 'M14 82l6 -16', 4) + ts('#C9D1DC', 'M20 66l3 -8', 2),
    () => rouage(78, 22, 14) + rouage(18, 30, 9, '#C9D1DC') + ombre(28) + r('corps', 26, 30, 48, 56, 16) + f('#3C8CE7', 'M26 62h48v10q0 14 -16 14h-16q-16 0 -16 -14Z') + ts('#3C8CE7', 'M34 30v32M66 30v32', 3)
      + r(null, 24, 60, 52, 7, 2, { fill: '#8B6A3E' }) + r(null, 30, 54, 6, 10, 1.5, { fill: '#9AA1AE' }) + r(null, 62, 54, 6, 10, 1.5, { fill: '#EC4A46' }) + r(null, 46, 59, 8, 9, 2, { fill: '#D9A520' })
      + r(null, 30, 26, 40, 10, 5, { fill: '#2A2230' }) + c(null, 40, 31, 6, { fill: '#7FD3F7', stroke: '#9AA1AE', 'stroke-width': 2 }) + c(null, 60, 31, 6, { fill: '#7FD3F7', stroke: '#9AA1AE', 'stroke-width': 2 })
      + yeux('perle', 50, 44, 8, 3) + bouche('dents', 50, 50, 3.5) + r(null, 74, 52, 18, 8, 4, { fill: '#9AA1AE' }) + ts('#C9D1DC', 'M90 56l6 -8M90 56l6 8', 3) + fc('#5A6170', 76, 56, 3),
  ],
  // Caillou : jamais plus de six mots, jamais ému, toujours fiable.
  caillou: [
    () => ombre(16) + p('corps', 'M34 86L30 72L38 60L56 58L68 66L70 82L60 88Z') + yeux('perle', 50, 72, 6, 2.4) + bouche('ligne', 50, 80, 2.5),
    () => ombre(20) + p('corps', 'M28 88L24 68L34 52L58 48L74 58L76 80L64 90Z') + f('#5FBF4A', 'M34 54q4 -8 10 -4q4 -6 10 -2q6 -4 10 2q-14 -2 -30 4Z') + t('M66 66l-5 6l3 6', 1.6, 'tf')
      + yeux('perle', 50, 68, 7, 2.6) + bouche('ligne', 50, 78, 3),
    () => ombre(26) + p('corps', 'M22 88L18 64L30 46L62 42L80 54L84 80L70 92Z') + p('corps', 'M38 44L36 32L46 24L60 26L64 38L56 44Z') + f('#5FBF4A', 'M40 28q4 -6 9 -3q5 -5 9 1q-9 -1 -18 2Z')
      + t('M30 70l6 6l-2 6M72 60l-4 8', 1.6, 'tf') + yeux('perle', 52, 62, 9, 3) + bouche('ligne', 52, 74, 4) + p('corps', 'M14 72L8 80L14 88L22 84Z') + p('corps', 'M86 72L92 80L86 88L80 84Z'),
    () => ombre(32) + p('corps', 'M12 70L8 56L18 48L26 56Z') + p('corps', 'M88 70L92 56L82 48L74 56Z') + p('corps', 'M10 84L6 72L16 68L22 78Z') + p('corps', 'M90 84L94 72L84 68L78 78Z')
      + p('corps', 'M26 92L22 56L36 40L64 38L78 54L76 92Z') + p('corps', 'M36 40L32 22L46 12L62 14L68 30L60 40Z') + f('#5FBF4A', 'M38 18q4 -6 9 -3q5 -5 9 1q5 -3 8 3q-13 -3 -26 -1Z')
      + f('#7FD3F7', 'M50 56L58 66L50 78L42 66Z') + f('#BFEFFF', 'M50 60L54 66L50 72Z') + c(null, 50, 67, 14, { fill: '#7FD3F7', opacity: .18 }) + t('M30 80l6 -4M70 84l-6 -6M34 50l4 4', 1.6, 'tf')
      + yeux('perle', 50, 28, 7, 2.6) + bouche('ligne', 50, 35, 3) + ts('#7FD3F7', 'M42 24h16', 1.5),
  ],
  // Brindille : s'inquiète, demande d'y aller doucement, a peur qu'on casse.
  brindille: [
    () => ombre(10) + r('corps', 45, 54, 10, 34, 5) + feuille(50, 54, 12, -70) + yeux('inquiet', 50, 66, 3.2, 2) + bouche('moue', 50, 74, 1.6),
    () => ombre(13) + r('corps', 44, 46, 12, 42, 6) + ts('var(--fonce)', 'M46 64l-12 -8M54 66l12 -10', 3) + feuille(34, 56, 10, -150) + feuille(66, 56, 10, -30) + feuille(50, 46, 13, -75)
      + r(null, 44, 74, 12, 5, 1.5, { fill: '#F3D9B1' }) + t('M47 76.5h6', 1) + yeux('inquiet', 50, 58, 3.6, 2.1) + bouche('moue', 50, 66, 1.8),
    () => ombre(18) + r('corps', 43, 36, 14, 44, 7) + ts('var(--fonce)', 'M46 54l-16 -12M30 42l-4 -8M54 56l16 -14M70 42l6 -6M47 80l-6 10M53 80l6 10', 3)
      + feuille(26, 34, 10, -120) + feuille(30, 42, 9, 170) + feuille(76, 36, 10, -50) + feuille(70, 42, 9, 10) + feuille(50, 36, 14, -80) + feuille(50, 36, 12, -110) + fc('#FF8AC1', 58, 30, 3)
      + yeux('inquiet', 50, 50, 4, 2.2) + bouche('moue', 50, 58, 2),
    () => ombre(26) + ts('#8B6A3E', 'M44 84q-8 4 -14 8M56 84q8 4 14 8M50 86v6', 3) + r('corps', 41, 40, 18, 46, 8) + ts('var(--fonce)', 'M44 58l-18 -10M56 58l18 -10', 3.5)
      + c(null, 30, 30, 14, { fill: '#5FBF4A' }) + c(null, 70, 30, 14, { fill: '#5FBF4A' }) + c(null, 50, 20, 16, { fill: '#6FCF5A' }) + c(null, 40, 36, 10, { fill: '#4FA83E' }) + c(null, 60, 36, 10, { fill: '#4FA83E' })
      + fleur(30, 24, 3) + fleur(66, 18, 3, '#FFF') + fleur(52, 10, 2.6, '#FFD447') + fleur(74, 38, 2.6) + yeux('perle', 50, 56, 4.5, 2.3) + joues(50, 62, 7, 2) + bouche('sourire', 50, 64, 2),
  ],
  // Mirabelle : enthousiasme excessif, tout est une fête.
  mirabelle: [
    () => ombre(16) + c('corps', 50, 72, 16) + ts('#6B4428', 'M50 56q2 -6 6 -8', 2.2) + feuille(55, 50, 10, -20) + yeux('joie', 50, 70, 6, 2.6) + joues(50, 75, 10, 2.4) + bouche('sourire', 50, 77, 2.4),
    () => ombre(19) + c('corps', 50, 68, 20) + f('#FF8AC1', 'M38 50L50 22L62 50Z') + ts('#fff', 'M42 42h16M46 32h8', 2.5) + fc('#FFD447', 50, 21, 3.5)
      + yeux('joie', 50, 66, 7, 2.8) + joues(50, 72, 12, 2.6) + bouche('grand', 50, 74, 3.5) + fc('#7FD3F7', 20, 40, 2) + fc('#FF8AC1', 80, 34, 2) + fc('#B5DF2B', 82, 60, 2) + fc('#FFD447', 18, 66, 2),
    () => ombre(22) + ts('var(--fonce)', 'M32 64l-12 -18M68 64l12 -18', 4) + c('corps', 50, 66, 22) + f('#FF8AC1', 'M38 46L50 16L62 46Z') + ts('#fff', 'M42 38h16M46 28h8', 2.5) + fc('#FFD447', 50, 15, 3.5)
      + ts('#7FD3F7', 'M20 46q-6 -8 0 -14q6 -6 0 -14', 2.5) + ts('#B5DF2B', 'M80 46q6 -8 0 -14q-6 -6 0 -14', 2.5)
      + yeux('joie', 50, 64, 8, 2.8) + joues(50, 70, 13, 2.6) + bouche('grand', 50, 72, 4) + fc('#FFD447', 14, 70, 2) + fc('#FF8AC1', 86, 72, 2) + fc('#6766F0', 30, 86, 2),
    () => ts('#C9D1DC', 'M50 0v10', 1.5) + c(null, 50, 16, 8, { fill: '#C9D1DC' }) + ts('#fff', 'M44 13h12M43 18h14M50 8v16M46 9v14M54 9v14', .8) + ts('#FFE066', 'M38 20l-6 4M62 20l6 4M50 26v6', 1.6)
      + ombre(26) + ts('var(--fonce)', 'M30 66l-14 -16M70 66l14 -16', 4) + e(null, 14, 46, 5, 7, -30, { fill: '#EC4A46' }) + e(null, 86, 46, 5, 7, 30, { fill: '#34BD67' })
      + c('corps', 50, 68, 24) + f('#FF8AC1', 'M38 48L48 24L60 48Z', { transform: 'rotate(12 49 36)' }) + fc('#FFD447', 53, 23, 3)
      + yeux('etoile', 50, 66, 9, 3) + joues(50, 73, 15, 2.8) + bouche('grand', 50, 76, 4.5)
      + [[16, 30, '#7FD3F7'], [84, 28, '#FF8AC1'], [22, 80, '#B5DF2B'], [80, 84, '#FFD447'], [30, 22, '#6766F0'], [70, 36, '#FF9B3D']].map(([x, y, col]) => r(null, x, y, 4, 2.5, 1, { fill: col, transform: `rotate(${x} ${x} ${y})` })).join(''),
  ],
  // Tourbillon : parle vite, saute d'une idée à l'autre, finit sur une seule action claire.
  tourbillon: [
    () => ombre(16) + c('corps', 50, 70, 17) + t('M50 74a4 4 0 1 1 4 -4a7 7 0 1 1 -8 6', 1.6, 'tf') + yeux('perle', 50, 66, 6, 2.6) + bouche('o', 50, 72, 2.4) + ts('var(--c)', 'M72 60q8 -4 6 4q-2 4 -6 0', 2),
    () => ombre(14) + p('corps', 'M30 58Q30 36 52 36Q72 36 70 56Q68 72 54 76Q60 84 50 90Q52 82 44 78Q30 72 30 58Z') + t('M50 60a4 4 0 1 1 4 -4a7 7 0 1 1 -8 6', 1.6, 'tf')
      + yeux('perle', 50, 52, 7, 2.8) + bouche('sourire', 50, 60, 2.6) + ts('var(--c)', 'M16 44q10 -6 14 2M78 34q8 -2 8 6M80 74q-6 6 -12 0', 2.2),
    () => ombre(10, 94) + e('corps', 50, 32, 26, 8) + e('corps', 50, 46, 21, 7) + e('corps', 52, 59, 16, 6) + e('corps', 50, 71, 11, 5) + e('corps', 52, 81, 7, 4) + e('corps', 50, 89, 4, 3)
      + yeux('perle', 50, 30, 8, 2.8) + bouche('o', 50, 37, 2.4) + feuille(12, 30, 9, -40) + feuille(82, 52, 9, 30) + feuille(20, 70, 8, 160) + ts('var(--c)', 'M8 50q6 -6 10 0M86 22q6 -6 8 2', 2),
    () => ombre(12, 95) + e('corps', 50, 40, 30, 8) + e('corps', 50, 54, 24, 7) + e('corps', 53, 66, 18, 6) + e('corps', 49, 77, 12, 5) + e('corps', 52, 86, 7, 4) + e('corps', 50, 93, 4, 2.5)
      + yeux('intense', 50, 38, 9, 2.8) + bouche('sourire', 50, 46, 3) + c(null, 50, 14, 9, { fill: '#FFE066' }) + r(null, 46, 22, 8, 6, 1.5, { fill: '#9AA1AE' }) + ts('#FFE066', 'M50 0v2M38 6l2 2M62 6l-2 2M34 16h2M64 16h2', 2)
      + f('#EC4A46', 'M80 66h10v-5l8 9l-8 9v-5h-10Z') + feuille(8, 30, 9, -40) + feuille(84, 34, 8, 30) + feuille(12, 74, 8, 160),
  ],
  // Pépite : se vante sans arrêt, mais trouve l'autre précieux aussi.
  pepite: [
    () => ombre(15) + p('corps', 'M36 84L32 72L40 62L56 60L66 68L64 82L52 88Z') + f('#fff', 'M42 66l6 -2l-2 6Z', { opacity: .7 }) + yeux('mi', 50, 74, 6, 2.6) + bouche('sourire', 50, 81, 2.4) + etoile(70, 56, 3.5, '#fff'),
    () => ombre(19) + p('corps', 'M30 86L26 66L38 50L60 48L74 60L72 82L56 92Z') + p('cl', 'M38 50L46 64L60 48Z', { opacity: .8 }) + p('fo', 'M72 82L60 72L74 60Z', { opacity: .6 })
      + yeux('mi', 50, 70, 8, 3) + bouche('sourire', 50, 79, 3) + etoile(80, 44, 4, '#fff') + etoile(20, 54, 3, '#fff'),
    () => ombre(22) + p('corps', 'M26 42L38 28H62L74 42L50 88Z') + p('cl', 'M26 42H74L62 28H38Z') + t('M38 28L44 42L50 28L56 42L62 28M44 42L50 88L56 42', 1.4, 'tf')
      + yeux('mi', 50, 52, 8, 3) + bouche('sourire', 50, 60, 3) + etoile(82, 30, 4.5, '#fff') + etoile(18, 64, 3.5, '#fff') + etoile(78, 72, 3, '#fff')
      + e(null, 16, 36, 7, 9, 0, { fill: '#C9E6FF', stroke: '#D9A520', 'stroke-width': 2.5 }) + ts('#D9A520', 'M16 45v12', 3),
    () => r(null, 18, 76, 64, 14, 7, { fill: '#C0392B' }) + fc('#FFD447', 22, 90, 3) + fc('#FFD447', 78, 90, 3) + ombre(34, 94)
      + p('corps', 'M22 40L36 24H64L78 40L50 82Z') + p('cl', 'M22 40H78L64 24H36Z') + t('M36 24L43 40L50 24L57 40L64 24M43 40L50 82L57 40', 1.4, 'tf')
      + f('#D9A520', 'M34 22l4 -14l6 9l6 -12l6 12l6 -9l4 14Z') + fc('#EC4A46', 50, 15, 2.2) + yeux('mi', 50, 50, 8, 3) + bouche('grand', 50, 58, 3.5)
      + etoile(86, 22, 5, '#fff') + etoile(12, 50, 4, '#fff') + etoile(88, 60, 3, '#fff') + etoile(16, 18, 3, '#FFE066') + ts('#fff', 'M8 30l4 2M88 36l4 -2', 1.5),
  ],
  // Nuage : rêveur, soupire, toujours un peu ailleurs.
  nuage: [
    () => ombre(16) + p('corps', 'M32 80a9 9 0 0 1 4 -17a12 12 0 0 1 22 -4a9 9 0 0 1 10 21Z') + yeux('reveur', 50, 72, 6, 2.4) + bouche('sourire', 50, 78, 2),
    () => ombre(20) + p('corps', 'M26 80a11 11 0 0 1 5 -21a15 15 0 0 1 28 -6a12 12 0 0 1 16 27Z') + yeux('reveur', 50, 68, 8, 2.8) + bouche('o', 51, 75, 2.2)
      + ts('var(--c)', 'M74 54q6 -2 8 -8', 2) + fc('var(--c)', 84, 42, 2.5) + f('#7FD3F7', 'M40 86q-3 5 0 7q3 -2 0 -7Z') + f('#7FD3F7', 'M58 88q-3 5 0 7q3 -2 0 -7Z'),
    () => [['#EC4A46', 34], ['#FF9B3D', 30], ['#FFD447', 26], ['#34BD67', 22], ['#3C8CE7', 18]].map(([col, rr]) => ts(col, `M${50 - rr} 92a${rr} ${rr} 0 0 1 ${rr * 2} 0`, 3.5)).join('')
      + p('corps', 'M18 64a13 13 0 0 1 6 -25a18 18 0 0 1 34 -8a15 15 0 0 1 20 33Z') + yeux('reveur', 48, 48, 9, 3) + bouche('sourire', 48, 56, 2.5) + joues(48, 55, 14, 2.4),
    () => [['#EC4A46', 42], ['#FF9B3D', 38], ['#FFD447', 34], ['#34BD67', 30], ['#3C8CE7', 26], ['#6766F0', 22]].map(([col, rr]) => ts(col, `M${50 - rr} 96a${rr} ${rr} 0 0 1 ${rr * 2} 0`, 3.5)).join('')
      + p('corps', 'M10 70a15 15 0 0 1 8 -29a21 21 0 0 1 40 -10a18 18 0 0 1 28 39Z') + f('#FFE066', 'M70 6a12 12 0 1 0 14 18a9 9 0 1 1 -14 -18Z')
      + yeux('dodo', 46, 52, 10, 3.4) + bouche('sourire', 46, 60, 2.6) + joues(46, 58, 16, 2.6) + etoile(20, 14, 3) + etoile(94, 46, 2.5) + etoile(36, 8, 2) + c(null, 24, 28, 4, { fill: '#fff', opacity: .85 }) + c(null, 16, 20, 2.5, { fill: '#fff', opacity: .7 }),
  ],
  // Lumino : théâtral, annonce tout comme un spectacle.
  lumino: [
    () => ombre(14) + ts('#FFE066', 'M50 46v-6M30 54l-5 -4M70 54l5 -4M26 70h-6M74 70h6', 2.4) + c('corps', 50, 70, 15) + yeux('grand', 50, 68, 6, 2.6) + bouche('o', 50, 76, 2.4),
    () => ombre(18) + ts('#FFE066', 'M50 38v-10M24 50l-7 -6M76 50l7 -6M20 68h-10M80 68h10', 2.6) + c('corps', 50, 66, 20) + f('#EC4A46', 'M50 82l-9 -5v10Z') + f('#EC4A46', 'M50 82l9 -5v10Z') + fc('#B8322F', 50, 82, 2.4)
      + yeux('grand', 50, 62, 8, 2.8) + bouche('grand', 50, 70, 3.5),
    () => f('#FFF6C9', 'M38 0H62L84 92H16Z', { opacity: .35 }) + ombre(24) + ts('var(--fonce)', 'M30 64l-14 -10M70 64l14 -10', 4) + c('corps', 50, 64, 21)
      + r(null, 36, 24, 28, 20, 2, { fill: '#2A2230' }) + r(null, 30, 42, 40, 5, 2.5, { fill: '#2A2230' }) + r(null, 36, 36, 28, 4, 0, { fill: '#EC4A46' }) + f('#EC4A46', 'M50 80l-8 -4v9Z') + f('#EC4A46', 'M50 80l8 -4v9Z')
      + yeux('grand', 50, 60, 8, 2.8) + bouche('grand', 50, 68, 3.8) + etoile(12, 48, 3) + etoile(88, 48, 3),
    () => f('#C0392B', 'M0 0H26Q18 40 26 96H0Z') + f('#C0392B', 'M100 0H74Q82 40 74 96H100Z') + ts('#8E2A20', 'M8 4Q4 50 10 94M18 4Q12 50 18 94M92 4Q96 50 90 94M82 4Q88 50 82 94', 1.6) + r(null, 0, 0, 100, 8, 0, { fill: '#D9A520' })
      + etoile(50, 58, 34, '#FFE066') + ombre(24) + ts('var(--fonce)', 'M32 64l-14 -16M68 64l14 -16', 4) + c('corps', 50, 62, 20) + r(null, 37, 20, 26, 20, 2, { fill: '#2A2230' }) + r(null, 31, 38, 38, 5, 2.5, { fill: '#2A2230' })
      + r(null, 37, 32, 26, 4, 0, { fill: '#D9A520' }) + ts('#2A2230', 'M80 50l-6 40', 3) + fc('#fff', 80, 50, 3) + yeux('etoile', 50, 58, 8, 3) + bouche('grand', 50, 67, 4.5) + f('#EC4A46', 'M50 79l-8 -4v9Z') + f('#EC4A46', 'M50 79l8 -4v9Z'),
  ],
  // Zéphyr : joueur, insaisissable, lance des défis.
  zephyr: [
    () => ombre(12) + p('corps', 'M50 56Q66 56 66 70Q66 84 50 84Q40 84 36 76Q28 80 24 72Q32 74 34 68Q34 56 50 56Z') + yeux('clin', 52, 68, 6, 2.6) + bouche('croc', 52, 76, 2.6) + ts('var(--c)', 'M70 62q8 -2 10 -8', 2),
    () => ombre(14) + p('corps', 'M52 46Q72 46 72 64Q72 82 52 82Q40 82 34 72Q22 78 16 66Q28 70 30 62Q32 46 52 46Z') + f('#FF9B3D', 'M36 66Q52 72 70 64l1 6Q52 78 36 72Z') + f('#FF9B3D', 'M38 70Q24 80 10 76Q22 72 34 66Z')
      + yeux('clin', 54, 58, 7, 2.8) + bouche('croc', 54, 66, 3),
    () => ombre(16, 94) + ts('var(--c)', 'M8 30q10 -8 18 0q-8 6 -14 0M76 14q8 -6 14 2', 2.2) + p('corps', 'M54 30Q78 30 78 52Q78 74 54 74Q40 74 32 62Q14 70 6 54Q22 60 26 50Q30 30 54 30Z')
      + f('#FF9B3D', 'M34 56Q54 64 78 54l1 7Q54 72 34 64Z') + f('#FF9B3D', 'M36 62Q18 78 0 90Q14 74 32 56Z') + feuille(70, 82, 8, 20) + feuille(84, 74, 7, -30)
      + yeux('clin', 56, 46, 8, 3) + bouche('croc', 56, 55, 3.2),
    () => ombre(18, 96) + ts('#C9D1DC', 'M80 22Q60 50 64 70', 1.2) + f('#FF5FA2', 'M80 4L92 16L80 28L68 16Z') + ts('#FFD447', 'M80 28q-4 6 0 10q4 4 0 8', 1.6)
      + ts('var(--c)', 'M4 20q10 -10 20 0q-10 8 -16 0M2 60q8 -6 14 0', 2.4) + p('corps', 'M52 30Q78 30 78 54Q78 78 52 78Q36 78 28 64Q8 74 0 54Q18 62 22 50Q26 30 52 30Z')
      + ts('var(--fonce)', 'M40 30q2 -14 14 -16M52 30q6 -12 18 -10', 2.4) + f('#FF9B3D', 'M30 58Q54 66 78 56l1 7Q54 74 30 66Z') + f('#FF9B3D', 'M32 64Q20 84 6 96Q16 78 28 58Z')
      + yeux('clin', 54, 48, 8, 3) + bouche('croc', 54, 57, 3.6) + feuille(80, 84, 8, 20) + feuille(90, 72, 7, -30) + feuille(12, 34, 7, 60),
  ],
  // Moufle : câline, réclame de l'attention, console avant de conseiller.
  moufle: [
    () => ombre(16) + f('var(--c)', 'M36 66L34 50L46 60Z', { stroke: 'var(--fonce)', 'stroke-width': 2 }) + f('var(--c)', 'M64 66L66 50L54 60Z', { stroke: 'var(--fonce)', 'stroke-width': 2 })
      + c('corps', 50, 72, 16) + yeux('perle', 50, 70, 6, 2.6) + bouche('chat', 50, 77, 2.2) + joues(50, 76, 10, 2.2),
    () => ombre(19) + f('var(--c)', 'M32 60L30 38L46 52Z', { stroke: 'var(--fonce)', 'stroke-width': 2 }) + f('var(--c)', 'M68 60L70 38L54 52Z', { stroke: 'var(--fonce)', 'stroke-width': 2 }) + f('#FF7FA8', 'M34 52l-1 -8l6 5Z') + f('#FF7FA8', 'M66 52l1 -8l-6 5Z')
      + c('corps', 50, 68, 20) + yeux('perle', 50, 65, 7, 2.8) + bouche('chat', 50, 73, 2.6) + joues(50, 72, 12, 2.4) + t('M26 70h10M26 75l10 -2M74 70h-10M74 75l-10 -2', 1.2) + f('#FF5FA2', 'M78 44c-4 -6 -12 0 0 8c12 -8 4 -14 0 -8Z'),
    () => ombre(24) + ts('var(--c)', 'M70 84Q90 84 86 64Q84 56 78 60', 6) + e('corps', 50, 72, 20, 18) + f('var(--c)', 'M32 46L30 24L46 38Z', { stroke: 'var(--fonce)', 'stroke-width': 2 }) + f('var(--c)', 'M68 46L70 24L54 38Z', { stroke: 'var(--fonce)', 'stroke-width': 2 })
      + c('corps', 50, 52, 19) + f('#FF7FA8', 'M34 38l-1 -8l6 5Z') + f('#FF7FA8', 'M66 38l1 -8l-6 5Z') + f('#7FD3F7', 'M30 64Q50 74 70 64l-1 6Q50 80 31 70Z') + f('#7FD3F7', 'M60 70l4 16l6 -2l-4 -15Z')
      + yeux('perle', 50, 50, 7, 2.8) + bouche('chat', 50, 58, 2.6) + joues(50, 57, 12, 2.4) + f('#FF5FA2', 'M82 30c-4 -6 -12 0 0 8c12 -8 4 -14 0 -8Z'),
    () => ombre(30) + ts('var(--c)', 'M72 86Q96 86 90 62Q86 52 80 58', 8) + e('corps', 50, 72, 24, 20) + e('cl', 50, 76, 13, 12) + e(null, 26, 80, 8, 7, 0, { fill: '#EC4A46' }) + e(null, 74, 80, 8, 7, 0, { fill: '#EC4A46' })
      + c('corps', 50, 48, 21) + f('#6766F0', 'M28 44Q28 20 50 20Q72 20 72 44Z') + r(null, 26, 40, 48, 7, 3.5, { fill: '#8E8DF5' }) + fc('#fff', 50, 17, 5)
      + f('#EC4A46', 'M28 62Q50 72 72 62l-1 7Q50 79 29 69Z') + f('#EC4A46', 'M62 68l4 18l7 -2l-5 -17Z') + ts('#fff', 'M34 64l2 4M44 67l1 4M56 67l-1 4M66 64l-2 4', 1.4)
      + yeux('joie', 50, 50, 8, 2.8) + bouche('chat', 50, 57, 2.8) + joues(50, 56, 13, 2.6) + c(null, 14, 86, 7, { fill: '#FF9ED1' }) + ts('#fff', 'M9 84q5 4 10 0M10 89q4 -4 9 0', 1.2) + ts('#FF9ED1', 'M20 86q8 4 6 -4', 1.4)
      + f('#FF5FA2', 'M86 26c-4 -6 -12 0 0 8c12 -8 4 -14 0 -8Z') + f('#FF5FA2', 'M14 30c-3 -4 -9 0 0 6c9 -6 3 -10 0 -6Z'),
  ],
  // Bulle : rit de ses propres blagues, perd parfois le fil.
  bulle: [
    () => ombre(15) + c('cl', 50, 72, 16, { opacity: .85 }) + c(null, 50, 72, 16, { fill: 'none', stroke: 'var(--c)', 'stroke-width': 2.5 }) + e('bl', 43, 64, 4, 2.4, -30) + yeux('joie', 50, 72, 6, 2.4) + bouche('sourire', 50, 78, 2.4) + c('cl', 72, 56, 3),
    () => ombre(18) + c('cl', 50, 66, 20, { opacity: .85 }) + c(null, 50, 66, 20, { fill: 'none', stroke: 'var(--c)', 'stroke-width': 2.5 }) + e('bl', 41, 56, 5, 3, -30) + yeux('joie', 50, 64, 7, 2.6)
      + bouche('grand', 50, 71, 4) + c('cl', 76, 46, 4) + c('cl', 22, 52, 3) + c('cl', 80, 30, 2.5) + c(null, 76, 46, 4, { fill: 'none', stroke: 'var(--c)', 'stroke-width': 1.5 }),
    () => ombre(22) + c('cl', 50, 62, 24, { opacity: .85 }) + c(null, 50, 62, 24, { fill: 'none', stroke: 'var(--c)', 'stroke-width': 2.5 }) + e('bl', 39, 50, 6, 3.4, -30) + c('cl', 38, 34, 5) + c('cl', 50, 30, 6) + c('cl', 62, 34, 5)
      + yeux('joie', 50, 58, 8, 2.8) + fc('#EC4A46', 50, 65, 4) + bouche('grand', 50, 70, 4.5) + f('#7FD3F7', 'M34 64q-4 6 0 8q4 -2 0 -8Z') + f('#7FD3F7', 'M66 64q-4 6 0 8q4 -2 0 -8Z') + c('cl', 84, 50, 3) + c('cl', 14, 74, 3),
    () => ombre(26) + c('cl', 46, 60, 26, { opacity: .85 }) + c(null, 46, 60, 26, { fill: 'none', stroke: 'var(--c)', 'stroke-width': 2.5 }) + e('bl', 34, 46, 7, 4, -30) + c('cl', 34, 30, 5) + c('cl', 46, 26, 6) + c('cl', 58, 30, 5)
      + yeux('joie', 46, 56, 8, 2.8) + fc('#EC4A46', 46, 63, 4.5) + bouche('grand', 46, 69, 5) + ts('#D9A520', 'M70 76l14 -16', 3) + c(null, 88, 54, 7, { fill: 'none', stroke: '#D9A520', 'stroke-width': 2.5 })
      + [[90, 36, 5], [80, 22, 4], [94, 14, 3], [70, 10, 3.5], [14, 30, 4], [8, 52, 3], [16, 84, 3]].map(([x, y, rr]) => c('cl', x, y, rr, { opacity: .8 }) + c(null, x, y, rr, { fill: 'none', stroke: 'var(--c)', 'stroke-width': 1.4 })).join(''),
  ],
  // Pistache : découpe tout en petites bouchées.
  pistache: [
    () => ombre(16) + e(null, 50, 74, 16, 13, 0, { fill: '#E6D3A8', stroke: '#C8AE7A', 'stroke-width': 2 }) + e('corps', 50, 70, 12, 11) + yeux('perle', 50, 69, 5, 2.4) + bouche('sourire', 50, 75, 2),
    () => ombre(19) + f('#E6D3A8', 'M28 72Q30 92 50 90Q70 92 72 72Z', { stroke: '#C8AE7A', 'stroke-width': 2 }) + f('#E6D3A8', 'M30 56Q24 40 40 36Q46 46 40 58Z', { stroke: '#C8AE7A', 'stroke-width': 2 })
      + e('corps', 50, 68, 17, 16) + yeux('perle', 50, 65, 6, 2.6) + bouche('sourire', 50, 72, 2.4) + ts('#C9D1DC', 'M74 84V56M71 56v6M74 56v6M77 56v6', 2),
    () => ombre(24) + e(null, 50, 88, 28, 5, 0, { fill: '#fff', stroke: '#C9D1DC', 'stroke-width': 2 }) + [36, 44, 52, 60].map((x, i) => r('corps', x, 82, 6, 5, 1.5)).join('')
      + e('corps', 50, 56, 20, 22) + f('#E6D3A8', 'M30 46Q30 26 50 26Q70 26 70 46Q50 38 30 46Z', { stroke: '#C8AE7A', 'stroke-width': 2 }) + yeux('perle', 50, 54, 7, 2.8) + bouche('sourire', 50, 62, 2.6)
      + ts('#C9D1DC', 'M22 80V52M19 52v6M22 52v6M25 52v6', 2.2) + ts('#C9D1DC', 'M78 80V52', 2.5) + f('#C9D1DC', 'M78 52q6 6 0 16Z'),
    () => ombre(28) + e('corps', 50, 62, 22, 24) + f('#E6D3A8', 'M26 50Q26 18 50 18Q74 18 74 50Q50 40 26 50Z', { stroke: '#C8AE7A', 'stroke-width': 2 }) + ts('#C8AE7A', 'M50 20v20', 2) + f('#EC4A46', 'M50 18q4 -10 12 -10q-6 4 -8 12Z')
      + yeux('fache', 50, 58, 7, 2.8) + bouche('sourire', 50, 67, 2.8) + ts('#C9D1DC', 'M84 92V18', 3) + ts('#C9D1DC', 'M78 18v12q0 4 6 4q6 0 6 -4v-12M84 18v14', 2.4)
      + c(null, 20, 70, 15, { fill: '#fff', stroke: '#C9D1DC', 'stroke-width': 2.5 }) + [[16, 66], [24, 66], [16, 74], [24, 74], [20, 70]].map(([x, y]) => r('corps', x - 2.5, y - 2, 5, 4, 1.2)).join(''),
  ],
  // Gribouille : distrait, propose toujours de dessiner ou de faire un schéma.
  gribouille: [
    () => ombre(16) + e('corps', 50, 72, 17, 15) + t('M40 76q4 -6 8 0t8 0', 1.6, 'tf') + yeux('perle', 50, 68, 6, 2.6) + bouche('sourire', 50, 75, 2.2) + crayon(72, 88, 14, -70, '#EC4A46'),
    () => ombre(19) + e('corps', 50, 68, 21, 19) + fc('#FF5FA2', 36, 74, 4) + fc('#3C8CE7', 62, 80, 3.5) + fc('#FFD447', 58, 56, 3) + yeux('perle', 50, 64, 7, 2.8) + bouche('sourire', 50, 72, 2.6)
      + crayon(70, 80, 16, -60, '#34BD67') + ts('#FF5FA2', 'M14 84q4 -8 8 0t8 0', 2) + ts('#3C8CE7', 'M80 40l4 4l-4 4l4 4', 2),
    () => ombre(23) + e('corps', 48, 64, 23, 22) + fc('#FF5FA2', 34, 72, 4) + fc('#3C8CE7', 60, 80, 3.5) + f('#EC4A46', 'M26 46Q30 30 50 32Q70 34 70 46Q48 40 26 46Z') + fc('#EC4A46', 52, 30, 3)
      + yeux('perle', 48, 58, 7, 2.8) + bouche('sourire', 48, 67, 2.8) + f('#E6D3A8', 'M70 66q16 -10 22 2q4 10 -8 12q-4 -6 -8 -2q-8 2 -6 -12Z') + fc('#EC4A46', 78, 66, 2.5) + fc('#3C8CE7', 85, 68, 2.5) + fc('#FFD447', 86, 75, 2.5)
      + ts('#8B6A3E', 'M20 84l14 -22', 2.5) + f('#FF5FA2', 'M34 62l3 -6l2 2Z'),
    () => ts('#8B6A3E', 'M58 96L68 30M90 96L80 30M74 30V96', 3) + r(null, 58, 20, 36, 30, 2, { fill: '#fff', stroke: '#C8AE7A', 'stroke-width': 2 }) + ts('#FF5FA2', 'M62 40q6 -14 12 -2t12 -6', 2.4) + ts('#3C8CE7', 'M62 46q8 -6 14 0t12 -2', 2) + fc('#FFD447', 82, 28, 4)
      + ombre(22, 94) + e('corps', 34, 66, 22, 22) + fc('#FF5FA2', 22, 74, 4) + fc('#34BD67', 44, 82, 3.5) + f('#EC4A46', 'M12 48Q16 32 36 34Q56 36 56 48Q34 42 12 48Z') + fc('#EC4A46', 38, 32, 3)
      + yeux('perle', 34, 60, 7, 2.8) + bouche('grand', 34, 69, 3.5) + ts('#8B6A3E', 'M50 80l10 -24', 2.5) + f('#3C8CE7', 'M60 56l3 -6l2 3Z')
      + fc('#FF5FA2', 10, 20, 3) + fc('#3C8CE7', 22, 12, 2.5) + fc('#FFD447', 36, 18, 3) + fc('#34BD67', 8, 88, 3),
  ],
  // Noisette : prévoyante, pense toujours à demain, parle de réserves.
  noisette: [
    () => ombre(15) + e('corps', 50, 74, 14, 15) + p('fo', 'M34 66Q34 54 50 54Q66 54 66 66Z') + t('M38 62l4 -6M46 60l3 -6M54 60l3 -5M60 63l3 -5', 1.2, 'cl') + ts('#6B4428', 'M50 54v-5', 2.4) + yeux('perle', 50, 74, 5, 2.4) + bouche('sourire', 50, 80, 2),
    () => ombre(18) + p('fo', 'M62 86Q90 90 86 62Q84 46 70 50Q80 58 74 70Q70 80 58 80Z') + c('corps', 36, 48, 6) + c('corps', 64, 48, 6) + e('corps', 50, 68, 19, 19) + e('cl', 50, 74, 10, 10)
      + yeux('perle', 50, 63, 7, 2.8) + bouche('chat', 50, 70, 2.4) + f('#6B4428', 'M44 72h12l-6 3Z'),
    () => ombre(22) + p('fo', 'M58 90Q100 94 94 52Q90 24 68 32Q86 44 80 62Q74 80 56 80Z') + ts('var(--c)', 'M72 76Q86 70 86 54', 2) + c('corps', 34, 40, 6) + c('corps', 62, 40, 6) + e('corps', 48, 64, 21, 23)
      + e('cl', 48, 70, 11, 13) + e('cl', 38, 60, 5, 4) + e('cl', 58, 60, 5, 4) + yeux('perle', 48, 54, 7, 2.8) + bouche('chat', 48, 61, 2.4)
      + e(null, 66, 76, 6, 7, 0, { fill: '#C08457' }) + p(null, 'M59 72Q59 66 66 66Q73 66 73 72Z', { fill: '#6B4428' }) + c('corps', 62, 78, 3.5),
    () => ombre(28) + p('fo', 'M56 92Q102 96 96 48Q92 16 66 28Q88 40 82 62Q76 82 54 82Z') + r(null, 54, 40, 22, 32, 6, { fill: '#5FBF4A' }) + [[60, 38], [68, 36], [64, 30]].map(([x, y]) => e(null, x, y, 4, 5, 0, { fill: '#C08457' }) + p(null, `M${x - 4} ${y - 2}Q${x} ${y - 8} ${x + 4} ${y - 2}Z`, { fill: '#6B4428' })).join('')
      + c('corps', 32, 34, 6) + c('corps', 58, 34, 6) + e('corps', 44, 60, 22, 25) + e('cl', 44, 66, 12, 14) + yeux('perle', 44, 50, 7, 2.8) + bouche('sourire', 44, 58, 2.6)
      + [[16, 86], [24, 88], [20, 80], [86, 90]].map(([x, y]) => e(null, x, y, 3.5, 4, 0, { fill: '#C08457' }) + p(null, `M${x - 3.5} ${y - 1.5}Q${x} ${y - 6} ${x + 3.5} ${y - 1.5}Z`, { fill: '#6B4428' })).join(''),
  ],
  // Brume : timide, chuchote, s'excuse de déranger.
  brume: [
    () => ombre(13) + p('cl', 'M36 86V70Q36 56 50 56Q64 56 64 70V86l-5 -4l-5 4l-4 -4l-4 4l-5 -4Z', { opacity: .9 }) + yeux('timide', 50, 70, 5, 2.2) + bouche('o', 50, 77, 1.6),
    () => ombre(16) + p('cl', 'M30 88V64Q30 44 50 44Q70 44 70 64V88l-6 -5l-6 5l-5 -5l-5 5l-6 -5Z', { opacity: .9 }) + yeux('timide', 50, 62, 6, 2.4) + bouche('o', 50, 71, 1.8)
      + r(null, 72, 72, 6, 12, 1.5, { fill: '#F3E9D2' }) + f('#FFB13D', 'M75 72q-4 -6 0 -10q4 4 0 10Z') + e('cl', 68, 74, 5, 4),
    () => ombre(20) + p('cl', 'M24 90V58Q24 32 50 32Q76 32 76 58V90l-7 -6l-6 6l-7 -6l-6 6l-6 -6l-6 6Z', { opacity: .9 }) + p('fo', 'M24 58Q24 28 50 28Q76 28 76 58Q66 40 50 40Q34 40 24 58Z')
      + yeux('timide', 50, 54, 7, 2.6) + e('cl', 44, 66, 5, 4) + e('cl', 56, 66, 5, 4) + ts('#9AA1AE', 'M84 50v8', 1.5) + r(null, 78, 58, 12, 16, 3, { fill: '#5A6170' }) + r(null, 80, 60, 8, 12, 2, { fill: '#FFD447' }),
    () => c(null, 74, 64, 18, { fill: '#FFD447', opacity: .18 }) + ombre(22, 94) + ts('var(--cl, #fff)', 'M6 82q10 -6 20 0t20 0M54 92q10 -6 20 0t20 0', 2) + p('cl', 'M20 92V54Q20 20 50 20Q80 20 80 54V92l-8 -6l-7 6l-8 -6l-7 6l-7 -6l-7 6l-8 -6Z', { opacity: .9 })
      + p('fo', 'M18 56Q18 14 50 14Q82 14 82 56Q70 32 50 32Q30 32 18 56Z') + yeux('timide', 50, 48, 8, 2.8) + bouche('sourire', 50, 58, 2)
      + ts('#9AA1AE', 'M74 44v8', 1.5) + r(null, 66, 52, 16, 22, 4, { fill: '#5A6170' }) + r(null, 69, 55, 10, 16, 2, { fill: '#FFD447' }) + f('#FF9B3D', 'M74 68q-3 -6 0 -10q3 4 0 10Z')
      + etoile(16, 12, 2.5, '#fff') + etoile(90, 20, 2, '#fff'),
  ],
  // Corniche : fonce tête baissée, attaque le plus dur d'abord.
  corniche: [
    () => ombre(16) + c('corps', 50, 72, 16) + f('#F3E9D2', 'M40 58l-2 -6l6 3Z') + f('#F3E9D2', 'M60 58l2 -6l-6 3Z') + yeux('fache', 50, 70, 6, 2.6) + bouche('ligne', 50, 78, 2.4),
    () => ombre(19) + c('corps', 50, 68, 20) + f('#F3E9D2', 'M36 52Q26 42 30 30Q36 40 42 48Z') + f('#F3E9D2', 'M64 52Q74 42 70 30Q64 40 58 48Z') + e('cl', 50, 76, 9, 6)
      + c('fo', 47, 76, 1.4) + c('fo', 53, 76, 1.4) + yeux('fache', 50, 64, 7, 2.8) + c(null, 26, 80, 4, { fill: '#C9D1DC', opacity: .8 }) + c(null, 74, 80, 4, { fill: '#C9D1DC', opacity: .8 }),
    () => c(null, 12, 80, 7, { fill: '#C8AE7A', opacity: .6 }) + c(null, 22, 86, 5, { fill: '#C8AE7A', opacity: .5 }) + ombre(24) + ts('var(--fonce)', 'M40 80l-6 10M58 80l4 10', 6)
      + e('corps', 52, 64, 24, 20, -12) + f('#F3E9D2', 'M64 52Q86 40 92 22Q80 34 66 44Z') + f('#F3E9D2', 'M56 48Q66 28 62 14Q54 28 52 44Z') + e('cl', 68, 72, 9, 6, -12)
      + yeux('fache', 58, 60, 6, 2.8) + ts('#fff', 'M10 52h12M6 60h14M12 68h10', 2),
    () => c(null, 10, 82, 8, { fill: '#FF9B3D', opacity: .6 }) + c(null, 20, 88, 6, { fill: '#FFD447', opacity: .6 }) + ombre(28) + ts('var(--fonce)', 'M36 82l-6 10M62 82l4 10', 7)
      + e('corps', 50, 64, 28, 22, -10) + r(null, 34, 58, 34, 16, 4, { fill: '#9AA1AE', transform: 'rotate(-10 51 66)' }) + fc('#C9D1DC', 40, 64, 2) + fc('#C9D1DC', 60, 62, 2)
      + f('#9AA1AE', 'M44 30Q56 22 72 30L76 46H40Z') + f('#F3E9D2', 'M70 34Q96 22 98 2Q86 18 70 26Z') + f('#F3E9D2', 'M46 32Q24 18 24 0Q36 18 48 26Z')
      + e('cl', 72, 70, 9, 6, -10) + c(null, 74, 76, 4, { fill: 'none', stroke: '#D9A520', 'stroke-width': 2 }) + yeux('intense', 58, 54, 7, 2.6) + ts('#fff', 'M4 48h12M2 58h14', 2.2),
  ],
  // Grelot : parle en rythme, compte les temps, adore minuter.
  grelot: [
    () => ombre(15) + p('corps', 'M36 84Q36 58 50 56Q64 58 64 84Z') + r('corps', 32, 82, 36, 5, 2.5) + fc('var(--fonce)', 50, 90, 3) + ts('var(--fonce)', 'M50 56v-4', 2.4)
      + yeux('perle', 50, 70, 5, 2.4) + bouche('sourire', 50, 76, 2) + note(74, 62, .7),
    () => ombre(18) + p('corps', 'M30 84Q30 50 50 46Q70 50 70 84Z') + r('corps', 26, 82, 48, 6, 3) + fc('var(--fonce)', 50, 92, 3.5) + f('#EC4A46', 'M50 46l-12 -6v12Z') + f('#EC4A46', 'M50 46l12 -6v12Z') + fc('#B8322F', 50, 46, 3)
      + yeux('perle', 50, 66, 7, 2.8) + bouche('sourire', 50, 74, 2.4) + note(80, 50, .8) + note(18, 60, .6),
    () => e(null, 76, 82, 14, 6, 0, { fill: '#EC4A46' }) + r(null, 62, 82, 28, 10, 0, { fill: '#EC4A46' }) + e(null, 76, 82, 14, 5, 0, { fill: '#F4F1FF' }) + ombre(18, 94)
      + p('corps', 'M22 80Q22 40 44 36Q66 40 66 80Z') + r('corps', 18, 78, 52, 6, 3) + fc('var(--fonce)', 44, 88, 3.5) + yeux('perle', 44, 58, 7, 2.8) + bouche('grand', 44, 66, 3)
      + ts('#C08457', 'M62 60l14 14M70 56l10 16', 2.4) + fc('#F3E9D2', 62, 60, 2.5) + fc('#F3E9D2', 70, 56, 2.5) + note(16, 30, .7) + note(84, 30, .8),
    () => ts('#9AA1AE', 'M84 30V70', 2) + e(null, 84, 30, 14, 3, -8, { fill: '#FFD447' }) + r(null, 66, 74, 30, 18, 0, { fill: '#EC4A46' }) + e(null, 81, 74, 15, 5, 0, { fill: '#F4F1FF' }) + ts('#fff', 'M66 80l30 10M96 80l-30 10', 1.4) + ombre(20, 96)
      + p('corps', 'M16 84Q16 40 40 36Q64 40 64 84Z') + r('corps', 12, 82, 56, 6, 3) + fc('var(--fonce)', 40, 92, 3.5) + f('#EC4A46', 'M40 36l-12 -6v12Z') + f('#EC4A46', 'M40 36l12 -6v12Z') + fc('#B8322F', 40, 36, 3)
      + yeux('joie', 40, 58, 7, 2.8) + bouche('grand', 40, 66, 3.5) + ts('#2A2230', 'M16 70l-10 -24', 2) + fc('#fff', 6, 46, 2) + note(12, 30, .7) + note(64, 22, .8) + note(56, 50, .6),
  ],
  // Frimas : calme glacial, garde la tête froide, frileux.
  frimas: [
    () => ombre(16) + c('cl', 50, 72, 16) + c(null, 50, 72, 16, { fill: 'none', stroke: 'var(--c)', 'stroke-width': 2 }) + ts('#fff', 'M50 50v12M44 53l12 6M44 59l12 -6', 1.8) + yeux('perle', 50, 70, 6, 2.4) + bouche('ligne', 50, 78, 2),
    () => ombre(19) + c('cl', 50, 66, 20) + c(null, 50, 66, 20, { fill: 'none', stroke: 'var(--c)', 'stroke-width': 2 }) + ts('#FF5FA2', 'M30 62Q30 42 50 42Q70 42 70 62', 2.5) + c(null, 30, 64, 6, { fill: '#FF8AC1' }) + c(null, 70, 64, 6, { fill: '#FF8AC1' })
      + f('#EC4A46', 'M32 76Q50 84 68 76l-1 6Q50 90 33 82Z') + f('#EC4A46', 'M58 82l3 12l6 -2l-3 -11Z') + yeux('perle', 50, 64, 7, 2.6) + bouche('ligne', 50, 72, 2.2),
    () => ombre(22) + c('cl', 50, 74, 20) + c(null, 50, 74, 20, { fill: 'none', stroke: 'var(--c)', 'stroke-width': 2 }) + c('cl', 50, 44, 15) + c(null, 50, 44, 15, { fill: 'none', stroke: 'var(--c)', 'stroke-width': 2 })
      + f('#3C8CE7', 'M36 38Q36 22 50 22Q64 22 64 38Z') + r(null, 34, 35, 32, 5, 2.5, { fill: '#7FD3F7' }) + fc('#fff', 50, 20, 4) + f('#EC4A46', 'M34 56Q50 62 66 56l-1 5Q50 68 35 61Z')
      + ts('#8B6A3E', 'M32 70L14 58M68 70L86 58', 2.5) + yeux('perle', 50, 44, 6, 2.4) + bouche('ligne', 50, 51, 2.2) + fc('#2A2230', 50, 72, 1.6) + fc('#2A2230', 50, 80, 1.6),
    () => c(null, 50, 54, 36, { fill: 'var(--c)', opacity: .15 }) + ombre(22) + p('cl', 'M50 14L74 40L64 84H36L26 40Z') + p(null, 'M50 14L74 40L64 84H36L26 40Z', { fill: 'none', stroke: 'var(--c)', 'stroke-width': 2.5 })
      + t('M50 14V84M26 40H74M36 84L50 40L64 84', 1.2, 'tf') + f('#fff', 'M38 18l-4 -12l8 8Z') + f('#fff', 'M62 18l4 -12l-8 8Z') + f('#fff', 'M50 10l-3 -10h6Z')
      + f('#EC4A46', 'M30 62Q50 70 70 62l-1 6Q50 76 31 68Z') + yeux('perle', 50, 48, 7, 2.6) + bouche('ligne', 50, 56, 2.4) + e(null, 26, 74, 6, 7, 0, { fill: '#7FD3F7' }) + e(null, 74, 74, 6, 7, 0, { fill: '#7FD3F7' })
      + ts('#fff', 'M12 20v12M7 23l10 6M7 29l10 -6M88 60v12M83 63l10 6M83 69l10 -6', 1.6),
  ],
  // Vortex : intense, ramène tout à une seule chose à la fois.
  vortex: [
    () => ombre(15) + c('corps', 50, 72, 16) + t('M50 72a3 3 0 1 1 3 -3a6 6 0 1 1 -7 5a9 9 0 1 1 13 -6', 1.6, 'tf') + yeux('intense', 50, 68, 6, 2.2) + bouche('ligne', 50, 78, 2),
    () => ombre(18) + e(null, 50, 66, 32, 8, -15, { fill: 'none', stroke: 'var(--fonce)', 'stroke-width': 3 }) + c('corps', 50, 66, 19) + p(null, 'M18 74A32 8 -15 0 0 82 58', { fill: 'none', stroke: 'var(--c)', 'stroke-width': 3, transform: 'rotate(0)' })
      + fc('#FFD447', 80, 56, 4) + yeux('intense', 50, 62, 7, 2.6) + bouche('ligne', 50, 72, 2.4),
    () => ombre(22) + c(null, 50, 58, 34, { fill: 'none', stroke: 'var(--c)', 'stroke-width': 2, opacity: .4 }) + c(null, 50, 58, 28, { fill: 'none', stroke: 'var(--c)', 'stroke-width': 2.5, opacity: .6 })
      + c('corps', 50, 58, 22) + c(null, 50, 68, 8, { fill: '#2A2230' }) + t('M50 68a2.5 2.5 0 1 1 2.5 -2.5a5 5 0 1 1 -6 4', 1.2, 'tb') + yeux('intense', 50, 52, 8, 2.6),
    () => [0, 90, 180, 270].map(a => p('corps', 'M50 50Q78 30 92 50Q74 40 56 54Z', { transform: `rotate(${a} 50 50)` })).join('') + c('corps', 50, 50, 20) + c(null, 50, 50, 11, { fill: '#2A2230' })
      + c(null, 50, 50, 6, { fill: 'none', stroke: '#FFD447', 'stroke-width': 1.6 }) + fc('#FFD447', 50, 50, 1.8) + yeux('intense', 50, 42, 8, 2.6) + bouche('ligne', 50, 62, 3)
      + etoile(14, 14, 3, '#fff') + etoile(88, 86, 3, '#fff') + etoile(84, 12, 2, '#fff') + etoile(12, 84, 2, '#fff'),
  ],
  // Sylphe : sereine, posée, parle de souffle et de rythme.
  sylphe: [
    () => ombre(12) + p('corps', 'M50 58Q64 70 60 82Q56 90 50 90Q44 90 40 82Q36 70 50 58Z') + yeux('dodo', 50, 78, 4, 2.2) + bouche('sourire', 50, 84, 1.6) + ts('var(--c)', 'M62 60q6 -4 10 0q-4 4 0 8', 1.8),
    () => ombre(13) + g('aile', e(null, 34, 64, 10, 16, -25, { fill: '#fff', opacity: .5, stroke: 'var(--c)', 'stroke-width': 1.5 })) + g('aile droite', e(null, 66, 64, 10, 16, 25, { fill: '#fff', opacity: .5, stroke: 'var(--c)', 'stroke-width': 1.5 }))
      + p('corps', 'M50 50Q68 66 62 80Q58 90 50 90Q42 90 38 80Q32 66 50 50Z') + yeux('dodo', 50, 72, 5, 2.4) + bouche('sourire', 50, 79, 1.8),
    () => ombre(14, 95) + ts('var(--c)', 'M12 40q8 -6 14 0t14 0M60 26q8 -6 14 0t14 0', 1.8) + g('aile', e(null, 30, 48, 12, 20, -25, { fill: '#fff', opacity: .5, stroke: 'var(--c)', 'stroke-width': 1.5 }))
      + g('aile droite', e(null, 70, 48, 12, 20, 25, { fill: '#fff', opacity: .5, stroke: 'var(--c)', 'stroke-width': 1.5 })) + e('corps', 50, 78, 22, 7) + p('corps', 'M50 40Q66 54 62 68Q58 78 50 78Q42 78 38 68Q34 54 50 40Z')
      + c('corps', 50, 36, 12) + ts('var(--fonce)', 'M38 64l-8 6M62 64l8 6', 3) + yeux('dodo', 50, 36, 5, 2.4) + bouche('sourire', 50, 42, 1.8),
    () => c(null, 50, 20, 14, { fill: 'none', stroke: '#FFE066', 'stroke-width': 2.5, opacity: .9 }) + [-50, -25, 0, 25, 50].map(a => p(null, 'M50 92Q40 76 50 66Q60 76 50 92Z', { fill: '#FF9ED1', stroke: '#FF5FA2', 'stroke-width': 1.2, transform: `rotate(${a} 50 92)` })).join('')
      + g('aile', e(null, 26, 44, 15, 24, -25, { fill: '#fff', opacity: .5, stroke: 'var(--c)', 'stroke-width': 1.5 })) + g('aile droite', e(null, 74, 44, 15, 24, 25, { fill: '#fff', opacity: .5, stroke: 'var(--c)', 'stroke-width': 1.5 }))
      + ts('var(--c)', 'M40 26Q20 30 10 50M60 26Q80 30 90 50', 2) + e('corps', 50, 72, 20, 6) + p('corps', 'M50 36Q64 50 60 62Q56 72 50 72Q44 72 40 62Q36 50 50 36Z') + c('corps', 50, 32, 11)
      + yeux('dodo', 50, 32, 5, 2.4) + bouche('sourire', 50, 38, 1.8) + joues(50, 37, 7, 1.8),
  ],
  // Phénix : a tout vécu, rappelle qu'on se relève d'un échec.
  phenix: [
    () => e(null, 50, 88, 22, 6, 0, { fill: '#5A6170' }) + fc('#7B8190', 36, 86, 4) + fc('#7B8190', 62, 87, 5) + f('#FF9B3D', 'M50 52Q38 66 42 80H58Q62 66 50 52Z') + f('#FFD447', 'M50 64Q44 72 46 80H54Q56 72 50 64Z')
      + c('corps', 50, 78, 10) + yeux('perle', 50, 77, 4, 2) + bouche('bec', 50, 81, 2) + fc('#FFB13D', 30, 70, 1.2) + fc('#FFB13D', 70, 64, 1.4),
    () => ombre(17) + g('aile', e('fo', 32, 74, 8, 5, 30)) + g('aile droite', e('fo', 68, 74, 8, 5, -30)) + c('corps', 50, 70, 18) + f('#FFD447', 'M44 54Q40 40 48 34Q48 44 52 50Q54 40 60 38Q58 48 56 54Z')
      + yeux('perle', 50, 68, 6, 2.6) + bouche('bec', 50, 73, 3),
    () => ombre(22) + f('#FF6A3D', 'M58 72Q74 90 92 84Q78 80 70 68Z') + g('aile', f('#FF6A3D', 'M36 56Q12 30 6 50Q16 52 14 62Q24 58 36 68Z') + f('#FFD447', 'M34 60Q18 44 14 52Q22 54 20 60Z'))
      + g('aile droite', f('#FF6A3D', 'M64 56Q88 30 94 50Q84 52 86 62Q76 58 64 68Z') + f('#FFD447', 'M66 60Q82 44 86 52Q78 54 80 60Z'))
      + e('corps', 50, 62, 17, 20) + e('cl', 50, 70, 9, 10) + f('#FFD447', 'M42 42Q36 24 46 18Q46 30 50 38Q54 22 62 20Q58 34 56 42Z') + yeux('perle', 50, 56, 6, 2.6) + bouche('bec', 50, 61, 3.4),
    () => ombre(20, 96) + f('#FF6A3D', 'M52 70Q48 96 30 98Q42 90 44 72Z') + f('#FFD447', 'M54 72Q62 98 82 96Q66 88 60 70Z') + f('#FF9B3D', 'M50 72Q50 98 50 100Q56 90 54 72Z')
      + g('aile', f('#FF6A3D', 'M38 50Q0 0 0 46Q10 44 6 56Q16 52 14 64Q26 56 38 64Z') + f('#FFD447', 'M36 54Q12 22 8 44Q16 44 14 52Q24 50 36 60Z'))
      + g('aile droite', f('#FF6A3D', 'M62 50Q100 0 100 46Q90 44 94 56Q84 52 86 64Q74 56 62 64Z') + f('#FFD447', 'M64 54Q88 22 92 44Q84 44 86 52Q76 50 64 60Z'))
      + e('corps', 50, 54, 16, 20) + e('cl', 50, 62, 8, 10) + f('#FFD447', 'M40 36Q32 12 44 4Q44 20 48 30Q52 8 62 6Q58 22 56 30Q62 20 68 22Q62 30 60 36Z')
      + yeux('mi', 50, 48, 6, 2.6) + bouche('bec', 50, 53, 3.4) + fc('#FFB13D', 20, 80, 1.6) + fc('#FFB13D', 82, 76, 1.6) + fc('#FFD447', 14, 70, 1.2),
  ],
  // Comète : passe en coup de vent, très brève, parle de vœux.
  comete: [
    () => ombre(12) + ts('var(--c)', 'M44 66L20 52', 4) + ts('var(--c)', 'M44 72L24 72', 3) + etoile(54, 70, 13, 'var(--c)') + yeux('perle', 54, 70, 3.6, 1.9) + bouche('sourire', 54, 75, 1.6),
    () => ombre(14) + p(null, 'M44 58L8 40Q20 56 40 70Z', { fill: 'var(--c)', opacity: .6 }) + p(null, 'M44 70L14 78Q28 74 44 76Z', { fill: 'var(--c)', opacity: .5 }) + etoile(56, 66, 18, 'var(--c)')
      + yeux('perle', 56, 66, 5, 2.4) + bouche('sourire', 56, 72, 2) + etoile(84, 40, 3, '#fff'),
    () => ombre(16) + p(null, 'M46 50L0 20Q14 50 40 66Z', { fill: 'var(--c)', opacity: .55 }) + p(null, 'M44 62L2 60Q20 70 42 72Z', { fill: '#FF9B3D', opacity: .55 }) + p(null, 'M46 72L10 92Q26 84 48 80Z', { fill: 'var(--c)', opacity: .4 })
      + etoile(60, 62, 24, 'var(--c)') + r(null, 48, 54, 24, 8, 4, { fill: '#2A2230' }) + c(null, 55, 58, 3.6, { fill: '#7FD3F7' }) + c(null, 65, 58, 3.6, { fill: '#7FD3F7' }) + bouche('sourire', 60, 68, 2.4)
      + etoile(86, 30, 3.5, '#fff') + etoile(88, 86, 2.5, '#fff'),
    () => p(null, 'M48 44L0 0Q8 40 40 62Z', { fill: '#FF5FA2', opacity: .5 }) + p(null, 'M46 54L0 30Q12 56 40 68Z', { fill: '#FFD447', opacity: .55 }) + p(null, 'M46 66L0 64Q18 74 42 76Z', { fill: '#7FD3F7', opacity: .55 })
      + p(null, 'M48 76L8 98Q26 88 50 84Z', { fill: '#B5DF2B', opacity: .5 }) + ombre(16, 96) + etoile(62, 60, 30, 'var(--c)') + c(null, 62, 60, 30, { fill: 'var(--c)', opacity: .15 })
      + yeux('etoile', 62, 58, 6, 2.6) + bouche('grand', 62, 66, 3) + etoile(90, 16, 4, '#fff') + etoile(92, 92, 3, '#fff') + etoile(30, 92, 2.5, '#fff') + etoile(84, 34, 2, '#FFE066'),
  ],
  // Astro : parle comme un tableau de bord, mission et décollage.
  astro: [
    () => ombre(16) + c('corps', 50, 70, 17) + ts('var(--fonce)', 'M50 53V42', 2) + fc('#FFD447', 50, 40, 3.5) + yeux('grand', 50, 70, 7, 3) + bouche('sourire', 50, 78, 2.5) + etoile(74, 50, 3),
    () => ombre(19) + e('corps', 50, 74, 18, 13) + c('corps', 50, 52, 18) + c(null, 50, 52, 21, { fill: 'rgba(200,230,255,.35)', stroke: '#fff', 'stroke-width': 2.5 }) + p(null, 'M36 42Q42 34 50 34', { stroke: '#fff', 'stroke-width': 2.5, fill: 'none', opacity: .8 })
      + yeux('grand', 50, 52, 7, 3) + bouche('sourire', 50, 60, 2.5) + ts('#fff', 'M50 31V24', 2) + fc('#EC4A46', 50, 22, 3) + etoile(80, 34, 3) + etoile(18, 70, 2.5),
    () => ombre(22) + r(null, 24, 46, 12, 26, 4, { fill: '#C9D1DC' }) + r(null, 30, 54, 40, 30, 12, { fill: '#F4F6FA' }) + r(null, 42, 62, 16, 10, 3, { fill: '#3C8CE7' }) + fc('#EC4A46', 46, 67, 1.8) + fc('#34BD67', 52, 67, 1.8)
      + r(null, 34, 82, 12, 8, 3, { fill: '#C9D1DC' }) + r(null, 54, 82, 12, 8, 3, { fill: '#C9D1DC' }) + c('corps', 50, 36, 17) + c(null, 50, 36, 20, { fill: 'rgba(200,230,255,.35)', stroke: '#fff', 'stroke-width': 2.5 })
      + yeux('perle', 50, 36, 6.5, 3) + bouche('sourire', 50, 43, 2.5) + ts('#9AA1AE', 'M84 20V58', 1.8) + f('#EC4A46', 'M84 20h12l-4 5l4 5H84Z'),
    () => f('#FF9B3D', 'M38 80Q50 102 62 80Z') + f('#FFE066', 'M43 80Q50 94 57 80Z') + f('#EC4A46', 'M30 60L20 82L36 76Z') + f('#EC4A46', 'M70 60L80 82L64 76Z')
      + p(null, 'M50 6Q72 26 70 62Q70 76 64 82H36Q30 76 30 62Q28 26 50 6Z', { fill: '#F4F6FA' }) + p('corps', 'M50 6Q62 16 66 28H34Q38 16 50 6Z')
      + c('corps', 50, 48, 11) + c(null, 50, 48, 13, { fill: 'rgba(200,230,255,.35)', stroke: '#9AA1AE', 'stroke-width': 2.5 }) + yeux('intense', 50, 48, 5, 2.4) + bouche('sourire', 50, 54, 2)
      + c(null, 14, 30, 7, { fill: '#B5DF2B' }) + e(null, 14, 30, 12, 3, -20, { fill: 'none', stroke: '#FFD447', 'stroke-width': 1.8 }) + c(null, 86, 18, 4, { fill: '#FF8AC1' }) + etoile(84, 60, 3) + etoile(14, 68, 2.5),
  ],
};

// Le dessin d'une créature à un stade (0 et 1 : le bébé). Sans dessin propre, null (l'app garde l'ancien).
export function dessin(id, stade) {
  const d = DESSINS[id];
  if (!d) return null;
  return `<svg class="dessin" viewBox="0 0 100 100" aria-hidden="true">${d[Math.min(4, Math.max(1, stade || 1)) - 1]()}</svg>`;
}
export const AVEC_DESSIN = Object.keys(DESSINS);

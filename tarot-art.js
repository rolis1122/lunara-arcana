// Taro kāršu ilustrācijas (SVG, zīmētas ar kodu). window.TAROT_ART(id) -> SVG teksts.
// id 0..21 = Lielā arkāna, tālāk 22 + masts*14 + rangs (masti: kausi, zobeni, monētas, zizļi; rangs 0 = dūzis ... 13 = karalis)
(function () {
  const G = '#e8c46a', R = '#f08fb0', V = '#8b7cf6', C = '#8fd3f4', W = '#fff3d6', GR = '#7fd49a', O = '#f4a259', K = '#0e1030', RED = '#e8574f', MID = '#34347c';
  const SUITC = [C, '#d6def5', G, O];
  const SUITBG = ['#0d1f4d', '#1a1948', '#0f2f26', '#2e1536'];

  const f1 = n => Math.round(n * 10) / 10;
  function star(cx, cy, R1, r1, n, rot) {
    n = n || 5; rot = rot == null ? -90 : rot; const pts = [];
    for (let i = 0; i < n * 2; i++) { const a = (rot + i * 180 / n) * Math.PI / 180, rr = i % 2 ? r1 : R1; pts.push(f1(cx + rr * Math.cos(a)) + ',' + f1(cy + rr * Math.sin(a))); }
    return '<polygon points="' + pts.join(' ') + '"/>';
  }
  const circ = (x, y, r, fill, stroke, sw, op) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || 'none') + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1) + '"' : '') + (op ? ' fill-opacity="' + op + '"' : '') + '/>';
  const ell = (x, y, rx, ry, fill, op, stroke) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' + (op ? ' fill-opacity="' + op + '"' : '') + (stroke ? ' stroke="' + stroke + '" stroke-width="1"' : '') + '/>';
  const rect = (x, y, w, h, fill, stroke, sw) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1) + '"' : '') + '/>';
  const line = (x1, y1, x2, y2, c, sw) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + c + '" stroke-width="' + (sw || 1.2) + '" stroke-linecap="round"/>';
  const path = (d, fill, stroke, sw, op) => '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (op ? ' fill-opacity="' + op + '"' : '') + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.2) + '" stroke-linejoin="round" stroke-linecap="round"' : '') + '/>';
  const poly = (pts, fill, stroke, sw) => '<polygon points="' + pts + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1) + '" stroke-linejoin="round"' : '') + '/>';
  const g = (tr, inner) => '<g transform="' + tr + '">' + inner + '</g>';

  // Cilvēka figūra: pēdas punktā (x,y), augstums h
  function fig(x, y, h, col, hood) {
    const hr = h * 0.11, hy = y - h * 0.8;
    return path('M' + f1(x - h * 0.26) + ',' + y + ' L' + f1(x - h * 0.1) + ',' + f1(y - h * 0.66) + ' L' + f1(x + h * 0.1) + ',' + f1(y - h * 0.66) + ' L' + f1(x + h * 0.26) + ',' + y + 'Z', col, G, 0.9)
      + (hood ? poly(f1(x - hr * 1.3) + ',' + f1(hy + hr) + ' ' + x + ',' + f1(hy - hr * 1.9) + ' ' + f1(x + hr * 1.3) + ',' + f1(hy + hr), col, G, 0.8) : '')
      + circ(x, f1(hy), f1(hr), '#ffe2c4', G, 0.7);
  }
  function arms(x, y, h, up) { // rankas
    const sy = y - h * 0.6;
    return up ? line(x - h * 0.08, sy, x - h * 0.3, f1(sy - h * 0.35), W, 1.3) + line(x + h * 0.08, sy, x + h * 0.3, f1(sy - h * 0.35), W, 1.3)
      : line(x - h * 0.08, sy, x - h * 0.28, f1(sy + h * 0.12), W, 1.3) + line(x + h * 0.08, sy, x + h * 0.28, f1(sy + h * 0.12), W, 1.3);
  }
  const halo = (x, y, r) => circ(x, y, r, 'none', O, 1);
  const pillar = (x, w, col) => rect(x, 12, w, 80, col || MID, G, 0.9) + rect(x - 2, 10, w + 4, 4, G) + rect(x - 2, 90, w + 4, 4, G);
  const mount = (col, pts) => poly(pts, col || '#262670', null);

  // Mastu simboli (centrēti uz 0,0, augstums ~22)
  const SYM = [
    c => path('M-7,-9 H7 C7,0 4,3.5 0,3.5 C-4,3.5 -7,0 -7,-9Z', c, c, 1, 0.35) + path('M0,3.5 V9 M-4.5,10 H4.5', 'none', c, 1.6) + path('M-7,-9 H7', 'none', c, 1.6),
    c => poly('0,-12 2.3,-9 2.3,4 -2.3,4 -2.3,-9', c, W, 0.6) + line(-6, 5, 6, 5, c, 2) + line(0, 5, 0, 10, c, 2) + circ(0, 11, 1.6, c),
    c => circ(0, 0, 9, c, G, 1, 0.22) + '<g fill="none" stroke="' + c + '" stroke-width="1.2" stroke-linejoin="round">' + star(0, 0.5, 7, 7 * 0.382, 5).replace('<polygon', '<polygon fill="' + c + '" fill-opacity="0.35"') + '</g>',
    c => line(0, -12, 0, 12, c, 2.4) + path('M0,-5 C-6,-6 -7,-10 -6,-12 C-2,-11 0,-8 0,-5Z M0,1 C6,0 7,-4 6,-6 C2,-5 0,-2 0,1Z M0,7 C-6,6 -7,2 -6,0 C-2,1 0,4 0,7Z', GR, GR, 0.6, 0.7)
  ];
  const sym = (s, x, y, sc, col) => g('translate(' + x + ',' + y + ') scale(' + sc + ')', SYM[s](col || SUITC[s]));

  const PIPS = {
    2: [[50, 28], [50, 72]],
    3: [[50, 22], [50, 50], [50, 78]],
    4: [[32, 30], [68, 30], [32, 70], [68, 70]],
    5: [[32, 28], [68, 28], [50, 50], [32, 72], [68, 72]],
    6: [[32, 24], [68, 24], [32, 50], [68, 50], [32, 76], [68, 76]],
    7: [[32, 24], [68, 24], [32, 50], [68, 50], [32, 76], [68, 76], [50, 37]],
    8: [[32, 24], [68, 24], [32, 50], [68, 50], [32, 76], [68, 76], [50, 37], [50, 63]],
    9: [[32, 20], [68, 20], [32, 40], [68, 40], [32, 60], [68, 60], [32, 80], [68, 80], [50, 50]],
    10: [[32, 18], [68, 18], [32, 38], [68, 38], [32, 62], [68, 62], [32, 82], [68, 82], [50, 28], [50, 72]]
  };

  function cloud(x, y, s) { return g('translate(' + x + ',' + y + ') scale(' + s + ')', ell(0, 0, 14, 5, W, 0.85) + ell(-8, -4, 7, 5, W, 0.85) + ell(5, -5, 8, 6, W, 0.85)); }

  function minor(s, r) {
    const c = SUITC[s]; let out = '';
    if (r === 0) { // dūzis
      out += g('translate(50,52)', Array.from({ length: 12 }, (_, i) => line(0, -26, 0, -38, c, 0.8).replace('<line', '<line transform="rotate(' + (i * 30) + ')"')).join(''));
      out += cloud(50, 90, 1.5);
      out += sym(s, 50, 50, 2.6);
      out += '<g fill="' + G + '">' + star(22, 22, 3, 1.2, 4) + star(80, 26, 2.4, 1, 4) + star(76, 74, 2.6, 1, 4) + star(24, 70, 2, 0.8, 4) + '</g>';
    } else if (r <= 9) {
      const n = r + 1, pts = PIPS[n], sc = n <= 3 ? 1.05 : n <= 6 ? 0.9 : 0.72;
      if (s === 1 && n > 1) out += ''; // zobeniem bez papildu rotājumiem
      pts.forEach(p => { out += sym(s, p[0], p[1], sc); });
      out += '<g fill="' + G + '">' + star(12, 10, 2.4, 1, 4) + star(88, 92, 2.4, 1, 4) + '</g>';
    } else { // galma kārtis
      const k = r - 10; // 0 page, 1 knight, 2 queen, 3 king
      const robe = [C, '#c9d3f2', GR, RED][s];
      if (k >= 2) out += rect(k === 3 ? 26 : 30, 24, k === 3 ? 48 : 40, 66, MID, G, 1) + path('M30,24 Q50,6 70,24', 'none', G, 1.2);
      if (k === 1) {
        out += ell(46, 82, 25, 11, '#f3ecff', 1, G) + poly('64,76 76,56 84,60 72,84', '#f3ecff', G, 1) + path('M76,56 L86,52 L88,60 L84,60', '#f3ecff', G, 1)
          + [32, 40, 56, 64].map(x => line(x, 90, x, 99, '#f3ecff', 2.4)).join('') + path('M22,78 Q14,86 18,96', 'none', '#f3ecff', 2);
        out += fig(46, 70, 40, robe) + poly('42,40 46,28 50,40', RED, G, 0.6) + line(46, 52, 56, 40, W, 1.2);
        out += sym(s, 30, 52, 0.8) ;
      } else {
        const h = k === 0 ? 50 : k === 2 ? 62 : 66, base = k === 0 ? 92 : 94;
        out += fig(50, base, h, robe);
        const hy = base - h * 0.8, hr = h * 0.11;
        if (k === 0) out += path('M' + f1(44) + ',' + f1(hy - hr * 0.6) + ' Q50,' + f1(hy - hr * 2.6) + ' 56,' + f1(hy - hr * 0.6) + 'Z', robe, G, 0.8) + path('M52,' + f1(hy - hr * 1.6) + ' q6,-4 8,-1', 'none', RED, 1.4);
        if (k === 2) out += poly('44,' + f1(hy - hr * 0.7) + ' 45,' + f1(hy - hr * 2.3) + ' 50,' + f1(hy - hr * 1.2) + ' 55,' + f1(hy - hr * 2.3) + ' 56,' + f1(hy - hr * 0.7), G, null);
        if (k === 3) out += poly('43,' + f1(hy - hr * 0.7) + ' 43,' + f1(hy - hr * 2.4) + ' 46.5,' + f1(hy - hr * 1.5) + ' 50,' + f1(hy - hr * 2.7) + ' 53.5,' + f1(hy - hr * 1.5) + ' 57,' + f1(hy - hr * 2.4) + ' 57,' + f1(hy - hr * 0.7), G, null)
          + line(30, base - 26, 30, base + 2, G, 1.4) + circ(30, base - 28, 2.4, RED);
        out += arms(50, base, h, false);
        out += sym(s, k === 0 ? 70 : 69, k === 0 ? 52 : 56, k === 0 ? 0.9 : 1.05);
      }
    }
    return { bg: SUITBG[s], body: out };
  }

  const MAJ = [
    // 0 Muļķis
    () => mount('#262670', '50,100 74,60 100,100') + circ(78, 22, 9, O, null, 0, 0.9) + path('M0,100 V72 H48 L54,77 V100Z', MID, G, 1) + fig(40, 72, 30, R) + line(46, 54, 60, 40, W, 1.2) + circ(61, 39, 3.2, GR, W, 0.8) + ell(25, 69, 6, 3, W, 1) + circ(31, 65, 3, W) + path('M20,66 q-5,-5 -3,-9', 'none', W, 1.3),
    // 1 Burvis
    () => path('M41,17 C41,10 50,10 50,17 C50,24 59,24 59,17 C59,10 50,10 50,17 C50,24 41,24 41,17Z', 'none', G, 1.4) + fig(50, 76, 46, RED) + arms(50, 76, 46, false) + line(57, 52, 66, 28, W, 1.6) + '<g fill="' + G + '">' + star(67, 24, 4, 1.4, 4) + '</g>' + rect(20, 74, 60, 5, G) + line(26, 79, 26, 94, G, 1.6) + line(74, 79, 74, 94, G, 1.6)
      + sym(0, 31, 68, 0.38) + sym(1, 42, 68, 0.38) + sym(2, 58, 68, 0.38) + sym(3, 69, 68, 0.38) + [14, 86].map(x => circ(x, 80, 2.4, R)).join(''),
    // 2 Augstā priesteriene
    () => pillar(12, 10, '#1b1b4a') + pillar(78, 10, '#e9e6ff') + rect(32, 18, 36, 74, '#3a2f8a', null) + [0, 1, 2, 3].map(i => circ(38 + (i % 2) * 24, 30 + Math.floor(i / 2) * 14, 2, R)).join('') + fig(50, 92, 62, C) + arms(50, 92, 62, false)
      + path('M43,86 A8,8 0 1 0 57,86 A6,6 0 1 1 43,86Z', W, null) + poly('46,44 47,38 50,42 53,38 54,44', W, null) + circ(50, 36, 3, W),
    // 3 Ķeizariene
    () => '<g fill="' + G + '">' + [0, 1, 2, 3, 4].map(i => { const a = (-160 + i * 35) * Math.PI / 180; return star(f1(50 + 17 * Math.cos(a)), f1(40 + 17 * Math.sin(a)), 3, 1.2, 5); }).join('') + '</g>' + fig(50, 90, 58, R) + arms(50, 90, 58, false)
      + path('M26,66 C18,58 20,50 26,52 C28,53 28,55 28,55 C28,55 29,53 31,52 C37,50 36,58 28,66Z', RED, G, 0.8).replace('M26,66', 'M28,70') + [72, 78, 84].map(x => line(x, 92, x - 2, 66, GR, 1.2) + ell(x - 2, 64, 1.6, 4, G, 1)).join('') + ell(50, 96, 40, 4, GR, 0.3),
    // 4 Ķeizars
    () => mount('#2b2b78', '0,60 20,38 40,60') + mount('#2b2b78', '60,60 80,36 100,60') + rect(26, 38, 48, 54, MID, G, 1) + circ(26, 38, 5, 'none', G, 1.2) + circ(74, 38, 5, 'none', G, 1.2) + fig(50, 92, 54, RED) + arms(50, 92, 54, false) + poly('45,52 47,44 50,49 53,44 55,52', G, null) + line(66, 52, 66, 88, G, 1.6) + circ(66, 50, 3.2, 'none', G, 1.4),
    // 5 Garīgais skolotājs
    () => pillar(10, 9) + pillar(81, 9) + fig(48, 76, 50, RED) + arms(48, 76, 50, false) + poly('42,40 44,32 48,37 52,32 54,40', G, null) + line(66, 20, 66, 86, G, 1.6) + [26, 32, 38].map((y, i) => line(66 - 4 - i * 2, y, 66 + 4 + i * 2, y, G, 1.5)).join('') + rect(24, 82, 52, 4, MID, G, 0.8) + fig(30, 98, 18, R) + fig(70, 98, 18, C),
    // 6 Mīlētāji
    () => circ(50, 24, 15, O, null, 0, 0.4) + '<g fill="' + V + '" fill-opacity=".8">' + path('M42,30 C28,20 22,32 32,40 Z') + path('M58,30 C72,20 78,32 68,40 Z') + '</g>' + fig(50, 40, 28, W) + arms(50, 40, 28, true) + mount('#2b2b78', '34,100 50,62 66,100') + fig(26, 94, 40, R) + fig(74, 94, 40, C) + path('M10,94 C6,70 14,56 22,66', 'none', GR, 1.8) + circ(14, 62, 5, GR, null, 0, 0.7) + circ(86, 66, 3, RED),
    // 7 Rati
    () => rect(26, 14, 48, 6, V, G, 1) + '<g fill="' + G + '">' + [34, 44, 54, 64].map(x => star(x, 17, 2, 0.8, 4)).join('') + '</g>' + line(28, 20, 28, 56, G, 1.2) + line(72, 20, 72, 56, G, 1.2) + rect(28, 56, 44, 26, K, G, 1.2) + fig(50, 58, 38, C) + poly('44,32 50,26 56,32', G, null) + circ(50, 70, 5, G, null, 0, 0.8) + circ(36, 88, 6, 'none', G, 1.4) + circ(64, 88, 6, 'none', G, 1.4) + ell(22, 94, 11, 5, W, 1, G) + ell(78, 94, 11, 5, '#2a2a40', 1, W),
    // 8 Spēks
    () => path('M41,14 C41,8 50,8 50,14 C50,20 59,20 59,14 C59,8 50,8 50,14 C50,20 41,20 41,14Z', 'none', G, 1.4) + fig(36, 92, 58, W) + arms(36, 92, 58, false) + path('M30,36 q4,-6 12,-2', 'none', GR, 2) + ell(70, 82, 20, 10, O, 1, G) + circ(57, 70, 12, '#c9792f', G, 1) + circ(57, 70, 8, O, null, 0, 1) + circ(54, 68, 1, K) + circ(60, 68, 1, K) + line(90, 80, 96, 66, O, 2) + line(56, 90, 56, 98, O, 3) + line(78, 90, 78, 98, O, 3),
    // 9 Vientuļnieks
    () => mount('#2b2b78', '0,100 28,56 56,100') + mount('#dfe6ff', '28,56 21,70 28,66 35,72') + fig(50, 90, 56, '#9aa3c8', true) + line(66, 30, 66, 90, G, 1.6) + line(52, 56, 30, 60, W, 1.2) + circ(28, 62, 14, O, null, 0, 0.3) + rect(25, 58, 6, 8, K, G, 1) + '<g fill="' + W + '">' + star(28, 62, 3.2, 1.3, 6) + '</g>',
    // 10 Likteņa ritenis
    () => circ(50, 50, 28, 'none', G, 2.2) + circ(50, 50, 19, 'none', G, 1) + circ(50, 50, 5, G) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => line(50, 50, f1(50 + 28 * Math.cos(i * Math.PI / 4)), f1(50 + 28 * Math.sin(i * Math.PI / 4)), G, 1)).join('') + [0, 1, 2, 3].map(i => circ(f1(50 + 23.5 * Math.cos(i * Math.PI / 2 + 0.4)), f1(50 + 23.5 * Math.sin(i * Math.PI / 2 + 0.4)), 2.6, R)).join('') + sym(0, 14, 14, 0.5) + sym(1, 86, 14, 0.5) + sym(2, 14, 86, 0.5) + sym(3, 86, 86, 0.5),
    // 11 Taisnīgums
    () => pillar(10, 9) + pillar(81, 9) + fig(50, 92, 60, RED) + arms(50, 92, 60, false) + poly('45,44 47,36 50,41 53,36 55,44', G, null) + line(64, 16, 64, 68, W, 2) + line(59, 28, 69, 28, G, 2) + line(22, 50, 42, 50, G, 1.4) + line(32, 44, 32, 50, G, 1.4) + path('M18,56 Q22,62 28,56Z', G, G, 1, 0.5).replace('M18,56 Q22,62 28,56Z', 'M17,54 Q22,62 27,54Z') + path('M37,54 Q42,62 47,54Z', G, G, 1, 0.5),
    // 12 Pakārtais
    () => line(18, 18, 82, 18, G, 3) + line(24, 18, 24, 90, G, 2.2) + line(76, 18, 76, 90, G, 2.2) + line(50, 18, 50, 26, W, 1.4) + g('rotate(180 50 50)', fig(50, 74, 48, C) + line(46, 56, 58, 62, W, 1.2)) + halo(50, 63, 9) + '<g fill="' + G + '">' + star(86, 40, 2, 0.8, 4) + star(14, 56, 2, 0.8, 4) + '</g>',
    // 13 Nāve
    () => circ(50, 62, 14, O, null, 0, 0.55) + rect(0, 74, 100, 26, MID, null) + line(0, 74, 100, 74, G, 1) + rect(10, 44, 10, 30, '#3b3a8a', G, 1) + rect(80, 44, 10, 30, '#3b3a8a', G, 1) + line(30, 20, 30, 90, W, 1.4) + rect(30, 24, 24, 18, K, W, 1) + circ(42, 33, 5, R) + fig(64, 94, 52, '#23233a') + circ(64, 54, 6.4, W) + circ(62, 53, 1.2, K) + circ(66, 53, 1.2, K) + line(64, 62, 64, 76, W, 1.2) + line(59, 66, 69, 66, W, 1) + line(59, 70, 69, 70, W, 1) + path('M80,20 L80,92', 'none', W, 1.4) + path('M80,22 Q66,14 56,26', 'none', C, 2.2),
    // 14 Mērenība
    () => mount('#2b2b78', '10,100 40,72 70,100') + circ(50, 22, 9, O, null, 0, 0.45) + '<g fill="' + G + '">' + star(50, 20, 4, 1.6, 5) + '</g>' + '<g fill="' + V + '" fill-opacity=".85">' + path('M42,50 C20,32 14,52 34,64 Z') + path('M58,50 C80,32 86,52 66,64 Z') + '</g>' + fig(50, 92, 52, W) + halo(50, 50, 7) + path('M34,70 q10,-16 28,0', 'none', C, 1.6) + path('M30,62 H40 L38,72 H32Z', G, W, 0.8) + path('M60,70 H70 L68,80 H62Z', G, W, 0.8) + ell(50, 96, 38, 4, C, 0.35),
    // 15 Velns
    () => g('rotate(180 50 18)', '<g fill="none" stroke="' + R + '" stroke-width="1.2">' + star(50, 18, 8, 3.1, 5, -90) + '</g>').replace('rotate(180 50 18)', 'rotate(180 50 20)') + '<g fill="#3a2f6a" stroke="' + R + '" stroke-width=".8">' + path('M42,56 L18,40 L26,62 L20,66 L36,66Z') + path('M58,56 L82,40 L74,62 L80,66 L64,66Z') + '</g>' + rect(36, 70, 28, 10, MID, G, 1) + fig(50, 70, 40, '#2a1f4a') + path('M44,40 q-6,-8 -2,-12 M56,40 q6,-8 2,-12', 'none', G, 1.6) + circ(47, 41, 1, R) + circ(53, 41, 1, R) + fig(26, 96, 24, R) + fig(74, 96, 24, C) + path('M36,76 Q30,84 28,88 M64,76 Q70,84 72,88', 'none', G, 1, 0) + path('M40,76 Q32,82 29,84 M60,76 Q68,82 71,84', 'none', G, 1),
    // 16 Tornis
    () => ell(50, 12, 46, 10, '#2a2a52', 1) + rect(38, 38, 24, 50, MID, G, 1.2) + poly('34,38 66,38 60,28 38,24', '#4a49a0', G, 1) + path('M72,2 L58,24 L66,24 L50,50 L56,30 L47,30Z', O, W, 0.8) + rect(46, 50, 5, 7, K, null) + rect(46, 68, 5, 7, K, null) + poly('62,34 70,28 66,42', RED, null) + poly('38,50 30,44 36,60', RED, null) + poly('62,60 70,54 66,70', O, null) + g('rotate(130 24 58)', fig(24, 70, 18, R)) + g('rotate(-120 78 62)', fig(78, 74, 18, C)) + '<g fill="' + O + '">' + [26, 74, 32, 66].map((x, i) => circ(x, 22 + i * 12, 1.4, O)).join('') + '</g>' + path('M0,88 H100 V100 H0Z', '#262670', null),
    // 17 Zvaigzne
    () => '<g fill="' + G + '">' + star(50, 26, 15, 5.5, 8, -90) + [[18, 14], [82, 14], [16, 38], [84, 38], [28, 50], [72, 50], [50, 8]].map(p => star(p[0], p[1], 3, 1.2, 5)).join('') + '</g>' + ell(50, 90, 36, 7, C, 0.45) + fig(40, 90, 32, R) + path('M40,72 q14,-4 24,6', 'none', W, 1.2) + path('M28,76 q-4,4 -6,10', 'none', C, 1.6) + path('M64,76 q6,4 4,12', 'none', C, 1.6) + path('M20,58 L22,62 L26,60', 'none', GR, 1.2) + circ(76, 66, 1.5, GR),
    // 18 Mēness
    () => circ(50, 26, 17, W, null, 0, 0.9) + circ(56, 24, 14, '#171850') + circ(46, 30, 12, W, null, 0, 0.9) + circ(44, 26, 1, K) + path('M40,34 q6,3 10,0', 'none', K, 1) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => line(f1(50 + 21 * Math.cos(i * Math.PI / 4)), f1(26 + 21 * Math.sin(i * Math.PI / 4)), f1(50 + 27 * Math.cos(i * Math.PI / 4)), f1(26 + 27 * Math.sin(i * Math.PI / 4)), G, 1)).join('') + rect(10, 54, 14, 26, MID, G, 1) + rect(76, 54, 14, 26, MID, G, 1) + poly('42,100 48,56 52,56 58,100', '#4a4a9a', null) + ell(34, 74, 6, 3, '#c9d3f2', 1) + circ(40, 71, 2.6, '#c9d3f2') + ell(66, 74, 6, 3, '#8a8fb0', 1) + circ(60, 71, 2.6, '#8a8fb0') + ell(50, 94, 30, 6, C, 0.4) + ell(50, 92, 5, 3, RED, 1),
    // 19 Saule
    () => circ(50, 30, 13, O, G, 1.2) + circ(50, 30, 8, G, null, 0, 0.9) + Array.from({ length: 12 }, (_, i) => line(f1(50 + 17 * Math.cos(i * Math.PI / 6)), f1(30 + 17 * Math.sin(i * Math.PI / 6)), f1(50 + 25 * Math.cos(i * Math.PI / 6)), f1(30 + 25 * Math.sin(i * Math.PI / 6)), G, 1.4)).join('') + rect(0, 66, 100, 12, MID, G, 1) + [14, 36, 64, 86].map(x => line(x, 66, x, 58, GR, 1.4) + circ(x, 56, 4.5, G, O, 1) + circ(x, 56, 1.8, '#6b3a1f')).join('') + ell(50, 86, 22, 9, W, 1, G) + poly('64,82 74,66 80,70 70,88', W, G, 1) + path('M28,84 Q20,90 22,98', 'none', W, 2) + [38, 46, 56, 62].map(x => line(x, 92, x, 100, W, 2.4)).join('') + fig(48, 80, 20, W) + arms(48, 80, 20, true) + path('M58,56 L60,48 L70,52 L60,54', RED, null),
    // 20 Spriedums
    () => cloud(26, 18, 1) + cloud(76, 20, 1) + cloud(50, 12, 1.2) + '<g fill="' + V + '" fill-opacity=".85">' + path('M44,36 C26,24 20,40 34,46Z') + path('M56,36 C74,24 80,40 66,46Z') + '</g>' + fig(50, 46, 26, W) + path('M54,30 L76,24 L76,40Z', G, W, 0.8) + poly('76,26 90,22 90,42 76,38', 'none', G, 0.4) + mount('#2b2b78', '0,100 16,64 34,100') + mount('#2b2b78', '66,100 84,66 100,100') + rect(12, 86, 20, 8, '#4a49a0', G, 1) + rect(40, 88, 20, 8, '#4a49a0', G, 1) + rect(68, 86, 20, 8, '#4a49a0', G, 1) + fig(22, 84, 20, W) + fig(50, 86, 20, R) + fig(78, 84, 20, C) + arms(22, 84, 20, true) + arms(50, 86, 20, true) + arms(78, 84, 20, true),
    // 21 Pasaule
    () => ell(50, 50, 29, 39, 'none', 0.0, GR).replace('stroke-width="1"', 'stroke-width="4.5" stroke-dasharray="4 2"') + ell(50, 50, 24, 34, 'none', 0.0, GR).replace('stroke-width="1"', 'stroke-width="1"') + circ(50, 12, 2.4, RED) + circ(50, 88, 2.4, RED) + g('rotate(-14 50 54)', fig(50, 76, 46, R)) + path('M38,50 Q50,38 66,52 Q50,60 38,56Z', V, null, 0, 0.55) + line(40, 44, 36, 38, W, 1.3) + line(60, 44, 64, 38, W, 1.3) + '<g fill="' + G + '">' + star(12, 12, 4, 1.6, 5) + star(88, 12, 4, 1.6, 5) + star(12, 88, 4, 1.6, 5) + star(88, 88, 4, 1.6, 5) + '</g>'
  ];

  window.TAROT_ART = function (id) {
    let bg = '#171850', body;
    if (id < 22) body = MAJ[id](); else { const s = Math.floor((id - 22) / 14), r = (id - 22) % 14, m = minor(s, r); bg = m.bg; body = m.body; }
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" aria-hidden="true">'
      + '<rect x="1" y="1" width="98" height="98" rx="6" fill="' + bg + '" stroke="' + G + '" stroke-opacity="1" stroke-width="1"/>'
      + '<g fill="' + W + '" fill-opacity="1"><circle cx="9" cy="30" r=".8"/><circle cx="92" cy="46" r=".8"/><circle cx="14" cy="76" r=".7"/><circle cx="88" cy="70" r=".7"/><circle cx="70" cy="8" r=".7"/></g>'
      + '<clipPath id="cl"><rect x="1" y="1" width="98" height="98" rx="6"/></clipPath><g clip-path="url(#cl)">' + body + '</g></svg>';
  };
})();

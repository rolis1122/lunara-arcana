// Saderības sadaļa: divi partneri, aprēķins no planētu leņķiem, teksti no gabaliņiem (bez AI)
(function () {
  const $ = id => document.getElementById(id);
  const root = $('love');
  if (!root) return;
  const stage = $('lstage');
  const VS = '\uFE0E';
  const GLY = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
  let L = 'lv', D = window.LOVE.lv, U = D.ui, TXS = window.I18N.lv;
  let timers = [], state = { n1: '', d1: '', t1: '', c1: '', n2: '', d2: '', t2: '', c2: '' }, calc = null, phase = 'form';
  const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
  const reduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sub = (s, o) => s.replace(/\{(\w+)\}/g, (m, k) => (o[k] != null ? o[k] : m));

  // ---------- aprēķins ----------
  function chartOf(date, time, cityJson) {
    const [y, mo, d] = date.split('-').map(Number);
    let inp = { y, mo, d, h: 12, mi: 0, tz: 'UTC', lat: 0, lon: 0, unknownTime: true };
    let full = false;
    if (time && cityJson) {
      const c = JSON.parse(cityJson), [hh, mi] = time.split(':').map(Number);
      inp = { y, mo, d, h: hh, mi, tz: c[3], lat: c[1], lon: c[2], unknownTime: false }; full = true;
    }
    const ch = window.AstroCalc.chart(inp);
    const p = {};
    Object.keys(ch.planets).forEach(k => { p[k] = ch.planets[k].lon; });
    if (full && ch.houses) p.Asc = ch.houses.asc; else { delete p.Moon; }
    return { p, full };
  }
  const sgn = lon => Math.floor(lon / 30) % 12;
  const ang = (a, b) => { let d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };
  const PTS = [[0, 80], [30, 48], [60, 82], [90, 38], [120, 94], [150, 46], [180, 66]];
  function aspScore(a) {
    for (let i = 0; i < PTS.length - 1; i++) {
      if (a <= PTS[i + 1][0]) { const t = (a - PTS[i][0]) / (PTS[i + 1][0] - PTS[i][0]); return PTS[i][1] + (PTS[i + 1][1] - PTS[i][1]) * t; }
    }
    return 66;
  }
  const ELT = [[80, 56, 88, 46], [56, 80, 52, 88], [88, 52, 80, 58], [46, 88, 58, 80]];
  const MOD = [[55, 80, 72], [80, 60, 70], [72, 70, 76]];
  function bucket(a) {
    if (a <= 8) return 'conj'; if (Math.abs(a - 60) <= 6) return 'sext'; if (Math.abs(a - 90) <= 8) return 'square';
    if (Math.abs(a - 120) <= 8) return 'trine'; if (a >= 172) return 'opp'; return 'none';
  }
  const KEYS = [['Venus', 'Venus'], ['Mars', 'Mars'], ['Mercury', 'Mercury'], ['Sun', 'Sun'], null, ['Moon', 'Moon'], ['Asc', 'Asc']];
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const pct = raw => clamp(Math.round(34 + (raw - 40) * 1.2), 28, 98);

  function compute(s) {
    const A = chartOf(s.d1, s.t1, s.c1), B = chartOf(s.d2, s.t2, s.c2);
    const a = A.p, b = B.p;
    const S = (x, y) => aspScore(ang(a[x], b[y]));
    const X = (x, y) => (S(x, y) + aspScore(ang(a[y], b[x]))) / 2;
    const E = k => ELT[sgn(a[k]) % 4][sgn(b[k]) % 4];
    const M = k => MOD[sgn(a[k]) % 3][sgn(b[k]) % 3];
    const raw = [
      .3 * S('Venus', 'Venus') + .3 * X('Venus', 'Mars') + .2 * S('Sun', 'Sun') + .2 * X('Venus', 'Sun'),
      .35 * S('Mars', 'Mars') + .35 * X('Venus', 'Mars') + .15 * X('Sun', 'Mars') + .15 * S('Sun', 'Sun'),
      .45 * S('Mercury', 'Mercury') + .25 * X('Mercury', 'Sun') + .15 * X('Mercury', 'Venus') + .15 * S('Sun', 'Sun'),
      .35 * S('Sun', 'Sun') + .25 * X('Sun', 'Saturn') + .2 * S('Venus', 'Venus') + .2 * X('Mercury', 'Sun'),
      .3 * E('Sun') + .2 * E('Mercury') + .25 * M('Sun') + .25 * X('Sun', 'Mars')
    ];
    const ext = A.full && B.full;
    if (ext) {
      raw.push(.5 * S('Moon', 'Moon') + .25 * X('Moon', 'Sun') + .25 * X('Moon', 'Venus'));
      raw.push(.4 * S('Asc', 'Asc') + .3 * X('Asc', 'Sun') + .3 * X('Asc', 'Venus'));
    }
    const idx = raw.map((_, i) => i);
    const th = idx.map(i => {
      const k = KEYS[i];
      return { i, pct: pct(raw[i]), angle: k ? ang(a[k[0]], b[k[1]]) : null };
    });
    const W = [.25, .15, .2, .2, .2, .1, .1];
    let sw = 0, sv = 0; th.forEach(t => { sw += W[t.i]; sv += W[t.i] * raw[t.i]; });
    const overall = clamp(Math.round(pct(sv / sw)), 28, 98);
    const seed = Math.round(a.Sun * 3 + b.Sun * 5 + a.Venus * 7 + b.Venus * 11 + a.Mars * 13 + b.Mars * 17 + a.Mercury * 19 + b.Mercury * 23);
    return { A, B, th, overall, seed, ext, n1: s.n1, n2: s.n2 };
  }

  // ---------- teksti ----------
  const bandOf = p => p >= 72 ? 0 : p >= 52 ? 1 : 2;
  const SAME = {
    lv: '{n1} un {n2} šeit ir vienā zīmē ({sign}), tāpēc šajā jomā jūs esat ļoti līdzīgi: {n1} {ph}, un tas pats attiecas uz {n2}.',
    en: '{n1} and {n2} share the same sign here ({sign}), so you are very alike in this area: {n1} {ph}, and the same goes for {n2}.',
    ru: 'У {n1} и {n2} здесь один и тот же знак ({sign}), поэтому в этой сфере вы очень похожи: {n1} {ph}, и то же относится к {n2}.'
  };
  function themeText(c, t) {
    const i = t.i, k = KEYS[i], key1 = k ? k[0] : 'Sun';
    const s1 = sgn(c.A.p[key1]), s2 = sgn(c.B.p[k ? k[1] : 'Sun']);
    const ph = D.ph[i], sd = c.seed + i * 7;
    const parts = [D.op[i][bandOf(t.pct)]];
    let people;
    if (s1 === s2) people = sub(SAME[L], { n1: c.n1, n2: c.n2, sign: D.sg ? TXS.signs[s1] : '', ph: ph[s1] });
    else people = c.n1 + ' ' + ph[s1] + ', ' + D.conn[sd % 3] + ' ' + c.n2 + ' ' + ph[s2] + '.';
    let rest;
    if (i === 4) {
      const e1 = sgn(c.A.p.Sun), e2 = sgn(c.B.p.Sun);
      const ET = [[0, 4, 5, 6], [4, 1, 7, 8], [5, 7, 2, 9], [6, 8, 9, 3]];
      const MT = [['cc', 'cf', 'cm'], ['cf', 'ff', 'fm'], ['cm', 'fm', 'mm']];
      rest = D.el[ET[e1 % 4][e2 % 4]] + ' ' + D.mod[MT[e1 % 3][e2 % 3]];
    } else rest = D.asp[i][bucket(t.angle)];
    if (sd % 2) parts.push(people, rest); else parts.push(rest, people);
    parts.push(D.adv[i][t.pct >= 65 ? 0 : 1]);
    return parts.join(' ');
  }
  function decanLine(n, lon) {
    const s = sgn(lon), k = Math.floor((lon % 30) / 10), dsn = (s + 4 * k) % 12;
    const si = TXS.signIn[s];
    if (k === 0) return sub(D.dec.first, { n, si, s: TXS.signs[s], sg: D.sg[s] });
    return sub(D.dec.other, { n, si, k: D.ordn ? D.ordn[k + 1] : k + 1, dg: D.sg[dsn], kw: D.kw[dsn] });
  }
  function overallText(c) {
    const o = c.overall, band = o >= 85 ? 0 : o >= 72 ? 1 : o >= 58 ? 2 : o >= 45 ? 3 : 4;
    const e1 = sgn(c.A.p.Sun), e2 = sgn(c.B.p.Sun);
    const ET = [[0, 4, 5, 6], [4, 1, 7, 8], [5, 7, 2, 9], [6, 8, 9, 3]];
    const sorted = c.th.slice().sort((x, y) => y.pct - x.pct);
    const best = sorted[0], worst = sorted[sorted.length - 1];
    const ps = [D.ov[band], D.el[ET[e1 % 4][e2 % 4]], decanLine(c.n1, c.A.p.Sun), decanLine(c.n2, c.B.p.Sun),
      U.bestLbl + ' ' + D.tn[best.i].toLowerCase() + ' (' + best.pct + '%). ' + U.careLbl + ' ' + D.tn[worst.i].toLowerCase() + ' (' + worst.pct + '%).', D.cl[band]];
    return ps;
  }

  // ---------- izskats: forma ----------
  function signOfDate(d) {
    if (!d) return -1;
    try { const [y, mo, dd] = d.split('-').map(Number); if (!y || y < 1000) return -1; return sgn(window.AstroCalc.chart({ y, mo, d: dd, h: 12, mi: 0, tz: 'UTC', lat: 0, lon: 0, unknownTime: true }).planets.Sun.lon); } catch (e) { return -1; }
  }
  function placeSelect(id) { return window.PlaceBox.create(id); }
  function field(label, node, optional, id) {
    const w = el('div', 'lf');
    const lb = el('label', null, label); lb.setAttribute('for', id);
    if (optional) { const o = el('span', 'lopt', ' · ' + U.opt); lb.appendChild(o); }
    w.appendChild(lb); w.appendChild(node); return w;
  }
  const PLS = {};
  function cardEl(n) {
    const c = el('div', 'lcard');
    c.appendChild(el('div', 'lcap', n === 1 ? U.p1 : U.p2));
    const g = el('div', 'lglyph'); g.id = 'lg' + n; g.appendChild(el('span', 'lgs', '✦')); c.appendChild(g);
    c.appendChild(el('div', 'lgname', '')).id = 'lgn' + n;
    const nm = el('input'); nm.id = 'ln' + n; nm.autocomplete = 'off'; nm.value = state['n' + n];
    const dt = el('input'); dt.id = 'ld' + n; dt.type = 'date'; dt.value = state['d' + n];
    const tm = el('input'); tm.id = 'lt' + n; tm.type = 'time'; tm.value = state['t' + n];
    const pl = placeSelect('lc' + n); pl.value = state['c' + n]; PLS[n] = pl;
    c.appendChild(field(U.name, nm, false, 'ln' + n)); c.appendChild(field(U.date, dt, false, 'ld' + n));
    c.appendChild(field(U.time, tm, true, 'lt' + n)); c.appendChild(field(U.place, pl.el, true, 'lc' + n));
    const upd = (pop) => {
      state['n' + n] = nm.value; state['d' + n] = dt.value; state['t' + n] = tm.value; state['c' + n] = pl.value;
      const si = signOfDate(dt.value), gl = $('lg' + n), gn = $('lgn' + n);
      if (si >= 0) { gl.querySelector('.lgs').textContent = GLY[si] + VS; gl.classList.add('on'); gn.textContent = TXS.signs[si]; if (pop) { gl.classList.remove('pop'); void gl.offsetWidth; gl.classList.add('pop'); } }
      else { gl.querySelector('.lgs').textContent = '✦'; gl.classList.remove('on'); gn.textContent = ''; }
    };
    [nm, dt, tm, pl.input].forEach(x => { x.addEventListener('input', () => upd(x === dt)); x.addEventListener('change', () => upd(x === dt)); x.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('lgo').click(); } }); });
    c._upd = upd; return c;
  }
  function renderForm() {
    phase = 'form'; clearTimers(); stage.innerHTML = '';
    const box = el('div', 'tbox lbox');
    box.appendChild(el('h2', 'ttitle', '♥ ' + U.title + ' ♥'));
    box.appendChild(el('p', 'lintro', U.intro));
    const row = el('div', 'lcards'); const c1 = cardEl(1), c2 = cardEl(2);
    row.appendChild(c1); row.appendChild(el('div', 'lheart', '♥')); row.appendChild(c2); box.appendChild(row);
    box.appendChild(el('p', 'lhint', U.hint));
    const go = el('button', 'tgo', U.go); go.type = 'button'; go.id = 'lgo';
    const err = el('div', 'terr'); err.id = 'lerr';
    go.addEventListener('click', () => {
      const s = state; err.textContent = '';
      if (!s.n1.trim() || !s.n2.trim()) { err.textContent = U.errName; return; }
      if (!s.d1 || !s.d2) { err.textContent = U.errDate; return; }
      const doIt = () => {
              let c; try { c = compute({ n1: s.n1.trim(), n2: s.n2.trim(), d1: s.d1, d2: s.d2, t1: s.t1, t2: s.t2, c1: s.c1, c2: s.c2 }); } catch (e) { err.textContent = U.errCalc(e.message); return; }
        calc = c; playMerge(c);
      };
      const bad = [1, 2].filter(n => PLS[n] && PLS[n].typed && !PLS[n].chosen);
      if (!bad.length) { doIt(); return; }
      let left = bad.length, fail = false;
      bad.forEach(n => PLS[n].resolve(ok => { if (!ok) fail = true; else s['c' + n] = PLS[n].value; if (--left === 0) { if (fail) err.textContent = window.PlaceBox.T[window.PlaceBox.lang].none; else doIt(); } }));
    });
    box.appendChild(go); box.appendChild(err); stage.appendChild(box);
    c1._upd(false); c2._upd(false);
  }

  // ---------- animācija: simboli tuvojas ----------
  function playMerge(c) {
    phase = 'merge'; stage.innerHTML = '';
    const w = el('div', 'lmerge');
    ['m1', 'm2', 'm3'].forEach(m => w.appendChild(el('div', 'tmist ' + m)));
    for (let i = 0; i < 26; i++) { const sp = el('i', 'lspark'); sp.style.setProperty('--x', (Math.random() * 100) + '%'); sp.style.setProperty('--y', (Math.random() * 100) + '%'); sp.style.setProperty('--dl', (Math.random() * 2.4) + 's'); w.appendChild(sp); }
    const a = el('div', 'lmg a', GLY[sgn(c.A.p.Sun)] + VS), b = el('div', 'lmg b', GLY[sgn(c.B.p.Sun)] + VS);
    w.appendChild(a); w.appendChild(b); w.appendChild(el('div', 'lmh', '♥'));
    w.appendChild(el('div', 'lmtxt', U.gathering));
    stage.appendChild(w);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    later(renderResult, reduced() ? 400 : 3600);
  }

  // ---------- rezultāts ----------
  const planetRow = (c, who) => {
    const p = who === 1 ? c.A.p : c.B.p, rows = [['sun', 'Sun'], ['venus', 'Venus'], ['mars', 'Mars'], ['mercury', 'Mercury']];
    if (c.ext) { rows.push(['moon', 'Moon'], ['asc', 'Asc']); }
    return rows.map(r => ({ lbl: U[r[0]], sign: sgn(p[r[1]]) }));
  };
  function renderResult() {
    phase = 'result'; clearTimers(); stage.innerHTML = '';
    const c = calc; if (!c) return renderForm();
    const wrap = el('div', 'lres');
    const head = el('div', 'lhead');
    head.appendChild(el('span', 'lhn', c.n1 + ' ' + GLY[sgn(c.A.p.Sun)] + VS));
    head.appendChild(el('span', 'lhh', '♥'));
    head.appendChild(el('span', 'lhn', GLY[sgn(c.B.p.Sun)] + VS + ' ' + c.n2));
    wrap.appendChild(head);
    // aplis
    const R = 74, C = 2 * Math.PI * R;
    const ring = el('div', 'lring');
    ring.innerHTML = '<svg viewBox="0 0 180 180" aria-hidden="true"><defs><linearGradient id="lrg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f08fb0"/><stop offset="1" stop-color="#e8c46a"/></linearGradient></defs><circle cx="90" cy="90" r="' + R + '" class="lr-bg"/><circle cx="90" cy="90" r="' + R + '" class="lr-fg" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '"/></svg>';
    const num = el('div', 'lnum'); const nv = el('span', null, '0'); num.appendChild(nv); num.appendChild(el('small', null, '%')); ring.appendChild(num);
    wrap.appendChild(ring); wrap.appendChild(el('div', 'lrl', U.overall));
    const sumB = el('div', 'lsum'); overallText(c).forEach(t => sumB.appendChild(el('p', null, t))); wrap.appendChild(sumB);
    // tēmas
    const TAP = { lv: 'Nospiediet uz tēmas, lai atvērtu aprakstu', en: 'Tap a theme to open its description', ru: 'Нажмите на тему, чтобы открыть описание' };
    wrap.appendChild(el('p', 'ltap', '▾ ' + TAP[L]));
    const bars = [];
    c.th.forEach((t, n) => {
      const b = el('div', 'lth' + (t.i > 4 ? ' extra' : ''));
      const hd = el('button', 'ltop'); hd.type = 'button'; hd.setAttribute('aria-expanded', 'false');
      const tt = el('span', 'ltt', D.tn[t.i]); if (t.i > 4) tt.appendChild(el('em', 'ltag', U.extra));
      hd.appendChild(tt); hd.appendChild(el('span', 'ltp', t.pct + '%')); hd.appendChild(el('span', 'lcar', '▾')); b.appendChild(hd);
      const bar = el('div', 'lbar'); const f = el('i'); f.style.width = '0%'; f.dataset.w = t.pct; bar.appendChild(f); b.appendChild(bar); bars.push(f);
      const body = el('div', 'lbody'); body.hidden = true;
      const k = KEYS[t.i];
      const meta = t.i === 4 ? '' : D.pn[t.i] + ': ' + c.n1 + ' — ' + TXS.signs[sgn(c.A.p[k[0]])] + ', ' + c.n2 + ' — ' + TXS.signs[sgn(c.B.p[k[1]])];
      if (meta) body.appendChild(el('div', 'lmeta', meta));
      body.appendChild(el('p', 'ltx', themeText(c, t)));
      b.appendChild(body);
      hd.addEventListener('click', () => { const o = body.hidden; body.hidden = !o; b.classList.toggle('open', o); hd.setAttribute('aria-expanded', String(o)); });
      b.style.setProperty('--d', (n * 0.12) + 's'); wrap.appendChild(b);
    });
    // zvaigžņu pārskats
    wrap.appendChild(el('h3', 'lh3', U.starsTitle));
    const tbl = el('div', 'lstars');
    [1, 2].forEach(w => {
      const card = el('div', 'lsc'); card.appendChild(el('div', 'lscn', (w === 1 ? c.n1 : c.n2)));
      planetRow(c, w).forEach(r => { const rr = el('div', 'lsr'); rr.appendChild(el('span', null, r.lbl)); rr.appendChild(el('b', null, GLY[r.sign] + VS + ' ' + TXS.signs[r.sign])); card.appendChild(rr); });
      tbl.appendChild(card);
    });
    wrap.appendChild(tbl);
    if (!c.ext) wrap.appendChild(el('p', 'lnote', U.approx));
    const again = el('button', 'tgo', U.again); again.type = 'button';
    again.addEventListener('click', () => { calc = null; state = { n1: '', d1: '', t1: '', c1: '', n2: '', d2: '', t2: '', c2: '' }; renderForm(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    wrap.appendChild(again);
    stage.appendChild(wrap);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // animācijas: aplis un joslas
    const fg = ring.querySelector('.lr-fg');
    const go = () => {
      fg.style.strokeDashoffset = (C * (1 - c.overall / 100)).toFixed(1);
      bars.forEach(f => { f.style.width = f.dataset.w + '%'; });
      if (reduced()) { nv.textContent = c.overall; return; }
      const t0 = performance.now(), dur = 2400;
      (function tick(now) { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3); nv.textContent = Math.round(c.overall * e); if (p < 1 && phase === 'result') requestAnimationFrame(tick); else nv.textContent = c.overall; })(t0);
    };
    later(go, 120);
  }

  function open() {
    $('landing').hidden = true; $('sub').hidden = true;
    ['form', 'bar', 'result', 'tarot'].forEach(i => { $(i).hidden = true; });
    if (window.Tarot) window.Tarot.close();
    root.hidden = false; if (window.syncNav) window.syncNav();
    calc = null; state = { n1: '', d1: '', t1: '', c1: '', n2: '', d2: '', t2: '', c2: '' };
    document.title = '♥ ' + TXS.ui.title; renderForm();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function close() { if (root.hidden) return; root.hidden = true; clearTimers(); document.title = TXS.ui.title; }
  function relang(l) {
    L = l; D = window.LOVE[l]; U = D.ui; TXS = window.I18N[l];
    if (root.hidden) return;
    document.title = '♥ ' + TXS.ui.title;
    if (phase === 'form') renderForm(); else if (phase === 'result') renderResult();
  }
  window.Love = { open, close, relang };
})();

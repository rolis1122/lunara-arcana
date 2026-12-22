(function () {
  const $ = id => document.getElementById(id);
  const VS = '\uFE0E';
  const I18N = window.I18N;
  let LANG = 'lv', TX = I18N.lv, UI = TX.ui;
  const NS = 'http://www.w3.org/2000/svg';
  const pad = n => String(n).padStart(2, '0');

  // --- vietas ieteikumi rakstot ---
  const PBX = window.PlaceBox.create('place');
  $('placewrap').appendChild(PBX.el);
  function resetForm() {
    ['name', 'date', 'time'].forEach(i => { $(i).value = ''; });
    PBX.reset(); $('err').textContent = '';
  }

  const lonStr = (l) => { const s = Math.floor(l / 30), d = l - s * 30, dd = Math.floor(d), m = Math.floor((d - dd) * 60); return `${dd}°${pad(m)}′`; };
  const signOf = l => Math.floor(l / 30);
  const dative = i => TX.signIn[i];

  function el(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }

  // --- sākuma ekrāns ar dekoratīvu riteni ---
  (function () {
    const svg = $('deco'), c = 200;
    const pt = (a, r) => [c + r * Math.cos(a * Math.PI / 180), c + r * Math.sin(a * Math.PI / 180)];
    const g = el('g', { class: 'spin' }, svg);
    [190, 150, 105, 60].forEach((r, i) => el('circle', { cx: c, cy: c, r, class: 'dring' + (i === 0 ? ' outer' : '') }, g));
    for (let i = 0; i < 12; i++) {
      const a = i * 30 - 90, p1 = pt(a - 15, 190), p2 = pt(a - 15, 150);
      el('line', { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], class: 'dring' }, g);
      const q = pt(a, 170), t = el('text', { x: q[0], y: q[1], class: 'dglyph', 'text-anchor': 'middle', 'dominant-baseline': 'central', transform: `rotate(${a + 90} ${q[0]} ${q[1]})` }, g);
      t.textContent = TX.signGlyph[i] + VS;
    }
    [[-90, 30, 150], [-30, 90, 210]].forEach(tri => { const pts = tri.map(a => pt(a, 105)); el('polygon', { points: pts.map(p => p.join(',')).join(' '), class: 'dring tri' }, g); });
    const g2 = el('g', { class: 'spin rev' }, svg);
    ['☉', '☽', '☿', '♀', '♂', '♃', '♄'].forEach((s, i) => {
      const q = pt(i * 360 / 7, 82), t = el('text', { x: q[0], y: q[1], class: 'dplanet', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, g2); t.textContent = s + VS;
    });
    const mid = el('text', { x: c, y: c, class: 'dmid', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, svg); mid.textContent = '✦';
  })();
  // zvaigznes fonā
  (function () {
    const box = $('stars');
    for (let i = 0; i < 70; i++) {
      const d = document.createElement('i');
      d.style.left = Math.random() * 100 + '%'; d.style.top = Math.random() * 100 + '%';
      const z = 1 + Math.random() * 2.2; d.style.width = d.style.height = z + 'px';
      d.style.animationDelay = (Math.random() * 6) + 's'; d.style.animationDuration = (3 + Math.random() * 5) + 's';
      box.appendChild(d);
    }
  })();
  // taro kāršu vēdeklis
  (function () {
    const svg = $('fan'), sym = ['☽', '☉', '✦'];
    [[-16, 62, 14], [0, 85, 6], [16, 108, 14]].forEach(([rot, x, y], i) => {
      const g = el('g', { class: 'tc tc' + i, transform: `translate(${x + 24} ${y + 118}) rotate(${rot})` }, svg);
      const inner = el('g', {}, g);
      el('rect', { x: -32, y: -108, width: 64, height: 108, rx: 7, class: 'tcard' }, inner);
      el('rect', { x: -26, y: -102, width: 52, height: 96, rx: 4, class: 'tframe' }, inner);
      const t = el('text', { x: 0, y: -54, class: 'tsym', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, inner); t.textContent = sym[i] + VS;
      el('circle', { cx: 0, cy: -54, r: 20, class: 'tframe' }, inner);
    });
  })();
  function syncNav() {
    const inSec = $('landing').hidden;
    $('menuwrap').hidden = !inSec; $('endwrap').hidden = !inSec;
    if (!inSec) closeMenu();
  }
  window.syncNav = syncNav;
  function closeMenu() { $('menulist').hidden = true; $('menubtn').setAttribute('aria-expanded', 'false'); }
  function closeLang() { $('langlist').hidden = true; $('langcur').setAttribute('aria-expanded', 'false'); }
  function goHome() {
    $('result').hidden = true; $('bar').hidden = true; $('chat').hidden = true; $('form').hidden = true;
    if (window.Tarot) window.Tarot.close();
    if (window.Love) window.Love.close();
    $('landing').hidden = false; $('sub').hidden = false; $('err').textContent = ''; syncNav();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function openAstro() {
    resetForm(); $('landing').hidden = true; $('result').hidden = true; $('bar').hidden = true; $('sub').hidden = true;
    if (window.Tarot) window.Tarot.close(); if (window.Love) window.Love.close();
    $('form').hidden = false; syncNav();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function nav(w) {
    closeMenu();
    if (w === 'home') goHome();
    else if (w === 'astro') { goHome(); openAstro(); }
    else if (w === 'tarot') { goHome(); window.Tarot.open(); }
    else if (w === 'love') { goHome(); window.Love.open(); }
  }
  $('endhome').addEventListener('click', goHome);
  $('menubtn').addEventListener('click', e => { e.stopPropagation(); closeLang(); const o = $('menulist').hidden; $('menulist').hidden = !o; $('menubtn').setAttribute('aria-expanded', String(o)); });
  document.querySelectorAll('#menulist button').forEach(b => b.addEventListener('click', () => nav(b.dataset.go)));
  $('langcur').addEventListener('click', e => { e.stopPropagation(); closeMenu(); const o = $('langlist').hidden; $('langlist').hidden = !o; $('langcur').setAttribute('aria-expanded', String(o)); });
  document.addEventListener('click', e => { if (!e.target.closest('#menuwrap')) closeMenu(); if (!e.target.closest('#langs')) closeLang(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenu(); closeLang(); } });
  $('brand').addEventListener('click', goHome);
  $('brand').addEventListener('keydown', e => { if (e.key === 'Enter') goHome(); });
  $('start').addEventListener('click', openAstro);

  document.querySelectorAll('.path').forEach(p => {
    const act = () => { if (p.classList.contains('astro')) $('start').click(); else if (p.classList.contains('tarot')) window.Tarot.open(); else if (p.classList.contains('love')) window.Love.open(); };
    p.addEventListener('click', e => { if (e.target.closest('#start')) return; act(); });
    p.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
  });

  function drawWheel(ch) {
    const svg = $('wheel'); svg.innerHTML = '';
    const cx = 350, cy = 350, Ro = 335, Rz = 280, Rh = 175, Rp = 232;
    const base = ch.houses ? ch.houses.asc : 0;
    const P = (lon, r) => { const th = (180 + (lon - base)) * Math.PI / 180; return [cx + r * Math.cos(th), cy - r * Math.sin(th)]; };
    el('circle', { cx, cy, r: Ro, class: 'ring' }, svg); el('circle', { cx, cy, r: Rz, class: 'ring' }, svg); el('circle', { cx, cy, r: Rh, class: 'ring' }, svg);
    const elemCls = ['fire', 'earth', 'air', 'water'];
    for (let s = 0; s < 12; s++) {
      const a = P(s * 30, Ro), b = P(s * 30, Rz);
      el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 'ring' }, svg);
      // zodiaka segmenta fons
      const p1 = P(s * 30, Ro), p2 = P(s * 30 + 30, Ro), p3 = P(s * 30 + 30, Rz), p4 = P(s * 30, Rz);
      el('path', { d: `M${p1} A${Ro} ${Ro} 0 0 0 ${p2} L${p3} A${Rz} ${Rz} 0 0 1 ${p4} Z`, class: 'seg ' + elemCls[s % 4] }, svg);
      const g = P(s * 30 + 15, (Ro + Rz) / 2);
      const t = el('text', { x: g[0], y: g[1], class: 'zglyph', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, svg); t.textContent = TX.signGlyph[s] + VS;
    }
    // mājas
    if (ch.houses) {
      ch.houses.cusps.forEach((c, i) => {
        const a = P(c, Rz), b = P(c, Rh);
        const main = i % 3 === 0;
        el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: main ? 'cusp main' : 'cusp' }, svg);
        const nxt = ch.houses.cusps[(i + 1) % 12];
        let mid = c + ((nxt - c + 360) % 360) / 2;
        const n = P(mid, Rh + 18);
        const t = el('text', { x: n[0], y: n[1], class: 'hnum', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, svg); t.textContent = i + 1;
      });
      [['ASC', ch.houses.asc], ['MC', ch.houses.mc], ['DSC', ch.houses.asc + 180], ['IC', ch.houses.mc + 180]].forEach(([n, l]) => {
        const q = P(l, Ro + 14); const t = el('text', { x: q[0], y: q[1], class: 'axis', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, svg); t.textContent = n;
      });
    }
    // aspekti
    ch.aspects.forEach(a => {
      const p = P(ch.planets[a.a].lon, Rh), q = P(ch.planets[a.b].lon, Rh);
      el('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], class: 'asp ' + a.type }, svg);
    });
    // planētas ar attālināšanu
    const keys = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto', 'Node'];
    const arr = keys.map(k => ({ k, lon: ch.planets[k].lon, pos: ch.planets[k].lon })).sort((a, b) => a.lon - b.lon);
    const MIN = 9;
    for (let it = 0; it < 80; it++) {
      for (let i = 0; i < arr.length; i++) {
        const j = (i + 1) % arr.length; let d = arr[j].pos - arr[i].pos; if (d < 0) d += 360;
        if (d < MIN && arr.length > 1) { const push = (MIN - d) / 2; arr[i].pos -= push; arr[j].pos += push; }
      }
    }
    arr.forEach(o => {
      const a = P(o.lon, Rz), b = P(o.lon, Rz - 8); el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 'tick' }, svg);
      const g = P(o.pos, Rp);
      const t = el('text', { x: g[0], y: g[1], class: 'pglyph ' + o.k, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, svg); t.textContent = TX.planetGlyph[o.k] + VS;
      const tt = el('title', {}, t); tt.textContent = TX.planetNames[o.k] + ' ' + TX.signs[signOf(o.lon)] + ' ' + lonStr(o.lon % 30 + signOf(o.lon) * 30 - signOf(o.lon) * 30);
      const dg = P(o.pos, Rp - 25);
      const d = el('text', { x: dg[0], y: dg[1], class: 'pdeg', 'text-anchor': 'middle', 'dominant-baseline': 'central' }, svg);
      d.textContent = Math.floor(o.lon % 30) + '°' + (ch.planets[o.k].retro ? '℞' : '');
    });
  }

  function h(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }

  let last = null;
  const openTopics = new Set();
  function aspectLines(ch, planet, others) {
    const res = [];
    ch.aspects.forEach(a => {
      const other = a.a === planet ? a.b : a.b === planet ? a.a : null;
      if (other && others.includes(other)) res.push(`<b>${TX.planetNames[planet]} ${TX.aspectGlyph[a.type]} ${TX.planetNames[other]}</b> (${TX.aspectNames[a.type]}): ${UI.these} ${TX.aspectMeaning[a.type]}.`);
    });
    return res;
  }

  const CHAT_ENABLED = false; // čats izslēgts (tērē Claude limitus); ieslēgt: true
  const ai = { sample: null, ctx: '', hist: [], busy: false };
  function render(ch, name, opts) {
    opts = opts || {};
    const pl = ch.planets, hs = ch.houses;
    const houseOf = k => hs ? AstroCalc.houseOf(pl[k].lon, hs.cusps) : null;
    last = { ch, name };
    drawWheel(ch);

    // tabula
    const rows = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto', 'Node'].map(k => {
      const l = pl[k].lon, s = signOf(l);
      return `<tr><td class="g">${TX.planetGlyph[k]}${VS}</td><td>${TX.planetNames[k]}</td><td>${TX.signGlyph[s]}${VS} ${TX.signs[s]}</td><td>${lonStr(l - s * 30)}${pl[k].retro ? ' ℞' : ''}</td><td>${hs ? UI.house(houseOf(k)) : '–'}</td></tr>`;
    });
    if (hs) {
      rows.unshift(`<tr><td class="g">↑</td><td>${UI.asc}</td><td>${TX.signGlyph[signOf(hs.asc)]}${VS} ${TX.signs[signOf(hs.asc)]}</td><td>${lonStr(hs.asc - signOf(hs.asc) * 30)}</td><td>${UI.house(1)}</td></tr>`);
      rows.push(`<tr><td class="g">MC</td><td>${UI.mc}</td><td>${TX.signGlyph[signOf(hs.mc)]}${VS} ${TX.signs[signOf(hs.mc)]}</td><td>${lonStr(hs.mc - signOf(hs.mc) * 30)}</td><td>${UI.house(10)}</td></tr>`);
    }
    $('table').innerHTML = '<tr><th></th>' + UI.th.map(x => '<th>' + x + '</th>').join('') + '</tr>' + rows.join('');

    // interpretācijas
    const box = $('texts'); box.innerHTML = '';
    if (!opts.keep) openTopics.clear();
    let tn = 0;
    function card(title, items, cls) {
      const c = h('section', 'card ' + (cls || '')); c.appendChild(h('h3', '', title));
      items.forEach(t => c.appendChild(h('p', '', t))); box.appendChild(c);
    }
    // tēmu karte: aizvērta ar zelta bultiņu, atveras uz klikšķa
    function topic(title, items, cls) {
      const key = tn++;
      const b = h('div', 'lth ' + (cls || '')); b.style.setProperty('--d', (key * 0.1) + 's');
      const hd = h('button', 'ltop'); hd.type = 'button';
      const tt = h('span', 'ltt'); tt.textContent = title; hd.appendChild(tt);
      const car = h('span', 'lcar'); car.textContent = '▾'; hd.appendChild(car);
      const body = h('div', 'lbody'); items.forEach(t => body.appendChild(h('p', '', t)));
      const set = o => { body.hidden = !o; b.classList.toggle('open', o); hd.setAttribute('aria-expanded', String(o)); if (o) openTopics.add(key); else openTopics.delete(key); };
      hd.addEventListener('click', () => set(body.hidden));
      b.appendChild(hd); b.appendChild(body); box.appendChild(b);
      set(openTopics.has(key));
    }
    const sS = signOf(pl.Sun.lon), sM = signOf(pl.Moon.lon), sV = signOf(pl.Venus.lon), sMa = signOf(pl.Mars.lon), sJ = signOf(pl.Jupiter.lon);
    const PN = TX.planetNames, pIn = (k, i) => UI.pIn(PN[k], i), R = k => pl[k].retro ? ' (℞)' : '';
    // īss kopsavilkums augšā, garie teksti zemāk tematu kartēs
    const sum = [`<b>☉${VS} ${pIn('Sun', sS)}</b>`, `<b>☽${VS} ${pIn('Moon', sM)}</b>`];
    if (hs) sum.push(`<b>↑ ${UI.pIn(UI.asc, signOf(hs.asc))}</b>`);
    card(UI.cOverall, sum, 'sumcard');
    const tap = h('p', 'ltap'); tap.textContent = '▾ ' + UI.tapTheme; box.appendChild(tap);
    const base = [`<b>☉${VS} ${pIn('Sun', sS)}.</b> ${TX.sun[sS]}`, `<b>☽${VS} ${pIn('Moon', sM)}.</b> ${TX.moon[sM]}`];
    if (hs) base.push(`<b>↑ ${UI.pIn(UI.asc, signOf(hs.asc))}.</b> ${TX.asc[signOf(hs.asc)]}`);
    topic(UI.cPers, base);

    const vh = houseOf('Venus');
    const love = [`<b>♀${VS} ${pIn('Venus', sV)}${R('Venus')}.</b> ${TX.venus[sV]}`];
    if (hs) love.push(`<b>${UI.pHouse(PN.Venus, vh)}</b>${UI.themes(TX.houseThemes[vh - 1])}. ${TX.venusHouse[vh - 1]}`);
    love.push(`<b>♂${VS} ${pIn('Mars', sMa)}${R('Mars')}.</b> ${TX.mars[sMa]}`);
    love.push(UI.moonLove(`<b>☽${VS} ${pIn('Moon', sM)}</b>`) + TX.moon[sM].charAt(0).toLowerCase() + TX.moon[sM].slice(1));
    if (hs) love.push(`<b>${UI.seventh(dative(signOf(hs.asc + 180)))}.</b> ${TX.descendant[signOf(hs.asc + 180)]}`);
    const la = aspectLines(ch, 'Venus', ['Mars', 'Jupiter', 'Saturn', 'Neptune', 'Pluto', 'Uranus', 'Moon', 'Sun']);
    if (la.length) { love.push(`<b>${UI.aspHead(PN.Venus)}</b>`); la.forEach(x => love.push('• ' + x)); }
    topic(UI.cLove, love, 'love');

    const luck = [`<b>♃${VS} ${pIn('Jupiter', sJ)}${R('Jupiter')}.</b> ${TX.jupiter[sJ]}`];
    if (hs) luck.push(`<b>${UI.pHouse(PN.Jupiter, houseOf('Jupiter'))}.</b> ${TX.jupiterHouse[houseOf('Jupiter') - 1]}`);
    const ja = aspectLines(ch, 'Jupiter', ['Sun', 'Moon', 'Venus', 'Mars', 'Saturn', 'Mercury', 'Uranus', 'Neptune', 'Pluto']);
    if (ja.length) { luck.push(`<b>${UI.aspHead(PN.Jupiter)}</b>`); ja.forEach(x => luck.push('• ' + x)); }
    luck.push(`<b>♄${VS} ${UI.satLine(pIn('Saturn', signOf(pl.Saturn.lon)), hs ? houseOf('Saturn') : null)}.</b> ${TX.saturn}`);
    topic(UI.cLuck, luck, 'luck');

    const TP = window.TOPICS[LANG];
    const workSign = hs ? signOf(hs.mc) : sS;
    const work = [`<b>${hs ? UI.pIn(UI.mc, workSign) : pIn('Sun', sS)}.</b> ${TP.work[workSign]}`];
    topic(UI.cWork, work);
    topic(UI.cMoney, [`<b>♀${VS} ${pIn('Venus', sV)}.</b> ${TP.money[sV]}`]);

    const extra = [];
    const retros = Object.keys(pl).filter(k => pl[k].retro && !['Uranus', 'Neptune', 'Pluto'].includes(k));
    if (retros.length) extra.push(`<b>℞ ${UI.retroList}:</b> ${retros.map(k => PN[k]).join(', ')}. ${TX.retro}`);
    extra.push(`<b>☊ ${pIn('Node', signOf(pl.Node.lon))}.</b> ${TX.nodeText}`);
    topic(UI.cExtra, extra);

    $('info').textContent = UI.info(name, ch.utc.toISOString().slice(0, 16).replace('T', ' '), (ch.offset >= 0 ? '+' : '−') + Math.abs(ch.offset / 60)) + (ch.unknownTime ? UI.infoNoTime : UI.infoHouses(hs.type));
    $('form').hidden = true; $('sub').hidden = true;
    $('who').textContent = '👤 ' + (name || UI.guest) + ' · ' + $('date').value.split('-').reverse().join('.') + (ch.unknownTime ? '' : ' ' + $('time').value) + ' · ' + (PBX.label || UI.otherPlace);
    $('bar').hidden = false;
    $('result').hidden = false;
    if (!opts.keep) $('result').scrollIntoView({ behavior: 'smooth', block: 'start' });
    const E = I18N.en;
    const L = Object.keys(pl).map(k => `${E.planetNames[k]}: ${E.signs[signOf(pl[k].lon)]} ${Math.floor(pl[k].lon % 30)}°${pl[k].retro ? ' (retrograde)' : ''}${hs ? ', house ' + houseOf(k) : ''}`);
    if (hs) L.unshift(`Ascendant: ${E.signs[signOf(hs.asc)]} ${Math.floor(hs.asc % 30)}°; Midheaven: ${E.signs[signOf(hs.mc)]} ${Math.floor(hs.mc % 30)}°`);
    ai.ctx = (name ? 'Name: ' + name + '\n' : '') + L.join('\n') + '\nAspects: ' + ch.aspects.map(a => `${E.planetNames[a.a]} ${E.aspectNames[a.type]} ${E.planetNames[a.b]}`).join('; ') + (ch.unknownTime ? '\n(Birth time unknown, houses not calculated.)' : '');
    if (!opts.keep) { ai.hist = []; $('msgs').innerHTML = ''; }
    if (ai.sample && CHAT_ENABLED) $('chat').hidden = false;
  }

  $('go').addEventListener('click', () => {
    const err = $('err'); err.textContent = '';
    const d = $('date').value, t = $('time').value, un = !t;
    if (!d) { err.textContent = UI.errDate; return; }
    const [y, mo, dd] = d.split('-').map(Number); const [hh, mi] = (t || '12:00').split(':').map(Number);
    let inp = { y, mo, d: dd, h: hh, mi, unknownTime: un };
    const finish = () => { try { render(AstroCalc.chart(inp), $('name').value.trim()); } catch (e) { err.textContent = UI.errCalc(e.message); } };
    if (!PBX.typed) { err.textContent = UI.errPlaceEmpty; return; }
    PBX.resolve(ok => {
      if (!ok) { err.textContent = UI.errPlace; return; }
      const c = JSON.parse(PBX.value); Object.assign(inp, { lat: c[1], lon: c[2], tz: c[3] }); finish();
    });
  });
  function addMsg(role, text) { const d = h('div', 'msg ' + role); d.textContent = text; $('msgs').appendChild(d); $('msgs').scrollTop = $('msgs').scrollHeight; return d; }
  async function ask() {
    const q = $('q').value.trim(); if (!q || ai.busy) return;
    if (!ai.sample) { addMsg('bot', UI.chatNA); return; }
    ai.busy = true; $('q').value = ''; addMsg('user', q); ai.hist.push({ role: 'user', content: q });
    const out = addMsg('bot', UI.thinking);
    const sys = 'You are a friendly astrology assistant. Reply in ' + UI.aiLang + ', simply and warmly, briefly (up to about 150 words), based on this birth chart. ' +
      'Astrology is entertainment and a tool for self-reflection: do not claim to predict the future and give no medical or financial advice. If the question is not about astrology or the chart, kindly steer back to it.\n\nCHART:\n' + ai.ctx +
      '\n\nCONVERSATION:\n' + ai.hist.slice(-10).map(m => (m.role === 'user' ? 'User: ' : 'Assistant: ') + m.content).join('\n') + '\n\nAnswer the last user message in ' + UI.aiLang + '.';
    try {
      const r = await ai.sample(sys, { onText: ({ text }) => { out.textContent = text; $('msgs').scrollTop = $('msgs').scrollHeight; } });
      out.textContent = r.text; ai.hist.push({ role: 'assistant', content: r.text });
    } catch (e) { out.textContent = e && e.code === 'rate_limited' ? UI.chatRate : e && e.code === 'not_granted' ? UI.chatDenied : UI.chatErr; ai.hist.pop(); }
    ai.busy = false; $('msgs').scrollTop = $('msgs').scrollHeight;
  }
  $('send').addEventListener('click', ask);
  $('q').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); ask(); } });

  // --- valoda ---
  function setLang(l) {
    LANG = l; TX = I18N[l]; UI = TX.ui;
    document.documentElement.lang = UI.htmlLang; document.title = UI.title;
    document.querySelectorAll('[data-i18n]').forEach(e => { e.textContent = UI[e.dataset.i18n]; });
    document.querySelectorAll('[data-i18n-ph]').forEach(e => { e.placeholder = UI[e.dataset.i18nPh]; });
    document.querySelectorAll('#langlist button').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
    const cur = document.querySelector('#langlist button[data-lang="' + l + '"]');
    $('langflag').innerHTML = cur.querySelector('svg').outerHTML.replace(/ukc/g, 'ukc2'); $('langcode').textContent = cur.textContent.trim();
    $('disc').textContent = TX.disclaimer;
    window.PlaceBox.setLang(l);
    if (window.Tarot) window.Tarot.relang(l);
    if (window.Love) window.Love.relang(l);
    if (last && !$('result').hidden) render(last.ch, last.name, { keep: true });
  }
  document.querySelectorAll('#langlist button').forEach(b => b.addEventListener('click', () => { setLang(b.dataset.lang); closeLang(); try { localStorage.setItem('lang', b.dataset.lang); } catch (e) {} }));
  // pirmajā reizē pēc ierīces valodas (LV/EN/RU), citādi angļu; ar roku izvēlētā valoda tiek atcerēta
  let startLang = ''; try { startLang = localStorage.getItem('lang') || ''; } catch (e) {}
  if (!['lv', 'en', 'ru'].includes(startLang)) { const n = String((navigator.languages && navigator.languages[0]) || navigator.language || 'en').slice(0, 2).toLowerCase(); startLang = ['lv', 'en', 'ru'].includes(n) ? n : 'en'; }
  setLang(startLang);

  // --- Claude pieejamība (čatam un vietas meklēšanai) ---
  (async function () {
    if (!window.claude || !window.claude.use) return;
    try { ai.sample = await window.claude.use('sample'); } catch (e) {}
    if (ai.sample && CHAT_ENABLED && !$('result').hidden) $('chat').hidden = false;
  })();
})();

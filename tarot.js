// Taro sadaļa: jautājums, kāršu jaukšana, izvēle, apgriešana, nozīme
(function () {
  const $ = id => document.getElementById(id);
  const root = $('tarot');
  if (!root) return;
  let L = 'lv', D = window.TAROT.lv, U = D.ui;
  let spread = 'quick', phase = 'ask', question = '', picked = [], deck = [], need = 1, busy = false, timers = [];
  const SUITSYM = ['♥', '♠', '♦', '♣'];
  const MAJSYM = ['☉','☿','☽','♀','♈','♉','♥','♐','♌','☊','♃','⚖','♆','☠','♒','♑','♂','✦','☾','☀','♇','♄'];
  const ROMAN = ['0','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI'];
  const VS = '\uFE0E';

  function cname(id) {
    if (id < 22) return D.majors[id][0];
    const s = Math.floor((id - 22) / 14), r = (id - 22) % 14;
    if (L === 'en') return D.ranks[r] + ' of ' + D.suits[s];
    if (L === 'lv') return D.suits[s] + ' ' + D.ranks[r];
    return D.ranks[r] + ' ' + D.suits[s];
  }
  function ctext(id, rev) {
    const X = window.TAROT_X[L];
    if (id < 22) return rev ? X.majorsRev[id] : D.majors[id][1];
    const s = Math.floor((id - 22) / 14), r = (id - 22) % 14;
    if (rev) { const t = X.rankRev[r]; return X.suitArea[s] + t.charAt(0).toUpperCase() + t.slice(1) + '.'; }
    return D.minors[s][r];
  }
  const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };
  function later(fn, ms) { const t = setTimeout(fn, ms); timers.push(t); return t; }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }

  function faceEl(id, rev) {
    const f = el('div', 'tface'); const w = el('div', 'tfin' + (rev ? ' rev' : '')); f.appendChild(w);
    const major = id < 22;
    if (window.TAROT_IMG) { f.classList.add('timg'); const im = el('img', 'tpic'); im.src = 'cards/c' + String(id).padStart(2, '0') + '.webp' + (window.AV ? '?v=' + window.AV : ''); im.alt = ''; im.draggable = false; w.appendChild(im); w.appendChild(el('div', 'tnm', cname(id))); return f; }
    w.appendChild(el('div', 'tnum', major ? ROMAN[id] : D.ranks[(id - 22) % 14]));
    if (window.TAROT_ART) { const a = el('div', 'tart'); a.innerHTML = window.TAROT_ART(id); w.appendChild(a); }
    else w.appendChild(el('div', 'tsymb', (major ? MAJSYM[id] : SUITSYM[Math.floor((id - 22) / 14)]) + VS));
    w.appendChild(el('div', 'tnm', cname(id)));
    return f;
  }
  function backEl() { const b = el('div', 'tback'); b.appendChild(el('div', 'tbsym', '✦')); return b; }


  // ---------- jautājuma tēma (vietēji, bez AI) ----------
  const SCORE = [1,1,0,2,1,1,2,2,2,0,1,1,0,-1,1,-2,-2,2,-1,2,1,2,
    2,2,2,-1,-1,1,0,-1,2,2,1,1,1,1,   // kausi
    1,0,-2,0,-2,1,-1,-1,-2,-2,0,0,0,1, // zobeni
    2,0,1,0,-2,1,0,1,2,2,1,1,1,2,     // monētas
    2,1,1,2,-1,2,1,1,0,-1,1,1,1,1];   // zizļi
  const ARCH = { 4: [0,1,4,7,8], 5: [2,5,9,12,18], 6: [3,6,14,17,19,21], 7: [10,11,13,15,16,20] };
  function grp(id) { if (id >= 22) return Math.floor((id - 22) / 14); for (const k in ARCH) if (ARCH[k].indexOf(id) >= 0) return +k; return 5; }
  function sc(d) { const v = SCORE[d.id] || 0; return d.rev ? (v > 0 ? -v * 0.5 : v * 0.5 - (v === 0 ? 0.25 : 0)) : v; }
  const esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const norm = x => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ё/g, 'е');
  const reCache = {};
  function stemHit(t, st) {
    let re = reCache[st];
    if (!re) {
      const whole = st.slice(-1) === '='; let b = norm(whole ? st.slice(0, -1) : st);
      const pre = whole ? '(^|[^\\p{L}])' : b.length >= 5 ? '' : '(^|[^\\p{L}])\\p{L}{0,4}'; // priedēkļi: ap-, iz-, no-, по-, за- ...
      re = reCache[st] = new RegExp(pre + esc(b) + (whole ? '($|[^\\p{L}])' : ''), 'u');
    }
    return re.test(t);
  }
  // nelielu drukas kļūdu tolerance (tikai garākiem vārdiem, ja precīzi nekas netika atrasts)
  function lev1(a, b) { // vai rediģēšanas attālums <= 1
    if (a === b) return true; const d = a.length - b.length; if (d > 1 || d < -1) return false;
    let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
    if (d === 0) return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
    return d > 0 ? a.slice(i + 1) === b.slice(i) : b.slice(i + 1) === a.slice(i);
  }
  function fuzzyHit(t, st) {
    st = norm(st); if (st.slice(-1) === '=' || st.length < 6 || st.indexOf(' ') >= 0) return false;
    return t.split(/[^\p{L}]+/u).some(w => {
      if (w.length < 5) return false;
      for (let a = 0; a + st.length - 1 <= w.length; a++) for (let L2 = st.length - 1; L2 <= st.length + 1; L2++) if (a + L2 <= w.length && lev1(w.slice(a, a + L2), st)) return true;
      return false;
    });
  }
  function analyse(q) {
    const t = norm(q || '').replace(/\s+/g, ' ').trim() + ' ';
    const sc2 = {}; let best = null, bs = 0;
    ['lv', 'en', 'ru'].forEach(l => { const T = window.TT && window.TT[l]; if (!T) return;
      T.order.forEach(k => { let n = 0; T.topics[k].stems.forEach(st => { if (stemHit(t, st)) n++; }); if (n) sc2[k] = (sc2[k] || 0) + n; }); });
    if (!Object.keys(sc2).length) ['lv', 'en', 'ru'].forEach(l => { const T = window.TT && window.TT[l]; if (!T) return;
      T.order.forEach(k => { let n = 0; T.topics[k].stems.forEach(st => { if (fuzzyHit(t, st)) n++; }); if (n) sc2[k] = (sc2[k] || 0) + n; }); });
    window.TT.lv.order.forEach(k => { if ((sc2[k] || 0) > bs) { bs = sc2[k]; best = k; } });
    let type = null;
    const has = (l, key) => window.TT[l].qtype[key].some(w => t.indexOf(norm(w)) >= 0);
    ['lv', 'en', 'ru'].forEach(l => { if (!type && has(l, 'when')) type = 'when'; });
    if (!type) ['lv', 'en', 'ru'].forEach(l => { if (!type && has(l, 'act')) type = 'act'; });
    if (!type) {
      ['lv', 'en', 'ru'].forEach(l => { if (type) return; const T = window.TT[l];
        if (l === 'ru') { if (T.qtype.yesno.some(w => (' ' + t).indexOf(norm(w)) >= 0)) type = 'yes'; }
        else if (T.qtype.yesno.some(w => t.indexOf(norm(w)) === 0)) type = 'yes'; });
    }
    return { topic: best, type };
  }
  let ana = { topic: null, type: null };
  { const ks = document.createElement('script'); ks.src = 'tarot-keys.js'; document.head.appendChild(ks); }
  function keyOnly(d) {
    const K = window.TK && window.TK[L]; if (!K) return '';
    const i = d.rev ? 1 : 0;
    if (d.id < 22) return K.maj[d.id][i];
    const s = Math.floor((d.id - 22) / 14), r = (d.id - 22) % 14; return K.suit[s] + ': ' + K.rank[r][i];
  }
  function keyLine(d) { const K = window.TK && window.TK[L]; if (!K || !ana.topic) return ''; const k = keyOnly(d); return k.charAt(0).toUpperCase() + k.slice(1) + '. '; }
  function themeLine() { // kopsavilkums no konkrētajām kārtīm
    const K = window.TK && window.TK[L]; if (!K || !ana.topic) return '';
    const labs = posLabels(), n = picked.length; let idx = [];
    if (n <= 3) idx = picked.map((_, i) => i);
    else { let m = 1; picked.forEach((d, i) => { if (i > 0 && i < n - 1 && Math.abs(sc(d)) >= Math.abs(sc(picked[m]))) m = i; }); idx = [0, m, n - 1]; }
    const parts = idx.map(i => keyOnly(picked[i]) + (n > 1 && n <= 3 ? ' (' + labs[i].toLowerCase() + ')' : ''));
    return K.themes + ' ' + parts.join('; ') + '. ';
  }
  function topicAdv(d) { const T = window.TT[L]; if (!ana.topic || !T) return ''; const a = T.adv[ana.topic][grp(d.id)]; const v = SCORE[d.id] || 0, hard = v <= -1; const K = window.TK && window.TK[L];
    if (v === 0 && K && K.neutral) return keyLine(d) + K.neutral[ana.topic][d.rev ? 1 : 0];
    return a ? keyLine(d) + a[(d.rev !== hard) ? 1 : 0] : ''; }
  // vai teksts izskatās pēc jautājuma (nevis viens vārds): vismaz 3 vārdi, vai 2 vārdi ar jautājuma zīmi / jautājuma veidu
  function looksLikeQ(q) {
    const s = (q || '').trim(); if (!s) return false;
    const words = s.split(/[^\p{L}\p{N}]+/u).filter(Boolean).length;
    if (words >= 3) return true;
    return words === 2 && (s.indexOf('?') >= 0 || !!analyse(s).type || /^(vai|kas|ko|kā|kur|kad|kāpēc|cik|kurš|kura|will|should|can|what|how|why|when|where|who|is|are|do|does|что|как|почему|когда|где|кто|будет|стоит)\b/iu.test(s));
  }
  function analyseQ(q) { return looksLikeQ(q) ? analyse(q) : { topic: null, type: null }; }
  function badgeUpdate(box, text) {
    const a = analyseQ(text), T = window.TT[L];
    box.className = 'ttopic' + (a.topic ? ' on' : '');
    box.textContent = a.topic ? T.topics[a.topic].sym : ''; box.title = a.topic ? T.topics[a.topic].name : '';
  }

  { const st = document.createElement('style'); st.textContent = '.ttopic{font-size:28px;line-height:1.2;min-height:34px}.tq .ttopic{font-size:26px;min-height:0}'; document.head.appendChild(st); }
  const stage = $('tstage');

  function posLabels() { return D.pos[spread === 'heart' && ana.topic === 'love' ? 'heartLove' : spread]; }

  function renderAsk() {
    phase = 'ask'; clearTimers(); stage.innerHTML = '';
    const box = el('div', 'tbox');
    box.appendChild(el('h2', 'ttitle', U.title));
    box.appendChild(el('label', null, U.ask)).setAttribute('for', 'tq');
    const ta = el('textarea'); ta.id = 'tq'; ta.rows = 3; ta.placeholder = U.ph; ta.value = question; box.appendChild(ta);
    const badge = el('div', 'ttopic'); box.appendChild(badge);
    let bt = 0; ta.addEventListener('input', () => { clearTimeout(bt); bt = setTimeout(() => badgeUpdate(badge, ta.value), 600); }); badgeUpdate(badge, ta.value);
    box.appendChild(el('div', 'tlbl', U.spreadLbl));
    const pills = el('div', 'tspreads');
    const dsc = el('div', 'tsdesc', U['d' + {quick:'Q',heart:'H',cross:'C'}[spread]]);
    [['quick', U.sQ, U.cQ, 1], ['heart', U.sH, U.cH, 3], ['cross', U.sC, U.cC, 5]].forEach(([k, txt, cap, n]) => {
      const b = el('button', 'tsp' + (spread === k ? ' on' : '')); b.type = 'button';
      const ic = el('div', 'tspi ' + k);
      for (let i = 0; i < n; i++) { const c = el('i', 'mc'); if (k === 'heart' && i === 1) c.textContent = '♥'; ic.appendChild(c); }
      b.appendChild(ic); b.appendChild(el('span', 'tspt', txt)); b.appendChild(el('span', 'tspc', cap));
      b.addEventListener('click', () => { spread = k; pills.querySelectorAll('.tsp').forEach(x => x.classList.remove('on')); b.classList.add('on'); dsc.textContent = U['d' + {quick:'Q',heart:'H',cross:'C'}[k]]; });
      pills.appendChild(b);
    });
    box.appendChild(pills); box.appendChild(dsc);
    const go = el('button', 'tgo', U.begin); go.type = 'button';
    const err = el('div', 'terr'); 
    go.addEventListener('click', () => { const q = ta.value.trim(); if (!q) { err.textContent = U.errQ; ta.focus(); return; } question = q; ana = analyseQ(q); startShuffle(); });
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); go.click(); } });
    box.appendChild(go); box.appendChild(err);
    stage.appendChild(box);
  }

  function qBlock() {
    const q = el('div', 'tq'); q.appendChild(el('div', 'tqlbl', U.yourQ)); q.appendChild(el('div', 'tqtxt', '“' + question + '”')); if (ana.topic) q.appendChild(el('div', 'ttopic on', window.TT[L].topics[ana.topic].sym)); return q;
  }

  const MIN_MS = 1000, MAX_MS = 5000;
  function startShuffle() {
    phase = 'shuffle'; picked = []; need = posLabels().length;
    stage.innerHTML = '';
    stage.appendChild(qBlock());
    const wrap = el('div', 'thold'); wrap.setAttribute('role', 'button'); wrap.tabIndex = 0;
    const OV = 'M100 6 A94 124 0 1 1 99.99 6';
    wrap.innerHTML = '<svg class="tring" viewBox="0 0 200 260" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="trg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f08fb0"/><stop offset="1" stop-color="#e8c46a"/></linearGradient></defs><path id="tro" class="tr-bg" d="' + OV + '"/><path id="trp" class="tr-fg" d="' + OV + '" pathLength="100"/>' +
      [0, 1, 2].map(k => '<circle class="tr-dot" r="' + (2.6 - k * 0.5) + '"><animateMotion dur="7s" begin="' + (-k * 2.33) + 's" repeatCount="indefinite"><mpath href="#tro"/></animateMotion></circle>').join('') + '</svg><i class="thead"></i>';
    const d = el('div', 'tdeck');
    d.appendChild(el('div', 'tdshadow'));
    const spin = el('div', 'tspin'), orb = el('div', 'torb');
    d.appendChild(el('div', 'tglow'));
    for (let i = 0; i < 14; i++) { const c = el('div', 'tdc'); c.style.setProperty('--i', i); c.style.setProperty('--s', i % 2 ? 1 : -1); c.style.setProperty('--z', i); c.style.setProperty('--b', ((i - 6.5) * 8.6) + 'deg'); c.appendChild(backEl()); spin.appendChild(c); }
    d.appendChild(spin);
    for (let i = 0; i < 12; i++) { const s = el('i', null, i % 3 ? '✦' : '✧'); s.style.setProperty('--a', (i * 30) + 'deg'); s.style.setProperty('--r', (120 + (i % 3) * 22) + 'px'); s.style.setProperty('--d', (i * -0.25) + 's'); s.style.fontSize = (9 + (i % 4) * 4) + 'px'; orb.appendChild(s); }
    d.appendChild(orb);
    wrap.appendChild(d);
    stage.appendChild(wrap);
    const msg = el('div', 'tmsg', U.hold); stage.appendChild(msg);
    const trp = wrap.querySelector('#trp'), head = wrap.querySelector('.thead');
    let t0 = 0, raf = 0, holding = false, ang = 0, last = 0;
    const tick = () => {
      const now = performance.now(), t = now - t0, p = Math.min(1, t / MAX_MS), dt = Math.min(50, now - last); last = now;
      trp.style.strokeDashoffset = 100 - p * 100;
      { const th = -Math.PI / 2 + p * 2 * Math.PI, W = wrap.clientWidth, H = wrap.clientHeight - 6;
        head.style.left = ((100 + 94 * Math.cos(th)) / 200 * W) + 'px'; head.style.top = (6 + (130 + 124 * Math.sin(th)) / 260 * H) + 'px'; }
      wrap.classList.toggle('ok', t >= MIN_MS);
      if (t >= MAX_MS) { end(); return; }
      raf = requestAnimationFrame(tick);
    };
    const begin = e => {
      if (holding || phase !== 'shuffle') return; e.preventDefault();
      holding = true; t0 = last = performance.now(); wrap.classList.add('on'); msg.textContent = U.holding;
      if (navigator.vibrate) { try { navigator.vibrate(25); } catch (x) {} }
      raf = requestAnimationFrame(tick);
    };
    const end = () => {
      if (!holding) return; holding = false; cancelAnimationFrame(raf);
      const t = performance.now() - t0; wrap.classList.remove('on');
      if (t < MIN_MS) { trp.style.strokeDashoffset = 100; wrap.classList.remove('ok'); msg.textContent = U.tooShort; return; }
      phase = 'release'; wrap.classList.add('burst');
      if (navigator.vibrate) { try { navigator.vibrate([30, 40, 60]); } catch (x) {} }
      deck = Array.from({ length: 78 }, (_, i) => i).map(id => ({ id, rev: Math.random() < 0.35 }));
      for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
      msg.textContent = '';
      for (let i = 0; i < 26; i++) {
        const p = el('i', 'tspark'); p.style.left = (10 + Math.random() * 80) + '%'; p.style.bottom = (30 + Math.random() * 40) + '%';
        p.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px'); p.style.setProperty('--dy', (70 + Math.random() * 110) + 'px');
        p.style.animationDelay = (Math.random() * 0.5) + 's'; p.style.fontSize = (8 + Math.random() * 10) + 'px'; p.textContent = '✦'; d.appendChild(p);
      }
      later(spread !== 'quick' ? () => renderCross(false) : renderPick, 1500);
    };
    wrap.addEventListener('pointerdown', begin);
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => wrap.addEventListener(ev, end));
    wrap.addEventListener('contextmenu', e => e.preventDefault());
    wrap.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !holding) begin(e); });
    wrap.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') end(); });
  }

  // ---------- Likteņa krusts: 10 kārtis izklājas pašas ----------
  function renderCross(instant) {
    const big10 = spread === 'cross', labs = posLabels(), N = labs.length;
    phase = 'deal'; clearTimers(); busy = false; stage.innerHTML = ''; need = N;
    picked = deck.slice(0, N);
    stage.appendChild(qBlock());
    const msg = el('div', 'tmsg', instant ? '' : U.dealing); stage.appendChild(msg);
    const grid = el('div', big10 ? 'tcross' : 'trow3'), flips = [];
    labs.forEach((lab, i) => {
      const s = el('div', 'tcs ' + (big10 ? 'c' : 'h') + (i + 1)); if (big10) s.appendChild(el('div', 'tcn', String(i + 1))); else s.appendChild(el('div', 'tposl', lab));
      const h = el('div', 'tholder'); const f = el('div', 'tflip'), inn = el('div', 'tfi');
      inn.appendChild(backEl()); inn.appendChild(faceEl(picked[i].id, picked[i].rev)); f.appendChild(inn); h.appendChild(f); s.appendChild(h);
      grid.appendChild(s); flips.push(f);
    });
    stage.appendChild(grid);
    const res = el('div', 'tres'); res.id = 'tres'; stage.appendChild(res);
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const showText = i => {
      const d = picked[i];
      if (!big10) {
        const blk = el('div', 'tblk');
        blk.appendChild(el('div', 'tbpos', labs[i]));
        blk.appendChild(el('h3', 'tbname', cname(d.id) + (d.rev ? ' · ' + U.rev : '')));
        blk.appendChild(el('p', 'tbtext', ctext(d.id, d.rev)));
        const ta3 = topicAdv(d); if (ta3) blk.appendChild(el('p', 'tbtext ttadv', window.TT[L].topics[ana.topic].sym + '  ' + ta3));
        res.appendChild(blk); return blk;
      }
      const blk = el('div', 'tblk tcol');
      const hd = el('button', 'tchd'); hd.type = 'button'; hd.setAttribute('aria-expanded', 'false');
      const ttl = el('div', 'tctl');
      ttl.appendChild(el('div', 'tbpos', (i + 1) + ' · ' + labs[i]));
      ttl.appendChild(el('h3', 'tbname', cname(d.id) + (d.rev ? ' · ' + U.rev : '')));
      const full = ctext(d.id, d.rev), first = full.split(/(?<=[.!?])\s/)[0];
      ttl.appendChild(el('p', 'tbtext tcprev', first));
      hd.appendChild(ttl); hd.appendChild(el('span', 'tcar', '›'));
      const body = el('div', 'tcbody'); body.hidden = true;
      if (full.length > first.length) body.appendChild(el('p', 'tbtext', full.slice(first.length).trim()));
      const ta2 = topicAdv(d); if (ta2) body.appendChild(el('p', 'tbtext ttadv', window.TT[L].topics[ana.topic].sym + '  ' + ta2));
      if (!body.childNodes.length) hd.classList.add('nomore');
      hd.addEventListener('click', () => { const o = body.hidden; body.hidden = !o; blk.classList.toggle('open', o); hd.setAttribute('aria-expanded', String(o)); });
      blk.appendChild(hd); blk.appendChild(body); res.appendChild(blk); return blk;
    };
    if (instant || reduce || !grid.animate) {
      flips.forEach(f => f.classList.add('flipped')); labs.forEach((_, i) => showText(i)); msg.textContent = ''; finish(); return;
    }
    const gr = grid.getBoundingClientRect(), cx = gr.left + gr.width / 2, cy = gr.top + gr.height / 2;
    flips.forEach((f, i) => {
      const r = f.getBoundingClientRect(), dx = cx - (r.left + r.width / 2), dy = cy - (r.top + r.height / 2);
      f.style.opacity = '0';
      const kf = big10 && i === 1 ? [{ opacity: 0, scale: '.3' }, { opacity: 1, scale: '1' }] : [{ opacity: 0, transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.3) rotate(18deg)' }, { opacity: 1, transform: 'none' }];
      later(() => { f.style.opacity = '1'; f.animate(kf, { duration: 520, easing: 'cubic-bezier(.2,.8,.3,1)' }); if (navigator.vibrate) { try { navigator.vibrate(10); } catch (x) {} } }, 250 + i * 260);
    });
    const t1 = 250 + N * 260 + 600;
    later(() => { msg.textContent = ''; }, t1 - 300);
    flips.forEach((f, i) => later(() => { f.classList.add('flipped', 'glow'); }, t1 + i * 800));
    const t2 = t1 + N * 800 + 700;
    labs.forEach((_, i) => later(() => { const b = showText(i); if (i === 0) b.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, t2 + i * 450));
    later(finish, t2 + N * 450 + 300);
  }

  function renderPick() {
    phase = 'pick'; stage.innerHTML = '';
    stage.appendChild(qBlock());
    const slots = el('div', 'tslots n' + need); slots.id = 'tslots';
    posLabels().forEach((lab, i) => {
      const s = el('div', 'tslot'); s.dataset.i = i;
      s.appendChild(el('div', 'tposl', need > 1 ? lab : ''));
      s.appendChild(el('div', 'tholder'));
      slots.appendChild(s);
    });
    stage.appendChild(slots);
    const msg = el('div', 'tmsg', U.pick(need)); msg.id = 'tpickmsg'; stage.appendChild(msg);
    const fan = el('div', 'tfan'); fan.id = 'tfan';
    const N = 78;
    for (let i = 0; i < N; i++) {
      const c = el('button', 'tfc'); c.type = 'button'; c.setAttribute('aria-label', '✦');
      c.style.setProperty('--i', i);
      c.style.setProperty('--d', (Math.min(i, 22) * 0.04) + 's');
      c.style.setProperty('--ph', ((i * 0.23) % 3.2) + 's');
      c.appendChild(backEl());
      c.addEventListener('click', () => { if (dragged) return; pickCard(c); });
      fan.appendChild(c);
    }
    const wrap = el('div', 'tfanwrap');
    const mk = (cls, ch, dir) => { const b = el('button', 'tarr ' + cls, ch); b.type = 'button'; b.setAttribute('aria-label', dir < 0 ? '←' : '→'); b.addEventListener('click', () => fan.scrollBy({ left: dir * fan.clientWidth * 0.7, behavior: 'smooth' })); return b; };
    wrap.appendChild(mk('l', '‹', -1)); wrap.appendChild(fan); wrap.appendChild(mk('r', '›', 1));
    const sb = el('div', 'tscr'), th = el('i'); sb.appendChild(th); wrap.appendChild(sb);
    const upd = () => { const mx = fan.scrollWidth - fan.clientWidth, w = fan.clientWidth / (fan.scrollWidth || 1); th.style.width = (Math.min(1, w) * 100) + '%'; th.style.left = ((mx > 0 ? fan.scrollLeft / mx : 0) * (1 - Math.min(1, w)) * 100) + '%'; };
    fan.addEventListener('scroll', upd); window.addEventListener('resize', upd);
    stage.appendChild(wrap);
    requestAnimationFrame(() => { fan.scrollLeft = (fan.scrollWidth - fan.clientWidth) / 2; upd(); });
    // peles vilkšana (telefonā strādā ar pirkstu pati)
    let dragged = false, sx = 0, sl = 0, down = false;
    fan.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; dragged = false; sx = e.clientX; sl = fan.scrollLeft; });
    window.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 6) { dragged = true; fan.scrollLeft = sl - dx; } });
    window.addEventListener('pointerup', () => { if (down) { down = false; setTimeout(() => { dragged = false; }, 0); } });
    const res = el('div', 'tres'); res.id = 'tres'; stage.appendChild(res);
  }

  function pickCard(c) {
    if (busy || picked.length >= need) return;
    busy = true;
    const idx = picked.length, dk = deck[idx], id = dk.id;
    picked.push(dk);
    const fr = c.getBoundingClientRect(), fw = c.offsetWidth, frot = parseFloat(c.style.getPropertyValue('--r')) || 0;
    c.classList.add('gone'); c.disabled = true;
    $('tslots').children[idx].classList.add('filled');
    const holder = $('tslots').children[idx].querySelector('.tholder');
    const card = el('div', 'tflip');
    const inner = el('div', 'tfi');
    inner.appendChild(backEl()); inner.appendChild(faceEl(id, dk.rev));
    card.appendChild(inner); holder.appendChild(card);
    $('tpickmsg').textContent = picked.length < need ? U.pick(need - picked.length) : '';
    holder.style.position = 'relative'; holder.style.overflow = 'visible';
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let textAt = 400;
    card.style.opacity = '0';
    const flip = () => { card.style.opacity = '1'; card.classList.add('flipped', 'glow'); };
    if (!card.animate || reduce) { card.firstChild.style.transition = 'none'; flip(); textAt = 600; }
    else {
      // kārts maigi pacelas no rindas, noslīd uz savu vietu un tur apgriežas
      const h = holder.getBoundingClientRect();
      const fly = el('div', 'tflyc'); fly.style.cssText = 'left:' + fr.left + 'px;top:' + fr.top + 'px;width:' + fr.width + 'px;height:' + fr.height + 'px';
      fly.appendChild(backEl()); document.body.appendChild(fly);
      const dx = h.left + h.width / 2 - (fr.left + fr.width / 2), dy = h.top + h.height / 2 - (fr.top + fr.height / 2), s = h.width / fr.width;
      fly.animate([
        { transform: 'none', boxShadow: '0 0 0 rgba(232,196,106,0)', offset: 0 },
        { transform: 'translate(0,-28px) scale(1.12)', boxShadow: '0 0 28px rgba(232,196,106,.9)', offset: 0.3 },
        { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')', boxShadow: '0 0 14px rgba(232,196,106,.5)', offset: 1 }
      ], { duration: 950, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' });
      later(() => { card.style.opacity = '1'; fly.remove(); }, 950);
      later(() => { card.classList.add('flipped', 'glow'); }, 1150);
      textAt = 1150 + 900 + 200;
    }
    later(() => {
      const r = $('tres');
      const blk = el('div', 'tblk');
      if (need > 1) blk.appendChild(el('div', 'tbpos', posLabels()[idx]));
      blk.appendChild(el('h3', 'tbname', cname(id) + (dk.rev ? ' · ' + U.rev : '')));
      blk.appendChild(el('p', 'tbtext', ctext(id, dk.rev)));
      { const ta2 = topicAdv({ id, rev: dk.rev }); if (ta2) blk.appendChild(el('p', 'tbtext ttadv', window.TT[L].topics[ana.topic].sym + '  ' + ta2)); }
      r.appendChild(blk);
      blk.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      busy = false;
      if (picked.length >= need) finish();
    }, textAt);
  }

  function addSummary(r) {
    const T = window.TT[L], n = picked.length;
    if (n < 2 && !ana.topic && !ana.type) return;
    const X = window.TAROT_X[L].ui, labs = posLabels();
    const box = el('div', 'tblk tsum');
    box.appendChild(el('div', 'tbpos', U.sumTitle));
    const avg = picked.reduce((a, d) => a + sc(d), 0) / n;
    const lvl = avg >= 0.4 ? 2 : avg <= -0.3 ? 0 : 1;
    const last = picked[n - 1], first = picked[0];
    // jautājuma veids: jā/nē, kad, ko darīt
    if (ana.type === 'yes') box.appendChild(el('p', 'tbtext ttyes', T.yes[lvl === 2 ? 0 : lvl === 0 ? 2 : 1]));
    else if (ana.type === 'when') { const g = grp(first.id); box.appendChild(el('p', 'tbtext', T.whenLead + ' ' + T.when[g < 4 ? g : 4] + '.')); }
    else if (ana.type === 'act') box.appendChild(el('p', 'tbtext', T.actLead + ' ' + T.act[grp(last.id)] + '.'));
    // vispārējs stāsts
    if (n >= 2) {
      if (n === 10) box.appendChild(el('p', 'tbtext', X.crossNarr(i => cname(picked[i - 1].id) + (picked[i - 1].rev ? ' (' + U.rev + ')' : ''), sc(picked[9]) >= 1 ? 2 : sc(picked[9]) <= -1 ? 0 : 1)));
      const majors = picked.filter(d => d.id < 22).length, revs = picked.filter(d => d.rev).length;
      let tone = revs * 2 >= n ? X.toneRev : majors >= 2 ? X.toneMajor : X.toneCalm;
      if (spread === 'heart' && ana.topic === 'love') tone += ' ' + X.toneLove;
      box.appendChild(el('p', 'tbtext', tone));
    }
    // tēmas kopsavilkums + kāršu kopīgais motīvs
    if (ana.topic) {
      let txt = T.verdict[ana.topic][lvl];
      { const K = window.TK && window.TK[L]; if (K && n >= 2) { const e = sc(last); txt += ' ' + K.end[e >= 1 ? 2 : e <= -1 ? 0 : 1]; } }
      const cnt = [0, 0, 0, 0]; picked.forEach(d => { if (d.id >= 22) cnt[Math.floor((d.id - 22) / 14)]++; });
      const mx = Math.max.apply(null, cnt);
      if (n >= 2 && mx >= 2) txt += ' ' + T.suitDom[cnt.indexOf(mx)];
      else if (n >= 2 && picked.filter(d => d.id < 22).length >= 2) txt += ' ' + T.majorDom;
      box.appendChild(el('p', 'tbtext', T.topics[ana.topic].sym + '  ' + txt));
    }
    r.appendChild(box);
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function finish() {
    phase = 'done';
    if ($('tfan')) $('tfan').parentNode.style.display = 'none';
    const r = $('tres');
    addSummary(r);
    const again = el('button', 'tgo', U.again); again.type = 'button';
    again.addEventListener('click', () => { question = ''; busy = false; renderAsk(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    r.appendChild(again);
  }

  function open() {
    $('landing').hidden = true; $('sub').hidden = true;
    ['form', 'bar', 'result'].forEach(i => { $(i).hidden = true; });
    if (window.Love) window.Love.close();
    root.hidden = false; if (window.syncNav) window.syncNav();
    question = ''; busy = false; renderAsk();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function close() { root.hidden = true; clearTimers(); busy = false; }
  function relang(l) {
    L = l; D = window.TAROT[l]; U = D.ui;
    if (root.hidden) return;
    if (phase === 'ask') { const q = $('tq') ? $('tq').value : ''; question = q; renderAsk(); }
    else if (phase === 'shuffle') { startShuffle(); }
    else if (spread !== 'quick' && (phase === 'deal' || phase === 'done')) { renderCross(true); }
    else if (phase !== 'release') {
      // pārzīmē rezultātu jaunajā valodā
      const keep = picked.slice(), dk = deck.slice(); clearTimers(); busy = false;
      renderPick(); deck = dk; picked = [];
      keep.forEach((dk, i) => {
        const id = dk.id;
        picked.push(dk);
        $('tfan').children[i].classList.add('gone');
        $('tslots').children[i].classList.add('filled');
        const holder = $('tslots').children[i].querySelector('.tholder');
        const card = el('div', 'tflip flipped'), inner = el('div', 'tfi'); inner.appendChild(backEl()); inner.appendChild(faceEl(id, dk.rev)); card.appendChild(inner); holder.appendChild(card);
        const blk = el('div', 'tblk'); if (need > 1) blk.appendChild(el('div', 'tbpos', posLabels()[i]));
        blk.appendChild(el('h3', 'tbname', cname(id) + (dk.rev ? ' · ' + U.rev : ''))); blk.appendChild(el('p', 'tbtext', ctext(id, dk.rev))); $('tres').appendChild(blk);
      });
      $('tpickmsg').textContent = picked.length < need ? U.pick(need - picked.length) : '';
      if (picked.length >= need) finish();
    }
  }
  window.Tarot = { open, close, relang };
  renderAsk();
})();

// Taro sadaļa: jautājums, kāršu jaukšana, izvēle, apgriešana, nozīme
(function () {
  const $ = id => document.getElementById(id);
  const root = $('tarot');
  if (!root) return;
  let L = 'lv', D = window.TAROT.lv, U = D.ui;
  let spread = 'one', phase = 'ask', question = '', picked = [], deck = [], need = 1, busy = false, timers = [];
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
    if (window.TAROT_IMG) { f.classList.add('timg'); const im = el('img', 'tpic'); im.src = 'cards/c' + String(id).padStart(2, '0') + '.webp'; im.alt = ''; im.draggable = false; w.appendChild(im); w.appendChild(el('div', 'tnm', cname(id))); return f; }
    w.appendChild(el('div', 'tnum', major ? ROMAN[id] : D.ranks[(id - 22) % 14]));
    if (window.TAROT_ART) { const a = el('div', 'tart'); a.innerHTML = window.TAROT_ART(id); w.appendChild(a); }
    else w.appendChild(el('div', 'tsymb', (major ? MAJSYM[id] : SUITSYM[Math.floor((id - 22) / 14)]) + VS));
    w.appendChild(el('div', 'tnm', cname(id)));
    return f;
  }
  function backEl() { const b = el('div', 'tback'); b.appendChild(el('div', 'tbsym', '✦')); return b; }

  const stage = $('tstage');

  function posLabels() { return D.pos[spread]; }

  function renderAsk() {
    phase = 'ask'; clearTimers(); stage.innerHTML = '';
    const box = el('div', 'tbox');
    box.appendChild(el('h2', 'ttitle', U.title));
    box.appendChild(el('label', null, U.ask)).setAttribute('for', 'tq');
    const ta = el('textarea'); ta.id = 'tq'; ta.rows = 3; ta.placeholder = U.ph; ta.value = question; box.appendChild(ta);
    box.appendChild(el('div', 'tlbl', U.spreadLbl));
    const pills = el('div', 'tpills');
    [['one', U.s1], ['three', U.s3], ['love', U.sL]].forEach(([k, t]) => {
      const b = el('button', 'tpill' + (spread === k ? ' on' : ''), t); b.type = 'button';
      b.addEventListener('click', () => { spread = k; pills.querySelectorAll('.tpill').forEach(x => x.classList.remove('on')); b.classList.add('on'); });
      pills.appendChild(b);
    });
    box.appendChild(pills);
    const go = el('button', 'tgo', U.begin); go.type = 'button';
    const err = el('div', 'terr'); 
    go.addEventListener('click', () => { const q = ta.value.trim(); if (!q) { err.textContent = U.errQ; ta.focus(); return; } question = q; startShuffle(); });
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); go.click(); } });
    box.appendChild(go); box.appendChild(err);
    stage.appendChild(box);
  }

  function qBlock() {
    const q = el('div', 'tq'); q.appendChild(el('div', 'tqlbl', U.yourQ)); q.appendChild(el('div', 'tqtxt', '“' + question + '”')); return q;
  }

  const MIN_MS = 2000, MAX_MS = 6500;
  function startShuffle() {
    phase = 'shuffle'; picked = []; need = posLabels().length;
    stage.innerHTML = '';
    stage.appendChild(qBlock());
    const wrap = el('div', 'thold'); wrap.setAttribute('role', 'button'); wrap.tabIndex = 0;
    wrap.innerHTML = '<svg class="tring" viewBox="0 0 200 260" preserveAspectRatio="none" aria-hidden="true"><rect x="6" y="6" width="188" height="248" rx="26" class="tr-bg"/><rect x="6" y="6" width="188" height="248" rx="26" class="tr-snake" pathLength="100"/><rect id="trp" x="6" y="6" width="188" height="248" rx="26" class="tr-fg" pathLength="100"/></svg>';
    const d = el('div', 'tdeck');
    d.appendChild(el('div', 'tdshadow'));
    for (let i = 0; i < 14; i++) { const c = el('div', 'tdc'); c.style.setProperty('--i', i); c.style.setProperty('--s', i % 2 ? 1 : -1); c.style.setProperty('--z', i); c.appendChild(backEl()); d.appendChild(c); }
    wrap.appendChild(d);
    stage.appendChild(wrap);
    const msg = el('div', 'tmsg', U.hold); stage.appendChild(msg);
    const trp = wrap.querySelector('#trp');
    let t0 = 0, raf = 0, holding = false;
    const tick = () => {
      const t = performance.now() - t0, p = Math.min(1, t / MAX_MS);
      trp.style.strokeDashoffset = 100 - p * 100;
      wrap.classList.toggle('ok', t >= MIN_MS);
      if (t >= MAX_MS) { end(); return; }
      raf = requestAnimationFrame(tick);
    };
    const begin = e => {
      if (holding || phase !== 'shuffle') return; e.preventDefault();
      holding = true; t0 = performance.now(); wrap.classList.add('on'); msg.textContent = U.holding;
      if (navigator.vibrate) { try { navigator.vibrate(25); } catch (x) {} }
      raf = requestAnimationFrame(tick);
    };
    const end = () => {
      if (!holding) return; holding = false; cancelAnimationFrame(raf);
      const t = performance.now() - t0; wrap.classList.remove('on');
      if (t < MIN_MS) { trp.style.strokeDashoffset = 100; wrap.classList.remove('ok'); msg.textContent = U.tooShort; return; }
      phase = 'release';
      if (navigator.vibrate) { try { navigator.vibrate([30, 40, 60]); } catch (x) {} }
      deck = Array.from({ length: 78 }, (_, i) => i).map(id => ({ id, rev: Math.random() < 0.35 }));
      for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
      msg.textContent = '';
      for (let i = 0; i < 26; i++) {
        const p = el('i', 'tspark'); p.style.left = (10 + Math.random() * 80) + '%'; p.style.bottom = (30 + Math.random() * 40) + '%';
        p.style.setProperty('--dx', (Math.random() * 60 - 30) + 'px'); p.style.setProperty('--dy', (70 + Math.random() * 110) + 'px');
        p.style.animationDelay = (Math.random() * 0.5) + 's'; p.style.fontSize = (8 + Math.random() * 10) + 'px'; p.textContent = '✦'; d.appendChild(p);
      }
      later(renderPick, 1500);
    };
    wrap.addEventListener('pointerdown', begin);
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => wrap.addEventListener(ev, end));
    wrap.addEventListener('contextmenu', e => e.preventDefault());
    wrap.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !holding) begin(e); });
    wrap.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') end(); });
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
    const N = 15;
    for (let i = 0; i < N; i++) {
      const c = el('button', 'tfc'); c.type = 'button'; c.setAttribute('aria-label', '✦');
      const t = (i - (N - 1) / 2) / ((N - 1) / 2);
      c.style.setProperty('--r', (t * 24) + 'deg');
      c.style.setProperty('--x', (t * 46) + '%');
      c.style.setProperty('--y', (Math.abs(t) * Math.abs(t) * 26) + 'px');
      c.style.setProperty('--d', (i * 0.05) + 's');
      c.appendChild(backEl());
      c.addEventListener('click', () => pickCard(c));
      fan.appendChild(c);
    }
    stage.appendChild(fan);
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
    card.style.opacity = '0'; card.firstChild.style.transition = 'none'; card.classList.add('flipped');
    const arrive = () => { card.style.opacity = '1'; card.classList.add('glow'); };
    if (!card.animate || reduce) { arrive(); textAt = 600; }
    else {
      const W = 190, H = 317, cx = window.innerWidth / 2, cy = window.innerHeight / 2;
      const ov = el('div', 'treveal'), rays = el('div', 'trays'), big = el('div', 'tbig');
      big.style.left = (cx - W / 2) + 'px'; big.style.top = (cy - H / 2) + 'px';
      const bf = el('div', 'tflip'), bi = el('div', 'tfi'); bi.appendChild(backEl()); bi.appendChild(faceEl(id, dk.rev)); bf.appendChild(bi); big.appendChild(bf);
      ov.appendChild(rays); ov.appendChild(big); document.body.appendChild(ov);
      requestAnimationFrame(() => ov.classList.add('in'));
      const fx = fr.left + fr.width / 2 - cx, fy = fr.top + fr.height / 2 - cy;
      big.animate([
        { transform: `translate(${fx}px,${fy}px) scale(${fw / W}) rotate(${frot}deg)`, offset: 0 },
        { transform: `translate(${fx * 0.3}px,${fy * 0.3 - 40}px) scale(0.85) rotate(${frot * 0.2}deg)`, offset: 0.55 },
        { transform: 'translate(0,0) scale(1) rotate(0)', offset: 1 }
      ], { duration: 950, easing: 'cubic-bezier(.25,.8,.3,1)', fill: 'forwards' });
      const hold = need > 1 ? 350 : 1000;
      later(() => {
        rays.classList.add('on'); bf.classList.add('flipped', 'glow');
        for (let k = 0; k < 26; k++) {
          const p = el('i', 'tspark'); p.textContent = k % 3 ? '✦' : '✧';
          p.style.left = '50%'; p.style.top = '50%'; p.style.fontSize = (10 + Math.random() * 14) + 'px';
          const ang = Math.random() * Math.PI * 2, rr = 110 + Math.random() * 130;
          p.style.setProperty('--dx', Math.cos(ang) * rr + 'px'); p.style.setProperty('--dy', (-Math.sin(ang) * rr) + 'px');
          p.style.animationDelay = (Math.random() * .4) + 's'; ov.appendChild(p);
        }
      }, 950);
      const flyAt = 950 + 1000 + hold;
      later(() => {
        const h2 = holder.getBoundingClientRect();
        const tx = h2.left + h2.width / 2 - cx, ty = h2.top + h2.height / 2 - cy;
        ov.classList.remove('in'); rays.classList.remove('on');
        big.animate([
          { transform: 'translate(0,0) scale(1)', offset: 0 },
          { transform: `translate(${tx}px,${ty}px) scale(${h2.width / W})`, offset: 1 }
        ], { duration: 750, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' });
      }, flyAt);
      later(() => { arrive(); ov.remove(); }, flyAt + 750);
      textAt = flyAt + 750 + 350;
    }
    later(() => {
      const r = $('tres');
      const blk = el('div', 'tblk');
      if (need > 1) blk.appendChild(el('div', 'tbpos', posLabels()[idx]));
      blk.appendChild(el('h3', 'tbname', cname(id) + (dk.rev ? ' · ' + U.rev : '')));
      blk.appendChild(el('p', 'tbtext', ctext(id, dk.rev)));
      r.appendChild(blk);
      blk.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      busy = false;
      if (picked.length >= need) finish();
    }, textAt);
  }

  function addSummary(r) {
    if (picked.length < 2) return;
    const X = window.TAROT_X[L].ui, labs = posLabels();
    const box = el('div', 'tblk tsum');
    box.appendChild(el('div', 'tbpos', U.sumTitle));
    box.appendChild(el('p', 'tbtext', picked.map((d, i) => X.line(labs[i], cname(d.id), d.rev)).join(' · ')));
    const majors = picked.filter(d => d.id < 22).length, revs = picked.filter(d => d.rev).length;
    let tone = revs * 2 >= picked.length ? X.toneRev : majors >= 2 ? X.toneMajor : X.toneCalm;
    if (spread === 'love') tone += ' ' + X.toneLove;
    box.appendChild(el('p', 'tbtext', tone));
    box.appendChild(el('p', 'tbtext tail', X.tail));
    r.appendChild(box);
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
  function finish() {
    phase = 'done';
    $('tfan').style.display = 'none';
    const r = $('tres');
    addSummary(r);
    const again = el('button', 'tgo', U.again); again.type = 'button';
    again.addEventListener('click', () => { question = ''; busy = false; renderAsk(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    r.appendChild(again);
  }

  function open() {
    $('landing').hidden = true; $('sub').hidden = true;
    ['form', 'bar', 'result'].forEach(i => { $(i).hidden = true; });
    root.hidden = false; $('homebtn').hidden = false;
    question = ''; busy = false; renderAsk();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function close() { root.hidden = true; clearTimers(); busy = false; }
  function relang(l) {
    L = l; D = window.TAROT[l]; U = D.ui;
    if (root.hidden) return;
    if (phase === 'ask') { const q = $('tq') ? $('tq').value : ''; question = q; renderAsk(); }
    else if (phase === 'shuffle') { startShuffle(); }
    else if (phase !== 'release') {
      // pārzīmē rezultātu jaunajā valodā
      const keep = picked.slice(), dk = deck.slice(); clearTimers(); busy = false;
      renderPick(); deck = dk; picked = [];
      keep.forEach((dk, i) => {
        const id = dk.id;
        picked.push(id);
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

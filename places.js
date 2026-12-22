// Vietas ieteikumi rakstot: ievadlauks + saraksts. Dati: GeoNames (CC BY 4.0), ielādējas tikai tad, kad sāk rakstīt.
(function () {
  const T = {
    lv: { ph: 'Sāciet rakstīt pilsētu…', none: 'Nekas netika atrasts. Pamēģiniet citu rakstību.', load: 'Ielādēju pilsētu sarakstu…', cred: 'Dati: GeoNames' },
    en: { ph: 'Start typing a city…', none: 'Nothing found. Try another spelling.', load: 'Loading the city list…', cred: 'Data: GeoNames' },
    ru: { ph: 'Начните вводить город…', none: 'Ничего не найдено. Попробуйте другое написание.', load: 'Загружаю список городов…', cred: 'Данные: GeoNames' }
  };
  const PB = window.PlaceBox = { lang: 'lv', T, boxes: [] };
  const fold = s => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/ø/g, 'o').replace(/ł/g, 'l').replace(/đ/g, 'd').replace(/æ/g, 'ae').replace(/ı/g, 'i').replace(/ё/g, 'е').replace(/\s+/g, ' ').trim();
  let db = null, loading = false;
  const waiting = [];
  const cityName = (c, lang) => lang === 'lv' ? c[0] : ((window.CITY_NAMES && window.CITY_NAMES[lang] || {})[c[0]] || c[0]);
  const regionNames = {};
  function country(cc) {
    if (!cc) return '';
    try { const k = PB.lang; regionNames[k] = regionNames[k] || new Intl.DisplayNames([k], { type: 'region' }); return regionNames[k].of(cc) || ''; } catch (e) { return ''; }
  }
  function prepare() {
    const R = window.CITYDB.rows, TZ = window.CITYDB.tz;
    db = R.map(r => ({ en: r[0], cc: r[1], lat: r[2], lon: r[3], tz: TZ[r[4]], pop: r[5], keys: r[6], ov: null, s: '' }));
    // pazīstamās pilsētas (ar LV/EN/RU nosaukumiem) piesaista tuvākajam ierakstam
    const groups = window.CITIES || {};
    Object.keys(groups).forEach(g => groups[g].forEach(c => {
      let best = null, bd = 1e9;
      db.forEach(r => { if (r.ov) return; const d = Math.abs(r.lat - c[1]) + Math.abs(r.lon - c[2]); if (d < 0.3 && d < bd) { best = r; bd = d; } });
      if (!best) { best = { en: c[0], cc: c[3] === 'Europe/Riga' ? 'LV' : '', lat: c[1], lon: c[2], tz: c[3], pop: 1, keys: '', ov: null, s: '' }; db.push(best); }
      best.ov = { lv: cityName(c, 'lv'), en: cityName(c, 'en'), ru: cityName(c, 'ru') };
      best.lat = c[1]; best.lon = c[2]; best.tz = c[3]; best.pop = Math.max(best.pop, 1e6);
    }));
    db.forEach(r => { r.s = fold(r.en) + ' ' + (r.ov ? fold(r.ov.lv) + ' ' + fold(r.ov.en) + ' ' + fold(r.ov.ru) + ' ' : '') + r.keys; });
    waiting.splice(0).forEach(f => f());
  }
  function ensure(cb) {
    if (db) { cb && cb(); return; }
    if (cb) waiting.push(cb);
    if (loading) return; loading = true;
    const s = document.createElement('script'); s.src = 'cities-all.js' + (window.AV ? '?v=' + window.AV : ''); s.onload = prepare;
    s.onerror = () => { loading = false; };
    document.head.appendChild(s);
  }
  const nameOf = r => (r.ov && r.ov[PB.lang]) || r.en;
  const labelOf = r => { const c = country(r.cc); return nameOf(r) + (c ? ', ' + c : ''); };
  function search(q) {
    q = fold(q); if (!q || !db) return [];
    const a = [], b = [];
    for (let i = 0; i < db.length; i++) {
      const s = db[i].s;
      if (s.startsWith(q)) a.push(db[i]); else if (s.indexOf(' ' + q) >= 0) b.push(db[i]);
    }
    const srt = (x, y) => y.pop - x.pop;
    return a.sort(srt).concat(b.sort(srt)).slice(0, 8);
  }

  PB.create = function (id) {
    const box = document.createElement('div'); box.className = 'pbox';
    const inp = document.createElement('input'); inp.id = id; inp.className = 'pin'; inp.autocomplete = 'off'; inp.setAttribute('autocapitalize', 'off'); inp.spellcheck = false;
    inp.setAttribute('role', 'combobox'); inp.setAttribute('aria-autocomplete', 'list');
    const ul = document.createElement('div'); ul.className = 'psug'; ul.hidden = true; ul.setAttribute('role', 'listbox');
    box.appendChild(inp); box.appendChild(ul);
    let chosen = null, items = [], hi = -1, saved = null;
    const api = {
      el: box, input: inp,
      get value() { return chosen ? JSON.stringify([chosen.text, chosen.lat, chosen.lon, chosen.tz]) : ''; },
      set value(v) {
        if (!v) { chosen = null; inp.value = ''; return; }
        try { const c = JSON.parse(v); chosen = { text: c[0], lat: c[1], lon: c[2], tz: c[3], r: null }; inp.value = c[0]; } catch (e) { chosen = null; inp.value = ''; }
      },
      get label() { return chosen ? chosen.text : inp.value.trim(); },
      get typed() { return inp.value.trim(); },
      get chosen() { return !!chosen; },
      reset() { api.value = ''; close(); },
      relang() { inp.placeholder = T[PB.lang].ph; if (chosen && chosen.r) { chosen.text = labelOf(chosen.r); inp.value = chosen.text; } if (!ul.hidden) render(); },
      // ja nekas nav izvēlēts, bet ierakstīts precīzs nosaukums, paņem to
      resolve(cb) {
        if (chosen) { cb(true); return; }
        const t = inp.value.trim(); if (!t) { cb(false); return; }
        ensure(() => { const r = search(t); const f = fold(t);
          const hit = r.find(x => fold(x.en) === f || (x.ov && [x.ov.lv, x.ov.en, x.ov.ru].some(n => fold(n) === f))) || (r.length === 1 ? r[0] : null);
          if (hit) { pick(hit); cb(true); } else cb(false); });
      }
    };
    function close() { ul.hidden = true; hi = -1; }
    function pick(r) { chosen = { text: labelOf(r), lat: r.lat, lon: r.lon, tz: r.tz, r }; inp.value = chosen.text; close(); inp.dispatchEvent(new Event('change', { bubbles: true })); }
    function credit() { const d = document.createElement('div'); d.className = 'pcred'; const a = document.createElement('a'); a.href = 'https://www.geonames.org/'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = T[PB.lang].cred; d.appendChild(a); return d; }
    function render() {
      ul.innerHTML = '';
      const q = inp.value.trim();
      if (!q || chosen) { close(); return; }
      if (!db) { const m = document.createElement('div'); m.className = 'pmsg'; m.textContent = T[PB.lang].load; ul.appendChild(m); ul.appendChild(credit()); ul.hidden = false; return; }
      items = search(q); hi = items.length ? 0 : -1;
      if (!items.length) { const m = document.createElement('div'); m.className = 'pmsg'; m.textContent = T[PB.lang].none; ul.appendChild(m); }
      items.forEach((r, i) => {
        const d = document.createElement('div'); d.className = 'popt' + (i === hi ? ' on' : ''); d.setAttribute('role', 'option');
        const n = document.createElement('span'); n.textContent = nameOf(r); d.appendChild(n);
        const c = country(r.cc); if (c) { const s = document.createElement('small'); s.textContent = c; d.appendChild(s); }
        d.addEventListener('pointerdown', e => { e.preventDefault(); pick(r); });
        ul.appendChild(d);
      });
      ul.appendChild(credit()); ul.hidden = false;
    }
    function mark() { ul.querySelectorAll('.popt').forEach((d, i) => d.classList.toggle('on', i === hi)); const o = ul.querySelectorAll('.popt')[hi]; if (o && o.scrollIntoView) o.scrollIntoView({ block: 'nearest' }); }
    inp.addEventListener('input', () => { if (chosen) { chosen = null; inp.dispatchEvent(new Event('change', { bubbles: true })); } ensure(render); render(); });
    inp.addEventListener('focus', () => { ensure(); if (inp.value.trim() && !chosen) render(); });
    inp.addEventListener('blur', () => setTimeout(close, 120));
    inp.addEventListener('keydown', e => {
      if (ul.hidden || !items.length) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); hi = (hi + 1) % items.length; mark(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); hi = (hi - 1 + items.length) % items.length; mark(); }
      else if (e.key === 'Enter' && hi >= 0) { e.preventDefault(); e.stopImmediatePropagation(); pick(items[hi]); }
      else if (e.key === 'Escape') { close(); }
    }, true);
    PB.boxes = PB.boxes.filter(b => b.el.isConnected); PB.boxes.push(api);
    inp.placeholder = T[PB.lang].ph;
    return api;
  };
  PB.setLang = function (l) { PB.lang = l; PB.boxes = PB.boxes.filter(b => b.el.isConnected); PB.boxes.forEach(b => b.relang()); };
})();

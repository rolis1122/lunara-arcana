// Astroloģijas aprēķini (izmanto astronomy-engine)
(function (root) {
  const D2R = Math.PI / 180, R2D = 180 / Math.PI;
  const norm = x => ((x % 360) + 360) % 360;

  // Vietējais laiks -> UTC, izmantojot IANA laika joslu (vēsturiski pareizi)
  function tzOffsetMin(utcMs, tz) {
    const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23',
      year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' });
    const p = {}; f.formatToParts(new Date(utcMs)).forEach(o => p[o.type] = +o.value);
    const asUtc = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    return Math.round((asUtc - Math.floor(utcMs / 1000) * 1000) / 60000);
  }
  function localToUtc(y, mo, d, h, mi, tz, fixedOffsetMin) {
    const naive = Date.UTC(y, mo - 1, d, h, mi, 0);
    if (fixedOffsetMin !== undefined && fixedOffsetMin !== null) return { ms: naive - fixedOffsetMin * 60000, offset: fixedOffsetMin };
    let off = tzOffsetMin(naive, tz);
    for (let i = 0; i < 3; i++) off = tzOffsetMin(naive - off * 60000, tz);
    return { ms: naive - off * 60000, offset: off };
  }

  function bodyLon(name, date) {
    const A = root.Astronomy;
    if (name === 'Sun') {
      const v = A.GeoVector('Sun', date, true);
      return lonOfDate(v, date);
    }
    const v = A.GeoVector(name, date, true);
    return lonOfDate(v, date);
  }
  function lonOfDate(v, date) {
    const A = root.Astronomy;
    const rot = A.Rotation_EQJ_ECT(date);
    const e = A.RotateVector(rot, v);
    return norm(Math.atan2(e.y, e.x) * R2D);
  }
  function meanNode(date) {
    const T = (date.ut) / 36525; // dienas kopš J2000 / 36525
    return norm(125.04452 - 1934.136261 * T);
  }

  const BODIES = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];

  function planets(date) {
    const out = {};
    const later = root.Astronomy.MakeTime(new Date(date.date.getTime() + 3600e3));
    BODIES.forEach(b => {
      const lon = bodyLon(b, date);
      let diff = bodyLon(b, later) - lon; if (diff > 180) diff -= 360; if (diff < -180) diff += 360;
      out[b] = { lon, retro: diff < 0 && b !== 'Sun' && b !== 'Moon' };
    });
    const n = meanNode(date);
    out.Node = { lon: n, retro: false };
    return out;
  }

  function obliquity(date) { const T = date.ut / 36525; return 23.4392911 - 0.0130042 * T; }

  function houses(date, lat, lon) {
    const eps = obliquity(date) * D2R, phi = lat * D2R;
    const ramc = norm(root.Astronomy.SiderealTime(date) * 15 + lon);
    const R = ramc * D2R;
    const mc = norm(Math.atan2(Math.sin(R), Math.cos(R) * Math.cos(eps)) * R2D);
    let asc = norm(Math.atan2(Math.cos(R), -(Math.sin(R) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps))) * R2D);
    // ASC jābūt austrumu pusē (180° pa kreisi no MC..)
    if (norm(asc - mc) > 180) asc = norm(asc + 180);
    const ecl = ra => norm(Math.atan2(Math.sin(ra * D2R), Math.cos(ra * D2R) * Math.cos(eps)) * R2D);
    function pl(offset, frac, diurnal) {
      let ra = ramc + offset;
      for (let i = 0; i < 40; i++) {
        const lam = ecl(ra) * D2R;
        const dec = Math.asin(Math.sin(eps) * Math.sin(lam));
        const x = Math.tan(phi) * Math.tan(dec);
        if (Math.abs(x) >= 1) return null;
        const ad = Math.asin(x) * R2D;
        ra = diurnal ? ramc + frac * (90 + ad) : ramc + 180 - frac * (90 - ad);
      }
      return ecl(ra);
    }
    let type = 'Placidus';
    const c11 = pl(30, 1 / 3, true), c12 = pl(60, 2 / 3, true), c2 = pl(120, 2 / 3, false), c3 = pl(150, 1 / 3, false);
    let cusps;
    if (Math.abs(lat) > 66 || [c11, c12, c2, c3].some(c => c === null)) {
      type = 'Veselu zīmju';
      const s = Math.floor(asc / 30) * 30;
      cusps = Array.from({ length: 12 }, (_, i) => norm(s + 30 * i));
    } else {
      const ic = norm(mc + 180);
      cusps = [asc, c2, c3, ic, norm(c11 + 180), norm(c12 + 180), norm(asc + 180), norm(c2 + 180), norm(c3 + 180), mc, c11, c12];
    }
    return { asc, mc, cusps, type };
  }

  function houseOf(lon, cusps) {
    for (let i = 0; i < 12; i++) {
      const a = cusps[i], b = cusps[(i + 1) % 12];
      const span = norm(b - a), d = norm(lon - a);
      if (d < span) return i + 1;
    }
    return 1;
  }

  const ASPECTS = [
    { id: 'conj', angle: 0, orb: 8 }, { id: 'opp', angle: 180, orb: 8 },
    { id: 'trine', angle: 120, orb: 7 }, { id: 'square', angle: 90, orb: 7 }, { id: 'sext', angle: 60, orb: 5 }
  ];
  function aspects(pl) {
    const keys = BODIES; const res = [];
    for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
      let d = Math.abs(pl[keys[i]].lon - pl[keys[j]].lon); if (d > 180) d = 360 - d;
      for (const a of ASPECTS) {
        const orb = (i < 2 || j < 2) ? a.orb : a.orb - 2; // Saulei/Mēnesim lielāks orbs
        const diff = Math.abs(d - a.angle);
        if (diff <= orb) { res.push({ a: keys[i], b: keys[j], type: a.id, orb: diff }); break; }
      }
    }
    return res;
  }

  function chart(inp) {
    // inp: {y,mo,d,h,mi,tz,fixedOffset,lat,lon,unknownTime}
    const h = inp.unknownTime ? 12 : inp.h, mi = inp.unknownTime ? 0 : inp.mi;
    const u = localToUtc(inp.y, inp.mo, inp.d, h, mi, inp.tz, inp.fixedOffset);
    const date = root.Astronomy.MakeTime(new Date(u.ms));
    const pl = planets(date);
    const hs = inp.unknownTime ? null : houses(date, inp.lat, inp.lon);
    return { utc: new Date(u.ms), offset: u.offset, planets: pl, houses: hs, aspects: aspects(pl), unknownTime: !!inp.unknownTime };
  }

  root.AstroCalc = { chart, houseOf, norm, BODIES, localToUtc };
})(typeof window !== 'undefined' ? window : globalThis);

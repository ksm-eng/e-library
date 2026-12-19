(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver((e) => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes)
          e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(e) {
    let t = {};
    return (
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      (t.credentials =
        e.crossOrigin === `use-credentials`
          ? `include`
          : e.crossOrigin === `anonymous`
            ? `omit`
            : `same-origin`),
      t
    );
  }
  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n);
  }
})();
var e = (e) =>
    String(e ?? ``).replace(
      /[&<>"']/g,
      (e) =>
        ({
          "&": `&amp;`,
          "<": `&lt;`,
          ">": `&gt;`,
          '"': `&quot;`,
          "'": `&#39;`,
        })[e],
    ),
  t = [
    `#ffd6d1`,
    `#ffe0c2`,
    `#fff0b3`,
    `#cdeedd`,
    `#d3e4ff`,
    `#e3dcff`,
    `#ffd3e4`,
    `#d7f0f5`,
    `#efe6d2`,
    `#e6f2c9`,
  ],
  n = (e = `#7cc47f`) => `<path d="M0 172q100-26 200 0v38H0z" fill="${e}"/>`,
  r = (e, t, n = 4) => `<circle cx="${e}" cy="${t}" r="${n}" fill="#222"/>`,
  i = `<ellipse cx="100" cy="188" rx="58" ry="8" fill="#0002"/>`,
  a = {
    cat: (e) =>
      `${i}<path d="M52 186c0-52 18-80 48-80s48 28 48 80z" fill="#f29e4c"/><circle cx="100" cy="98" r="38" fill="#f29e4c"/><path d="M68 80l-6-36 28 20zM132 80l6-36-28 20z" fill="#f29e4c"/>${r(86, 96)}${r(114, 96)}<path d="M95 108l5 5 5-5" stroke="#222" stroke-width="3" fill="none"/><path d="M148 170c24-6 28-34 12-42" stroke="#f29e4c" stroke-width="11" fill="none" stroke-linecap="round"/>`,
    dog: (e) =>
      `${i}<rect x="56" y="118" width="88" height="66" rx="30" fill="#c98b55"/><circle cx="100" cy="94" r="38" fill="#c98b55"/><ellipse cx="64" cy="98" rx="12" ry="26" fill="#7a4e2a"/><ellipse cx="136" cy="98" rx="12" ry="26" fill="#7a4e2a"/>${r(88, 90)}${r(112, 90)}<ellipse cx="100" cy="108" rx="9" ry="6" fill="#222"/><rect x="78" y="128" width="44" height="8" rx="4" fill="${e}"/>`,
    fish: (e) =>
      `<rect width="200" height="210" fill="#bfe3ff"/><path d="M0 60q50-14 100 0t100 0" stroke="#fff8" stroke-width="4" fill="none"/><path d="M40 118c34-40 92-40 120 0-28 40-86 40-120 0z" fill="${e}"/><path d="M160 118l30-24v48z" fill="${e}"/>${r(70, 112, 5)}<circle cx="150" cy="60" r="6" fill="#fff"/><circle cx="162" cy="40" r="4" fill="#fff"/>${n(`#e8d39a`)}`,
    bird: (e) =>
      `<circle cx="160" cy="44" r="18" fill="#fff6"/>${n()}<path d="M30 150h140" stroke="#6b4423" stroke-width="6"/><ellipse cx="100" cy="116" rx="40" ry="32" fill="${e}"/><circle cx="128" cy="92" r="20" fill="${e}"/><path d="M146 92l18 6-18 6z" fill="#f2b705"/>${r(132, 88)}<path d="M70 110q20 24 50 6" stroke="#fff8" stroke-width="6" fill="none"/>`,
    bug: (e) =>
      `${n()}<ellipse cx="100" cy="132" rx="46" ry="38" fill="#e8484d"/><path d="M100 96v74" stroke="#222" stroke-width="3"/><circle cx="80" cy="122" r="7" fill="#222"/><circle cx="120" cy="140" r="7" fill="#222"/><circle cx="118" cy="114" r="5" fill="#222"/><circle cx="100" cy="94" r="18" fill="#222"/><path d="M92 80l-10-18M108 80l10-18" stroke="#222" stroke-width="3"/>`,
    frog: (e) =>
      `<rect y="150" width="200" height="60" fill="#5aa9e6"/><ellipse cx="100" cy="160" rx="70" ry="14" fill="#3bb273"/><ellipse cx="100" cy="128" rx="44" ry="32" fill="#56c26b"/><circle cx="78" cy="96" r="14" fill="#56c26b"/><circle cx="122" cy="96" r="14" fill="#56c26b"/><circle cx="78" cy="96" r="7" fill="#fff"/><circle cx="122" cy="96" r="7" fill="#fff"/>${r(78, 97, 3.5)}${r(122, 97, 3.5)}<path d="M80 130q20 14 40 0" stroke="#1d5a2b" stroke-width="4" fill="none"/>`,
    bear: (e) =>
      `${i}<path d="M54 186c0-50 20-74 46-74s46 24 46 74z" fill="#8a5a3b"/><circle cx="100" cy="92" r="40" fill="#8a5a3b"/><circle cx="68" cy="60" r="14" fill="#8a5a3b"/><circle cx="132" cy="60" r="14" fill="#8a5a3b"/><ellipse cx="100" cy="104" rx="18" ry="13" fill="#d9b48f"/>${r(86, 88)}${r(114, 88)}<circle cx="100" cy="100" r="5" fill="#222"/>`,
    rabbit: (e) =>
      `${n()}<ellipse cx="100" cy="150" rx="40" ry="32" fill="#fff" stroke="#ddd"/><circle cx="100" cy="106" r="28" fill="#fff" stroke="#ddd"/><ellipse cx="88" cy="56" rx="9" ry="30" fill="#fff" stroke="#ddd"/><ellipse cx="112" cy="56" rx="9" ry="30" fill="#fff" stroke="#ddd"/><ellipse cx="88" cy="58" rx="4" ry="20" fill="#ffc0cb"/><ellipse cx="112" cy="58" rx="4" ry="20" fill="#ffc0cb"/>${r(90, 102, 3.5)}${r(110, 102, 3.5)}<circle cx="100" cy="112" r="4" fill="#ff8fa3"/>`,
    fox: (e) =>
      `${n()}<path d="M60 176c0-40 18-60 40-60s40 20 40 60z" fill="#ef7d32"/><path d="M60 110l40-46 40 46-40 30z" fill="#ef7d32"/><path d="M62 72l10 30-16-6zM138 72l-10 30 16-6z" fill="#ef7d32"/><path d="M78 118l22 22 22-22-22 6z" fill="#fff"/>${r(86, 104)}${r(114, 104)}<circle cx="100" cy="138" r="5" fill="#222"/><path d="M140 170q40-10 30-50q-20 20-30 30" fill="#ef7d32"/>`,
    duck: (e) =>
      `<rect y="140" width="200" height="70" fill="#5aa9e6"/><ellipse cx="96" cy="140" rx="48" ry="26" fill="#ffd23f"/><circle cx="130" cy="102" r="22" fill="#ffd23f"/><path d="M150 104l22 4-22 8z" fill="#ff8c42"/>${r(134, 98)}<path d="M70 134q20 14 44 0" stroke="#e0a800" stroke-width="5" fill="none"/>`,
    kite: (e) =>
      `${n()}<path d="M110 30l34 40-34 46-34-46z" fill="${e}"/><path d="M110 30v86M76 70h68" stroke="#fff" stroke-width="3"/><path d="M110 116q-10 20 6 34t-4 30" stroke="#1d2433" stroke-width="2" fill="none"/><circle cx="44" cy="44" r="18" fill="#fff8"/>`,
    star: (e) =>
      `<rect width="200" height="210" fill="#1b2a49"/>${n(`#264d3b`)}<path d="M100 40l12 26 28 3-21 19 6 28-25-14-25 14 6-28-21-19 28-3z" fill="#ffd23f"/><circle cx="40" cy="60" r="2" fill="#fff"/><circle cx="164" cy="90" r="2" fill="#fff"/><circle cx="150" cy="30" r="2" fill="#fff"/><circle cx="30" cy="130" r="2" fill="#fff"/>`,
    moon: (e) =>
      `<rect width="200" height="210" fill="#26305a"/><circle cx="104" cy="86" r="44" fill="#fff3c4"/><circle cx="124" cy="74" r="40" fill="#26305a"/><circle cx="40" cy="40" r="2" fill="#fff"/><circle cx="170" cy="140" r="2" fill="#fff"/><circle cx="60" cy="150" r="2" fill="#fff"/>${n(`#1d3b30`)}`,
    sun: (e) =>
      `<rect width="200" height="210" fill="#bfe3ff"/><rect y="140" width="200" height="70" fill="#3a9bd9"/><path d="M0 160q50-10 100 0t100 0v50H0z" fill="#f2d49b"/><circle cx="100" cy="80" r="34" fill="#ffc93c"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((e) => `<rect x="97" y="22" width="6" height="16" rx="3" fill="#ffc93c" transform="rotate(${e} 100 80)"/>`).join(``)}`,
    snow: (e) =>
      `<rect width="200" height="210" fill="#dce9f7"/><path d="M0 160q100-24 200 0v50H0z" fill="#fff"/><circle cx="100" cy="146" r="32" fill="#fff" stroke="#c7d3e6" stroke-width="2"/><circle cx="100" cy="96" r="22" fill="#fff" stroke="#c7d3e6" stroke-width="2"/><path d="M100 98l16 4-16 4z" fill="#ff8c42"/>${r(93, 92, 3)}${r(107, 92, 3)}<rect x="80" y="112" width="40" height="7" rx="3" fill="${e}"/>${[30, 60, 150, 170, 50, 130].map((e, t) => `<circle cx="${e}" cy="${20 + t * 17}" r="3" fill="#fff"/>`).join(``)}`,
    rain: (e) =>
      `<rect width="200" height="210" fill="#b9c4d6"/><ellipse cx="80" cy="50" rx="44" ry="22" fill="#fff"/><ellipse cx="124" cy="44" rx="36" ry="20" fill="#fff"/>${[40, 70, 100, 130, 160].map((e, t) => `<path d="M${e} ${84 + (t % 2) * 10}l-6 14" stroke="#4a7bd0" stroke-width="3" stroke-linecap="round"/>`).join(``)}<path d="M60 150a40 40 0 0 1 80 0z" fill="${e}"/><path d="M100 150v30q0 8-8 8" stroke="#1d2433" stroke-width="4" fill="none"/>`,
    tree: (e) =>
      `${n()}<rect x="90" y="110" width="20" height="70" fill="#7a4e2a"/><circle cx="100" cy="90" r="46" fill="#3bb273"/><circle cx="70" cy="108" r="26" fill="#2f9a5f"/><circle cx="132" cy="106" r="28" fill="#2f9a5f"/><circle cx="84" cy="80" r="6" fill="#e8484d"/><circle cx="120" cy="74" r="6" fill="#e8484d"/><circle cx="108" cy="104" r="6" fill="#e8484d"/>`,
    flower: (e) =>
      `${n()}<path d="M100 170V96" stroke="#3bb273" stroke-width="6"/><ellipse cx="80" cy="140" rx="16" ry="8" fill="#3bb273" transform="rotate(-30 80 140)"/>${[0, 60, 120, 180, 240, 300].map((t) => `<ellipse cx="100" cy="64" rx="13" ry="22" fill="${e}" transform="rotate(${t} 100 86)"/>`).join(``)}<circle cx="100" cy="86" r="13" fill="#ffd23f"/>`,
    house: (e) =>
      `${n()}<rect x="50" y="100" width="100" height="78" fill="#fff6e5" stroke="#1d2433" stroke-width="2"/><path d="M40 104l60-50 60 50z" fill="${e}"/><rect x="88" y="132" width="24" height="46" fill="#7a4e2a"/><rect x="60" y="116" width="20" height="18" fill="#9fd3ff"/><rect x="120" y="116" width="20" height="18" fill="#9fd3ff"/>`,
    boat: (e) =>
      `<rect width="200" height="210" fill="#d7f0f5"/><path d="M0 150q50-16 100 0t100 0v60H0z" fill="#4aa3df"/><path d="M44 134h112l-16 26H60z" fill="${e}"/><rect x="96" y="56" width="5" height="78" fill="#5b3a1e"/><path d="M101 60l44 64h-44z" fill="#fff"/><path d="M96 70l-34 54h34z" fill="#ffd23f"/>`,
    bus: (e) =>
      `<rect y="176" width="200" height="34" fill="#888"/><rect x="26" y="90" width="148" height="76" rx="12" fill="#ffc93c"/>${[40, 76, 112].map((e) => `<rect x="${e}" y="104" width="28" height="24" rx="3" fill="#9fd3ff"/>`).join(``)}<rect x="146" y="104" width="18" height="50" rx="3" fill="#9fd3ff"/><circle cx="62" cy="168" r="13" fill="#333"/><circle cx="140" cy="168" r="13" fill="#333"/><rect x="26" y="140" width="148" height="6" fill="${e}"/>`,
    rocket: (e) =>
      `<rect width="200" height="210" fill="#1b2a49"/><circle cx="40" cy="40" r="2" fill="#fff"/><circle cx="160" cy="70" r="2" fill="#fff"/><circle cx="60" cy="160" r="2" fill="#fff"/><path d="M100 30c26 24 30 70 22 110H78c-8-40-4-86 22-110z" fill="#eef1f7"/><circle cx="100" cy="84" r="12" fill="#5aa9e6" stroke="#4b5a75" stroke-width="3"/><path d="M78 120l-20 30 22-6zM122 120l20 30-22-6z" fill="${e}"/><path d="M88 142l12 34 12-34z" fill="#ff8c42"/>`,
    robot: (e) =>
      `<rect width="200" height="210" fill="#d5dbe6"/><rect x="64" y="56" width="72" height="56" rx="12" fill="#eef1f7" stroke="#4b5a75" stroke-width="3"/><circle cx="86" cy="84" r="8" fill="${e}"/><circle cx="114" cy="84" r="8" fill="${e}"/><rect x="99" y="34" width="3" height="22" fill="#4b5a75"/><circle cx="100" cy="32" r="6" fill="#ffd23f"/><rect x="58" y="118" width="84" height="54" rx="10" fill="#eef1f7" stroke="#4b5a75" stroke-width="3"/><circle cx="76" cy="182" r="10" fill="#4b5a75"/><circle cx="124" cy="182" r="10" fill="#4b5a75"/>`,
    ball: (e) =>
      `${n()}<circle cx="100" cy="120" r="50" fill="#fff" stroke="#1d2433" stroke-width="3"/><path d="M100 96l22 16-8 26h-28l-8-26z" fill="#1d2433"/><path d="M100 70v26M122 112l34-10M114 138l18 28M86 138l-18 28M78 112l-34-10" stroke="#1d2433" stroke-width="3"/>`,
    cake: (e) =>
      `<rect y="170" width="200" height="40" fill="#efe0c8"/><rect x="46" y="112" width="108" height="60" rx="8" fill="#ffd6e0"/><path d="M46 126q14 12 27 0t27 0 27 0 27 0" stroke="#fff" stroke-width="8" fill="none"/><rect x="60" y="80" width="80" height="34" rx="6" fill="${e}"/>${[78, 100, 122].map((e) => `<rect x="${e - 3}" y="56" width="6" height="24" fill="#5aa9e6"/><path d="M${e} 44q6 8 0 12q-6-4 0-12z" fill="#ffc93c"/>`).join(``)}`,
    book: (e) =>
      `<rect y="168" width="200" height="42" fill="#c9a77c"/><path d="M30 70q35-16 70 0v96q-35-16-70 0z" fill="#fff" stroke="#1d2433" stroke-width="2"/><path d="M170 70q-35-16-70 0v96q35-16 70 0z" fill="#fff" stroke="#1d2433" stroke-width="2"/>${[90, 104, 118, 132].map((e) => `<path d="M44 ${e}h44M112 ${e}h44" stroke="#c7cdd8" stroke-width="3"/>`).join(``)}<path d="M100 70v96" stroke="${e}" stroke-width="4"/>`,
    lighthouse: (e) =>
      `<rect width="200" height="210" fill="#ffd3e4"/><path d="M0 172q50-10 100 0t100 0v38H0z" fill="#2f5d8a"/><path d="M62 178l10-28h56l10 28z" fill="#6d6d6d"/><path d="M82 150l6-90h24l6 90z" fill="#fff"/><path d="M85 112h30l-1 14H86zM87 82h26l-1 12H88z" fill="${e}"/><rect x="86" y="44" width="28" height="18" fill="#ffd23f"/><path d="M82 44l18-14 18 14z" fill="#1d2433"/><path d="M114 52l70-18v34z" fill="#fff8"/>`,
    mountain: (e) =>
      `<rect width="200" height="210" fill="#d7f0f5"/><path d="M-10 180l70-110 50 70 30-40 70 80z" fill="#6c8ea4"/><path d="M60 70l18 28-10-4-8 8-8-8-10 4z" fill="#fff"/><path d="M140 100l12 16-12-4-8 4z" fill="#fff"/>${n(`#7cc47f`)}<circle cx="160" cy="40" r="14" fill="#ffc93c"/>`,
    farm: (e) =>
      `<rect width="200" height="210" fill="#d7f0f5"/>${n()}<rect x="40" y="96" width="76" height="78" fill="#c0392b"/><path d="M32 100l46-40 46 40z" fill="#8e2a20"/><rect x="66" y="132" width="24" height="42" fill="#5a1d16"/><path d="M66 132l24 42M90 132l-24 42" stroke="#fff" stroke-width="3"/><rect x="136" y="76" width="26" height="98" rx="13" fill="#d9d9d9"/><path d="M136 88h26" stroke="#aaa" stroke-width="3"/>`,
    map: (e) =>
      `<rect width="200" height="210" fill="#efe6d2"/><path d="M30 50l46-14 48 14 46-14v130l-46 14-48-14-46 14z" fill="#f6e7b8" stroke="#a88b4a" stroke-width="2"/><path d="M76 36v130M124 50v130" stroke="#a88b4a" stroke-width="2"/><path d="M48 140q30-40 60-20t52-50" stroke="${e}" stroke-width="4" stroke-dasharray="8 7" fill="none"/><path d="M150 62l12 12M162 62l-12 12" stroke="#e8484d" stroke-width="5"/>`,
  };
function o(e) {
  let t = 0;
  for (let n of String(e)) t = (t * 31 + n.charCodeAt(0)) | 0;
  return Math.abs(t);
}
function coverPick(n) {
  let l = n.title || ``,
    pg = Array.isArray(n.pages) ? n.pages : [],
    tw = l.toLowerCase().match(/[a-z]+/g) || [],
    bw = pg.slice(0, 4).join(` `).toLowerCase().match(/[a-z]+/g) || [],
    cnt = {},
    out = [],
    seen = new Set();
  for (let w of bw) PW[w] && (cnt[PW[w][0]] = (cnt[PW[w][0]] || 0) + 1);
  for (let w of tw) {
    let m = PW[w];
    m && !seen.has(m[0]) && (seen.add(m[0]), out.push(m[0]));
  }
  let rest = Object.keys(cnt).filter((k) => !seen.has(k)).sort((a, b) => cnt[b] - cnt[a]);
  let mk = n.motif in MOTIF_IC ? MOTIF_IC[n.motif] : IC[n.motif] ? n.motif : null;
  !out.some((k) => !SKY_IC.has(k)) && mk && !seen.has(mk) && (seen.add(mk), out.push(mk));
  for (let k of rest) out.length < 4 && !seen.has(k) && (seen.add(k), out.push(k));
  !out.some((k) => !SKY_IC.has(k)) && bookNames(n).length && out.unshift(`kid`);
  return {
    gnd: out.filter((k) => !SKY_IC.has(k) && IC[k]).slice(0, 2),
    sky: out.filter((k) => SKY_IC.has(k) && IC[k]).slice(0, 1),
    scene: pageScene(new Set([...tw, ...bw])),
  };
}
var COV = new Set();
(function covInit() {
  try {
    if (location.protocol === `file:`) return;
    fetch(`covers/index.json`, { cache: `no-cache` })
      .then((r) => (r.ok ? r.json() : []))
      .then((a) => {
        Array.isArray(a) && a.length && ((COV = new Set(a.map(String))), setTimeout(() => { try { P(); } catch {} }, 0));
      })
      .catch(() => {});
  } catch {}
})();
var PGM = {},
  PGMO = {};
(function pgInit() {
  try {
    if (location.protocol === `file:`) return;
    fetch(`pages/index.json`, { cache: `no-cache` })
      .then((r) => (r.ok ? r.json() : []))
      .then((a) => {
        if (!Array.isArray(a) || !a.length) return;
        for (let f of a) {
          let m = /^(L\d-\d{3})-p(\d{2})(?:\.(bg|fg))?\.(webp|mp4)$/.exec(String(f));
          if (!m) continue;
          let k = m[1] + `/` + (+m[2] - 1);
          (PGM[k] = PGM[k] || {})[m[3] || m[4]] = 1;
        }
        let redraw = () => setTimeout(() => { try { P(); } catch {} }, 0);
        a.some((f) => /\.fg\.webp$/.test(f))
          ? fetch(`pages/motion.json`, { cache: `no-cache` })
              .then((r) => (r.ok ? r.json() : {}))
              .then((o) => { o && typeof o == `object` && (PGMO = o); })
              .catch(() => {})
              .finally(redraw)
          : redraw();
      })
      .catch(() => {});
  } catch {}
})();
function pageMedia(book, idx, color, still) {
  let m = PGM[book.id + `/` + idx];
  if (!m) return pagePic(book, idx, color);
  let f = `pages/${e(book.id)}-p${String(idx + 1).padStart(2, `0`)}`,
    st = `display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:12px;background:#e8edf3`;
  let mo = PGMO[`${book.id}-p${String(idx + 1).padStart(2, `0`)}`];
  if (!still && !m.mp4 && m.fg && m.bg && Array.isArray(mo)) {
    let h = o(book.id + `#` + idx),
      kind = mo[2] === `b` ? `pmbreathe` : mo[2] === `s` ? `pmsway` : [`pmsway`, `pmbreathe`, `pmsway`][h % 3],
      dur = (2.2 + (h % 7) * 0.2).toFixed(2);
    return `<div class="pmv" role="img" aria-label="${idx + 1}쪽 그림" style="${st};position:relative;overflow:hidden"><img src="${f}.bg.webp" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><img src="${f}.fg.webp" alt="" class="pmfg ${kind}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform-origin:${+mo[0]}% ${+mo[1]}%;animation-duration:${dur}s;animation-delay:-${(h % 5) * 0.4}s"></div>`;
  }
  return m.mp4 && !still
    ? `<video src="${f}.mp4"${m.webp ? ` poster="${f}.webp"` : ``} muted autoplay loop playsinline disablepictureinpicture preload="auto" aria-label="${idx + 1}쪽 그림" style="${st}"></video>`
    : m.webp
      ? `<img src="${f}.webp" alt="${idx + 1}쪽 그림" loading="lazy" style="${st}">`
      : pagePic(book, idx, color);
}
function coverImg(n, i) {
  let l = n.title || ``,
    L = l.length,
    u = L <= 10 ? 27 : L <= 16 ? 23 : L <= 24 ? 19 : L <= 34 ? 16 : 14;
  return `<svg viewBox="0 0 200 270" role="img" aria-label="${e(l)} 표지" style="display:block;width:100%;height:auto"><defs><linearGradient id="cvg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".92"/><stop offset=".72" stop-color="#fff" stop-opacity=".78"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect width="200" height="270" fill="#e8edf3"/><image href="covers/${e(n.id)}.webp" x="0" y="0" width="200" height="270" preserveAspectRatio="xMidYMid slice"/>${i ? `<rect width="200" height="104" fill="url(#cvg)"/><foreignObject x="10" y="6" width="180" height="84"><div xmlns="http://www.w3.org/1999/xhtml" style="height:84px;display:flex;align-items:center;justify-content:center;text-align:center;color:#1d2433;font:400 ${u}px/1.12 Jua,Andika,sans-serif;overflow:hidden;word-break:break-word">${e(l)}</div></foreignObject>` : ``}<rect x="0.5" y="0.5" width="199" height="269" fill="none" stroke="#0000001a"/></svg>`;
}
function s(n, r, i = !0) {
  if (n.id && COV.has(String(n.id))) return coverImg(n, i);
  let c = n.bg || t[o(n.id) % t.length],
    l = n.title || ``,
    P;
  try {
    P = coverPick(n);
  } catch {
    P = { gnd: [], sky: [], scene: `out` };
  }
  let sc = P.scene;
  sc === `out` && n.motif === `rain` && (sc = `rain`);
  sc === `out` && n.motif === `snow` && (sc = `snow`);
  P.gnd.some((k) => WATER_IC.has(k)) && (sc === `out` || sc === `in`) && (sc = `pond`);
  let sky = sc === `night` ? `#26305a` : sc === `snow` ? `#dce9f7` : sc === `rain` ? `#b9c4d6` : sc === `in` ? `color-mix(in srgb,${c} 55%,#fff)` : `#cfe8ff`,
    ink = sc === `night` ? `#fff` : `#1d2433`,
    L = l.length,
    u = L <= 10 ? 27 : L <= 16 ? 23 : L <= 24 ? 19 : L <= 34 ? 16 : 14,
    top = i ? 92 : 30,
    h = o(n.id),
    bg = sceneBg(sc, c),
    art = ``,
    base = 228;
  if (!P.gnd.length && !P.sky.length) {
    let A = a[n.motif] || a.book;
    let fy = top + 6, fs = Math.min(140, 230 - fy);
    art = `<rect x="${100 - fs / 2 - 6}" y="${fy - 6}" width="${fs + 12}" height="${fs + 12}" rx="10" fill="#fff" stroke="#0000001f"/><svg x="${100 - fs / 2}" y="${fy}" width="${fs}" height="${fs}" viewBox="0 0 200 210" preserveAspectRatio="xMidYMid slice">${A(r)}</svg>`;
  } else {
    P.sky.forEach((k) => {
      art += `<g transform="translate(${h % 2 ? 128 : 22} ${top + 2}) scale(.8)">${IC[k](r)}</g>`;
    });
    let g = P.gnd,
      one = (k, cx, sc2, by) => `<g transform="translate(${cx - 30 * sc2} ${by - 60 * sc2}) scale(${sc2})">${IC[k](r)}</g>`;
    if (g.length === 1) art += one(g[0], 100, BIG_IC.has(g[0]) ? 2.3 : 2.1, base + (BIG_IC.has(g[0]) ? 6 : 0));
    else if (g.length === 2) {
      let [x1, x2] = h % 2 ? [78, 156] : [122, 46];
      art += one(g[1], x2, BIG_IC.has(g[1]) ? 1.5 : 1.15, base - 4) + one(g[0], x1, BIG_IC.has(g[0]) ? 2 : 1.85, base + 4);
    }
  }
  return `<svg viewBox="0 0 200 270" role="img" aria-label="${e(l)} 표지" style="display:block;width:100%;height:auto"><rect width="200" height="270" style="fill:${sky}"/><svg x="0" y="${top}" width="200" height="${270 - top}" viewBox="60 ${sc === `in` ? 20 : 30} 200 150" preserveAspectRatio="xMidYMax slice">${bg}</svg>${art}${i ? `<foreignObject x="10" y="6" width="180" height="84"><div xmlns="http://www.w3.org/1999/xhtml" style="height:84px;display:flex;align-items:center;justify-content:center;text-align:center;color:${ink};font:400 ${u}px/1.12 Jua,Andika,sans-serif;overflow:hidden;word-break:break-word;text-shadow:0 2px 0 ${sc === `night` ? `#0006` : `#fff9`}">${e(l)}</div></foreignObject>` : ``}<rect x="0.5" y="0.5" width="199" height="269" fill="none" stroke="#0000001a"/></svg>`;
}
function c(e) {
  return `<svg viewBox="0 0 200 270" aria-hidden="true" style="display:block;width:100%;height:auto"><rect width="200" height="270" style="fill:color-mix(in srgb,${e} 18%,#fff)"/>${[0, 1, 2, 3, 4].map((t) => `<rect x="${34 + t * 27}" y="${70 + (t % 3) * 14}" width="22" height="${170 - (t % 3) * 14}" rx="3" fill="${e}" opacity="${1 - t * 0.13}"/>`).join(``)}<rect y="240" width="200" height="30" fill="${e}"/></svg>`;
}
function l(e, t, n) {
  let r = e.recs
    .map(
      (e) =>
        `<tr><td></td><td class="en">${n(e.title)}</td><td class="en">${n(e.author)}</td><td></td></tr>`,
    )
    .join(``);
  return `<div class="wbpage"><span class="lvtag" style="background:${e.color}">${n(e.name)}</span><h1 style="margin-top:8px">영어 원서 북리포트 워크북</h1>
  <div class="fld"><span>이름:</span><span>반:</span><span>시작한 날:</span></div>
  <p style="font-size:13px;margin:4px 0">권장 학년 ${n(e.grade)} · 미국 학제 ${n(e.us)} · DRA ${n(e.dra || ``)} · Lexile ${n(e.lexile)} · 단어 수 ${n(e.words)}</p>
  <p style="font-size:13px;margin:4px 0">학습 순서: ① 단어 공부 → ② 눈으로 읽기 → ③ 단어 매칭 → ④ 퀴즈 풀기 → ⑤ 소리내어 따라 읽기 → ⑥ 북리포트</p>
  ${
    t.length
      ? `<h2 style="margin-top:12px">이 단계 도서 목록 (앱 수록 ${t.length}권)</h2><p style="font-size:12px;margin:0 0 6px">①~⑥을 마친 책에 ✓ 하고 날짜를 적어요.</p>
   <div class="cols">${t.map((e, t) => `<div>□ ${t + 1}. <span class="en">${n(e.title)}</span> <span style="color:#8a92a3">____/____</span></div>`).join(``)}</div>`
      : ``
  }
  <h2 style="margin-top:14px">함께 읽을 원서</h2>
  <table><thead><tr><th style="width:6%">✓</th><th>책 제목</th><th style="width:28%">지은이</th><th style="width:16%">읽은 날</th></tr></thead><tbody>${r}${Array.from({ length: 4 }, () => `<tr><td>&nbsp;</td><td></td><td></td><td></td></tr>`).join(``)}</tbody></table>
  <p style="font-size:11px;color:#5b6476">레벨 기준: 영어 원서 레벨 연계표. 추천 원서의 레벨은 대략적인 참고값이에요. 빈 줄에는 선생님이나 부모님이 고른 책을 적어요.</p></div>`;
}
var u = (e) => `<span class="blank" style="min-width:${e}mm"></span>`;
function d(e, t, n, r = t?.genre === `nonfiction`) {
  let i = (t?.level || e?.id || 3) <= 2 ? 8 : 10,
    a = r
      ? [
          [`Topic`, `무엇에 관한 책인가요?`],
          [`Fact 1`, `알게 된 사실 하나`],
          [`Fact 2`, `알게 된 사실 둘`],
          [`Fact 3`, `알게 된 사실 셋`],
        ]
      : [
          [`Characters`, `등장인물 (누가)`],
          [`Setting`, `배경 (언제, 어디서)`],
          [`Problem`, `문제 (무슨 일이 생겼나요)`],
          [`Solution`, `해결 (어떻게 되었나요)`],
        ],
    o = r
      ? [
          `This book is about ${u(70)}.`,
          `First, I learned that ${u(80)}.`,
          `I also learned that ${u(84)}.`,
          `The most interesting fact is ${u(72)}.`,
          `I want to know more about ${u(72)}.`,
        ]
      : [
          `This story is about ${u(80)}.`,
          `At the beginning, ${u(86)}.`,
          `Then, ${u(104)}.`,
          `In the end, ${u(94)}.`,
          `I think the story was ${u(40)} because ${u(46)}.`,
        ];
  return `<div class="wbpage report">
  <div class="rhead"><span class="lvtag" style="background:${e?.color || `#555`}">${n(e?.name || ``)}</span><b class="en">BOOK REPORT</b><span class="rid">${t ? n(t.id) : ``}</span></div>
  <div class="fld"><span>Name 이름:</span><span>Date 날짜:</span></div>
  <div class="rtitle"><b class="en">Title</b><span class="rline"></span></div>
  <h2><span class="en">My Words</span> 단어 정리</h2>
  <table class="wtab"><thead><tr><th style="width:5%">#</th><th style="width:26%">Word 단어</th><th>Meaning 뜻</th><th style="width:5%">#</th><th style="width:26%">Word 단어</th><th>Meaning 뜻</th></tr></thead>
   <tbody>${Array.from({ length: i / 2 }, (e, t) => `<tr><td>${t + 1}</td><td></td><td></td><td>${t + 1 + i / 2}</td><td></td><td></td></tr>`).join(``)}</tbody></table>
  <h2><span class="en">${r ? `What I Learned` : `Story Structure`}</span> ${r ? `정보 정리` : `이야기 구조`}</h2>
  <div class="g2">${a.map(([e, t]) => `<div class="box sbox"><b><span class="en">${e}</span> <small>${t}</small></b></div>`).join(``)}</div>
  <h2><span class="en">Summary</span> 요약 빈칸 채우기</h2>
  <div class="sum en">${o.map((e) => `<p>${e}</p>`).join(``)}</div>
  <div class="fld" style="margin-top:8px"><span>My rating 내 점수 ☆ ☆ ☆ ☆ ☆</span><span>Checked 확인:</span></div></div>`;
}
var ee = {
  fic: [
    `This story is about`,
    `At the beginning,`,
    `Then,`,
    `In the end,`,
    `I think the story was`,
  ],
  non: [
    `This book is about`,
    `First, I learned that`,
    `I also learned that`,
    `The most interesting fact is`,
    `I want to know more about`,
  ],
};
function te(e) {
  let t = {},
    n = new Set(
      `I The A An And But Then So He She It They We You His Her My Our Their This That What When Where Why How Who Mom Dad Yes No Oh Now One Next Look Here There Mr Mrs Ms Dr`.split(
        ` `,
      ),
    );
  for (let r of e.pages)
    for (let e of r.matchAll(/(?<=[a-z,;:] |["“])([A-Z][a-z]+)/g))
      n.has(e[1]) || (t[e[1]] = (t[e[1]] || 0) + 1);
  return Object.entries(t)
    .filter(([, e]) => e >= 2)
    .sort((e, t) => t[1] - e[1])
    .slice(0, 4)
    .map(([e]) => e)
    .join(`, `);
}
var ne = (e) => (e.match(/[^.!?]+[.!?]+/) || [e])[0].trim(),
  re = (e) => {
    let t = e.match(/[^.!?]+[.!?]+["”’]?/g) || [e];
    return t[t.length - 1].trim();
  };
function f(e, t, n) {
  let r = t.genre === `nonfiction`,
    i = t.answer,
    a = !i,
    o = r
      ? [`Topic`, `Fact 1`, `Fact 2`, `Fact 3`]
      : [`Characters`, `Setting`, `Problem`, `Solution`],
    s = i ? i.slice(0, 4) : r ? [t.title, ``, ``, ``] : [te(t), ``, ``, ``],
    c = i
      ? i.slice(4)
      : [``, ne(t.pages[0]), ``, re(t.pages[t.pages.length - 1]), ``],
    l = t.vocab.slice(0, (t.level || 3) <= 2 ? 8 : 10),
    u = Math.ceil(l.length / 2),
    d = (e) => (e ? `<span class="ans">${n(e)}</span>` : ``),
    f = [`a`, `b`, `c`, `d`];
  return `<div class="wbpage report key">
  <div class="rhead"><span class="lvtag" style="background:${e?.color || `#555`}">${n(e?.name || ``)}</span><b class="en">ANSWER KEY <small>답안지</small></b><span class="rid">${n(t.id)}</span></div>
  <div class="rtitle"><b class="en">Title</b><span class="rline ans">${n(t.title)}</span></div>
  <h2><span class="en">My Words</span> 단어 정리 <small class="note">이 책의 핵심 단어 예시 (학생이 고른 다른 단어도 맞아요)</small></h2>
  <table class="wtab"><thead><tr><th style="width:5%">#</th><th style="width:26%">Word 단어</th><th>Meaning 뜻</th><th style="width:5%">#</th><th style="width:26%">Word 단어</th><th>Meaning 뜻</th></tr></thead>
   <tbody>${Array.from({ length: u }, (e, t) => {
     let n = l[t],
       r = l[t + u];
     return `<tr><td>${t + 1}</td><td>${n ? d(n.word) : ``}</td><td>${n ? d(n.meaning_ko) : ``}</td><td>${t + 1 + u}</td><td>${r ? d(r.word) : ``}</td><td>${r ? d(r.meaning_ko) : ``}</td></tr>`;
   }).join(``)}</tbody></table>
  <h2><span class="en">${r ? `What I Learned` : `Story Structure`}</span> ${r ? `정보 정리` : `이야기 구조`} <small class="note">예시 답안</small></h2>
  <div class="g2">${o.map((e, t) => `<div class="box sbox"><b class="en">${e}</b><p class="en">${d(s[t])}</p></div>`).join(``)}</div>
  ${a && t.summary_ko ? `<p class="kref"><b>줄거리 참고</b> ${n(t.summary_ko)}</p>` : ``}
  <h2><span class="en">Summary</span> 요약 <small class="note">예시 답안</small></h2>
  <div class="sum en">${ee[r ? `non` : `fic`].map((e, t) => `<p>${n(e)} ${c[t] ? d(c[t]) : `<span class="blank" style="min-width:60mm"></span>`}</p>`).join(``)}</div>
  <p class="kq"><b>앱 퀴즈 정답</b> ${QZ(t).map((e, t) => `${t + 1}-${e.type === `ox` ? e.options[e.answer] : f[e.answer]}`).join(`  `)}</p></div>`;
}
function ie(e, t, n, r, i = !1) {
  return (
    l(e, t, r) +
    n.map((t) => d(e, t, r) + (i ? f(e, t, r) : ``)).join(``) +
    d(e, null, r, !1) +
    d(e, null, r, !0)
  );
}
var p = {
    get(e, t) {
      try {
        let n = localStorage.getItem(e);
        return n ? JSON.parse(n) : t;
      } catch {
        return t;
      }
    },
    set(e, t) {
      try {
        return localStorage.setItem(e, JSON.stringify(t)), !0;
      } catch {
        return !1;
      }
    },
    del(e) {
      try {
        localStorage.removeItem(e);
      } catch {}
    },
  },
  ae = `er-profiles`,
  m = `er-teacher-pin`,
  h = () => { let v0 = p.get(ae, []); return Array.isArray(v0) ? v0.filter((x) => x && typeof x == `object` && x.id) : []; },
  g = (e) => p.set(ae, e),
  _ = (e) => `er-rec-` + e,
  oe = () => {
    try {
      return sessionStorage.getItem(`er-cur`);
    } catch {
      return null;
    }
  },
  se = (e) => {
    try {
      e
        ? sessionStorage.setItem(`er-cur`, e)
        : sessionStorage.removeItem(`er-cur`);
    } catch {}
  },
  v = (e) => document.querySelector(e),
  y = (e) => [...document.querySelectorAll(e)],
  b = (e) =>
    String(e ?? ``).replace(
      /[&<>"']/g,
      (e) =>
        ({
          "&": `&amp;`,
          "<": `&lt;`,
          ">": `&gt;`,
          '"': `&quot;`,
          "'": `&#39;`,
        })[e],
    ),
  x = `<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
  S = (e) => +String(e).match(/^L(\d+)-/)?.[1] || 1,
  ce = (e) => {
    let t = e ? new Date(e) : null;
    return t
      ? `${t.getMonth() + 1}/${t.getDate()} ${String(t.getHours()).padStart(2, `0`)}:${String(t.getMinutes()).padStart(2, `0`)}`
      : `—`;
  },
  le;
function C(e) {
  let t = document.createElement(`div`);
  document.querySelectorAll(`.sheet.toast`).forEach((x) => x.remove()),
    (t.className = `sheet toast noprint`),
    t.setAttribute(`role`, `status`),
    (t.textContent = e),
    document.body.append(t),
    clearTimeout(le),
    (le = setTimeout(() => t.remove(), 2800));
}
/* ---- Claude page capabilities: voice, microphone, file saving ---- */
var CAP = { tts: null, dict: null, dl: null, ttsOff: !1, ready: !1 },
  SPK = { n: 0, onLine: null, onPos: null, onEnd: null, curText: [] },
  DIC = { on: !1, onPartial: null, onFinal: null, onIdle: null };
(function capInit(k = 0) {
  let c = window.claude;
  if (!c || typeof c.use != `function`) {
    k < 30 && setTimeout(() => capInit(k + 1), 300);
    return;
  }
  c.use(`tts`)
    .then((t) => {
      if (!t) return;
      CAP.tts = t;
      try {
        t.onLine?.(({ line, id }) => SPK.onLine?.(id, line));
        t.onPosition?.(({ ms, line, id }) => SPK.onPos?.(ms, id, line));
      } catch {}
    })
    .catch(() => {});
  c.use(`dictation`)
    .then((d) => {
      if (!d) return;
      CAP.dict = d;
      try {
        d.onPartial?.(({ text }) => DIC.onPartial?.(text));
        d.onFinal?.(({ text }) => DIC.onFinal?.(text));
        d.onState?.(({ state, reason }) => {
          DIC.on = state === `listening`;
          state === `idle` && DIC.onIdle?.(reason);
        });
      } catch {}
    })
    .catch(() => {});
  c.use(`downloads`)
    .then((d) => {
      d && (CAP.dl = d);
    })
    .catch(() => {});
})();
var enVoice = null;
function pickVoice() {
  try {
    let v = speechSynthesis.getVoices().filter((e) => /^en/i.test(e.lang));
    enVoice =
      v.find((e) => /en[-_]US/i.test(e.lang) && e.localService) ||
      v.find((e) => /en[-_]US/i.test(e.lang)) ||
      v[0] ||
      null;
  } catch {}
}
try {
  pickVoice(), speechSynthesis.addEventListener?.(`voiceschanged`, pickVoice);
} catch {}
/* say(lines, {rate, onLine(i), onPos(ms,i), onEnd()}) ; returns a token or 0 */
function say(lines, o = {}) {
  spkStop();
  lines = lines.map((e) => String(e).trim()).filter(Boolean).slice(0, 100);
  if (!lines.length) return 0;
  let tok = ++SPK.n,
    rate = o.rate || 0.85,
    done = () => {
      SPK.n === tok && ((SPK.onLine = SPK.onPos = null), o.onEnd?.());
    };
  SPK.curText = lines;
  if (CAP.tts && !CAP.ttsOff) {
    /* 줄 번호는 이번 읽기의 id("tok.i")로 확인: 앞선 읽기에서 늦게 온 신호는 버린다 */
    let idx = (id, line) => {
      if (typeof id == `string` && id.includes(`.`)) {
        let [a, b] = id.split(`.`);
        return +a === tok ? +b : null;
      }
      return Number.isInteger(line) && line >= 0 && line < lines.length ? line : null;
    };
    (SPK.onLine = (id, line) => {
      let i = idx(id, line);
      SPK.n === tok && i != null && o.onLine?.(i);
    }),
      (SPK.onPos = (ms, id, line) => {
        let i = idx(id, line);
        SPK.n === tok && i != null && o.onPos?.(ms, i);
      });
    let arr = lines.map((e, i) => ({
      text: e.slice(0, 2e3),
      language: `en`,
      rate,
      id: `${tok}.${i}`,
    }));
    try {
      o.onLine?.(0);
      CAP.tts
        .speak(arr, { rate, language: `en` })
        .then(done)
        .catch((e) => {
          if (SPK.n !== tok) return;
          let c = e?.code;
          c === `not_granted`
            ? ((CAP.ttsOff = !0),
              C(`Claude 설정에서 소리 읽어 주기가 꺼져 있어요.`),
              done())
            : c === `rate_limited`
              ? (C(`잠깐 쉬었다가 다시 눌러 주세요.`), done())
              : c === `busy`
                ? (C(`마이크가 듣는 중이라 읽어 줄 수 없어요.`), done())
                : c === `no_gesture`
                  ? (C(`버튼을 한 번 더 눌러 주세요.`), done())
                  : (c === `viewer_stopped` || c === `stopped`) ? done() : browserSay(lines, rate, o, tok);
        });
      return tok;
    } catch {}
  }
  browserSay(lines, rate, o, tok);
  return tok;
}
function browserSay(lines, rate, o, tok) {
  if (!(`speechSynthesis` in window)) {
    C(`이 브라우저는 읽어 주기를 지원하지 않아요.`), o.onEnd?.();
    return;
  }
  let go = () => {
    if (SPK.n !== tok) return;
    enVoice || pickVoice();
    lines.forEach((t, i) => {
      let u = new SpeechSynthesisUtterance(t);
      (u.lang = enVoice?.lang || `en-US`),
        enVoice && (u.voice = enVoice),
        (u.rate = rate),
        (u.onstart = () => SPK.n === tok && o.onLine?.(i)),
        (u.onboundary = (e) => {
          SPK.n === tok && e.name !== `sentence` && o.onChar?.(i, e.charIndex);
        }),
        (u.onend = () => {
          SPK.n === tok && i === lines.length - 1 && o.onEnd?.();
        }),
        (u.onerror = (e) => {
          SPK.n === tok &&
            e.error !== `interrupted` &&
            e.error !== `canceled` &&
            (C(`이 기기에서는 소리를 낼 수 없어요. 크롬 브라우저에서 열어 주세요.`),
            o.onEnd?.());
        }),
        speechSynthesis.speak(u);
    });
    try {
      speechSynthesis.resume();
    } catch {}
  };
  try {
    speechSynthesis.speaking || speechSynthesis.pending
      ? (speechSynthesis.cancel(), setTimeout(go, 80))
      : go();
  } catch {
    C(`이 기기에서는 소리를 낼 수 없어요.`), o.onEnd?.();
  }
}
function spkStop() {
  SPK.n++, (SPK.onLine = SPK.onPos = null);
  try {
    CAP.tts?.stop?.();
  } catch {}
  try {
    (speechSynthesis.speaking || speechSynthesis.pending) &&
      speechSynthesis.cancel();
  } catch {}
}
/* rough word position from milliseconds heard (Claude voice gives no word timing) */
var msToChar = (ms, rate) => Math.floor((ms / 1e3) * 13.5 * rate);
/* ---- PDF files instead of window.print ---- */
var pdfLibP = null;
function loadScript(s) {
  return new Promise((ok, no) => {
    let e = document.createElement(`script`);
    (e.src = s), (e.onload = ok), (e.onerror = no), document.head.append(e);
  });
}
function pdfLibs() {
  return (pdfLibP ||= Promise.all([
    loadScript(`./assets/vendor/jspdf.umd.min.js`),
    loadScript(`./assets/vendor/html2canvas.min.js`),
  ])
    .then(() => ({ J: window.jspdf.jsPDF, h: window.html2canvas }))
    .catch((e) => {
      throw ((pdfLibP = null), e);
    }));
}
var fileSafe = (e) =>
  String(e || ``)
    .replace(/[\\/:*?"<>|]+/g, ``)
    .replace(/\s+/g, ` `)
    .trim()
    .slice(0, 60);
var pdfBusy = !1;
async function savePdf(html, name, btn) {
  if (pdfBusy) return;
  if (!CAP.dl) {
    let top = !0;
    try {
      top = window.self === window.top;
    } catch {
      top = !1;
    }
    if (top) {
      (v(`#print`).innerHTML = html), window.print();
      return;
    }
    C(
      `이 화면에서는 PDF 저장을 쓸 수 없어요. 크롬이나 Claude 웹에서 열어 주세요.`,
    );
    return;
  }
  pdfBusy = !0;
  let old = btn?.innerHTML;
  btn && ((btn.disabled = !0), (btn.textContent = `PDF 만드는 중…`));
  let box = document.createElement(`div`);
  try {
    let { J: J2, h: h2 } = await pdfLibs();
    (box.className = `pdfbox`), (box.innerHTML = html), document.body.append(box);
    try {
      await document.fonts?.ready;
    } catch {}
    let pages = [...box.querySelectorAll(`.wbpage`)],
      doc = new J2({ unit: `mm`, format: `a4`, compress: !0 }),
      first = !0;
    for (let i = 0; i < pages.length; i++) {
      btn && (btn.textContent = `PDF 만드는 중 ${i + 1}/${pages.length}`);
      let cv = await h2(pages[i], {
          scale: 1.6,
          backgroundColor: `#ffffff`,
          logging: !1,
          useCORS: !0,
        }),
        ph = Math.round((cv.width * 297) / 210),
        n = Math.max(1, Math.ceil((cv.height - 4) / ph));
      for (let k = 0; k < n; k++) {
        let part = cv;
        if (n > 1) {
          (part = document.createElement(`canvas`)),
            (part.width = cv.width),
            (part.height = ph);
          let cx = part.getContext(`2d`);
          (cx.fillStyle = `#fff`),
            cx.fillRect(0, 0, part.width, ph),
            cx.drawImage(cv, 0, -k * ph);
        }
        first || doc.addPage(), (first = !1);
        doc.addImage(
          part.toDataURL(`image/jpeg`, 0.9),
          `JPEG`,
          0,
          0,
          210,
          Math.min(297, (part.height * 210) / part.width),
        );
      }
    }
    box.remove();
    let blob = doc.output(`blob`);
    btn && (btn.textContent = `저장하는 중…`);
    await CAP.dl.save({ filename: fileSafe(name) + `.pdf`, data: blob });
    C(`PDF를 저장했어요. 파일을 열어서 인쇄하면 돼요.`);
  } catch (e) {
    box.remove();
    let c = e?.code;
    C(
      c === `declined`
        ? `저장을 취소했어요.`
        : c === `rate_limited`
          ? `잠깐 쉬었다가 다시 눌러 주세요.`
          : c === `host_unavailable`
            ? `이 앱에서는 파일 저장이 안 돼요. 크롬이나 Claude 웹에서 열어 주세요.`
            : `PDF를 만들지 못했어요. 다시 눌러 주세요.`,
    );
  } finally {
    (pdfBusy = !1), btn && ((btn.disabled = !1), (btn.innerHTML = old));
  }
}
/* ---- simple drawn picture for each page (icons picked from the page's words) ---- */
var SKIN = `#f5c9a0`,
  PERSON = (o = {}) => {
    let { top = `#e8484d`, hair = `#4a2e1a`, skirt = !1, gray = !1, h = 1, bald = !1, bun = !1 } = o,
      hc = gray ? `#c9c9c9` : hair;
    return `<g transform="translate(30 60) scale(${h}) translate(-30 -60)"><rect x="23" y="41" width="6" height="19" rx="2" fill="#3a4660"/><rect x="31" y="41" width="6" height="19" rx="2" fill="#3a4660"/>${skirt ? `<path d="M20 50l4-28h12l4 28z" fill="${top}"/>` : `<rect x="21" y="22" width="18" height="22" rx="6" fill="${top}"/>`}<path d="M21 26l-6 14M39 26l6 14" stroke="${SKIN}" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="12" r="9" fill="${SKIN}"/>${bald ? `<path d="M21 11q0-7 4-8M39 11q0-7-4-8" stroke="${hc}" stroke-width="3" fill="none"/>` : `<path d="M21 12q-1-11 9-11t9 11q-4-6-9-6t-9 6z" fill="${hc}"/>`}${bun ? `<circle cx="30" cy="1" r="4" fill="${hc}"/>` : ``}${skirt && !bun ? `<path d="M21 10q-3 8 0 14M39 10q3 8 0 14" stroke="${hc}" stroke-width="4" fill="none"/>` : ``}<circle cx="27" cy="12" r="1.3" fill="#222"/><circle cx="33" cy="12" r="1.3" fill="#222"/><path d="M27 16q3 2 6 0" stroke="#a0522d" stroke-width="1.2" fill="none"/></g>`;
  },
  IC = {
    mom: (c) => PERSON({ top: `#d94f8a`, skirt: !0 }),
    dad: (c) => PERSON({ top: `#2f7de1`, hair: `#2b2b2b` }),
    grandma: (c) => PERSON({ top: `#8250c8`, skirt: !0, gray: !0, bun: !0 }),
    grandpa: (c) => PERSON({ top: `#6b7a8f`, gray: !0, bald: !0 }),
    girl: (c) => PERSON({ top: `#ff8c42`, skirt: !0, h: 0.72, hair: `#6b3e1f` }),
    boy: (c) => PERSON({ top: `#2a9d6a`, h: 0.72 }),
    kid: (c) => PERSON({ top: c, h: 0.72, hair: `#3b2a1a` }),
    baby: (c) => `<ellipse cx="30" cy="50" rx="12" ry="10" fill="#bfe3ff"/><circle cx="30" cy="34" r="9" fill="${SKIN}"/><circle cx="27" cy="34" r="1.2" fill="#222"/><circle cx="33" cy="34" r="1.2" fill="#222"/><path d="M28 26q2-4 4 0" stroke="#4a2e1a" stroke-width="1.5" fill="none"/>`,
    teacher: (c) => PERSON({ top: `#1aa0b8`, hair: `#2b2b2b`, skirt: !0 }) + `<rect x="40" y="30" width="10" height="13" fill="#fff" stroke="#555"/>`,
    cat: () => `<path d="M14 60c0-18 6-26 16-26s16 8 16 26z" fill="#f29e4c"/><circle cx="30" cy="28" r="12" fill="#f29e4c"/><path d="M19 22l-2-12 9 6zM41 22l2-12-9 6z" fill="#f29e4c"/><circle cx="26" cy="27" r="1.8" fill="#222"/><circle cx="34" cy="27" r="1.8" fill="#222"/><path d="M28 32l2 1.5 2-1.5" stroke="#222" fill="none"/><path d="M46 56q10-4 8-16" stroke="#f29e4c" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    dog: () => `<rect x="8" y="34" width="38" height="16" rx="8" fill="#c98b55"/><circle cx="46" cy="28" r="11" fill="#c98b55"/><ellipse cx="41" cy="29" rx="4" ry="9" fill="#7a4e2a"/><circle cx="49" cy="26" r="1.7" fill="#222"/><circle cx="56" cy="31" r="2.2" fill="#222"/><rect x="12" y="46" width="5" height="14" rx="2" fill="#c98b55"/><rect x="36" y="46" width="5" height="14" rx="2" fill="#c98b55"/><path d="M8 38q-7-6-5-14" stroke="#c98b55" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    fish: () => `<path d="M6 40c12-15 34-15 44 0-10 15-32 15-44 0z" fill="#ff8c42"/><path d="M50 40l10-10v20z" fill="#ff8c42"/><circle cx="17" cy="37" r="2.2" fill="#222"/><path d="M26 32q5 8 0 16" stroke="#fff8" stroke-width="2" fill="none"/>`,
    bird: (c) => `<ellipse cx="28" cy="44" rx="15" ry="11" fill="${c}"/><circle cx="41" cy="33" r="8" fill="${c}"/><path d="M48 33l8 2-8 3z" fill="#ffb02e"/><circle cx="43" cy="31" r="1.6" fill="#222"/><path d="M18 42q8-9 18 0" stroke="#0003" stroke-width="3" fill="none"/><path d="M26 55v5M32 55v5" stroke="#e08a1e" stroke-width="2"/>`,
    hen: () => `<ellipse cx="28" cy="42" rx="17" ry="14" fill="#fff" stroke="#ddd"/><circle cx="42" cy="28" r="8" fill="#fff" stroke="#ddd"/><path d="M38 20q2-6 4-1 2-5 4 1z" fill="#e8484d"/><path d="M49 28l7 2-7 3z" fill="#ffb02e"/><circle cx="43" cy="26" r="1.5" fill="#222"/><path d="M24 55v5M32 55v5" stroke="#e08a1e" stroke-width="2"/>`,
    duck: () => `<ellipse cx="28" cy="46" rx="18" ry="11" fill="#ffd23f"/><circle cx="42" cy="30" r="9" fill="#ffd23f"/><path d="M50 30l9 2-9 4z" fill="#ff8c42"/><circle cx="44" cy="28" r="1.6" fill="#222"/>`,
    owl: () => `<ellipse cx="30" cy="40" rx="16" ry="20" fill="#8a5a3b"/><circle cx="23" cy="32" r="7" fill="#fff"/><circle cx="37" cy="32" r="7" fill="#fff"/><circle cx="23" cy="32" r="3" fill="#222"/><circle cx="37" cy="32" r="3" fill="#222"/><path d="M28 38l2 4 2-4z" fill="#ffb02e"/><path d="M16 22l4 6M44 22l-4 6" stroke="#8a5a3b" stroke-width="4"/>`,
    bug: () => `<ellipse cx="30" cy="46" rx="16" ry="13" fill="#e8484d"/><path d="M30 33v26" stroke="#222" stroke-width="2"/><circle cx="23" cy="43" r="3" fill="#222"/><circle cx="37" cy="50" r="3" fill="#222"/><circle cx="30" cy="32" r="6" fill="#222"/>`,
    ant: () => `<circle cx="14" cy="46" r="6" fill="#3b2a1a"/><circle cx="28" cy="48" r="6" fill="#3b2a1a"/><ellipse cx="44" cy="48" rx="9" ry="7" fill="#3b2a1a"/><path d="M12 40l-4-8M16 40l2-9M22 52l-4 8M28 54v6M34 52l4 8" stroke="#3b2a1a" stroke-width="2"/>`,
    bee: () => `<ellipse cx="30" cy="40" rx="15" ry="11" fill="#ffd23f"/><path d="M25 30v20M33 30v20" stroke="#222" stroke-width="4"/><ellipse cx="26" cy="26" rx="7" ry="5" fill="#dff3ff" stroke="#9cc"/><ellipse cx="36" cy="26" rx="7" ry="5" fill="#dff3ff" stroke="#9cc"/><circle cx="43" cy="38" r="1.6" fill="#222"/>`,
    frog: () => `<ellipse cx="30" cy="48" rx="20" ry="12" fill="#56c26b"/><circle cx="21" cy="34" r="7" fill="#56c26b"/><circle cx="39" cy="34" r="7" fill="#56c26b"/><circle cx="21" cy="33" r="3" fill="#222"/><circle cx="39" cy="33" r="3" fill="#222"/><path d="M22 50q8 5 16 0" stroke="#2f7d43" stroke-width="2" fill="none"/>`,
    fox: () => `<path d="M14 60c0-16 7-24 16-24s16 8 16 24z" fill="#ef7d32"/><path d="M16 30l14-18 14 18-14 12z" fill="#ef7d32"/><path d="M18 16l4 10-7-2zM42 16l-4 10 7-2z" fill="#ef7d32"/><path d="M24 32l6 8 6-8z" fill="#fff"/><circle cx="25" cy="28" r="1.6" fill="#222"/><circle cx="35" cy="28" r="1.6" fill="#222"/><path d="M46 58q14-4 10-20" stroke="#ef7d32" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    bear: () => `<path d="M12 60c0-18 8-26 18-26s18 8 18 26z" fill="#8a5a3b"/><circle cx="30" cy="24" r="14" fill="#8a5a3b"/><circle cx="18" cy="12" r="5" fill="#8a5a3b"/><circle cx="42" cy="12" r="5" fill="#8a5a3b"/><ellipse cx="30" cy="29" rx="6" ry="4.5" fill="#d9b48f"/><circle cx="30" cy="27" r="2" fill="#222"/><circle cx="25" cy="21" r="1.7" fill="#222"/><circle cx="35" cy="21" r="1.7" fill="#222"/>`,
    mouse: () => `<ellipse cx="28" cy="50" rx="16" ry="10" fill="#a8a8b3"/><circle cx="40" cy="38" r="5" fill="#a8a8b3"/><circle cx="44" cy="46" r="1.5" fill="#222"/><path d="M12 52q-10 2-10-8" stroke="#a8a8b3" stroke-width="2" fill="none"/><circle cx="47" cy="50" r="1.8" fill="#e88"/>`,
    pig: () => `<ellipse cx="28" cy="42" rx="20" ry="14" fill="#f6a5b6"/><circle cx="46" cy="36" r="9" fill="#f6a5b6"/><ellipse cx="52" cy="38" rx="4" ry="3" fill="#e57f98"/><circle cx="45" cy="33" r="1.5" fill="#222"/><path d="M14 54v6M22 54v6M34 54v6" stroke="#f6a5b6" stroke-width="4"/>`,
    cow: () => `<rect x="6" y="28" width="40" height="22" rx="8" fill="#fff" stroke="#ccc"/><circle cx="18" cy="36" r="5" fill="#333"/><circle cx="34" cy="42" r="4" fill="#333"/><rect x="42" y="20" width="16" height="16" rx="6" fill="#fff" stroke="#ccc"/><ellipse cx="51" cy="34" rx="7" ry="4" fill="#f6a5b6"/><path d="M10 48v12M18 48v12M34 48v12M40 48v12" stroke="#888" stroke-width="4"/>`,
    horse: () => `<rect x="6" y="28" width="38" height="18" rx="8" fill="#a0702a"/><path d="M40 32l8-20h8l2 12-8 4z" fill="#a0702a"/><path d="M40 14l6 14" stroke="#4a2e1a" stroke-width="4"/><path d="M10 44v16M18 44v16M32 44v16M40 44v16" stroke="#a0702a" stroke-width="4"/><circle cx="52" cy="17" r="1.5" fill="#222"/>`,
    rabbit: () => `<ellipse cx="30" cy="48" rx="15" ry="12" fill="#fff" stroke="#ddd"/><circle cx="30" cy="30" r="10" fill="#fff" stroke="#ddd"/><ellipse cx="25" cy="10" rx="4" ry="11" fill="#fff" stroke="#ddd"/><ellipse cx="35" cy="10" rx="4" ry="11" fill="#fff" stroke="#ddd"/><circle cx="26" cy="29" r="1.6" fill="#222"/><circle cx="34" cy="29" r="1.6" fill="#222"/><circle cx="30" cy="33" r="1.5" fill="#f6a5b6"/>`,
    sun: () => `<circle cx="30" cy="30" r="13" fill="#ffc93c"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M30 9v-7" stroke="#ffc93c" stroke-width="3" stroke-linecap="round" transform="rotate(${a} 30 30)"/>`).join(``)}`,
    moon: () => `<path d="M38 8a22 22 0 1 0 14 38 18 18 0 1 1-14-38z" fill="#fff3c4"/>`,
    star: () => `<path d="M30 6l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#ffd23f"/>`,
    cloud: () => `<ellipse cx="22" cy="34" rx="14" ry="10" fill="#fff"/><ellipse cx="36" cy="30" rx="16" ry="13" fill="#fff"/><ellipse cx="46" cy="38" rx="11" ry="8" fill="#fff"/>`,
    tree: () => `<rect x="26" y="34" width="8" height="26" fill="#7a4e2a"/><circle cx="30" cy="24" r="17" fill="#3bb273"/><circle cx="19" cy="32" r="10" fill="#2f9a5f"/><circle cx="42" cy="31" r="10" fill="#2f9a5f"/>`,
    flower: () => `<path d="M30 60V30" stroke="#3bb273" stroke-width="3"/><ellipse cx="22" cy="48" rx="7" ry="3" fill="#3bb273" transform="rotate(-30 22 48)"/>${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="30" cy="18" rx="5" ry="8" fill="#ff7aa8" transform="rotate(${a} 30 26)"/>`).join(``)}<circle cx="30" cy="26" r="5" fill="#ffd23f"/>`,
    leaf: () => `<path d="M10 50q4-34 42-38-4 38-42 38z" fill="#e9a23b"/><path d="M10 50q18-16 34-30" stroke="#b06d15" stroke-width="2" fill="none"/>`,
    grass: () => `<path d="M6 60q4-20 8-24 0 14 2 24M18 60q2-24 8-30-2 18 0 30M30 60q4-22 10-26-4 16-2 26M42 60q2-18 10-22-4 12-2 22" fill="#3bb273"/>`,
    rock: () => `<path d="M6 60q2-22 18-26 18-4 28 10 6 8 4 16z" fill="#9aa3b2"/><path d="M20 42q8-4 14 0" stroke="#fff6" stroke-width="2" fill="none"/>`,
    log: () => `<rect x="6" y="40" width="44" height="18" rx="9" fill="#9b6a3c"/><ellipse cx="48" cy="49" rx="6" ry="9" fill="#d9b07a"/><circle cx="48" cy="49" r="3" fill="none" stroke="#9b6a3c"/>`,
    nest: () => `<ellipse cx="24" cy="44" rx="5" ry="6" fill="#e9f3ff"/><ellipse cx="34" cy="44" rx="5" ry="6" fill="#e9f3ff"/><path d="M8 44q22 22 44 0z" fill="#9b6a3c"/><path d="M10 46q20 6 40 0M14 52q16 4 32 0" stroke="#6b4423" stroke-width="1.5" fill="none"/>`,
    hat: (c) => `<ellipse cx="30" cy="54" rx="26" ry="6" fill="${c}"/><path d="M16 54q0-30 14-30t14 30z" fill="${c}"/><rect x="16" y="46" width="28" height="5" fill="#0003"/>`,
    box: () => `<path d="M8 30h44v30H8z" fill="#d9a066"/><path d="M8 30l6-10h32l6 10z" fill="#c48a4e"/><path d="M30 30v30" stroke="#a8743d" stroke-width="2"/>`,
    gift: (c) => `<rect x="10" y="30" width="40" height="30" fill="${c}"/><rect x="8" y="24" width="44" height="8" fill="${c}"/><path d="M30 24v36" stroke="#ffd23f" stroke-width="5"/><path d="M30 24q-12-14-14-2zM30 24q12-14 14-2z" fill="#ffd23f"/>`,
    ball: (c) => `<circle cx="30" cy="42" r="18" fill="${c}"/><path d="M12 42h36M30 24q10 18 0 36" stroke="#fff" stroke-width="3" fill="none"/>`,
    bag: (c) => `<rect x="12" y="28" width="36" height="32" rx="6" fill="${c}"/><path d="M20 28q0-14 10-14t10 14" stroke="${c}" stroke-width="4" fill="none"/><rect x="18" y="40" width="24" height="10" rx="3" fill="#fff4"/>`,
    pot: () => `<path d="M10 34h40l-4 26H14z" fill="#566070"/><rect x="6" y="30" width="48" height="6" rx="3" fill="#3f4756"/><path d="M22 24q2-6 0-12M30 24q2-6 0-12M38 24q2-6 0-12" stroke="#ccd" stroke-width="2" fill="none"/>`,
    cup: (c) => `<path d="M14 30h26l-3 28H17z" fill="${c}"/><path d="M40 36q10 0 8 10t-10 6" stroke="${c}" stroke-width="4" fill="none"/>`,
    bed: (c) => `<rect x="2" y="40" width="56" height="12" fill="#9b6a3c"/><rect x="2" y="26" width="6" height="34" fill="#7a4e2a"/><rect x="52" y="34" width="6" height="26" fill="#7a4e2a"/><rect x="8" y="34" width="44" height="8" rx="3" fill="${c}"/><ellipse cx="14" cy="32" rx="6" ry="4" fill="#fff"/>`,
    bus: () => `<rect x="2" y="22" width="56" height="30" rx="5" fill="#ffc93c"/>${[6, 20, 34].map((x) => `<rect x="${x}" y="27" width="11" height="10" rx="2" fill="#9fd3ff"/>`).join(``)}<rect x="48" y="27" width="7" height="18" fill="#9fd3ff"/><circle cx="14" cy="54" r="6" fill="#333"/><circle cx="46" cy="54" r="6" fill="#333"/>`,
    car: (c) => `<path d="M4 46q0-10 10-10l8-10h18l10 10q8 0 8 10v6H4z" fill="${c}"/><path d="M24 29h7v8H18zM34 29h5l7 8H34z" fill="#9fd3ff"/><circle cx="16" cy="53" r="6" fill="#333"/><circle cx="46" cy="53" r="6" fill="#333"/>`,
    truck: (c) => `<rect x="2" y="24" width="34" height="26" fill="${c}"/><path d="M36 32h12l8 10v8H36z" fill="#566070"/><rect x="40" y="35" width="8" height="7" fill="#9fd3ff"/><circle cx="14" cy="53" r="6" fill="#333"/><circle cx="46" cy="53" r="6" fill="#333"/>`,
    bike: (c) => `<circle cx="14" cy="46" r="11" fill="none" stroke="#333" stroke-width="3"/><circle cx="46" cy="46" r="11" fill="none" stroke="#333" stroke-width="3"/><path d="M14 46l12-16h16l4 16M26 30l8 16 8-16M22 26h8M42 30v-6h6" stroke="${c}" stroke-width="3" fill="none" stroke-linejoin="round"/>`,
    boat: (c) => `<path d="M4 44h52l-8 14H12z" fill="${c}"/><rect x="29" y="10" width="3" height="34" fill="#5b3a1e"/><path d="M32 12l18 26H32z" fill="#fff"/>`,
    ship: () => `<path d="M2 42h56l-8 16H10z" fill="#2f5d8a"/><rect x="14" y="28" width="30" height="14" fill="#fff"/><rect x="20" y="16" width="8" height="12" fill="#e8484d"/>${[17, 26, 35].map((x) => `<circle cx="${x}" cy="35" r="2.5" fill="#9fd3ff"/>`).join(``)}`,
    book: (c) => `<path d="M6 30q12-6 24 0v26q-12-6-24 0z" fill="#fff" stroke="#555"/><path d="M54 30q-12-6-24 0v26q12-6 24 0z" fill="#fff" stroke="#555"/><path d="M10 38h16M10 44h16M34 38h16M34 44h16" stroke="${c}" stroke-width="2"/>`,
    kite: (c) => `<path d="M34 4l14 18-14 20-14-20z" fill="${c}"/><path d="M34 4v38M20 22h28" stroke="#fff" stroke-width="2"/><path d="M34 42q-6 8 2 12t-4 6" stroke="#333" stroke-width="1.5" fill="none"/>`,
    cake: () => `<rect x="10" y="36" width="40" height="22" rx="4" fill="#ffd6e0"/><path d="M10 42q5 4 10 0t10 0 10 0 10 0" stroke="#fff" stroke-width="4" fill="none"/><rect x="28" y="24" width="4" height="12" fill="#7cc4ff"/><path d="M30 16q3 4 0 8-3-4 0-8z" fill="#ffb02e"/>`,
    apple: () => `<circle cx="30" cy="42" r="16" fill="#e8484d"/><path d="M30 26q2-8 6-10" stroke="#7a4e2a" stroke-width="3" fill="none"/><ellipse cx="38" cy="22" rx="6" ry="3" fill="#3bb273"/><ellipse cx="24" cy="36" rx="3" ry="5" fill="#fff5"/>`,
    egg: () => `<ellipse cx="30" cy="44" rx="11" ry="15" fill="#fff8e7" stroke="#e0d4b8"/>`,
    corn: () => `<ellipse cx="30" cy="36" rx="9" ry="22" fill="#ffd23f"/><path d="M30 58q-18-10-14-34M30 58q18-10 14-34" fill="#7cc47f"/><path d="M26 22v28M34 22v28" stroke="#e0a800" stroke-width="1.5"/>`,
    bell: () => `<path d="M16 50q0-30 14-30t14 30z" fill="#ffc93c"/><rect x="12" y="48" width="36" height="5" rx="2" fill="#e0a800"/><circle cx="30" cy="56" r="4" fill="#e0a800"/>`,
    chair: (c) => `<rect x="14" y="10" width="6" height="50" fill="#9b6a3c"/><rect x="14" y="34" width="32" height="6" fill="${c}"/><rect x="40" y="38" width="6" height="22" fill="#9b6a3c"/>`,
    table: () => `<rect x="4" y="30" width="52" height="7" rx="2" fill="#9b6a3c"/><rect x="8" y="36" width="5" height="24" fill="#7a4e2a"/><rect x="47" y="36" width="5" height="24" fill="#7a4e2a"/>`,
    house: (c) => `<rect x="10" y="28" width="40" height="32" fill="#fff6e5" stroke="#555"/><path d="M4 30l26-22 26 22z" fill="${c}"/><rect x="25" y="40" width="10" height="20" fill="#9b6a3c"/><rect x="14" y="36" width="8" height="8" fill="#9fd3ff"/><rect x="38" y="36" width="8" height="8" fill="#9fd3ff"/>`,
    hut: () => `<rect x="12" y="32" width="36" height="28" fill="#c9a26b"/><path d="M4 34l26-24 26 24z" fill="#d9b25a"/><rect x="25" y="42" width="10" height="18" fill="#6b4423"/>`,
    lamp: (c) => `<path d="M18 30l6-18h12l6 18z" fill="${c}"/><rect x="28" y="30" width="4" height="24" fill="#555"/><rect x="20" y="54" width="20" height="6" rx="2" fill="#555"/>`,
    drum: (c) => `<ellipse cx="30" cy="30" rx="20" ry="7" fill="#f3e3c3" stroke="#555"/><path d="M10 30v20q20 12 40 0V30" fill="${c}"/><path d="M10 34l10 18 10-18 10 18 10-18" stroke="#fff" stroke-width="2" fill="none"/>`,
    map: () => `<path d="M4 20l16-6 18 6 18-6v38l-18 6-18-6-16 6z" fill="#f6e7b8" stroke="#a88b4a"/><path d="M14 40q10-14 20-4t14-10" stroke="#e8484d" stroke-width="2" stroke-dasharray="3 3" fill="none"/><path d="M44 22l4 4M48 22l-4 4" stroke="#e8484d" stroke-width="2"/>`,
    tent: (c) => `<path d="M2 60L30 14l28 46z" fill="${c}"/><path d="M30 14v46M22 60l8-16 8 16" fill="#0003"/>`,
    fire: () => `<path d="M14 58l32-6M14 52l32 6" stroke="#7a4e2a" stroke-width="4"/><path d="M30 50q-14-8-4-22 0 8 6 8-2-10 6-16 0 14 6 18 0 10-14 12z" fill="#ff8c42"/><path d="M30 50q-6-4-2-10 2 4 4 4 2-4 4-6 2 8-6 12z" fill="#ffd23f"/>`,
    pen: (c) => `<path d="M14 52l30-30 6 6-30 30-8 2z" fill="${c}"/><path d="M12 60l2-8 6 6z" fill="#333"/>`,
    door: (c) => `<rect x="14" y="6" width="32" height="54" rx="2" fill="${c}"/><circle cx="40" cy="36" r="2.5" fill="#ffd23f"/>`,
    window: () => `<rect x="10" y="12" width="40" height="36" fill="#bfe3ff" stroke="#fff" stroke-width="4"/><path d="M30 12v36M10 30h40" stroke="#fff" stroke-width="3"/>`,
    robot: (c) => `<rect x="16" y="10" width="28" height="20" rx="5" fill="#d5dbe6" stroke="#4b5a75" stroke-width="2"/><circle cx="25" cy="20" r="3" fill="${c}"/><circle cx="35" cy="20" r="3" fill="${c}"/><rect x="18" y="32" width="24" height="20" rx="3" fill="#b9c3d6"/><rect x="20" y="52" width="6" height="8" fill="#4b5a75"/><rect x="34" y="52" width="6" height="8" fill="#4b5a75"/>`,
    rocket: (c) => `<path d="M30 4q12 12 10 36H20Q18 16 30 4z" fill="#eef1f7" stroke="#555"/><circle cx="30" cy="22" r="4" fill="#9fd3ff"/><path d="M20 32l-8 12h10zM40 32l8 12H38z" fill="${c}"/><path d="M24 42q6 14 12 0z" fill="#ff8c42"/>`,
    train: (c) => `<rect x="4" y="26" width="30" height="24" fill="${c}"/><rect x="34" y="16" width="20" height="34" fill="${c}"/><rect x="38" y="22" width="12" height="10" fill="#9fd3ff"/><rect x="10" y="14" width="8" height="12" fill="#333"/><circle cx="14" cy="54" r="6" fill="#333"/><circle cx="44" cy="54" r="6" fill="#333"/>`,
    shell: () => `<path d="M30 58L10 30q20-22 40 0z" fill="#ffd3c4" stroke="#e0a090"/><path d="M30 58V14M30 58L18 22M30 58l12-36" stroke="#e0a090" fill="none"/>`,
    milk: () => `<path d="M18 22l6-8h12l6 8v38H18z" fill="#fff" stroke="#9ab"/><rect x="18" y="34" width="24" height="12" fill="#7cc4ff"/>`,
    bread: () => `<path d="M8 56V34q0-12 22-12t22 12v22z" fill="#e0a85a"/><path d="M14 34q16-8 32 0" stroke="#f6d39a" stroke-width="3" fill="none"/>`,
    jam: () => `<rect x="16" y="26" width="28" height="32" rx="5" fill="#c0392b"/><rect x="14" y="20" width="32" height="8" rx="2" fill="#fff" stroke="#c0392b"/><rect x="21" y="36" width="18" height="10" fill="#fff9"/>`,
    pumpkin: () => `<ellipse cx="30" cy="44" rx="22" ry="16" fill="#ef7d32"/><path d="M30 28v32M18 32q-4 12 0 24M42 32q4 12 0 24" stroke="#c4581a" stroke-width="2" fill="none"/><rect x="28" y="20" width="4" height="9" fill="#3bb273"/>`,
    umbrella: (c) => `<path d="M4 30q26-30 52 0z" fill="${c}"/><path d="M30 30v24q0 6-6 4" stroke="#333" stroke-width="3" fill="none"/>`,
    phone: () => `<rect x="20" y="10" width="20" height="40" rx="4" fill="#333"/><rect x="23" y="15" width="14" height="28" fill="#9fd3ff"/>`,
    clock: () => `<circle cx="30" cy="32" r="20" fill="#fff" stroke="#555" stroke-width="3"/><path d="M30 32V18M30 32l10 6" stroke="#333" stroke-width="3" stroke-linecap="round"/>`,
    key: () => `<circle cx="18" cy="30" r="10" fill="none" stroke="#e0a800" stroke-width="5"/><path d="M28 30h26M46 30v8M52 30v6" stroke="#e0a800" stroke-width="5"/>`,
    snowman: () => `<circle cx="30" cy="46" r="14" fill="#fff" stroke="#c7d3e6"/><circle cx="30" cy="22" r="10" fill="#fff" stroke="#c7d3e6"/><path d="M30 23l8 2-8 2z" fill="#ff8c42"/><circle cx="27" cy="20" r="1.4" fill="#222"/><circle cx="33" cy="20" r="1.4" fill="#222"/>`,
    web: () => `<g stroke="#9aa3b2" fill="none" stroke-width="1.2"><path d="M30 8v44M8 30h44M14 14l32 32M46 14L14 46"/><circle cx="30" cy="30" r="8"/><circle cx="30" cy="30" r="15"/></g>`,
  },
  SKY_IC = new Set([`sun`, `moon`, `star`, `cloud`, `kite`, `rocket`]),
  BIG_IC = new Set([`tree`, `house`, `hut`, `bus`, `boat`, `ship`, `tent`, `train`, `truck`, `horse`, `cow`, `door`]),
  PW = {};
(() => {
  let m = {
    mom: `mom mommy mother mum mama`,
    dad: `dad daddy father papa`,
    grandma: `grandma granny grandmother nana`,
    grandpa: `grandpa grandfather`,
    girl: `girl girls sister`,
    boy: `boy boys brother`,
    kid: `kid kids children child friend friends class student students`,
    baby: `baby babies`,
    teacher: `teacher teachers`,
    cat: `cat cats kitten kittens kitty`,
    dog: `dog dogs pup pups puppy puppies`,
    fish: `fish fishes goldfish`,
    bird: `bird birds robin chick chicks`,
    hen: `hen hens chicken chickens rooster`,
    duck: `duck ducks duckling ducklings`,
    owl: `owl owls`,
    bug: `bug bugs ladybug beetle`,
    ant: `ant ants`,
    bee: `bee bees`,
    frog: `frog frogs toad`,
    fox: `fox foxes`,
    bear: `bear bears`,
    mouse: `mouse mice rat rats`,
    pig: `pig pigs`,
    cow: `cow cows`,
    horse: `horse horses pony`,
    rabbit: `rabbit rabbits bunny bunnies hare`,
    sun: `sun sunny sunshine`,
    moon: `moon`,
    star: `star stars`,
    cloud: `cloud clouds`,
    tree: `tree trees forest woods`,
    flower: `flower flowers rose roses tulip`,
    leaf: `leaf leaves`,
    grass: `grass weeds`,
    rock: `rock rocks stone stones`,
    log: `log logs`,
    nest: `nest nests`,
    hat: `hat hats cap caps`,
    box: `box boxes`,
    gift: `gift gifts present presents`,
    ball: `ball balls`,
    bag: `bag bags backpack`,
    pot: `pot pots pan pans soup stew`,
    cup: `cup cups mug tea`,
    bed: `bed beds`,
    bus: `bus`,
    car: `car cars van taxi`,
    truck: `truck trucks`,
    bike: `bike bikes bicycle`,
    boat: `boat boats raft`,
    ship: `ship ships`,
    book: `book books story`,
    kite: `kite kites`,
    cake: `cake cakes cupcake`,
    apple: `apple apples`,
    egg: `egg eggs`,
    corn: `corn`,
    bell: `bell bells`,
    chair: `chair chairs`,
    table: `table tables`,
    house: `house houses home`,
    hut: `hut barn`,
    lamp: `lamp`,
    drum: `drum drums`,
    map: `map maps`,
    tent: `tent tents`,
    fire: `fire campfire`,
    pen: `pen pens pencil pencils crayon crayons`,
    door: `door doors`,
    window: `window windows`,
    robot: `robot robots`,
    rocket: `rocket rockets`,
    train: `train trains`,
    shell: `shell shells`,
    milk: `milk`,
    bread: `bread bun buns toast muffin`,
    jam: `jam honey`,
    pumpkin: `pumpkin pumpkins`,
    umbrella: `umbrella`,
    phone: `phone`,
    clock: `clock`,
    key: `key keys`,
    snowman: `snowman`,
    web: `web`,
  };
  for (let [k, ws] of Object.entries(m))
    for (let wd of ws.split(` `)) PW[wd] = [k, /(s|ies|ren|ice)$/.test(wd) && !/(bus|glass|grass|moss|dress|class)$/.test(wd) && wd !== k];
})();
function pageScene(words) {
  let has = (l) => l.some((e) => words.has(e));
  return has([`sea`, `beach`, `ocean`, `waves`, `wave`, `sand`, `shell`, `shells`, `ship`, `island`])
    ? `sea`
    : has([`class`, `classroom`, `kitchen`, `desk`, `room`, `library`, `morning`])
    ? `in`
    : has([`night`, `moon`, `stars`, `asleep`, `dream`, `dreams`, `midnight`])
    ? `night`
    : has([`snow`, `snowy`, `snowman`, `winter`, `ice`, `icy`, `frozen`])
      ? `snow`
      : has([`rain`, `rainy`, `raining`, `umbrella`, `puddle`, `puddles`, `storm`])
        ? `rain`
        : has([`pond`, `lake`, `river`, `swim`, `swims`, `water`, `stream`])
            ? `pond`
            : has([`room`, `kitchen`, `bed`, `table`, `chair`, `inside`, `class`, `classroom`, `school`, `shop`, `store`, `library`, `house`, `home`, `door`, `window`, `lunch`, `dinner`, `breakfast`])
              ? `in`
              : `out`;
}
function sceneBg(k, tint) {
  let G = `<path d="M0 132q80-22 160 0t160 0v48H0z" fill="#8fd18b"/><path d="M0 150q90-14 180 0t140 0v30H0z" fill="#7cc47f"/>`;
  return k === `night`
    ? `<rect width="320" height="180" fill="#26305a"/>${[[30, 30], [80, 60], [130, 20], [200, 46], [260, 24], [290, 70], [170, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#fff"/>`).join(``)}<path d="M0 140q80-18 160 0t160 0v40H0z" fill="#2f5d4a"/>`
    : k === `snow`
      ? `<rect width="320" height="180" fill="#dce9f7"/><path d="M0 136q100-24 200 0t120 0v44H0z" fill="#fff"/>${[[40, 30], [90, 70], [150, 24], [210, 60], [270, 36], [300, 96], [20, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff"/>`).join(``)}`
      : k === `rain`
        ? `<rect width="320" height="180" fill="#b9c4d6"/><ellipse cx="90" cy="30" rx="50" ry="18" fill="#eef1f7"/><ellipse cx="230" cy="26" rx="56" ry="20" fill="#eef1f7"/>${[30, 70, 110, 150, 190, 230, 270, 300].map((x, i) => `<path d="M${x} ${56 + (i % 3) * 14}l-5 12" stroke="#5a8bd1" stroke-width="2.5" stroke-linecap="round"/>`).join(``)}${G}`
        : k === `sea`
          ? `<rect width="320" height="180" fill="#cfe8ff"/><rect y="96" width="320" height="50" fill="#4aa3df"/><path d="M0 104q20-6 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0" stroke="#fff8" stroke-width="3" fill="none"/><path d="M0 140q80-12 160 0t160 0v40H0z" fill="#f2d49b"/>`
          : k === `pond`
            ? `<rect width="320" height="180" fill="#cfe8ff"/>${G}<ellipse cx="160" cy="160" rx="120" ry="18" fill="#5aa9e6"/><path d="M80 160q20-4 40 0M180 164q20-4 40 0" stroke="#fff8" stroke-width="2" fill="none"/>`
            : k === `in`
              ? `<rect width="320" height="180" style="fill:color-mix(in srgb,${tint} 55%,#fff)"/><rect x="214" y="22" width="70" height="56" rx="4" fill="#bfe3ff" stroke="#fff" stroke-width="5"/><path d="M249 22v56M214 50h70" stroke="#fff" stroke-width="3"/><rect y="138" width="320" height="42" fill="#d9b98c"/><path d="M0 138h320" stroke="#b9956a" stroke-width="3"/>`
              : `<rect width="320" height="180" fill="#cfe8ff"/>${G}`;
}
var MOTIF_IC = { snow: `snowman`, rain: `umbrella`, farm: `cow`, lighthouse: null, mountain: null },
  WATER_IC = new Set([`fish`, `duck`, `boat`, `ship`]),
  NAME_STOP = new Set([`the`, `and`, `big`, `little`, `day`, `new`, `my`, `our`, `a`, `an`, `of`, `in`, `on`, `at`, `to`, `is`, `with`, `for`, `who`, `what`, `how`, `why`, `can`, `get`, `got`, `go`, `goes`, `see`, `find`, `fun`, `best`, `first`, `last`, `great`]);
function bookNames(book) {
  if (book._names) return book._names;
  let all = book.pages.join(` `),
    out = [];
  for (let wd of (book.title || ``).match(/[A-Z][a-z]+/g) || []) {
    let lw = wd.toLowerCase();
    wd.length >= 3 &&
      !NAME_STOP.has(lw) &&
      !PW[lw] &&
      !new RegExp(`\\b${lw}\\b`).test(all) &&
      out.push(wd);
  }
  return (book._names = out);
}
function pagePic(book, idx, color, cv) {
  let text = book.pages[idx] || ``,
    order = text.toLowerCase().match(/[a-z]+/g) || [],
    words = new Set(order),
    picked = [],
    seen = new Set();
  bookNames(book).some((nm) => text.includes(nm)) &&
    !order.some((w) => PW[w]?.[0] === `kid` || PW[w]?.[0] === `girl` || PW[w]?.[0] === `boy`) &&
    (seen.add(`kid`), picked.push([`kid`, !1]));
  for (let wd of order) {
    let m = PW[wd];
    if (m && !seen.has(m[0]) && (seen.add(m[0]), picked.push(m), picked.length >= 4)) break;
  }
  let hash = o(book.id + `/` + idx),
    bgc = book.bg || t[o(book.id) % t.length],
    flip = hash % 2;
  if (!picked.some(([k]) => !SKY_IC.has(k))) {
    let mk = book.motif in MOTIF_IC ? MOTIF_IC[book.motif] : IC[book.motif] ? book.motif : null;
    mk && !seen.has(mk) && picked.push([mk, !1]);
    if (!picked.length) {
      let art = (a[book.motif] || a.book)(color);
      return `<svg viewBox="0 0 320 180" role="img" aria-label="${idx + 1}쪽 그림"><rect width="320" height="180" fill="${bgc}"/><g transform="${flip ? `translate(320 0) scale(-1 1)` : ``}"><svg x="${60 + (hash % 3) * 20}" y="0" width="180" height="180" viewBox="0 0 200 210" preserveAspectRatio="xMidYMid meet">${art}</svg></g></svg>`;
    }
  }
  let sky = picked.filter(([k]) => SKY_IC.has(k)).slice(0, cv ? 1 : 2),
    gnd = picked.filter(([k]) => !SKY_IC.has(k)).slice(0, cv ? 2 : 3),
    scene = pageScene(words);
  scene === `out` && book.motif === `rain` && (scene = `rain`);
  scene === `out` && book.motif === `snow` && (scene = `snow`);
  (scene === `out` || scene === `night` || scene === `in`) && gnd.some(([k]) => WATER_IC.has(k)) && (scene = `pond`);
  cv && (cv.scene = scene);
  let out = sceneBg(scene, bgc),
    base = scene === `sea` ? 166 : 164;
  sky.forEach(([k], i) => {
    let s = k === `kite` || k === `rocket` ? 0.95 : 0.8,
      x = i ? 40 : 220 + (hash % 3) * 12,
      y = 8 + (i ? 16 : 0);
    out += `<g transform="translate(${x} ${y}) scale(${s})">${IC[k](color)}</g>`;
  });
  let slots = gnd.length === 1 ? [140 + (hash % 5) * 10] : gnd.length === 2 ? [110, 215] : [72, 162, 252];
  flip && slots.reverse();
  gnd.forEach(([k, pl], i) => {
    let s = BIG_IC.has(k) ? 1.55 : gnd.length === 1 ? 1.5 : 1.15,
      cx = slots[i],
      by = WATER_IC.has(k) && scene === `sea` ? 140 : WATER_IC.has(k) && scene === `pond` ? 168 : base,
      one = (dx, sc) => `<g transform="translate(${cx - 30 * sc + dx} ${by - 60 * sc}) scale(${sc})">${IC[k](color)}</g>`;
    out += pl && !BIG_IC.has(k) ? one(-20, s * 0.8) + one(20, s * 0.8) : one(0, s);
  });
  return `<svg viewBox="0 0 320 180" role="img" aria-label="${idx + 1}쪽 그림">${out}</svg>`;
}
var w = { levels: [], books: {}, dict: {}, index: [] },
  ue = [
    [`School & Friends`, `학교와 친구`, `#2f7de1`],
    [`Everyday Life`, `일상생활`, `#6b7a8f`],
    [`Seasons & Weather`, `계절과 날씨`, `#1aa0b8`],
    [`Cooking & Food`, `요리와 음식`, `#e07b1f`],
    [`Fun Adventures`, `신나는 모험`, `#d94f8a`],
    [`Health & Body`, `건강과 몸`, `#2a9d6a`],
    [`Animals`, `동물`, `#a0702a`],
    [`Classic Tales`, `명작과 우화`, `#8250c8`],
    [`Biography`, `인물 이야기`, `#b5473a`],
    [`World & Culture`, `세계와 문화`, `#3a64b5`],
    [`Family and Me`, `가족과 나`, `#e0565b`],
    [`Machines & Tools`, `기계와 도구`, `#566070`],
  ],
  T = (e) => ue.find((t) => t[0] === e) || [e || ``, ``, `#888`],
  de = [
    [`study`, `단어 공부`],
    [`eye`, `눈으로 읽기`],
    [`word`, `단어 매칭`],
    [`quiz`, `퀴즈 풀기`],
    [`aloud`, `따라 읽기`],
    [`report`, `북리포트`],
  ],
  E = { role: null, profile: null, books: {}, words: {} },
  D = {
    view: `lib`,
    by: `level`,
    topic: `all`,
    tlevel: `all`,
    speed: 2,
    auto: !0,
    al: 0,
    level: 1,
    book: null,
    page: 0,
    quiz: null,
    filter: `all`,
    q: ``,
    vfilter: `all`,
    vhide: !1,
    wbLevel: 1,
    wbSel: new Set(),
    wbKey: !1,
    fs: 30,
    sid: null,
    detail: null,
    wm: null,
    rep: null,
    repAns: !1,
    intro: null,
    flv: `all`,
    themes: new Set(),
    more: 30,
    ws: 0,
    wsSeen: null,
  };
try {
  (D.fs = +localStorage.getItem(`reader-fs`) || 30),
    (D.speed = Math.min(3, Math.max(0, +(localStorage.getItem(`reader-speed2`) ?? 2) || 0)));
} catch {}
var O = (e) => w.levels.find((t) => t.id === e);
async function fe() {
  let [e, t, n] = await Promise.all([
    fetch(`data/levels.json`).then((e) => e.json()),
    fetch(`data/dict.json`)
      .then((e) => e.json())
      .catch(() => ({})),
    fetch(`data/books/index.json`)
      .then((e) => (e.ok ? e.json() : []))
      .catch(() => []),
  ]);
  (w.levels = e), (w.dict = t), (w.index = n);
}
async function k(e) {
  if (w.books[e] || e > 7) return w.books[e] || [];
  try {
    w.books[e] = await fetch(`data/books/level-${e}.json`).then((e) =>
      e.ok ? e.json() : [],
    );
  } catch {
    w.books[e] = [];
  }
  return w.books[e];
}
var A = (e) => (w.books[S(e)] || []).find((t) => t.id === e);
function pe(e) {
  /* 예전 버전 기록이 깨져 있어도 화면이 멈추지 않게 */
  (e && typeof e == `object`) || (e = {});
  let bks = Object.fromEntries(Object.entries(e.books && typeof e.books == `object` ? e.books : {}).filter(([, x]) => x && typeof x == `object`)),
    t = Object.values(bks),
    n = t.map((e) => e.quiz).filter((q) => q && q.total > 0),
    r = Object.entries(bks).sort(
      (e, t) => (t[1].updatedAt || 0) - (e[1].updatedAt || 0),
    )[0];
  return {
    done: t.filter((e) => e.done).length,
    started: t.length,
    words: Object.keys(e.words && typeof e.words == `object` ? e.words : {}).length,
    quizAvg: n.length
      ? Math.round(
          (n.reduce((e, t) => e + t.score / t.total, 0) / n.length) * 100,
        )
      : null,
    lastActive: r ? r[1].updatedAt : null,
    lastTitle: r ? r[1].title : ``,
  };
}
function me(e) {
  se(e.id), (E.role = `student`), (E.profile = e);
  let t = p.get(_(e.id), {});
  (E.books = t.books || {}),
    (E.words = t.words || {}),
    (D.level = e.level || 1),
    (D.wbLevel = D.level),
    N(`lib`);
}
function he() {
  se(null),
    (E.role = null),
    (E.profile = null),
    (E.books = {}),
    (E.words = {}),
    N(`login`);
}
function ge() {
  E.role === `student` &&
    (p.set(_(E.profile.id), { books: E.books, words: E.words }) ||
      C(
        `이 브라우저에 저장하지 못했어요. 시크릿 창이면 일반 창에서 열어 주세요.`,
      ));
}
async function _e() {
  await fe();
  if (POPWIN) {
    let who = null;
    try { who = window.opener?.__erWho?.(); } catch {}
    try { await k(S(POPBOOK)); } catch {}
    let st = h().find((x) => x.id === (who?.role === `student` ? who.profile?.id : oe()));
    if (st && A(POPBOOK)) {
      se(st.id), (E.role = `student`), (E.profile = st);
      let t = p.get(_(st.id), {});
      (E.books = t.books || {}), (E.words = t.words || {}), (D.level = st.level || 1);
      return N(`book`, { book: POPBOOK });
    }
    if (who?.role === `teacher` && A(POPBOOK)) {
      (E.role = `teacher`), (E.profile = { name: `선생님` }), (E.books = {}), (E.words = {});
      return N(`book`, { book: POPBOOK });
    }
  }
  let e = h().find((e) => e.id === oe());
  e ? me(e) : N(`login`);
}
async function j(e, t) {
  (E.books[e] = { ...(E.books[e] || {}), ...t, updatedAt: Date.now() }), ge();
}
async function M(e, t) {
  t ? (E.words[e] = t) : delete E.words[e], ge();
}
function N(e, t = {}) {
  document.querySelectorAll(`.stepfin, .alfin, .wsfin`).forEach((x) => x.remove());
  if (POPWIN && E.role && !SWV.includes(e)) {
    Y(), U(), $(), window.close();
    setTimeout(() => { POPWIN = !1, document.documentElement.classList.remove(`popwin`), N(e, t); }, 300);
    return;
  }
  Y(),
    U(),
    $(),
    (D.intro = null),
    Object.assign(D, t, { view: e }),
    Z(),
    P(),
    window.scrollTo(0, 0);
}
function ve() {
  [`read`, `quiz`, `aloud`].includes(D.view)
    ? y(`.w`).forEach((e) =>
        e.classList.toggle(`saved`, !!E.words[R(e.dataset.w, A(D.book)).word]),
      )
    : [`lib`, `vocab`, `wb`, `me`].includes(D.view) && P();
}
var ye = {
  student: [
    [`lib`, `서재`],
    [`vocab`, `내 단어장`],
    [`me`, `내 정보`],
  ],
  teacher: [
    [`students`, `이 기기의 학생`],
    [`lib`, `서재`],
    [`wb`, `인쇄용 북리포트`],
  ],
};
function be() {
  let e = E.role ? ye[E.role] : [],
    t =
      {
        book: `lib`,
        read: `lib`,
        study: `lib`,
        word: `lib`,
        quiz: `lib`,
        aloud: `lib`,
        report: `lib`,
        student: `students`,
        tlogin: ``,
      }[D.view] || D.view;
  (v(`#nav`).innerHTML = e
    .map(
      ([e, n]) =>
        `<button data-v="${e}" aria-current="${e === t}">${n}</button>`,
    )
    .join(``)),
    y(`#nav button`).forEach((e) => (e.onclick = () => N(e.dataset.v))),
    (v(`#who`).innerHTML = E.role
      ? `<span></span><button id="logout">${E.role === `teacher` ? `선생님 보기 끝내기` : `다른 사람으로 바꾸기`}</button>`
      : ``),
    E.role &&
      ((v(`#who span`).textContent =
        E.role === `teacher` ? `선생님` : E.profile.name),
      (v(`#logout`).onclick = he));
}
async function P() {
  v(`#spdmenu`)?.remove();
  be();
  let e = {
    tlogin: Se,
    login: xe,
    lib: x6Lib,
    study: x6Study,
    book: Fe,
    read: Be,
    word: x5Word,
    quiz: Ge,
    aloud: Je,
    report: x5Rep,
    vocab: Qe,
    wb: $e,
    me: et,
    students: nt,
    student: rt,
  };
  D.view === `wb` && E.role !== `teacher` && (D.view = `lib`), be();
  D.view === `wb` && (await k(D.wbLevel)),
    D.view === `lib` && D.flv !== `all` && (await k(D.flv)),
    [`book`, `study`, `read`, `word`, `quiz`, `aloud`, `report`].includes(D.view) && (await k(S(D.book))),
    (() => {
      try {
        let sw = SWV.includes(D.view), was = document.body.classList.contains(`studywin`), pv = swPrev;
        swPrev = D.view;
        swBehind(sw, was, pv);
        let bk0 = sw && A(D.book);
        (v(`#app`).innerHTML = `${sw && bk0 ? `<div class="swbar"><span class="swlv"><span>LEVEL ${bk0.level}</span>${D.view !== `book` ? `<button class="swhome" id="swhome" title="책 첫 화면">⌂ 책 첫 화면</button>` : ``}</span><h2 class="swtitle en">${b(bk0.title)}</h2><button class="swx" id="swx" aria-label="학습 창 닫기" title="닫기 (Esc)">×</button></div>` : ``}<div class="wrap">${e[D.view]()}</div>`), F[D.view]?.();
        document.body.classList.toggle(`studywin`, sw);
        sw && (v(`#swhome`) && (v(`#swhome`).onclick = () => { let bb = v(`.wrap #rback, .wrap #sback, .wrap #wback, .wrap #qback, .wrap #aback, .wrap #back`); bb ? bb.click() : N(`book`); }), v(`#swx`).onclick = () => N(`lib`), pv !== D.view && (v(`#app`).scrollTop = 0));
      } catch (er) {
        console.error(er);
        v(`#app`).innerHTML = `<div class="wrap"><div class="empty"><b>화면을 그리다가 문제가 생겼어요.</b><p class="note">아래 내용을 선생님이나 만든 사람에게 알려 주세요.</p><pre class="errbox"></pre><button class="btn acc" id="errhome">처음 화면으로</button></div></div>`;
        v(`.errbox`).textContent = `${D.view}: ${er && er.message ? er.message : er}`;
        v(`#errhome`).onclick = () => he();
      }
    })(),
    y(`[data-go]`).forEach((el) => (el.onclick = () => x5Go(el.dataset.go))),
    D.intro && !document.querySelector(`.introwrap`) && x5Intro(D.intro);
}
var F = {};
/* 책을 고르면 1~6단계를 서재 위에 뜨는 학습 창에서 진행한다 */
var POPOK = !1,
  POPBOOK = (() => { try { return decodeURIComponent((location.hash.match(/^#book=([^&]+)/) || [])[1] || ``); } catch { return ``; } })(),
  POPWIN = !!(POPOK && POPBOOK);
POPWIN && document.documentElement.classList.add(`popwin`);
/* 책 소개 창이 커지면서 학습 창이 된다 */
function swGrow(r0) {
  let app = v(`#app`);
  if (!r0 || !app || !document.body.classList.contains(`studywin`) || matchMedia(`(prefers-reduced-motion: reduce)`).matches || !app.animate) return;
  let r1 = app.getBoundingClientRect();
  if (!r1.width || !r1.height) return;
  let sx = r0.width / r1.width, sy = r0.height / r1.height, dx = r0.left - r1.left, dy = r0.top - r1.top;
  app.animate([{ transformOrigin: `0 0`, transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})`, opacity: 0.55 }, { transformOrigin: `0 0`, transform: `none`, opacity: 1 }], { duration: 420, easing: `cubic-bezier(.2,.8,.2,1)` });
}
/* 단계가 끝날 때마다 뜨는 완료 알림 */
function stepDone(bk, k, msg, stay, onStay) {
  if (document.querySelector(`.stepfin`)) return;
  let i = de.findIndex(([x]) => x === k), nx = de[i + 1], st = I(bk.id),
    nk = nx && !st[nx[0]] ? nx[0] : (de.find(([x]) => !st[x]) || [])[0],
    nen = nk ? X5INTRO[nk][0] : ``,
    m = x6Modal(`<div class="introbox" role="document" aria-labelledby="sdt"><span class="introno">STEP ${String(i + 1).padStart(2, `0`)} ✓</span><h2 id="sdt" class="en">${X5INTRO[k][0]} 완료!</h2><p>${msg}${nk ? `<br>다음은 ${x6N(nk)}단계 <span class="en">${nen}</span> 차례예요.` : `<br>모든 단계를 끝냈어요! 🎉`}</p><div class="row" style="justify-content:center;gap:10px;flex-wrap:wrap"><button class="btn acc" id="sdgo">${nk ? `${x6N(nk)}단계 <span class="en">${nen}</span> →` : `다른 책 고르기 →`}</button><button class="btn ghost" data-close>${stay || `이 화면에 있기`}</button></div></div>`, `stepfin`, onStay);
  m.o.querySelector(`#sdgo`).onclick = () => { m.o.remove(); nk ? x5Go(nk) : N(`lib`); };
  m.o.querySelector(`#sdgo`).focus();
}
/* 학습 창 안에서 내용이 창보다 길면 살짝 줄여 스크롤 없이 보이게 한다 */
function swFit() {
  let a = v(`#app`), w = a && a.querySelector(`:scope > .wrap`);
  if (!w) return;
  w.style.zoom = ``;
  if (!document.body.classList.contains(`studywin`) || innerWidth < 700 || D.view === `aloud`) return;
  let z = 1;
  while (a.scrollHeight > a.clientHeight + 2 && z > 0.72) (z = +(z - 0.04).toFixed(2)), (w.style.zoom = z);
}
var swFitT = 0, swFitQ = () => (clearTimeout(swFitT), (swFitT = setTimeout(swFit, 60)));
addEventListener(`resize`, swFitQ);
new MutationObserver((ms) => { ms.some((m) => !m.target.closest?.(`.intro`)) && swFitQ(); }).observe(document.getElementById(`app`) || document.body, { childList: !0, subtree: !0 });
var SWV = [`book`, `study`, `read`, `word`, `quiz`, `aloud`, `report`], swPrev = null;
function swBehind(on, was, pv) {
  let bh = v(`#behind`);
  if (!on) return bh && bh.remove();
  if (was && bh) return;
  bh || ((bh = document.createElement(`div`)), (bh.id = `behind`), bh.setAttribute(`aria-hidden`, `true`), (bh.inert = !0), document.body.prepend(bh));
  bh.innerHTML = pv === `lib` ? `<div class="band">${v(`#app`).innerHTML}</div>` : ``;
}
document.addEventListener(`keydown`, (ev) => {
  ev.key === `Escape` && document.body.classList.contains(`studywin`) && !document.querySelector(`.intro`) && !v(`#sheet:not([hidden])`) && N(`lib`);
});
function xe() {
  let e = h(),
    t = { id: `L1-000`, title: `Read with me`, motif: `book` },
    n = e.find((e) => e.id === D.pick);
  return `<div class="login"><div class="cov" style="max-width:180px;margin:0 auto">${s(t, `#e8484d`, !1)}</div><h2 style="text-align:center">반가워요!</h2>
  ${
    n
      ? `<form id="pf" class="card form"><b>${b(n.name)}</b><label for="pin">내 숫자 4자리</label><input id="pin" inputmode="numeric" maxlength="4" autocomplete="off" pattern="[0-9]*"><button class="btn acc" type="submit">들어가기</button><button class="btn ghost" type="button" id="pback">다른 이름 고르기</button><p class="msg err" id="pmsg"></p></form>`
      : `${e.length ? `<div class="card"><b>이름을 골라요</b><div class="pnames">${e.map((e) => `<button class="btn ghost" data-pick="${e.id}"></button>`).join(``)}</div></div>` : ``}
  ${e.length ? `` : `<div class="card"><b>아직 이름이 없어요</b><p class="note" style="margin:6px 0 0">선생님께 내 이름을 만들어 달라고 해요. 선생님은 아래 '선생님 보기'에서 학생 이름과 숫자 4자리를 만들어요.</p></div>`}
  <p class="note" style="margin-top:10px">${e.length ? `내 이름이 없으면 선생님께 만들어 달라고 해요.` : ``}</p>`
  }
  <p class="note">기록은 이 기기의 이 브라우저에만 저장돼요. 다른 기기에서는 이어지지 않으니 늘 같은 기기에서 읽어 주세요. 숫자 4자리는 형제나 친구와 기기를 같이 쓸 때 내 기록을 구분하는 용도예요.</p>
  <p style="text-align:center"><button class="btn ghost sm" id="tgo">선생님 보기</button></p></div>`;
}
F.login = () => {
  y(`[data-pick]`).forEach((e) => {
    (e.textContent = h().find((t) => t.id === e.dataset.pick)?.name || ``),
      (e.onclick = () => {
        (D.pick = e.dataset.pick), P().then(() => v(`#pin`)?.focus());
      });
  });
  let e = v(`#pf`);
  e &&
    ((v(`#pback`).onclick = () => {
      (D.pick = null), P();
    }),
    (e.onsubmit = (e) => {
      e.preventDefault();
      let t = h().find((e) => e.id === D.pick);
      t && v(`#pin`).value === t.pin
        ? ((D.pick = null), me(t))
        : ((v(`#pmsg`).textContent = `숫자가 맞지 않아요.`),
          (v(`#pin`).value = ``));
    }));
  let t = v(`#nf`);
  t &&
    (t.onsubmit = (e) => {
      e.preventDefault();
      let t = v(`#nn`).value.trim(),
        n = v(`#np`).value.trim(),
        r = v(`#nmsg`);
      if (!t) {
        r.textContent = `이름을 적어 주세요.`;
        return;
      }
      if (!/^\d{4}$/.test(n)) {
        r.textContent = `숫자 4자리를 적어 주세요.`;
        return;
      }
      let i = h();
      if (i.some((e) => e.name === t)) {
        r.textContent = `이 기기에 같은 이름이 있어요. 위에서 이름을 골라 주세요.`;
        return;
      }
      let a = {
        id: `p` + Date.now().toString(36),
        name: t,
        pin: n,
        level: +v(`#nl`).value,
        createdAt: Date.now(),
      };
      i.push(a),
        g(i)
          ? me(a)
          : (r.textContent = `이 브라우저에 저장할 수 없어요. 시크릿 창이면 일반 창에서 열어 주세요.`);
    }),
    (v(`#tgo`).onclick = () => N(`tlogin`));
};
function Se() {
  let e = !!p.get(m, null);
  return `<div class="login"><h2 style="text-align:center">선생님 보기</h2><form id="tf" class="card form">
   <p class="note" style="margin:0">${e ? `이 기기에서 정한 선생님 숫자 6자리를 넣어 주세요.` : `이 기기에서 처음이에요. 학생들이 모르는 숫자 6자리를 정해 주세요.`}</p>
   <label for="tp">숫자 6자리</label><input id="tp" type="password" inputmode="numeric" maxlength="12" autocomplete="off">
   <button class="btn acc" type="submit">${e ? `들어가기` : `정하고 들어가기`}</button><button class="btn ghost" type="button" id="tback">돌아가기</button><p class="msg err" id="tmsg"></p>${e ? `<button class="btn ghost sm" type="button" id="tforgot">숫자를 잊었어요</button>` : ``}</form>
   <p class="note">선생님 보기에서는 이 기기에 저장된 학생들의 읽은 책, 퀴즈 점수, 단어장을 보고 학생 레벨을 바꾸거나 숫자를 새로 정해 줄 수 있어요.</p></div>`;
}
F.tlogin = () => {
  let fg = v(`#tforgot`);
  fg &&
    (fg.onclick = () => {
      if (!fg.dataset.sure) {
        (fg.dataset.sure = `1`),
          (fg.textContent = `한 번 더 누르면 숫자를 새로 정해요`),
          fg.classList.add(`danger`),
          (v(`#tmsg`).textContent = `선생님 숫자만 지워요. 학생 기록은 그대로 남아요.`);
        return;
      }
      p.del(m), C(`선생님 숫자를 지웠어요. 새 숫자 6자리를 정해 주세요.`), P().then(() => v(`#tp`)?.focus());
    });
  (v(`#tback`).onclick = () => N(`login`)),
    (v(`#tf`).onsubmit = (e) => {
      e.preventDefault();
      /* 전각 숫자·공백·하이픈이 섞여도 숫자만 비교 */
      let t = v(`#tp`).value
          .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 65248))
          .replace(/\D/g, ``),
        n = p.get(m, null);
      n != null && (n = String(n));
      /^\d{6}$/.test(t)
        ? n && n !== t
          ? ((v(`#tmsg`).textContent = `이 기기에 처음 정한 숫자와 달라요. 잊었다면 아래 '숫자를 잊었어요'를 눌러요.`),
            (v(`#tp`).value = ``))
          : (n || p.set(m, t),
            (E.role = `teacher`),
            (E.profile = { name: `선생님` }),
            (E.books = {}),
            (E.words = {}),
            N(`students`))
        : (v(`#tmsg`).textContent = `숫자 6자리를 넣어 주세요.`);
    });
};
var I = (e) => {
  let t = E.books[e] || {};
  return {
    study: !!t.steps?.study,
    eye: !!(t.steps?.eye || t.done),
    word: !!t.steps?.word,
    quiz: !!(t.steps?.quiz || t.quiz),
    aloud: !!t.steps?.aloud,
    report: !!t.steps?.report,
  };
};
function Ce(e) {
  if (!E.books[e]) return ``;
  let t = I(e);
  return `<span class="sdots" aria-label="학습 단계">${de.map(([e, n], r) => `<i class="${t[e] ? `on` : ``}" title="${n}">${r + 1}</i>`).join(``)}</span>`;
}
function we(e) {
  let t = E.books[e.id];
  if (!t) return { pct: 0, txt: ``, cls: `` };
  let n = I(e.id);
  let nn = Object.values(n).filter(Boolean).length;
  return nn === de.length
    ? {
        pct: 100,
        txt:
          `모든 단계 끝` +
          (t.quiz ? ` · 퀴즈 ${t.quiz.score}/${t.quiz.total}` : ``),
        cls: `done`,
      }
    : n.eye
      ? {
          pct: 100,
          txt: `${nn} / ${de.length}단계` + (t.quiz ? ` · 퀴즈 ${t.quiz.score}/${t.quiz.total}` : ``),
          cls: ``,
        }
      : {
          pct: Math.round(
            (((t.page || 0) + 1) /
              ((typeof e.pages == `number` ? e.pages : e.pages?.length) || 1)) *
              100,
          ),
          txt: `${(t.page || 0) + 1}쪽까지`,
          cls: ``,
        };
}
function Te(e, t, n) {
  let r = we(e),
    i = T(e.topic);
  let no = +String(e.id).split(`-`)[1] || ``;
  return `<button class="bk" data-open="${e.id}"><div class="cov">${s(e, t)}<span class="lvb">Level ${e.level}</span></div><b><span class="num">${no}.</span> ${b(e.title)}</b>${r.pct ? `<div class="bar"><i style="width:${r.pct}%"></i></div>` : ``}
   <span class="st ${r.cls}">${n ? `Lv.${e.level} · ` : ``}<span class="tdot" style="--t:${i[2]}"></span>${b(i[1])}</span>${Ce(e.id)}${r.txt ? `<span class="st ${r.cls}">${b(r.txt)}</span>` : ``}</button>`;
}
function Ee(e) {
  return (
    D.filter === `new` && (e = e.filter((e) => !E.books[e.id])),
    D.filter === `ing` &&
      (e = e.filter(
        (e) => E.books[e.id] && !x5All(e.id),
      )),
    D.filter === `done` &&
      (e = e.filter((e) => x5All(e.id))),
    D.q &&
      (e = e.filter((e) => e.title.toLowerCase().includes(D.q.toLowerCase()))),
    e
  );
}
var De = [
  [`all`, `모든 책`],
  [`new`, `안 읽은 책`],
  [`ing`, `공부하는 중`],
  [`done`, `모든 단계 끝낸 책`],
];
function Oe(e) {
  return `<div class="tools"><input type="search" id="q" placeholder="책 제목 찾기" value="${b(D.q)}"><select id="flt" aria-label="보기">${De.map(([e, t]) => `<option value="${e}" ${D.filter === e ? `selected` : ``}>${t}</option>`).join(``)}</select><span class="note">${e}권</span></div>`;
}
function ke(e, t) {
  return `<div class="tbar" role="tablist" aria-label="주제">${[
    [`all`, `모든 주제`, `var(--ink)`],
    ...ue,
  ]
    .map(([n, r, i]) => {
      let a = n === `all` ? null : e[n] || 0;
      return `<button role="tab" data-topic="${b(n)}" aria-current="${t === n}" style="--t:${i}" ${a === 0 ? `disabled` : ``}>${n === `all` ? r : `<span class="en">${b(n)}</span><small>${b(r)}${a == null ? `` : ` · ${a}`}</small>`}</button>`;
    })
    .join(``)}</div>`;
}
function Ae() {
  return (
    `<div class="mode" role="tablist"><button role="tab" data-by="level" aria-current="${D.by === `level`}">레벨별</button><button role="tab" data-by="topic" aria-current="${D.by === `topic`}">주제별</button></div>` +
    (D.by === `topic` ? Me() : je())
  );
}
function je() {
  let e = O(D.level),
    t = w.books[D.level] || [],
    n = {};
  t.forEach((e) => (n[e.topic] = (n[e.topic] || 0) + 1));
  let r = Ee(t);
  D.topic !== `all` && (r = r.filter((e) => e.topic === D.topic));
  let i = t.filter((e) => x5All(e.id)).length;
  return `<div class="lvbar" role="tablist">${w.levels.map((e) => `<button role="tab" data-lv="${e.id}" aria-current="${e.id === D.level}" style="background:${e.color}">Lv.${e.id}<small>${b(e.grade)}</small></button>`).join(``)}</div>
  <section class="lvhead" style="background:${e.color}"><div><h3>${b(e.name)}</h3><p style="margin:6px 0 0">${b(e.skill)}</p><p style="margin:4px 0 0;opacity:.9">학습 초점: ${b(e.focus)}</p></div>
   <div class="facts"><div>권장 학년<b>${b(e.grade)}</b></div><div>GRL<b>${b(e.grl)}</b></div><div>Lexile<b>${b(e.lexile)}</b></div><div>AR<b>${b(e.ar)}</b></div><div>단어 수<b>${b(e.words)}</b></div>${t.length ? `<div>모든 단계 끝낸 책<b>${i} / ${t.length}</b></div>` : ``}</div></section>
  ${
    t.length
      ? `${Ne()}${ke(n, D.topic)}${Oe(r.length)}
   <div class="grid" style="--c:${e.color}">${r.map((t) => Te(t, e.color, !1)).join(``) || `<div class="empty">조건에 맞는 책이 없어요.</div>`}</div>`
      : `<div class="two" style="margin-top:18px"><div class="card"><h3 style="font-size:22px">이 단계에서 읽을 원서</h3><p class="note">이 레벨은 아래 원서를 직접 읽고, 선생님이 나눠 주는 북리포트로 정리해요.</p><ul class="recs">${e.recs.map((e) => `<li><em>${b(e.title)}</em> <span class="note">${b(e.author)}</span></li>`).join(``)}</ul></div><div style="max-width:200px">${c(e.color)}<button class="btn ghost" id="towb" style="margin-top:10px">이 레벨 워크북</button></div></div>`
  }
  ${t.length ? `<details style="margin-top:22px"><summary class="note">이 단계에서 함께 읽을 추천 원서</summary><ul class="recs">${e.recs.map((e) => `<li><em>${b(e.title)}</em> <span class="note">${b(e.author)}</span></li>`).join(``)}</ul></details>` : ``}
  <p class="note" style="margin-top:14px">레벨 기준은 영어 원서 레벨 연계표를 따랐어요. 추천 원서의 레벨은 대략적인 참고값이에요.</p>`;
}
function Me() {
  let e = w.index,
    t = {};
  e.forEach((e) => (t[e.topic] = (t[e.topic] || 0) + 1));
  let n = D.topic === `all` ? null : T(D.topic),
    r = Ee(e);
  return (
    n && (r = r.filter((e) => e.topic === D.topic)),
    D.tlevel !== `all` && (r = r.filter((e) => e.level === +D.tlevel)),
    `${Ne()}${ke(t, D.topic)}
  ${n ? `<section class="thead" style="--t:${n[2]}"><h3 class="en">${b(n[0])}</h3><p>${b(n[1])} · ${t[n[0]] || 0}권</p></section>` : ``}
  <div class="tools"><input type="search" id="q" placeholder="책 제목 찾기" value="${b(D.q)}"><select id="tlv" aria-label="레벨"><option value="all">모든 레벨</option>${w.levels
    .filter((t) => e.some((e) => e.level === t.id))
    .map(
      (e) =>
        `<option value="${e.id}" ${String(D.tlevel) === String(e.id) ? `selected` : ``}>Lv.${e.id}</option>`,
    )
    .join(``)}</select>
   <select id="flt" aria-label="보기">${De.map(([e, t]) => `<option value="${e}" ${D.filter === e ? `selected` : ``}>${t}</option>`).join(``)}</select><span class="note">${r.length}권</span></div>
  <div class="grid">${r.map((e) => Te(e, O(e.level)?.color || `#888`, !0)).join(``) || `<div class="empty">조건에 맞는 책이 없어요.</div>`}</div>`
  );
}
function Ne() {
  return `<ol class="steps3">${de.map(([k, t], i) => `<li><b>${i + 1}</b><span><strong>${t}</strong>${X5DESC[k]}</span></li>`).join(``)}</ol>`;
}
F.lib = () => {
  y(`[data-by]`).forEach(
    (e) =>
      (e.onclick = () => {
        (D.by = e.dataset.by), (D.topic = `all`), (D.q = ``), P();
      }),
  ),
    y(`[data-lv]`).forEach(
      (e) =>
        (e.onclick = () => {
          (D.level = +e.dataset.lv), (D.q = ``), (D.topic = `all`), P();
        }),
    ),
    y(`[data-topic]`).forEach(
      (e) =>
        (e.onclick = () => {
          (D.topic = e.dataset.topic), P();
        }),
    ),
    y(`[data-open]`).forEach((e) => (e.onclick = () => Pe(e.dataset.open)));
  let e = v(`#q`);
  e &&
    (e.oninput = () => {
      D.q = e.value;
      let t = e.selectionStart;
      P().then(() => {
        let e = v(`#q`);
        e.focus(), e.setSelectionRange(t, t);
      });
    });
  let t = v(`#flt`);
  t &&
    (t.onchange = () => {
      (D.filter = t.value), P();
    });
  let n = v(`#tlv`);
  n &&
    (n.onchange = () => {
      (D.tlevel = n.value), P();
    });
  let r = v(`#towb`);
  r && (r.onclick = () => N(`wb`, { wbLevel: D.level }));
};
function Pe(e) {
  if (POPOK && !POPWIN) {
    let W0 = Math.min(screen.availWidth || 1280, 1400), H0 = Math.min(screen.availHeight || 900, 1000),
      w = null;
    try {
      w = window.open(`${location.pathname}${location.search}#book=${encodeURIComponent(e)}`, `erstudy`, `popup,width=${W0},height=${H0},left=${Math.max(0, ((screen.availWidth || W0) - W0) / 2)},top=0`);
    } catch {}
    if (w) {
      try { w.focus(); } catch {}
      return;
    }
  }
  N(`book`, { book: e });
}
/* 웹사이트: 학습 창이 진짜 새 창으로 열린다. 기록은 같은 브라우저 저장소로 오간다 */
window.__erWho = () => ({ role: E.role, profile: E.profile });
window.addEventListener(`storage`, (ev) => {
  if (POPWIN || E.role !== `student` || !E.profile || ev.key !== _(E.profile.id)) return;
  let t = p.get(_(E.profile.id), {});
  (E.books = t.books || {}), (E.words = t.words || {});
  [`lib`, `me`, `vocab`].includes(D.view) && P();
});
function Fe() {
  let e = A(D.book);
  if (!e) return `<div class="empty">책을 찾지 못했어요.</div>`;
  let t = O(e.level),
    n = T(e.topic),
    r = I(e.id),
    i = E.books[e.id] || {},
    a = de.map(([k]) => k).find((k) => !r[k]) || null,
    o = {
      study: `이 책의 새 단어 ${e.vocab.length}개를 그림과 소리로 먼저 익혀요.`,
      eye: `책 열기를 누르면 하이라이트가 정한 속도로 문장을 따라가요. 눈으로 따라 읽어요.`,
      quiz: `${e.level <= 1 ? `그림을 보고 옳은 단어를 고르는 ` : e.level <= 4 ? `그림과 문장으로 ` : `읽은 내용을 `}${QZ(e).length}문제 퀴즈로 마무리해요.${i.quiz ? ` 지난 점수 ${i.quiz.score}/${i.quiz.total}` : ``}`,
      aloud: `한 문장씩 듣고, 스스로 소리 내어 따라 읽어요.`,
      word: `이 책의 핵심 단어 ${e.vocab.length}개를 뜻과 짝지어요.${i.word ? ` 지난번 틀린 횟수 ${i.word.miss}` : ``}`,
      report: `${e.genre === `nonfiction` ? `주제와 세부 내용` : `이야기 지도`} 빈칸을 채우고 Answer를 눌러 정답을 확인하면 모든 단계가 끝나요.`,
    };
  return `<button class="btn ghost sm" id="back">← 서재로</button>
  <div class="bkfit"><div><div class="bhome"><div class="cov">${s(e, t.color)}</div><div>
   <div class="row"><span class="chip" style="--c:${t.color}">${b(t.name)}</span><span class="chip" style="--c:${n[2]}"><span class="en">${b(n[0])}</span> · ${b(n[1])}</span>${e.genre === `nonfiction` ? `<span class="chip">논픽션</span>` : ``}</div>
   <h2 class="en" style="margin-top:10px">${b(e.title)}</h2><p class="note">${e.pages.length}쪽 · 약 ${x6Wc(e)}단어 · 새 단어 ${e.vocab.length}개</p>
   ${e.summary_ko ? `<p class="lead">${b(e.summary_ko)}</p>` : ``}
   <div class="row"><button class="btn acc big" id="openb">${a ? `${x6N(a)}단계 <span class="en">${X5INTRO[a][0]}</span> 시작 →` : `처음부터 다시 공부하기`}</button><button class="btn ghost" id="openr">책만 읽기</button></div></div></div>
  </div><ol class="stepcards">${de.map(([e, t], n) => `<li class="${r[e] ? `done` : ``} ${a === e ? `next` : ``}"><b>${r[e] ? `✓` : n + 1}</b><div><strong><span class="en">${X5INTRO[e][0]}</span> <small class="note">${t}</small></strong><p>${o[e]}</p></div><button class="btn ${a === e ? `acc` : `ghost`} sm" data-step="${e}">${r[e] ? `다시 하기` : `시작`}</button></li>`).join(``)}</ol></div>
  <div class="row" style="margin-top:14px">${E.role === `teacher` ? `<button class="btn ghost sm" id="rpt">인쇄용 북리포트 PDF 받기 (A4 1장)</button><button class="btn ghost sm" id="key">답안지 PDF 받기</button>` : ``}${e.vocab.length ? `<details><summary class="note">이 책의 핵심 단어 ${e.vocab.length}개</summary><p class="en" style="line-height:2">${e.vocab.map((e) => `${b(e.word)} <span class="note">${b(e.meaning_ko)}</span>`).join(` · `)}</p></details>` : ``}</div>`;
}
F.book = () => {
  let e = A(D.book);
  if (!e) return;
  v(`#back`).onclick = () =>
    N(`lib`);
  let t = E.books[e.id];
  (v(`#openb`).onclick = () => x5Go(de.map(([k]) => k).find((k) => !I(e.id)[k]) || `study`)),
    (v(`#openr`).onclick = () => N(`read`, { page: (t && !I(e.id).eye && t.page) || 0 })),
    y(`[data-step]`).forEach((el) => (el.onclick = () => x5Go(el.dataset.step))),
    v(`#myrpt`) && (v(`#myrpt`).onclick = () => x5Pdf(e, E.books[e.id].report, v(`#myrpt`))),
    v(`#rpt`) && (v(`#rpt`).onclick = () =>
      savePdf(d(O(e.level), e, b), `북리포트 ${e.title}`, v(`#rpt`))),
    v(`#key`) &&
      (v(`#key`).onclick = () =>
        savePdf(f(O(e.level), e, b), `답안지 ${e.title}`, v(`#key`)));
};
function L(e, t, n = {}) {
  let r = E.books[e.id] || {};
  j(e.id, {
    title: e.title,
    level: e.level,
    ...n,
    steps: { ...(r.steps || {}), [t]: !0 },
  });
}
function Ie(e) {
  return e
    ? ((e._v ||= Object.fromEntries(
        e.vocab.map((e) => [e.word.toLowerCase(), e.meaning_ko]),
      )),
      e._v)
    : {};
}
function R(e, t) {
  let n = e.toLowerCase().replace(/^'+|'+$/g, ``),
    r = Ie(t),
    i = w.dict,
    a = [
      n,
      n.replace(/'s$/, ``),
      n.replace(/s$/, ``),
      n.replace(/es$/, ``),
      n.replace(/ed$/, ``),
      n.replace(/d$/, ``),
      n.replace(/ing$/, ``),
      n.replace(/ing$/, `e`),
      n.replace(/ied$/, `y`),
      n.replace(/ies$/, `y`),
    ];
  for (let e of a) if (r[e]) return { word: e, mean: r[e], g: !0 };
  for (let e of a) if (i[e]) return { word: e, mean: i[e], g: !1 };
  let o = e.replace(/'s$/, ``);
  return /^[A-Z]/.test(o) && o !== `I`
    ? { word: o, mean: `이름 (사람·동물·장소)`, g: !1 }
    : { word: n.replace(/'s$/, ``), mean: ``, g: !1 };
}
function Le(e, t) {
  let n = 0;
  return e
    .split(/([A-Za-z]+(?:'[A-Za-z]+)?)/)
    .map((e, r) => {
      let i = n;
      if (((n += e.length), r % 2 == 0)) return b(e);
      let a = R(e, t);
      return `<span class="w${a.g ? ` g` : ``}${E.words[a.word] ? ` saved` : ``}" tabindex="0" role="button" data-w="${b(e)}" data-c="${i}">${b(e)}</span>`;
    })
    .join(``);
}
var senSplit = (e) => e.match(/[^.!?]+[.!?]+["”’]?\s*|[^.!?]+$/g) || [e];
function Re(e, t, off = 0) {
  return senSplit(e)
    .map(
      (e, n) =>
        `<span class="sen" data-s="${off + n}" data-t="${b(e.trim())}">${Le(e, t)}</span>`,
    )
    .join(``);
}
var SPDX = [0.5, 0.8, 1, 1.2],
  SPD = [`0.5`, `0.8`, `1.0`, `1.2`],
  LRATE = SPDX.map((m) => +(0.8 * m).toFixed(2)),
  z = (e, t) => Math.round((e <= 2 ? 55 : e <= 4 ? 65 : 100) * (SPDX[t] ?? 1));
try {
  let s = localStorage.getItem(`reader-two`);
  D.two = s == null ? innerWidth >= 720 : s === `1`;
} catch {
  D.two = innerWidth >= 720;
}
var ICO_TWO = `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5q5-2 10 1v14q-5-3-10-1zM22 5q-5-2-10 1v14q5-3 10-1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  ICO_ONE = `<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" stroke-width="2"/></svg>`;
function spread(e) {
  let n = e.pages.length,
    two = D.two && n > 1;
  two && (D.page -= D.page % 2);
  let shown = two ? [D.page, D.page + 1].filter((i) => i < n) : [D.page];
  return { n, two, step: two ? 2 : 1, shown, last: shown[shown.length - 1] };
}
var rb = (id, ic, cap, on, dis, cls = ``) =>
  `<button class="rb ${cls}${on ? ` on` : ``}" id="${id}" title="${cap}" aria-label="${cap}"${dis ? ` disabled` : ``}><span class="ri">${ic}</span></button>`;
function spInfo(e) {
  let s = spread(e);
  return `${s.shown.length > 1 ? `${s.shown[0] + 1}–${s.shown[1] + 1}` : s.shown[0] + 1} / ${s.n}쪽 · 분당 ${z(e.level, D.speed)}단어`;
}
function Be() {
  let e = A(D.book);
  if (!e) return `<div class="empty">책을 찾지 못했어요.</div>`;
  let t = O(e.level),
    sp = spread(e),
    prog = E.books[e.id]?.page || 0,
    fs =
      (e.level >= 6 ? D.fs * 0.72 : e.level >= 4 ? D.fs * 0.85 : D.fs) *
      (sp.two ? 0.82 : 1),
    off = 0,
    leaves = sp.shown
      .map((pi) => {
        let h = `<article class="leaf"><div class="pic">${pageMedia(e, pi, t.color)}</div><p class="text">${Re(e.pages[pi], e, off)}</p><div class="pno">${pi + 1}</div></article>`;
        return (off += senSplit(e.pages[pi]).length), h;
      })
      .join(``);
  return `${x5Stepper(e, `eye`)}<div class="bk2 pl${e.level >= 6 ? 3 : e.level >= 4 ? 2 : 1}">
   <div class="bktop"><div><span class="chip" style="--c:${t.color}">${b(t.name)}</span> <span class="note">2단계 · 눈으로 읽기 <span class="en">Story</span></span><h2 class="en">${b(e.title)}</h2></div><button class="btn ghost sm" id="back">← 책 첫 화면</button></div>
   <section class="pagebox spread ${sp.two ? `two` : `one`}" style="--fs:${Math.round(fs)}px">${leaves}</section>
   <div class="spfoot"><div class="dots">${e.pages.map((x, n) => `<i class="${sp.shown.includes(n) ? `on` : n <= prog || I(e.id).eye ? `seen` : ``}"></i>`).join(``)}</div><span class="note" id="spinfo">${spInfo(e)}</span></div>
   ${sp.last === sp.n - 1 ? `<div class="center"><button class="btn acc big" id="toquiz">다 읽었어요! ✓</button></div>` : ``}
   <nav class="dock" aria-label="책 읽기 버튼">${rb(`help`, `?`, `도움말`)}${rb(`auto`, `AUTO`, `자동 넘김`, D.auto, !1, `txt`)}${rb(`spd`, SPD[D.speed], `속도`, !1, !1, `txt`)}<span class="sep"></span>${rb(`prev`, `❮`, `앞 쪽`, !1, D.page === 0)}${rb(`eyego`, V.on ? `❚❚` : `▶`, V.on ? `멈추기` : `눈으로 읽기`, V.on, !1, `big`)}${rb(`next`, `❯`, `다음 쪽`, !1, sp.last === sp.n - 1)}<span class="sep"></span>${rb(`readp`, G.on ? `■` : x, G.on ? `멈추기` : `듣기`, G.on)}${rb(`mode`, sp.two ? ICO_ONE : ICO_TWO, sp.two ? `한 쪽씩` : `두 쪽씩`, !1, sp.n < 2)}${rb(`fsm`, `가−`, `작게`, !1, !1, `txt`)}${rb(`fsp`, `가+`, `크게`, !1, !1, `txt`)}</nav>
  </div>`;
}
F.read = () => {
  let e = A(D.book);
  if (!e) return;
  (v(`#back`).onclick = () => N(`book`)),
    (v(`#prev`).onclick = () => (clearTimeout(G.t), (G.cont = !1), B(-1))),
    (v(`#next`).onclick = () => (clearTimeout(G.t), (G.cont = !1), B(1))),
    v(`#toquiz`) &&
      (v(`#toquiz`).onclick = () => {
        L(e, `eye`, { page: e.pages.length - 1, done: !0 }), stepDone(e, `eye`, `책을 끝까지 읽었어요.`, `다시 읽기`);
      }),
    (v(`#readp`).onclick = () => {
      clearTimeout(G.t), U(), We();
    }),
    (v(`#eyego`).onclick = () => (V.on ? U() : He())),
    (v(`#help`).onclick = readHelp),
    (v(`#auto`).onclick = () => {
      (D.auto = !D.auto),
        v(`#auto`).classList.toggle(`on`, D.auto),
        C(D.auto ? `자동 넘김을 켰어요. 다 읽으면 저절로 넘어가요.` : `자동 넘김을 껐어요.`);
    }),
    (v(`#spd`).onclick = (ev) => {
      ev.stopPropagation();
      let old = v(`#spdmenu`);
      if (old) return old.remove();
      let bt = v(`#spd`), r = bt.getBoundingClientRect(), mn = document.createElement(`div`);
      mn.id = `spdmenu`; mn.className = `spdmenu`; mn.setAttribute(`role`, `menu`); mn.setAttribute(`aria-label`, `읽기 속도`);
      mn.innerHTML = SPD.map((t, i) => `<button role="menuitemradio" aria-checked="${i === D.speed}" data-spd="${i}" class="${i === D.speed ? `on` : ``}">${t}</button>`).join(``);
      document.body.append(mn);
      let w = mn.offsetWidth;
      mn.style.left = `${Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2))}px`;
      mn.style.top = `${Math.max(8, r.top - mn.offsetHeight - 8)}px`;
      let off = (x) => { x.target.closest?.(`#spdmenu`) || (mn.remove(), document.removeEventListener(`pointerdown`, off, !0)); };
      document.addEventListener(`pointerdown`, off, !0);
      mn.querySelector(`.on`)?.focus();
      mn.onkeydown = (x) => { x.key === `Escape` && (x.stopPropagation(), mn.remove(), bt.focus()); };
      mn.onclick = (x) => {
        let b0 = x.target.closest(`[data-spd]`);
        if (!b0) return;
        D.speed = +b0.dataset.spd;
        try {
          localStorage.setItem(`reader-speed2`, D.speed);
        } catch {}
        mn.remove(), document.removeEventListener(`pointerdown`, off, !0);
        v(`#spd .ri`) && (v(`#spd .ri`).textContent = SPD[D.speed]),
          (v(`#spinfo`).textContent = spInfo(e)),
          C(`속도 ${SPD[D.speed]} (분당 ${z(e.level, D.speed)}단어)`);
        G.on && (U(), We());
      };
    }),
    (v(`#mode`).onclick = () => {
      D.two = !D.two;
      try {
        localStorage.setItem(`reader-two`, D.two ? `1` : `0`);
      } catch {}
      U(), Y(), P();
    }),
    (v(`#fsm`).onclick = () => Ve(-4)),
    (v(`#fsp`).onclick = () => Ve(4)),
    y(`.pagebox .w`).forEach((e) => {
      (e.onclick = () => {
        U(), X(e.dataset.w);
      }),
        (e.onkeydown = (t) => {
          (t.key === `Enter` || t.key === ` `) &&
            (t.preventDefault(), U(), X(e.dataset.w));
        });
    }),
    E.books[e.id] ||
      j(e.id, { title: e.title, level: e.level, page: 0, done: !1 }),
    V.on && ((V.i = 0), W());
  /* 듣기 자동 넘김: 새 쪽이 다 그려진 뒤에 이어서 읽는다 */
  G.cont && (Date.now() - G.cont < 3e3 && !G.on && !V.on && We(), (G.cont = 0));
};
function readHelp() {
  U();
  let i = v(`#sheet`);
  (i.hidden = !1),
    (i.innerHTML = `<button class="x" aria-label="닫기">×</button><div class="help"><b>1단계 · 눈으로 읽기</b><ul>
   <li><b>▶</b> 하이라이트가 문장을 따라가요. 소리 내지 말고 눈으로 따라 읽어요.</li>
   <li><b>AUTO</b> 켜 두면 ▶ 눈으로 읽기나 듣기가 한 쪽을 다 읽은 뒤 저절로 다음 쪽으로 넘어가요.</li>
   <li><b>속도</b> 누를 때마다 느림, 보통, 빠름, 최고로 바뀌어요.</li>
   <li><b>❮ ❯</b> 앞 쪽, 다음 쪽으로 넘겨요.</li>
   <li><b>듣기</b> 보이는 쪽을 원어민 목소리로 읽어 줘요.</li>
   <li><b>두 쪽씩 / 한 쪽씩</b> 보기 방식을 바꿔요.</li>
   <li><b>가− 가+</b> 글자 크기를 바꿔요.</li>
   <li>모르는 단어는 눌러서 뜻을 봐요. 점선 밑줄은 핵심 단어, 초록색은 단어장에 담은 단어예요.</li></ul></div>`),
    (i.querySelector(`.x`).onclick = Z);
}
function Ve(e) {
  D.fs = Math.max(20, Math.min(44, D.fs + e));
  try {
    localStorage.setItem(`reader-fs`, D.fs);
  } catch {}
  P();
}
function B(e, t) {
  let n = A(D.book),
    sp = spread(n),
    r = D.page + e * sp.step;
  if (r < 0 || r >= sp.n) return;
  Y(), t || U(), (D.page = r), Z();
  let i = E.books[n.id] || {},
    far = Math.min(sp.n - 1, r + sp.step - 1);
  !i.done &&
    far > (i.page || 0) &&
    j(n.id, { title: n.title, level: n.level, page: far, done: !1 }),
    P();
}
document.addEventListener(`keydown`, (e) => {
  D.view !== `read` ||
    D.intro ||
    e.target.matches(`input,textarea,select`) ||
    (e.key === `ArrowRight` && B(1),
    e.key === `ArrowLeft` && B(-1),
    e.key === `Escape` && Z(),
    e.key === ` ` &&
      !e.target.closest(`button,.w`) &&
      (e.preventDefault(), V.on ? U() : He()));
});
var V = { on: !1, i: 0, t: 0 };
function H() {
  let e = v(`#eyego`);
  e &&
    ((e.querySelector(`.ri`).textContent = V.on ? `❚❚` : `▶`),
    (e.title = V.on ? `멈추기` : `눈으로 읽기`), e.setAttribute(`aria-label`, e.title),
    e.classList.toggle(`on`, V.on));
}
function He() {
  Y(), Z(), (V.on = !0), (V.i = 0), H(), W();
}
function U() {
  clearTimeout(V.t), V.on && ((V.on = !1), q(null), H());
}
function W() {
  if ((clearTimeout(V.t), !V.on || D.view !== `read`)) return;
  let e = A(D.book),
    sp = spread(e),
    t = y(`.pagebox .w`);
  if (V.i >= t.length) {
    q(null),
      sp.last < sp.n - 1
        ? D.auto
          ? (V.t = setTimeout(() => B(1, !0), 900))
          : ((V.on = !1), H(), C(`이 쪽을 다 읽었어요. 다음 쪽으로 넘겨요.`))
        : ((V.on = !1),
          H(),
          L(e, `eye`, { page: sp.n - 1, done: !0 }),
          setTimeout(() => D.view === `read` && stepDone(e, `eye`, `책을 끝까지 읽었어요.`, `다시 읽기`), 600));
    return;
  }
  let n = t[V.i],
    r = n.closest(`.sen`);
  y(`.sen.now,.w.now`).forEach((e) => e.classList.remove(`now`)),
    r?.classList.add(`now`),
    n.classList.add(`now`),
    V.i === 0 || n.closest(`.leaf`) !== t[V.i - 1].closest(`.leaf`)
      ? n.closest(`.leaf`)?.scrollIntoView?.({ block: `nearest`, behavior: `smooth` })
      : 0;
  let i = 6e4 / z(e.level, D.speed),
    a = n.textContent.length,
    o = !n.nextElementSibling || !r.contains(t[V.i + 1] || null),
    s = i * (a > 7 ? 1.3 : a < 3 ? 0.8 : 1) + (o ? i * 0.9 : 0);
  V.i++, (V.t = setTimeout(W, s));
}
var G = { on: !1 };
function K(e, t = 0.85, o = {}) {
  return Y(), say([e], { rate: t, ...o });
}
function q(e, t) {
  if (
    (y(`.sen.now,.w.now`).forEach((e) => e.classList.remove(`now`)), e == null)
  )
    return;
  let n = document.querySelector(`.pagebox .sen[data-s="${e}"]`);
  if (n && (n.classList.add(`now`), t != null)) {
    let e = null;
    n.querySelectorAll(`.w`).forEach((n) => {
      +n.dataset.c <= t && (e = n);
    }),
      e?.classList.add(`now`);
  }
}
function Ue() {
  let e = v(`#readp`);
  e &&
    ((e.querySelector(`.ri`).innerHTML = G.on ? `■` : x),
    (e.title = G.on ? `멈추기` : `듣기`), e.setAttribute(`aria-label`, e.title),
    e.classList.toggle(`on`, G.on));
}
function J() {
  (G.on = !1), q(null), Ue();
}
function Y() {
  G.on && ((G.stop = !0), spkStop(), (G.stop = !1), J());
}
/* 듣기가 한 쪽을 다 읽으면: 자동 넘김이 켜져 있으면 다음 쪽으로 넘겨 이어서 읽는다 */
function listenEnd() {
  if (G.stop || !G.on) return J();
  J();
  if (D.view !== `read`) return;
  let e = A(D.book),
    sp = spread(e);
  if (sp.last < sp.n - 1) {
    D.auto
      ? (G.t = setTimeout(() => {
          D.view === `read` && !G.on && !V.on && ((G.cont = Date.now()), B(1, !0));
        }, 800))
      : C(`이 쪽을 다 들었어요. 다음 쪽으로 넘겨요.`);
  } else {
    L(e, `eye`, { page: sp.n - 1, done: !0 });
    setTimeout(() => D.view === `read` && stepDone(e, `eye`, `책을 끝까지 들었어요.`, `다시 읽기`), 600);
  }
}
function We() {
  if (G.on) {
    Y();
    return;
  }
  let it = y(`.pagebox .sen`)
    .map((e) => [+e.dataset.s, e.dataset.t])
    .filter((e) => /[A-Za-z0-9]/.test(e[1]));
  if (!it.length) return;
  (G.on = !0), Ue();
  let r = LRATE[D.speed] ?? 0.75,
    cur = -1,
    maxMs = 0,
    cpm = (13.5 * r) / 1e3,
    seen = [0, 0],
    line = (i) => {
      if (i === cur) return;
      /* 다 읽은 문장의 길이/시간으로 읽는 속도를 다시 잰다 */
      cur >= 0 && maxMs > 400 && ((seen[0] += it[cur][1].length), (seen[1] += maxMs), (cpm = seen[0] / seen[1]));
      (cur = i), (maxMs = 0), q(it[i]?.[0]);
    };
  say(
    it.map((e) => e[1]),
    {
      rate: r,
      onLine: (i) => line(i),
      onPos: (ms, i) => {
        line(i), (maxMs = Math.max(maxMs, ms));
        let n = it[i]?.[1].length || 0;
        q(it[i]?.[0], Math.min(n - 1, Math.floor(ms * cpm)));
      },
      onChar: (i, c) => (line(i), q(it[i]?.[0], c)),
      onEnd: listenEnd,
    },
  ) || J();
}
function X(e) {
  let t = A(D.book),
    n = R(e, t),
    r = E.words[n.word],
    i = v(`#sheet`);
  (i.hidden = !1),
    (i.innerHTML = `<button class="x" aria-label="닫기">×</button><div class="row"><span class="wd"></span><button class="btn ghost sm" id="say">${x} 발음</button></div>
   ${n.mean ? `<div class="mn"></div>` : `<p class="note" style="margin:8px 0">사전에 없는 단어예요. 뜻을 직접 적어서 담을 수 있어요.</p><input id="own" placeholder="뜻 적기" maxlength="40">`}
   <div class="row">${r ? `<span class="note" style="color:var(--ok)">단어장에 있어요</span><button class="btn ghost sm" id="del">빼기</button>` : `<button class="btn acc" id="add">단어장에 담기</button>`}</div>`),
    (i.querySelector(`.wd`).textContent = n.word),
    n.mean && (i.querySelector(`.mn`).textContent = n.mean),
    (i.querySelector(`.x`).onclick = Z),
    (v(`#say`).onclick = () => K(n.word)),
    K(n.word);
  let a = v(`#add`);
  a &&
    (a.onclick = async () => {
      let r = n.mean || (v(`#own`)?.value || ``).trim();
      r
        ? (await M(n.word, {
            word: n.word,
            meaning: r,
            bookId: t.id,
            bookTitle: t.title,
            sentence: t.pages[D.page].slice(0, 300),
            at: Date.now(),
          }),
          ve(),
          X(e))
        : v(`#own`).focus();
    });
  let o = v(`#del`);
  o &&
    (o.onclick = async () => {
      await M(n.word, null), ve(), X(e);
    });
}
function Z() {
  let e = v(`#sheet`);
  (e.hidden = !0), (e.innerHTML = ``);
}
/* 1단계 퀴즈: 책 속 문장에서 핵심 단어를 빼고, 그림을 보고 두 단어 중 옳은 것을 고른다 */
function QZ(e) {
  if (e.qz && e.qz.length) return e.qz;
  if (e.level > 1) return e.quiz;
  if (e._qz) return e._qz;
  let voc = e.vocab.map((x) => x.word.toLowerCase()), cands = [];
  e.pages.forEach((pg, pi) =>
    (pg.match(/[^.!?]+[.!?]+["”’]?|[^.!?]+$/g) || [pg]).map((x) => x.trim()).filter((x) => /[A-Za-z]/.test(x) && (x.match(/[A-Za-z']+/g) || []).length >= 3)
      .forEach((x) => {
        let ws = (x.toLowerCase().match(/[a-z']+/g) || []);
        [...x.matchAll(/[A-Za-z][A-Za-z']*/g)].forEach((m0) => voc.includes(m0[0].toLowerCase()) && ws.filter((w) => w === m0[0].toLowerCase()).length === 1 && cands.push({ pi, s: x, w: m0[0], at: m0.index, lw: m0[0].toLowerCase() }));
      }),
  );
  let nd = new Set(cands.map((c) => c.lw)).size, want = Math.min(5, nd), used = new Set(), out = [];
  for (let q = 0; q < want; q++) {
    let st = Math.floor((q * cands.length) / want), c = null;
    for (let z = 0; z < cands.length && !c; z++) { let x = cands[(st + z) % cands.length]; used.has(x.lw) || (c = x); }
    if (!c) break;
    used.add(c.lw);
    let inS = new Set((c.s.toLowerCase().match(/[a-z']+/g) || [])),
      norm = (t) => t.toLowerCase().replace(/[^a-z' ]/g, ` `).replace(/\s+/g, ` `).trim(),
      all = ` ${norm(e.pages.join(` `))} `,
      /* 틀린 보기를 넣어 만든 문장이 책에 그대로 있으면(예: Pam is mad.) 헷갈리니 쓰지 않는다 */
      fits = (w) => all.includes(` ${norm(c.s.slice(0, c.at) + w + c.s.slice(c.at + c.w.length))} `),
      pool = voc.filter((w) => w !== c.lw && !inS.has(w) && !fits(w));
    pool.length || (pool = [`cat`, `sun`, `red`, `big`, `hat`, `box`].filter((w) => w !== c.lw && !inS.has(w) && !fits(w)));
    let d = pool[o(e.id + c.lw) % pool.length];
    /^[A-Z]/.test(c.w) && (d = d[0].toUpperCase() + d.slice(1));
    let opts = o(e.id + c.s) % 2 ? [d, c.w] : [c.w, d];
    out.push({ type: `word`, pi: c.pi, pre: c.s.slice(0, c.at), post: c.s.slice(c.at + c.w.length), options: opts, answer: opts.indexOf(c.w), question: `${c.s.slice(0, c.at)}( ___ )${c.s.slice(c.at + c.w.length)}` });
  }
  out.sort((p0, q0) => p0.pi - q0.pi);
  for (let x of e.quiz) out.length < 5 && x.type === `comprehension` && out.push(x);
  return (e._qz = out);
}
function Ge() {
  let bk = A(D.book), t = D.quiz, qz = QZ(bk), last = E.books[bk.id]?.quiz,
    r = qz.filter((q, n) => t.ans[n] === q.answer).length,
    nw = qz.filter((q) => q.type === `word`).length,
    i = qz.filter((q) => q.type === `comprehension`).length,
    col = O(bk.level).color,
    btn = (q, n, ri) => {
      let a = ``;
      t.checked ? (ri === q.answer ? (a = `right`) : t.ans[n] === ri && (a = `wrong`)) : t.ans[n] === ri && (a = `pick`);
      return `<button class="${a}" data-q="${n}" data-o="${ri}" ${t.checked ? `disabled` : ``}>${b(q.options[ri])}</button>`;
    };
  let cur = Math.min(t.cur || 0, qz.length - 1), q = qz[cur], n = cur, nAns = Object.keys(t.ans).length, lastQ = cur === qz.length - 1,
    pic = (inner) => `<div class="q qw qt-${q.type}"><div class="qwrow"><div class="qpic">${pageMedia(bk, q.pi, col, !0)}</div><div class="qright">${inner}</div></div></div>`,
    one = q.type === `word` || q.type === `gram`
      ? pic(`<span class="note qnote">${n + 1}. ${q.type === `gram` ? `어법에 맞는 말을 골라요 · <span class="en">Choose the correct word.</span>` : `그림을 보고 옳은 단어를 골라요 · <span class="en">Choose the right word.</span>`}</span><p class="en qsent">${b(q.pre)}<span class="qch">(${q.options.map((_s, ri) => btn(q, n, ri)).join(`<span class="sl">/</span>`)})</span>${b(q.post)}</p>`)
      : q.type === `ox`
      ? pic(`<span class="note qnote">${n + 1}. 책 내용과 맞으면 O, 틀리면 X를 골라요 · <span class="en">True or False?</span></span><p class="en qsent">${b(q.s)}</p><div class="qox">${q.options.map((_s, ri) => btn(q, n, ri)).join(``)}</div>`)
      : q.type === `chunk`
      ? pic(`<span class="note qnote">${n + 1}. 빈칸에 들어갈 말을 책에서 찾아 골라요 · <span class="en">Fill in the blank.</span></span><p class="en qsent">${b(q.pre)}<span class="qblank">${n in t.ans ? b(q.options[t.ans[n]]) : `&nbsp;`}</span>${b(q.post)}</p><div class="opts qchunk">${q.options.map((_s, ri) => btn(q, n, ri)).join(``)}</div>`)
      : `<div class="q"><span class="note">${n + 1}. ${q.type === `comprehension` ? `내용 이해` : `어휘`}</span><p>${b(q.question)}</p><div class="opts">${q.options.map((_s, ri) => btn(q, n, ri)).join(``)}</div></div>`,
    dots = qz.map((q0, k) => `<button class="qdot ${k === cur ? `on` : ``} ${t.checked ? (t.ans[k] === q0.answer ? `right` : `wrong`) : k in t.ans ? `done` : ``}" data-qj="${k}" aria-label="${k + 1}번 문제"${k === cur ? ` aria-current="step"` : ``}>${k + 1}</button>`).join(``),
    nav = `<button class="btn ghost" id="qprev" ${cur === 0 ? `disabled` : ``}>← 이전 문제</button>${lastQ ? (t.checked ? `` : `<button class="btn acc" id="check" ${nAns < qz.length ? `disabled` : ``}>채점하기</button>`) : `<button class="btn ${!t.checked && n in t.ans ? `acc` : `ghost`}" id="qnext">다음 문제 →</button>`}`;
  let TN = { word: `옳은 단어 고르기`, ox: `O/X`, chunk: `빈칸 채우기`, gram: `어법`, comprehension: `내용 이해`, vocabulary: `어휘` }, tc = {};
  qz.forEach((q0) => (tc[q0.type] = (tc[q0.type] || 0) + 1));
  let info = `${Object.keys(tc).map((k) => `${TN[k] || k} ${tc[k]}문제`).join(` · `)}${last ? ` · 지난 점수 ${last.score}/${last.total}` : ``}`;
  return `${x5Stepper(bk, `quiz`)}<div class="qzwrap"><div class="qhead"><button class="btn ghost sm" id="qback">← 책 첫 화면</button><div class="qtitle"><p class="note">4단계 · 읽은 내용 퀴즈 풀기 <span class="en">Comprehension</span></p><h2 class="en">${b(bk.title)}</h2></div><span></span></div>
  <div class="qbar">${t.checked ? `<span class="score">${r} / ${qz.length}</span>` : ``}<div class="qdots" role="group" aria-label="문제 번호">${dots}</div></div>
  <p class="note qcount">문제 ${cur + 1} / ${qz.length}${t.checked ? `` : ` · ${nAns}문제 답함`} · ${info}</p>
  <div class="quiz">${one}
  <div class="row qnav">${nav}${t.checked ? `<button class="btn acc" id="toaloud">5단계 따라 읽기 →</button><button class="btn ghost" id="again">다시 풀기</button><button class="btn ghost" id="reread">책 다시 읽기</button>` : ``}</div></div></div>`;
}
F.quiz = () => {
  let e = A(D.book),
    t = D.quiz;
  (v(`#qback`).onclick = () => N(`book`)),
    y(`[data-q]`).forEach(
      (e) =>
        (e.onclick = () => {
          let k = +e.dataset.q, first = !(k in t.ans), qn = QZ(A(D.book)).length;
          t.ans[k] = +e.dataset.o;
          let n = scrollY;
          P().then(() => {
            scrollTo(0, n);
            /* 처음 답하면 잠깐 보여 준 뒤 다음 문제로 */
            first && k < qn - 1 && setTimeout(() => { D.view === `quiz` && !t.checked && (t.cur || 0) === k && ((t.cur = k + 1), P().then(() => scrollTo(0, n))); }, 650);
            first && k === qn - 1 && v(`#check`)?.focus();
          });
        }),
    ),
    y(`[data-qj]`).forEach((el) => (el.onclick = () => { t.cur = +el.dataset.qj; P(); })),
    v(`#qprev`) && (v(`#qprev`).onclick = () => { t.cur = Math.max(0, (t.cur || 0) - 1); P(); }),
    v(`#qnext`) && (v(`#qnext`).onclick = () => { t.cur = (t.cur || 0) + 1; P(); }),
    v(`#check`) &&
      (v(`#check`).onclick = () => {
        t.checked = !0;
        t.cur = 0;
        let n = QZ(e).filter((e, n) => t.ans[n] === e.answer).length;
        L(e, `quiz`, {
          done: !0,
          page: e.pages.length - 1,
          quiz: { score: n, total: QZ(e).length, at: Date.now() },
        }),
          P(),
          scrollTo(0, 0),
          setTimeout(() => D.view === `quiz` && stepDone(e, `quiz`, `${QZ(e).length}문제 중 <b>${n}문제</b>를 맞혔어요.${n < QZ(e).length ? `<br>틀린 문제는 결과에서 확인해 봐요.` : ``}`, `결과 보기`), 400);
      }),
    v(`#again`) &&
      (v(`#again`).onclick = () =>
        N(`quiz`, { quiz: { ans: {}, checked: !1 } })),
    v(`#reread`) && (v(`#reread`).onclick = () => N(`read`, { page: 0 })),
    v(`#toaloud`) && (v(`#toaloud`).onclick = () => x5Go(`aloud`));
};
var Ke = (e) =>
    (e._sens ||= ((a) => {
      // 따라 읽기는 최대 25문장: 길면 책 전체에서 고르게 5문장씩 5묶음
      if (a.length <= 25) return a;
      let o = [];
      for (let k = 0; k < 5; k++) {
        let st = Math.round((k * (a.length - 5)) / 4);
        o.push(...a.slice(st, st + 5));
      }
      return o;
    })(
      e.pages.flatMap((e) =>
        (e.match(/[^.!?]+[.!?]+["”’]?\s*|[^.!?]+$/g) || [e])
          .map((e) => e.trim())
          .reduce((o, s) => (o.length && /(?:^|[\s"“(])(?:Mr|Mrs|Ms|Dr|St|[A-Z])\.$/.test(o[o.length - 1]) ? (o[o.length - 1] += ` ` + s) : o.push(s), o), [])
          .filter((e) => /[A-Za-z]/.test(e)),
      ),
    )),
  Q = { n: 0, t: 0, rec: null, url: null, mr: null },
  qe = window.SpeechRecognition || window.webkitSpeechRecognition;
function Je() {
  let e = A(D.book),
    t = Ke(e),
    n = Math.min(D.al, t.length - 1),
    r = t[n],
    i = E.books[e.id] || {},
    a = new Set((i.aloudDone || []).filter((e) => e < t.length)),
    o = O(e.level),
    pg = Math.floor(n / 5),
    pn = Math.ceil(t.length / 5),
    ps = t.slice(pg * 5, pg * 5 + 5);
  return `${x5Stepper(e, `aloud`)}<div class="alwrap"><div class="qhead"><button class="btn ghost sm" id="aback">← 책 첫 화면</button><div class="qtitle"><p class="note">5단계 · 소리내어 따라 읽기 <span class="en">Read Aloud</span></p><h2 class="en">${b(e.title)}</h2></div><span class="note alcnt" id="alcnt">${a.size} / ${t.length} 문장 따라 읽음</span></div>
  <div class="bar" style="--c:${o.color}"><i style="width:${Math.round((a.size / t.length) * 100)}%"></i></div>
  <section class="pagebox aloud"><div class="pghead altop"><span class="note">문장 ${n + 1} / ${t.length}</span><div class="sdots alldots">${t.map((e, t) => `<i class="${a.has(t) ? `on` : ``} ${t === n ? `cur` : ``}"></i>`).join(``)}</div>${pn > 1 ? `<span class="alpg"><button class="btn ghost sm" id="apgp" ${pg ? `` : `disabled`} aria-label="앞 쪽">‹</button> ${pg + 1} / ${pn}쪽 <button class="btn ghost sm" id="apgn" ${pg < pn - 1 ? `` : `disabled`} aria-label="다음 쪽">›</button></span>` : `<span></span>`}</div>
   <div class="alpage" data-fs="${Math.max(e.level >= 5 ? 19 : 22, D.fs - (e.level >= 5 ? 6 : 2))}" style="--fs:${Math.max(e.level >= 5 ? 19 : 22, D.fs - (e.level >= 5 ? 6 : 2))}px">${ps.map((s, k) => { let j = pg * 5 + k; return j === n ? `<p class="text alcur"><span class="alno">${j + 1}</span><span class="sen" data-s="0" data-t="${b(s)}">${Le(s + ` `, e)}</span></p>` : `<p class="alo ${a.has(j) ? `done` : ``}" data-al="${j}"><span class="alno">${a.has(j) ? `✓` : j + 1}</span><span class="en">${b(s)}</span></p>`; }).join(``)}</div>
   <div class="alctl"><button class="btn ghost" id="aprev" ${n ? `` : `disabled`}>← 이전 문장</button>
   <ol class="alsteps"><li><button class="btn" id="listen">${x} 1. 듣기</button></li>
    <li><button class="btn acc" id="speak">🎤 2. 따라 읽기</button></li>
    <li><button class="btn ${a.has(n) ? `acc` : `ghost`}" id="ok" ${a.has(n) ? `` : `aria-disabled="true"`}>✓ 3. 잘 읽었어요</button></li></ol>
   ${n < t.length - 1 ? `<button class="btn ghost" id="anext">다음 문장 →</button>` : `<button class="btn acc" id="anext">✓ 따라 읽기 끝내기</button>`}</div>
   <p class="note" id="alfb" aria-live="polite">${a.has(n) ? `이 문장은 따라 읽었어요 ✓ 한 번 더 연습해도 좋아요.` : `듣기를 누르고 잘 들은 다음, 따라 읽기를 누르고 하이라이트에 맞춰 소리 내어 읽어요. 따라 읽기를 해야 잘 읽었어요를 누를 수 있어요.`}</p>
  </section></div>`;
}
/* 태블릿·컴퓨터에서 따라 읽기 화면이 스크롤되면 문장 글자를 조금씩 줄여 한 화면에 맞춘다 */
function alFit() {
  let pg0 = v(`.alwrap .alpage`), de0 = document.body.classList.contains(`studywin`) ? v(`#app`) : document.documentElement;
  if (!pg0) return;
  let fs = +pg0.dataset.fs;
  pg0.style.setProperty(`--fs`, fs + `px`);
  if (innerWidth < 700) return;
  while (de0.scrollHeight > de0.clientHeight + 1 && fs > 16) pg0.style.setProperty(`--fs`, --fs + `px`);
}
var alFitOn = 0;
F.aloud = () => {
  alFitOn || ((alFitOn = 1), addEventListener(`resize`, () => D.view === `aloud` && alFit()));
  requestAnimationFrame(alFit);
  v(`#alfb`) && new MutationObserver(() => requestAnimationFrame(alFit)).observe(v(`#alfb`), { childList: !0, characterData: !0, subtree: !0 });
  let e = A(D.book),
    t = Ke(e),
    n = Math.min(D.al, t.length - 1),
    r = t[n];
  (v(`#aback`).onclick = () => N(`book`)),
    (v(`#aprev`).onclick = () => N(`aloud`, { al: n - 1 })),
    (Q.tried = -1),
    (v(`#anext`).onclick = () => {
      $();
      if (n < t.length - 1) return N(`aloud`, { al: n + 1 });
      let dn = new Set((E.books[e.id]?.aloudDone || []).filter((x) => x < t.length)),
        left = t.findIndex((x, k) => !dn.has(k));
      left < 0
        ? (j(e.id, { title: e.title, level: e.level, steps: { ...(E.books[e.id]?.steps || {}), aloud: !0 } }), alFinish(e))
        : (C(`아직 따라 읽지 않은 문장이 ${t.length - dn.size}개 있어요. 그 문장으로 갈게요.`), N(`aloud`, { al: left }));
    }),
    v(`#apgp`) && (v(`#apgp`).onclick = () => N(`aloud`, { al: (Math.floor(n / 5) - 1) * 5 })),
    v(`#apgn`) && (v(`#apgn`).onclick = () => N(`aloud`, { al: (Math.floor(n / 5) + 1) * 5 })),
    y(`.alo[data-al]`).forEach((e) => (e.onclick = () => N(`aloud`, { al: +e.dataset.al }))),
    y(`.pagebox .w`).forEach((e) => (e.onclick = () => X(e.dataset.w))),
    (v(`#listen`).onclick = () => {
      $();
      let ws = y(`.pagebox .w`),
        mark = (c) => {
          let r = null;
          ws.forEach((e) => {
            +e.dataset.c <= c && (r = e);
          }),
            ws.forEach((e) => e.classList.toggle(`now`, e === r));
        };
      K(r, 0.8, {
        onPos: (ms) => mark(msToChar(ms, 0.8)),
        onChar: (i, c) => mark(c),
        onEnd: () => ws.forEach((e) => e.classList.remove(`now`)),
      });
    }),
    (v(`#speak`).onclick = () => Ze(e, r)),
    (v(`#ok`).onclick = () => {
      let dn = new Set(E.books[e.id]?.aloudDone || []);
      if (Q.tried !== n && !dn.has(n)) {
        C(`먼저 🎤 2. 따라 읽기를 누르고 소리 내어 읽어요.`);
        v(`#speak`)?.focus();
        return;
      }
      $(), alMark(e, n, !0);
    });
};
/* 따라 읽기: 문장 하나를 읽음으로 표시하고, 다 읽었으면 완료 체크 + 북리포트 안내 창 */
function alMark(bk, n, go) {
  let t = Ke(bk),
    r = E.books[bk.id] || {},
    i = new Set((r.aloudDone || []).filter((x) => x < t.length));
  i.add(n);
  let all = i.size >= t.length;
  j(bk.id, {
    title: bk.title,
    level: bk.level,
    aloudDone: [...i],
    ...(all ? { steps: { ...(r.steps || {}), aloud: !0 } } : {}),
  });
  if (!go) {
    // 마이크 채점으로 표시할 때는 화면을 다시 그리지 않고 점과 숫자만 바꾼다
    let dots = y(`.alldots i`);
    dots[n] && dots[n].classList.add(`on`);
    let c = v(`#alcnt`);
    c && (c.textContent = `${i.size} / ${t.length} 문장 따라 읽음`);
    let bar = v(`.pghead + .bar i`);
    bar && (bar.style.width = `${Math.round((i.size / t.length) * 100)}%`);
    all && alFinish(bk);
    return;
  }
  if (all) { alFinish(bk); return; }
  let o = t.findIndex((x, k) => k > n && !i.has(k));
  o < 0 && (o = t.findIndex((x, k) => !i.has(k)));
  N(`aloud`, { al: o >= 0 ? o : Math.min(n + 1, t.length - 1) });
}
function alFinish(bk) {
  if (document.querySelector(`.alfin`)) return;
  let rep = !!(E.books[bk.id] || {}).steps?.report,
    m = x6Modal(`<div class="introbox" role="document" aria-labelledby="alfint"><span class="introno">STEP 05 ✓</span><h2 id="alfint" class="en">Read Aloud 완료!</h2><p>${Ke(bk).length}문장을 모두 소리 내어 읽었어요.<br>${rep ? `북리포트도 이미 했어요. 다시 보러 갈까요?` : `이제 마지막 6단계 북리포트를 해요.`}</p><div class="row" style="justify-content:center;gap:10px;flex-wrap:wrap"><button class="btn" id="alfingo">북리포트 하러 가기 →</button><button class="btn ghost" data-close>조금 더 연습하기</button></div></div>`, `alfin`, () => P());
  m.o.querySelector(`#alfingo`).onclick = () => { m.o.remove(); x5Go(`report`); };
  m.o.querySelector(`#alfingo`).focus();
}
function $() {
  Q.n++, clearTimeout(Q.t), clearTimeout(Q.t2), clearTimeout(Q.t3);
  try {
    DIC.on && CAP.dict?.stop?.()?.catch?.(() => {});
  } catch {}
  DIC.onPartial = DIC.onFinal = DIC.onIdle = null;
  try {
    Q.rec?.abort();
  } catch {}
  Q.rec = null;
  spkStop();
  y(`.pagebox .w.now`).forEach((e) => e.classList.remove(`now`));
}
var Ye = (e) => e.toLowerCase().replace(/[^a-z0-9']/g, ``);
function Xe(e, t) {
  let n = y(`.pagebox .w`),
    r = 0,
    i = 6e4 / Math.max(40, z(e.level, 2) * 0.9),
    a = () => {
      Q.n === t &&
        (n.forEach((e, t) => e.classList.toggle(`now`, t === r)),
        r++ < n.length &&
          (Q.t = setTimeout(
            a,
            i * (n[r - 1]?.textContent.length > 7 ? 1.3 : 1),
          )));
    };
  return a(), n.length * i * 1.1 + 600;
}
/* 이 문장을 따라 읽었다고 인정: 잘 읽었어요 버튼을 연다 */
function alTried(n) {
  let bk = A(D.book);
  if (D.view !== `aloud` || !bk || Math.min(D.al, Ke(bk).length - 1) !== Math.min(n, Ke(bk).length - 1)) return;
  n = Math.min(n, Ke(bk).length - 1);
  Q.tried = n;
  let b = v(`#ok`);
  b && (b.removeAttribute(`aria-disabled`), b.classList.remove(`ghost`), b.classList.add(`acc`));
}
function alScore(text, fin) {
  let set = new Set(text.split(/\s+/).map(Ye).filter(Boolean)),
    ws = y(`.pagebox .w`),
    a = 0;
  ws.forEach((e) => {
    let h = set.has(Ye(e.textContent));
    e.classList.toggle(`hit`, h), fin && e.classList.toggle(`miss`, !h), h && a++;
  });
  if (!fin) return;
  let o = Math.round((a / Math.max(1, ws.length)) * 100),
    r = v(`#alfb`);
  r &&
    (r.textContent = !text.trim()
      ? `소리가 들리지 않았어요. 마이크 가까이에서 다시 읽어 봐요.`
      : o >= 80
        ? `아주 잘했어요! ${o}% 맞게 들렸어요.`
        : o >= 50
          ? `좋아요! ${o}%. 빨간 단어를 다시 연습해 봐요.`
          : `${o}%만 들렸어요. 듣기를 한 번 더 하고 천천히 또박또박 읽어 봐요.`);
  text.trim() && D.view === `aloud` && alTried(D.al);
  if (o >= 50 && D.view === `aloud`) {
    let bk = A(D.book);
    bk && alMark(bk, Math.min(D.al, Ke(bk).length - 1), !1);
  }
}
function Ze(e, t) {
  let r = v(`#alfb`),
    i = v(`#speak`),
    d = CAP.dict;
  if (d && DIC.on) {
    try {
      d.stop()?.catch?.(() => {});
    } catch {}
    return;
  }
  if (d) {
    let p;
    try {
      p = d.start({ language: `en` });
    } catch (x) {
      p = Promise.reject(x);
    }
    $();
    let n = ++Q.n,
      al = D.al,
      t0 = Date.now(),
      heard = ``,
      part = ``;
    p?.catch?.((x) => {
      if (Q.n !== n) return;
      let c = x?.code;
      c === `not_granted` && (Q.t3 = setTimeout(() => alTried(al), Math.max(0, a - (Date.now() - t0))));
      c !== `not_granted` && $(),
        (i.textContent = `🎤 2. 따라 읽기`),
        (r.textContent =
          c === `not_granted`
            ? `마이크를 쓰지 않기로 해서 채점은 못 해요. 하이라이트에 맞춰 소리 내어 읽고 ✓를 눌러요.`
            : c === `dismissed`
              ? `마이크 허용 창을 닫았어요. 따라 읽기를 다시 누르면 또 물어봐요.`
              : c === `rate_limited`
                ? `잠깐 쉬었다가 다시 눌러 주세요.`
                : c === `busy`
                  ? `소리를 읽어 주는 중이에요. 끝난 다음 다시 눌러 주세요.`
                  : `마이크를 켜지 못했어요. 다시 눌러 주세요.`);
    }),
      (DIC.onPartial = (x) => {
        Q.n === n && ((part = x), alScore(heard + ` ` + part, !1));
      }),
      (DIC.onFinal = (x) => {
        Q.n === n && ((heard += ` ` + x), (part = ``), alScore(heard, !1));
      }),
      (DIC.onIdle = () => {
        Q.n === n &&
          ((DIC.onIdle = null),
          clearTimeout(Q.t2),
          (i.textContent = `🎤 2. 따라 읽기`),
          alScore(heard + ` ` + part, !0));
      }),
      (i.textContent = `■ 다 읽었어요`),
      (r.textContent = `하이라이트를 따라 소리 내어 읽어요. 다 읽으면 다 읽었어요를 눌러요.`);
    let a = Xe(e, n);
    Q.t2 = setTimeout(() => {
      try {
        Q.n === n && DIC.on && d.stop()?.catch?.(() => {});
      } catch {}
    }, a + 2500);
    return;
  }
  $();
  let n = ++Q.n,
    al = D.al,
    t0 = Date.now(),
    a = Xe(e, n);
  if (qe)
    try {
      let e = new qe();
      (Q.rec = e),
        (e.lang = `en-US`),
        (e.interimResults = !1),
        (e.maxAlternatives = 3),
        (i.textContent = `🎤 듣고 있어요…`),
        (r.textContent = `하이라이트를 따라 소리 내어 읽어요.`),
        (e.onresult = (e) => {
          Q.n === n &&
            alScore(
              [...e.results[0]].map((e) => e.transcript).join(` `),
              !0,
            );
        }),
        (e.onerror = (e) => {
          Q.n === n &&
            (r.textContent =
              e.error === `not-allowed` || e.error === `service-not-allowed`
                ? (setTimeout(() => alTried(al), Math.max(0, a - (Date.now() - t0))), `이 화면에서는 마이크를 쓸 수 없어요. 하이라이트가 끝날 때까지 소리 내어 읽고 ✓를 눌러요.`)
                : `잘 안 들렸어요. 다시 눌러서 읽어 봐요.`);
        }),
        (e.onend = () => {
          i.textContent = `🎤 2. 따라 읽기`;
        }),
        e.start();
      return;
    } catch {}
  (r.textContent = `이 브라우저에서는 마이크 확인이 안 돼요. 하이라이트가 끝날 때까지 소리 내어 따라 읽으면 ✓ 3. 잘 읽었어요를 누를 수 있어요.`),
    (Q.t3 = setTimeout(() => Q.n === n && alTried(al), a));
}
function Qe() {
  let e = Object.values(E.words).sort((e, t) => (t.at || 0) - (e.at || 0)),
    t = [...new Map(e.map((e) => [e.bookId, e.bookTitle])).entries()];
  return (
    D.vfilter !== `all` && (e = e.filter((e) => e.bookId === D.vfilter)),
    `<h2>내 단어장</h2><p class="lead">책에서 담은 단어 ${Object.keys(E.words).length}개. 뜻 가리기를 켜고 스스로 떠올린 다음 카드를 눌러 확인해요.</p>
  <div class="tools"><select id="vf" aria-label="책"><option value="all">모든 책</option>${t.map(([e, t]) => `<option value="${b(e)}" ${D.vfilter === e ? `selected` : ``}>${b(t)}</option>`).join(``)}</select><button class="btn ${D.vhide ? `` : `ghost`}" id="vh">뜻 가리기 ${D.vhide ? `켜짐` : `꺼짐`}</button></div>
  ${e.length ? `<div class="vgrid">${e.map((e) => `<div class="vc ${D.vhide ? `hide` : ``}"><b>${b(e.word)}</b><span class="mn">${b(e.meaning)}</span><span class="from">${b(e.bookTitle || ``)}</span><div class="row"><button class="btn ghost sm" data-say="${b(e.word)}" aria-label="${b(e.word)} 발음">${x}</button><button class="btn ghost sm" data-rm="${b(e.word)}">빼기</button></div></div>`).join(``)}</div>` : `<div class="empty">아직 담은 단어가 없어요.<br>책을 읽다가 모르는 단어를 눌러 <b>단어장에 담기</b>를 해 보세요.</div>`}`
  );
}
F.vocab = () => {
  (v(`#vf`).onchange = (e) => {
    (D.vfilter = e.target.value), P();
  }),
    (v(`#vh`).onclick = () => {
      (D.vhide = !D.vhide), P();
    }),
    y(`.vc`).forEach(
      (e) =>
        (e.onclick = (t) => {
          t.target.closest(`button`) || e.classList.toggle(`hide`);
        }),
    ),
    y(`[data-say]`).forEach((e) => (e.onclick = () => K(e.dataset.say))),
    y(`[data-rm]`).forEach(
      (e) => (e.onclick = () => M(e.dataset.rm, null).then(P)),
    );
};
function $e() {
  let e = O(D.wbLevel),
    t = w.books[D.wbLevel] || [],
    n = t.filter((e) => D.wbSel.has(e.id));
  return `<h2>인쇄용 북리포트 <span class="chip">선생님용</span></h2><p class="lead">앞장에 이 레벨의 도서 목록이 들어가고, 고른 책마다 A4 한 장짜리 북리포트(제목 빈칸 · 단어 정리 빈 줄 · 이야기 구조 · 요약 빈칸 채우기)가 붙어요. 어떤 책에나 쓸 수 있는 빈 북리포트(이야기책용 · 정보책용)도 맨 뒤에 들어가요.</p>
  <div class="tools"><label for="wl">레벨</label><select id="wl">${w.levels.map((e) => `<option value="${e.id}" ${e.id === D.wbLevel ? `selected` : ``}>${b(e.name)}</option>`).join(``)}</select>
   <button class="btn acc" id="pr">PDF로 받기 (A4)</button>${E.role === `teacher` ? `<label class="row" style="color:var(--ink)"><input type="checkbox" id="wkey" ${D.wbKey ? `checked` : ``} style="min-height:0;width:20px;height:20px"> 답안지 함께 넣기 (선생님용)</label><button class="btn ghost sm" id="keyonly">답안지만 PDF로 받기</button>` : ``}<span class="note">받은 PDF 파일을 열어서 인쇄해요. 책을 많이 고르면 만드는 데 시간이 조금 걸려요.</span></div>
  ${
    t.length
      ? `<div class="row" style="margin-bottom:8px"><b>북리포트를 넣을 책</b><span class="note">${n.length}권 선택</span><button class="btn ghost sm" id="sdone">모든 단계 끝낸 책 고르기</button><button class="btn ghost sm" id="snone">모두 해제</button></div>
   <div class="pick">${t.map((e) => `<label><input type="checkbox" data-pick="${e.id}" ${D.wbSel.has(e.id) ? `checked` : ``}> <span class="en">${b(e.title)}</span>${x5All(e.id) ? ` <span class="note">✓</span>` : ``}</label>`).join(``)}</div>`
      : ``
  }
  <h3 style="font-size:20px;margin:20px 0 8px">미리보기</h3><div class="preview">${ie(e, t, n, b, E.role === `teacher` && D.wbKey)}</div>`;
}
F.wb = () => {
  (v(`#wl`).onchange = (e) => {
    (D.wbLevel = +e.target.value), (D.wbSel = new Set()), P();
  }),
    y(`[data-pick]`).forEach(
      (e) =>
        (e.onchange = () => {
          e.checked
            ? D.wbSel.add(e.dataset.pick)
            : D.wbSel.delete(e.dataset.pick),
            P();
        }),
    ),
    v(`#sdone`) &&
      (v(`#sdone`).onclick = () => {
        (w.books[D.wbLevel] || []).forEach((e) => {
          x5All(e.id) && D.wbSel.add(e.id);
        }),
          P();
      }),
    v(`#snone`) &&
      (v(`#snone`).onclick = () => {
        (D.wbSel = new Set()), P();
      }),
    (v(`#pr`).onclick = () => {
      let e = O(D.wbLevel),
        t = w.books[D.wbLevel] || [];
      savePdf(
        ie(
          e,
          t,
          t.filter((e) => D.wbSel.has(e.id)),
          b,
          E.role === `teacher` && D.wbKey,
        ),
        `워크북 ${e.name}`,
        v(`#pr`),
      );
    }),
    v(`#wkey`) &&
      (v(`#wkey`).onchange = (e) => {
        (D.wbKey = e.target.checked), P();
      }),
    v(`#keyonly`) &&
      (v(`#keyonly`).onclick = () => {
        let e = O(D.wbLevel),
          t = (w.books[D.wbLevel] || []).filter((e) => D.wbSel.has(e.id));
        t.length
          ? savePdf(t.map((t) => f(e, t, b)).join(``), `답안지 ${e.name}`, v(`#keyonly`))
          : C(`답안지를 받을 책을 먼저 골라 주세요.`);
      });
};
function et() {
  let e = E.profile;
  return `<h2>내 정보</h2>
  <div class="stats"><div>모든 단계 끝낸 책<b>${Object.values(E.books).filter(x5DoneRec).length}</b></div><div>공부하는 중<b>${Object.values(E.books).filter((e) => !x5DoneRec(e)).length}</b></div><div>단어장<b>${Object.keys(E.words).length}</b></div><div>내 레벨<b>Lv.${e.level || 1}</b></div></div>
  <form id="lvf" class="card form" style="max-width:420px;margin-top:16px"><b>내 레벨</b><select id="lv">${w.levels.map((t) => `<option value="${t.id}" ${t.id === (e.level || 1) ? `selected` : ``}>${b(t.name)}</option>`).join(``)}</select><button class="btn" type="submit">저장</button><p class="msg" id="lmsg"></p></form>
  <form id="pwf" class="card form" style="max-width:420px;margin-top:16px"><b>숫자 4자리 바꾸기</b><label for="p0">지금 숫자</label><input id="p0" inputmode="numeric" maxlength="4" autocomplete="off"><label for="p1">새 숫자</label><input id="p1" inputmode="numeric" maxlength="4" autocomplete="off"><button class="btn" type="submit">바꾸기</button><p class="msg" id="pmsg"></p></form>
  <p class="note">기록은 이 기기의 이 브라우저에만 있어요. 브라우저의 방문 기록과 사이트 데이터를 지우면 기록도 지워져요.</p>`;
}
function tt(e, t) {
  let n = h(),
    r = n.findIndex((t) => t.id === e);
  return r < 0 ? null : ((n[r] = { ...n[r], ...t }), g(n), n[r]);
}
F.me = () => {
  (v(`#lvf`).onsubmit = (e) => {
    e.preventDefault(),
      (E.profile = tt(E.profile.id, { level: +v(`#lv`).value }) || E.profile),
      (D.level = E.profile.level),
      (v(`#lmsg`).textContent = `저장했어요.`);
  }),
    (v(`#pwf`).onsubmit = (e) => {
      e.preventDefault();
      let t = v(`#pmsg`);
      v(`#p0`).value === E.profile.pin
        ? /^\d{4}$/.test(v(`#p1`).value)
          ? ((E.profile =
              tt(E.profile.id, { pin: v(`#p1`).value }) || E.profile),
            (t.textContent = `바꿨어요.`),
            (v(`#p0`).value = v(`#p1`).value = ``))
          : (t.textContent = `새 숫자는 4자리로 적어 주세요.`)
        : (t.textContent = `지금 숫자가 맞지 않아요.`);
    });
};
function nt() {
  return `<h2>이 기기의 학생</h2><p class="lead">학생 이름은 선생님만 만들 수 있어요. 학생은 첫 화면에서 자기 이름을 고르고 숫자 4자리로 들어가요. 기록은 이 기기(브라우저)에만 저장돼요.</p>
  <form id="sf" class="card form sform" style="margin-top:14px"><b>학생 이름 만들기</b><div class="sfrow"><label>이름<input id="sn" maxlength="20" placeholder="김민지" autocomplete="off"></label><label>숫자 4자리<input id="sp" inputmode="numeric" maxlength="4" pattern="[0-9]*" autocomplete="off"></label><label>시작 레벨<select id="sl">${w.levels.map((x) => `<option value="${x.id}">${b(x.name)}</option>`).join(``)}</select></label><button class="btn acc" type="submit">만들기</button></div><p class="msg err" id="smsg" aria-live="polite"></p></form>
  <div class="card scroll" style="margin-top:14px"><table class="t"><thead><tr><th>이름</th><th>레벨</th><th>다 읽음</th><th>읽는 중</th><th>단어</th><th>퀴즈</th><th>최근에 읽은 책</th><th>최근</th><th></th></tr></thead><tbody>
  ${
    h()
      .map((e) => ({ ...e, st: pe(p.get(_(e.id), {})) }))
      .map(
        (e) =>
          `<tr><td>${b(e.name)}</td><td>${e.level || 1}</td><td>${e.st.done}</td><td>${e.st.started - e.st.done}</td><td>${e.st.words}</td><td>${e.st.quizAvg == null ? `—` : e.st.quizAvg + `%`}</td><td class="en">${b(e.st.lastTitle || ``)}</td><td>${ce(e.st.lastActive)}</td><td><button class="btn ghost sm" data-sid="${e.id}">자세히</button></td></tr>`,
      )
      .join(``) ||
    `<tr><td colspan="9" class="note">아직 학생이 없어요. 위에서 학생 이름을 만들어 주세요.</td></tr>`
  }</tbody></table></div>`;
}
F.students = () => {
  let sf = v(`#sf`);
  sf &&
    (sf.onsubmit = (ev) => {
      ev.preventDefault();
      let nm = v(`#sn`).value.trim(),
        pn = v(`#sp`).value.replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 65248)).replace(/\D/g, ``),
        msg = v(`#smsg`),
        all = h();
      if (!nm) return (msg.textContent = `이름을 적어 주세요.`), v(`#sn`).focus();
      if (!/^\d{4}$/.test(pn)) return (msg.textContent = `숫자 4자리를 적어 주세요.`), v(`#sp`).focus();
      if (all.some((x) => x.name === nm)) return (msg.textContent = `같은 이름이 이미 있어요. 성을 붙이거나 다르게 적어 주세요.`), v(`#sn`).focus();
      all.push({ id: `p` + Date.now().toString(36), name: nm, pin: pn, level: +v(`#sl`).value, createdAt: Date.now() });
      if (!g(all)) return (msg.textContent = `이 브라우저에 저장할 수 없어요. 시크릿 창이면 일반 창에서 열어 주세요.`);
      C(`${nm} 학생을 만들었어요. 숫자 ${pn}을 학생에게 알려 주세요.`), P().then(() => v(`#sn`)?.focus());
    });
  y(`[data-sid]`).forEach(
    (e) => (e.onclick = () => N(`student`, { sid: e.dataset.sid })),
  );
};
function rt() {
  let e = h().find((e) => e.id === D.sid);
  if (!e)
    return `<button class="btn ghost sm" id="sback">← 학생 목록</button><div class="empty">학생을 찾지 못했어요.</div>`;
  let t = p.get(_(e.id), {});
  (t && typeof t == `object`) || (t = {});
  let n = pe(t),
    r = Object.entries(t.books && typeof t.books == `object` ? t.books : {})
      .filter(([, x]) => x && typeof x == `object`)
      .map(([e, t]) => ({ id: e, ...t }))
      .sort((e, t) => (t.updatedAt || 0) - (e.updatedAt || 0)),
    i = Object.values(t.words && typeof t.words == `object` ? t.words : {}).filter((x) => x && x.word);
  return `<button class="btn ghost sm" id="sback">← 학생 목록</button><h2 style="margin-top:12px">${b(e.name)}</h2>
  <div class="stats"><div>다 읽은 책<b>${n.done}</b></div><div>읽는 중<b>${n.started - n.done}</b></div><div>단어장<b>${n.words}</b></div><div>퀴즈 정답률<b>${n.quizAvg == null ? `—` : n.quizAvg + `%`}</b></div></div>
  <form id="ef" class="card row" style="margin-bottom:16px"><label for="el">레벨</label><select id="el">${w.levels.map((t) => `<option value="${t.id}" ${t.id === (e.level || 1) ? `selected` : ``}>Lv.${t.id}</option>`).join(``)}</select>
   <label for="ep">새 숫자 4자리</label><input id="ep" inputmode="numeric" maxlength="4" style="width:90px" autocomplete="off" placeholder="그대로">
   <button class="btn sm" type="submit">저장</button><button class="btn ghost sm" type="button" id="sdel">학생 지우기</button><span class="msg" id="emsg"></span></form>
  <div class="two"><div class="card scroll"><b>읽은 책</b><table class="t"><thead><tr><th>책</th><th>레벨</th><th>① 단어 공부</th><th>② 눈으로</th><th>③ 매칭</th><th>④ 퀴즈</th><th>⑤ 소리내어</th><th>⑥ 북리포트</th></tr></thead><tbody>${r.map((e) => `<tr><td class="en">${b(e.title || e.id)}</td><td>${e.level || S(e.id)}</td><td>${e.steps?.study ? `✓` : `—`}</td><td>${e.done || e.steps?.eye ? `✓` : `${(e.page || 0) + 1}쪽까지`}</td><td>${e.steps?.word ? `✓${e.word ? ` (틀림 ${e.word.miss})` : ``}` : `—`}</td><td>${e.quiz ? `${e.quiz.score}/${e.quiz.total}` : `—`}</td><td>${e.steps?.aloud ? `✓` : e.aloudDone?.length ? `${e.aloudDone.length}문장` : `—`}</td><td>${e.report ? `<button class="btn ghost sm" data-rp="${b(e.id)}">${e.steps?.report ? `✓ PDF` : `쓰는 중 · PDF`}</button>` : `—`}</td></tr>`).join(``) || `<tr><td colspan="8" class="note">아직 읽은 책이 없어요.</td></tr>`}</tbody></table></div>
   <div class="card"><b>단어장 (${i.length})</b><p class="en" style="line-height:1.9">${i.map((e) => `${b(e.word)} <span class="note">${b(e.meaning)}</span>`).join(` · `) || `<span class="note">없음</span>`}</p></div></div>`;
}
/* ---- 6단계 학습: 진행 바 · 시작 안내 · 단어 공부 · 단어 매칭 · 온라인 북리포트 ---- */
var x5All = (id) => Object.values(I(id)).every(Boolean),
  x5DoneRec = (r) => !!(r.steps?.study && (r.done || r.steps?.eye) && r.steps?.word && r.quiz && r.steps?.aloud && r.steps?.report),
  x6N = (k) => de.findIndex(([x]) => x === k) + 1,
  X5DESC = { study: `그림과 함께 새 단어의 소리와 뜻을 익혀요.`, eye: `속도에 맞춰 움직이는 하이라이트를 따라 눈으로 읽어요.`, word: `영어 단어와 뜻을 퍼즐처럼 짝지어요.`, quiz: `읽은 내용과 어휘를 퀴즈로 확인해요.`, aloud: `문장을 듣고 소리 내어 따라 읽어요.`, report: `북리포트 빈칸을 채우고 Answer로 정답을 확인해요.` },
  X5INTRO = { study: [`Word Study`, `단어 공부`, `Learn some new words.`], eye: [`Story`, `눈으로 읽기`, `Read the story with your eyes.`], word: [`Word Match`, `단어 매칭`, `Match the words and meanings.`], quiz: [`Comprehension`, `퀴즈 풀기`, `Check what you read.`], aloud: [`Read Aloud`, `소리내어 따라 읽기`, `Listen and read aloud.`], report: [`Book Report`, `북리포트 쓰기`, `Fill in the boxes and write.`] };
function x5Go(k) {
  let bk = A(D.book);
  if (!bk) return;
  k === `study` && N(`study`, { ws: 0, intro: k });
  k === `eye` && N(`read`, { page: 0, intro: k });
  k === `word` && N(`word`, { wm: null, intro: k });
  k === `quiz` && N(`quiz`, { quiz: { ans: {}, checked: !1 }, intro: k });
  if (k === `aloud`) {
    let st = new Set(E.books[bk.id]?.aloudDone || []), i = Ke(bk).findIndex((_s, j) => !st.has(j));
    N(`aloud`, { al: i > 0 ? i : 0, intro: k });
  }
  k === `report` && N(`report`, { rep: null, repAns: !1, intro: k });
}
function x5Stepper(bk, cur) {
  let st = I(bk.id);
  return `<nav class="stepper" aria-label="학습 단계">${de.map(([k, t], i) => `<button data-go="${k}" class="${st[k] ? `done` : ``} ${k === cur ? `cur` : ``}" ${k === cur ? `aria-current="step"` : ``}><i>${k === cur ? String(i + 1).padStart(2, `0`) : st[k] ? `✓` : i + 1}</i><span class="en" title="${t}">${X5INTRO[k]?.[0] || t}</span></button>`).join(``)}</nav>`;
}
function x6Modal(html, cls, onClose) {
  let o = document.createElement(`div`);
  o.className = `intro ${cls || ``}`; o.setAttribute(`role`, `dialog`); o.setAttribute(`aria-modal`, `true`);
  o.innerHTML = html;
  document.body.append(o);
  let prev = document.activeElement,
    close = () => { o.remove(); document.removeEventListener(`keydown`, esck); onClose?.(); prev?.isConnected && prev.focus?.(); },
    esck = (ev) => { ev.key === `Escape` && (ev.preventDefault(), close()); };
  document.addEventListener(`keydown`, esck);
  o.addEventListener(`click`, (ev) => { (ev.target === o || ev.target.closest(`[data-close]`)) && close(); });
  return { o, close };
}
function x5Intro(k) {
  let [en, ko, sub] = X5INTRO[k] || [``, ``, ``],
    m = x6Modal(`<div class="introbox" aria-labelledby="introt"><span class="introno">STEP ${String(x6N(k)).padStart(2, `0`)}</span><h2 id="introt" class="en">${en}</h2><p class="introko">${ko} 학습을 시작합니다.</p><p class="en">${sub}</p><button class="introgo" id="introgo">START</button></div>`, `introwrap`, () => { D.intro = null; k === `study` && x6Say(); });
  m.o.querySelector(`#introgo`).onclick = m.close;
  m.o.querySelector(`#introgo`).focus();
}
/* ---- 첫 화면: 레벨 · 테마 · 검색 · 번호 붙은 표지 목록 ---- */
function x6Filtered() {
  let L = w.index.filter((x) => D.flv === `all` || x.level === D.flv);
  D.themes.size && (L = L.filter((x) => D.themes.has(x.topic)));
  return Ee(L);
}
function x6Lib() {
  let L = x6Filtered(), lv = D.flv === `all` ? null : O(D.flv), shown = L.slice(0, D.more),
    topics = {};
  w.index.forEach((x) => (D.flv === `all` || x.level === D.flv) && (topics[x.topic] = (topics[x.topic] || 0) + 1));
  return `<section class="dhead">
   <div class="drow"><span class="dlab"><i class="hex">★</i>Level</span><div class="lvpills" role="group" aria-label="레벨">${[[`all`, `전체`], ...w.levels.map((l) => [l.id, `Level ${l.id}`])].map(([id, t]) => `<button data-flv="${id}" aria-pressed="${D.flv === id}">${t}</button>`).join(``)}</div></div>
   <div class="drow"><span class="dlab"><i class="hex">T</i>Theme</span><div class="themes">${ue.map(([en, ko]) => `<label class="${topics[en] ? `` : `off`}"><input type="checkbox" data-theme="${b(en)}" ${D.themes.has(en) ? `checked` : ``}><span><span class="en">${b(en)}</span><small>${b(ko)}${topics[en] ? ` · ${topics[en]}권` : ``}</small></span></label>`).join(``)}</div></div>
  </section>
  <div class="dsearch"><p class="note">영어 원서 읽기 · 레벨과 테마를 고르거나 제목으로 찾아요.</p>
   <form id="sf" role="search"><input type="search" id="q" placeholder="교재명을 입력해 주세요" value="${b(D.q)}" aria-label="교재명"><button class="btn sm" type="submit">🔍 교재 검색</button></form>
   <select id="flt" aria-label="학습 상태">${De.map(([e, t]) => `<option value="${e}" ${D.filter === e ? `selected` : ``}>${t}</option>`).join(``)}</select>
   <button class="btn ghost sm" id="lvtab">레벨 기준표</button></div>
  ${lv ? `<div class="lvstrip" style="--c:${lv.color}"><b>${b(lv.name)}</b><span>권장 ${b(lv.grade)}</span><span>DRA ${b(lv.dra || ``)}</span><span>Lexile ${b(lv.lexile)}</span><span>단어 수 ${b(lv.words)}</span><span>미국 학제 ${b(lv.us)}</span></div>` : ``}
  <p class="note dcount">${L.length}권${D.themes.size ? ` · 테마 ${D.themes.size}개` : ``}${D.q ? ` · "${b(D.q)}" 검색` : ``}</p>
  ${lv && !w.index.some((x) => x.level === lv.id) ? `<div class="card"><h3 style="font-size:22px">${b(lv.name)}에서 읽을 원서</h3><p class="note">이 레벨은 아래 원서를 직접 읽고, 선생님이 나눠 주는 북리포트로 정리해요.</p><ul class="recs">${lv.recs.map((r0) => `<li><em>${b(r0.title)}</em> <span class="note">${b(r0.author)}</span></li>`).join(``)}</ul><button class="btn ghost" id="towb">이 레벨 워크북</button></div>`
   : `<div class="dgrid">${shown.map((x, i) => x6Card(x, i)).join(``) || `<div class="empty">조건에 맞는 책이 없어요.</div>`}</div>
  ${L.length > shown.length ? `<button class="dmore" id="more">더보기 ▾ <small>${shown.length} / ${L.length}</small></button>` : ``}`}
  <details class="steps6"><summary class="note">학습 순서 보기</summary>${Ne()}</details>`;
}
function x6Card(x, i) {
  let l = O(x.level), st = I(x.id), n = Object.values(st).filter(Boolean).length;
  return `<button class="dcard" data-info="${x.id}"><span class="dcov">${s(x, l?.color || `#888`)}<span class="lvb">LEVEL ${x.level}</span>${n === de.length ? `<span class="dok" aria-label="모든 단계 끝">✓</span>` : ``}</span><span class="dt"><b>${i + 1}.</b> <span class="en">${b(x.title)}</span></span>${E.books[x.id] ? `<span class="dprog" aria-label="${n} / ${de.length}단계">${de.map(([k]) => `<i class="${st[k] ? `on` : ``}"></i>`).join(``)}</span>` : ``}</button>`;
}
var x6Wc = (bk) => bk.words || bk.pages.join(` `).split(/\s+/).length;
async function x6Info(id) {
  await k(S(id));
  let bk = A(id);
  if (!bk) return;
  let l = O(bk.level), tp = T(bk.topic), st = I(bk.id), n = Object.values(st).filter(Boolean).length,
    m = x6Modal(`<div class="infobox" aria-labelledby="infot"><div class="infohd"><h2 id="infot" class="en">📖 ${b(bk.title)}</h2><button class="infox" data-close aria-label="닫기">×</button></div>
    <div class="infobd"><div class="infocov"><span>Level ${bk.level}</span>${s(bk, l.color)}<span class="stars" aria-label="${n} / ${de.length}단계 끝">${de.map(([k]) => (st[k] ? `★` : `☆`)).join(``)}</span></div>
     <div class="infomain"><dl><dt>Type</dt><dd>${bk.genre === `nonfiction` ? `Nonfiction 정보책` : `Fiction 이야기책`}</dd><dt>Theme</dt><dd><span class="en">${b(tp[0])}</span> · ${b(tp[1])}</dd><dt>Skill</dt><dd class="en">${bk.genre === `nonfiction` ? `Main Idea &amp; Details` : `Story Map`}</dd></dl>
      <div class="circles"><div><small>DRA</small><b>${b(bk.band ? bk.band.replace(/^DRA\s*/, ``) : (l.dra || ``).split(`,`)[0])}</b></div><div><small>Word Count</small><b>${x6Wc(bk)}</b></div><div><small>Page</small><b>${bk.pages.length}</b></div><div><small>New Words</small><b>${bk.vocab.length}</b></div></div>
      <p class="kicker">Introduction</p><p>${b(bk.summary_ko || ``)}</p></div></div>
    <div class="infoft"><button class="btn acc" id="infogo">${n ? `이어서 공부하기` : `학습 시작`} →</button><button class="btn graybtn" data-close>닫기</button></div></div>`, `infowrap`);
  m.o.querySelector(`#infogo`).onclick = () => { let r0 = m.o.querySelector(`.infobox`)?.getBoundingClientRect(); m.close(); Pe(bk.id); swGrow(r0); };
  m.o.querySelector(`#infogo`).focus();
}
function x6LvTable() {
  let m = x6Modal(`<div class="infobox" aria-labelledby="lvt"><div class="infohd"><h2 id="lvt">레벨 기준표</h2><button class="infox" data-close aria-label="닫기">×</button></div>
   <div class="lvtwrap"><table class="lvtab"><thead><tr><th>레벨</th><th>DRA</th><th>Lexile</th><th>단어 수</th><th>미국 학제</th><th>권장 학년</th><th>앱 수록</th></tr></thead><tbody>${w.levels.map((l) => `<tr class="${l.id >= 6 ? `hi` : ``}"><th><span class="lvtag2">LEVEL ${l.id}</span></th><td>${b(l.dra || ``)}</td><td>${b(l.lexile)}</td><td>${b(l.words)}</td><td>${b(l.us)}</td><td>${b(l.grade)}</td><td>${w.index.filter((x) => x.level === l.id).length || `—`}</td></tr>`).join(``)}</tbody></table></div>
   <p class="note" style="padding:0 20px">한 쪽에 들어가는 문장 수는 1단계 1–2문장(DRA A는 1문장), 2–3단계 2문장, 4–5단계 3문장, 6–7단계 4문장까지로 나눴어요.</p>
   <div class="infoft"><button class="btn graybtn" data-close>닫기</button></div></div>`, `infowrap`);
  m.o.querySelector(`.infox`).focus();
}
F.lib = () => {
  y(`[data-flv]`).forEach((el) => (el.onclick = () => { D.flv = el.dataset.flv === `all` ? `all` : +el.dataset.flv; D.flv !== `all` && (D.level = D.flv); D.more = 30; P(); }));
  y(`[data-theme]`).forEach((el) => (el.onchange = () => { el.checked ? D.themes.add(el.dataset.theme) : D.themes.delete(el.dataset.theme); D.more = 30; P().then(() => v(`[data-theme="${CSS.escape(el.dataset.theme)}"]`)?.focus()); }));
  y(`[data-info]`).forEach((el) => (el.onclick = () => x6Info(el.dataset.info)));
  let q = v(`#q`);
  q.oninput = () => { D.q = q.value; D.more = 30; let c = q.selectionStart; P().then(() => { let e2 = v(`#q`); e2.focus(); e2.setSelectionRange(c, c); }); };
  v(`#sf`).onsubmit = (ev) => { ev.preventDefault(); D.q = q.value; P(); };
  v(`#flt`).onchange = () => { D.filter = v(`#flt`).value; D.more = 30; P(); };
  v(`#lvtab`).onclick = x6LvTable;
  v(`#more`) && (v(`#more`).onclick = () => { let n0 = D.more; D.more += 30; P().then(() => y(`[data-info]`)[n0]?.focus()); });
  v(`#towb`) && (v(`#towb`).onclick = () => N(`wb`, { wbLevel: D.flv }));
};
/* ---- 1단계 단어 공부 (Word Study) ---- */
function x6Pic(word, color) {
  let wd = word.toLowerCase().split(/\s+/).pop(), m = PW[wd] || PW[wd.replace(/(es|s)$/, ``)];
  return m && IC[m[0]] ? `<svg viewBox="-6 -4 72 72" role="img" aria-label="${b(word)} 그림">${IC[m[0]](color)}</svg>` : `<span class="wsletter en" aria-hidden="true">${b(word.slice(0, 1).toUpperCase())}</span>`;
}
function x6Example(bk, word) {
  let re0 = new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`)}`, `i`);
  for (let p0 of bk.pages) for (let s0 of senSplit(p0)) if (re0.test(s0)) return s0.trim();
  return ``;
}
function x6Say() { let bk = A(D.book); bk && D.view === `study` && K(bk.vocab[D.ws]?.word || ``, 0.8); }
function x6Study() {
  let bk = A(D.book);
  if (!bk) return `<div class="empty">책을 찾지 못했어요.</div>`;
  (!D.wsSeen || D.wsSeen.id !== bk.id) && (D.wsSeen = { id: bk.id, s: new Set(I(bk.id).study ? bk.vocab.map((_s, i) => i) : []) });
  let n = bk.vocab.length, i = Math.min(D.ws || 0, n - 1), vw = bk.vocab[i], seen = D.wsSeen.s, l = O(bk.level), ex = x6Example(bk, vw.word), all = seen.size >= n;
  seen.add(i);
  !all && seen.size >= n && (D.wsPop = bk.id);
  let hl = ex ? b(ex).replace(new RegExp(`\\b(${vw.word.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`)}\\w*)`, `i`), `<mark>$1</mark>`) : ``;
  return `${x5Stepper(bk, `study`)}<button class="btn ghost sm" id="sback">← 책 첫 화면</button>
  <div class="pghead" style="margin:12px 0 10px"><div><p class="note" style="margin:0">${x6N(`study`)}단계 · 단어 공부 <span class="en">Word Study</span></p><h2 class="en">${b(bk.title)}</h2></div></div>
  <div class="ws">
   <div class="wsmain"><button class="wsarrow" id="wsprev" aria-label="앞 단어" ${i ? `` : `disabled`}>‹</button>
    <div class="wscard"><div class="wspic" style="--c:${l.color}">${x6Pic(vw.word, l.color)}</div><span class="wsno">${i + 1}/${n}</span>
     <b class="wsword en">${b(vw.word)}</b><span class="wsmean">${b(vw.meaning_ko)}</span>
     ${hl ? `<p class="wsex en">${hl}</p>` : ``}</div>
    <button class="wsarrow" id="wsnext" aria-label="다음 단어" ${i < n - 1 ? `` : `disabled`}>›</button></div>
   <aside class="wslist"><ol>${bk.vocab.map((y0, j) => `<li><button data-wsi="${j}" class="${j === i ? `cur` : ``} ${seen.has(j) ? `seen` : ``}" ${j === i ? `aria-current="true"` : ``}><span class="ck">✓</span><span class="en">${b(y0.word)}</span></button></li>`).join(``)}</ol>
    <button class="wsall" id="wsall">전체 단어 리스트 <span>→</span></button></aside>
  </div>
  <div class="row wsfoot">${seen.size >= n ? `<span class="note">${n}개 단어를 모두 봤어요.</span><button class="btn ghost sm" id="wsdone">단어 공부 끝 →</button>` : `<span class="note">${seen.size} / ${n} 단어를 봤어요. 모두 보면 다음 단계로 넘어가요.</span>`}</div>`;
}
F.study = () => {
  let bk = A(D.book);
  if (!bk) return;
  let n = bk.vocab.length, to = (j) => { D.ws = j; P().then(() => { x6Say(); }); };
  v(`#sback`).onclick = () => N(`book`);
  v(`#wsprev`).onclick = () => to(Math.max(0, D.ws - 1));
  v(`#wsnext`).onclick = () => to(Math.min(n - 1, D.ws + 1));
  y(`[data-wsi]`).forEach((el) => (el.onclick = () => to(+el.dataset.wsi)));
  v(`#wsall`).onclick = () => {
    let m = x6Modal(`<div class="infobox" aria-labelledby="wlt"><div class="infohd"><h2 id="wlt">전체 단어 리스트 <small>${n}개</small></h2><button class="infox" data-close aria-label="닫기">×</button></div>
     <div class="wlall">${bk.vocab.map((vw, j) => `<div><button class="sayb" data-say="${j}" aria-label="${b(vw.word)} 듣기">${x}</button><b class="en">${b(vw.word)}</b><span>${b(vw.meaning_ko)}</span></div>`).join(``)}</div>
     <div class="infoft"><button class="btn graybtn" data-close>닫기</button></div></div>`, `infowrap`);
    m.o.querySelectorAll(`[data-say]`).forEach((el) => (el.onclick = () => K(bk.vocab[+el.dataset.say].word, 0.8)));
    m.o.querySelector(`.infox`).focus();
  };
  let donePop = () => {
    let m = x6Modal(`<div class="introbox" role="document" aria-labelledby="wsfint"><span class="introno">STEP ${String(x6N(`study`)).padStart(2, `0`)} ✓</span><h2 id="wsfint" class="en">Word Study 완료!</h2><p>${n}개 단어를 모두 봤어요.<br>이제 ${x6N(`eye`)}단계 눈으로 읽기를 해요.</p><div class="row" style="justify-content:center;gap:10px;flex-wrap:wrap"><button class="btn acc" id="wsfgo">${x6N(`eye`)}단계 눈으로 읽기 →</button><button class="btn ghost" data-close>단어 더 보기</button></div></div>`, `wsfin`);
    m.o.querySelector(`#wsfgo`).onclick = () => { m.close(); L(bk, `study`); x5Go(`eye`); };
    m.o.querySelector(`#wsfgo`).focus();
  };
  v(`#wsdone`) && (v(`#wsdone`).onclick = donePop);
  D.wsPop === bk.id && ((D.wsPop = null), setTimeout(() => D.view === `study` && !document.querySelector(`.intro`) && donePop(), 900));
};
document.addEventListener(`keydown`, (ev) => {
  if (D.view !== `study` || D.intro || document.querySelector(`.intro`) || ev.target.matches(`input,textarea,select`)) return;
  ev.key === `ArrowRight` && v(`#wsnext`)?.click(); ev.key === `ArrowLeft` && v(`#wsprev`)?.click();
});
/* ---- 3단계 단어 매칭 ---- */
var x5Mix = (a0) => { let r = [...a0]; for (let i = r.length - 1; i > 0; i--) { let j0 = Math.floor(Math.random() * (i + 1)); [r[i], r[j0]] = [r[j0], r[i]]; } return r; };
function x5Sets(bk) {
  let n = bk.level <= 2 ? 4 : bk.level <= 4 ? 5 : 6, sets = [];
  for (let i = 0; i < bk.vocab.length; i += n) sets.push(bk.vocab.slice(i, i + n));
  sets.length > 1 && sets[sets.length - 1].length < 3 && sets[sets.length - 2].push(...sets.pop());
  return sets;
}
function x5WmNew(bk, set, miss) { let ss = x5Sets(bk); return { id: bk.id, set, sets: ss.length, order: x5Mix(ss[set].map((_s, i) => i)), sel: null, done: [], miss, total: bk.vocab.length }; }
function x5Word() {
  let bk = A(D.book);
  if (!bk) return `<div class="empty">책을 찾지 못했어요.</div>`;
  (!D.wm || D.wm.id !== bk.id) && (D.wm = x5WmNew(bk, 0, 0));
  let W = D.wm, ws = x5Sets(bk)[W.set], fin = W.done.length === ws.length, last = W.set === W.sets - 1;
  return `${x5Stepper(bk, `word`)}<button class="btn ghost sm" id="wback">← 책 첫 화면</button>
  <div class="wmwrap"><div class="pghead" style="margin:12px 0 6px"><div><p class="note" style="margin:0">${x6N(`word`)}단계 · 단어 매칭 <span class="en">Word Match</span></p><h2 class="en">${b(bk.title)}</h2></div>
   <p class="note" id="wstat" style="margin:0">세트 ${W.set + 1} / ${W.sets} · 맞힌 단어 ${W.done.length} / ${ws.length} · 틀린 횟수 ${W.miss}</p></div>
  <p class="note">왼쪽 영어 단어를 누르면 소리가 나와요. 그다음 오른쪽에서 알맞은 뜻을 눌러 퍼즐을 맞춰요.</p>
  <div class="wm" role="group" aria-label="단어 매칭">
   <div class="wcol">${ws.map((x, i) => `<button class="wl en ${W.done.includes(i) ? `ok` : ``} ${W.sel === i ? `sel` : ``}" data-wl="${i}" ${W.done.includes(i) ? `disabled` : ``} aria-pressed="${W.sel === i}">${b(x.word)}</button>`).join(``)}</div>
   <div class="wcol">${W.order.map((i) => `<button class="wr ${W.done.includes(i) ? `ok` : ``}" data-wr="${i}" ${W.done.includes(i) ? `disabled` : ``}>${b(ws[i].meaning_ko)}</button>`).join(``)}</div>
  </div>
  <div class="row" style="margin-top:16px">${fin ? `<button class="btn acc" id="wnext">${last ? `단어 매칭 끝 → ${x6N(`quiz`)}단계 퀴즈` : `다음 세트 →`}</button>` : ``}<button class="btn ghost sm" id="wre">이 세트 다시 하기</button></div></div>`;
}
F.word = () => {
  let bk = A(D.book);
  if (!bk) return;
  let W = D.wm, ws = x5Sets(bk)[W.set];
  v(`#wback`).onclick = () => N(`book`);
  y(`[data-wl]`).forEach((el) => (el.onclick = () => { let i = +el.dataset.wl; W.sel = i; K(ws[i].word, 0.85); P().then(() => v(`[data-wl="${i}"]`)?.focus()); }));
  y(`[data-wr]`).forEach((el) => (el.onclick = () => {
    let jx = +el.dataset.wr;
    if (W.sel == null) { C(`먼저 왼쪽 영어 단어를 골라요.`); v(`[data-wl]:not([disabled])`)?.focus(); return; }
    if (jx === W.sel || ws[jx].meaning_ko === ws[W.sel].meaning_ko) {
      W.done.push(W.sel); W.sel = null;
      P().then(() => {
        W.done.length === ws.length ? (W.set === W.sets - 1 ? (L(bk, `word`, { word: { miss: W.miss, total: W.total, at: Date.now() } }), setTimeout(() => D.view === `word` && stepDone(bk, `word`, `단어 ${W.total}개를 모두 맞혔어요.${W.miss ? ` (틀린 횟수 ${W.miss}번)` : ` 한 번도 틀리지 않았어요!`}`, `결과 보기`), 500)) : (C(`이 세트를 다 맞혔어요!`), v(`#wnext`)?.focus())) : v(`[data-wl]:not([disabled])`)?.focus();
      });
    } else {
      W.miss++; el.classList.remove(`bad`); void el.offsetWidth; el.classList.add(`bad`);
      let n0 = v(`#wstat`); n0 && (n0.textContent = n0.textContent.replace(/틀린 횟수 \d+/, `틀린 횟수 ${W.miss}`));
    }
  }));
  v(`#wre`).onclick = () => { D.wm = x5WmNew(bk, W.set, W.miss); P(); };
  v(`#wnext`) && (v(`#wnext`).onclick = () => {
    if (W.set < W.sets - 1) { D.wm = x5WmNew(bk, W.set + 1, W.miss); P().then(() => v(`[data-wl]`)?.focus()); return; }
    L(bk, `word`, { word: { miss: W.miss, total: W.total, at: Date.now() } }); stepDone(bk, `word`, `단어 ${W.total}개를 모두 맞혔어요.`, `결과 보기`);
  });
};
/* ---- 6단계 온라인 북리포트: 빈칸 정리 틀(Skill) + 단어 정리 + 요약 ---- */
var X5REP = {
  fic: { skill: `Story Map`, ko: `이야기 지도`, tip: `이야기는 누가(등장인물), 언제·어디서(배경), 어떤 문제가 생겨서, 어떻게 해결되었는지로 정리할 수 있어요.`, s: [`Characters`, `Setting`, `Problem`, `Solution`], sk: [`등장인물`, `배경`, `문제`, `해결`] },
  non: { skill: `Main Idea & Details`, ko: `주제와 세부 내용`, tip: `정보책은 큰 주제(Main Idea) 하나와, 그 주제를 설명하는 사실(Details) 여러 개로 이루어져 있어요.`, s: [`Topic`, `Fact 1`, `Fact 2`, `Fact 3`], sk: [`주제`, `사실 1`, `사실 2`, `사실 3`] },
},
  X6STOP = new Set(`that this with have from they them their there were what when where which while about after before because could would should these those then than into onto very just also some many much more most other only over under again every each said says like went came come going make made take took have has had been being does did done your yours here such even still back away down know knew think thought want wanted felt feel look looked looks something someone everyone things thing time times people`.split(` `));
function x5Parts(bk) {
  let non = bk.genre === `nonfiction`, An = bk.answer;
  return { non, auto: !An, starts: ee[non ? `non` : `fic`],
    sv: An ? An.slice(0, 4) : non ? [bk.title, ``, ``, ``] : [te(bk), ``, ``, ``],
    sum: An ? An.slice(4) : [``, ne(bk.pages[0]), ``, re(bk.pages[bk.pages.length - 1]), ``] };
}
function x6Cloze(bk) { // 예시 답안 문장에서 핵심 단어 하나씩을 빈칸으로
  if (bk._cz) return bk._cz;
  let Pt = x5Parts(bk), voc = new Set(bk.vocab.map((x) => x.word.toLowerCase())), used = new Set(), items = [];
  Pt.sv.forEach((t0, i) => {
    t0 = String(t0 || ``).trim();
    if (!t0) return items.push({ i, text: ``, ans: `` });
    let toks = [...t0.matchAll(/[A-Za-z][A-Za-z'-]*/g)].map((m0) => ({ w: m0[0], at: m0.index })),
      score = (x) => (voc.has(x.w.toLowerCase()) ? 100 : 0) + (X6STOP.has(x.w.toLowerCase()) ? -50 : 0) + Math.min(x.w.length, 12) + (/^[A-Z]/.test(x.w) && x.at > 0 ? 3 : 0),
      c = toks.filter((x) => x.w.length >= 3 && !used.has(x.w.toLowerCase())).sort((p0, q0) => score(q0) - score(p0))[0];
    if (!c) return items.push({ i, text: t0, ans: `` });
    used.add(c.w.toLowerCase());
    items.push({ i, text: t0, ans: c.w, pre: t0.slice(0, c.at), post: t0.slice(c.at + c.w.length) });
  });
  let bank = items.filter((x) => x.ans).map((x) => x.ans);
  bank.sort((p0, q0) => (o(bk.id + p0) % 97) - (o(bk.id + q0) % 97));
  return (bk._cz = { items, bank, non: Pt.non });
}
/* ---- 북리포트: 책마다 정리 틀 모양이 달라요 (이야기 구조, 문제와 해결, 사건의 순서, 결론, 주제와 세부 내용, 글의 목적) ---- */
var X7F = {
  structure: { skill: `Story Structure`, ko: `이야기 구조`, tip: `이야기는 등장인물, 배경, 문제, 해결로 짜여 있어요.`, lay: `table` },
  problem: { skill: `Problem Solving`, ko: `문제와 해결`, tip: `이야기 속 인물이 어떤 문제를 만났고, 어떻게 해결했는지 찾아요.`, lay: `flow` },
  sequence: { skill: `Sequence of Events`, ko: `사건의 순서`, tip: `이야기에서 일어난 일을 순서대로 떠올려요.`, lay: `flow` },
  conclusion: { skill: `Conclusion`, ko: `결론`, tip: `여러 내용(Details)을 모아서 글이 말하려는 결론을 찾아요.`, lay: `tree` },
  mainidea: { skill: `Main Idea and Details`, ko: `주제와 세부 내용`, tip: `정보책은 큰 주제(Main Idea) 하나와 그 주제를 설명하는 세부 내용(Details)으로 이루어져 있어요.`, lay: `tree` },
  purpose: { skill: `Purpose`, ko: `글의 목적`, tip: `글쓴이가 왜 이 글을 썼는지(목적), 그리고 그 목적을 보여 주는 내용을 찾아요.`, lay: `tree` },
},
  X7STOP = new Set(`the and was his her for are not but you she had has can all its out get got one two did him our who why how yes let put saw see say too new way may use also`.split(` `));
var x6Same = (a0, b0) => String(a0 || ``).trim().toLowerCase().replace(/[^a-z']/g, ``) === String(b0 || ``).trim().toLowerCase().replace(/[^a-z']/g, ``);
function x7Org(bk) {
  if (bk._org) return bk._org;
  let An = bk.answer || [], non = bk.genre === `nonfiction`,
    types = non ? [`mainidea`, `purpose`, `conclusion`] : [`structure`, `problem`, `sequence`, `conclusion`],
    type = types[o(bk.id + `#org`) % types.length],
    voc = new Set(bk.vocab.map((x) => x.word.toLowerCase())), used = new Set(), K = 0, blanks = [],
    wc = (s) => (String(s || ``).match(/[A-Za-z']+/g) || []).length,
    cap = (s) => { s = String(s || ``).trim(); return s ? s[0].toUpperCase() + s.slice(1) + (/[.!?]["”’]?$/.test(s) ? `` : `.`) : ``; },
    nbOf = (s) => (wc(s) >= (bk.level >= 4 ? 12 : 8) ? 2 : 1),
    box = (label, ko, text, nb = 1) => {
      text = String(text || ``).trim();
      let segs = [{ t: text }];
      if (nb > 0 && text) {
        let toks = [...text.matchAll(/[A-Za-z][A-Za-z'-]*[A-Za-z]|[A-Za-z]/g)].map((m0) => ({ w: m0[0], at: m0.index })),
          score = (x) => { let lw = x.w.toLowerCase(); return (voc.has(lw) ? 100 : 0) + (X6STOP.has(lw) || X7STOP.has(lw) ? -60 : 0) + Math.min(x.w.length, 12) + (/^[A-Z]/.test(x.w) && x.at > 0 ? 3 : 0); },
          pick = toks.filter((x) => x.w.length >= 3 && !/'s$/i.test(x.w) && !used.has(x.w.toLowerCase())).sort((p0, q0) => score(q0) - score(p0)).slice(0, nb).sort((p0, q0) => p0.at - q0.at);
        if (pick.length) {
          segs = []; let at = 0;
          pick.forEach((x) => {
            used.add(x.w.toLowerCase());
            let bl = { k: K++, a: x.w };
            blanks.push(bl), segs.push({ t: text.slice(at, x.at) }, bl), (at = x.at + x.w.length);
          });
          segs.push({ t: text.slice(at) });
        }
      }
      return { label, ko, segs };
    },
    org = { type, lay: X7F[type].lay, rows: [], details: [], head: null, concl: null };
  if (type === `structure`)
    org.rows = [box(`Characters`, `등장인물`, An[0], 0), box(`Setting`, `배경`, cap(An[1]), 0), box(`Problem`, `문제`, An[2]), box(`Solution`, `해결`, An[3], nbOf(An[3]))];
  else if (type === `problem`)
    org.rows = [box(`Problem`, `문제`, An[2], nbOf(An[2])), box(`Solution`, `해결`, An[3], nbOf(An[3]))];
  else if (type === `sequence`) {
    if (bk.level <= 2) {
      let ss = Ke(bk).filter((s0) => wc(s0) >= 3), n = Math.min(5, ss.length),
        pk = Array.from({ length: n }, (_s, i) => ss[Math.round((i * (ss.length - 1)) / Math.max(1, n - 1))]);
      org.rows = pk.map((s0, i) => box(``, ``, s0, i % 2 ? 1 : 0));
      blanks.length < 2 && org.rows.forEach((r, i) => { blanks.length < 2 && !r.segs.some((s0) => s0.k != null) && (org.rows[i] = box(``, ``, pk[i], 1)); });
    } else org.rows = [box(`First`, `처음`, cap(An[5])), box(`Next`, `다음`, cap(An[6])), box(`Last`, `마지막`, cap(An[7]))];
  } else if (type === `conclusion`) {
    org.details = non
      ? [1, 2, 3].map((i) => box(`Detail`, ``, An[i]))
      : [5, 6, 7].map((i) => box(`Detail`, ``, cap(An[i])));
    org.concl = box(`Conclusion`, `결론`, non ? cap(An[5]) : cap(`I think the story was ${An[8] || `good`}`));
  } else if (type === `mainidea`) {
    org.head = box(`Main Idea`, `주제`, `This book is about ${String(An[0] || bk.title).trim()}.`);
    org.details = [1, 2, 3].map((i) => box(`Detail ${i}`, ``, An[i]));
  } else {
    org.head = box(`Purpose`, `목적`, `To inform about ${String(An[0] || bk.title).trim()}`, 0);
    org.details = [...[1, 2, 3].map((i) => box(`Detail`, ``, An[i])), box(`Detail`, ``, cap(An[7]))];
  }
  org.blanks = blanks;
  org.bank = blanks.map((x) => x.a).sort((p0, q0) => (o(bk.id + p0) % 97) - (o(bk.id + q0) % 97));
  return (bk._org = org);
}
function x5Draft(bk) {
  let r = E.books[bk.id]?.report || {}, same = r.form === x7Org(bk).type;
  return { id: bk.id, cz: same ? { ...(r.cz || {}) } : {}, czChecked: same && !!r.czChecked };
}
function x5Rep() {
  let bk = A(D.book);
  if (!bk) return `<div class="empty">책을 찾지 못했어요.</div>`;
  (!D.rep || D.rep.id !== bk.id) && (D.rep = x5Draft(bk));
  let R = D.rep, G7 = x7Org(bk), Kd = X7F[G7.type], st = I(bk.id),
    inUse = new Set(Object.values(R.cz).map((x) => String(x).toLowerCase())),
    sg = (bx) => bx.segs.map((s0) => {
      if (s0.k == null) return `<span class="en">${b(s0.t)}</span>`;
      let val = R.cz[s0.k] || ``, ok = R.czChecked && x6Same(val, s0.a);
      return `<input class="cz en ${R.czChecked ? (ok ? `ok` : `no`) : ``}" data-cz="${s0.k}" value="${b(val)}" size="${Math.max(5, s0.a.length + 1)}" aria-label="${b(bx.label || Kd.skill)} 빈칸" autocomplete="off" autocapitalize="off" spellcheck="false">${R.czChecked && !ok ? `<span class="czans">정답: <span class="en">${b(s0.a)}</span></span>` : ``}`;
    }).join(``),
    tag = (bx) => (bx.label ? `<b class="otag"><span class="en">${b(bx.label)}</span>${bx.ko ? ` <small>${bx.ko}</small>` : ``}</b>` : ``),
    body = G7.lay === `table`
      ? `<div class="org otbl">${G7.rows.map((r) => `<div class="oth">${tag(r)}</div><div class="otd">${sg(r)}</div>`).join(``)}</div>`
      : G7.lay === `flow`
        ? `<div class="org oflow ${G7.type}">${G7.rows.map((r) => `<div class="obox">${tag(r)}<p>${sg(r)}</p></div>`).join(`<div class="oarr" aria-hidden="true"></div>`)}</div>`
        : `<div class="org otree">${G7.head ? `<div class="ohead">${tag(G7.head)}<p>${sg(G7.head)}</p></div>` : ``}<div class="obr">${G7.details.map((r, i) => `<div class="odet">${tag(G7.type === `mainidea` ? r : { ...r, label: `${r.label}${G7.details.length > 1 && r.label === `Detail` ? ` ${i + 1}` : ``}` })}<p>${sg(r)}</p></div>`).join(``)}</div>${G7.concl ? `<div class="oconc">${tag(G7.concl)}<p>${sg(G7.concl)}</p></div>` : ``}</div>`,
    nOk = G7.blanks.filter((x) => x6Same(R.cz[x.k], x.a)).length;
  return `${x5Stepper(bk, `report`)}<button class="btn ghost sm" id="rback">← 책 첫 화면</button>
  <div class="pghead" style="margin:12px 0 10px"><div><p class="note" style="margin:0">${x6N(`report`)}단계 · 북리포트 <span class="en">Book Report</span>${st.report ? ` · ✓ 완료` : ``}</p><h2 class="en">${b(bk.title)}</h2></div></div>
  <div class="rep">
   <aside class="skill"><div class="arch"><span>✿</span><b class="en">Skill</b></div><p class="skname en">★ ${Kd.skill} ★</p><p class="sktip">${Kd.ko}<br>${Kd.tip}</p><p class="en skhow">Write the correct answer in the box.</p><p class="note" style="color:inherit;opacity:.85">단어 상자의 단어를 누르거나 직접 써서 빈칸을 채운 뒤 Answer를 눌러요.</p></aside>
   <div class="repmain">
    <section class="mmsec"><div class="bank" aria-label="단어 상자">${G7.bank.map((x) => `<button class="bankw en ${inUse.has(x.toLowerCase()) ? `used` : ``}" data-bank="${b(x)}">${b(x)}</button>`).join(``)}</div>
     ${body}
     <div class="row czrow"><button class="btn czbtn" id="czcheck">➜ Answer</button>${R.czChecked ? `<span class="note">${nOk} / ${G7.blanks.length} 맞았어요. 틀린 칸은 고쳐서 다시 눌러요.</span>` : `<span class="note">빈칸을 채우고 Answer를 눌러 확인해요.</span>`}</div></section>
    ${st.report ? `<div class="row"><span class="note">✓ 북리포트를 끝냈어요. 틀린 칸은 고쳐서 다시 확인해도 돼요.</span><button class="btn ghost sm" id="rdone">책 첫 화면으로</button></div>` : ``}
   </div></div>`;
}
var x5T = null;
function x5Save(bk, now) {
  clearTimeout(x5T);
  let f0 = () => { let R = D.rep; if (!R || R.id !== bk.id) return; j(bk.id, { title: bk.title, level: bk.level, report: { form: x7Org(bk).type, cz: R.cz, czChecked: R.czChecked, s: [], at: Date.now() } }); };
  now ? f0() : (x5T = setTimeout(f0, 600));
}
function x5Fill(l, bk, fill) { // 학생이 쓴 내용을 채운 A4 북리포트
  let html = d(l, bk, b), fv = (t0) => (t0 ? `<span class="ans">${b(t0)}</span>` : ``), dv = document.createElement(`div`);
  dv.innerHTML = html;
  let q0 = (s0) => dv.querySelector(s0);
  fill.name && (q0(`.fld span`).textContent = `Name 이름: ${fill.name}`);
  q0(`.rtitle .rline`).innerHTML = fv(bk.title);
  let rows = [...dv.querySelectorAll(`.wtab tbody tr`)], half = rows.length, ws = fill.words || [];
  rows.forEach((tr, i) => { let td = tr.children, a0 = ws[i] || [], c0 = ws[i + half] || []; td[1].innerHTML = fv(a0[0]); td[2].innerHTML = fv(a0[1]); td[4].innerHTML = fv(c0[0]); td[5].innerHTML = fv(c0[1]); });
  dv.querySelectorAll(`.sbox`).forEach((bx, i) => bx.insertAdjacentHTML(`beforeend`, `<p class="en">${fv(fill.s?.[i])}</p>`));
  q0(`.sum`).innerHTML = ee[bk.genre === `nonfiction` ? `non` : `fic`].map((s0, i) => `<p>${b(s0)} ${fill.sum?.[i] ? fv(fill.sum[i]) : u(60)}</p>`).join(``);
  return dv.innerHTML;
}
function x5Pdf(bk, r, btn) {
  savePdf(x5Fill(O(bk.level), bk, { words: (r.words || []).filter((x) => x[0] || x[1]), s: r.s || [], sum: r.sum || [], name: r.name || (E.role === `student` ? E.profile?.name : ``) }), `내 북리포트 ${bk.title}`, btn);
}
/* 북리포트 Answer 확인 = 학습 순서 끝 */
function x5AllDone(bk, ok, n) {
  let st = I(bk.id), left = de.filter(([k]) => !st[k]).map(([k, t]) => t);
  let m = x6Modal(`<div class="introbox" role="document" aria-labelledby="adt"><span class="introno">STEP ${String(x6N(`report`)).padStart(2, `0`)} ✓</span><h2 id="adt">${left.length ? `<span class="en">Book Report</span> 완료!` : `<span class="en">Book Report</span> 완료! 🎉`}</h2>${left.length ? `<p>아직 안 한 단계: <b>${left.join(`, `)}</b></p>` : `<p>1~6단계를 모두 끝냈어요!</p>`}<p>${ok === n ? `빈칸 ${n}개를 모두 맞혔어요.` : `빈칸 ${n}개 중 ${ok}개를 맞혔어요.<br>틀린 칸은 정답을 보고 고쳐 봐요.`}</p><p class="en">${b(bk.title)}</p><div class="row" style="justify-content:center;gap:10px;flex-wrap:wrap"><button class="btn" id="adlib">${left.length ? `남은 단계 하러 가기 →` : `다른 책 고르기 →`}</button><button class="btn ghost" data-close>정답 다시 보기</button></div></div>`, `alfin`);
  m.o.querySelector(`#adlib`).onclick = () => { m.o.remove(); left.length ? x5Go(de.find(([k]) => !st[k])[0]) : N(`lib`); };
  m.o.querySelector(`#adlib`).focus();
}
F.report = () => {
  let bk = A(D.book);
  if (!bk) return;
  let R = D.rep, G7 = x7Org(bk), lastCz = null;
  v(`#rback`).onclick = () => { x5Save(bk, !0); N(`book`); };
  v(`#rdone`) && (v(`#rdone`).onclick = () => N(`book`));
  y(`[data-cz]`).forEach((el) => {
    el.onfocus = () => (lastCz = +el.dataset.cz);
    el.oninput = () => { R.cz[+el.dataset.cz] = el.value; el.classList.remove(`ok`, `no`); x5Save(bk); };
  });
  y(`[data-bank]`).forEach((el) => (el.onclick = () => {
    let empty = G7.blanks.filter((x) => !String(R.cz[x.k] || ``).trim()).map((x) => x.k),
      tgt = lastCz != null && !String(R.cz[lastCz] || ``).trim() ? lastCz : empty[0];
    if (tgt == null) { C(`빈칸이 모두 찼어요. 바꾸려면 칸을 지우고 다시 눌러요.`); return; }
    R.cz[tgt] = el.dataset.bank; x5Save(bk, !0);
    P().then(() => { let nx = G7.blanks.find((x) => !String(R.cz[x.k] || ``).trim()); (nx ? v(`[data-cz="${nx.k}"]`) : v(`#czcheck`))?.focus(); });
  }));
  v(`#czcheck`).onclick = () => {
    let need = G7.blanks, miss = need.filter((x) => !String(R.cz[x.k] || ``).trim());
    if (miss.length) { C(`빈칸 ${miss.length}개를 먼저 채워 주세요.`); v(`[data-cz="${miss[0].k}"]`)?.focus(); return; }
    R.czChecked = !0; x5Save(bk, !0);
    let ok = need.filter((x) => x6Same(R.cz[x.k], x.a)).length, first = !I(bk.id).report;
    L(bk, `report`);
    P().then(() => {
      v(`#czcheck`)?.focus();
      first ? x5AllDone(bk, ok, need.length) : C(ok === need.length ? `모두 맞았어요! 멋져요.` : `${need.length}개 중 ${ok}개 맞았어요. 정답을 보고 고쳐 봐요.`);
    });
  };
};

(F.student = () => {
  v(`#sback`).onclick = () => N(`students`);
  let e = h().find((e) => e.id === D.sid);
  e &&
    y(`[data-rp]`).forEach(
      (el) =>
        (el.onclick = async () => {
          let id = el.dataset.rp,
            r0 = p.get(_(e.id), {}).books?.[id]?.report;
          await k(S(id));
          let bk = A(id);
          bk && r0 && x5Pdf(bk, { ...r0, name: e.name }, el);
        }),
    );
  e &&
    ((v(`#ef`).onsubmit = (t) => {
      t.preventDefault();
      let n = v(`#ep`).value.trim(),
        r = v(`#emsg`);
      n && !/^\d{4}$/.test(n)
        ? (r.textContent = `숫자는 4자리로 적어 주세요.`)
        : (tt(
            e.id,
            n ? { level: +v(`#el`).value, pin: n } : { level: +v(`#el`).value },
          ),
          (r.textContent = `저장했어요.`),
          (v(`#ep`).value = ``));
    }),
    (v(`#sdel`).onclick = () => {
      let bt = v(`#sdel`);
      if (!bt.dataset.sure) {
        (bt.dataset.sure = `1`),
          (bt.textContent = `한 번 더 누르면 지워져요`),
          bt.classList.add(`danger`),
          (v(`#emsg`).textContent = `${e.name} 학생의 기록을 이 기기에서 지워요. 되돌릴 수 없어요.`),
          setTimeout(() => {
            bt.isConnected &&
              (delete bt.dataset.sure,
              (bt.textContent = `학생 지우기`),
              bt.classList.remove(`danger`),
              (v(`#emsg`).textContent = ``));
          }, 5e3);
        return;
      }
      g(h().filter((t) => t.id !== e.id)), p.del(_(e.id)), N(`students`);
    }));
}),
  _e().catch(() => {
    v(`#app`).innerHTML =
      `<div class="wrap"><div class="empty">책 목록을 불러오지 못했어요. 새로고침해 주세요.</div></div>`;
  });
/* 위쪽 "영어 원서 읽기" 줄: 평소에는 접어 두고 메뉴 버튼으로 펼친다 */
(() => {
  let h = document.querySelector(`header.top`);
  if (!h) return;
  let row = document.createElement(`div`), bt = document.createElement(`button`);
  row.className = `wrap barrow`; bt.id = `barbtn`; bt.type = `button`; bt.className = `barbtn`;
  let set = (open) => { document.body.classList.toggle(`barshut`, !open); bt.setAttribute(`aria-expanded`, String(open)); bt.textContent = open ? `▴ 메뉴 접기` : `☰ 메뉴`; };
  set(!1); row.append(bt); h.append(row);
  bt.onclick = () => set(document.body.classList.contains(`barshut`));
  h.addEventListener(`click`, (ev) => { ev.target.closest(`#nav button, #who button`) && setTimeout(() => set(!1), 0); }, !0);
  document.addEventListener(`keydown`, (ev) => { ev.key === `Escape` && !document.body.classList.contains(`barshut`) && !document.querySelector(`.intro`) && (set(!1), bt.focus()); });
})();

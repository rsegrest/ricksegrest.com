/* Shared behaviour for all comps: gallery filtering (same rules as the live HomePage.tsx),
   hover-to-play image-to-video clips, torn paper edges, paper-cut placeholder art, icons. */
(function () {
  const A = "assets/";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- icons (simple, drawn like cut card) ---------- */
  const ICON = {
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/></svg>',
  };

  /* ---------- paper-cut placeholder art (layered card shapes) ---------- */
  // palette as literals: these are illustrations, drawn the same in every comp
  const P = { cream: "#efe5d0", deep: "#e2d4b8", teal: "#4e8483", tealD: "#2f5452", tealL: "#79a8a5", rust: "#a4553c", rustL: "#c9785a", char: "#3b3a3a", mus: "#c99a3e" };
  const sh = 'filter="url(#ps)"';
  const defs = '<defs><filter id="ps" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="2.4" flood-color="#1e1914" flood-opacity=".35"/></filter></defs>';
  const ART = {
    joust: { bg: P.tealD, svg: `<path ${sh} fill="${P.rust}" d="M0 150 L60 140 L120 152 L200 138 L260 150 L320 142 L320 180 L0 180Z"/><path ${sh} fill="${P.char}" d="M70 122h180v12H70z"/><path ${sh} fill="${P.cream}" d="M118 108c10-24 34-30 52-22 8-14 26-18 34-10-10 2-16 8-18 16 12 4 18 16 14 26l-14-6-6 14h-12l2-12c-16 4-34 0-52-6z"/><path ${sh} fill="${P.mus}" d="M182 62c8-6 18-6 22 2l-4 22-18-2z"/><path ${sh} fill="${P.cream}" d="M150 92 C120 60 96 58 76 70 C100 74 116 86 128 104z"/><path ${sh} fill="${P.char}" d="M196 70l78-26 2 6-76 28z"/>` },
    asteroids: { bg: P.char, svg: `<polygon ${sh} fill="${P.cream}" points="70,40 110,30 128,62 104,92 66,84 52,58"/><polygon ${sh} fill="${P.tealL}" points="220,96 252,88 268,114 250,138 220,132 208,112"/><polygon ${sh} fill="${P.deep}" points="236,30 254,26 262,42 248,54 232,48"/><polygon ${sh} fill="${P.rustL}" points="150,122 176,110 184,132 162,148"/><polygon ${sh} fill="${P.mus}" points="160,70 182,104 160,96 138,104"/>` },
    system77: { bg: P.rust, svg: `<rect ${sh} x="86" y="96" width="148" height="56" rx="6" fill="${P.char}"/><rect ${sh} x="96" y="104" width="128" height="10" fill="${P.mus}"/><rect ${sh} x="96" y="118" width="128" height="10" fill="${P.rustL}"/><rect ${sh} x="96" y="132" width="128" height="10" fill="${P.tealL}"/><rect ${sh} x="146" y="40" width="12" height="62" rx="4" fill="${P.char}"/><circle ${sh} cx="152" cy="40" r="15" fill="${P.cream}"/><circle ${sh} cx="208" cy="80" r="9" fill="${P.cream}"/>` },
    vector: { bg: P.teal, svg: `<g stroke="${P.tealD}" stroke-width="2" opacity=".5">${[...Array(9)].map((_, i) => `<path d="M${40 + i * 30} 20V160"/>`).join("")}${[...Array(5)].map((_, i) => `<path d="M30 ${30 + i * 30}H290"/>`).join("")}</g><path ${sh} fill="${P.cream}" d="M70 140 L196 62 L190 52 L224 48 L210 80 L204 70 L78 148Z"/><path ${sh} fill="${P.rust}" d="M70 140 L230 140 L230 130 L258 140 L230 150 L230 142 L70 144Z"/><circle ${sh} cx="70" cy="142" r="9" fill="${P.mus}"/>` },
    tween: { bg: P.cream, svg: `<path ${sh} d="M40 150 C150 150 170 34 280 34" fill="none" stroke="${P.teal}" stroke-width="14" stroke-linecap="round"/><circle ${sh} cx="40" cy="150" r="12" fill="${P.char}"/><circle ${sh} cx="200" cy="66" r="18" fill="${P.rust}"/><circle cx="168" cy="86" r="11" fill="${P.rustL}" opacity=".55"/><circle cx="144" cy="104" r="7" fill="${P.rustL}" opacity=".35"/>` },
    pomodoro: { bg: P.tealL, svg: `<circle ${sh} cx="160" cy="100" r="56" fill="${P.rust}"/><path ${sh} fill="${P.tealD}" d="M160 46c-6-10-20-12-28-6 10 2 16 6 18 12-12-2-22 2-26 10 12-2 22 0 30 4 6-6 16-8 28-6-4-8-12-12-22-12z"/><circle cx="160" cy="104" r="34" fill="${P.cream}"/><path d="M160 104V82M160 104l16 10" stroke="${P.char}" stroke-width="6" stroke-linecap="round"/>` },
  };
  function artSVG(key) {
    const a = ART[key];
    return `<svg class="pp-art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" style="background:${a.bg}">${defs}${a.svg}</svg>`;
  }

  /* media block: still image (+ clip on hover) or paper-cut placeholder */
  function media(p) {
    if (p.img) return `<div class="pp-media" ${p.clip ? `data-clip="${A}clip/${p.clip}.mp4"` : ""}><img src="${A}img/${p.img}.jpg" alt="">${p.clip ? `<span class="pp-moves" title="Moves on hover">${ICON.play}</span>` : ""}</div>`;
    return `<div class="pp-media pp-placeholder">${artSVG(p.art)}<span class="pp-note">placeholder art</span></div>`;
  }

  /* ---------- torn edges ---------- */
  // seeded so the same element tears the same way on every load
  function rng(seed) { let s = seed % 2147483647 || 1; return () => (s = (s * 48271) % 2147483647) / 2147483647; }
  function tear(el) {
    const sides = (el.dataset.torn || "top").split(" ");
    const amp = parseFloat(el.dataset.amp || "10"); // px
    const r = rng([...(el.id || el.className || "x")].reduce((a, c) => a + c.charCodeAt(0) * 7, 13));
    const steps = 46, pts = [];
    const H = el.offsetHeight || 100;
    const a = Math.min(amp / H * 100, 20);
    const edge = (y0, dir) => { const out = []; for (let i = 0; i <= steps; i++) { const x = (i / steps) * 100; out.push([x, y0 + dir * r() * a]); } return out; };
    const top = sides.includes("top") ? edge(0, 1) : [[0, 0], [100, 0]];
    const bot = sides.includes("bottom") ? edge(100, -1).reverse() : [[100, 100], [0, 100]];
    pts.push(...top, ...bot);
    el.style.clipPath = `polygon(${pts.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join(",")})`;
  }
  function tearAll() { document.querySelectorAll("[data-torn]").forEach(tear); }

  /* ---------- hover clips ---------- */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function wireClips(root) {
    if (reduce) return;
    root.querySelectorAll("[data-clip]").forEach((m) => {
      const host = m.closest(".pp-card") || m;
      let v;
      host.addEventListener("mouseenter", () => {
        if (!v) { v = document.createElement("video"); v.src = m.dataset.clip; v.muted = true; v.loop = true; v.playsInline = true; v.className = "pp-clip"; m.appendChild(v); }
        v.play().then(() => m.classList.add("playing")).catch(() => {});
      });
      host.addEventListener("mouseleave", () => { if (v) { v.pause(); m.classList.remove("playing"); } });
    });
  }

  /* ---------- gallery (same filter/sort rules as the live site) ---------- */
  function gallery(opts) {
    const { grid, search, sorts, cats, tags, count, clear, card, empty, group } = opts;
    const st = { q: "", sort: "date", cat: null, tags: [] };
    const all = window.PROJECTS;
    const catList = [...new Set(all.map((p) => p.cat))].sort();
    const tagCount = new Map(); all.forEach((p) => p.tags.forEach((t) => tagCount.set(t, (tagCount.get(t) || 0) + 1)));
    const tagList = [...tagCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([t]) => t);

    if (cats) cats.innerHTML = catList.map((c) => `<button type="button" class="pp-cat" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
    if (tags) tags.innerHTML = tagList.map((t) => `<button type="button" class="pp-tag" data-tag="${esc(t)}">#${esc(t)}</button>`).join("");
    if (count) count.textContent = `${all.length} projects · ${catList.length} categories`;

    function list() {
      let l = [...all]; const q = st.q.trim().toLowerCase();
      if (q) l = l.filter((p) => [p.title, p.desc, p.cat, ...p.tags].some((s) => s.toLowerCase().includes(q)));
      if (st.cat) l = l.filter((p) => p.cat === st.cat);
      if (st.tags.length) l = l.filter((p) => st.tags.every((t) => p.tags.includes(t)));
      const byDate = (a, b) => b.date.localeCompare(a.date);
      if (st.sort === "date") l.sort(byDate);
      if (st.sort === "title") l.sort((a, b) => a.title.localeCompare(b.title));
      if (st.sort === "category") l.sort((a, b) => a.cat.localeCompare(b.cat) || byDate(a, b));
      l.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
      return l;
    }
    function render() {
      const l = list();
      if (!l.length) grid.innerHTML = empty;
      else if (group) grid.innerHTML = group(l, card);
      else grid.innerHTML = l.map((p, i) => card(p, i)).join("");
      wireClips(grid);
      cats && cats.querySelectorAll("[data-cat]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cat === st.cat));
      tags && tags.querySelectorAll("[data-tag]").forEach((b) => b.setAttribute("aria-pressed", st.tags.includes(b.dataset.tag)));
      sorts && sorts.querySelectorAll("[data-sort]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.sort === st.sort));
      if (clear) clear.hidden = !(st.cat || st.tags.length || st.q);
      grid.querySelectorAll("[data-torn]").forEach(tear);
    }
    search && search.addEventListener("input", (e) => { st.q = e.target.value; render(); });
    sorts && sorts.addEventListener("click", (e) => { const b = e.target.closest("[data-sort]"); if (b) { st.sort = b.dataset.sort; render(); } });
    cats && cats.addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) { st.cat = st.cat === b.dataset.cat ? null : b.dataset.cat; render(); } });
    tags && tags.addEventListener("click", (e) => { const b = e.target.closest("[data-tag]"); if (b) { const t = b.dataset.tag; st.tags = st.tags.includes(t) ? st.tags.filter((x) => x !== t) : [...st.tags, t]; render(); } });
    clear && clear.addEventListener("click", () => { st.q = ""; st.cat = null; st.tags = []; if (search) search.value = ""; render(); });
    render();
    return { render };
  }

  /* comps are previews: keep site links from navigating away, but say where they go */
  function guardLinks() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]"); if (!a) return;
      const h = a.getAttribute("href");
      if (h.startsWith("#") || a.dataset.real !== undefined) return;
      e.preventDefault();
      const t = document.getElementById("pp-toast"); if (!t) return;
      t.textContent = `Links to ${h}`; t.classList.add("show");
      clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("show"), 1600);
    });
  }

  function fmtDate(d) { const [y, m] = d.split("-"); return new Date(+y, +m - 1).toLocaleString("en-US", { month: "short", year: "numeric" }); }

  window.PAPER = { ICON, esc, media, artSVG, tearAll, tear, wireClips, gallery, guardLinks, fmtDate, A };
  addEventListener("load", tearAll);
  addEventListener("resize", () => { clearTimeout(tearAll._t); tearAll._t = setTimeout(tearAll, 150); });
})();

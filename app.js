/* Flora Valenciana · app de estudio para FP de Jardinería */
(() => {
  "use strict";

  // ═════════════ Configuración ═════════════
  const ICO = {
    mixto: '<path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
    foto: '<path d="M3 8a2 2 0 012-2h2l2-2h6l2 2h2a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><circle cx="12" cy="13" r="4"/>',
    cientifico: '<path d="M9 3h6M10 3v6L4 19a1 1 0 001 2h14a1 1 0 001-2l-6-10V3"/><path d="M7 15h10"/>',
    comun: '<path d="M20 12l-8 8-9-9V3h8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    valenciano: '<path d="M21 12a8 8 0 01-11.6 7.1L4 21l1.9-5.4A8 8 0 1121 12z"/><path d="M8 11h8M8 14h5"/>',
    familia: '<path d="M12 21V11M12 11c0-4-3-6-7-6 0 4 3 6 7 6zM12 14c0-3 3-5 7-5 0 3-3 5-7 5z"/>',
    quien: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5M9.5 9a1.7 1.7 0 113 1c-.8.5-1.5 1-1.5 2M11 14h.01"/>',
    rasgos: '<path d="M5 21c0-9 5-15 15-17-1 10-6 16-15 17zM5 21l8-8"/>',
  };
  const MODOS = [
    { id: "mixto", txt: "Mixto", desc: "Un poco de todo, al azar." },
    { id: "foto", txt: "Reconocer por foto", desc: "Mira la foto (puedes ampliarla) y di qué planta es." },
    { id: "cientifico", txt: "Nombre científico", desc: "Del nombre común al latín." },
    { id: "comun", txt: "Nombre común", desc: "Del latín al nombre común." },
    { id: "valenciano", txt: "Valenciano", desc: "Castellano ↔ valenciano." },
    { id: "familia", txt: "Familia botánica", desc: "¿A qué familia pertenece?" },
    { id: "quien", txt: "¿Quién soy?", desc: "Adivina la planta por sus pistas." },
    { id: "rasgos", txt: "Hoja, tipo y origen", desc: "Perenne o caduca, árbol o arbusto, autóctona o no." },
  ];
  const TIPOS = ["Árbol", "Palmera", "Arbusto", "Mata aromática", "Trepadora", "Flor / herbácea", "Gramínea / césped", "Suculenta / cactus", "Acuática / palustre"];
  const TIPO_DESC = {
    "Árbol": "Incluye coníferas, frutales y arbolado urbano", "Palmera": "Palmeras y palmitos", "Arbusto": "Autóctonos y ornamentales",
    "Mata aromática": "Romero, tomillo, lavandas…", "Trepadora": "Enredaderas y sarmentosas", "Flor / herbácea": "Silvestres, vivaces y flor de temporada",
    "Gramínea / césped": "Céspedes y gramíneas ornamentales", "Suculenta / cactus": "Crasas, cactus y agaves", "Acuática / palustre": "Marjales, saladares y orillas",
  };
  const ORIGENES = ["Autóctona", "Cultivada / ornamental", "Invasora"];
  const ORIGEN_DESC = { "Autóctona": "Silvestres de la Comunitat", "Cultivada / ornamental": "Jardinería, frutales y arbolado urbano", "Invasora": "Exóticas invasoras que hay que conocer" };
  const TEMAS = {
    urbano: ["Arbolado urbano", "Calles, plazas y alineaciones"], frutal: ["Frutales", "Cítricos, frutales de hueso y pepita…"],
    seto: ["Setos", "Plantas para setos y pantallas"], xero: ["Xerojardinería", "Muy poco riego"],
    litoral: ["Litoral y dunas", "Costa, dunas y saladares"], temporada: ["Flor de temporada", "Macizos y macetas de flor"],
    cesped: ["Céspedes", "Especies para césped"], toxica: ["Tóxicas", "Plantas venenosas o irritantes"],
    endemismo: ["Endemismos", "Exclusivas o casi de la zona"],
  };
  const FORMAS = [{ id: "test", txt: "Tipo test" }, { id: "escribir", txt: "Escribir la respuesta" }];
  const ORGS = [{ id: "tipo", txt: "Por tipo" }, { id: "tema", txt: "Por tema" }, { id: "origen", txt: "Por origen" }, { id: "familia", txt: "Por familia" }];
  const LEÑOSAS = ["Árbol", "Palmera", "Arbusto", "Mata aromática", "Trepadora"];
  const FOTOS_DB = (typeof FOTOS !== "undefined" ? FOTOS : window.FOTOS) || {};

  // ═════════════ Utilidades ═════════════
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, attrs = {}, html = "") => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") e.className = v; else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v);
    }
    if (html) e.innerHTML = html;
    return e;
  };
  const svg = (paths) => `<svg viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
  const CHECK = svg('<path d="M5 12l5 5L20 7"/>');
  const CROSS = svg('<path d="M6 6l12 12M18 6L6 18"/>');
  const CHEV = svg('<path d="M9 5l7 7-7 7"/>');
  const ZOOM = svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5M8 11h6M11 8v6"/>');
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const azar = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const barajar = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const unicos = (arr) => [...new Set(arr)];
  const normalizar = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[×·'’]/g, " ").replace(/\bx\b/g, " ").replace(/[^a-zñç0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  const sciHtml = (s) => `<span class="sci">${esc(s)}</span>`;
  const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;

  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }

  const memoria = {};
  const guardar = (k, v) => { memoria[k] = v; try { localStorage.setItem("floraCV2." + k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } };
  const cargar = (k, def) => {
    if (k in memoria) return memoria[k];
    try { const v = localStorage.getItem("floraCV2." + k); if (v) return (memoria[k] = JSON.parse(v)); } catch (e) { /* nada */ }
    return def;
  };

  PLANTAS.forEach((p, i) => { p.id = i; });
  const porSci = Object.fromEntries(PLANTAS.map((p) => [p.sci, p]));

  // ═════════════ Fotos ═════════════
  // Fotos reales de iNaturalist (data/fotos.js). Si una planta no tiene, se intenta Wikipedia.
  const SIZES = { mini: "square", thumb: "small", mid: "medium", big: "large", full: "original" };
  function fotosDe(p) {
    const r = FOTOS_DB[p.sci];
    if (r && r.f && r.f.length) {
      return r.f.map(([u, a]) => ({
        url: (s) => u.replace("{s}", SIZES[s] || s), a, link: `https://www.inaturalist.org/taxa/${r.id}`,
      }));
    }
    return p._wiki || [];
  }
  const wikiPend = {};
  function asegurarFotos(p) {
    if (fotosDe(p).length) return Promise.resolve(fotosDe(p));
    if (p._wikiDone) return Promise.resolve([]);
    if (wikiPend[p.sci]) return wikiPend[p.sci];
    const titulo = encodeURIComponent((p.inat || p.sci).replace(/ /g, "_"));
    const probar = (lang) => fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${titulo}`)
      .then((r) => (r.ok ? r.json() : null)).catch(() => null);
    wikiPend[p.sci] = probar("es").then((d) => (d && d.originalimage ? d : probar("en"))).then((d) => {
      p._wikiDone = true;
      if (d && d.originalimage) {
        const o = d.originalimage.source, t = d.thumbnail ? d.thumbnail.source : o;
        p._wiki = [{ url: (s) => (s === "mini" || s === "thumb" ? t : o), a: "Wikimedia Commons", link: d.content_urls ? d.content_urls.desktop.page : "" }];
      }
      return fotosDe(p);
    });
    return wikiPend[p.sci];
  }
  function imgFoto(f, size, alt = "", cls = "") {
    const i = el("img", { alt, loading: "lazy", decoding: "async", referrerpolicy: "no-referrer" });
    if (cls) i.className = cls;
    i.src = f.url(size);
    i.onerror = () => { if (size !== "mid" && !i.dataset.r) { i.dataset.r = 1; i.src = f.url("mid"); } };
    return i;
  }
  // Miniatura cuadrada que se rellena cuando hay foto
  function miniFoto(p, size = "mini") {
    const box = el("span", { class: "th skeleton" });
    asegurarFotos(p).then((fs) => {
      box.classList.remove("skeleton");
      if (fs.length) box.appendChild(imgFoto(fs[0], size, p.es));
    });
    return box;
  }
  const creditoTxt = (f) => esc(f.a || "").replace(/\(c\)/i, "©");

  // ═════════════ Visor a pantalla completa (zoom y arrastre) ═════════════
  const LB = { fotos: [], i: 0, z: 1, x: 0, y: 0, fit: 1, w: 0, h: 0, cap: null, ptrs: new Map() };
  const lb = $("#lb"), stage = $("#lb-stage"), lbImg = $("#lb-img");

  function abrirVisor(fotos, i = 0, caption = null) {
    if (!fotos.length) return;
    LB.fotos = fotos; LB.cap = caption;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    const th = $("#lb-thumbs"); th.innerHTML = "";
    fotos.forEach((f, k) => {
      const b = el("button", { type: "button", "aria-label": `Foto ${k + 1}` });
      b.appendChild(imgFoto(f, "mini"));
      b.addEventListener("click", (e) => { e.stopPropagation(); mostrarLB(k); });
      th.appendChild(b);
    });
    th.hidden = fotos.length < 2;
    $("#lb-prev").hidden = $("#lb-next").hidden = fotos.length < 2;
    mostrarLB(i);
  }
  function cerrarVisor() { lb.hidden = true; document.body.style.overflow = ""; lbImg.removeAttribute("src"); }
  function mostrarLB(i) {
    const n = LB.fotos.length;
    LB.i = (i + n) % n;
    const f = LB.fotos[LB.i];
    $$("#lb-thumbs button").forEach((b, k) => b.classList.toggle("on", k === LB.i));
    $("#lb-count").textContent = `${LB.i + 1} / ${n}`;
    const cap = LB.cap ? LB.cap(f) : "";
    $("#lb-caption").innerHTML = `${cap}${cap ? "<br>" : ""}<span>${creditoTxt(f)}</span>${f.link ? ` · <a href="${esc(f.link)}" target="_blank" rel="noopener">iNaturalist</a>` : ""}`;
    lbImg.style.opacity = "0";
    lbImg.dataset.full = "";
    lbImg.onload = () => {
      if (lbImg.dataset.full) return;
      LB.w = lbImg.naturalWidth; LB.h = lbImg.naturalHeight;
      lbImg.style.width = LB.w + "px"; lbImg.style.height = LB.h + "px";
      encajar(); lbImg.style.opacity = "1";
    };
    lbImg.onerror = () => { if (!lbImg.dataset.r) { lbImg.dataset.r = 1; lbImg.src = f.url("mid"); } };
    lbImg.dataset.r = "";
    lbImg.src = f.url("big");
  }
  function encajar() {
    const W = stage.clientWidth, H = stage.clientHeight;
    LB.fit = Math.min(W / LB.w, H / LB.h, 3);
    LB.z = 1;
    LB.x = (W - LB.w * LB.fit) / 2; LB.y = (H - LB.h * LB.fit) / 2;
    aplicar();
  }
  function limitar() {
    const W = stage.clientWidth, H = stage.clientHeight, r = LB.fit * LB.z;
    const iw = LB.w * r, ih = LB.h * r;
    LB.x = iw <= W ? (W - iw) / 2 : Math.min(0, Math.max(W - iw, LB.x));
    LB.y = ih <= H ? (H - ih) / 2 : Math.min(0, Math.max(H - ih, LB.y));
  }
  function aplicar() {
    limitar();
    lbImg.style.transform = `translate(${LB.x}px, ${LB.y}px) scale(${LB.fit * LB.z})`;
    // Con zoom, cargar la foto original a máxima resolución
    if (LB.z > 1.4 && !lbImg.dataset.full && LB.fotos[LB.i]) {
      lbImg.dataset.full = "1";
      const alta = new Image();
      alta.referrerPolicy = "no-referrer";
      const src = LB.fotos[LB.i].url("full"), idx = LB.i;
      alta.onload = () => { if (LB.i === idx) lbImg.src = src; };
      alta.src = src;
    }
  }
  function zoomEn(nz, px, py) {
    nz = Math.max(1, Math.min(nz, 8));
    const r = LB.fit * LB.z, r2 = LB.fit * nz;
    LB.x = px - (px - LB.x) * (r2 / r);
    LB.y = py - (py - LB.y) * (r2 / r);
    LB.z = nz; aplicar();
  }
  const centro = () => [stage.clientWidth / 2, stage.clientHeight / 2];
  stage.addEventListener("wheel", (e) => {
    e.preventDefault();
    const rect = stage.getBoundingClientRect();
    zoomEn(LB.z * Math.exp(-e.deltaY * 0.0022), e.clientX - rect.left, e.clientY - rect.top);
  }, { passive: false });
  let gesto = null, ultimoTap = 0;
  stage.addEventListener("pointerdown", (e) => {
    stage.setPointerCapture(e.pointerId);
    LB.ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pts = [...LB.ptrs.values()];
    if (pts.length === 1) gesto = { tipo: "pan", sx: e.clientX, sy: e.clientY, x0: LB.x, y0: LB.y, mov: 0 };
    else if (pts.length === 2) {
      const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      gesto = { tipo: "pinch", d0: d, z0: LB.z, mov: 99 };
    }
    stage.classList.add("dragging");
  });
  stage.addEventListener("pointermove", (e) => {
    if (!LB.ptrs.has(e.pointerId) || !gesto) return;
    LB.ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pts = [...LB.ptrs.values()];
    const rect = stage.getBoundingClientRect();
    if (gesto.tipo === "pinch" && pts.length === 2) {
      const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      zoomEn(gesto.z0 * d / gesto.d0, (pts[0].x + pts[1].x) / 2 - rect.left, (pts[0].y + pts[1].y) / 2 - rect.top);
    } else if (gesto.tipo === "pan") {
      const dx = e.clientX - gesto.sx, dy = e.clientY - gesto.sy;
      gesto.mov = Math.max(gesto.mov, Math.hypot(dx, dy));
      if (LB.z > 1) { LB.x = gesto.x0 + dx; LB.y = gesto.y0 + dy; aplicar(); }
      else { lbImg.style.transform = `translate(${LB.x + dx}px, ${LB.y}px) scale(${LB.fit})`; }
    }
  });
  function finGesto(e) {
    if (!LB.ptrs.has(e.pointerId)) return;
    LB.ptrs.delete(e.pointerId);
    stage.classList.remove("dragging");
    if (!gesto) return;
    if (gesto.tipo === "pan" && LB.ptrs.size === 0) {
      const dx = e.clientX - gesto.sx;
      if (LB.z === 1 && Math.abs(dx) > 60 && LB.fotos.length > 1) { mostrarLB(LB.i + (dx < 0 ? 1 : -1)); }
      else if (LB.z === 1) aplicar();
      if (gesto.mov < 8) { // toque o clic
        const ahora = Date.now();
        if (ahora - ultimoTap < 320) {
          const rect = stage.getBoundingClientRect();
          if (LB.z > 1) encajar(); else zoomEn(2.6, e.clientX - rect.left, e.clientY - rect.top);
          ultimoTap = 0;
        } else ultimoTap = ahora;
      }
    }
    if (LB.ptrs.size === 0) gesto = null;
    else { const p = [...LB.ptrs.values()][0]; gesto = { tipo: "pan", sx: p.x, sy: p.y, x0: LB.x, y0: LB.y, mov: 99 }; }
  }
  stage.addEventListener("pointerup", finGesto);
  stage.addEventListener("pointercancel", finGesto);
  window.addEventListener("resize", () => { if (!lb.hidden && LB.w) encajar(); });
  $("#lb-cerrar").addEventListener("click", cerrarVisor);
  $("#lb-prev").addEventListener("click", () => mostrarLB(LB.i - 1));
  $("#lb-next").addEventListener("click", () => mostrarLB(LB.i + 1));
  $("#lb-zoomin").addEventListener("click", () => zoomEn(LB.z * 1.6, ...centro()));
  $("#lb-zoomout").addEventListener("click", () => (LB.z / 1.6 <= 1.05 ? encajar() : zoomEn(LB.z / 1.6, ...centro())));

  // ═════════════ Galería (foto completa + miniaturas) ═════════════
  function crearGaleria(p, { ocultar = () => false } = {}) {
    const wrap = el("div", { class: "viewer" });
    const pintar = (fotos) => {
      wrap.innerHTML = "";
      if (!fotos.length) { wrap.appendChild(el("div", { class: "v-empty" }, "Sin foto disponible")); return; }
      let i = 0;
      const main = el("div", { class: "v-main", role: "button", tabindex: "0", "aria-label": "Ampliar foto" });
      const bg = el("div", { class: "bg" });
      const credit = el("div", { class: "v-credit" });
      const thumbs = el("div", { class: "v-thumbs" });
      const count = el("span", { class: "vcount" });
      const caption = (f) => (ocultar() ? "" : `<b>${esc(p.es)}</b> · <i>${esc(p.sci)}</i> · ${esc(p.va)}`);
      const ver = (k) => {
        i = (k + fotos.length) % fotos.length;
        const f = fotos[i];
        $$("img.ph", main).forEach((x) => x.remove());
        const im = imgFoto(f, "big", ocultar() ? "Foto de la planta" : p.es, "ph");
        im.loading = "eager";
        main.insertBefore(im, main.querySelector(".zoom"));
        bg.style.backgroundImage = `url("${f.url("thumb")}")`;
        credit.innerHTML = `${creditoTxt(f)} · <a href="${esc(f.link)}" target="_blank" rel="noopener">iNaturalist</a>`;
        count.textContent = `${i + 1} / ${fotos.length}`;
        $$("button", thumbs).forEach((b, k2) => b.classList.toggle("on", k2 === i));
      };
      main.append(bg);
      const zb = el("button", { class: "icon-btn zoom", type: "button", "aria-label": "Ver a pantalla completa" }, ZOOM);
      main.append(zb);
      if (fotos.length > 1) {
        main.append(count);
        const pv = el("button", { class: "icon-btn vnav prev", type: "button", "aria-label": "Foto anterior" }, svg('<path d="M15 5l-7 7 7 7"/>'));
        const nx = el("button", { class: "icon-btn vnav next", type: "button", "aria-label": "Foto siguiente" }, svg('<path d="M9 5l7 7-7 7"/>'));
        pv.addEventListener("click", (e) => { e.stopPropagation(); ver(i - 1); });
        nx.addEventListener("click", (e) => { e.stopPropagation(); ver(i + 1); });
        main.append(pv, nx);
        fotos.forEach((f, k) => {
          const b = el("button", { type: "button", "aria-label": `Foto ${k + 1}` });
          b.appendChild(imgFoto(f, "mini"));
          b.addEventListener("click", () => ver(k));
          thumbs.appendChild(b);
        });
      }
      const abrir = () => abrirVisor(fotos, i, caption);
      main.addEventListener("click", abrir);
      main.addEventListener("keydown", (e) => { if (e.key === "Enter") abrir(); });
      wrap.append(main);
      if (fotos.length > 1) wrap.append(thumbs);
      wrap.append(credit);
      ver(0);
    };
    const ya = fotosDe(p);
    if (ya.length) pintar(ya);
    else { wrap.appendChild(el("div", { class: "v-empty skeleton" })); asegurarFotos(p).then(pintar); }
    return wrap;
  }

  // ═════════════ Estadísticas, selección y fallos ═════════════
  const stats = cargar("stats", { respondidas: 0, aciertos: 0, tests: 0 });
  const fallos = cargar("fallos", {});
  const sel = new Set(cargar("sel", PLANTAS.map((p) => p.sci)).filter((s) => porSci[s]));
  const guardarSel = () => guardar("sel", [...sel]);
  function registrar(p, ok) {
    stats.respondidas++; if (ok) stats.aciertos++;
    const k = p.sci;
    if (ok) { if (fallos[k]) { fallos[k]--; if (fallos[k] <= 0) delete fallos[k]; } }
    else fallos[k] = (fallos[k] || 0) + 1;
    guardar("stats", stats); guardar("fallos", fallos);
    pintarBadge();
  }
  function pintarBadge() {
    const n = Object.keys(fallos).length;
    const b = $("#badge-fallos");
    b.hidden = n === 0; b.textContent = n;
  }

  // ═════════════ Generadores de preguntas ═════════════
  function distractores(p, campo, n = 3) {
    const mismos = barajar(PLANTAS.filter((q) => q !== p && q.tipo === p.tipo && q[campo] !== p[campo]));
    const otros = barajar(PLANTAS.filter((q) => q !== p && q.tipo !== p.tipo && q[campo] !== p[campo]));
    return unicos([...mismos, ...otros].map((q) => q[campo])).filter((v) => v !== p[campo]).slice(0, n);
  }
  const opcionesDe = (correcta, malas) => barajar([correcta, ...malas]);
  const aceptables = (valor) => unicos([valor, ...String(valor).split("/").map((s) => s.trim()).filter(Boolean)].map(normalizar));
  const aceptablesSci = (sci) => {
    const b = normalizar(sci), inat = FOTOS_DB[sci] && FOTOS_DB[sci].n ? normalizar(FOTOS_DB[sci].n) : "";
    return unicos([b, b.split(" ").slice(0, 2).join(" "), ...(inat ? [inat, inat.split(" ").slice(0, 2).join(" ")] : [])]);
  };
  function ocultarNombre(texto, p) {
    let t = texto;
    const palabras = unicos([...p.es.split(/[\/ ]+/), ...p.va.split(/[\/ ]+/), ...p.sci.split(" ")]
      .map((w) => w.replace(/[()]/g, "")).filter((w) => w.length > 3 && !["subsp.", "var."].includes(w)));
    for (const w of palabras) {
      const re = new RegExp(`(^|[^\\p{L}])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[\\p{L}]*`, "giu");
      t = t.replace(re, "$1▁▁▁");
    }
    return t;
  }
  const GEN = {
    cientifico: (p) => ({ tag: "Nombre científico", texto: `¿Cuál es el nombre científico de <b>${esc(p.es)}</b>?`,
      correcta: p.sci, opciones: opcionesDe(p.sci, distractores(p, "sci")), sci: true, aceptar: aceptablesSci(p.sci), escribible: true }),
    comun: (p) => ({ tag: "Nombre común", texto: `¿Qué planta es ${sciHtml(p.sci)}?`,
      correcta: p.es, opciones: opcionesDe(p.es, distractores(p, "es")), aceptar: aceptables(p.es), escribible: true }),
    valenciano(p) {
      if (Math.random() < 0.5) return { tag: "Valenciano", texto: `¿Cómo se dice <b>${esc(p.es)}</b> en valenciano?`,
        correcta: p.va, opciones: opcionesDe(p.va, distractores(p, "va")), aceptar: aceptables(p.va), escribible: true };
      return { tag: "Valenciano → castellano", texto: `¿Qué planta es «<b>${esc(p.va)}</b>» en castellano?`,
        correcta: p.es, opciones: opcionesDe(p.es, distractores(p, "es")), aceptar: aceptables(p.es), escribible: true };
    },
    familia(p) {
      const fams = barajar(unicos(PLANTAS.map((q) => q.fam)).filter((f) => f !== p.fam)).slice(0, 3);
      const alt = (p.fam.match(/\(([^)]*)\)/) || [])[1] || "";
      return { tag: "Familia botánica", texto: `¿A qué familia pertenece <b>${esc(p.es)}</b> (${sciHtml(p.sci)})?`,
        correcta: p.fam, opciones: opcionesDe(p.fam, fams),
        aceptar: unicos([...aceptables(p.fam.replace(/\(.*\)/, "")), ...(alt ? aceptables(alt.replace(/^antes\s+/i, "")) : [])]), escribible: true };
    },
    foto: (p) => ({ tag: "Reconocer por foto", texto: "¿Qué planta es? <small class='muted' style='font-family:var(--sans);font-size:.8rem;font-weight:400;display:block;margin-top:4px'>Pulsa la foto para verla en grande y hacer zoom. Usa las miniaturas para ver hojas, flores o frutos.</small>", foto: true,
      correcta: p.es, opciones: opcionesDe(p.es, distractores(p, "es")), aceptar: unicos([...aceptables(p.es), ...aceptablesSci(p.sci), ...aceptables(p.va)]), escribible: true }),
    quien(p) {
      const pistas = [p.dato, p.habitat, p.uso].map((t) => ocultarNombre(t, p));
      return { tag: "¿Quién soy?",
        texto: `<span class="pistas"><span class="pt">${esc(p.tipo)} · ${esc(p.hoja === "Anual" ? "anual" : "hoja " + p.hoja.toLowerCase())} · ${esc(p.origen.toLowerCase())}</span><ul>${pistas.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></span>`,
        correcta: p.es, opciones: opcionesDe(p.es, distractores(p, "es")), aceptar: unicos([...aceptables(p.es), ...aceptablesSci(p.sci)]), escribible: true };
    },
    rasgos(p) {
      const variante = azar(LEÑOSAS.includes(p.tipo) ? ["hoja", "tipo", "origen"] : ["tipo", "origen"]);
      if (variante === "hoja") {
        const ops = ["Perenne", "Caduca", "Marcescente"];
        return { tag: "Tipo de hoja", texto: `<b>${esc(p.es)}</b> (${sciHtml(p.sci)}) es de hoja…`, correcta: p.hoja, opciones: ops, escribible: false };
      }
      if (variante === "tipo") {
        const malas = barajar(TIPOS.filter((t) => t !== p.tipo)).slice(0, 3);
        return { tag: "Tipo de planta", texto: `¿Qué tipo de planta es <b>${esc(p.es)}</b> (${sciHtml(p.sci)})?`, correcta: p.tipo, opciones: opcionesDe(p.tipo, malas), escribible: false };
      }
      return { tag: "Origen", texto: `En la Comunitat Valenciana, <b>${esc(p.es)}</b> (${sciHtml(p.sci)}) es…`, correcta: p.origen, opciones: ORIGENES.slice(), escribible: false };
    },
  };
  const MODOS_MIXTO = ["cientifico", "comun", "valenciano", "familia", "foto", "quien", "rasgos", "foto", "foto"];

  // ═════════════ Estado del test ═════════════
  const estado = { modo: cargar("modo", "mixto"), forma: cargar("forma", "test"), org: cargar("org", "tipo"),
    preguntas: [], i: 0, aciertos: 0, respondida: false, ultimaConfig: null, abiertos: new Set() };

  function crearTest(lista, modo, num) {
    const sel2 = barajar(lista);
    const total = num > 0 ? Math.min(num, sel2.length) : sel2.length;
    return sel2.slice(0, total).map((p) => ({ p, modo: modo === "mixto" ? azar(MODOS_MIXTO) : modo }));
  }
  function empezar(lista, modo = estado.modo, num = +$("#num").value) {
    if (!lista.length) return;
    estado.ultimaConfig = { lista, modo, num };
    estado.preguntas = crearTest(lista, modo, num);
    estado.i = 0; estado.aciertos = 0;
    stats.tests++; guardar("stats", stats);
    estado.preguntas.slice(0, 3).forEach((q) => asegurarFotos(q.p));
    ir("quiz");
    mostrarPregunta();
  }

  // ═════════════ Pregunta ═════════════
  let token = 0;
  async function mostrarPregunta() {
    const miToken = ++token;
    const q = estado.preguntas[estado.i];
    const total = estado.preguntas.length;
    estado.respondida = false;
    $("#barra").style.width = `${(estado.i / total) * 100}%`;
    $("#q-num").textContent = `${estado.i + 1} de ${total}`;
    $("#q-score").textContent = `${estado.aciertos} aciertos`;
    $("#q-feedback").hidden = true;
    $("#siguiente").hidden = true;
    const media = $("#q-media");
    media.innerHTML = ""; media.hidden = true;
    $("#quiz-grid").classList.remove("with-media");

    const sig = estado.preguntas[estado.i + 1];
    if (sig) asegurarFotos(sig.p);

    if (q.modo === "foto") {
      const fs = await asegurarFotos(q.p);
      if (miToken !== token) return;
      if (!fs.length) q.modo = "comun";
    }
    q.datos = q.datos || GEN[q.modo](q.p);
    const d = q.datos;
    $("#q-tag").textContent = d.tag;
    $("#q-texto").innerHTML = d.texto;

    if (d.foto) {
      media.hidden = false;
      $("#quiz-grid").classList.add("with-media");
      media.appendChild(crearGaleria(q.p, { ocultar: () => !estado.respondida }));
    }

    const escribir = estado.forma === "escribir" && d.escribible;
    $("#q-opciones").innerHTML = "";
    $("#q-form").hidden = !escribir;
    if (escribir) {
      const inp = $("#q-input");
      inp.value = ""; inp.className = ""; inp.disabled = false;
      inp.placeholder = d.sci ? "Género y especie, p. ej. Pinus pinea" : "Escribe tu respuesta";
      $("#q-form button").disabled = false;
      setTimeout(() => inp.focus({ preventScroll: true }), 50);
    } else {
      d.opciones.forEach((op, idx) => {
        const b = el("button", { class: "opcion", type: "button" },
          `<span class="letra">${"ABCD"[idx]}</span><span>${d.sci ? sciHtml(op) : esc(op)}</span>`);
        b.dataset.valor = op;
        b.addEventListener("click", () => responderTest(b));
        $("#q-opciones").appendChild(b);
      });
    }
    window.scrollTo({ top: 0 });
  }
  function responderTest(boton) {
    if (estado.respondida) return;
    const q = estado.preguntas[estado.i];
    const ok = boton.dataset.valor === q.datos.correcta;
    $$(".opcion").forEach((b) => { b.disabled = true; if (b.dataset.valor === q.datos.correcta) b.classList.add("ok"); });
    if (!ok) boton.classList.add("ko");
    q.tuRespuesta = boton.dataset.valor;
    cerrarPregunta(ok);
  }
  function responderEscrito(e) {
    e.preventDefault();
    if (estado.respondida) return;
    const q = estado.preguntas[estado.i];
    const inp = $("#q-input");
    const r = normalizar(inp.value);
    if (!r) return;
    let ok = q.datos.aceptar.includes(r), casi = false;
    if (!ok) { casi = q.datos.aceptar.some((a) => a.length >= 6 && levenshtein(a, r) <= (a.length >= 12 ? 2 : 1)); ok = casi; }
    inp.disabled = true; $("#q-form button").disabled = true;
    inp.className = ok ? "ok" : "ko";
    q.tuRespuesta = inp.value;
    cerrarPregunta(ok, casi);
  }
  function cerrarPregunta(ok, casi = false) {
    estado.respondida = true;
    const q = estado.preguntas[estado.i], p = q.p, d = q.datos;
    q.ok = ok;
    if (ok) estado.aciertos++;
    registrar(p, ok);
    $("#q-score").textContent = `${estado.aciertos} aciertos`;
    const correcta = d.sci ? sciHtml(d.correcta) : `<b>${esc(d.correcta)}</b>`;
    const fb = $("#q-feedback");
    fb.className = "feedback " + (ok ? "ok" : "ko");
    fb.innerHTML = `<span class="fb-t">${ok ? (casi ? "¡Correcto! Ojo con la ortografía." : "¡Correcto!") : "Incorrecto"}</span>
      ${ok && !casi ? "" : `Respuesta correcta: ${correcta}`}
      <div class="fb-plant"></div>`;
    const fp = $(".fb-plant", fb);
    const th = el("button", { class: "th", type: "button", "aria-label": "Ver fotos" });
    asegurarFotos(p).then((fs) => { if (fs.length) { th.appendChild(imgFoto(fs[0], "thumb", p.es)); th.onclick = () => abrirVisor(fs, 0, () => `<b>${esc(p.es)}</b> · <i>${esc(p.sci)}</i>`); } else th.remove(); });
    fp.append(th, el("div", {}, `<b>${esc(p.es)}</b> · ${sciHtml(p.sci)}<br><span style="color:var(--forest-2)">${esc(p.va)}</span> · ${esc(p.fam)} · ${esc(p.tipo)}<div class="mini">${esc(p.dato)}</div>`));
    fb.hidden = false;
    // En preguntas de foto, la galería ya puede mostrar el nombre
    if (d.foto) { const m = $("#q-media"); m.innerHTML = ""; m.appendChild(crearGaleria(p)); }
    const sig = $("#siguiente");
    sig.textContent = estado.i + 1 < estado.preguntas.length ? "Siguiente →" : "Ver resultado";
    sig.hidden = false;
    sig.focus({ preventScroll: true });
  }
  function siguiente() {
    if (!estado.respondida) return;
    estado.i++;
    if (estado.i >= estado.preguntas.length) return mostrarResultados();
    mostrarPregunta();
  }

  // ═════════════ Resultados ═════════════
  function mostrarResultados() {
    const total = estado.preguntas.length;
    const nota = total ? Math.round((estado.aciertos / total) * 100) / 10 : 0;
    $("#r-nota").textContent = nota.toLocaleString("es-ES", { maximumFractionDigits: 1 });
    $("#r-ring").style.setProperty("--p", nota * 10);
    $("#r-msg").textContent = nota >= 9 ? "¡Excelente!" : nota >= 7 ? "¡Muy bien!" : nota >= 5 ? "Aprobado, sigue así" : "Toca repasar";
    $("#r-detalle").textContent = `${plural(estado.aciertos, "acierto", "aciertos")} de ${plural(total, "pregunta", "preguntas")}.`;
    $("#repasar-fallos-test").hidden = !estado.preguntas.some((q) => !q.ok);
    const lista = $("#r-lista"); lista.innerHTML = "";
    estado.preguntas.forEach((q) => {
      const p = q.p;
      const item = el("button", { class: "res-item", type: "button" });
      item.append(el("span", { class: "ic " + (q.ok ? "ok" : "ko") }, q.ok ? CHECK : CROSS), miniFoto(p, "mini"),
        el("div", {}, `<b>${esc(p.es)}</b> · ${sciHtml(p.sci)}<br><small>${esc(q.datos.tag)}${q.ok ? "" : ` — pusiste <span class="tu">${esc(q.tuRespuesta || "")}</span>`}</small>`));
      item.addEventListener("click", () => abrirFicha(p));
      lista.appendChild(item);
    });
    $("#barra").style.width = "100%";
    ir("resultados");
  }

  // ═════════════ Selector de plantas ═════════════
  function gruposDe(org) {
    if (org === "tipo") return TIPOS.map((t) => ({ k: t, n: t, d: TIPO_DESC[t], ps: PLANTAS.filter((p) => p.tipo === t) }));
    if (org === "origen") return ORIGENES.map((o) => ({ k: o, n: o, d: ORIGEN_DESC[o], ps: PLANTAS.filter((p) => p.origen === o) }));
    if (org === "tema") return Object.entries(TEMAS).map(([k, [n, d]]) => ({ k, n, d, ps: PLANTAS.filter((p) => p.temas.includes(k)) }));
    const fams = unicos(PLANTAS.map((p) => p.fam)).sort((a, b) => a.localeCompare(b));
    return fams.map((f) => ({ k: f, n: f, d: "", ps: PLANTAS.filter((p) => p.fam === f) }));
  }
  function pintarSelector() {
    const cont = $("#sel-grupos");
    const texto = normalizar($("#sel-buscar").value);
    cont.innerHTML = "";
    gruposDe(estado.org).forEach((g) => {
      const ps = g.ps.filter((p) => !texto || normalizar(`${p.es} ${p.va} ${p.sci} ${p.fam}`).includes(texto))
        .sort((a, b) => a.es.localeCompare(b.es, "es"));
      if (!ps.length) return;
      const abierto = texto ? true : estado.abiertos.has(estado.org + g.k);
      const gr = el("div", { class: "grupo" + (abierto ? " open" : "") });
      gr.dataset.k = g.k;
      const head = el("div", { class: "g-head" });
      const ck = el("span", { class: "ck", role: "checkbox", tabindex: "0", "aria-label": "Marcar grupo " + g.n }, CHECK);
      head.append(ck, el("div", { class: "g-name" }, `${esc(g.n)}${g.d ? `<small>${esc(g.d)}</small>` : ""}`), el("span", { class: "g-count" }), el("span", { class: "chev" }, CHEV));
      const body = el("div", { class: "g-body" });
      ps.forEach((p) => {
        const it = el("div", { class: "pl-item", role: "checkbox", tabindex: "0" });
        it.dataset.sci = p.sci;
        it.append(abierto ? miniFoto(p) : el("span", { class: "th" }), el("div", { class: "tx" }, `<b>${esc(p.es)}</b><i>${esc(p.sci)}</i>`), el("span", { class: "ck" }, CHECK));
        const tog = () => { sel.has(p.sci) ? sel.delete(p.sci) : sel.add(p.sci); guardarSel(); refrescarSel(); };
        it.addEventListener("click", tog);
        it.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); tog(); } });
        body.appendChild(it);
      });
      const togGrupo = (e) => {
        e.stopPropagation();
        const todas = ps.every((p) => sel.has(p.sci));
        ps.forEach((p) => (todas ? sel.delete(p.sci) : sel.add(p.sci)));
        guardarSel(); refrescarSel();
      };
      ck.addEventListener("click", togGrupo);
      ck.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); togGrupo(e); } });
      head.addEventListener("click", () => {
        const open = gr.classList.toggle("open");
        const key = estado.org + g.k;
        open ? estado.abiertos.add(key) : estado.abiertos.delete(key);
        if (open) $$(".pl-item", body).forEach((it) => { const th = $(".th", it); if (!th.children.length && !th.classList.contains("skeleton")) th.replaceWith(miniFoto(porSci[it.dataset.sci])); });
      });
      gr._ps = ps;
      gr.append(head, body);
      cont.appendChild(gr);
    });
    if (!cont.children.length) cont.innerHTML = '<p class="vacio">Ninguna planta coincide con la búsqueda.</p>';
    refrescarSel();
  }
  function refrescarSel() {
    $$("#sel-grupos .grupo").forEach((gr) => {
      const ps = gr._ps, n = ps.filter((p) => sel.has(p.sci)).length;
      const ck = $(".g-head .ck", gr);
      ck.classList.toggle("on", n === ps.length); ck.classList.toggle("half", n > 0 && n < ps.length);
      ck.setAttribute("aria-checked", n === ps.length ? "true" : n ? "mixed" : "false");
      const c = $(".g-count", gr); c.textContent = `${n} / ${ps.length}`; c.classList.toggle("full", n === ps.length);
      $$(".pl-item", gr).forEach((it) => {
        const on = sel.has(it.dataset.sci);
        it.classList.toggle("on", on); $(".ck", it).classList.toggle("on", on); it.setAttribute("aria-checked", on);
      });
    });
    pintarResumen();
  }
  function pintarResumen() {
    $("#sel-total").textContent = sel.size;
    $("#empezar").disabled = sel.size === 0;
    $("#aviso-forma").textContent = estado.modo === "rasgos" && estado.forma === "escribir" ? " · este modo siempre es tipo test" : "";
  }

  // ═════════════ Inicio ═════════════
  function pintarInicio() {
    const modos = $("#modos"); modos.innerHTML = "";
    MODOS.forEach((m) => {
      const b = el("button", { class: "modo" + (m.id === estado.modo ? " on" : ""), type: "button" },
        `<span class="mi">${svg(ICO[m.id])}</span><span><b>${esc(m.txt)}</b><small>${esc(m.desc)}</small></span>`);
      b.addEventListener("click", () => { estado.modo = m.id; guardar("modo", m.id); pintarInicio(); });
      modos.appendChild(b);
    });
    seg($("#sel-org"), ORGS, estado.org, (id) => { estado.org = id; guardar("org", id); pintarSelector(); });
    seg($("#formas"), FORMAS, estado.forma, (id) => { estado.forma = id; guardar("forma", id); pintarResumen(); });
    const pct = stats.respondidas ? Math.round((stats.aciertos / stats.respondidas) * 100) : 0;
    $("#stats").innerHTML = `<div><b>${stats.tests}</b><span>tests hechos</span></div><div><b>${stats.respondidas}</b><span>preguntas</span></div><div><b>${pct}%</b><span>aciertos</span></div><div><b>${Object.keys(fallos).length}</b><span>por repasar</span></div>`;
    $("#hero-num").textContent = PLANTAS.length;
    pintarResumen();
  }
  function seg(cont, items, actual, onSel) {
    cont.innerHTML = "";
    items.forEach((it) => {
      const b = el("button", { type: "button", class: it.id === actual ? "on" : "" }, esc(it.txt));
      b.addEventListener("click", () => { $$("button", cont).forEach((x) => x.classList.remove("on")); b.classList.add("on"); onSel(it.id); });
      cont.appendChild(b);
    });
  }
  function pintarHero() {
    const conFoto = barajar(PLANTAS.filter((p) => fotosDe(p).length)).slice(0, 12);
    const m = $("#hero-mosaic"); m.innerHTML = "";
    conFoto.forEach((p) => { const i = imgFoto(fotosDe(p)[0], "mid", ""); i.loading = "eager"; m.appendChild(i); });
  }

  // ═════════════ Fichas ═════════════
  const fTipos = new Set(), fTemas = new Set();
  function tagsDe(p, conTemas = false) {
    const cls = p.origen === "Invasora" ? "tag inv" : p.origen === "Autóctona" ? "tag" : "tag cul";
    return `<span class="tag">${esc(p.tipo)}</span><span class="tag">${esc(p.hoja)}</span><span class="${cls}">${esc(p.origen)}</span>` +
      (conTemas ? p.temas.map((t) => `<span class="tag tema">${esc(TEMAS[t] ? TEMAS[t][0] : t)}</span>`).join("") : "");
  }
  function fichaCard(p, extra = "") {
    const b = el("button", { class: "ficha", type: "button" });
    const box = el("div", { class: "ph-box skeleton" });
    asegurarFotos(p).then((fs) => {
      box.classList.remove("skeleton");
      if (!fs.length) { box.innerHTML = '<span class="nf" style="left:8px;right:auto">Sin foto</span>'; return; }
      const bg = el("div", { class: "bg" }); bg.style.backgroundImage = `url("${fs[0].url("mini")}")`;
      box.append(bg, imgFoto(fs[0], "mid", p.es));
      if (fs.length > 1) box.append(el("span", { class: "nf" }, `${fs.length} fotos`));
    });
    b.append(box, el("div", { class: "body" }, `<h3>${esc(p.es)}</h3><div class="sci">${esc(p.sci)}</div><div class="va">${esc(p.va)}</div><div class="tags">${tagsDe(p)}${extra}</div>`));
    b.addEventListener("click", () => abrirFicha(p));
    return b;
  }
  function chipsFiltro(cont, items, set, cls = "") {
    cont.innerHTML = "";
    items.forEach(([k, txt, n]) => {
      const b = el("button", { class: `chip ${cls}${set.has(k) ? " on" : ""}`, type: "button" }, `${esc(txt)}<small>${n}</small>`);
      b.addEventListener("click", () => { set.has(k) ? set.delete(k) : set.add(k); b.classList.toggle("on"); pintarFichas(); });
      cont.appendChild(b);
    });
  }
  function pintarFiltrosFichas() {
    chipsFiltro($("#f-tipos"), TIPOS.map((t) => [t, t, PLANTAS.filter((p) => p.tipo === t).length]), fTipos);
    chipsFiltro($("#f-temas"), [...Object.entries(TEMAS).map(([k, [n]]) => [k, n, PLANTAS.filter((p) => p.temas.includes(k)).length]),
      ...ORIGENES.map((o) => ["o:" + o, o, PLANTAS.filter((p) => p.origen === o).length])], fTemas, "tema");
  }
  function pintarFichas() {
    const texto = normalizar($("#buscar").value);
    const orden = $("#f-orden").value;
    const temas = [...fTemas].filter((t) => !t.startsWith("o:")), origs = [...fTemas].filter((t) => t.startsWith("o:")).map((t) => t.slice(2));
    const lista = PLANTAS.filter((p) => (fTipos.size === 0 || fTipos.has(p.tipo)) &&
      (temas.length === 0 || temas.some((t) => p.temas.includes(t))) &&
      (origs.length === 0 || origs.includes(p.origen)) &&
      (!texto || normalizar([p.es, p.va, p.sci, p.fam, p.tipo].join(" ")).includes(texto)))
      .sort((a, b) => String(a[orden]).localeCompare(String(b[orden]), "es") || a.es.localeCompare(b.es, "es"));
    const cont = $("#f-lista"); cont.innerHTML = "";
    if (!lista.length) cont.innerHTML = '<p class="vacio">No hay plantas con esos filtros.</p>';
    lista.forEach((p) => cont.appendChild(fichaCard(p)));
    $("#f-contador").textContent = `${plural(lista.length, "planta", "plantas")} de ${PLANTAS.length}`;
  }
  function abrirFicha(p) {
    const c = $("#modal-contenido"); c.innerHTML = "";
    const det = el("div", { class: "ficha-det" });
    const info = el("div", {}, `
      <h2>${esc(p.es)}</h2>
      <div class="names">${sciHtml(p.sci)} · <span class="va">${esc(p.va)}</span></div>
      <div class="tags">${tagsDe(p, true)}</div>
      <dl>
        <dt>Familia</dt><dd>${esc(p.fam)}</dd>
        <dt>Tipo</dt><dd>${esc(p.tipo)} · hoja ${esc(p.hoja.toLowerCase())}</dd>
        <dt>Dónde vive</dt><dd>${esc(p.habitat)}</dd>
        <dt>Uso</dt><dd>${esc(p.uso)}</dd>
      </dl>
      <div class="clave"><b>Clave para reconocerla:</b> ${esc(p.dato)}</div>`);
    det.append(crearGaleria(p), info);
    c.appendChild(det);
    $("#modal").hidden = false;
    document.body.style.overflow = "hidden";
    $(".modal-box").scrollTop = 0;
  }
  const cerrarModal = () => { $("#modal").hidden = true; if (lb.hidden) document.body.style.overflow = ""; };

  // ═════════════ Fallos ═════════════
  const plantasFalladas = () => Object.entries(fallos).sort((a, b) => b[1] - a[1]).map(([s, n]) => ({ p: porSci[s], n })).filter((x) => x.p);
  function pintarFallos() {
    const cont = $("#fallos-lista"); cont.innerHTML = "";
    const lista = plantasFalladas();
    $("#test-fallos").disabled = lista.length === 0;
    if (!lista.length) { cont.innerHTML = '<p class="vacio">No tienes fallos guardados. Haz un test y aquí aparecerán las plantas que falles.</p>'; return; }
    lista.forEach(({ p, n }) => cont.appendChild(fichaCard(p, `<span class="tag fallos">${plural(n, "fallo", "fallos")}</span>`)));
  }

  // ═════════════ Navegación ═════════════
  function ir(vista) {
    $$(".view").forEach((v) => { v.hidden = v.id !== vista; });
    $$(".topbar nav button").forEach((b) => {
      const go = b.dataset.go;
      b.classList.toggle("active", go === vista || (go === "inicio" && ["quiz", "resultados"].includes(vista)));
    });
    if (vista === "inicio") { pintarInicio(); pintarSelector(); }
    if (vista === "fichas") pintarFichas();
    if (vista === "fallos") pintarFallos();
    window.scrollTo(0, 0);
  }

  // ═════════════ Eventos ═════════════
  document.addEventListener("click", (e) => { const go = e.target.closest("[data-go]"); if (go) ir(go.dataset.go); });
  $("#empezar").addEventListener("click", () => empezar(PLANTAS.filter((p) => sel.has(p.sci))));
  $("#siguiente").addEventListener("click", siguiente);
  $("#q-form").addEventListener("submit", responderEscrito);
  let avisado = false;
  $("#salir").addEventListener("click", () => {
    if (estado.i === 0 && !estado.respondida) return ir("inicio");
    if (avisado) { avisado = false; return ir("inicio"); }
    avisado = true; const b = $("#salir"); b.textContent = "¿Salir? Pulsa otra vez";
    setTimeout(() => { avisado = false; b.textContent = "← Salir"; }, 2500);
  });
  $("#repetir").addEventListener("click", () => { const c = estado.ultimaConfig; if (c) empezar(c.lista, c.modo, c.num); });
  $("#repasar-fallos-test").addEventListener("click", () => empezar(estado.preguntas.filter((q) => !q.ok).map((q) => q.p), estado.ultimaConfig.modo, 0));
  $("#test-fallos").addEventListener("click", () => empezar(plantasFalladas().map((x) => x.p), estado.modo, 0));
  $("#borrar-fallos").addEventListener("click", () => { Object.keys(fallos).forEach((k) => delete fallos[k]); guardar("fallos", fallos); pintarBadge(); pintarFallos(); });
  // Sin búsqueda: afecta a todas las plantas. Con búsqueda: solo a las que se ven.
  const afectadas = () => ($("#sel-buscar").value.trim() ? $$("#sel-grupos .grupo").flatMap((g) => g._ps) : PLANTAS);
  $("#sel-todas").addEventListener("click", () => { afectadas().forEach((p) => sel.add(p.sci)); guardarSel(); refrescarSel(); });
  $("#sel-ninguna").addEventListener("click", () => { afectadas().forEach((p) => sel.delete(p.sci)); guardarSel(); refrescarSel(); });
  let tBuscar; $("#sel-buscar").addEventListener("input", () => { clearTimeout(tBuscar); tBuscar = setTimeout(pintarSelector, 150); });
  let tBuscar2; $("#buscar").addEventListener("input", () => { clearTimeout(tBuscar2); tBuscar2 = setTimeout(pintarFichas, 150); });
  $("#f-orden").addEventListener("change", pintarFichas);
  $("#modal-cerrar").addEventListener("click", cerrarModal);
  $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") cerrarModal(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.hidden) {
      if (e.key === "Escape") cerrarVisor();
      else if (e.key === "ArrowRight") mostrarLB(LB.i + 1);
      else if (e.key === "ArrowLeft") mostrarLB(LB.i - 1);
      else if (e.key === "+" || e.key === "=") zoomEn(LB.z * 1.5, ...centro());
      else if (e.key === "-") (LB.z / 1.5 <= 1.05 ? encajar() : zoomEn(LB.z / 1.5, ...centro()));
      return;
    }
    if (e.key === "Escape" && !$("#modal").hidden) return cerrarModal();
    if ($("#quiz").hidden || e.target.tagName === "INPUT") return;
    if (estado.respondida && e.key === "Enter") { e.preventDefault(); siguiente(); return; }
    const idx = "1234".indexOf(e.key) >= 0 ? "1234".indexOf(e.key) : "abcd".indexOf(e.key.toLowerCase());
    const ops = $$(".opcion");
    if (idx >= 0 && ops[idx] && !estado.respondida) ops[idx].click();
  });

  pintarFiltrosFichas();
  pintarBadge();
  pintarHero();
  ir("inicio");
})();

/* Flora Valenciana · app de estudio para FP de Jardinería */
(() => {
  "use strict";

  // ───────────── Configuración ─────────────
  const MODOS = [
    { id: "mixto",      ico: "🎲", txt: "Mixto" },
    { id: "foto",       ico: "📷", txt: "Reconocer por foto" },
    { id: "cientifico", ico: "🔬", txt: "Nombre científico" },
    { id: "comun",      ico: "🏷️", txt: "Nombre común" },
    { id: "valenciano", ico: "🗣️", txt: "Valenciano" },
    { id: "familia",    ico: "🌳", txt: "Familia botánica" },
    { id: "quien",      ico: "🕵️", txt: "¿Quién soy? (pistas)" },
    { id: "rasgos",     ico: "🍂", txt: "Hoja, tipo y origen" },
  ];
  const TIPOS = ["Árbol", "Arbusto", "Mata aromática", "Herbácea / flor", "Trepadora", "Palmera", "Suculenta"];
  const TIPO_ICO = { "Árbol": "🌳", "Arbusto": "🌿", "Mata aromática": "🪻", "Herbácea / flor": "🌼", "Trepadora": "🍃", "Palmera": "🌴", "Suculenta": "🌵" };
  const ORIGENES = ["Autóctona", "Cultivada / ornamental", "Invasora"];
  const FORMAS = [{ id: "test", txt: "Tipo test" }, { id: "escribir", txt: "Escribir la respuesta" }];

  const estado = {
    modo: "mixto",
    tipos: new Set(TIPOS),
    origenes: new Set(ORIGENES),
    forma: "test",
    preguntas: [],
    i: 0,
    aciertos: 0,
    respondida: false,
    ultimaConfig: null,
  };

  // ───────────── Utilidades ─────────────
  const $ = (s) => document.querySelector(s);
  const el = (tag, attrs = {}, html = "") => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") e.className = v; else if (k.startsWith("on")) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v);
    }
    if (html) e.innerHTML = html;
    return e;
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const azar = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const barajar = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const unicos = (arr) => [...new Set(arr)];
  const normalizar = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[×·'’]/g, " ").replace(/\bx\b/g, " ").replace(/[^a-zñç0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  const sciHtml = (s) => `<span class="sci">${esc(s)}</span>`;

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

  // Almacenamiento (si el navegador no deja, se trabaja en memoria)
  const memoria = {};
  const guardar = (k, v) => { memoria[k] = v; try { localStorage.setItem("floraCV." + k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } };
  const cargar = (k, def) => {
    if (k in memoria) return memoria[k];
    try { const v = localStorage.getItem("floraCV." + k); if (v) return (memoria[k] = JSON.parse(v)); } catch (e) { /* nada */ }
    return def;
  };

  PLANTAS.forEach((p, i) => { p.id = i; });

  // ───────────── Fotos (Wikipedia) ─────────────
  const fotoCache = cargar("fotos", {});
  const fotoPendiente = {};
  function getFoto(p) {
    const key = p.wiki || p.sci;
    if (key in fotoCache) return Promise.resolve(fotoCache[key]);
    if (fotoPendiente[key]) return fotoPendiente[key];
    const titulo = encodeURIComponent(key.replace(/ /g, "_"));
    const probar = (lang) => fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${titulo}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => (d && d.thumbnail && d.type !== "disambiguation") ? {
        src: d.thumbnail.source,
        big: d.originalimage && d.originalimage.width <= 2000 ? d.originalimage.source : d.thumbnail.source,
        page: d.content_urls && d.content_urls.desktop ? d.content_urls.desktop.page : `https://${lang}.wikipedia.org/wiki/${titulo}`,
      } : null)
      .catch(() => null);
    fotoPendiente[key] = probar("es").then((r) => r || probar("en")).then((r) => {
      fotoCache[key] = r;
      if (r) guardar("fotos", fotoCache);
      delete fotoPendiente[key];
      return r;
    });
    return fotoPendiente[key];
  }
  function imgConFallback(f, alt) {
    const img = el("img", { alt, loading: "lazy", referrerpolicy: "no-referrer" });
    img.src = f.big;
    img.onerror = () => { if (img.src !== f.src) img.src = f.src; };
    return img;
  }

  // ───────────── Estadísticas y fallos ─────────────
  const stats = cargar("stats", { respondidas: 0, aciertos: 0, tests: 0 });
  const fallos = cargar("fallos", {}); // id de planta (sci) -> número de fallos pendientes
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

  // ───────────── Generadores de preguntas ─────────────
  function distractores(p, campo, n = 3, pool = PLANTAS) {
    const mismos = barajar(pool.filter((q) => q !== p && q.tipo === p.tipo && q[campo] !== p[campo]));
    const otros = barajar(pool.filter((q) => q !== p && q.tipo !== p.tipo && q[campo] !== p[campo]));
    return unicos([...mismos, ...otros].map((q) => q[campo])).filter((v) => v !== p[campo]).slice(0, n);
  }
  function opcionesDe(correcta, malas) { return barajar([correcta, ...malas]); }
  function aceptables(valor) {
    // "Encina / carrasca" -> ["encina", "carrasca", "encina carrasca"]
    const partes = String(valor).split("/").map((s) => s.trim()).filter(Boolean);
    const lista = [valor, ...partes];
    return unicos(lista.map(normalizar));
  }
  function aceptablesSci(sci) {
    const base = normalizar(sci).split(" ");
    const lista = [normalizar(sci), base.slice(0, 2).join(" ")];
    return unicos(lista);
  }
  function ocultarNombre(texto, p) {
    let t = texto;
    const palabras = unicos([
      ...p.es.split(/[\/ ]+/), ...p.va.split(/[\/ ]+/), ...p.sci.split(" "),
    ].map((w) => w.replace(/[()]/g, "")).filter((w) => w.length > 3 && !["subsp.", "var."].includes(w)));
    for (const w of palabras) {
      const re = new RegExp(`\\b${w.normalize("NFC").replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\w*`, "gi");
      t = t.replace(re, "▁▁▁");
    }
    return t;
  }

  const GEN = {
    cientifico(p) {
      return {
        tag: "Nombre científico", texto: `¿Cuál es el nombre científico de <b>${esc(p.es)}</b>?`,
        correcta: p.sci, opciones: opcionesDe(p.sci, distractores(p, "sci")), sci: true,
        aceptar: aceptablesSci(p.sci), escribible: true,
      };
    },
    comun(p) {
      return {
        tag: "Nombre común", texto: `¿Qué planta es ${sciHtml(p.sci)}?`,
        correcta: p.es, opciones: opcionesDe(p.es, distractores(p, "es")),
        aceptar: aceptables(p.es), escribible: true,
      };
    },
    valenciano(p) {
      if (Math.random() < 0.5) {
        return {
          tag: "Valenciano", texto: `¿Cómo se dice <b>${esc(p.es)}</b> en valenciano?`,
          correcta: p.va, opciones: opcionesDe(p.va, distractores(p, "va")),
          aceptar: aceptables(p.va), escribible: true,
        };
      }
      return {
        tag: "Valenciano → castellano", texto: `¿Qué planta es «<b>${esc(p.va)}</b>» en castellano?`,
        correcta: p.es, opciones: opcionesDe(p.es, distractores(p, "es")),
        aceptar: aceptables(p.es), escribible: true,
      };
    },
    familia(p) {
      const fams = barajar(unicos(PLANTAS.map((q) => q.fam)).filter((f) => f !== p.fam)).slice(0, 3);
      return {
        tag: "Familia", texto: `¿A qué familia botánica pertenece <b>${esc(p.es)}</b> (${sciHtml(p.sci)})?`,
        correcta: p.fam, opciones: opcionesDe(p.fam, fams),
        aceptar: aceptables(p.fam.replace(/\(.*\)/, "")).concat(aceptables((p.fam.match(/\((.*)\)/) || [])[1] || p.fam)), escribible: true,
      };
    },
    foto(p) {
      return {
        tag: "Reconocer por foto", texto: "¿Qué planta es?", foto: true,
        correcta: p.es, opciones: opcionesDe(p.es, distractores(p, "es")),
        aceptar: aceptables(p.es).concat(aceptablesSci(p.sci)), escribible: true,
      };
    },
    quien(p) {
      const pistas = [p.dato, p.habitat, p.uso].map((t) => ocultarNombre(t, p));
      return {
        tag: "¿Quién soy?",
        texto: `<span class="pistas">${TIPO_ICO[p.tipo] || ""} ${esc(p.tipo)} · hoja ${esc(p.hoja.toLowerCase())}<br><br>${pistas.map((t) => "• " + esc(t)).join("<br>")}</span>`,
        correcta: p.es, opciones: opcionesDe(p.es, distractores(p, "es")),
        aceptar: aceptables(p.es).concat(aceptablesSci(p.sci)), escribible: true,
      };
    },
    rasgos(p) {
      const variante = azar(p.tipo === "Herbácea / flor" ? ["tipo", "origen"] : ["hoja", "tipo", "origen"]);
      if (variante === "hoja") {
        const ops = p.hoja === "Marcescente" ? ["Perenne", "Caduca", "Marcescente"] : ["Perenne", "Caduca"];
        return { tag: "Hoja", texto: `<b>${esc(p.es)}</b> (${sciHtml(p.sci)}) es de hoja…`, correcta: p.hoja, opciones: ops, escribible: false };
      }
      if (variante === "tipo") {
        const malas = barajar(TIPOS.filter((t) => t !== p.tipo)).slice(0, 3);
        return { tag: "Tipo de planta", texto: `¿Qué tipo de planta es <b>${esc(p.es)}</b> (${sciHtml(p.sci)})?`, correcta: p.tipo, opciones: opcionesDe(p.tipo, malas), escribible: false };
      }
      return { tag: "Origen", texto: `En la Comunitat Valenciana, <b>${esc(p.es)}</b> (${sciHtml(p.sci)}) es…`, correcta: p.origen, opciones: ORIGENES.slice(), escribible: false };
    },
  };
  const MODOS_MIXTO = ["cientifico", "comun", "valenciano", "familia", "foto", "quien", "rasgos", "foto"];

  // ───────────── Construir test ─────────────
  function plantasFiltradas() {
    return PLANTAS.filter((p) => estado.tipos.has(p.tipo) && estado.origenes.has(p.origen));
  }
  function crearTest(lista, modo, num) {
    const seleccion = barajar(lista);
    const total = num > 0 ? Math.min(num, seleccion.length) : seleccion.length;
    return seleccion.slice(0, total).map((p) => {
      const m = modo === "mixto" ? azar(MODOS_MIXTO) : modo;
      return { p, modo: m };
    });
  }
  function empezar(lista, modo = estado.modo, num = +$("#num").value) {
    if (!lista.length) return;
    estado.ultimaConfig = { lista, modo, num };
    estado.preguntas = crearTest(lista, modo, num);
    estado.i = 0; estado.aciertos = 0;
    stats.tests++; guardar("stats", stats);
    // Precargar las fotos de las primeras preguntas
    estado.preguntas.slice(0, 4).forEach((q) => { if (q.modo === "foto") getFoto(q.p); });
    ir("quiz");
    mostrarPregunta();
  }

  // ───────────── Pantalla de pregunta ─────────────
  let token = 0;
  async function mostrarPregunta() {
    const miToken = ++token;
    const q = estado.preguntas[estado.i];
    const total = estado.preguntas.length;
    estado.respondida = false;
    $("#barra").style.width = `${(estado.i / total) * 100}%`;
    $("#q-num").textContent = `Pregunta ${estado.i + 1} de ${total}`;
    $("#q-score").textContent = `✔ ${estado.aciertos}`;
    $("#q-feedback").hidden = true;
    $("#siguiente").hidden = true;
    const fotoBox = $("#q-foto");
    fotoBox.hidden = true; fotoBox.innerHTML = "";

    // Precarga de la siguiente foto
    const sig = estado.preguntas[estado.i + 1];
    if (sig && sig.modo === "foto") getFoto(sig.p);

    let foto = null;
    if (q.modo === "foto") {
      fotoBox.hidden = false;
      fotoBox.innerHTML = '<span class="cargando">Cargando foto…</span>';
      $("#q-texto").innerHTML = ""; $("#q-opciones").innerHTML = ""; $("#q-form").hidden = true;
      foto = await getFoto(q.p);
      if (miToken !== token) return;
      if (!foto) { q.modo = "comun"; fotoBox.hidden = true; } // sin foto: pregunta alternativa
    }

    q.datos = q.datos || GEN[q.modo](q.p);
    const d = q.datos;
    $("#q-tag").textContent = d.tag;
    $("#q-texto").innerHTML = d.texto;

    if (foto) {
      fotoBox.innerHTML = "";
      fotoBox.appendChild(imgConFallback(foto, "Foto de la planta a adivinar"));
    }

    const escribir = estado.forma === "escribir" && d.escribible;
    $("#q-opciones").innerHTML = "";
    $("#q-form").hidden = !escribir;
    if (escribir) {
      const inp = $("#q-input");
      inp.value = ""; inp.className = ""; inp.disabled = false;
      inp.placeholder = d.sci ? "Género y especie, p. ej. Pinus pinea" : "Escribe tu respuesta";
      $("#q-form button").disabled = false;
      setTimeout(() => inp.focus(), 50);
    } else {
      d.opciones.forEach((op, idx) => {
        const b = el("button", { class: "opcion", type: "button" },
          `<span class="letra">${"ABCD"[idx]}</span><span>${d.sci ? sciHtml(op) : esc(op)}</span>`);
        b.dataset.valor = op;
        b.addEventListener("click", () => responderTest(b));
        $("#q-opciones").appendChild(b);
      });
    }
  }

  function responderTest(boton) {
    if (estado.respondida) return;
    const q = estado.preguntas[estado.i];
    const ok = boton.dataset.valor === q.datos.correcta;
    document.querySelectorAll(".opcion").forEach((b) => {
      b.disabled = true;
      if (b.dataset.valor === q.datos.correcta) b.classList.add("ok");
    });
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
    let ok = q.datos.aceptar.includes(r);
    let casi = false;
    if (!ok) {
      casi = q.datos.aceptar.some((a) => a.length >= 6 && levenshtein(a, r) <= (a.length >= 12 ? 2 : 1));
      ok = casi;
    }
    inp.disabled = true; $("#q-form button").disabled = true;
    inp.className = ok ? "ok" : "ko";
    q.tuRespuesta = inp.value;
    cerrarPregunta(ok, casi);
  }

  function cerrarPregunta(ok, casi = false) {
    estado.respondida = true;
    const q = estado.preguntas[estado.i];
    const p = q.p;
    q.ok = ok;
    if (ok) estado.aciertos++;
    registrar(p, ok);
    $("#q-score").textContent = `✔ ${estado.aciertos}`;
    const d = q.datos;
    const correcta = d.sci ? sciHtml(d.correcta) : `<b>${esc(d.correcta)}</b>`;
    const fb = $("#q-feedback");
    fb.className = "feedback " + (ok ? "ok" : "ko");
    fb.innerHTML = `
      <strong>${ok ? (casi ? "¡Correcto! (ojo con la ortografía)" : "¡Correcto!") : "Incorrecto"}</strong>
      ${ok && !casi ? "" : `Respuesta: ${correcta}<br>`}
      ${TIPO_ICO[p.tipo] || ""} <b>${esc(p.es)}</b> · ${sciHtml(p.sci)} · <i>${esc(p.va)}</i> · ${esc(p.fam)}
      <div class="mini">${esc(p.dato)}</div>`;
    fb.hidden = false;
    const sig = $("#siguiente");
    sig.textContent = estado.i + 1 < estado.preguntas.length ? "Siguiente →" : "Ver resultado";
    sig.hidden = false;
    sig.focus();
  }

  function siguiente() {
    if (!estado.respondida) return;
    estado.i++;
    if (estado.i >= estado.preguntas.length) return mostrarResultados();
    mostrarPregunta();
  }

  // ───────────── Resultados ─────────────
  function mostrarResultados() {
    const total = estado.preguntas.length;
    const nota = total ? Math.round((estado.aciertos / total) * 100) / 10 : 0;
    $("#r-nota").textContent = nota.toLocaleString("es-ES", { maximumFractionDigits: 1 });
    $("#r-msg").textContent = nota >= 9 ? "¡Excelente! 🌟" : nota >= 7 ? "¡Muy bien! 🌿" : nota >= 5 ? "Aprobado, sigue así 🌱" : "Toca repasar 📚";
    $("#r-detalle").textContent = `${estado.aciertos} aciertos de ${total} preguntas.`;
    const fallidas = estado.preguntas.filter((q) => !q.ok);
    $("#repasar-fallos-test").hidden = fallidas.length === 0;
    const lista = $("#r-lista");
    lista.innerHTML = "";
    estado.preguntas.forEach((q) => {
      const p = q.p;
      const item = el("div", { class: "res-item" }, `
        <span class="ic">${q.ok ? "✅" : "❌"}</span>
        <div><b>${esc(p.es)}</b> · ${sciHtml(p.sci)} · <i>${esc(p.va)}</i><br>
        <small>${esc(q.datos.tag)}${q.ok ? "" : ` — tu respuesta: <span class="tu">${esc(q.tuRespuesta || "")}</span>, correcta: <b>${esc(q.datos.correcta)}</b>`}</small></div>`);
      lista.appendChild(item);
    });
    ir("resultados");
  }

  // ───────────── Fichas ─────────────
  const fTipos = new Set();
  let observer = null;
  function cargarThumbs(contenedor) {
    if (observer) observer.disconnect();
    const cargarUna = (box) => {
      const p = PLANTAS[+box.dataset.id];
      getFoto(p).then((f) => { if (f) { box.innerHTML = ""; box.appendChild(imgConFallback({ big: f.src, src: f.src }, p.es)); } });
    };
    const boxes = contenedor.querySelectorAll(".thumb[data-id]");
    if (!("IntersectionObserver" in window)) { boxes.forEach(cargarUna); return; }
    observer = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { observer.unobserve(en.target); cargarUna(en.target); } });
    }, { rootMargin: "200px" });
    boxes.forEach((b) => observer.observe(b));
  }
  function tagsDe(p) {
    const cls = p.origen === "Invasora" ? "tag inv" : p.origen === "Autóctona" ? "tag" : "tag cul";
    return `<span class="tag">${esc(p.tipo)}</span><span class="tag">${esc(p.hoja)}</span><span class="${cls}">${esc(p.origen)}</span>`;
  }
  function fichaCard(p, extra = "") {
    const b = el("button", { class: "ficha", type: "button" }, `
      <div class="thumb" data-id="${p.id}">${TIPO_ICO[p.tipo] || "🌱"}</div>
      <div class="body">
        <h3>${esc(p.es)}</h3>
        <div class="sci">${esc(p.sci)}</div>
        <div class="va">${esc(p.va)}</div>
        <div class="tags">${tagsDe(p)}${extra}</div>
      </div>`);
    b.addEventListener("click", () => abrirFicha(p));
    return b;
  }
  function pintarFichas() {
    const texto = normalizar($("#buscar").value);
    const lista = PLANTAS.filter((p) => (fTipos.size === 0 || fTipos.has(p.tipo)) &&
      (!texto || normalizar([p.es, p.va, p.sci, p.fam, p.tipo, p.origen].join(" ")).includes(texto)))
      .sort((a, b) => a.es.localeCompare(b.es, "es"));
    const cont = $("#f-lista");
    cont.innerHTML = "";
    lista.forEach((p) => cont.appendChild(fichaCard(p)));
    $("#f-contador").textContent = `${lista.length} plantas`;
    cargarThumbs(cont);
  }
  async function abrirFicha(p) {
    const c = $("#modal-contenido");
    c.innerHTML = `
      <div class="foto" id="m-foto"><span class="cargando">Cargando foto…</span></div>
      <div class="info">
        <h2>${esc(p.es)}</h2>
        <div>${sciHtml(p.sci)} · <span style="color:var(--green)">${esc(p.va)}</span></div>
        <div class="tags">${tagsDe(p)}</div>
        <dl>
          <dt>Familia</dt><dd>${esc(p.fam)}</dd>
          <dt>Dónde vive</dt><dd>${esc(p.habitat)}</dd>
          <dt>Uso</dt><dd>${esc(p.uso)}</dd>
          <dt>Clave</dt><dd>${esc(p.dato)}</dd>
        </dl>
        <div class="credito" id="m-credito"></div>
      </div>`;
    $("#modal").hidden = false;
    const f = await getFoto(p);
    const box = $("#m-foto");
    if (!box) return;
    if (f) {
      box.innerHTML = ""; box.appendChild(imgConFallback(f, p.es));
      $("#m-credito").innerHTML = `Foto e información ampliada: <a href="${esc(f.page)}" target="_blank" rel="noopener">artículo de Wikipedia</a> (Wikimedia Commons).`;
    } else box.innerHTML = `<span class="cargando">${TIPO_ICO[p.tipo] || "🌱"} Sin foto disponible</span>`;
  }

  // ───────────── Fallos ─────────────
  function plantasFalladas() {
    return Object.entries(fallos).sort((a, b) => b[1] - a[1])
      .map(([sci, n]) => ({ p: PLANTAS.find((q) => q.sci === sci), n })).filter((x) => x.p);
  }
  function pintarFallos() {
    const cont = $("#fallos-lista");
    cont.innerHTML = "";
    const lista = plantasFalladas();
    $("#test-fallos").disabled = lista.length === 0;
    if (!lista.length) { cont.innerHTML = '<p class="hint">Todavía no tienes fallos guardados. ¡Haz un test!</p>'; return; }
    lista.forEach(({ p, n }) => cont.appendChild(fichaCard(p, `<span class="tag fallos">${n} fallo${n > 1 ? "s" : ""}</span>`)));
    cargarThumbs(cont);
  }

  // ───────────── Inicio ─────────────
  function chipsSimples(cont, items, esOn, onClick) {
    cont.innerHTML = "";
    items.forEach((it) => {
      const b = el("button", { class: "chip" + (esOn(it) ? " on" : ""), type: "button" }, it.html);
      b.addEventListener("click", () => { onClick(it); });
      cont.appendChild(b);
    });
  }
  function pintarInicio() {
    chipsSimples($("#modos"), MODOS.map((m) => ({ ...m, html: `<span class="ico">${m.ico}</span>${m.txt}` })),
      (m) => m.id === estado.modo, (m) => { estado.modo = m.id; pintarInicio(); });
    chipsSimples($("#tipos"), TIPOS.map((t) => ({ t, html: `<span class="ico">${TIPO_ICO[t]}</span>${t}` })),
      (x) => estado.tipos.has(x.t), (x) => { toggle(estado.tipos, x.t); pintarInicio(); });
    chipsSimples($("#origenes"), ORIGENES.map((o) => ({ o, html: o })),
      (x) => estado.origenes.has(x.o), (x) => { toggle(estado.origenes, x.o); pintarInicio(); });
    chipsSimples($("#formas"), FORMAS.map((f) => ({ ...f, html: f.txt })),
      (f) => f.id === estado.forma, (f) => { estado.forma = f.id; pintarInicio(); });
    $("#hint-escribir").hidden = estado.forma !== "escribir";
    const n = plantasFiltradas().length;
    $("#contador").textContent = `${n} plantas seleccionadas de ${PLANTAS.length}` + (estado.modo === "rasgos" && estado.forma === "escribir" ? " · este modo solo funciona tipo test" : "");
    $("#empezar").disabled = n === 0;
    const pct = stats.respondidas ? Math.round((stats.aciertos / stats.respondidas) * 100) : 0;
    $("#stats").innerHTML = `
      <div class="stat"><b>${stats.tests}</b><span>tests</span></div>
      <div class="stat"><b>${stats.respondidas}</b><span>preguntas</span></div>
      <div class="stat"><b>${pct}%</b><span>aciertos</span></div>`;
  }
  function toggle(set, v) { if (set.has(v)) { if (set.size > 1) set.delete(v); } else set.add(v); }

  // ───────────── Navegación ─────────────
  function ir(vista) {
    document.querySelectorAll(".view").forEach((v) => { v.hidden = v.id !== vista; });
    document.querySelectorAll(".topbar nav button").forEach((b) => {
      const go = b.dataset.go;
      b.classList.toggle("active", go === vista || (go === "inicio" && ["quiz", "resultados"].includes(vista)));
    });
    if (vista === "inicio") pintarInicio();
    if (vista === "fichas") pintarFichas();
    if (vista === "fallos") pintarFallos();
    window.scrollTo(0, 0);
  }

  // ───────────── Eventos ─────────────
  document.addEventListener("click", (e) => {
    const go = e.target.closest("[data-go]");
    if (go) ir(go.dataset.go);
  });
  $("#empezar").addEventListener("click", () => empezar(plantasFiltradas()));
  $("#siguiente").addEventListener("click", siguiente);
  $("#q-form").addEventListener("submit", responderEscrito);
  $("#salir").addEventListener("click", () => { if (estado.i === 0 || confirmarSalir()) ir("inicio"); });
  $("#repetir").addEventListener("click", () => { const c = estado.ultimaConfig; if (c) empezar(c.lista, c.modo, c.num); });
  $("#repasar-fallos-test").addEventListener("click", () => {
    const lista = estado.preguntas.filter((q) => !q.ok).map((q) => q.p);
    empezar(lista, estado.ultimaConfig.modo, 0);
  });
  $("#test-fallos").addEventListener("click", () => empezar(plantasFalladas().map((x) => x.p), estado.modo, 0));
  $("#borrar-fallos").addEventListener("click", () => {
    Object.keys(fallos).forEach((k) => delete fallos[k]);
    guardar("fallos", fallos); pintarBadge(); pintarFallos();
  });
  $("#buscar").addEventListener("input", pintarFichas);
  chipsFichas();
  function chipsFichas() {
    chipsSimples($("#f-tipos"), TIPOS.map((t) => ({ t, html: `${TIPO_ICO[t]} ${t}` })),
      (x) => fTipos.has(x.t), (x) => { fTipos.has(x.t) ? fTipos.delete(x.t) : fTipos.add(x.t); chipsFichas(); pintarFichas(); });
  }
  const cerrarModal = () => { $("#modal").hidden = true; };
  $("#modal-cerrar").addEventListener("click", cerrarModal);
  $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") cerrarModal(); });

  // Teclado: 1-4 / A-D para elegir, Enter para seguir, Esc para cerrar
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cerrarModal();
    if ($("#quiz").hidden) return;
    if (e.target.tagName === "INPUT") return;
    if (estado.respondida && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); siguiente(); return; }
    const idx = "1234".indexOf(e.key) >= 0 ? "1234".indexOf(e.key) : "abcd".indexOf(e.key.toLowerCase());
    const ops = document.querySelectorAll(".opcion");
    if (idx >= 0 && ops[idx] && !estado.respondida) ops[idx].click();
  });

  let avisado = false;
  function confirmarSalir() {
    // Sin diálogos del navegador: el primer clic avisa, el segundo sale.
    if (avisado) { avisado = false; return true; }
    avisado = true;
    const b = $("#salir");
    b.textContent = "¿Seguro? Pulsa otra vez";
    setTimeout(() => { avisado = false; b.textContent = "Salir"; }, 2500);
    return false;
  }

  pintarBadge();
  ir("inicio");
})();

// Busca cada planta de data/plantas.js en iNaturalist y guarda sus fotos reales
// en data/fotos.js. También escribe data/informe-fotos.md con los nombres que
// no coinciden exactamente, para revisarlos.
// Se ejecuta solo en GitHub Actions (.github/workflows/fotos.yml).
import fs from "node:fs";
import vm from "node:vm";

const API = "https://api.inaturalist.org/v1";
const MAX_FOTOS = 8;
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

const ctx = { console };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync("data/plantas.js", "utf8") + ";this.PLANTAS = PLANTAS;", ctx);
const PLANTAS = ctx.PLANTAS;

const norm = (s) => String(s || "").toLowerCase()
  .replace(/\b(subsp|var|ssp|f)\.\s*/g, "").replace(/[×]/g, " x ").replace(/\s+/g, " ").trim();

async function getJSON(url, intentos = 4) {
  for (let i = 0; i < intentos; i++) {
    try {
      const r = await fetch(url, { headers: { "User-Agent": "flora-valenciana-fp (github.com/pac-al3/flora-valenciana)" } });
      if (r.status === 429) { await espera(5000 * (i + 1)); continue; }
      if (!r.ok) throw new Error("HTTP " + r.status);
      return await r.json();
    } catch (e) {
      if (i === intentos - 1) throw e;
      await espera(2000 * (i + 1));
    }
  }
}

const anterior = (() => {
  try {
    const c = { console }; vm.createContext(c);
    vm.runInContext(fs.readFileSync("data/fotos.js", "utf8") + ";this.FOTOS = FOTOS;", c);
    return c.FOTOS || {};
  } catch { return {}; }
})();

const resultado = {};
const informe = [];
const elegidos = []; // { sci, id, nombre, exacto }

for (const pl of PLANTAS) {
  const busca = pl.inat || pl.sci;
  if (anterior[pl.sci] && anterior[pl.sci].q === busca && anterior[pl.sci].f.length) {
    resultado[pl.sci] = anterior[pl.sci];
    continue;
  }
  try {
    const d = await getJSON(`${API}/taxa?q=${encodeURIComponent(busca)}&is_active=true&per_page=15&locale=es`);
    const res = d.results || [];
    let t = res.find((x) => norm(x.name) === norm(busca));
    let exacto = !!t;
    if (!t) t = res.find((x) => (x.matched_term && norm(x.matched_term) === norm(busca)));
    if (!t) t = res.find((x) => ["species", "hybrid", "subspecies", "variety", "genus"].includes(x.rank));
    if (!t) { informe.push(`| ${pl.es} | *${pl.sci}* | — | NO ENCONTRADA |`); }
    else {
      elegidos.push({ sci: pl.sci, id: t.id, busca });
      if (!exacto) informe.push(`| ${pl.es} | *${pl.sci}* | *${t.name}* (${t.preferred_common_name || "—"}) | nombre distinto en iNaturalist |`);
    }
  } catch (e) {
    informe.push(`| ${pl.es} | *${pl.sci}* | — | error: ${e.message} |`);
  }
  await espera(1100);
}

// Pedir los taxones en grupos de 25 para sacar todas sus fotos y el nombre en catalán
for (let i = 0; i < elegidos.length; i += 25) {
  const grupo = elegidos.slice(i, i + 25);
  try {
    const d = await getJSON(`${API}/taxa/${grupo.map((g) => g.id).join(",")}?locale=ca`);
    for (const t of d.results || []) {
      for (const g of grupo.filter((x) => x.id === t.id)) {
        const fotos = (t.taxon_photos || []).map((tp) => tp.photo).filter((f) => f && f.url);
        if (!fotos.length && t.default_photo) fotos.push(t.default_photo);
        resultado[g.sci] = {
          q: g.busca,
          id: t.id,
          n: t.name,
          ca: t.preferred_common_name || "",
          f: fotos.slice(0, MAX_FOTOS).map((f) => [
            f.url.replace(/\/(square|small|medium|thumb)\.(\w+)(\?.*)?$/, "/{s}.$2"),
            (f.attribution || "").replace(/\s+/g, " ").trim(),
          ]),
        };
      }
    }
  } catch (e) {
    grupo.forEach((g) => informe.push(`| — | *${g.sci}* | — | error al bajar fotos: ${e.message} |`));
  }
  await espera(1100);
}

// Comparar nombres en valenciano con el nombre en catalán de iNaturalist
const comparaVa = [];
const sinTilde = (s) => norm(s).normalize("NFD").replace(/[̀-ͯ]/g, "");
for (const pl of PLANTAS) {
  const r = resultado[pl.sci];
  if (!r || !r.ca) continue;
  const mios = pl.va.split("/").map((x) => sinTilde(x));
  if (!mios.some((m) => sinTilde(r.ca).includes(m) || m.includes(sinTilde(r.ca)))) comparaVa.push(`| ${pl.es} | ${pl.va} | ${r.ca} |`);
}

const sinFotos = PLANTAS.filter((pl) => !resultado[pl.sci] || !resultado[pl.sci].f.length).map((pl) => pl.sci);

fs.writeFileSync("data/fotos.js",
  "/* Generado automáticamente desde iNaturalist por scripts/fotos.mjs. No editar a mano.\n" +
  "   Fotos con licencia de sus autores (ver atribución de cada una). {s} = square|small|medium|large|original */\n" +
  "const FOTOS = " + JSON.stringify(resultado) + ";\n");

fs.writeFileSync("data/informe-fotos.md",
  `# Informe de fotos (${new Date().toISOString().slice(0, 10)})\n\n` +
  `Plantas: ${PLANTAS.length} · con fotos: ${PLANTAS.length - sinFotos.length} · sin fotos: ${sinFotos.length}\n\n` +
  (sinFotos.length ? `Sin fotos: ${sinFotos.join(", ")}\n\n` : "") +
  `## Nombres científicos a revisar\n\n| Planta | Nombre en la web | iNaturalist | Nota |\n|---|---|---|---|\n${informe.join("\n") || "| — | — | — | Todo coincide |"}\n\n` +
  `## Valenciano distinto del nombre catalán de iNaturalist (orientativo)\n\n| Planta | Valenciano en la web | Catalán en iNaturalist |\n|---|---|---|\n${comparaVa.join("\n") || "| — | — | — |"}\n`);

console.log(`Listo: ${Object.keys(resultado).length} plantas con datos, ${sinFotos.length} sin fotos, ${informe.length} avisos.`);

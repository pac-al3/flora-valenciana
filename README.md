# Flora Valenciana · Estudio FP Jardinería

Web para estudiar los árboles, arbustos, flores y demás plantas de la **Comunitat Valenciana** con tests y **fotos reales**.

👉 **https://pac-al3.github.io/flora-valenciana/**

## Qué tiene

- **262 especies**: árboles autóctonos y urbanos, frutales, palmeras, arbustos autóctonos y ornamentales, aromáticas, flores silvestres y de temporada, trepadoras, céspedes, plantas de dunas, saladares y ribera, endemismos e invasoras.
- Cada ficha: nombre en castellano, valenciano y científico, familia, tipo, hoja, origen, dónde vive, uso en jardinería y una clave para reconocerla.
- **Fotos reales de iNaturalist** (hasta 8 por planta: porte, hojas, flores, frutos). Se ven completas, sin recortes, y se pueden ampliar a pantalla completa con zoom (rueda, pellizco o doble toque) y arrastrar.
- **8 modos de pregunta**: por foto, nombre científico, nombre común, valenciano ↔ castellano, familia, «¿Quién soy?», hoja/tipo/origen y mixto. Tipo test o escribiendo.
- **Selector de plantas ordenado** por tipo, tema (frutales, arbolado urbano, setos, xerojardinería, litoral, flor de temporada, céspedes, tóxicas, endemismos), origen o familia, con casillas por grupo y por planta.
- **Mis fallos**: guarda lo que fallas para repasarlo.

## Añadir plantas

Edita `data/plantas.js` y añade una línea `p(...)` copiando cualquier otra. Al subir el cambio, GitHub busca solo las fotos en iNaturalist (`.github/workflows/fotos.yml`) y deja un informe en `data/informe-fotos.md` con los nombres que no coinciden.

Las fotos son de sus autores en iNaturalist, con la licencia indicada en cada una.

> Hecho para estudiar. Contrasta siempre los datos con tus apuntes del ciclo.

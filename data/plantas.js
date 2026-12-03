/*
  Fichas de plantas para estudiar FP de Jardinería en la Comunitat Valenciana.

  Cada línea p(...) es una planta, con este orden:
    p(castellano, valenciano, científico, familia, tipo, hoja, origen, dónde vive, uso, clave, temas)

  tipo:   Árbol | Palmera | Arbusto | Mata aromática | Trepadora | Flor / herbácea |
          Gramínea / césped | Suculenta / cactus | Acuática / palustre
  hoja:   Perenne | Caduca | Marcescente | Anual
  origen: Autóctona | Cultivada / ornamental | Invasora
  temas (opcional, separados por espacios):
          frutal urbano seto litoral endemismo toxica cesped temporada xero
          (xero = xerojardinería / muy poco riego)

  Para cambiar la búsqueda de fotos de una planta, añade al final { inat: "nombre en iNaturalist" }.
*/
const PLANTAS = [];
function p(es, va, sci, fam, tipo, hoja, origen, habitat, uso, dato, temas = "", extra = {}) {
  PLANTAS.push({ es, va, sci, fam, tipo, hoja, origen, habitat, uso, dato, temas: temas ? temas.split(" ") : [], ...extra });
}

/* ═════════════ ÁRBOLES AUTÓCTONOS ═════════════ */
p("Pino carrasco", "Pi blanc", "Pinus halepensis", "Pinaceae", "Árbol", "Perenne", "Autóctona",
  "Litoral e interior bajo, sobre suelos calizos. Es el pino más extendido de la Comunitat.",
  "Repoblaciones, sombra en parques secos, taludes.",
  "Corteza gris y piñas con pedúnculo curvado que se quedan años en el árbol. Aguanta muy bien la sequía.", "xero");
p("Pino piñonero", "Pi pinyer", "Pinus pinea", "Pinaceae", "Árbol", "Perenne", "Autóctona",
  "Suelos arenosos y zonas litorales.",
  "Árbol de sombra en parques grandes por su copa ancha.",
  "Copa en forma de sombrilla y piñas grandes y redondeadas con piñones comestibles.", "litoral");
p("Pino rodeno", "Pi rodeno / pinastre", "Pinus pinaster", "Pinaceae", "Árbol", "Perenne", "Autóctona",
  "Suelos silíceos (rodeno, arenisca roja), como en la Serra Calderona y la Serra d'Espadà.",
  "Repoblación en suelos ácidos.",
  "Acículas largas y gruesas y corteza muy agrietada de color rojizo.");
p("Pino laricio / salgareño", "Pinassa", "Pinus nigra subsp. salzmannii", "Pinaceae", "Árbol", "Perenne", "Autóctona",
  "Montaña media del interior (Els Ports, Penyagolosa, Javalambre).",
  "Repoblación de montaña.",
  "Acículas largas, rígidas y de color verde oscuro; tronco recto.", "", { inat: "Pinus nigra" });
p("Pino silvestre / albar", "Pi roig", "Pinus sylvestris", "Pinaceae", "Árbol", "Perenne", "Autóctona",
  "Zonas altas y frías del interior, como Penyagolosa.",
  "Repoblación de alta montaña.",
  "La parte alta del tronco tiene la corteza de color asalmonado o anaranjado; acículas cortas y azuladas.");
p("Encina / carrasca", "Carrasca", "Quercus ilex", "Fagaceae", "Árbol", "Perenne", "Autóctona",
  "Bosque mediterráneo del interior y la costa; vegetación potencial de gran parte del territorio.",
  "Árbol de sombra muy rústico, setos, ejemplares aislados.",
  "Hojas coriáceas, verde oscuro por el haz y grisáceas por el envés. Da bellotas.", "xero");
p("Quejigo", "Roure valencià / galer", "Quercus faginea", "Fagaceae", "Árbol", "Marcescente", "Autóctona",
  "Umbrías y montaña media del interior.",
  "Repoblación y parques de clima fresco.",
  "Es marcescente: las hojas se secan en otoño pero se quedan en el árbol hasta la primavera.");
p("Alcornoque", "Surera", "Quercus suber", "Fagaceae", "Árbol", "Perenne", "Autóctona",
  "Suelos silíceos; el gran alcornocal valenciano está en la Serra d'Espadà.",
  "Ejemplar aislado en parques, producción de corcho.",
  "Su corteza gruesa es el corcho, que se extrae sin matar el árbol.");
p("Algarrobo", "Garrofer", "Ceratonia siliqua", "Fabaceae", "Árbol", "Perenne", "Autóctona",
  "Litoral y prelitoral cálido, en bancales de secano.",
  "Árbol de sombra muy resistente a la sequía.",
  "Su fruto es la garrofa. Hay pies masculinos, femeninos y hermafroditas.", "xero frutal");
p("Almez", "Lledoner", "Celtis australis", "Cannabaceae", "Árbol", "Caduca", "Autóctona",
  "Barrancos y riberas; muy plantado en calles y plazas.",
  "Arbolado de alineación muy resistente.",
  "Hojas con borde aserrado y punta alargada. Sus frutos negros (lledons) se comen.", "urbano");
p("Fresno", "Freixe", "Fraxinus angustifolia", "Oleaceae", "Árbol", "Caduca", "Autóctona",
  "Riberas y suelos húmedos.",
  "Arbolado de alineación y parques.",
  "Hojas compuestas (imparipinnadas) y yemas de color marrón oscuro.", "urbano");
p("Fresno de flor", "Freixe de flor", "Fraxinus ornus", "Oleaceae", "Árbol", "Caduca", "Autóctona",
  "Barrancos frescos de montaña.",
  "Árbol ornamental por su floración blanca.",
  "A diferencia de otros fresnos, tiene flores blancas muy vistosas en primavera.");
p("Olmo", "Om", "Ulmus minor", "Ulmaceae", "Árbol", "Caduca", "Autóctona",
  "Riberas, plazas de pueblos y caminos.",
  "Antiguo árbol de plazas, hoy limitado por la grafiosis.",
  "Hoja con la base asimétrica. Muchos murieron por la grafiosis, una enfermedad causada por un hongo.");
p("Álamo blanco", "Àlber", "Populus alba", "Salicaceae", "Árbol", "Caduca", "Autóctona",
  "Riberas y sotos de ríos.",
  "Pantallas cortavientos y zonas húmedas.",
  "El envés de la hoja es blanco y algodonoso; con viento el árbol parece plateado.");
p("Chopo negro", "Xop", "Populus nigra", "Salicaceae", "Árbol", "Caduca", "Autóctona",
  "Riberas de ríos del interior.",
  "Alineaciones y riberas.",
  "Hojas triangulares (romboidales) verdes por las dos caras.");
p("Álamo temblón", "Trèmol", "Populus tremula", "Salicaceae", "Árbol", "Caduca", "Autóctona",
  "Montaña fresca del interior norte, en barrancos y laderas húmedas.",
  "Grupos en jardines de clima fresco.",
  "Hojas redondeadas con pecíolo aplanado: tiemblan con la menor brisa.");
p("Sauce blanco", "Salze blanc", "Salix alba", "Salicaceae", "Árbol", "Caduca", "Autóctona",
  "Orillas de ríos y acequias.",
  "Fijación de taludes en riberas.",
  "Hojas estrechas y alargadas con pelos plateados. Enraíza muy fácil por esqueje.");
p("Sarga", "Sarga", "Salix eleagnos", "Salicaceae", "Arbusto", "Caduca", "Autóctona",
  "Graveras y orillas de ríos de montaña.",
  "Bioingeniería: estabilizar orillas con estacas vivas.",
  "Hojas muy estrechas, blanquecinas por debajo, con el borde enrollado.");
p("Aliso", "Vern", "Alnus glutinosa", "Betulaceae", "Árbol", "Caduca", "Autóctona",
  "Ríos con agua permanente en suelos silíceos del norte (Espadà, Millars).",
  "Restauración de riberas.",
  "Fija nitrógeno en sus raíces. Da unas pequeñas piñitas leñosas aunque no es una conífera.");
p("Tilo", "Til·ler", "Tilia platyphyllos", "Malvaceae", "Árbol", "Caduca", "Autóctona",
  "Barrancos frescos de montaña (Els Ports, Penyagolosa); escaso.",
  "Árbol de sombra en parques y paseos de clima fresco.",
  "Hojas acorazonadas y flores olorosas unidas a una bráctea alargada; con ellas se hace la tila.");
p("Arce de Granada", "Auró / blada", "Acer opalus subsp. granatense", "Sapindaceae", "Árbol", "Caduca", "Autóctona",
  "Montaña media, barrancos frescos.",
  "Ornamental por su color en otoño.",
  "Hojas palmeadas con 5 lóbulos y frutos alados dobles (disámaras).", "", { inat: "Acer opalus" });
p("Arce de Montpellier", "Auró negre", "Acer monspessulanum", "Sapindaceae", "Árbol", "Caduca", "Autóctona",
  "Montaña media calcárea del interior.",
  "Árbol pequeño ornamental resistente a la sequía.",
  "Hojas pequeñas con solo 3 lóbulos redondeados.");
p("Serbal", "Server", "Sorbus domestica", "Rosaceae", "Árbol", "Caduca", "Autóctona",
  "Montaña media, a menudo cerca de masías.",
  "Frutal rústico y ornamental.",
  "Hojas compuestas; sus frutos (serbas) se comen cuando están muy maduros.", "frutal");
p("Mostajo", "Moixera", "Sorbus aria", "Rosaceae", "Árbol", "Caduca", "Autóctona",
  "Roquedos y bosques de montaña.",
  "Árbol ornamental de montaña.",
  "Hojas simples, verdes por arriba y blancas y algodonosas por debajo; frutos rojos.");
p("Tejo", "Teix", "Taxus baccata", "Taxaceae", "Árbol", "Perenne", "Autóctona",
  "Barrancos umbríos de alta montaña; es escaso.",
  "Setos formales y topiaria.",
  "Toda la planta es muy tóxica salvo la parte roja carnosa (arilo) que rodea la semilla.", "toxica seto");
p("Sabina albar", "Savina albar", "Juniperus thurifera", "Cupressaceae", "Árbol", "Perenne", "Autóctona",
  "Parameras frías del interior, como el Racó d'Ademús.",
  "Conservación; árbol de crecimiento muy lento.",
  "Es una reliquia de climas antiguos; puede vivir muchos siglos.");

/* ═════════════ ARBUSTOS AUTÓCTONOS ═════════════ */
p("Coscoja", "Coscoll", "Quercus coccifera", "Fagaceae", "Arbusto", "Perenne", "Autóctona",
  "Matorral mediterráneo seco, muy frecuente en garrigas.",
  "Restauración de zonas degradadas y setos rústicos.",
  "Hojas pequeñas, brillantes por las dos caras y con el borde pinchudo. Rebrota muy bien tras los incendios.", "xero");
p("Acebuche", "Ullastre", "Olea europaea var. sylvestris", "Oleaceae", "Arbusto", "Perenne", "Autóctona",
  "Matorral termomediterráneo cerca de la costa.",
  "Setos y jardín de bajo consumo de agua.",
  "Es el olivo silvestre: más pequeño, ramas espinosas y aceitunas diminutas.", "xero seto", { inat: "Olea europaea sylvestris" });
p("Taray", "Tamariu / tamarit", "Tamarix gallica", "Tamaricaceae", "Arbusto", "Caduca", "Autóctona",
  "Suelos salinos, saladares y desembocaduras.",
  "Jardinería costera y suelos con sal.",
  "Hojas diminutas como escamas y racimos de flores rosadas.", "litoral");
p("Madroño", "Arboç", "Arbutus unedo", "Ericaceae", "Arbusto", "Perenne", "Autóctona",
  "Umbrías y suelos silíceos.",
  "Arbusto ornamental muy decorativo en otoño.",
  "En otoño tiene a la vez flores blancas acampanadas y frutos rojos (madroños).");
p("Acebo", "Grèvol", "Ilex aquifolium", "Aquifoliaceae", "Arbusto", "Perenne", "Autóctona",
  "Umbrías de montaña del interior norte; especie protegida.",
  "Ornamental de sombra.",
  "Hojas brillantes con espinas y frutos rojos en invierno (solo en los pies femeninos).", "toxica");
p("Enebro de la miera", "Càdec", "Juniperus oxycedrus", "Cupressaceae", "Arbusto", "Perenne", "Autóctona",
  "Matorrales y pinares del interior.",
  "Jardín de rocalla y bajo mantenimiento.",
  "Hojas en aguja con dos líneas blancas por arriba y frutos (gálbulos) rojizos.", "xero");
p("Enebro común", "Ginebre", "Juniperus communis", "Cupressaceae", "Arbusto", "Perenne", "Autóctona",
  "Montaña media y alta del interior.",
  "Rocallas y jardín de montaña.",
  "Hojas en aguja con una sola banda blanca y gálbulos negro-azulados (se usan para la ginebra).");
p("Sabina negral", "Savina", "Juniperus phoenicea", "Cupressaceae", "Arbusto", "Perenne", "Autóctona",
  "Roquedos, acantilados y dunas litorales.",
  "Rocallas y jardines costeros.",
  "Hojas en forma de escama pegadas a la rama, como un ciprés.", "litoral xero");
p("Lentisco", "Llentiscle", "Pistacia lentiscus", "Anacardiaceae", "Arbusto", "Perenne", "Autóctona",
  "Matorral litoral y prelitoral.",
  "Setos, jardín xerófilo, restauración.",
  "Hojas compuestas paripinnadas (número par de foliolos) y olor a resina.", "seto xero");
p("Cornicabra", "Noguerola", "Pistacia terebinthus", "Anacardiaceae", "Arbusto", "Caduca", "Autóctona",
  "Montaña media, matorrales y bordes de bosque.",
  "Patrón para injertar pistacheros.",
  "Le salen agallas con forma de cuerno de cabra, de ahí su nombre.");
p("Zumaque", "Sumac", "Rhus coriaria", "Anacardiaceae", "Arbusto", "Caduca", "Autóctona",
  "Bancales abandonados y laderas de montaña.",
  "Arbusto ornamental por su color rojo en otoño.",
  "Hojas compuestas con foliolos dentados; antiguamente se usaba para curtir pieles.");
p("Aladierno", "Aladern", "Rhamnus alaternus", "Rhamnaceae", "Arbusto", "Perenne", "Autóctona",
  "Matorral y bosque mediterráneo.",
  "Setos libres y jardín de bajo riego.",
  "Hojas alternas, brillantes y con borde algo dentado; frutos rojos que pasan a negros.", "seto xero");
p("Espino negro", "Arç negre", "Rhamnus lycioides", "Rhamnaceae", "Arbusto", "Perenne", "Autóctona",
  "Matorral seco y soleado.",
  "Setos defensivos y restauración.",
  "Ramas acabadas en espina y hojas muy estrechas.", "xero");
p("Majuelo / espino albar", "Arç blanc / espinal", "Crataegus monogyna", "Rosaceae", "Arbusto", "Caduca", "Autóctona",
  "Bordes de bosque y setos del interior.",
  "Setos y patrón de injerto.",
  "Espinoso, con flores blancas en primavera y frutos rojos (majuelas) con una sola semilla.", "seto");
p("Endrino", "Aranyoner", "Prunus spinosa", "Rosaceae", "Arbusto", "Caduca", "Autóctona",
  "Setos y bordes de bosque de montaña.",
  "Setos defensivos.",
  "Ramas espinosas que florecen en blanco antes de sacar hojas; sus frutos (endrinas) dan el pacharán.", "seto");
p("Escaramujo / rosal silvestre", "Gavarrera", "Rosa canina", "Rosaceae", "Arbusto", "Caduca", "Autóctona",
  "Setos y márgenes de bancales del interior.",
  "Patrón para injertar rosales; setos libres.",
  "Flores rosa pálido de 5 pétalos y frutos rojos (escaramujos) ricos en vitamina C.", "seto");
p("Zarzamora", "Esbarzer / romeguer", "Rubus ulmifolius", "Rosaceae", "Arbusto", "Perenne", "Autóctona",
  "Márgenes de acequias, bancales y riberas.",
  "Se controla más que se planta; da moras.",
  "Tallos arqueados con aguijones y hojas compuestas de 3-5 foliolos, blanquecinas por debajo.");
p("Guillomo", "Corner", "Amelanchier ovalis", "Rosaceae", "Arbusto", "Caduca", "Autóctona",
  "Roquedos calizos de montaña.",
  "Rocallas y jardín de montaña.",
  "Flores blancas de pétalos estrechos en primavera y frutos negro-azulados comestibles.");
p("Cornejo", "Sanguinyol", "Cornus sanguinea", "Cornaceae", "Arbusto", "Caduca", "Autóctona",
  "Riberas y barrancos húmedos del interior.",
  "Setos libres; sus ramas son rojas en invierno.",
  "Hojas opuestas con nervios curvados que siguen el borde de la hoja.", "seto");
p("Saúco", "Saüc", "Sambucus nigra", "Adoxaceae (Viburnaceae)", "Arbusto", "Caduca", "Autóctona",
  "Riberas, fuentes y lugares húmedos.",
  "Setos libres en zonas húmedas.",
  "Grandes ramilletes planos de flores blancas y frutos negros. Las partes verdes son tóxicas.", "toxica");
p("Mirto / arrayán", "Murta", "Myrtus communis", "Myrtaceae", "Arbusto", "Perenne", "Autóctona",
  "Barrancos frescos y zonas silíceas.",
  "Setos recortados y borduras.",
  "Hojas aromáticas con puntitos translúcidos (glándulas) al mirarlas a contraluz.", "seto");
p("Labiérnago", "Aladern de fulla estreta", "Phillyrea angustifolia", "Oleaceae", "Arbusto", "Perenne", "Autóctona",
  "Matorral mediterráneo.",
  "Setos y jardín de bajo riego.",
  "Hojas opuestas y estrechas (no confundir con el aladierno, que las tiene alternas).", "seto xero");
p("Durillo", "Marfull / llorer bord", "Viburnum tinus", "Adoxaceae (Viburnaceae)", "Arbusto", "Perenne", "Autóctona",
  "Umbrías y barrancos.",
  "Setos y macizos de sombra; florece en invierno.",
  "Ramilletes de flores blancas en invierno y frutos azul metálico.", "seto");
p("Laurel", "Llorer", "Laurus nobilis", "Lauraceae", "Arbusto", "Perenne", "Autóctona",
  "Barrancos húmedos; muy cultivado.",
  "Setos, topiaria y aromática.",
  "Sus hojas se usan como condimento. Es planta dioica (pies macho y hembra).", "seto");
p("Adelfa", "Baladre", "Nerium oleander", "Apocynaceae", "Arbusto", "Perenne", "Autóctona",
  "Ramblas y cauces secos del sur.",
  "Medianas de autovías y jardines secos.",
  "Toda la planta es muy tóxica. Hojas en grupos de tres (verticiladas).", "toxica xero urbano");
p("Adelfilla", "Matabou", "Bupleurum fruticosum", "Apiaceae", "Arbusto", "Perenne", "Autóctona",
  "Umbrías y barrancos de montaña media.",
  "Arbusto ornamental de flor amarilla en verano.",
  "Hojas enteras azuladas y flores amarillas en umbela, poco frecuente en un arbusto.");
p("Retama / gayomba", "Ginesta", "Spartium junceum", "Fabaceae", "Arbusto", "Caduca", "Autóctona",
  "Taludes, bordes de caminos y barrancos.",
  "Taludes y jardín de bajo riego.",
  "Tallos verdes, finos y casi sin hojas; flores amarillas muy olorosas en primavera. Es tóxica.", "xero toxica");
p("Aliaga", "Argilaga", "Ulex parviflorus", "Fabaceae", "Arbusto", "Perenne", "Autóctona",
  "Matorrales degradados, sobre todo tras incendios.",
  "Restauración de suelos.",
  "Muy espinosa, con flores amarillas. Es de las primeras en colonizar después de un incendio.", "xero");
p("Albaida", "Albada", "Anthyllis cytisoides", "Fabaceae", "Arbusto", "Perenne", "Autóctona",
  "Laderas secas y soleadas del litoral sur.",
  "Jardín xerófilo y control de la erosión.",
  "Aspecto blanquecino por los pelos de hojas y tallos; flores amarillas.", "xero");
p("Jara blanca", "Estepa blanca", "Cistus albidus", "Cistaceae", "Arbusto", "Perenne", "Autóctona",
  "Matorral calizo soleado.",
  "Macizos de jardín mediterráneo.",
  "Hojas blanquecinas y aterciopeladas y flores rosas con pétalos arrugados.", "xero");
p("Jara negra / jaguarzo negro", "Estepa negra", "Cistus monspeliensis", "Cistaceae", "Arbusto", "Perenne", "Autóctona",
  "Suelos silíceos y zonas quemadas.",
  "Restauración y jardín seco.",
  "Hojas estrechas, oscuras y pegajosas; flores blancas pequeñas.", "xero");
p("Jaguarzo morisco", "Estepa borrera", "Cistus salviifolius", "Cistaceae", "Arbusto", "Perenne", "Autóctona",
  "Matorral y claros de pinar.",
  "Rocallas y taludes.",
  "Hojas parecidas a la salvia y flores blancas con el centro amarillo.", "xero");
p("Romero macho", "Romer mascle", "Cistus clusii", "Cistaceae", "Arbusto", "Perenne", "Autóctona",
  "Matorral calizo seco, a menudo junto al romero.",
  "Restauración de zonas secas.",
  "Se parece mucho al romero, pero no huele igual y tiene flores blancas de jara.", "xero");
p("Jara de Cartagena", "Estepa de Cartagena", "Cistus heterophyllus subsp. carthaginensis", "Cistaceae", "Arbusto", "Perenne", "Autóctona",
  "Muy pocos ejemplares silvestres en Valencia y Murcia.",
  "Conservación: especie en peligro de extinción.",
  "Flores de color rosa intenso. Se conserva gracias a viveros que la reproducen.", "endemismo", { inat: "Cistus heterophyllus" });
p("Brezo de invierno", "Bruc", "Erica multiflora", "Ericaceae", "Arbusto", "Perenne", "Autóctona",
  "Matorral calizo.",
  "Rocallas; florece cuando hay pocas flores.",
  "Hojas en forma de aguja y flores rosadas en otoño-invierno.");
p("Brezo blanco", "Bruc boal", "Erica arborea", "Ericaceae", "Arbusto", "Perenne", "Autóctona",
  "Suelos silíceos (rodeno) con algo de humedad.",
  "Jardín de suelo ácido.",
  "Flores blancas diminutas en primavera; de su cepa se hacían pipas de fumar.");
p("Torvisco", "Matapoll", "Daphne gnidium", "Thymelaeaceae", "Arbusto", "Perenne", "Autóctona",
  "Matorral y claros de pinar.",
  "Jardín naturalizado (con cuidado por su toxicidad).",
  "Muy tóxico. Corteza muy fibrosa que no se rompe al doblar y frutos rojos.", "toxica");
p("Bufalaga", "Bufalaga", "Thymelaea hirsuta", "Thymelaeaceae", "Arbusto", "Perenne", "Autóctona",
  "Arenales y saladares del litoral.",
  "Jardinería costera muy seca.",
  "Ramas colgantes cubiertas de hojitas carnosas pegadas como escamas, blancas por dentro.", "litoral xero");
p("Emborrachacabras", "Roldor", "Coriaria myrtifolia", "Coriariaceae", "Arbusto", "Caduca", "Autóctona",
  "Márgenes de bancales y barrancos.",
  "No se planta por ser muy tóxica.",
  "Frutos negros muy venenosos, parecidos a moras. Hojas opuestas con tres nervios.", "toxica");
p("Orgaza", "Salat blanc", "Atriplex halimus", "Amaranthaceae", "Arbusto", "Perenne", "Autóctona",
  "Saladares, ramblas y litoral.",
  "Setos en la costa y suelos con sal; cortafuegos verde.",
  "Hojas plateadas con sabor salado. Aguanta muy bien la sal y la sequía.", "litoral seto xero");
p("Rusco", "Galzeran / brusc", "Ruscus aculeatus", "Asparagaceae", "Arbusto", "Perenne", "Autóctona",
  "Sotobosque umbrío.",
  "Planta de sombra y verde de corte.",
  "Lo que parecen hojas pinchudas son tallos aplanados (cladodios); la flor sale en medio.");
p("Esparraguera", "Esparreguera", "Asparagus acutifolius", "Asparagaceae", "Trepadora", "Perenne", "Autóctona",
  "Matorral y bosque mediterráneo.",
  "Jardín naturalizado; da espárragos trigueros.",
  "Tallos con pequeñas agujas verdes (cladodios) y frutos negros.");
p("Boj", "Boix", "Buxus sempervirens", "Buxaceae", "Arbusto", "Perenne", "Autóctona",
  "Montaña del interior norte.",
  "Setos bajos, borduras y topiaria clásica.",
  "Hojas pequeñas, opuestas y brillantes. Le afecta mucho la polilla del boj (Cydalima perspectalis).", "seto toxica");

/* ═════════════ MATAS AROMÁTICAS ═════════════ */
p("Romero", "Romer", "Salvia rosmarinus", "Lamiaceae", "Mata aromática", "Perenne", "Autóctona",
  "Matorral calizo de toda la Comunitat.",
  "Borduras, rocallas, setos bajos y planta melífera.",
  "Antes se llamaba Rosmarinus officinalis. Hojas lineares con el envés blanquecino y flores azuladas.", "xero seto");
p("Tomillo", "Timó / farigola", "Thymus vulgaris", "Lamiaceae", "Mata aromática", "Perenne", "Autóctona",
  "Matorral seco y soleado.",
  "Rocallas, tapizante en jardín seco, culinaria.",
  "Mata baja con hojas diminutas de bordes enrollados; flores blancas o rosadas.", "xero");
p("Pebrella", "Pebrella", "Thymus piperella", "Lamiaceae", "Mata aromática", "Perenne", "Autóctona",
  "Montañas calizas del sur de Valencia y norte de Alicante.",
  "Condimento típico valenciano (olivas, guisos); rocallas.",
  "Endemismo valenciano. Hojitas redondeadas y sabor picante, como a pimienta.", "endemismo xero");
p("Ajedrea", "Sajolida", "Satureja montana", "Lamiaceae", "Mata aromática", "Perenne", "Autóctona",
  "Montaña media caliza.",
  "Aromática para aliñar olivas; rocallas.",
  "Hojas estrechas y puntiagudas y flores blancas o lilas a finales de verano.", "xero");
p("Espliego / lavanda", "Espígol", "Lavandula latifolia", "Lamiaceae", "Mata aromática", "Perenne", "Autóctona",
  "Montaña media calcárea del interior.",
  "Macizos y borduras aromáticas.",
  "Espigas largas de flores lilas en verano sobre tallos largos.", "xero");
p("Cantueso", "Tomaní / cap d'ase", "Lavandula stoechas", "Lamiaceae", "Mata aromática", "Perenne", "Autóctona",
  "Suelos silíceos (rodeno).",
  "Macizos y rocallas en suelo ácido.",
  "La espiga acaba en un penacho de brácteas moradas que parecen orejas.", "xero");
p("Alhucema rizada / lavanda dentada", "Espígol dentat", "Lavandula dentata", "Lamiaceae", "Mata aromática", "Perenne", "Autóctona",
  "Laderas cálidas del sur de Alicante.",
  "Borduras y macizos; florece casi todo el año.",
  "Hojas con el borde dentado como un peine y espigas lilas con penacho pequeño.", "xero");
p("Lavanda fina", "Lavanda / espígol fi", "Lavandula angustifolia", "Lamiaceae", "Mata aromática", "Perenne", "Cultivada / ornamental",
  "Jardines y cultivos para esencia.",
  "Borduras aromáticas y jardines de mariposas.",
  "Espigas cortas y compactas de color violeta y hojas estrechas grisáceas.", "xero");
p("Salvia de montaña", "Sàlvia", "Salvia lavandulifolia", "Lamiaceae", "Mata aromática", "Perenne", "Autóctona",
  "Montaña media calcárea.",
  "Aromática y medicinal en jardín seco.",
  "Hojas grisáceas y rugosas y flores azul-violeta.", "xero");
p("Orégano", "Orenga", "Origanum vulgare", "Lamiaceae", "Mata aromática", "Perenne", "Autóctona",
  "Bordes de bosque y prados de montaña.",
  "Huerto de aromáticas.",
  "Tallos rojizos, hojas ovaladas y ramilletes de flores rosadas.");
p("Hierbabuena", "Herba-sana / menta", "Mentha spicata", "Lamiaceae", "Mata aromática", "Perenne", "Cultivada / ornamental",
  "Huertos y zonas húmedas.",
  "Aromática en maceta o zonas con riego.",
  "Tallos de sección cuadrada y hojas opuestas muy olorosas. Se extiende mucho por estolones.");
p("Albahaca", "Alfàbega", "Ocimum basilicum", "Lamiaceae", "Mata aromática", "Anual", "Cultivada / ornamental",
  "Macetas en balcones y huertos.",
  "Aromática de temporada.",
  "Muy tradicional en Valencia: en Bétera se celebra la fiesta de las alfàbegues gigantes.", "temporada");
p("Hierba luisa", "Maria lluïsa", "Aloysia citrodora", "Verbenaceae", "Mata aromática", "Caduca", "Cultivada / ornamental",
  "Patios y huertos.",
  "Aromática para infusiones.",
  "Hojas en grupos de tres con un fuerte olor a limón al frotarlas.");
p("Ruda", "Ruda", "Ruta graveolens", "Rutaceae", "Mata aromática", "Perenne", "Cultivada / ornamental",
  "Huertos, masías y márgenes.",
  "Planta tradicional de jardín y huerto.",
  "Hojas azuladas muy divididas y flores amarillas. Su savia, con el sol, quema la piel.", "toxica");
p("Té de roca", "Te de roca", "Jasonia glutinosa", "Asteraceae", "Mata aromática", "Perenne", "Autóctona",
  "Grietas de rocas calizas de montaña.",
  "Infusión tradicional; rocallas.",
  "Mata pegajosa y aromática con cabezuelas amarillas sin pétalos.", "xero", { inat: "Chiliadenus glutinosus" });
p("Santolina / abrótano hembra", "Espernallac", "Santolina chamaecyparissus", "Asteraceae", "Mata aromática", "Perenne", "Autóctona",
  "Terrenos secos y pedregosos.",
  "Borduras grises recortadas y rocallas.",
  "Follaje gris plateado y flores amarillas en botón, sin pétalos.", "xero");
p("Siempreviva amarilla", "Sempreviva", "Helichrysum stoechas", "Asteraceae", "Mata aromática", "Perenne", "Autóctona",
  "Dunas, matorrales y suelos pobres.",
  "Rocallas y flor seca.",
  "Sus flores amarillas secas duran mucho tiempo sin estropearse; huele a curry.", "xero litoral");
p("Olivilla", "Olivella", "Teucrium fruticans", "Lamiaceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Jardines secos y costeros.",
  "Setos recortados grises de bajo riego.",
  "Hojas verde-grisáceas por arriba y blancas por debajo; flores azul pálido.", "seto xero litoral");

/* ═════════════ FLORA DE DUNAS, LITORAL Y RIBERA ═════════════ */
p("Azucena de mar", "Lliri de mar", "Pancratium maritimum", "Amaryllidaceae", "Flor / herbácea", "Perenne", "Autóctona",
  "Dunas litorales.",
  "Restauración dunar; está protegida, no se puede arrancar.",
  "Florece en pleno verano con flores blancas muy perfumadas que se abren al atardecer.", "litoral");
p("Barrón", "Borró", "Ammophila arenaria", "Poaceae", "Gramínea / césped", "Perenne", "Autóctona",
  "Dunas móviles de primera línea de playa.",
  "Fijación y regeneración de dunas.",
  "Sus raíces y rizomas atrapan la arena y ayudan a formar las dunas.", "litoral");
p("Hinojo marino", "Fonoll marí", "Crithmum maritimum", "Apiaceae", "Flor / herbácea", "Perenne", "Autóctona",
  "Rocas y acantilados junto al mar.",
  "Jardines costeros; se come encurtido.",
  "Hojas carnosas divididas en tiras y umbelas de flores amarillo-verdosas.", "litoral");
p("Cardo de mar", "Panical marí", "Eryngium maritimum", "Apiaceae", "Flor / herbácea", "Perenne", "Autóctona",
  "Dunas y arenales de playa.",
  "Restauración dunar; protegido en muchas playas.",
  "Toda la planta es azul-plateada y espinosa, con cabezuelas azuladas.", "litoral");
p("Lechetrezna de mar", "Lleteresa marina", "Euphorbia paralias", "Euphorbiaceae", "Flor / herbácea", "Perenne", "Autóctona",
  "Dunas de primera línea.",
  "Restauración dunar.",
  "Hojas carnosas muy apretadas en el tallo. Su látex blanco es irritante.", "litoral toxica");
p("Limonium de Dufour", "Saladella", "Limonium dufourii", "Plumbaginaceae", "Flor / herbácea", "Perenne", "Autóctona",
  "Acantilados y saladares costeros valencianos.",
  "Conservación (endemismo amenazado).",
  "Es un endemismo valenciano: solo vive en unos pocos puntos de la costa.", "endemismo litoral");
p("Silene de Ifach", "Silene d'Ifac", "Silene hifacensis", "Caryophyllaceae", "Flor / herbácea", "Perenne", "Autóctona",
  "Acantilados calizos del norte de Alicante (Penyal d'Ifac, Montgó).",
  "Conservación (endemismo amenazado).",
  "Endemismo de la costa de Alicante e Ibiza, en peligro de extinción.", "endemismo litoral");
p("Sosa alacranera", "Salicorn / cirialera", "Sarcocornia fruticosa", "Amaranthaceae", "Acuática / palustre", "Perenne", "Autóctona",
  "Saladares que se encharcan (Albufera, Santa Pola, Torrevieja).",
  "Restauración de saladares.",
  "Tallos carnosos articulados, sin hojas visibles; en otoño se ponen rojizos.", "litoral");
p("Junco", "Jonc punxós", "Juncus acutus", "Juncaceae", "Acuática / palustre", "Perenne", "Autóctona",
  "Saladares, marjales y depresiones húmedas.",
  "Restauración de zonas húmedas.",
  "Matas densas de tallos cilíndricos acabados en una punta que pincha mucho.", "litoral");
p("Enea / espadaña", "Bova", "Typha angustifolia", "Typhaceae", "Acuática / palustre", "Perenne", "Autóctona",
  "Acequias, marjales y orillas de lagunas.",
  "Estanques y depuración natural del agua.",
  "Espiga marrón como un puro en lo alto del tallo; con sus hojas se hacían asientos de sillas.");
p("Carrizo", "Canyís / senill", "Phragmites australis", "Poaceae", "Acuática / palustre", "Perenne", "Autóctona",
  "Marjales, acequias y orillas (Albufera, Marjal de Pego-Oliva).",
  "Depuración de aguas y restauración.",
  "Caña fina con un gran penacho plumoso violáceo; más pequeña que la caña común.");
p("Masiega", "Mansega", "Cladium mariscus", "Cyperaceae", "Acuática / palustre", "Perenne", "Autóctona",
  "Marjales y ullals de agua dulce.",
  "Restauración de zonas húmedas.",
  "Hojas con el borde cortante como una sierra; se usaba para cubrir las barracas.");
p("Lirio amarillo", "Lliri groc", "Iris pseudacorus", "Iridaceae", "Acuática / palustre", "Perenne", "Autóctona",
  "Orillas de acequias y ríos.",
  "Estanques y bordes de agua.",
  "Hojas en espada y flores amarillas en primavera; crece con los pies en el agua.");

/* ═════════════ FLORES Y HERBÁCEAS SILVESTRES ═════════════ */
p("Esparto", "Espart", "Stipa tenacissima", "Poaceae", "Gramínea / césped", "Perenne", "Autóctona",
  "Laderas secas y soleadas del sur de Alicante.",
  "Gramínea ornamental en jardín seco y control de la erosión.",
  "Hojas enrolladas como juncos, muy resistentes; con ellas se hacía la espartería.", "xero", { inat: "Macrochloa tenacissima" });
p("Hinojo", "Fenoll", "Foeniculum vulgare", "Apiaceae", "Flor / herbácea", "Perenne", "Autóctona",
  "Cunetas, bancales abandonados y bordes de caminos.",
  "Aromática y atrayente de insectos útiles.",
  "Hojas divididas en filamentos y flores amarillas en umbela; huele a anís.");
p("Gamón", "Porrassa / gamó", "Asphodelus ramosus", "Asphodelaceae", "Flor / herbácea", "Perenne", "Autóctona",
  "Pastos y zonas sobrepastoreadas.",
  "Bulbosa ornamental para prados secos.",
  "Tallo ramificado con flores blancas de raya marrón en primavera; raíces en tubérculos.");
p("Amapola", "Rosella", "Papaver rhoeas", "Papaveraceae", "Flor / herbácea", "Anual", "Autóctona",
  "Campos de cereal, cunetas y terrenos removidos.",
  "Praderas floridas.",
  "Pétalos rojos muy finos, a menudo con una mancha negra en la base.");
p("Caléndula silvestre", "Gojat / ungla de gat", "Calendula arvensis", "Asteraceae", "Flor / herbácea", "Anual", "Autóctona",
  "Campos de cultivo y bordes de caminos.",
  "Praderas floridas y atracción de polinizadores.",
  "Flores naranjas pequeñas que se abren con el sol y se cierran de noche.");
p("Margarita común", "Margalida", "Bellis perennis", "Asteraceae", "Flor / herbácea", "Perenne", "Autóctona",
  "Prados húmedos y céspedes.",
  "Praderas y céspedes floridos.",
  "Roseta de hojas en el suelo y cabezuelas blancas con el centro amarillo.");
p("Malva", "Malva", "Malva sylvestris", "Malvaceae", "Flor / herbácea", "Perenne", "Autóctona",
  "Cunetas, solares y bordes de caminos.",
  "Planta medicinal; jardín naturalizado.",
  "Hojas redondeadas lobuladas y flores rosa-violeta con rayas oscuras.");
p("Borraja", "Borratja", "Borago officinalis", "Boraginaceae", "Flor / herbácea", "Anual", "Autóctona",
  "Huertos, bancales y cunetas.",
  "Hortaliza y planta melífera.",
  "Toda la planta tiene pelos ásperos; flores azules en forma de estrella.");
p("Cardo mariano", "Card marià", "Silybum marianum", "Asteraceae", "Flor / herbácea", "Anual", "Autóctona",
  "Solares, cunetas y bancales abandonados.",
  "Planta medicinal.",
  "Hojas grandes espinosas con manchas blancas siguiendo los nervios; flor morada.");
p("Valeriana roja", "Valeriana roja", "Centranthus ruber", "Caprifoliaceae (antes Valerianaceae)", "Flor / herbácea", "Perenne", "Autóctona",
  "Muros viejos, roquedos y taludes.",
  "Rocallas y muros; florece mucho tiempo.",
  "Ramilletes de flores rojas o rosadas con un espolón; nace en las grietas de las paredes.", "xero");
p("Boca de dragón", "Conillets", "Antirrhinum majus", "Plantaginaceae", "Flor / herbácea", "Perenne", "Autóctona",
  "Roquedos y muros; muy cultivada.",
  "Macizos de flor y flor cortada.",
  "Si aprietas la flor por los lados se abre como una boca.", "temporada");
p("Campanilla rosa", "Campaneta rosa", "Convolvulus althaeoides", "Convolvulaceae", "Flor / herbácea", "Perenne", "Autóctona",
  "Cunetas, márgenes y bancales.",
  "Tapizante en jardín naturalizado.",
  "Tallos que se enredan y flores rosas en forma de embudo.");
p("Gladiolo silvestre", "Gladiol", "Gladiolus italicus", "Iridaceae", "Flor / herbácea", "Perenne", "Autóctona",
  "Campos de cereal y bancales.",
  "Bulbosa (cormo) para praderas.",
  "Espiga de flores magenta todas hacia el mismo lado y hojas en espada.");
p("Orquídea espejo", "Abellera / mosques blaves", "Ophrys speculum", "Orchidaceae", "Flor / herbácea", "Perenne", "Autóctona",
  "Prados secos y claros de matorral calizo.",
  "Conservación: no se debe arrancar.",
  "Su labelo parece un insecto con un espejo azul brillante: engaña a los machos para que la polinicen.");
p("Orquídea piramidal", "Orquídia piramidal", "Anacamptis pyramidalis", "Orchidaceae", "Flor / herbácea", "Perenne", "Autóctona",
  "Prados y cunetas de montaña.",
  "Conservación.",
  "Inflorescencia rosa en forma de pirámide.");
p("Lirio", "Lliri blau", "Iris germanica", "Iridaceae", "Flor / herbácea", "Perenne", "Cultivada / ornamental",
  "Jardines, márgenes de bancales y cementerios.",
  "Macizos y borduras; muy resistente.",
  "Tiene rizoma; hojas en forma de espada y flores azul-violeta en primavera.", "xero");

/* ═════════════ FLOR DE TEMPORADA Y VIVACES ORNAMENTALES ═════════════ */
p("Clavel", "Clavell", "Dianthus caryophyllus", "Caryophyllaceae", "Flor / herbácea", "Perenne", "Cultivada / ornamental",
  "Macetas, balcones y cultivo de flor cortada.",
  "Flor cortada, macetas y macizos.",
  "Flor muy tradicional en las fiestas valencianas. Hojas estrechas de color verde azulado.", "temporada");
p("Geranio", "Gerani", "Pelargonium × hortorum", "Geraniaceae", "Flor / herbácea", "Perenne", "Cultivada / ornamental",
  "Balcones, patios y macetas.",
  "Planta de temporada y de balcón.",
  "Su principal plaga es la mariposa del geranio (Cacyreus marshalli), cuya oruga perfora los tallos.", "temporada");
p("Gitanilla", "Gitanetes", "Pelargonium peltatum", "Geraniaceae", "Flor / herbácea", "Perenne", "Cultivada / ornamental",
  "Balcones y jardineras colgantes.",
  "Planta colgante de balcón.",
  "Hojas carnosas y brillantes con el pecíolo en el centro (peltadas); tallos colgantes.", "temporada");
p("Clavel de moro / tagete", "Clavell de moro", "Tagetes erecta", "Asteraceae", "Flor / herbácea", "Anual", "Cultivada / ornamental",
  "Macizos de verano.",
  "Flor de temporada de verano; ahuyenta algunos nematodos.",
  "Grandes flores amarillas o naranjas y hojas divididas con un olor muy fuerte.", "temporada");
p("Caléndula", "Boixac", "Calendula officinalis", "Asteraceae", "Flor / herbácea", "Anual", "Cultivada / ornamental",
  "Macizos de invierno-primavera.",
  "Flor de temporada y medicinal.",
  "Flores naranjas grandes; versión cultivada de la caléndula silvestre.", "temporada");
p("Pensamiento", "Pensament", "Viola × wittrockiana", "Violaceae", "Flor / herbácea", "Anual", "Cultivada / ornamental",
  "Macizos y jardineras de invierno.",
  "Flor de temporada de invierno.",
  "Flores de 5 pétalos con manchas que parecen una cara.", "temporada");
p("Petunia", "Petúnia", "Petunia × atkinsiana", "Solanaceae", "Flor / herbácea", "Anual", "Cultivada / ornamental",
  "Macizos, jardineras y cestas colgantes.",
  "Flor de temporada de primavera-verano.",
  "Flores en forma de trompeta y hojas pegajosas por los pelos.", "temporada", { inat: "Petunia" });
p("Capuchina", "Caputxina", "Tropaeolum majus", "Tropaeolaceae", "Flor / herbácea", "Anual", "Cultivada / ornamental",
  "Huertos y jardines.",
  "Cubresuelos y planta trampa para pulgón; flores comestibles.",
  "Hojas redondas con el pecíolo en el centro, como una sombrilla.", "temporada");
p("Vinca de Madagascar", "Vinca de Madagascar", "Catharanthus roseus", "Apocynaceae", "Flor / herbácea", "Anual", "Cultivada / ornamental",
  "Macizos de verano a pleno sol.",
  "Flor de temporada de verano muy resistente al calor.",
  "Flores de 5 pétalos rosas o blancas con el centro de otro color. Es tóxica.", "temporada toxica");
p("Alegría de la casa", "Alegria", "Impatiens walleriana", "Balsaminaceae", "Flor / herbácea", "Anual", "Cultivada / ornamental",
  "Macizos y macetas a la sombra.",
  "Flor de temporada para sombra.",
  "Tallos carnosos y translúcidos; sus frutos explotan al tocarlos.", "temporada");
p("Ciclamen", "Ciclamen", "Cyclamen persicum", "Primulaceae", "Flor / herbácea", "Perenne", "Cultivada / ornamental",
  "Macetas de interior y exterior fresco.",
  "Flor de temporada de invierno.",
  "Tiene un tubérculo; pétalos vueltos hacia arriba y hojas con dibujos plateados.", "temporada");
p("Flor de Pascua", "Flor de Nadal", "Euphorbia pulcherrima", "Euphorbiaceae", "Arbusto", "Caduca", "Cultivada / ornamental",
  "Macetas en Navidad; en la costa cálida se hace arbusto en el exterior.",
  "Planta de temporada navideña.",
  "Lo rojo son brácteas, no pétalos. Tiene látex irritante.", "temporada toxica");
p("Dondiego de noche", "Meravella / flor de nit", "Mirabilis jalapa", "Nyctaginaceae", "Flor / herbácea", "Perenne", "Cultivada / ornamental",
  "Patios, márgenes y jardines antiguos.",
  "Planta de patio muy resistente.",
  "Sus flores se abren al atardecer; en una misma planta hay flores de varios colores.");
p("Margarita del Cabo / dimorfoteca", "Dimorfoteca", "Osteospermum ecklonis", "Asteraceae", "Flor / herbácea", "Perenne", "Cultivada / ornamental",
  "Rotondas, taludes y jardines soleados.",
  "Macizos y cubresuelos de bajo riego.",
  "Margaritas blancas o moradas con el centro azul oscuro.", "xero");
p("Gazania", "Gasània", "Gazania rigens", "Asteraceae", "Flor / herbácea", "Perenne", "Cultivada / ornamental",
  "Rotondas y jardines costeros.",
  "Tapizante de bajo riego y flor de temporada.",
  "Flores naranjas o amarillas con manchas oscuras en la base; se cierran sin sol.", "xero litoral");
p("Ave del paraíso", "Estrelítzia", "Strelitzia reginae", "Strelitziaceae", "Flor / herbácea", "Perenne", "Cultivada / ornamental",
  "Jardines de la costa cálida.",
  "Planta de flor exótica y flor cortada.",
  "Su flor naranja y azul parece la cabeza de un pájaro.");
p("Agapanto", "Agapant", "Agapanthus africanus", "Amaryllidaceae", "Flor / herbácea", "Perenne", "Cultivada / ornamental",
  "Macizos, borduras y medianas.",
  "Borduras de flor de verano.",
  "Hojas como cintas y bolas de flores azules o blancas sobre tallos largos.", "", { inat: "Agapanthus" });
p("Caña de Indias", "Canya d'Índies", "Canna indica", "Cannaceae", "Flor / herbácea", "Perenne", "Cultivada / ornamental",
  "Macizos de verano y bordes de estanques.",
  "Macizos tropicales.",
  "Hojas grandes como de plátano y flores rojas o amarillas; semillas negras muy duras.");
p("Cala", "Cal·la", "Zantedeschia aethiopica", "Araceae", "Flor / herbácea", "Perenne", "Cultivada / ornamental",
  "Zonas húmedas y sombreadas del jardín.",
  "Flor cortada y bordes de estanques.",
  "La parte blanca es una espata que envuelve una espiga amarilla. Es tóxica.", "toxica");
p("Hemerocallis / azucena de día", "Lliri de dia", "Hemerocallis fulva", "Asphodelaceae", "Flor / herbácea", "Perenne", "Cultivada / ornamental",
  "Borduras y taludes.",
  "Borduras de muy bajo mantenimiento.",
  "Cada flor dura un solo día, pero salen muchas seguidas.");
p("Lino de Nueva Zelanda", "Formi", "Phormium tenax", "Asphodelaceae", "Flor / herbácea", "Perenne", "Cultivada / ornamental",
  "Jardines modernos, rotondas y zonas costeras.",
  "Planta de follaje para contraste.",
  "Hojas largas y duras en forma de espada, a menudo de colores (bronce, rayadas).", "litoral");
p("Ofiopogon / barba de serpiente", "Ofiopogon", "Ophiopogon japonicus", "Asparagaceae", "Flor / herbácea", "Perenne", "Cultivada / ornamental",
  "Zonas de sombra, alcorques y borduras.",
  "Tapizante de sombra que sustituye al césped.",
  "Matas de hojas finas como hierba, verde oscuro; frutos azules.");

/* ═════════════ CÉSPEDES Y GRAMÍNEAS ORNAMENTALES ═════════════ */
p("Grama", "Grama", "Cynodon dactylon", "Poaceae", "Gramínea / césped", "Perenne", "Autóctona",
  "Cunetas, campos y céspedes; muy común.",
  "Césped de clima cálido muy resistente al pisoteo y la sequía.",
  "Se extiende por estolones y rizomas; en invierno amarillea (parada invernal).", "cesped xero");
p("Grama americana / gramón", "Grama americana", "Stenotaphrum secundatum", "Poaceae", "Gramínea / césped", "Perenne", "Cultivada / ornamental",
  "Jardines de la costa.",
  "Césped de hoja ancha que aguanta sombra y sal.",
  "Hojas anchas y romas; se planta con tepes o estolones, no con semilla.", "cesped litoral");
p("Paspalum", "Paspalum", "Paspalum vaginatum", "Poaceae", "Gramínea / césped", "Perenne", "Cultivada / ornamental",
  "Céspedes costeros y campos de golf.",
  "Césped que tolera agua de riego salina.",
  "Hoja fina y brillante; aguanta muy bien la salinidad.", "cesped litoral");
p("Ray-grass inglés", "Margall", "Lolium perenne", "Poaceae", "Gramínea / césped", "Perenne", "Autóctona",
  "Prados y céspedes.",
  "Césped de clima templado; se usa para resembrar en invierno.",
  "Germina muy rápido. Hojas brillantes por el envés.", "cesped");
p("Festuca alta", "Fetuca alta", "Festuca arundinacea", "Poaceae", "Gramínea / césped", "Perenne", "Autóctona",
  "Prados húmedos y céspedes.",
  "Césped de clima templado resistente al calor.",
  "Hojas anchas y ásperas; raíces profundas que aguantan mejor la sequía que otras de clima frío.", "cesped", { inat: "Lolium arundinaceum" });
p("Dicondra", "Dicondra", "Dichondra repens", "Convolvulaceae", "Gramínea / césped", "Perenne", "Cultivada / ornamental",
  "Zonas poco pisadas y con algo de sombra.",
  "Alternativa al césped en zonas de poco paso.",
  "No es una gramínea: forma una alfombra de hojitas redondas como monedas.", "cesped");
p("Festuca azul", "Festuca blava", "Festuca glauca", "Poaceae", "Gramínea / césped", "Perenne", "Cultivada / ornamental",
  "Rocallas y jardines secos.",
  "Gramínea ornamental en bolas azuladas.",
  "Matas redondeadas de hojas finas de color azul-gris.", "xero");
p("Plumero / pennisetum", "Penniset", "Cenchrus setaceus", "Poaceae", "Gramínea / césped", "Perenne", "Invasora",
  "Taludes, cunetas y rotondas.",
  "Está en el Catálogo Español de Especies Exóticas Invasoras: prohibido plantarla.",
  "Antes se llamaba Pennisetum setaceum. Espigas plumosas rosadas o rojizas.");
p("Hierba de la Pampa", "Plomall", "Cortaderia selloana", "Poaceae", "Gramínea / césped", "Perenne", "Invasora",
  "Cunetas, solares y zonas húmedas.",
  "Está en el Catálogo Español de Especies Exóticas Invasoras: prohibido plantarla.",
  "Grandes penachos plumosos; una sola planta produce millones de semillas.");
p("Caña común", "Canya", "Arundo donax", "Poaceae", "Gramínea / césped", "Perenne", "Invasora",
  "Riberas, acequias y barrancos.",
  "Está en el Catálogo Español de Especies Exóticas Invasoras.",
  "Desplaza la vegetación de ribera y aumenta el riesgo en las riadas.");

/* ═════════════ TREPADORAS ═════════════ */
p("Hiedra", "Heura", "Hedera helix", "Araliaceae", "Trepadora", "Perenne", "Autóctona",
  "Bosques umbríos, muros y troncos.",
  "Cubrir muros y tapizante de sombra.",
  "Trepa con raíces adventicias. Sus frutos negros son tóxicos para las personas.", "toxica");
p("Zarzaparrilla", "Arítjol", "Smilax aspera", "Smilacaceae", "Trepadora", "Perenne", "Autóctona",
  "Matorral y bosque mediterráneo.",
  "Cubrir vallas en jardín naturalizado.",
  "Tallos espinosos, hojas acorazonadas y zarcillos para agarrarse.");
p("Madreselva", "Lligabosc", "Lonicera implexa", "Caprifoliaceae", "Trepadora", "Perenne", "Autóctona",
  "Matorral y bordes de bosque.",
  "Pérgolas y vallas; flores perfumadas.",
  "Las hojas superiores están soldadas y el tallo parece atravesarlas.");
p("Madreselva japonesa", "Lligabosc japonés", "Lonicera japonica", "Caprifoliaceae", "Trepadora", "Perenne", "Cultivada / ornamental",
  "Vallas y muros de jardines.",
  "Cubrir vallas rápidamente.",
  "Flores blancas que pasan a amarillas, muy olorosas. Puede asilvestrarse en riberas.");
p("Clemátide / hierba muermera", "Vidiella", "Clematis flammula", "Ranunculaceae", "Trepadora", "Perenne", "Autóctona",
  "Setos y matorrales.",
  "Trepadora para vallas en jardín naturalizado.",
  "Flores blancas olorosas en verano; su savia irrita la piel.", "toxica");
p("Hierba de los pordioseros", "Vidalba", "Clematis vitalba", "Ranunculaceae", "Trepadora", "Caduca", "Autóctona",
  "Riberas y setos húmedos del interior.",
  "Cubrir taludes en zonas húmedas.",
  "Sus frutos tienen plumas blancas y la planta parece una barba en otoño. Irritante.", "toxica");
p("Rubia brava", "Rogeta", "Rubia peregrina", "Rubiaceae", "Trepadora", "Perenne", "Autóctona",
  "Sotobosque mediterráneo.",
  "Jardín naturalizado.",
  "Hojas en verticilos con el borde áspero que se pega a la ropa.");
p("Vid / parra", "Cep / vinya", "Vitis vinifera", "Vitaceae", "Trepadora", "Caduca", "Cultivada / ornamental",
  "Viñedos del interior (Utiel-Requena, Alicante) y parras de patio.",
  "Parras para sombra en pérgolas.",
  "Se agarra con zarcillos. Hojas palmeadas lobuladas y racimos de uva.", "frutal");
p("Parra virgen", "Parra verge / heura del Japó", "Parthenocissus tricuspidata", "Vitaceae", "Trepadora", "Caduca", "Cultivada / ornamental",
  "Fachadas y muros.",
  "Cubrir fachadas; rojo intenso en otoño.",
  "Se pega a la pared con zarcillos acabados en ventosas.");
p("Buganvilla", "Buganvíl·lea", "Bougainvillea glabra", "Nyctaginaceae", "Trepadora", "Perenne", "Cultivada / ornamental",
  "Fachadas y pérgolas en la costa.",
  "Trepadora de mucho color en zonas cálidas.",
  "Lo que parece la flor de color son brácteas; la flor real es pequeña, blanca y está en el centro.", "xero");
p("Jazmín", "Gesmiler / gessamí", "Jasminum officinale", "Oleaceae", "Trepadora", "Caduca", "Cultivada / ornamental",
  "Patios y casas valencianas.",
  "Pérgolas, celosías y aroma.",
  "Flores blancas muy perfumadas en verano; hojas compuestas.");
p("Falso jazmín", "Gessamí estrellat", "Trachelospermum jasminoides", "Apocynaceae", "Trepadora", "Perenne", "Cultivada / ornamental",
  "Vallas, pérgolas y muros.",
  "Trepadora perenne y perfumada para vallas.",
  "Flores blancas en forma de hélice y látex blanco al romper un tallo.");
p("Glicinia", "Glicina", "Wisteria sinensis", "Fabaceae", "Trepadora", "Caduca", "Cultivada / ornamental",
  "Pérgolas de parques y casas.",
  "Pérgolas; floración espectacular en primavera.",
  "Racimos colgantes de flores lilas antes de las hojas. Tallos muy fuertes que se enroscan. Semillas tóxicas.", "toxica");
p("Bignonia rosa", "Bignònia rosa", "Podranea ricasoliana", "Bignoniaceae", "Trepadora", "Perenne", "Cultivada / ornamental",
  "Vallas y muros de zonas cálidas.",
  "Cubrir vallas con flor en verano.",
  "Flores rosas en trompeta con rayas más oscuras y hojas compuestas.", "xero");
p("Trompeta de Virginia", "Bignònia de Virgínia", "Campsis radicans", "Bignoniaceae", "Trepadora", "Caduca", "Cultivada / ornamental",
  "Muros y pérgolas.",
  "Trepadora de flor naranja en verano.",
  "Flores naranjas en trompeta; trepa con raíces aéreas.");
p("Pasionaria", "Passionera / flor de la passió", "Passiflora caerulea", "Passifloraceae", "Trepadora", "Perenne", "Cultivada / ornamental",
  "Vallas y celosías.",
  "Trepadora de flor llamativa.",
  "La flor parece tener una corona de filamentos; se agarra con zarcillos.");
p("Campanilla morada / ipomea", "Campanera morada / ipomea", "Ipomoea indica", "Convolvulaceae", "Trepadora", "Perenne", "Invasora",
  "Vallas, solares y riberas de la costa.",
  "Se desaconseja plantarla: cubre y ahoga la vegetación.",
  "Flores azul-violeta en embudo que se vuelven rosadas por la tarde.");

/* ═════════════ PALMERAS Y SIMILARES ═════════════ */
p("Palmito", "Margalló", "Chamaerops humilis", "Arecaceae", "Palmera", "Perenne", "Autóctona",
  "Matorral litoral soleado, como el Montgó o la Serra d'Irta.",
  "Jardín mediterráneo y rocallas.",
  "Es la palmera autóctona de la península. Hojas en abanico y pecíolos con espinas.", "xero litoral");
p("Palmera datilera", "Palmera", "Phoenix dactylifera", "Arecaceae", "Palmera", "Perenne", "Cultivada / ornamental",
  "Palmerales del sur de Alicante.",
  "Paseos y plazas.",
  "El Palmeral d'Elx es Patrimonio de la Humanidad. Su gran plaga es el picudo rojo.", "urbano xero");
p("Palmera canaria", "Palmera canària", "Phoenix canariensis", "Arecaceae", "Palmera", "Perenne", "Cultivada / ornamental",
  "Paseos y jardines históricos.",
  "Ejemplar aislado de gran porte.",
  "Tronco más grueso que la datilera y copa muy densa. También la ataca el picudo rojo.", "urbano");
p("Washingtonia", "Washingtònia", "Washingtonia robusta", "Arecaceae", "Palmera", "Perenne", "Cultivada / ornamental",
  "Paseos marítimos y avenidas.",
  "Alineaciones de palmeras altas.",
  "Hojas en abanico; tronco muy alto y delgado. Las hojas secas forman una falda si no se poda.", "urbano litoral");
p("Washingtonia filifera", "Washingtònia de Califòrnia", "Washingtonia filifera", "Arecaceae", "Palmera", "Perenne", "Cultivada / ornamental",
  "Parques y avenidas.",
  "Ejemplar aislado.",
  "Más baja y con el tronco más grueso que W. robusta; las hojas tienen muchos hilos blancos colgando.", "urbano");
p("Palmera pindó", "Palmera pindó", "Syagrus romanzoffiana", "Arecaceae", "Palmera", "Perenne", "Cultivada / ornamental",
  "Calles y jardines costeros.",
  "Palmera de alineación de crecimiento rápido.",
  "Hojas pinnadas, largas y arqueadas, con aspecto de plumero; racimos de frutos naranjas.", "urbano");
p("Palmito elevado / palmera de Fortune", "Palmera excelsa / palmera xinesa", "Trachycarpus fortunei", "Arecaceae", "Palmera", "Perenne", "Cultivada / ornamental",
  "Jardines del interior (aguanta heladas).",
  "Palmera para zonas frías.",
  "Tronco cubierto de fibras marrones como una manta; hojas en abanico.");
p("Palmera azul", "Palmera blava", "Brahea armata", "Arecaceae", "Palmera", "Perenne", "Cultivada / ornamental",
  "Jardines secos y rotondas.",
  "Ejemplar ornamental de bajo riego.",
  "Hojas en abanico de color azul plateado e inflorescencias muy largas que cuelgan.", "xero");
p("Cica", "Cica", "Cycas revoluta", "Cycadaceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Jardines y macetas.",
  "Ejemplar en jardines y patios.",
  "Parece una palmera pero no lo es: es una gimnosperma muy antigua. Muy tóxica.", "toxica");
p("Drago", "Drago", "Dracaena draco", "Asparagaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Jardines de la costa cálida.",
  "Ejemplar aislado de jardín seco.",
  "Tronco que se ramifica en forma de candelabro y savia roja (sangre de drago).", "xero");
p("Yuca", "Iuca", "Yucca gigantea", "Asparagaceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Jardines, rotondas y macetas.",
  "Planta de bajo mantenimiento.",
  "Troncos con rosetas de hojas largas en espada. Antes se llamaba Yucca elephantipes.", "xero");

/* ═════════════ SUCULENTAS Y CACTUS ═════════════ */
p("Pita / agave", "Atzavara", "Agave americana", "Asparagaceae", "Suculenta / cactus", "Perenne", "Invasora",
  "Taludes y litoral; se ha extendido fuera de los jardines.",
  "Se usó en lindes; hoy se desaconseja plantarla en el medio natural.",
  "Florece una sola vez con un tallo enorme y después muere la roseta.", "xero");
p("Uña de gato / hierba del cuchillo", "Bàlsam", "Carpobrotus edulis", "Aizoaceae", "Suculenta / cactus", "Perenne", "Invasora",
  "Dunas, acantilados y taludes litorales.",
  "Está en el Catálogo Español de Especies Exóticas Invasoras: prohibido plantarla.",
  "Forma alfombras que ahogan la flora de las dunas. Hojas carnosas de sección triangular.", "litoral");
p("Chumbera", "Figuera de pala / palera / figuera de moro", "Opuntia ficus-indica", "Cactaceae", "Suculenta / cactus", "Perenne", "Cultivada / ornamental",
  "Márgenes de bancales y laderas soleadas.",
  "Lindes y setos en zonas secas.",
  "Sus palas son tallos aplanados. Ha sufrido mucho por la cochinilla del carmín (Dactylopius opuntiae).", "xero");
p("Aloe vera / sábila", "Sàvila / àloe", "Aloe vera", "Asphodelaceae", "Suculenta / cactus", "Perenne", "Cultivada / ornamental",
  "Macetas, patios y jardines secos.",
  "Jardín seco y planta medicinal.",
  "Roseta de hojas carnosas con dientes en el borde; gel transparente en su interior.", "xero");
p("Lampranthus / uña de león", "Lampranthus", "Lampranthus spectabilis", "Aizoaceae", "Suculenta / cactus", "Perenne", "Cultivada / ornamental",
  "Taludes, rotondas y jardines costeros.",
  "Tapizante de flor para zonas secas.",
  "Hojas carnosas cilíndricas y flores fucsia brillantes en primavera.", "xero litoral");
p("Aptenia / rocío", "Aptènia", "Aptenia cordifolia", "Aizoaceae", "Suculenta / cactus", "Perenne", "Cultivada / ornamental",
  "Taludes, jardineras y muros.",
  "Tapizante que cubre rápido; aguanta sequía.",
  "Hojas carnosas en forma de corazón y florecitas rojas o rosas.", "xero");
p("Árbol de jade", "Arbre de jade", "Crassula ovata", "Crassulaceae", "Suculenta / cactus", "Perenne", "Cultivada / ornamental",
  "Macetas y jardines de la costa.",
  "Suculenta de maceta y jardín seco.",
  "Tronco grueso y hojas carnosas ovaladas y brillantes, a veces con el borde rojo.", "xero");
p("Uña de gato autóctona", "Crespinell gros", "Sedum sediforme", "Crassulaceae", "Suculenta / cactus", "Perenne", "Autóctona",
  "Roquedos, muros y tejados.",
  "Cubiertas verdes y rocallas.",
  "Hojitas carnosas cilíndricas grisáceas y flores amarillo pálido en verano.", "xero");

/* ═════════════ FRUTALES ═════════════ */
p("Naranjo", "Taronger", "Citrus × sinensis", "Rutaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Huertas litorales; cultivo emblemático de la Comunitat.",
  "Frutal y arbolado de calles y patios.",
  "Su flor blanca y perfumada se llama azahar. Hojas con el pecíolo un poco alado.", "frutal");
p("Naranjo amargo", "Taronger amarg / bord", "Citrus × aurantium", "Rutaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Calles y plazas de muchos pueblos y ciudades.",
  "Arbolado de alineación; patrón para injertar cítricos.",
  "Sus naranjas son amargas (para mermelada). Pecíolo con un ala grande.", "urbano frutal");
p("Mandarino", "Mandariner", "Citrus reticulata", "Rutaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Huertas de la Plana y la Ribera.",
  "Frutal.",
  "Fruto que se pela con facilidad; las clementinas son un tipo de mandarina.", "frutal");
p("Limonero", "Llimera / llimoner", "Citrus × limon", "Rutaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Huertas, sobre todo en el sur de Alicante (Vega Baja).",
  "Frutal de patio y huerto.",
  "Puede florecer y dar fruto varias veces al año. Ramas con espinas.", "frutal");
p("Níspero", "Nesprer", "Eriobotrya japonica", "Rosaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Huertas de la Marina Baixa.",
  "Frutal y ornamental de hoja grande.",
  "El níspero de Callosa d'en Sarrià tiene Denominación de Origen. Florece en otoño-invierno.", "frutal");
p("Caqui", "Caquier / caqui", "Diospyros kaki", "Ebenaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Huertas de la Ribera del Xúquer.",
  "Frutal y ornamental en otoño.",
  "El caqui de la Ribera del Xúquer tiene Denominación de Origen. Las hojas se ponen naranjas en otoño.", "frutal");
p("Almendro", "Ametler / almetler", "Prunus dulcis", "Rosaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Secanos de interior y montaña de Alicante.",
  "Frutal de secano y ornamental por su floración.",
  "Es de los primeros en florecer, a finales de invierno, con flores blancas o rosadas.", "frutal xero");
p("Melocotonero", "Presseguer", "Prunus persica", "Rosaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Huertas y regadíos del interior.",
  "Frutal de hueso.",
  "Flores rosas antes de las hojas y hojas largas y estrechas. Le afecta la lepra (abolladura).", "frutal");
p("Albaricoquero", "Albercoquer", "Prunus armeniaca", "Rosaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Regadíos y secanos frescos.",
  "Frutal de hueso.",
  "Hojas casi redondas con punta y pecíolo rojizo; flores blancas a finales de invierno.", "frutal");
p("Cerezo", "Cirerer", "Prunus avium", "Rosaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Montaña de Alicante (Vall de la Gallinera) y del interior.",
  "Frutal y ornamental por su floración.",
  "Corteza brillante que se pela en tiras horizontales; flores blancas en ramilletes.", "frutal");
p("Ciruelo rojo / de Pissard", "Mirabolà / pruner de fulla roja", "Prunus cerasifera", "Rosaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Calles y parques.",
  "Arbolado ornamental pequeño por sus hojas púrpuras.",
  "Hojas de color púrpura y flores rosa pálido a finales de invierno.", "urbano");
p("Manzano", "Pomera", "Malus domestica", "Rosaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Huertos de montaña.",
  "Frutal de pepita.",
  "El fruto (pomo) tiene las semillas en el centro (pepitas).", "frutal");
p("Peral", "Perera", "Pyrus communis", "Rosaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Huertos y regadíos.",
  "Frutal de pepita.",
  "Porte más vertical que el manzano; hojas brillantes con pecíolo largo.", "frutal");
p("Membrillero", "Codonyer", "Cydonia oblonga", "Rosaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Márgenes de huertas.",
  "Frutal y patrón para injertar perales.",
  "Hojas enteras con el envés afieltrado y fruto amarillo con pelusa.", "frutal");
p("Higuera", "Figuera", "Ficus carica", "Moraceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Márgenes de bancales y masías.",
  "Frutal rústico.",
  "Hojas grandes y lobuladas; su látex blanco irrita la piel.", "frutal xero");
p("Granado", "Magraner", "Punica granatum", "Lythraceae", "Arbusto", "Caduca", "Cultivada / ornamental",
  "Huertas cálidas, especialmente en el Baix Vinalopó (Elx).",
  "Frutal y ornamental por sus flores rojas.",
  "La granada Mollar de Elche tiene Denominación de Origen Protegida.", "frutal");
p("Olivo", "Olivera", "Olea europaea", "Oleaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Secanos de toda la Comunitat; hay olivos milenarios en el Maestrat.",
  "Ejemplar aislado en jardines mediterráneos y rotondas.",
  "Hojas lanceoladas, verdes por arriba y plateadas por debajo.", "frutal xero");
p("Aguacate", "Alvocat", "Persea americana", "Lauraceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Regadíos de la costa (la Safor, la Marina).",
  "Frutal subtropical.",
  "Hojas grandes y coriáceas; no aguanta heladas ni encharcamiento.", "frutal");
p("Nogal", "Noguera", "Juglans regia", "Juglandaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Masías y huertos de montaña.",
  "Frutal y árbol de sombra.",
  "Hojas compuestas que huelen fuerte al frotarlas. Sus raíces sueltan sustancias que frenan a otras plantas.", "frutal");
p("Castaño", "Castanyer", "Castanea sativa", "Fagaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Montañas silíceas del norte, en pocas zonas.",
  "Frutal de montaña.",
  "Hojas largas con el borde aserrado en punta; erizo espinoso con castañas.", "frutal");
p("Morera", "Morera", "Morus alba", "Moraceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Calles, plazas y antiguas huertas.",
  "Árbol de sombra en alineaciones (se usan variedades sin fruto).",
  "Sus hojas alimentaban a los gusanos de seda: Valencia tuvo una gran industria sedera.", "urbano");

/* ═════════════ ÁRBOLES ORNAMENTALES Y URBANOS ═════════════ */
p("Plátano de sombra", "Plataner / plàtan", "Platanus × hispanica", "Platanaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Alineaciones urbanas de toda la Comunitat.",
  "Árbol de alineación de gran porte.",
  "La corteza se desprende en placas y deja manchas. Sus pelos en primavera provocan alergias.", "urbano");
p("Jacaranda", "Xicranda", "Jacaranda mimosifolia", "Bignoniaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Calles y plazas de ciudades costeras como València.",
  "Arbolado ornamental.",
  "Se llena de flores lilas a finales de primavera. Hojas bipinnadas parecidas a las del helecho.", "urbano");
p("Melia / cinamomo", "Mèlia / arbre del paradís", "Melia azedarach", "Meliaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Calles y patios.",
  "Árbol de sombra de crecimiento rápido.",
  "Flores lilas olorosas y frutos amarillos redondos que son tóxicos.", "urbano toxica");
p("Árbol del amor", "Arbre de l'amor", "Cercis siliquastrum", "Fabaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Parques y calles.",
  "Arbolado ornamental pequeño.",
  "Florece antes de sacar las hojas, y las flores salen incluso del tronco (caulifloria). Hojas redondas.", "urbano");
p("Ficus de hoja grande", "Ficus", "Ficus macrophylla", "Moraceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Grandes parques y plazas.",
  "Árbol monumental de sombra.",
  "Raíces aéreas y tabulares enormes. El ficus del Parterre de València es árbol monumental.");
p("Laurel de Indias", "Llorer d'Índies", "Ficus microcarpa", "Moraceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Plazas y calles de la costa.",
  "Árbol de sombra de copa densa; se poda en formas.",
  "Hojas pequeñas, brillantes y gruesas; raíces que levantan las aceras.", "urbano");
p("Gomero / árbol del caucho", "Ficus de goma", "Ficus elastica", "Moraceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Jardines de la costa y planta de interior.",
  "Ejemplar en jardines cálidos y maceta de interior.",
  "Hojas muy grandes, gruesas y brillantes; los brotes nuevos salen envueltos en una vaina rojiza.");
p("Tipuana", "Tipuana", "Tipuana tipu", "Fabaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Avenidas y parques urbanos.",
  "Árbol de alineación de copa ancha.",
  "Flores amarillas en verano y frutos con un ala, como una sámara.", "urbano");
p("Braquiquito", "Braquiquíton / arbre ampolla", "Brachychiton populneus", "Malvaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Calles, rotondas y medianas.",
  "Arbolado de alineación resistente a la sequía.",
  "Hojas parecidas a las del chopo y frutos leñosos en forma de barca.", "urbano xero");
p("Árbol de fuego", "Arbre del foc", "Brachychiton acerifolius", "Malvaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Calles y parques de la costa.",
  "Árbol ornamental por su floración.",
  "En verano pierde parte de las hojas y se cubre de flores rojas como campanitas.", "urbano");
p("Palo borracho", "Ceiba / pal borratxo", "Ceiba speciosa", "Malvaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Parques y paseos de la costa.",
  "Ejemplar aislado.",
  "Tronco abombado y verde lleno de aguijones; flores rosas grandes en otoño.");
p("Falso pimentero", "Pebrer bord", "Schinus molle", "Anacardiaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Parques y calles de zonas cálidas.",
  "Árbol de sombra muy resistente.",
  "Ramas colgantes y racimos de bolitas rosadas que huelen a pimienta.", "urbano xero");
p("Pimentero brasileño", "Pebrer del Brasil", "Schinus terebinthifolia", "Anacardiaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Calles y parques de la costa.",
  "Árbol de alineación pequeño.",
  "Hojas compuestas con pocos foliolos anchos y racimos de frutos rojos; ramas no colgantes.", "urbano");
p("Sófora", "Sòfora / acàcia del Japó", "Styphnolobium japonicum", "Fabaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Calles y plazas.",
  "Árbol de alineación.",
  "Antes se llamaba Sophora japonica. Frutos como rosarios (legumbres estranguladas).", "urbano");
p("Falsa acacia", "Robínia / acàcia", "Robinia pseudoacacia", "Fabaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Calles, taludes y riberas.",
  "Árbol de alineación y fijación de taludes.",
  "Espinas en pares en la base de las hojas y racimos colgantes de flores blancas olorosas. Se asilvestra con facilidad.", "urbano");
p("Acacia de tres espinas", "Acàcia de tres punxes", "Gleditsia triacanthos", "Fabaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Calles y parques.",
  "Árbol de alineación (se usan variedades sin espinas).",
  "Espinas ramificadas en el tronco y legumbres muy largas y retorcidas.", "urbano");
p("Acacia de Constantinopla", "Acàcia de Constantinoble", "Albizia julibrissin", "Fabaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Jardines y calles.",
  "Árbol pequeño ornamental.",
  "Flores en pompones rosas de estambres largos y hojas bipinnadas que se cierran de noche.", "urbano");
p("Mimosa", "Mimosa", "Acacia dealbata", "Fabaceae", "Árbol", "Perenne", "Invasora",
  "Jardines antiguos y montes donde se ha escapado.",
  "Está en el Catálogo Español de Especies Exóticas Invasoras.",
  "Bolitas amarillas muy olorosas a finales de invierno y hojas bipinnadas plateadas.");
p("Árbol del coral / seibo", "Eritrina", "Erythrina crista-galli", "Fabaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Parques y jardines de la costa.",
  "Árbol ornamental por su flor.",
  "Flores rojas carnosas en racimo y tallos con aguijones.");
p("Grevillea / roble australiano", "Grevíl·lea", "Grevillea robusta", "Proteaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Parques y calles.",
  "Árbol de crecimiento rápido.",
  "Hojas divididas como las de un helecho y flores naranjas en cepillo.", "urbano");
p("Casuarina", "Casuarina", "Casuarina equisetifolia", "Casuarinaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Paseos marítimos y zonas de arena.",
  "Cortavientos en la costa.",
  "Parece un pino pero no lo es: sus 'agujas' son ramitas articuladas con hojas diminutas.", "litoral");
p("Eucalipto rojo", "Eucaliptus roig", "Eucalyptus camaldulensis", "Myrtaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Riberas y parques antiguos.",
  "Antes se plantaba para drenar terrenos; hoy se desaconseja cerca de ríos.",
  "Corteza que se desprende en tiras y hojas colgantes en forma de hoz.");
p("Jabonero de la China", "Kelreutèria", "Koelreuteria paniculata", "Sapindaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Calles y parques.",
  "Árbol de alineación pequeño.",
  "Flores amarillas en verano y frutos como farolillos de papel.", "urbano");
p("Pica-pica / lagunaria", "Lagunària", "Lagunaria patersonia", "Malvaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Paseos marítimos y calles.",
  "Árbol de alineación que aguanta la brisa marina.",
  "Flores rosas como de hibisco. Las cápsulas tienen pelillos que pican.", "urbano litoral");
p("Magnolio", "Magnòlia", "Magnolia grandiflora", "Magnoliaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Jardines históricos y parques.",
  "Ejemplar aislado de gran porte.",
  "Hojas grandes y brillantes, marrones por debajo, y flores blancas enormes muy perfumadas.");
p("Ginkgo", "Ginkgo", "Ginkgo biloba", "Ginkgoaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Parques y calles.",
  "Árbol de alineación muy resistente a la contaminación.",
  "Hojas en abanico que se ponen amarillas en otoño. Es un 'fósil viviente'.", "urbano");
p("Liquidámbar", "Liquidàmbar", "Liquidambar styraciflua", "Altingiaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Parques y calles.",
  "Árbol ornamental por su color de otoño.",
  "Hojas en forma de estrella (alternas, a diferencia de los arces) y frutos en bola con pinchos.", "urbano");
p("Olmo de Siberia", "Om de Sibèria", "Ulmus pumila", "Ulmaceae", "Árbol", "Caduca", "Cultivada / ornamental",
  "Calles y solares.",
  "Árbol de alineación resistente a la grafiosis.",
  "Hojas pequeñas y casi simétricas; se asilvestra con mucha facilidad.", "urbano");
p("Aligustre del Japón", "Troana", "Ligustrum lucidum", "Oleaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Alineaciones urbanas.",
  "Árbol pequeño de alineación y setos altos.",
  "Hojas opuestas y brillantes; sus frutos negros manchan las aceras.", "urbano seto");
p("Ciprés", "Xiprer", "Cupressus sempervirens", "Cupressaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Cementerios, masías y jardines.",
  "Setos cortavientos y ejemplares en alineación.",
  "Forma columnar y piñas redondas (gálbulos) con escamas leñosas.", "seto xero");
p("Ciprés de Arizona", "Xiprer d'Arizona", "Cupressus arizonica", "Cupressaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Setos y parques.",
  "Setos altos y pantallas.",
  "Follaje azulado y corteza que se desprende en escamas rojizas.", "seto");
p("Ciprés de Leyland", "Xiprer de Leyland", "Cupressus × leylandii", "Cupressaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Setos de chalets y parcelas.",
  "Setos altos de crecimiento muy rápido.",
  "Híbrido de crecimiento muy rápido; se usa casi siempre recortado en seto.", "seto", { inat: "Cupressus × leylandii" });
p("Tuya oriental", "Tuia oriental", "Platycladus orientalis", "Cupressaceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Setos y jardines.",
  "Setos y ejemplares de forma redondeada o cónica.",
  "Ramillas aplanadas colocadas en vertical, como las páginas de un libro.", "seto");
p("Araucaria", "Araucària", "Araucaria heterophylla", "Araucariaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Jardines de la costa.",
  "Ejemplar aislado.",
  "Ramas en pisos horizontales muy regulares, como una pagoda.", "litoral");
p("Cedro del Himalaya", "Cedre de l'Himàlaia", "Cedrus deodara", "Pinaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Parques y jardines grandes.",
  "Ejemplar aislado.",
  "Acículas en grupos (fascículos) y la punta del árbol caída hacia un lado.");
p("Cedro del Atlas", "Cedre de l'Atles", "Cedrus atlantica", "Pinaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Parques y jardines del interior.",
  "Ejemplar aislado; las variedades azules son muy usadas.",
  "Acículas cortas en grupos y la guía terminal recta.");
p("Pino canario", "Pi canari", "Pinus canariensis", "Pinaceae", "Árbol", "Perenne", "Cultivada / ornamental",
  "Parques y repoblaciones antiguas.",
  "Árbol de parque.",
  "Acículas muy largas en grupos de tres; rebrota del tronco tras un incendio.");

/* ═════════════ ARBUSTOS ORNAMENTALES ═════════════ */
p("Rosal", "Roser", "Rosa × hybrida", "Rosaceae", "Arbusto", "Caduca", "Cultivada / ornamental",
  "Jardines y rosaledas.",
  "Macizos, trepadores y flor cortada.",
  "Hojas compuestas con estípulas; su fruto se llama escaramujo.", "", { inat: "Rosa" });
p("Pitosporo", "Pitòspor", "Pittosporum tobira", "Pittosporaceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Jardines costeros.",
  "Setos; aguanta bien la brisa marina.",
  "Hojas en roseta al final de las ramas y flores blancas con olor a azahar.", "seto litoral");
p("Galán de noche", "Galant de nit / dama de nit", "Cestrum nocturnum", "Solanaceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Patios y jardines.",
  "Arbusto aromático.",
  "Sus flores verdosas sueltan un perfume muy fuerte solo por la noche.", "toxica");
p("Lantana", "Lantana", "Lantana camara", "Verbenaceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Jardines y rotondas.",
  "Macizos y setos bajos de flor.",
  "Las flores cambian de color al envejecer. Es tóxica y en zonas cálidas puede escaparse del jardín.", "toxica xero");
p("Hortensia", "Hortènsia", "Hydrangea macrophylla", "Hydrangeaceae", "Arbusto", "Caduca", "Cultivada / ornamental",
  "Patios y jardines a la sombra.",
  "Macizos de sombra.",
  "El color de las flores cambia con el suelo: azul en suelo ácido y rosa en suelo calizo.");
p("Hibisco", "Hibisc", "Hibiscus rosa-sinensis", "Malvaceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Jardines de la costa y macetas.",
  "Arbusto de flor muy vistoso.",
  "Flores grandes con una columna larga de estambres en el centro.");
p("Rosa de Siria", "Hibisc de Síria", "Hibiscus syriacus", "Malvaceae", "Arbusto", "Caduca", "Cultivada / ornamental",
  "Jardines y setos.",
  "Arbusto de flor de verano; aguanta el frío.",
  "Como el hibisco pero de hoja caduca y lobulada; flores lilas, rosas o blancas.", "seto");
p("Árbol de Júpiter", "Lagerstròmia / arbre de Júpiter", "Lagerstroemia indica", "Lythraceae", "Arbusto", "Caduca", "Cultivada / ornamental",
  "Calles, rotondas y jardines.",
  "Arbolito de flor de verano.",
  "Flores rosas arrugadas en verano y corteza lisa que se pela dejando manchas.", "urbano");
p("Fotinia", "Fotínia", "Photinia × fraseri", "Rosaceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Setos de jardines.",
  "Setos de brote rojo.",
  "Los brotes nuevos son rojos brillantes y luego se vuelven verdes.", "seto", { inat: "Photinia × fraseri" });
p("Limpiatubos", "Cal·listemon", "Melaleuca citrina", "Myrtaceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Jardines, medianas y rotondas.",
  "Arbusto de flor resistente a la sequía.",
  "Antes se llamaba Callistemon citrinus. Flores rojas en forma de cepillo de limpiar tubos.", "xero");
p("Mioporo", "Mioporo", "Myoporum laetum", "Scrophulariaceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Setos de la costa.",
  "Setos y pantallas contra el viento marino.",
  "Hojas brillantes con puntitos translúcidos. Le afecta mucho el trips del mioporo.", "seto litoral");
p("Evónimo", "Evònim", "Euonymus japonicus", "Celastraceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Setos y borduras.",
  "Setos recortados; hay variedades con hojas jaspeadas.",
  "Hojas opuestas, gruesas y brillantes con el borde algo dentado. Le ataca el oídio.", "seto");
p("Abelia", "Abèlia", "Abelia × grandiflora", "Caprifoliaceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Setos y macizos.",
  "Setos libres con flor.",
  "Florecitas blancas-rosadas en forma de campana durante meses; cálices rojizos.", "seto", { inat: "Linnaea × grandiflora" });
p("Nandina / bambú sagrado", "Nandina", "Nandina domestica", "Berberidaceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Patios y jardines.",
  "Arbusto de follaje de color.",
  "No es un bambú: hojas muy divididas que se ponen rojas en invierno y frutos rojos.");
p("Escalonia", "Escal·lònia", "Escallonia rubra", "Escalloniaceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Setos en jardines costeros.",
  "Setos de flor.",
  "Hojas pequeñas brillantes y algo pegajosas; flores rosas o rojas.", "seto litoral");
p("Jazmín azul / celestina", "Gessamí blau", "Plumbago auriculata", "Plumbaginaceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Vallas, setos y taludes.",
  "Arbusto semitrepador de flor azul.",
  "Flores azul celeste; el cáliz es pegajoso y se engancha a la ropa.", "xero");
p("Polígala", "Polígala", "Polygala myrtifolia", "Polygalaceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Jardines y rotondas.",
  "Arbusto de flor casi todo el año.",
  "Flores moradas que parecen de leguminosa, con un pequeño penacho.", "xero");
p("Brugmansia / trompetero", "Brugmànsia", "Brugmansia arborea", "Solanaceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Patios y jardines.",
  "Arbusto ornamental de flor colgante.",
  "Grandes flores colgantes en forma de trompeta. Toda la planta es muy tóxica.", "toxica", { inat: "Brugmansia" });
p("Duranta", "Duranta", "Duranta erecta", "Verbenaceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Setos y jardines de la costa.",
  "Setos y arbusto de flor.",
  "Flores lilas en racimos colgantes y frutos naranjas tóxicos.", "seto toxica");
p("Espino de fuego", "Piracant", "Pyracantha coccinea", "Rosaceae", "Arbusto", "Perenne", "Cultivada / ornamental",
  "Setos y muros.",
  "Setos defensivos y espalderas.",
  "Ramas espinosas y gran cantidad de frutos naranjas o rojos en otoño.", "seto");

/* No borres esta línea: avisa si hay plantas repetidas */
(function () { const vistos = new Set(); PLANTAS.forEach((pl) => { if (vistos.has(pl.sci)) console.warn("Planta repetida:", pl.sci); vistos.add(pl.sci); }); })();

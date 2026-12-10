# Prototipo Fase 1 — Demin House

Fuente: Figma Make "Diseño web Demin House"
https://www.figma.com/make/gr5IHrTgmOuKGLtwDzyndz/Dise%C3%B1o-web-Demin-House
(requiere sesión de Figma con acceso; la cuenta que lo ve es la del navegador "Browser 3" de Sergio).
Revisado el 10 dic 2026. Fotos del prototipo: Unsplash (las eligió Figma Make).

---

## 1. Brief original (prompt maestro de Emiliano, 16 nov)

> Actúa como un diseñador UI/UX senior y genera un flujo completo de 7 pantallas web responsivas
> (desktop 1440px) para "Demin House", una casa de diseño floral minimalista, elegante y sofisticada.

**Sistema de diseño y dirección visual**
- Paleta: fondo blanco cálido/marfil `#FAF7F2`; contenedores y tarjetas arena `#E8DFD3`;
  bordes y detalles secundarios gris piedra `#A8A29E`; textos y botones principales negro suave `#1C1917`.
- Tipografía: serif elegante (Playfair Display o Cormorant Garamond) para títulos; sans-serif limpia
  (Inter o Plus Jakarta Sans) para lectura y formularios.
- Estilo: minimalismo editorial, espacios amplios, jerarquía clara, fotografía protagonista,
  retícula de 12 columnas basada en **Bootstrap 5.3**.
- Idioma: todo en español.

**Pantalla 1 · Inicio**
- Header fijo: logotipo "Demin House" a la izquierda; menú Inicio, Portafolio, Servicios,
  Vajilla y mobiliario, Contacto; botón destacado "Solicitar una propuesta".
- Hero: foto editorial de montaje floral de mesa con cristalería y velas + título serif con la
  propuesta de valor + CTA "Solicitar una propuesta".
- Bloque resumen: tres tarjetas con los servicios principales y enlaces a portafolio y contacto.

**Pantalla 2 · Portafolio**
- Título serif "Portafolio".
- Filtros: "Mesas para eventos sociales", "Eventos corporativos", "Ambientación de restaurantes",
  "Ambientación de bares y cafeterías".
- Cuadrícula editorial de 3 columnas, tarjetas sin bordes pesados: foto, título del proyecto,
  breve descripción del concepto.

**Pantalla 3 · Servicios**
- Título serif "Servicios". Tres bloques:
  1. Diseño y montaje de mesas para eventos (sociales y corporativos).
  2. Ambientación comercial (restaurantes, bares y cafeterías).
  3. Renta de vajilla y mobiliario (catálogo público con fotos y descripciones generales,
     **sin precios ni cantidades**).
- Cada bloque: foto, lista de elementos que integra y botón "Solicitar una propuesta".

**Pantalla 4 · Formulario inicial**
- Contenedor centrado arena sobre marfil, título serif "Solicitar una propuesta".
- Obligatorios: Nombre completo, Número telefónico, Correo electrónico,
  Tipo de servicio (select: Diseño de eventos, Ambientación comercial, Renta de vajilla y mobiliario).
- Botón "Continuar".

**Pantalla 5 · Revisión de solicitud (formulario específico)**
- Tarjeta editorial en dos partes: resumen de datos de contacto + formulario dinámico según el servicio.
- Campos: Fecha del evento, Cantidad de invitados, Ubicación, Concepto o estilo deseado,
  Presupuesto estimado. Botón "Enviar solicitud".

**Pantalla 6 · Correo de confirmación (vista de plantilla)**
- Simulación de correo transaccional de lujo minimalista (marfil, borde fino arena).
- Logotipo, título serif "Confirmación de solicitud", mensaje de que la solicitud se recibió y el
  equipo preparará una propuesta personalizada.

**Pantalla 7 · Retorno a inicio**
- Tarjeta centrada arena: ícono sutil de verificación, título "Solicitud enviada", agradecimiento,
  aviso de que se envió confirmación al correo, botón "Volver al inicio".

---

## 2. Lo que realmente muestra el prototipo construido (observado)

### Lenguaje visual
- Display serif de alto contraste y trazo fino para títulos grandes; **una palabra final en itálica
  color taupe** (~`#8C7560`) que termina en punto: "permanecen.", "intención.", "celebrar y habitar.",
  "jardines", "extraordinario.", "momento.", "proyecto.", "imaginas.".
  (Verificar fuente exacta; candidatas Google Fonts: Cormorant Garamond Light / Italiana / Bodoni Moda.)
- Sans geométrica para cuerpo (tipo DM Sans). Eyebrows en MAYÚSCULAS pequeñas con tracking amplio.
- Insignia numérica "01/02/03" en cuadro marfil pegado a la esquina superior izquierda de cada foto.
- Botón primario: rectángulo negro suave, texto MAYÚSCULAS con tracking, flecha →.
- Link secundario: MAYÚSCULAS + flecha, subrayado fino ("DESCUBRIR MÁS →", "VER EL PROYECTO →").
- Secciones alternan marfil `#F7F4EF`/arena rosada `#EEE4DD`/arena `#E8DFD3`; cierre oscuro `#1C1A18`.
- Layout editorial: eyebrow a la izquierda en columna estrecha, título grande desplazado a la derecha.

### Navegación global
Header: logo "DEMIN / HOUSE" (serif espaciado), Inicio · Portafolio · Servicios · Vajilla y mobiliario ·
Contacto (activo subrayado) + botón negro "SOLICITAR UNA PROPUESTA →".
Contacto lleva al bloque oscuro final. Footer: logo · ESCRÍBENOS hola@deminhouse.mx · SÍGUENOS Instagram ·
© 2025 Demin House.

### Inicio
1. Hero dividido: izquierda eyebrow "DISEÑO FLORAL & AMBIENTACIÓN", título "Diseñamos momentos que
   *permanecen.*", texto "Composiciones florales, mesas y espacios creados con intención para celebrar
   lo excepcional.", botón. Derecha foto a sangre con caja arena "01 Atmósferas que cuentan historias únicas."
2. NUESTRA ESENCIA — "Lo bello sucede cuando cada detalle tiene *intención.*" + "En Demin House creamos
   experiencias visuales que conectan. Unimos flores, objetos, luz y textura para transformar cada
   encuentro en un recuerdo."
3. LO QUE HACEMOS — "Diseño para *celebrar y habitar.*" + 3 cards con foto numerada:
   EVENTOS SOCIALES Y CORPORATIVOS / Diseño y montaje de mesas · RESTAURANTES, BARES Y CAFETERÍAS /
   Ambientación comercial · PIEZAS QUE COMPLETAN LA EXPERIENCIA / Renta de vajilla y mobiliario.
4. Proyecto destacado a sangre (foto oscura): "PROYECTO DESTACADO · 2025", "Una cena entre *jardines*",
   "Una celebración íntima donde las flores crecieron sobre la mesa, entre velas, cristal y
   conversaciones largas.", "VER EL PROYECTO →".
5. Cierre oscuro: "HABLEMOS DE TU PRÓXIMA OCASIÓN" / "Creemos algo *extraordinario.*" + footer.

### Portafolio
Eyebrow "UNA SELECCIÓN DE NUESTRO TRABAJO", título gigante "Portafolio" con texto lateral
"Cada proyecto nace de una historia distinta. Diseñamos espacios que se sienten tan únicos como
quienes los habitan." Barra de filtros: TODOS + las 4 categorías (funcionales).
Grid de 3 columnas **escalonado** (alturas desplazadas), 6 proyectos:

| # | Categoría | Proyecto | Descripción |
|---|---|---|---|
| 01 | Mesas para eventos sociales | Cena entre jardines | Una mesa orgánica en marfil, cristal y follaje silvestre. |
| 02 | Eventos corporativos | Encuentro Nómada | Sobriedad contemporánea para una cena de marca. |
| 03 | Ambientación de restaurantes | Casa Oliva | Ritmo natural, cerámica y flor de temporada. |
| 04 | Mesas para eventos sociales | Celebración íntima | Una composición cálida a la luz de las velas. |
| 05 | Eventos corporativos | Lanzamiento Forma | Volúmenes escultóricos y una paleta monocromática. |
| 06 | Ambientación de bares y cafeterías | Bar Lento | Texturas honestas para un espacio que invita a quedarse. |

Cierre arena: "TU HISTORIA PUEDE SER LA SIGUIENTE" / "Imaginemos juntos tu próximo *momento.*" + botón.

### Servicios
Eyebrow "UNA VISIÓN COMPLETA", título "Servicios." + "De la primera idea al último detalle. Diseñamos,
curamos y producimos experiencias con una mirada integral." Tres bloques foto/texto alternados:
- 01 Diseño y montaje de mesas — "Creamos una atmósfera completa alrededor de la mesa, cuidando cada
  gesto desde la dirección creativa hasta el montaje final." Lista: Concepto y paleta visual ·
  Diseño floral · Vajilla, cristalería y textiles · Montaje y desmontaje.
- 02 Ambientación comercial — "Traducimos la identidad de tu espacio en composiciones botánicas
  memorables que evolucionan con cada temporada." Lista: Dirección estética · Diseño floral periódico ·
  Styling de espacios · Instalaciones temporales.
- 03 Renta de vajilla y mobiliario — "Una colección curada de piezas atemporales para mesas con
  carácter, disponible para producciones y celebraciones." Lista: Vajilla y cristalería · Cubiertos y
  textiles · Mesas y sillas · … · Objetos decorativos.

### Vajilla y mobiliario
Eyebrow "COLECCIÓN CURADA", "Vajilla & *mobiliario.*" + "Piezas singulares que aportan textura,
carácter y armonía a cada composición." Sub-barra "CATÁLOGO DE INSPIRACIÓN" + "La selección final se
personaliza de acuerdo con el concepto, número de invitados y disponibilidad."
Grid 2 columnas escalonado: 01 VAJILLA ARTESANAL · Colección Arena / 02 CERÁMICA NATURAL · Jarra Forma /
03 CRISTALERÍA · Cristal Humo / 04 TEXTILES DE MESA · Lino Crudo / (… más piezas).
Cierre: "¿BUSCAS UNA PIEZA PARTICULAR?" / "Cuéntanos sobre tu *proyecto.*" + botón.

### Solicitar una propuesta (pantallas 4–7)
Split: izquierda oscura "TU PRÓXIMO PROYECTO COMIENZA AQUÍ" / "Hablemos de lo que *imaginas.*" +
"Comparte con nosotros algunos datos iniciales. Nuestro equipo te contactará para comenzar a diseñar
una propuesta a tu medida." + foto con sello circular "DH". Derecha: indicador de pasos 01 —— 02,
"INFORMACIÓN INICIAL", "Solicitar una propuesta", "Todos los campos son obligatorios.", campos con
línea inferior (sin caja), select, botón negro ancho "CONTINUAR →", "Al continuar, aceptas nuestro
aviso de privacidad." Validación nativa activa. Pasos 2, correo y confirmación según el brief.

---

## 3. Datos exactos del render (leídos del prototipo el 10 dic 2026)

Medidos con el navegador sobre el preview publicado de Figma Make, a 1440 px de ancho.
Esto manda sobre las estimaciones "a ojo" de la sección 2.

### Tipografía — confirmada
- **Títulos: `Italiana`, peso 400** (no Cormorant ni Bodoni; queda cerrada la duda de la sección 2).
  La palabra final en itálica usa la MISMA familia con `font-style: italic` sintética.
- **Cuerpo, eyebrows, nav y botones: `DM Sans`**, pesos 300 / 400 / 500.
- El preview carga además Open Sans, Plus Jakarta Sans y Quill Sans Display: son fuentes por defecto
  de Figma Make, **no se usan**. No hace falta incluirlas.

| Elemento | Familia | Tamaño | Peso | Interlineado | Tracking | Color |
|---|---|---|---|---|---|---|
| H1 hero (1440) | Italiana | 87.84 px | 400 | 82.57 px (0.94) | −3.07 px (−0.035em) | `#1C1917` |
| Palabra en itálica | Italiana *italic* | = H1 | 400 | — | — | **`#8B7561`** |
| Eyebrow | DM Sans | 9 px | 500 | — | 1.8 px (0.2em) | `#1C1917` + `uppercase` |
| Párrafo | DM Sans | 15 px | 300 | 27 px (1.8) | — | `#655E58` |
| Link del nav | DM Sans | 12 px | 400 | — | 0.48 px (0.04em) | `#1C1917` |
| Botón primario | DM Sans | 11 px | 400 | — | 1.32 px (0.12em) | `#FAF7F2` sobre `#1C1917` |

El H1 es fluido (87.84 px es el valor a 1440): usar `clamp()`.

### Color y estructura — confirmados
- Fondo general y header: **`#FAF7F2`**. Texto: `#1C1917`. Texto secundario: **`#655E58`**.
- Acento único (itálicas, puntos decorativos): **`#8B7561`**.
- Bloque arena de sección: **`#EEE7DE`**. Cierre oscuro: **`#1C1917`**.
- Header: **92 px** de alto, borde inferior `1px solid rgba(28,25,23,.1)`.
- Botón primario: **esquinas a 0 px** (rectángulo puro), padding ~14 px / 18 px.
- Contenido a ~1238 px dentro de 1440 (sin `max-width`: son paddings laterales de ~86–115 px).
- Secciones: padding vertical de ~70–140 px.

### Correcciones al contenido
- **Vajilla y mobiliario tiene exactamente 4 piezas**, no más: 01 Colección Arena · 02 Jarra Forma ·
  03 Cristal Humo · 04 Lino Crudo. Cierra con "¿BUSCAS UNA PIEZA PARTICULAR? / Cuéntanos sobre tu
  *proyecto.*" **y además** el bloque oscuro "Creemos algo *extraordinario.*".
- Servicios · bloque 03, lista completa (en la sección 2 faltaba un punto):
  Vajilla y cristalería · Cubiertos y textiles · Mesas y sillas · **Objetos decorativos**.
- Las listas de Servicios usan una **raya (—)** como viñeta, no bullets.
- La vista de Solicitar propuesta **no lleva el header del sitio**: solo el logotipo (que regresa al
  inicio) y el botón "Continuar". Placeholders reales: "Escribe tu nombre", "+52 000 000 0000",
  "tu@correo.com", "Selecciona una opción".

### Fotos del prototipo (Unsplash) — IDs exactos
Todas son de `images.unsplash.com`. Se pueden bajar con
`https://images.unsplash.com/<id>?w=1600&q=80&fm=jpg`. Varias se repiten entre vistas.

| Destino en `img/` | ID de Unsplash | Alt del prototipo |
|---|---|---|
| `inicio-hero.jpg` | `photo-1660511057210-f7fba78d2741` | Mesa editorial con flores blancas y velas |
| `inicio-servicio-01-eventos.jpg` | `photo-1649615879405-fc46803d0963` | Diseño y montaje de mesas |
| `inicio-servicio-02-comercial.jpg` | `photo-1674519731277-e88b275a4d59` | Ambientación comercial |
| `inicio-servicio-03-vajilla.jpg` | `photo-1633856858940-42229cb53dd3` | Renta de vajilla y mobiliario |
| `inicio-destacado.jpg` | `photo-1553705426-c702161740bb` | Montaje floral de una cena íntima |
| `portafolio-01-cena-entre-jardines.jpg` | `photo-1649615644622-6d83f48e69c5` | Cena entre jardines |
| `portafolio-02-encuentro-nomada.jpg` | `photo-1768508949823-26255327c264` | Encuentro Nómada |
| `portafolio-03-casa-oliva.jpg` | `photo-1674519731277-e88b275a4d59` | Casa Oliva (repite servicio 02) |
| `portafolio-04-celebracion-intima.jpg` | `photo-1553705426-c702161740bb` | Celebración íntima (repite destacado) |
| `portafolio-05-lanzamiento-forma.jpg` | `photo-1632999013534-d857b592d531` | Lanzamiento Forma |
| `portafolio-06-bar-lento.jpg` | `photo-1753442843855-0f27cea7f4f1` | Bar Lento |
| `vajilla-01-coleccion-arena.jpg` | `photo-1633856858940-42229cb53dd3` | Colección Arena (repite servicio 03) |
| `vajilla-02-jarra-forma.jpg` | `photo-1570426359438-e9d176f6de97` | Jarra Forma |
| `vajilla-03-cristal-humo.jpg` | `photo-1649615879405-fc46803d0963` | Cristal Humo (repite servicio 01) |
| `vajilla-04-lino-crudo.jpg` | `photo-1649615644622-6d83f48e69c5` | Lino Crudo (repite portafolio 01) |

Son **10 archivos únicos**. Falta registrar la foto del panel oscuro de Solicitud.
Si Sergio pasa fotos propias, estas quedan como respaldo.

### Cómo volver a abrir el prototipo
El archivo de Figma Make es de solo lectura (sin pestaña Code: hace falta asiento Full o Dev).
El render vive en un iframe de `…-figmacachedpreview.figma.site` cuya URL lleva token: se llega
abriendo el link de Figma Make en Chrome con la sesión de Sergio y saltando al `src` de ese iframe.

### Pantallas 4 y 5 — detalle exacto (capturadas llenando el formulario)

**Pantalla 4 · Información inicial.** Split: izquierda `#1C1917` a sangre con eyebrow
"TU PRÓXIMO PROYECTO COMIENZA AQUÍ", título "Hablemos de lo que *imaginas.*", párrafo y foto con
sello circular "DH"; derecha marfil con indicador `01 —— 02`, eyebrow "INFORMACIÓN INICIAL",
título "Solicitar una propuesta", nota "Todos los campos son obligatorios.".
Campos con **línea inferior** (sin caja); al enfocar, el campo sí muestra un recuadro.
Placeholders: `Escribe tu nombre` · `+52 000 000 0000` · `tu@correo.com` · `Selecciona una opción`.
El select es **nativo**, con las 3 opciones del brief. Botón negro ancho "CONTINUAR →" y la línea
"Al continuar, aceptas nuestro aviso de privacidad.". **Esta vista no lleva el header del sitio**:
solo el logotipo, que regresa al inicio.

**Pantalla 5 · Detalles del proyecto.** Encabezado centrado (no split): eyebrow
"PASO 02 · DETALLES DEL PROYECTO", título "Cuéntanos un poco *más.*" y bajada
"Estos detalles nos ayudarán a preparar una propuesta alineada con tu visión.".
Debajo, una tarjeta a dos columnas:
- Izquierda arena `#EEE7DE`: eyebrow "TU INFORMACIÓN", título "Resumen de contacto", y los datos
  capturados con etiqueta chica arriba (NOMBRE · TELÉFONO · CORREO · SERVICIO), separados por línea
  fina. Al pie, link "← EDITAR INFORMACIÓN".
- Derecha marfil: eyebrow con el servicio elegido (ej. "DISEÑO DE EVENTOS"), título
  "Detalles de tu evento" y los campos: **FECHA DEL EVENTO** (input date) · **CANTIDAD DE INVITADOS**
  (placeholder "Ej. 80") · **UBICACIÓN** (placeholder "Ciudad y lugar, si ya lo conoces") ·
  **CONCEPTO O ESTILO DESEADO** (textarea) · **PRESUPUESTO ESTIMADO** (select).
- Cierra con botón negro de ancho completo "ENVIAR SOLICITUD →".

**Rangos de presupuesto del prototipo** (sirven de ancla para la estimación del cotizador):
`$20,000 – $40,000 MXN` · `$40,000 – $80,000 MXN` · `$80,000 – $150,000 MXN` · `Más de $150,000 MXN`.

**El prototipo no tiene backend**: cero llamadas `fetch`/XHR y ningún cliente tipo Supabase. Todo el
flujo de pantallas es navegación en el cliente, así que "Enviar solicitud" solo cambia de vista.

Foto del panel oscuro de Solicitud: `photo-1632999013534-d857b592d531` (la misma de Lanzamiento Forma),
alt "Detalle floral de Demin House" → `img/solicitud-lateral.jpg`.

### Pantallas 6 y 7 — detalle exacto (capturadas enviando el formulario de prueba)

El formulario del paso 2 usa **validación nativa de HTML** (`required`): al enviar con un campo
vacío, el navegador muestra su globo "Completa este campo" sobre el campo, que además se recuadra.
Útil: es justo el comportamiento que pide la rúbrica para "validar un dato".

**Pantalla 6 · Vista previa del correo.** Fondo arena a toda la página, con el logotipo arriba a la
izquierda. Barra superior: eyebrow "VISTA PREVIA DEL CORREO DE CONFIRMACIÓN" y, a la derecha, el link
"Continuar al sitio →". En el centro, una **hoja marfil angosta** (el correo) con:
- Logotipo "DEMIN / HOUSE" centrado.
- Eyebrow "SOLICITUD RECIBIDA" y título "Confirmación de *solicitud.*" (centrado).
- Línea divisoria fina, y el cuerpo:
  - "Hola <primer nombre>,"
  - "Hemos recibido correctamente tu solicitud para <servicio>. Gracias por considerar a Demin House
    para dar forma a este momento."
  - "Nuestro equipo revisará cada detalle y se pondrá en contacto contigo en un plazo de 2 días
    hábiles para preparar una propuesta personalizada."
- Dos datos con etiqueta chica: **REFERENCIA** `DH—2026—024` (formato `DH—<año>—<nnn>`) y
  **SERVICIO** con el elegido.
- Despedida "Con cariño, / El equipo de Demin House".
- Pie del correo: "DEMIN HOUSE · CIUDAD DE MÉXICO" y "hola@deminhouse.mx · @deminhouse".

**Pantalla 7 · Solicitud enviada.** Ojo: **no es una tarjeta centrada arena** como decía el brief,
sino un **split** — izquierda la foto del hero a sangre, derecha marfil con todo centrado:
- Ícono de verificación (palomita dentro de un círculo de línea fina).
- Eyebrow "TODO LISTO", título "Solicitud *enviada.*".
- "Gracias por confiar en Demin House. Hemos enviado una confirmación a **<correo>**."
- "Nuestro equipo revisará tu solicitud y te contactará muy pronto."
- Botón "VOLVER AL INICIO" y, debajo, "REFERENCIA · DH—2026—024".

El número de referencia y el nombre/correo se arrastran desde el formulario: en la maqueta salen de
`sessionStorage` (con try/catch), como ya plantea `CONTEXTO-CODE.md` §8.

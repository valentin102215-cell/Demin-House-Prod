# CONTEXTO PARA CLAUDE CODE — Demin House (Entregable 3: maqueta funcional)

> **Léelo completo antes de escribir una línea.** Es el documento maestro para las sesiones de
> Claude Code en este repo. `CLAUDE.md` es el resumen que se carga solo; aquí está todo el detalle.
> Escrito el 10 dic 2026 al pasar el trabajo desde una sesión de chat con Sergio.
> Todo en **español**: respuestas, textos del sitio, commits.

---

## 0. Cómo funcionan las sesiones de trabajo

**Para Sergio (el usuario):**
1. Entra a **claude.ai/code**, elige el repo **Demin-House-Prod** y describe la tarea
   (ej. "Arranca la Fase A del plan de CONTEXTO-CODE.md").
2. La sesión corre en la nube: clona el repo, instala sola las skills (hook de `.claude/settings.json`),
   trabaja, y sube los cambios a una rama. Sigue corriendo aunque cierres la pestaña; se puede
   revisar desde el celular.
3. Sergio revisa en la liga de GitHub Pages (o en las capturas que le mande la sesión) y pide ajustes
   en la misma conversación.
4. Cada sesión nueva empieza **sin memoria**: lo único que sabe es lo que está en este repo. Por eso
   al terminar cada sesión se actualiza la **Bitácora** (sección 12) con qué quedó hecho y qué sigue.

**Para la sesión de Code (tú):**
- Trabaja por fases (sección 9). Cada fase termina con algo que abre en el navegador, verificado.
- Rama de trabajo por fase (`fase-a-base`, `fase-b-cotizador`, …), PR o merge a `main` cuando Sergio
  apruebe. `main` = lo último aprobado y lo que publica GitHub Pages.
- No preguntes lo que ya responde este documento. Pregunta solo lo de la sección 1 si aún falta.
- Commits en español, pequeños y descriptivos.

### Red de la sesión en la nube (importante para imágenes y fuentes)
El entorno por defecto tiene acceso **limitado** a internet: npm y GitHub funcionan; sitios de fotos
(Unsplash, Pexels) y Google Fonts probablemente **no**. Por eso:
- **Bootstrap** se instala con npm (`npm i bootstrap@5.3`) y se copian `bootstrap.min.css` y
  `bootstrap.bundle.min.js` a `css/` y `js/vendor/`. Nada por CDN.
- **Fuentes** con paquetes npm de Fontsource (`@fontsource/cormorant-garamond`, `@fontsource/dm-sans`
  o las elegidas), copiando los `.woff2` a `css/fonts/` y declarando `@font-face` en `styles.css`.
- **Imágenes**: ver sección 7. Si la red las bloquea, NO inventes otra forma de bajarlas: pídele a
  Sergio que las suba a `img/` o que permita esos dominios en la configuración del entorno de la nube
  (acceso de red del entorno: agregar `images.unsplash.com` y `images.pexels.com`).

---

## 1. Decisiones de Sergio (10 dic 2026)

| Tema | Decisión |
|---|---|
| Fotos | **Sergio las pasa directamente en la sesión de Code.** Guardarlas en `img/` con la convención de la sección 7. Mientras llegan, dejar los `<img>` con su ruta final y un placeholder neutro (bloque arena con proporción correcta), nunca imágenes rotas |
| Precios del cotizador | **Ficticios por ahora.** Usar valores de ejemplo en `DH.catalogo` (`js/app.js`), siempre etiquetados "Estimación de ejemplo" |
| GitHub Pages | Sergio lo activa cuando se le avise al terminar la Fase A (Settings → Pages → Deploy from branch → `main` / root) |
| Concepto de escenas (sección 5) | Aprobado como plan; el Cotizador es la prioridad |
| Fecha límite | No definida: avanzar por fases y reportar al cierre de cada una |

---

## 2. El proyecto y el alcance

**Demin House**: casa de diseño floral y ambientación — montaje de mesas para eventos sociales y
corporativos, ambientación de restaurantes/bares/cafeterías y renta de vajilla y mobiliario.
Es un **proyecto escolar en 4 etapas**; el prototipo (Fase 1) lo hizo el equipo del cliente en Figma
Make. **Bit3io (Sergio y Valentín) solo hace la maqueta y lo técnico.**

**Hacemos:** las vistas en HTML/CSS/JS/Bootstrap con la estructura de la rúbrica, fieles al prototipo;
datos de ejemplo; JS básico con la estructura lista para la API; escenas anatomy; verificación
responsiva; GitHub Pages y el ZIP.

**NO hacemos:** documento de evidencia, capturas para ese documento, descripciones de vistas, nombres
de integrantes, entrega en la plataforma escolar, conexión a API/backend.

Fuentes de verdad, en este orden:
1. `docs/InstruccionesEntregable3.pdf` (rúbrica del profesor) — **BASE técnica, se cumple completa.**
2. `docs/prototipo-fase1.md` — contenido, textos, orden de secciones y estilo del prototipo.
3. `docs/brief-cliente.md` — para qué sirve el sitio y el flujo del negocio, en palabras del cliente.
   **Agrega el seguimiento por WhatsApp, que el prototipo no muestra** (ahí viene dónde entra).
4. `docs/catalogo-y-precios.md` — servicios ampliados (bodas, XV años, planes comerciales) y los
   **precios ficticios** del cotizador, anclados en investigación del mercado mexicano.
5. Este documento — cómo construirlo y el enfoque de diseño.

---

## 3. La rúbrica es la base (regla número uno)

Todo lo de diseño va **encima** y nunca puede romper un punto del PDF. Si chocan, gana el PDF.

| Punto del PDF | Cómo se cumple |
|---|---|
| HTML, CSS, JS y Bootstrap | HTML por vista, `css/styles.css`, `js/app.js`, Bootstrap 5.3 real (componentes, no solo grid) |
| Parecerse lo más posible al prototipo | Textos, orden, colores y tipografía de `docs/prototipo-fase1.md` |
| Estructura `index.html`, `css/styles.css`, `js/app.js`, `img/` (+ más HTML) | Exacta. No renombrar `styles.css` ni `app.js`. Extras dentro de `css/`, `js/`, `img/` |
| Componentes Bootstrap | Navbar + offcanvas móvil, cards, botones, formularios con validación, alerts, modal, accordion/tabs, tabla |
| Datos de ejemplo | En HTML o en arreglos de `js/app.js` |
| JS: mostrar/ocultar, cambiar contenido, responder a botón, validar, preparar API | Filtros, pasos de formulario, validación, resumen dinámico, cotizador, `fetch` preparado y comentado |
| Páginas abren, enlaces, imágenes, estilos, sin errores visibles | **Abre con doble clic desde el ZIP descomprimido (file://)**: sin módulos ES, sin fetch de archivos locales, rutas relativas |
| Computadora, tableta, celular | Verificar 1440 / 768 / 390 px |
| ZIP con html, css, js, imágenes | `bash scripts/build-zip.sh` |

---

## 4. Skills de diseño — OBLIGATORIAS ("sí o sí")

Se instalan solas al iniciar la sesión (`scripts/setup-skills.sh` → `~/.claude/skills/`). Si no
aparecen en tu lista de skills, corre el script y lee los `SKILL.md` directamente. **Carga la skill
antes de hacer el trabajo que le corresponde** (Skill tool o leyendo su SKILL.md).

| Skill | Repo | Cuándo usarla aquí |
|---|---|---|
| ⭐ **anatomy** | wheresryan22/anatomy | Todas las escenas isométricas (sección 5). **La más importante para Sergio.** |
| `awesome-design-md` | VoltAgent/awesome-design-md | Fase A: leer `ysl`, `apple`, `airbnb` (y `linear.app` para espaciado) y escribir `docs/DESIGN.md` de Demin House |
| `ui-ux-pro-max`, `design-system`, `ui-styling`, `brand` | nextlevelbuilder/ui-ux-pro-max-skill | Tokens, par tipográfico, reglas UX y accesibilidad (contraste, tamaños táctiles, formularios). Ojo: `ui-styling` asume Tailwind/shadcn; aquí solo toma sus criterios, el stack es **Bootstrap** |
| `animate`, `choreograph`, `apple-design`, `emil-design-eng` | emilkowalski/skills | Entradas, transiciones entre pasos del formulario, hover/press, easing y duraciones |
| `review-animations`, `interrupt-ui`, `animation-performance`, `fix-layout-shift`, `mobile-native`, `break-ui` | emilkowalski/skills | Revisión al cierre de cada fase: nada brinca, todo se puede interrumpir, 60 fps, sin layout shift, bien en celular, aguanta datos extremos |

### 4.1 anatomy: el punto que pidió Sergio

**Sí usa lo que anatomy trae por defecto** — su kit (`kit/iso-kit.mjs`, `lathe.mjs`, `tube.mjs`), la
proyección isométrica, el sombreado de cuatro tonos, el orden de pintado, los sólidos con muchas piezas
pequeñas y precisas, el movimiento calmado con easing o resortes, el tour automático en reposo, la
lectura en vivo, el tema claro y sus verificaciones (`--audit`, `scripts/lines.mjs`, `capture.mjs`).

**Pero adáptalo.** No queremos las láminas técnicas por defecto (tarjeta oscura con "Fig 1 · Anatomy
3D", título técnico, "PASA EL PUNTERO PARA RECORRER EL PROCESO"). A Sergio no le disgustan, pero aquí
**la ilustración es parte de la interfaz y reacciona a lo que el usuario elige**, como en
https://bit3io.com/camino-de-las-animas/directorio (mapa 3D de la CDMX fijo junto a las fichas; cada
lugar se levanta como columna de luz; al tocarlo la cámara vuela ahí y aparece su ficha; si nadie
toca, recorre solo).

Reglas de la adaptación:
- **Sin marco "Fig n"**: la escena vive dentro del layout (columna sticky, fondo de hero, panel del
  cotizador). Las palabras salen del dibujo y van a la UI Bootstrap de al lado.
- **"El objeto es la explicación"** (regla central de anatomy) aplicada a la marca: los objetos son
  mesas, floreros, candelabros, vajilla, textiles, vitrinas, flores. Muy detallados (regla de anatomy:
  a 1× se lee claro, a 4× sigue habiendo detalle real), nunca cajas genéricas.
- **Tema claro** con la paleta de la marca (sección 6): base marfil/arena, estructura piedra, sujeto
  en tonos de la flor/porcelana; **un solo acento** taupe `#8C7560` (o el color de flor elegido en el
  cotizador, que es "el sujeto").
- La **lectura en vivo** de anatomy se vuelve el resumen de la UI (ej. "Mesa imperial · 24 invitados ·
  Camino floral · Peonía + eucalipto · Paleta rubor").
- Movimiento: calmado, interrumpible, se detiene fuera de pantalla, una imagen fija con
  `prefers-reduced-motion`. La página debe funcionar y verse bien **sin** la escena (progressive
  enhancement).
- Sin WebGL salvo que se justifique (un brillo de vela es opcional); mantener SVG para que funcione
  en cualquier computadora del profesor.
- **Compatibilidad con la rúbrica:** los scripts de build de anatomy (`scripts/escenas/*.build.mjs`,
  Node) viven fuera del ZIP y **emiten archivos estáticos**: `js/escenas/<nombre>.js` como script
  clásico (sin `import`/`export`, registra en `window.DH.escenas`) más el SVG estático inicial dentro
  del HTML o en ese JS. Nada que requiera servidor.
- Tamaños según anatomy: el Cotizador es un **Hero** (80–150 piezas, ~2–4 h); las demás escenas son
  **Figure** (40–80 piezas, ≤1 h cada una). Avisa a Sergio el tiempo antes de un Hero.

---

## 5. Escenas anatomy (de la más importante a la menos)

### 5.1 ⭐ Cotizador dinámico "Diseña tu mesa" (el ejemplo que dio Sergio)
Página: `cotizador.html` (y su resultado alimenta `solicitud.html`). Enlazado desde el header y desde
cada "Solicitar una propuesta" de Servicios.

**Idea:** el usuario arma su propuesta eligiendo flor, colores, tipo de arreglo, vajilla e invitados,
y una mesa isométrica **se va transformando en vivo** con cada elección. A la derecha (o abajo en
celular) un resumen y una estimación de ejemplo. Al terminar, "Solicitar esta propuesta" lleva al
formulario con los datos ya llenos.

Controles (Bootstrap) → efecto en la escena:

| Control | Componente Bootstrap | Opciones de ejemplo | Qué cambia en la mesa |
|---|---|---|---|
| Tipo de evento / espacio | `btn-group` + `btn-check` | **Boda · XV años · Cena corporativa · Celebración íntima** · Restaurante · Bar/cafetería | Forma de la mesa (imperial larga, redonda, bistró, barra) + backdrop en XV años |
| Tipo de arreglo | `btn-check` (cards seleccionables) | Centro bajo · Alto con candelabro · Camino floral · Instalación colgante | Geometría del arreglo: bajo y ancho, alto sobre candelabro de plata, camino continuo sobre la mesa, flores colgando de una estructura |
| Flor principal | `form-select` o cards | Rosa garden · Peonía · Lisianthus · Gypsophila · Flor silvestre · Seca/pampas | Forma de cada flor (pétalos por capas, pompones, nubes de gypsophila, espigas secas) |
| Paleta de color | swatches `btn-check` | Marfil · Rubor · Terracota · Verde salvia · Monocromo blanco | Color de flores y textiles (el acento único de la escena) |
| Follaje | `form-check` switches | Eucalipto · Helecho · Olivo | Ramas que salen del arreglo |
| Vajilla y textiles | `form-select` | Colección Arena · Cristal Humo · Lino Crudo · Jarra Forma | Platos, copas, servilletas y mantel cambian de material/tono |
| Velas | `form-switch` | Sí / No | Velas altas encendidas con brillo suave |
| Invitados | `form-range` (2–120) + número | — | Cantidad de cubiertos; si pasa de lo que cabe, aparecen más mesas (cámara se aleja suave) |

- **Lectura en vivo** (lo de anatomy): línea editorial bajo la escena + tabla Bootstrap de resumen.
- **Estimación de ejemplo** — catálogo, multiplicadores y fórmula completa en
  `docs/catalogo-y-precios.md`: rango calculado en JS con precios de ejemplo (ej. base por mesa, costo por
  invitado según arreglo, multiplicador por flor de temporada), siempre etiquetado
  **"Estimación de ejemplo · la propuesta final la prepara el equipo de Demin House"**. Los datos de
  ejemplo viven en un objeto `DH.catalogo` en `js/app.js` con una función `obtenerCatalogo()` que hoy
  devuelve el objeto y mañana hará `fetch` a la API (dejar comentado).
- Transiciones: cada cambio se anima (piezas que aparecen creciendo desde la mesa, cubiertos que se
  acomodan en cascada con `choreograph`), interrumpible si el usuario cambia rápido.
- Tour en reposo: si nadie toca nada en 6–8 s al cargar, la escena cicla 3 combinaciones de muestra.
- "Solicitar esta propuesta" guarda la selección en `sessionStorage` (con try/catch) y abre
  `solicitud.html` con Tipo de servicio, Invitados, Concepto y Presupuesto ya llenos.

### 5.2 Inicio — la mesa se arma con el scroll (Figure)
Junto a "Lo que hacemos" o como segundo bloque del hero: una mesa isométrica que se monta por capas
conforme haces scroll (mantel → vajilla → cristalería → centro floral → velas). El hero principal sigue
siendo la foto del prototipo.

### 5.3 Servicios — una escena por servicio (Figure)
Los tres bloques del prototipo. Una escena sticky que cambia según el bloque visible: mesa de evento,
rincón de restaurante (mesa de bistró, lámpara colgante, florero), repisa de vajilla. Cada elemento de
la lista ("Concepto y paleta visual", "Diseño floral"…) resalta su pieza en la escena al pasar el mouse.

### 5.4 Vajilla y mobiliario — la vitrina (Figure)
Un gabinete/vitrina isométrica de madera con cajones y repisas. Al hacer clic en una card del catálogo,
su cajón se abre o su pieza se ilumina, y se abre un **modal Bootstrap** con foto y descripción.
**Sin precios ni cantidades** (lo dice el brief).

### 5.5 Portafolio — maqueta sticky de los espacios (Figure, opcional)
Como el mapa de Camino de las Ánimas: maqueta de 6 espacios (uno por proyecto) fija junto al grid; los
filtros mueven la cámara a los espacios de esa categoría; al pasar por una card se ilumina su espacio;
tour en reposo. Si el tiempo no alcanza, esta es la que se omite.

---

## 6. Sistema de diseño (del brief + lo observado en el prototipo)

- Colores: marfil `#FAF7F2` (fondo, el prototipo usa ~`#F7F4EF`), arena `#E8DFD3`, arena rosada
  `#EEE4DD`, piedra `#A8A29E`, negro suave `#1C1917`, cierre oscuro `#1C1A18`, acento taupe `#8C7560`.
- Tipografía: display serif fino de alto contraste para títulos (brief: Playfair Display o Cormorant
  Garamond; el render del prototipo se ve como Cormorant Garamond Light/Italiana, comparar y elegir) +
  sans geométrica para texto (brief: Inter o Plus Jakarta Sans; el render parece DM Sans).
- Firma de la marca: **última palabra del título en itálica taupe con punto final** ("permanecen.",
  "intención."), eyebrows en MAYÚSCULAS pequeñas con tracking, insignias "01/02/03" en cuadro marfil en
  la esquina de cada foto, botón negro rectangular MAYÚSCULAS con flecha →, links "DESCUBRIR MÁS →"
  subrayados, layout editorial (eyebrow en columna estrecha a la izquierda, título desplazado).
- Escribir `docs/DESIGN.md` en la Fase A (con `awesome-design-md` + `design-system`) y respetarlo.

---

## 7. Imágenes

- Todas dentro de `img/`, en `.jpg` optimizadas (máx. ~1600 px de ancho, ~200–350 KB; usar `sharp` por
  npm para redimensionar). `width`/`height` en cada `<img>` para evitar layout shift, `loading="lazy"`
  salvo la del hero, `alt` en español.
- Nombres: `img/<pagina>-<seccion>-<n>.jpg` (ej. `inicio-hero.jpg`, `portafolio-03-casa-oliva.jpg`).
- Lista mínima (las escenas del prototipo; ~22 fotos):
  - Inicio: hero (mesa con flores blancas, cristalería y velas), 3 servicios (mesa larga con flores
    secas y luces bokeh; mesa de restaurante con florero bajo lámpara dorada; plato artesanal sobre
    lino), proyecto destacado (mesa con candelabros de plata y gypsophila sobre fondo oscuro).
  - Portafolio: 6 proyectos (Cena entre jardines, Encuentro Nómada, Casa Oliva, Celebración íntima,
    Lanzamiento Forma, Bar Lento).
  - Servicios: 3 fotos grandes (pueden repetir las de Inicio).
  - Vajilla: Colección Arena, Jarra Forma, Cristal Humo, Lino Crudo + 2–4 piezas más (cubiertos,
    mesas y sillas, objetos decorativos).
  - Solicitud: foto vertical de arreglo en tonos rubor con copas doradas.
  - Logo: texto "DEMIN / HOUSE" en SVG (no imagen bitmap).
- Si las fotos no se pueden descargar desde la sesión: dejar los `<img>` con su ruta final y un
  `img/README.md` con la lista exacta de archivos que faltan para que Sergio los suba.

---

## 8. Mapa del sitio (mínimo 5 páginas; el plan son 8)

Estructura de archivos:
```
index.html            Inicio
portafolio.html       Portafolio con filtros
proyecto.html         Detalle de proyecto (destino de "VER EL PROYECTO")
servicios.html        Servicios
vajilla.html          Vajilla y mobiliario (catálogo)
cotizador.html        ⭐ Diseña tu mesa (cotizador dinámico)
contacto.html         Contacto: WhatsApp, correo e Instagram
solicitud.html        Solicitar una propuesta: paso 1 (datos) y paso 2 (detalles)
confirmacion.html     Vista del correo de confirmación + "Solicitud enviada"
css/styles.css        estilos propios (nombre obligatorio)
css/bootstrap.min.css
css/fonts/*.woff2
js/app.js             JS propio (nombre obligatorio)
js/vendor/bootstrap.bundle.min.js
js/escenas/*.js       escenas anatomy compiladas (scripts clásicos)
img/*.jpg, img/logo.svg
```

Por página (contenido exacto en `docs/prototipo-fase1.md`):

| Página | Secciones | Bootstrap | JavaScript |
|---|---|---|---|
| Inicio | Header fijo, hero dividido, Nuestra esencia, Lo que hacemos (3 cards), Proyecto destacado, cierre oscuro, footer | navbar + offcanvas, cards, botones | estado activo del menú, entradas al hacer scroll, escena 5.2 |
| Portafolio | Encabezado, filtros (Todos + 4), grid escalonado 6 proyectos, cierre arena | nav-pills/tabs como filtros, cards, modal (vista rápida) | filtrar por categoría, abrir modal con datos del proyecto, escena 5.5 |
| Proyecto | Foto a sangre, ficha (categoría, año, espacio), galería, "Otros proyectos" | carousel o grid, breadcrumb, cards | contenido desde arreglo de proyectos según `?id=` |
| Servicios | Encabezado, 3 bloques alternados con lista y botón | cards, list-group, accordion (en móvil), botones | escena 5.3, botones llevan a cotizador/solicitud con el servicio elegido |
| Vajilla | Encabezado, barra "Catálogo de inspiración", grid 2 col escalonado, cierre | cards, modal, badges de categoría | modal de pieza, escena 5.4 |
| Cotizador | Escena + panel de controles + resumen | btn-check, form-select, form-range, switches, table, alert | escena 5.1, estimación, pasar datos a solicitud |
| Solicitud | Split oscuro/marfil, indicador 01—02, paso 1 (nombre, teléfono, correo, tipo de servicio), paso 2 (tabla resumen de contacto + fecha, invitados, ubicación, concepto, presupuesto) | form con validación, progress/stepper, table, alert de error | validación, mostrar/ocultar pasos, resumen dinámico, `enviarSolicitud()` preparada para API |
| Confirmación | Vista del correo transaccional (6) y tarjeta "Solicitud enviada" con "Volver al inicio" (7) | card, alert success, botón | muestra nombre/correo capturados (sessionStorage) |

Header en todas: Inicio · Portafolio · Servicios · Vajilla y mobiliario · Contacto (ancla al cierre
oscuro) + botón "SOLICITAR UNA PROPUESTA →". Agregar "Diseña tu mesa" como link destacado o en
lugar del botón según se vea mejor (confirmar con Sergio).

---

## 9. Plan por fases

| Fase | Qué | Termina cuando |
|---|---|---|
| A · Base | Estructura de archivos, Bootstrap y fuentes locales, `docs/DESIGN.md`, header/footer, las 8 páginas con contenido y fotos, responsive | Cumple **toda** la rúbrica sin escenas: abre con doble clic, 0 errores, 1440/768/390 bien |
| B · Cotizador ⭐ | Escena 5.1 + controles + estimación + paso de datos a solicitud | Funciona en las 3 medidas, `--audit` y `lines.mjs` en 0, interrumpible |
| C · Escenas | 5.2, 5.3, 5.4 (y 5.5 si alcanza) | Igual que B |
| D · Pulido y entrega | Revisión con las skills de Emil, accesibilidad, rendimiento, GitHub Pages, ZIP, rama `etapa-3-maqueta` congelada | Liga publicada + ZIP probado descomprimiendo y abriendo con doble clic |

## 10. Verificación (en cada fase)
- Capturas headless (Chrome está en el entorno; anatomy trae `scripts/capture.mjs`) de cada página
  en 1440, 768 y 390; léelas tú y corrige antes de reportar.
- Abrir por `file://` (no solo con servidor) y revisar consola: 0 errores.
- Enlaces internos todos funcionando; menú offcanvas en celular; imágenes cargando.
- anatomy: `--audit` y `scripts/lines.mjs` en 0 para cada escena; zoom 4× sin caras vacías.
- Reduced motion: escenas quietas y legibles.
- `bash scripts/build-zip.sh`, descomprimir en una carpeta temporal y volver a abrir `index.html`.

## 11. Entrega a Sergio
La liga de GitHub Pages y el ZIP (`dist/`). El documento de evidencia no es nuestro.

## 12. Bitácora (actualizar al final de cada sesión)
- 2026-12-10 · Sesión de chat: se revisó el prototipo, se instalaron y probaron las skills, se creó el
  repo de contexto (CLAUDE.md, este documento, docs, scripts). Decisiones en la sección 1 (fotos las pasa
  Sergio en Code, precios ficticios, Pages al terminar la Fase A). Siguiente: **Fase A**.
- 2026-12-10 · Sesión de Code (rama `fase-a-base`): **Fase A terminada.**
  - Se leyó el prototipo publicado en el navegador: tipografía confirmada (**Italiana** para títulos,
    **DM Sans** para texto), tokens medidos a 1440 y las 7 pantallas documentadas en
    `prototipo-fase1.md` §3. Tres correcciones al brief: Vajilla son 4 piezas, la lista de Servicios 03
    cierra con "Objetos decorativos" y la pantalla 7 es un split con foto, no una tarjeta centrada.
  - Llegó el brief del dueño (`brief-cliente.md`): el seguimiento es **por WhatsApp**
    (`https://wa.link/wv5t1o`), que el prototipo no muestra. Se suma sin quitar nada.
  - `catalogo-y-precios.md`: servicios ampliados (bodas, XV años, planes comerciales) y precios
    **ficticios** anclados en investigación del mercado mexicano.
  - Construido: `docs/DESIGN.md`, `css/styles.css`, las 8 páginas, `js/app.js` y 22 fotos en `img/`.
    Bootstrap 5.3.9 y las fuentes, locales. Verificado con Chrome por `file://`: 0 errores de consola,
    0 desbordes en 1440/768/390, 0 enlaces rotos, flujo completo (cotizador → solicitud → confirmación)
    y ZIP descomprimido abriendo con doble clic.
  - **Publicado**: PR #1 fusionado a `main` y GitHub Pages activo en
    **https://valentin102215-cell.github.io/Demin-House-Prod/** — revisado en vivo: las 8 páginas,
    las 22 fotos, las fuentes, Bootstrap y `app.js` responden 200, sin errores de consola, y el
    cotizador recalcula bien sobre el sitio publicado.
  - Pendiente de Sergio, si quiere: pasar fotos propias para reemplazar las de `media/`.
  - **Fase B descartada por Sergio** (tiempo contra presupuesto): no se hace la escena Hero de
    anatomy. La ilustración del cotizador se queda, mejorada.
- 2026-12-10 · Sesión de Code (rama `fase-a-ajustes`): ajustes pedidos por Sergio tras ver el sitio.
  - Instagram real en el footer: `https://www.instagram.com/puntofloral__`.
  - **Entrada con desenfoque** en todo el sitio, copiando el recorrido medido de galahr.com
    (opacidad, 36px, escala .985 y blur 7px en 900 ms). Documentada en `DESIGN.md` §4.
  - **Proyecto destacado**: la foto ya no se recorta; se muestra completa y grande junto al texto.
  - **Cotizador**: se amplió a los 3 servicios del prototipo (se sumaron Restaurante y Bar como
    planes mensuales, y «Solo vajilla y mobiliario» como arreglo). `cotizador.html?servicio=…`
    abre con ese servicio ya elegido desde Servicios, con una nota que lo explica.
  - **Escena reescrita** con proyección isométrica real: los platos caen sobre el perímetro de la
    mesa, cada comensal tiene su silla, y el camino floral sigue el eje largo. Pintado de atrás
    hacia adelante.
  - **WhatsApp**: el mensaje ya se copia con la cotización completa (todas las filas del resumen,
    la estimación y, desde la confirmación, también los datos del formulario y la referencia).
  - Rúbrica repasada contra el PDF original, página por página: cumple los 10 pasos.
  - Segunda tanda de ajustes: **`contacto.html`** nueva (WhatsApp, correo, Instagram, dónde estamos,
    horario y anticipación), enlazada desde el menú de todas las páginas en lugar del ancla.
  - Escena: **flores dibujadas por especie** (pétalos en capas para rosa y peonía, pétalos
    puntiagudos para lisianthus, racimo para gypsophila, espiga para la seca), la mesa gana ancho
    cuando lleva arreglo para que no aplaste los platos, el camino mezcla **tres especies** y la
    cámara se aleja según el arreglo (el camino se aprecia de lejos).
  - Siguiente: nada pendiente del lado técnico.
- 2026-12-12 · Sesión de Code (rama `etapa-4-api`): **Entregable 4 — conexión a API**. Solo la parte
  técnica; la documentación de evidencias y el anexo de uso de IA no entran en el alcance de Bit3io.
  - **APIs elegidas por el cliente**: clima (Open-Meteo) y tipo de cambio del dólar (open.er-api.com).
    Las dos gratuitas, sin llave y sin registro. Rúbrica en `docs/InstruccionesEntregable4.pdf`;
    el documento que se le mandó al cliente está en `docs/propuesta-api-entregable4.md`.
  - **Condición que mandaba sobre todo**: el E3 exige abrir con doble clic (`file://`) y el E4
    exige `fetch`. Probado: las dos APIs responden desde origen `null` y **también desde el ZIP
    descomprimido**. Esa prueba hay que repetirla si alguna vez se cambia de servicio.
  - **`DH.api` (js/app.js §3)** es el único lugar del sitio donde se llama a `fetch`. Ahí viven el
    tiempo de espera (8 s con `AbortController`), el `try/catch`, la revisión de la respuesta y la
    caché (memoria + `sessionStorage`, con vida por tipo de dato). Distingue siete fallos y cada
    uno tiene su texto en español: sin conexión, tiempo agotado, error del servidor, respuesta
    ilegible, lugar no encontrado, fecha pasada y tipo de cambio no disponible.
  - **`DH.api.lugar()`** convierte texto libre en coordenadas. Prueba varias formas del texto (de
    la más completa a la más simple), tiene diccionario de sinónimos (CDMX, GDL, MTY…) y **ordena
    por población**: el servicio devuelve antes un Querétaro de 2.203 habitantes en Chiapas que la
    ciudad. Querétaro necesita su propia entrada: el servicio solo la conoce como
    *Santiago de Querétaro*.
  - **`DH.api.clima()`** da pronóstico real hasta 16 días y, más allá, la tendencia de esa fecha el
    año anterior (ventana de ±3 días), etiquetada como tendencia y mostrada como «N de M días con
    lluvia», nunca como un porcentaje que se leería como certeza.
  - **`DH.api.consejoClima()`** traduce la lectura a recomendaciones de montaje (carpa, flor
    resistente, velas con bombilla). Eso es lo que hace útil el dato.
  - **Tipo de cambio**: el catálogo marca qué parte de cada flor es importada (`importada: 0–1`) y
    con qué dólar se fijaron los precios (`cambioBase: 19.50`). Solo esa parte se mueve. Si el
    servicio falla, el cotizador sigue cotizando con el valor del catálogo y lo dice en pantalla.
  - **Dónde se ve**: clima en `solicitud.html` (paso 2, con los campos que ya existían) y en
    `cotizador.html` (fecha y lugar nuevos, opcionales, fuera del formulario de la mesa porque no
    cambian el precio ni la escena). Dólar en el cotizador. Las dos lecturas viajan en el mensaje
    de WhatsApp.
  - **Defectos encontrados al probar y corregidos**: carrera entre consultas (una respuesta vieja
    podía llegar después de la nueva y pintar un dato que no correspondía; ahora cada consulta se
    queda con un turno); el `pattern` del teléfono tenía paréntesis sin escapar y reventaba en
    consola con la bandera `v` de Chrome; el botón de reintentar medía 44 px justos y ahora son 48.
  - **Pruebas nuevas** (control interno, fuera del ZIP): `scripts/prueba-api.mjs` (27),
    `scripts/prueba-errores.mjs` (30, forzando cada fallo de verdad: red cortada, 500, texto que no
    es JSON, petición colgada) y `scripts/prueba-responsivo-api.mjs` (56, en 390/576/768/1200/1440).
    Las de la etapa anterior siguen pasando; `prueba-flujo.mjs` tenía una fecha escrita a mano que
    ya caducó y ahora es relativa.
  - Siguiente: nada pendiente del lado técnico.
- 2026-12-12 (tarde) · Repaso del PDF del Entregable 4 **página por página**, igual que se hizo con
  el del 3. Se encontraron y taparon cuatro huecos reales:
  - **Paso 6, caso 7 ("no se puede recuperar la información almacenada")**: no estaba. Si el
    navegador bloquea `sessionStorage` (modo privado estricto, políticas de empresa), la
    confirmación mostraba «Demo» y datos inventados **sin avisar**. Ahora `DH.almacenDisponible()`
    lo detecta, la solicitud avisa **en el paso 1** —antes de que la persona llene nada— y la
    confirmación distingue los dos motivos posibles: almacenamiento bloqueado, o haber llegado ahí
    sin enviar una solicitud.
  - **Paso 6, caso 4 ("respuesta incompleta")**: estaba manejado pero sin probar. Ahora se fuerza:
    JSON válido sin el bloque `daily`, y tipo de cambio sin `MXN`. De ahí salió que el tipo de
    cambio daba el mensaje genérico de «no pudimos leer» en vez del suyo; corregido.
  - **Paso 7**: faltaba el breakpoint **lg (992 px)** y no se verificaban **Modal ni Offcanvas**.
    `scripts/prueba-bootstrap.mjs` (nuevo, 87 comprobaciones) cubre el paso 7 literalmente en 375,
    576, 768, 992 y 1200: navbar plegado/desplegado, offcanvas que abre-cabe-cierra, modal que cabe
    y se desplaza, tarjetas, imágenes, formularios, botones y navegación en cada tamaño.
  - **Paso 2**: el PDF muestra `js/app.js` **y** `js/api.js`. La capa de datos se saca a
    **`js/api.js`** (443 líneas), que se carga antes y expone `DH.api`, `DH.guardar`, `DH.leer` y
    `DH.almacenDisponible`. `js/app.js` queda solo con lo que se ve y lo que responde al usuario.
  - **Dos defectos de maquetación** que salieron de esas pruebas: un `.row g-5` se salía 2 px por
    debajo de 400 px (el margen negativo del gutter, 24 px, superaba el padding del contenedor,
    22.5 px) — el mínimo de `--gutter` sube de 20 a 24 px, y de 400 px para arriba nada cambia; y
    el `.btn-close` de Bootstrap medía 31 px, por debajo de los 44 cómodos para un dedo.
  - `img/README.md` dejó de viajar en el ZIP: es la lista de fotos que esperamos del cliente, sirve
    para trabajar y no para entregar. El ZIP queda en 41 archivos.
  - Fuera de nuestro alcance, como siempre: pasos 9 (documento de evidencias), 10 (carpeta de Drive)
    y 11 (presentación), incluido el apartado de uso de IA.

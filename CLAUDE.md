# CLAUDE.md — Demin House

Contexto completo para cualquier sesión de Claude Code que abra este repo. Léelo entero antes de
tocar código. Escrito el 10 dic 2026 al pasar el trabajo desde una sesión de chat de Claude.

> **PRIMERO lee completo `docs/CONTEXTO-CODE.md`**: es el documento maestro (cómo funcionan las
> sesiones, plan por fases, mapa del sitio de 8 páginas, cotizador dinámico, imágenes, verificación).
> Este archivo es el resumen.

Responde siempre en **español**. El usuario es **Sergio Espinosa Terán** (IPN ESCA, Lic. en Negocios
Digitales; cofundador de Bit3io). Es directo: quiere resultados que se vean de nivel, no plantillas.

---

## 1. Qué es el proyecto

**Demin House**: casa de diseño floral y ambientación (montaje de mesas para eventos sociales y
corporativos, ambientación de restaurantes/bares/cafeterías y renta de vajilla y mobiliario).
Es un **proyecto escolar de 4 etapas** que se irá trabajando en este repo:

| Etapa | Qué es | Estado |
|---|---|---|
| Fase 1 | Prototipo en Figma Make (lo hizo Emiliano, del equipo del cliente) | Hecho → `docs/prototipo-fase1.md` |
| **Entregable 3 (etapa actual)** | **Maqueta funcional HTML/CSS/JS/Bootstrap** | **Por construir** → `docs/entregable-3-rubrica.md` |
| Siguientes | Conexión a API / lógica real (detalles pendientes del profesor) | Pendiente |

**Para qué sirve el sitio**, en palabras del cliente: `docs/brief-cliente.md` (10 dic 2026). De ahí
sale el flujo: identificar necesidad → elegir servicio → formulario → **solicitud de cotización** →
**seguimiento por WhatsApp** → contrato. El WhatsApp **no está en el prototipo**: se suma sin quitar
nada, en confirmación, cotizador y footer (detalle en ese documento). Enlace: `https://wa.link/wv5t1o`.
Los servicios ampliados (bodas, XV años, planes comerciales) y los **precios ficticios** del cotizador
están en `docs/catalogo-y-precios.md`, anclados en investigación del mercado mexicano.

Repo de trabajo: https://github.com/valentin102215-cell/Demin-House-Prod (dueño: Valentín Blas,
cofundador de Bit3io). El repo `Demin-House` (sin -Prod) NO es este proyecto: solo guarda la cotización.
Prototipo: https://www.figma.com/make/gr5IHrTgmOuKGLtwDzyndz/Dise%C3%B1o-web-Demin-House

### Alcance de Bit3io (lo que hacemos nosotros)
Solo **la maqueta y lo técnico**:
- Las vistas en HTML/CSS/JS/Bootstrap con la estructura exacta de la rúbrica, fiel al prototipo.
- Datos de ejemplo y JS básico con la estructura lista para la API de la siguiente etapa.
- Verificación responsiva (computadora, tableta, celular) y sin errores.
- Publicación en GitHub Pages (liga navegable) y el ZIP con la estructura que pide el profesor.

**NO hacemos** (lo hace el equipo del cliente): documento de evidencia, capturas para el documento,
descripciones de cada vista, nombres de integrantes, ni la entrega en la plataforma escolar.
Tampoco conexión a API/backend (eso es otra etapa y se cotiza aparte).

Fotos: si el cliente no manda fotos propias, usar fotos libres (estilo Unsplash, como el prototipo),
guardadas dentro de `img/` (no enlazadas desde fuera) y optimizadas para web.

---

## 2. Skills de diseño OBLIGATORIAS

Sergio exigió usar **todas** estas skills, "sí o sí". Se instalan solas con el hook de
`.claude/settings.json` (corre `scripts/setup-skills.sh` al iniciar sesión). Si en tu lista de skills
no aparecen, corre `bash scripts/setup-skills.sh` y léelas directo de `~/.claude/skills/<nombre>/SKILL.md`.

| Repo | Skills | Para qué en este proyecto |
|---|---|---|
| **wheresryan22/anatomy** ⭐ LA QUE MÁS LE IMPORTA | `anatomy` | Ilustración isométrica interactiva (kit SVG, sombreado de 4 tonos, orden de pintado, movimiento suave, tour automático, lectura en vivo). Ver sección 3. |
| emilkowalski/skills | `animate`, `choreograph`, `apple-design`, `emil-design-eng`, `improve-animations`, `review-animations`, `animation-performance`, `fix-layout-shift`, `break-ui`, `interrupt-ui`, `gestures`, `find-animation-opportunities`, `learn-taste`, … | Criterio de motion e interacción nivel Vercel/Linear: easing, coreografía de entradas, revisar que nada brinque. |
| nextlevelbuilder/ui-ux-pro-max-skill | `ui-ux-pro-max`, `design-system`, `ui-styling`, `brand`, `design`, `slides`, `banner-design` | Reglas UX/accesibilidad, paletas, pares tipográficos, checklist de calidad (tiene scripts de búsqueda en `ui-ux-pro-max/scripts`). |
| VoltAgent/awesome-design-md | `awesome-design-md` (134 DESIGN.md) | Fijar el lenguaje visual. Referencias sugeridas: `apple`, `ysl`, `airbnb`; `linear.app` para disciplina de espaciado. Escribir un `docs/DESIGN.md` propio de Demin House. |

Versiones probadas (commit): anatomy `1482e84`, emil `5feb474`, ui-ux-pro-max `7a2be25`,
awesome-design-md `7bbe41f`. anatomy necesita Node 20.10+ y Chrome/Chromium para sus checks
(`scripts/capture.mjs`, `scripts/lines.mjs`); se probó `node examples/dial-indicator/build.mjs` OK.

---

## 3. El enfoque de anatomy que quiere Sergio (MUY IMPORTANTE)

Por defecto anatomy hace **láminas técnicas**: una "máquina" isométrica dentro de una tarjeta oscura
con `Fig 1 · Anatomy 3D`, título técnico arriba a la derecha, "PASA EL PUNTERO PARA RECORRER EL
PROCESO" y una lectura en vivo (ej. clúster de ingesta, validador SHA-256, despachador de webhooks).
**A Sergio no le disgustan, pero NO quiere eso aquí.**

Quiere lo que se hizo en **https://bit3io.com/camino-de-las-animas/directorio**: la misma skill con
otro enfoque, donde la ilustración **es la interfaz**, no una figura aparte. Lo que hace ese sitio:
- Mapa real de la CDMX inclinado en 3D con edificios con volumen, **fijo (sticky)** junto a la lista de
  fichas mientras haces scroll.
- Cada lugar es un punto que de cerca se levanta como **columna de luz**; al tocar uno, la cámara vuela
  ahí y aparece su ficha encima; si nadie toca nada, **recorre el camino solo** (idle tour).
- Disciplina anatomy intacta: movimiento calmado con easing, profundidad correcta, una lectura en vivo
  (la ficha activa), **un solo acento** (cempasúchil sobre noche violeta), cero flechas/etiquetas flotantes.
- Lo demás sobrio: tipografía editorial, secciones numeradas 01/02/03, partículas discretas, tarjetas limpias.

**Regla de Sergio:** SÍ usa lo que anatomy trae por defecto (kit, sombreado, orden de pintado, motion,
tour, lectura en vivo, checks), pero ADÁPTALO para que la ilustración reaccione a lo que el usuario
elige. Su ejemplo: un **cotizador dinámico** donde según el tipo de flor, colores, arreglos, vajilla e
invitados la mesa isométrica se va transformando. Es la escena principal (`docs/CONTEXTO-CODE.md` §5.1).

**Traducción a Demin House** (detalle completo en `docs/CONTEXTO-CODE.md` §4–5):
- Tema **claro** de anatomy (`data-theme="light"`, `--light` en los builds) con la paleta de la marca:
  marfil/arena/piedra, acento único taupe. Nada de navy/neón de las láminas por defecto.
- Escenas isométricas que viven dentro de las vistas Bootstrap y responden a sus componentes:
  - **Inicio / Servicios**: una mesa de montaje isométrica que se arma por capas al hacer scroll o al
    elegir servicio (mantel → vajilla → cristalería → centro floral → velas). Cada capa = un elemento de
    la lista del servicio ("Concepto y paleta", "Diseño floral", "Vajilla, cristalería y textiles",
    "Montaje y desmontaje").
  - **Solicitar propuesta (pasos 4–5)**: la escena reacciona al formulario: *Cantidad de invitados*
    pone ese número de cubiertos en la mesa, *Tipo de servicio* cambia la escena (mesa de evento /
    rincón de restaurante / repisa del catálogo). Es la "lectura en vivo" de anatomy.
  - **Vajilla y mobiliario**: una vitrina/gabinete de cajones isométrico; las cards del catálogo abren
    su cajón/pieza.
  - **Portafolio**: los filtros mueven la cámara sobre una escena/maqueta de los espacios (sticky),
    como el mapa de Camino de las Ánimas.
- Fotos reales del prototipo se mantienen como protagonistas; lo isométrico complementa, no reemplaza.
- Respeta `prefers-reduced-motion`, se detiene fuera de pantalla, y la página funciona sin la escena.
- Tamaño anatomy: cada escena es un **Figure** (40–80 piezas) o **Hero** (80–150, 2–4 h). Avisa
  tiempos según la skill. Página que abre en el navegador dentro de la primera hora.
- Construir con el kit framework-free (`kit/iso-kit.mjs` + `scripts/inline-kit.mjs`) y **emitir SVG/JS
  estático** dentro de `js/` y el HTML, porque el entregable es HTML/CSS/JS plano (sin React, sin build
  obligatorio para abrirlo). El script de build de las escenas puede vivir en `scripts/` (fuera del ZIP).

---

## 4. La rúbrica del PDF es la BASE técnica (regla número uno)

Sergio lo dejó claro: **el PDF del profesor (`docs/InstruccionesEntregable3.pdf`, resumen en
`docs/entregable-3-rubrica.md`) es la base técnica y se cumple completo**. Todo lo de diseño (anatomy,
animaciones, escenas) va ENCIMA y nunca puede romper un punto de la rúbrica. Si algo de diseño choca
con la rúbrica, gana la rúbrica.

| Punto del PDF | Cómo se cumple |
|---|---|
| HTML, CSS, JavaScript y Bootstrap | HTML por vista, `css/styles.css`, `js/app.js`, Bootstrap 5.3 visible y real (no solo la grid) |
| Parecerse lo más posible al prototipo de Fase 1 | Textos, orden de secciones, colores y tipografía de `docs/prototipo-fase1.md` |
| Estructura `index.html`, `css/styles.css`, `js/app.js`, `img/` (+ más HTML) | Exactamente esa; los nombres `styles.css` y `app.js` no se cambian. Archivos extra (Bootstrap, fuentes, escenas) dentro de `css/`, `js/`, `img/` |
| Componentes Bootstrap (navbar, cards, botones, formularios, tablas, alerts, modal, accordion, offcanvas) | Navbar + offcanvas móvil, cards, botones, formularios con validación, alert de éxito, modal (detalle de proyecto/pieza), accordion o tabs, y al menos una tabla (ej. resumen de la solicitud) |
| Datos de ejemplo | En el HTML o en un arreglo de `js/app.js` |
| JS: mostrar/ocultar, cambiar contenido, responder a botón, validar, preparar API | Filtros del portafolio, pasos del formulario, validación, resumen dinámico, función `fetch` preparada y comentada |
| Todas las páginas abren, enlaces, imágenes, estilos, sin errores visibles | Debe abrir **con doble clic desde el ZIP descomprimido (file://)**, sin servidor: nada de módulos ES, fetch de archivos locales ni rutas absolutas. Rutas relativas siempre |
| Computadora, tableta y celular | Revisar 1440, 768 y 390 px: texto legible, botones visibles, imágenes dentro, menú funcionando, columnas acomodadas |
| Entrega en ZIP con html, css, js, imágenes | `bash scripts/build-zip.sh` |
| Capturas y documento de evidencia | Fuera de nuestro alcance: lo hace el equipo del cliente |

## 5. Reglas de construcción del entregable

- Estructura exacta: `index.html`, `css/styles.css`, `js/app.js`, `img/`, más un HTML por vista
  (plan: `index.html`, `portafolio.html`, `proyecto.html`, `servicios.html`, `vajilla.html`,
  `cotizador.html` ⭐, `solicitud.html` con pasos 4–5, `confirmacion.html` con correo (6) y
  "Solicitud enviada" (7)). Detalle en `docs/CONTEXTO-CODE.md`.
- **Bootstrap 5.3 incluido localmente** (en `css/` y `js/`, no CDN) para que abra sin internet. Usar
  sus componentes de verdad (navbar con offcanvas en móvil, cards, formularios con validación, alerts,
  modal, accordion/tabs para filtros, tabla donde tenga sentido) y estilo propio encima.
- Fuentes: preferir archivos locales en `css/fonts/` (o Google Fonts con fallback).
- Datos de ejemplo en el HTML o en un arreglo en `js/app.js` preparado para cambiarse por `fetch()`
  a una API en la siguiente etapa (dejar la función lista y comentada).
- Contenido y textos: los de `docs/prototipo-fase1.md`. Todo en español.
- Verificar (control de calidad interno, no entregable): capturas headless en 1440, 768 y 390 de cada
  vista, 0 errores de consola, enlaces y menú funcionando, nada desbordado. anatomy: correr sus checks.
- `bash scripts/build-zip.sh` arma el ZIP solo con html/css/js/img (excluye CLAUDE.md, .claude, docs,
  scripts).
- Publicar con **GitHub Pages** para tener liga navegable; esa liga y el ZIP son lo que se le entrega al
  cliente.
- Organización por etapas: rama o carpeta por etapa congelada (ej. `etapa-3-maqueta`) y `main` con lo último.
- El documento de evidencia NO es nuestro (ver alcance en la sección 1).

## 6. Preferencias de Sergio que aplican
- En presentaciones/slides: si no cabe en una slide, dividir en 2 con el mismo formato (no comprimir).
- Commits y textos en español. Pide confirmación antes de borrar o sobrescribir algo que no hiciste tú.
- Acceso de push: el repo es de `valentin102215-cell`; la cuenta de GitHub conectada en Claude necesita
  ser colaboradora para poder hacer push.

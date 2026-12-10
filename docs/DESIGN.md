# DESIGN.md — Demin House

El contrato visual de la maqueta. Todo lo que se construya se revisa contra este archivo.
Los valores **no son inventados**: salen de medir el prototipo de Fase 1 en el navegador a 1440 px
(ver `prototipo-fase1.md` §3). Si algo aquí choca con la rúbrica del PDF, **gana la rúbrica**.

**Lo que es la marca en una línea:** minimalismo editorial cálido — la fotografía manda, la interfaz
casi desaparece, un solo acento taupe, cero esquinas redondeadas y mucho aire.

Referencias de método (no de estética): `ysl` para la severidad editorial y los campos de formulario
de línea fina; `linear.app` para la disciplina de espaciado. De ellas se toman las **reglas**, nunca
la marca.

---

## 1. Tokens

Tres capas, como manda `design-system`: primitivo → semántico → componente. **En el CSS de los
componentes nunca se escribe un hex**, siempre una variable semántica.

### 1.1 Color — primitivos

```css
--marfil:        #FAF7F2;  /* fondo general y header */
--arena:         #EEE7DE;  /* bloques y tarjetas */
--arena-rosada:  #EEE4DD;  /* variante cálida de sección */
--piedra:        #A8A29E;  /* bordes y detalles */
--taupe:         #8B7561;  /* ACENTO ÚNICO */
--tinta:         #1C1917;  /* texto y botones */
--humo:          #655E58;  /* texto secundario */
--linea:         rgba(28, 25, 23, .10);
```

### 1.2 Color — semánticos

```css
--bg:            var(--marfil);
--bg-alt:        var(--arena);
--bg-oscuro:     var(--tinta);
--texto:         var(--tinta);
--texto-suave:   var(--humo);
--texto-inverso: var(--marfil);
--acento:        var(--taupe);
--borde:         var(--linea);
```

**Regla del acento:** `--acento` se usa **solo** en la palabra en itálica de los títulos, en los
puntos decorativos y en el estado activo. Nunca para un botón, un fondo grande ni un ícono suelto.
Un acento por pantalla. Si aparece dos veces compitiendo, una de las dos está de más.

### 1.3 Tipografía

Dos familias, locales en `css/fonts/` (sin Google Fonts, sin CDN):
**Italiana 400** para títulos · **DM Sans 300/400/500** para todo lo demás.

```css
--fuente-display: "Italiana", Georgia, serif;
--fuente-texto:   "DM Sans", system-ui, -apple-system, sans-serif;

--fs-display-xl: clamp(52px, 7.6vw, 110px);  /* "Portafolio", "Servicios." */
--fs-display:    clamp(44px, 6.1vw, 88px);   /* H1 del hero */
--fs-titulo:     clamp(32px, 3.9vw, 56px);   /* títulos de sección */
--fs-subtitulo:  clamp(22px, 2.2vw, 32px);   /* títulos de card */
--fs-cuerpo:     15px;
--fs-nav:        12px;
--fs-boton:      11px;
--fs-eyebrow:    11px;

--lh-display: .94;
--lh-cuerpo:  1.8;
--ls-display: -.035em;
--ls-eyebrow: .2em;
--ls-nav:     .04em;
--ls-boton:   .12em;
```

**Desviación consciente:** en el prototipo los eyebrows miden 9 px. Se suben a **11 px** conservando
el tracking. A 9 px el texto en mayúsculas es ilegible en celular y la rúbrica pide "texto legible";
el cambio es imperceptible al lado y sí se nota al leer. Es la única libertad tipográfica que se toma.

### 1.4 Espaciado

Escala editorial, medida del prototipo. El ritmo vertical de las secciones es lo que hace que el
sitio se sienta caro: **si hay duda, más aire, nunca menos**.

```css
--e-3xs: 4px;   --e-2xs: 8px;   --e-xs: 12px;  --e-sm: 16px;
--e-md:  24px;  --e-lg:  32px;  --e-xl: 48px;
--e-2xl: 72px;  --e-3xl: 110px; --e-4xl: 140px;

--header-alto: 92px;
--gutter: clamp(20px, 6vw, 115px);   /* margen lateral del contenido */
--bloque-y: clamp(var(--e-2xl), 9vw, var(--e-4xl));  /* aire vertical de sección */
```

### 1.5 Forma, borde y movimiento

```css
--radio: 0;                 /* TODO es rectangular. No hay excepción. */
--borde-fino: 1px solid var(--borde);

--dur-rapida: 180ms;
--dur-media:  320ms;
--dur-lenta:  560ms;
--ease: cubic-bezier(.22, 1, .36, 1);   /* salida suave, nada elástico */
```

---

## 2. Componentes

Especificados como pide `design-system`: estado por estado. Todos heredan `--radio: 0`.

| Componente | Normal | Hover | Activo / Foco |
|---|---|---|---|
| **Botón primario** | fondo `--texto`, texto `--texto-inverso`, 11px `.12em` MAYÚS, padding 14/18, flecha `→` | fondo levanta a `#2C2825`, la flecha avanza 3px | contorno `2px` `--acento` visible con teclado |
| **Link secundario** | MAYÚS + `→`, subrayado de 1px | el subrayado crece de izquierda a derecha | igual que arriba |
| **Link de nav** | 12px `.04em`, `--texto` | subrayado fino | activo: subrayado permanente |
| **Eyebrow** | 11px `.2em` MAYÚS, `--texto` | — | — |
| **Card de servicio/proyecto** | foto + insignia `01` en cuadro marfil arriba a la izquierda, sin borde ni sombra | la foto hace zoom al 1.03 en `--dur-lenta` | — |
| **Campo de formulario** | **solo línea inferior** `--borde`, sin caja, etiqueta 11px arriba | la línea se oscurece | foco: recuadro completo de 1px; error: línea y mensaje nativos |
| **Tabla de resumen** | sin bordes verticales, filas separadas por `--borde-fino`, etiqueta en 11px | — | — |
| **Modal** | fondo `--bg`, sin radio, cierre discreto arriba a la derecha | — | foco atrapado dentro |
| **Bloque de cierre** | fondo `--bg-oscuro`, texto `--texto-inverso` | — | — |

**Firma de la marca, en cuatro gestos** (si falta uno, no parece Demin House):
1. Última palabra del título en **itálica `--acento` terminada en punto**: "permanecen.", "intención."
2. **Eyebrow** en mayúsculas pequeñas con tracking amplio, en columna estrecha a la izquierda, con el
   título grande desplazado a la derecha.
3. **Insignia numérica** `01 / 02 / 03` en cuadro marfil pegada a la esquina de cada foto.
4. **Botón negro rectangular** con flecha, y links `DESCUBRIR MÁS →` subrayados.

---

## 3. Reglas de uso

- **La foto manda.** La interfaz no compite: sin sombras, sin degradados, sin bordes gruesos.
- **Cero esquinas redondeadas.** Incluye los componentes de Bootstrap: se les quita el radio.
- **Un acento por pantalla.**
- **Jerarquía por tamaño y aire**, no por color ni por peso. Casi todo el texto es 300/400.
- **Bootstrap se usa de verdad** (navbar, offcanvas, cards, modal, accordion, tabs, tabla, validación)
  pero **siempre repintado** con estos tokens. Que no se vea "a Bootstrap" es el trabajo.
- **Español en todo**, incluidos `alt` y mensajes de error.

## 4. Movimiento

Criterio de las skills de Emil: el movimiento explica, no decora.
- **Entrada con desenfoque** (referencia medida en galahr.com, el ejemplo que pidió Sergio):
  cada bloque entra desde `opacity: 0`, `translateY(36px)`, `scale(.985)` y `blur(7px)` hasta su
  estado normal, en **900 ms** (`--dur-entrada`) con `--ease`. Sucede **una sola vez** por bloque.
  Nada rebota, nada escala desde cero, el hero nunca se desenfoca (se ve al cargar).
  Sin librerías: el JS revisa en cada scroll qué bloques entraron y les pone `.visible`.
  **Dos reglas que no se tocan**, aprendidas a golpes: (1) los bloques se marcan en el HTML, nunca
  por JS después de pintar, porque entonces el navegador los ve pasar de visibles a ocultos y los
  *desvanece* delante del usuario; (2) hay una red de seguridad que a los 3 segundos revela todo lo
  que quede, mire donde mire. Vale mil veces más ver el contenido sin animación que arriesgarse a
  que un bloque se quede invisible.
- Cambios de estado: `--dur-rapida`. Transiciones entre pasos del formulario: `--dur-media`.
- **Todo interrumpible**: si el usuario cambia de opción a media animación, la nueva toma el control
  desde donde está, no reinicia.
- `prefers-reduced-motion: reduce` → sin desplazamientos ni tours; solo cambios de opacidad
  instantáneos. La página debe leerse igual de bien.
- Nada que provoque layout shift: toda foto lleva `width`/`height`.

## 5. Accesibilidad (mínimos que se verifican)

- Contraste: `--texto` sobre `--bg` ≈ 16:1; `--texto-suave` sobre `--bg` ≈ 5.7:1 (pasa AA);
  `--acento` se usa en tamaños grandes, donde AA lo permite. **Ningún texto chico en `--piedra`.**
- Área táctil mínima **44×44 px** en links de nav, filtros y botones de celular.
- Foco siempre visible: contorno de 2px en `--acento`. Nunca `outline: none` sin reemplazo.
- Un solo `<h1>` por página y jerarquía de encabezados sin saltos.
- Formularios con `<label>` real asociado, no solo placeholder.

## 6. Anti-patrones (si aparece alguno, está mal)

- Esquinas redondeadas, sombras suaves, degradados, azules de Bootstrap.
- El taupe usado como fondo grande o como color de botón.
- Negritas para jerarquizar en lugar de tamaño y espacio.
- Fotos sin `width`/`height`, o imágenes rotas en vez de placeholder.
- Texto sobre foto sin suficiente contraste.
- Animación que no se puede interrumpir o que se repite en cada scroll.

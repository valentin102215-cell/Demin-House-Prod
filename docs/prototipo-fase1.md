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

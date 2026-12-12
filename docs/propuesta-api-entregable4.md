# Conectar una API al sitio de Demin House

**Entregable 4 · Para decisión del cliente**
Preparado por Bit3io · 11 de diciembre de 2026

---

## 1. Qué se está pidiendo, en palabras simples

Hasta hoy, el sitio de Demin House funciona con **información escrita dentro de la propia página**:
los seis proyectos del portafolio, las cuatro piezas del catálogo y los precios de ejemplo del
cotizador están guardados en el código. Si mañana cambia un dato, hay que editar el archivo.

La siguiente etapa pide algo distinto: que el sitio **consulte información a un servicio externo en
el momento en que el usuario la necesita**, la procese y la muestre en pantalla.

Eso es una **API**. Dicho sin tecnicismos: un servicio que vive en otro servidor, al que nuestro
sitio le hace una pregunta concreta y que contesta con datos actualizados. Nuestro sitio pregunta,
el servicio responde, y la página se reescribe sola con esa respuesta.

### Lo que exige el profesor

1. Que la consulta sea **real**, hecha desde el código, no datos copiados a mano.
2. Que la respuesta se **procese** y se **muestre dinámicamente** en la pantalla.
3. Que el sitio **maneje bien los errores**: qué pasa si el servicio no responde, si no hay
   resultados o si el usuario escribe algo inválido. El usuario debe entender qué ocurrió, no solo
   quedarse mirando una pantalla vacía.
4. Y, textualmente: **no se trata de consumir cualquier API**. Hay que explicar qué función cumple
   dentro de la aplicación y qué valor le aporta al usuario.

Ese último punto es el que convierte esto en una decisión de negocio y no solo técnica. Por eso este
documento: **la elección es de Demin House.**

### Lo que NO se pide

No hace falta un servidor propio, ni base de datos, ni que los usuarios se registren con usuario y
contraseña. Nada de eso cambia.

---

## 2. Una condición técnica que acota las opciones

El entregable anterior exige que el sitio **abra con doble clic**, sin internet y sin instalar nada.
El nuevo exige que **consulte un servicio por internet**. Las dos cosas conviven, pero solo si el
servicio elegido permite recibir llamadas desde un archivo abierto localmente — muchos las rechazan
por seguridad.

Las tres opciones de este documento **ya fueron probadas** abriendo el sitio como archivo local: las
tres respondieron correctamente. Las tres son, además, **gratuitas, sin límite de uso relevante para
este caso y sin necesidad de contratar ni registrar nada**. Ninguna implica un costo recurrente para
Demin House.

---

## 3. Las tres opciones

### Opción A · Clima y clima histórico del día del evento

**Qué es.** Open-Meteo, un servicio meteorológico abierto. Tiene dos consultas: el pronóstico de los
próximos 16 días y el registro histórico de años anteriores para una fecha cualquiera.

**Qué datos se extraen.** Probabilidad de lluvia, lluvia acumulada, temperatura máxima y mínima y
velocidad máxima del viento, para la fecha y la ciudad del evento.

**De dónde salen los datos que se le mandan.** De lo que el usuario ya escribe hoy en el formulario:
**fecha del evento** y **ubicación**. No hay que pedirle ningún dato nuevo.

**Qué pasaría en la pantalla.** Al capturar fecha y lugar, aparecería un bloque con la lectura de esa
fecha y una recomendación de montaje. Por ejemplo, para mediados de mayo en Ciudad de México el
servicio devuelve *33% de los días con lluvia y máxima promedio de 25.3 °C*, y el sitio respondería
sugiriendo prever carpa o montaje techado, pantallas para las velas si hay viento, y flor que
aguante el calor. Si el evento cae dentro de los próximos 16 días, muestra además el pronóstico real.

**Qué aporta al negocio.** La conversación con el cliente empieza con el tema resuelto en lugar de
descubrirlo tarde. Reduce imprevistos el día del montaje, que es donde se pierde dinero: una mesa al
aire libre bajo lluvia es un problema caro.

**Sus límites.** El pronóstico solo existe a 16 días; para fechas más lejanas lo que se muestra es
una **probabilidad histórica**, no una certeza. Hay que redactarlo con cuidado para no prometer lo
que el clima no promete.

---

### Opción B · Días festivos oficiales de México

**Qué es.** Nager.Date, un servicio abierto con el calendario de días festivos de cada país.

**Qué datos se extraen.** La lista de festivos del año en México: fecha, nombre oficial y nombre
local de cada uno.

**De dónde salen los datos que se le mandan.** De la **fecha del evento** que el formulario ya pide.

**Qué pasaría en la pantalla.** El cotizador tiene hoy un interruptor donde el usuario marca a mano
si su evento cae en temporada alta, lo que aplica un recargo del 25%. Con esta integración ese
interruptor **se marcaría solo y se explicaría solo**: "14 de febrero · Día del Amor y la Amistad:
temporada alta". En la solicitud aparecería el mismo aviso al elegir la fecha.

**Qué aporta al negocio.** Respalda con un dato verificable un recargo que hoy depende de que el
usuario lo marque. El cliente entiende por qué sube el precio, en lugar de sentir que es arbitrario,
y se evitan discusiones al cotizar.

**Sus límites.** Solo cubre festivos **oficiales**. No sabe de los picos reales del sector — la
temporada de XV años, las graduaciones de junio y julio, o los fines de quincena — que seguirían
marcándose a mano.

---

### Opción C · Tipo de cambio del dólar

**Qué es.** Un servicio público de tipos de cambio, actualizado a diario.

**Qué datos se extraen.** La cotización del dólar frente al peso y la fecha de esa actualización.

**De dónde salen los datos que se le mandan.** De nada que escriba el usuario: la consulta es directa.

**Qué pasaría en la pantalla.** La parte de la estimación que corresponde a **flor importada** — la
peonía, sobre todo, que hoy lleva el multiplicador más alto del cotizador — se recalcularía con el
dólar del día, y la estimación mostraría la nota "calculado con el tipo de cambio de hoy: $XX.XX".

**Qué aporta al negocio.** Hace explícito algo que hoy está escondido en un número fijo: parte del
costo depende del dólar porque la flor premium es importada. Protege el margen cuando el tipo de
cambio se mueve y le da al cliente una razón concreta de por qué una peonía cuesta lo que cuesta.

**Sus límites.** Es la menos visible de las tres. El usuario ve un número que cambia y una nota al
pie, no un bloque nuevo de contenido. Cumple el requisito igual, pero luce menos en una demostración.

---

## 4. Las tres, lado a lado

| | **A · Clima** | **B · Días festivos** | **C · Tipo de cambio** |
|---|---|---|---|
| **Qué pregunta el sitio** | Cómo estará el clima esa fecha en esa ciudad | Si esa fecha es festivo en México | A cuánto está el dólar hoy |
| **Datos que usa del usuario** | Fecha y ubicación | Fecha | Ninguno |
| **Dónde se ve** | Solicitud y cotizador: bloque con lectura y recomendación de montaje | Cotizador: el recargo de temporada alta se activa y se explica solo | Cotizador: la estimación de flor importada y una nota al pie |
| **Qué gana el cliente final** | Saber a qué atenerse y ajustar el montaje a tiempo | Entender de dónde sale el recargo | Entender de qué depende el precio de la flor premium |
| **Qué gana Demin House** | Menos imprevistos el día del evento | Menos fricción al justificar precios | Protege el margen ante el dólar |
| **Qué tan visible es** | Alta | Media | Baja |
| **Su principal límite** | Más allá de 16 días es probabilidad, no pronóstico | Solo festivos oficiales | Cambia un número, no agrega contenido |
| **Costo** | Sin costo, sin registro | Sin costo, sin registro | Sin costo, sin registro |
| **Probada abriendo el sitio con doble clic** | Sí | Sí | Sí |

---

## 5. Qué pasa una vez elegida

Sea cual sea la opción, el trabajo técnico es el mismo y ya está presupuestado:

1. Se documenta el servicio: dirección, método, qué se le manda y qué contesta.
2. Se programa la consulta y el procesamiento de la respuesta.
3. Se pinta el resultado en la pantalla correspondiente.
4. Se cubren los siete casos de error que pide el profesor — el servicio no responde, devuelve error,
   no hay resultados, la respuesta viene incompleta, faltan campos obligatorios, el usuario escribe
   algo inválido, o no se puede recuperar la información guardada — cada uno con un mensaje claro
   para el usuario, no solo un error en la consola.
5. Se prueban todas las funciones y se verifica el sitio en celular, tableta y computadora.

**Se puede integrar más de una.** No son excluyentes: si Demin House quiere dos, se suman al alcance.

---

## 6. Lo único que hace falta de Demin House

**Elegir cuál de las tres (o cuáles) quieren.** Nada más: no hay que contratar servicios, ni crear
cuentas, ni entregar claves ni datos de ningún tipo.

Si ninguna de las tres convence, también se puede proponer otra: la única condición técnica es que
el servicio acepte llamadas desde el sitio abierto como archivo local, y eso lo verificamos antes de
comprometer nada.

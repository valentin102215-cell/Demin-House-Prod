# Brief del cliente — Demin House

Lo que el cliente (quien contrató a Bit3io) le pasó a Sergio el **10 dic 2026**. Define **para qué
sirve el sitio y cuál es el flujo del negocio**. Va junto al prototipo como fuente de verdad de
intención; la rúbrica del PDF sigue mandando en lo técnico.

## Texto literal

> Un sitio web que permita a los usuarios de Demin house conocer su oferta de servicios, historial de
> trabajos realizados y catálogo de complementos (renta de mobiliario y vajilla para eventos).
> El usuario identifica su necesidad, selecciona un servicio, responde un formulario inicial y emite
> una solicitud de cotización de su evento para darle seguimiento vía WhatsApp y posteriormente
> pactar el contrato.

## Qué confirma (ya estaba cubierto)

| Lo que pide el brief | Dónde vive en la maqueta |
|---|---|
| Conocer la oferta de servicios | `servicios.html` (3 bloques) y las 3 cards de "Lo que hacemos" en `index.html` |
| Historial de trabajos realizados | `portafolio.html` con filtros + `proyecto.html` |
| Catálogo de complementos (renta de mobiliario y vajilla) | `vajilla.html`, catálogo de inspiración **sin precios ni cantidades** |
| Identifica su necesidad → **selecciona un servicio** | Cada botón "Solicitar una propuesta" de Servicios llega al formulario con el **tipo de servicio ya elegido** |
| Responde un formulario inicial | `solicitud.html` paso 01 (los 4 campos obligatorios del prototipo) |
| **Emite una solicitud de cotización de su evento** | Paso 02 + ⭐ `cotizador.html`: el cotizador ES la herramienta de cotización que pide el brief, con su "Estimación de ejemplo" |

## Lo que AGREGA y no está en el prototipo

**El seguimiento es por WhatsApp.** El prototipo de Fase 1 termina en un correo de confirmación
(pantallas 6 y 7) y en ningún lado menciona WhatsApp. El brief dice que la solicitud de cotización
existe "para darle seguimiento vía WhatsApp y posteriormente pactar el contrato".

Cómo se resuelve sin romper la regla "parecerse lo más posible al prototipo": **no se quita ni se
cambia nada de lo que ya existe, solo se suma el canal** en tres puntos, con el mismo lenguaje visual
(botón rectangular, MAYÚSCULAS con tracking, flecha):

1. **`confirmacion.html` (pantalla 7)** — junto a "VOLVER AL INICIO", un botón secundario
   **"CONTINUAR POR WHATSAPP →"** con enlace `wa.me` y mensaje precargado que incluye el número de
   referencia (`DH—2026—024`), el servicio y los datos del evento. Es el cierre natural del flujo.
2. **`cotizador.html`** — el botón "Solicitar esta propuesta" arma el resumen de la mesa diseñada y,
   después de pasar por el formulario, ese mismo resumen viaja en el mensaje de WhatsApp.
3. **Cierre oscuro / footer** — WhatsApp como tercer dato de contacto, al lado de
   `hola@deminhouse.mx` e Instagram.

El campo **NÚMERO TELEFÓNICO** del paso 01 ya existe en el prototipo y es justamente el canal: se
mantiene obligatorio.

**Enlace de WhatsApp (dado por Sergio el 10 dic 2026):** `https://wa.link/wv5t1o`.
Es un enlace corto de wa.link, así que no hace falta el número: se usa tal cual. Vive en una sola
constante `DH.whatsapp` en `js/app.js` para cambiarlo en un lugar. Como wa.link no acepta mensaje
precargado por querystring, el resumen de la cotización se copia al portapapeles y se le avisa al
usuario ("copiamos tu resumen, pégalo en el chat") antes de abrir el enlace.

**Fuera de alcance:** "pactar el contrato" es lo que pasa *después* de la conversación por WhatsApp.
No es una vista del sitio ni toca esta etapa.

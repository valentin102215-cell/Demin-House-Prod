# Catálogo de servicios y precios del cotizador

> **TODOS LOS PRECIOS DE ESTE DOCUMENTO SON FICTICIOS.** Son valores de ejemplo para que el cotizador
> de la maqueta devuelva cifras creíbles. En el sitio SIEMPRE se muestran etiquetados como
> **"Estimación de ejemplo · la propuesta final la prepara el equipo de Demin House"**.
> Están anclados en una investigación del mercado mexicano (10 dic 2026) que se resume al final,
> para que ninguna cifra se sienta inventada al azar.

## 1. Cómo se amplía la oferta sin romper la rúbrica

El prototipo tiene **3 servicios** y la rúbrica exige parecerse a él, así que los 3 bloques de
`servicios.html` **no se tocan**. Lo que se amplía es el **tipo de evento** dentro del primer
servicio: es justo lo que el cotizador necesita como primer control, y es donde entran bodas y
XV años.

| Servicio del prototipo | Se abre en |
|---|---|
| 01 · Diseño y montaje de mesas | **Boda · XV años · Cena corporativa o lanzamiento · Celebración íntima** (cumpleaños, bautizo, aniversario) |
| 02 · Ambientación comercial | **Restaurante · Bar o cafetería · Hotel y lobby** (servicio recurrente: semanal, quincenal o mensual) |
| 03 · Renta de vajilla y mobiliario | **Por pieza** o **por cubierto montado** (el catálogo público sigue sin precios) |

## 2. Catálogo para `DH.catalogo` en `js/app.js`

### 2.1 Tipo de evento — define la escena y el multiplicador base

| Opción | Escena isométrica | Mesa base | Multiplicador |
|---|---|---|---|
| Boda | Mesa imperial larga | $14,000 | 1.00 |
| XV años | Mesa redonda + backdrop | $12,000 | 0.95 |
| Cena corporativa / lanzamiento | Mesa imperial sobria | $16,000 | 1.15 |
| Celebración íntima | Mesa redonda chica | $8,000 | 0.80 |
| Restaurante | Mesa de bistró (recurrente) | — | plan mensual |
| Bar o cafetería | Barra (recurrente) | — | plan mensual |

### 2.2 Tipo de arreglo — precio por mesa

| Arreglo | Precio ficticio por mesa | Ancla del mercado |
|---|---|---|
| Centro bajo | **$950** | centros estándar $700–1,500 |
| Alto con candelabro | **$2,400** | premium $2,000–4,500 |
| Camino floral | **$3,600** | ~$1,200 por metro corrido |
| Instalación colgante | **$26,000** (por instalación, no por mesa) | piezas de gran formato |

### 2.3 Flor principal — multiplicador

| Flor | Mult. | Nota |
|---|---|---|
| Flor de temporada | **0.70** | la temporada cuesta 30–40% menos |
| Rosa garden | 1.00 | referencia |
| Lisianthus | 1.10 | |
| Gypsophila | 0.85 | rinde mucho volumen por peso |
| Peonía | **1.45** | importada y estacional |
| Seca / pampas | 0.80 | dura semanas, tendencia 2026 |

### 2.4 Vajilla y textiles — por cubierto montado

| Colección | Precio ficticio por cubierto | Ancla |
|---|---|---|
| Colección Arena | **$220** | combo básico $180–280 |
| Cristal Humo | **$380** | premium $320–580 |
| Lino Crudo | **$450** | premium |
| Jarra Forma (cerámica) | **$290** | |

Piezas sueltas (ficticias, cercanas al mercado real): plato **$14** · copa **$12** · cubierto **$9** ·
servilleta de lino **$35** · mantel **$380** · silla **$140** · mesa imperial **$750**.

### 2.5 Extras

| Extra | Precio ficticio |
|---|---|
| Velas altas | +$120 por mesa |
| Follaje adicional (eucalipto, helecho, olivo) | +$180 por mesa |
| Backdrop floral (XV años, bodas) | +$9,500 |
| Temporada alta (diciembre, octubre, fines de quincena) | **+25%** |

### 2.6 Ambientación comercial — planes mensuales ficticios

| Plan | Qué incluye | Mensual |
|---|---|---|
| Bar o cafetería · quincenal | hasta 10 mesas + barra | **$8,500** |
| Restaurante · semanal | hasta 20 mesas, mantenimiento incluido | **$19,800** |
| Hotel y lobby · semanal + pieza grande | lobby, recepción y restaurante | **$42,000** |

### 2.7 Rangos que debe arrojar el cotizador

La estimación se muestra como **rango** (±12% sobre el total calculado) y debe caer dentro de:

| Escala | Invitados | Rango ficticio |
|---|---|---|
| Esencial | hasta 60 | $18,000 – $38,000 |
| Signature | 60 – 120 | $40,000 – $85,000 |
| Atelier | 120+ | $90,000 – $200,000 |

Fórmula: `(mesaBase × multEvento) + (arreglo × multFlor × nMesas) + (vajilla × invitados) + extras`,
con `nMesas = ceil(invitados / 10)`, y `× 1.25` si es temporada alta. El resultado se redondea a
centenas y se presenta como rango.

## 3. Investigación que ancla las cifras (10 dic 2026)

Fuentes consultadas y lo que aportaron. **Ninguna es un precio de Demin House**: son referencias del
mercado mexicano para que los valores ficticios sean verosímiles.

- **Centros de mesa**: sencillos $350–600, estándar $700–1,500, premium $2,000–4,500 MXN;
  mediana nacional ~$700 para 2026. Proveedores de CDMX reportan $300–3,500 por unidad.
- **Decoración total de boda**: básica $15,000–35,000 · media $35,000–80,000 · premium
  $80,000–200,000 MXN. Para 100–150 invitados, $7,000–18,000 solo en centros.
- **Renta en CDMX, por pieza**: platos desde $8–15 · copas $9–15 · cubiertos $6–12 MXN.
  Por cubierto montado: básico $180–280, premium $320–580. Montaje completo $55–85 por persona.
  Ojo: los catálogos suelen excluir IVA, entrega y reposición de piezas rotas.
- **Ambientación recurrente**: un proveedor de CDMX cotiza un restaurante de 20 mesas con cambio
  semanal en ~$5,600 por semana / **$22,400 al mes** con descuento y mantenimiento incluido;
  centros pequeños desde $280. Directorios regionales muestran suscripciones de $830 a $6,400/mes.
- **XV años**: la decoración profesional va de $2,000 a $10,000 para fiestas chicas; una mesa de
  postres $3,000–5,000; el presupuesto total ronda $237,000 para 150 invitados en CDMX.
  **CDMX y Monterrey llevan multiplicador 1.0–1.1**, y diciembre, octubre y los fines de quincena
  suben los precios **20–35%** (de ahí el +25% de temporada alta).
- **Empresas del mismo modelo** (referencia de lenguaje y alcance, no de precio): Flor Conceptual,
  Merak Flores, Allium Estudio Floral, Flores Cosmos y Casa Selva en CDMX. Varias combinan bodas,
  XV años y corporativo, y algunas rentan piezas además de diseñar. Confirma que el modelo de
  Demin House (diseño + ambientación + renta) es el estándar del sector.

### Ligas
- https://miboda.love/blog-nuevo/centros-de-mesa-para-bodas/
- https://www.knoott.com/blog/presupuesto-boda-mexico-2026
- https://alkilaevent.mx/blogs/blogs-alkila-event/guia-de-precios-de-renta-de-mobiliario-para-eventos-2026-cdmx
- https://eventech.mx/servicios/catering/vajilla-cristaleria/
- https://www.eventplannermexico.mx/decoracion-para-eventos/manteleria-vajilla-cristaleria-eventos-cdmx/
- https://www.fiorinet.com.mx/df_spa/cdmx/flores-para-restaurantes
- https://cuantomecuesta.com/mx/fiesta-15-anos/
- https://www.cronoshare.com.mx/cuanto-cuesta/decoracion-eventos-fiestas

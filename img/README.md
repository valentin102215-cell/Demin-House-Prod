# img/ — imágenes finales del entregable (SÍ entra al ZIP)

Solo archivos **optimizados y con el nombre final**: `.jpg` de máx. ~1600 px de ancho y
~200–350 KB (más `logo.svg`). Convención: `img/<pagina>-<seccion>-<n>.jpg`.
Los originales que pasa Sergio van en `media/` (ver su README).

Mientras una foto no llegue, el HTML la deja apuntada a su ruta final y muestra un
**placeholder arena** con la proporción correcta: nunca una imagen rota, nunca un salto de layout.
Cada `<img>` lleva `width`/`height`, `alt` en español y `loading="lazy"` salvo la del hero.

## Lista de archivos esperados

### Inicio (`index.html`)
- [ ] `inicio-hero.jpg` — mesa montada con flores blancas, cristalería y velas (foto a sangre del hero)
- [ ] `inicio-servicio-01-eventos.jpg` — mesa larga con flores secas y luces bokeh
- [ ] `inicio-servicio-02-comercial.jpg` — mesa de restaurante con florero bajo lámpara dorada
- [ ] `inicio-servicio-03-vajilla.jpg` — plato artesanal sobre lino
- [ ] `inicio-destacado.jpg` — mesa con candelabros de plata y gypsophila, fondo oscuro

### Portafolio (`portafolio.html`) — 6 proyectos
- [ ] `portafolio-01-cena-entre-jardines.jpg` — Mesas para eventos sociales
- [ ] `portafolio-02-encuentro-nomada.jpg` — Eventos corporativos
- [ ] `portafolio-03-casa-oliva.jpg` — Ambientación de restaurantes
- [ ] `portafolio-04-celebracion-intima.jpg` — Mesas para eventos sociales
- [ ] `portafolio-05-lanzamiento-forma.jpg` — Eventos corporativos
- [ ] `portafolio-06-bar-lento.jpg` — Ambientación de bares y cafeterías

### Proyecto (`proyecto.html`)
- [ ] `proyecto-galeria-01.jpg`
- [ ] `proyecto-galeria-02.jpg`
- [ ] `proyecto-galeria-03.jpg`

### Servicios (`servicios.html`) — pueden repetir las de Inicio
- [ ] `servicios-01-mesas.jpg`
- [ ] `servicios-02-comercial.jpg`
- [ ] `servicios-03-renta.jpg`

### Vajilla y mobiliario (`vajilla.html`)
- [ ] `vajilla-01-coleccion-arena.jpg` — Vajilla artesanal
- [ ] `vajilla-02-jarra-forma.jpg` — Cerámica natural
- [ ] `vajilla-03-cristal-humo.jpg` — Cristalería
- [ ] `vajilla-04-lino-crudo.jpg` — Textiles de mesa
- [ ] `vajilla-05-cubiertos.jpg`
- [ ] `vajilla-06-mesas-sillas.jpg`
- [ ] `vajilla-07-objetos-decorativos.jpg`

### Solicitud (`solicitud.html`)
- [ ] `solicitud-lateral.jpg` — foto vertical, arreglo en tonos rubor con copas doradas

### Marca
- [ ] `logo.svg` — texto "DEMIN / HOUSE" en SVG (no bitmap)

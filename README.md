# Demin House

Maqueta funcional del sitio de **Demin House**, casa de diseño floral y ambientación.
Entregable 3 del proyecto escolar; la maqueta y lo técnico los hace Bit3io.

- **Sitio publicado:** https://valentin102215-cell.github.io/Demin-House-Prod/
- **Cómo abrirlo sin internet:** descomprime el ZIP de `dist/` y abre `index.html` con doble clic.
- **Para empezar a trabajar aquí:** lee `CLAUDE.md` y luego `docs/CONTEXTO-CODE.md`.

## Estructura

```
index.html · portafolio.html · proyecto.html · servicios.html
vajilla.html · cotizador.html · contacto.html · solicitud.html · confirmacion.html
css/styles.css · js/app.js · img/
```

## Scripts (no entran al ZIP)

| Script | Para qué |
|---|---|
| `bash scripts/build-zip.sh` | Arma el ZIP del entregable |
| `node scripts/optimizar-fotos.mjs` | Optimiza las fotos de `media/` hacia `img/` |
| `node scripts/capturas.mjs` | Captura las 8 páginas en 1440/768/390 y revisa consola, desbordes y enlaces |
| `node scripts/prueba-flujo.mjs` | Recorre cotizador → solicitud → confirmación por `file://` |
| `node scripts/prueba-zip.mjs <carpeta>` | Comprueba que el ZIP descomprimido abre bien |
| `node scripts/prueba-publicado.mjs <liga>` | Revisa el sitio ya publicado |

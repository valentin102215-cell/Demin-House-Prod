# media/ — fotos originales (NO entra al ZIP)

Aquí van las fotos **tal como las pasa Sergio**, en cualquier tamaño o formato
(`.jpg`, `.png`, `.heic`, lo que sea). Esta carpeta es el buzón de entrada: vive en el repo
para tener respaldo y trazabilidad, pero `scripts/build-zip.sh` no la incluye en el entregable.

## Cómo se usa
1. Sergio deja los archivos aquí (o los pasa en la sesión y Code los guarda aquí).
2. Code las optimiza con `sharp` y las escribe en `img/` con el nombre final que pide
   `docs/CONTEXTO-CODE.md` §7: máx. ~1600 px de ancho, ~200–350 KB, `.jpg`.
3. El HTML **siempre** apunta a `img/`, nunca a `media/`.

Por qué separadas: la rúbrica exige la estructura `index.html` · `css/` · `js/` · `img/`,
y el ZIP solo lleva las imágenes finales optimizadas. Los originales pesados se quedan fuera.

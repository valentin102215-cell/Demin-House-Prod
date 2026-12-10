// Optimiza las fotos de media/ hacia img/ con el nombre final del entregable.
// Uso: node scripts/optimizar-fotos.mjs   (necesita npm i -D sharp)
// No entra al ZIP: vive en scripts/.
import sharp from "sharp";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const MAPA = {
  "inicio-hero": "1660511057210-f7fba78d2741",
  "inicio-servicio-01-eventos": "1649615879405-fc46803d0963",
  "inicio-servicio-02-comercial": "1674519731277-e88b275a4d59",
  "inicio-servicio-03-vajilla": "1633856858940-42229cb53dd3",
  "inicio-destacado": "1553705426-c702161740bb",
  "portafolio-01-cena-entre-jardines": "1649615644622-6d83f48e69c5",
  "portafolio-02-encuentro-nomada": "1768508949823-26255327c264",
  "portafolio-03-casa-oliva": "1674519731277-e88b275a4d59",
  "portafolio-04-celebracion-intima": "1553705426-c702161740bb",
  "portafolio-05-lanzamiento-forma": "1632999013534-d857b592d531",
  "portafolio-06-bar-lento": "1753442843855-0f27cea7f4f1",
  "servicios-01-mesas": "1649615879405-fc46803d0963",
  "servicios-02-comercial": "1674519731277-e88b275a4d59",
  "servicios-03-renta": "1633856858940-42229cb53dd3",
  "vajilla-01-coleccion-arena": "1633856858940-42229cb53dd3",
  "vajilla-02-jarra-forma": "1570426359438-e9d176f6de97",
  "vajilla-03-cristal-humo": "1649615879405-fc46803d0963",
  "vajilla-04-lino-crudo": "1649615644622-6d83f48e69c5",
  "proyecto-galeria-01": "1649615644622-6d83f48e69c5",
  "proyecto-galeria-02": "1553705426-c702161740bb",
  "proyecto-galeria-03": "1660511057210-f7fba78d2741",
  "solicitud-lateral": "1632999013534-d857b592d531",
};

// Las que se ven a sangre o a media pantalla piden más ancho; las cards no.
const ANCHO_GRANDE = 1600;
const ANCHO_CARD = 1200;
const GRANDES = new Set(["inicio-hero", "inicio-destacado", "solicitud-lateral", "proyecto-galeria-01"]);
await mkdir("img", { recursive: true });
const medidas = {};

for (const [destino, id] of Object.entries(MAPA)) {
  const origen = path.join("media", `unsplash-photo-${id}.jpg`);
  const salida = path.join("img", `${destino}.jpg`);
  const info = await sharp(origen)
    .resize({ width: GRANDES.has(destino) ? ANCHO_GRANDE : ANCHO_CARD, withoutEnlargement: true })
    .jpeg({ quality: 74, mozjpeg: true, progressive: true })
    .toFile(salida);
  medidas[`${destino}.jpg`] = { w: info.width, h: info.height, kb: Math.round(info.size / 1024) };
  console.log(`${destino}.jpg  ${info.width}x${info.height}  ${Math.round(info.size / 1024)} KB`);
}

await writeFile("scripts/medidas-fotos.json", JSON.stringify(medidas, null, 2));
const total = Object.values(medidas).reduce((a, m) => a + m.kb, 0);
console.log(`\n${Object.keys(medidas).length} fotos · ${total} KB en total`);

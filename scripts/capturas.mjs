// Abre cada página por file:// en Chrome (como el doble clic del profesor),
// revisa la consola y guarda capturas en capturas/. No entra al ZIP.
// Uso: node scripts/capturas.mjs
import puppeteer from "puppeteer-core";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const RAIZ = process.cwd();
const PAGINAS = ["index", "portafolio", "proyecto", "servicios", "vajilla", "cotizador", "contacto", "solicitud", "confirmacion"];
const MEDIDAS = [
  { nombre: "1440", width: 1440, height: 900 },
  { nombre: "768", width: 768, height: 1024 },
  { nombre: "390", width: 390, height: 844 },
];

await mkdir("capturas", { recursive: true });
const navegador = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--allow-file-access-from-files", "--hide-scrollbars"] });

let problemas = 0;
for (const nombre of PAGINAS) {
  for (const m of MEDIDAS) {
    const pagina = await navegador.newPage();
    const errores = [];
    pagina.on("console", (msg) => { if (msg.type() === "error") errores.push("consola: " + msg.text()); });
    pagina.on("pageerror", (e) => errores.push("JS: " + e.message));
    pagina.on("requestfailed", (r) => errores.push("no cargó: " + path.basename(r.url())));

    await pagina.setViewport({ width: m.width, height: m.height, deviceScaleFactor: 1 });
    await pagina.goto("file://" + path.join(RAIZ, nombre + ".html"), { waitUntil: "networkidle0", timeout: 20000 });

    /* La página entra con desenfoque al hacer scroll y las fotos son lazy:
       hay que recorrerla para que la captura muestre lo que ve una persona. */
    await pagina.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight * 0.8) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 120));
      }
      window.scrollTo(0, 0);
    });
    await new Promise((r) => setTimeout(r, 900));

    // ¿algo se sale de la pantalla a lo ancho?
    const desborde = await pagina.evaluate((ancho) =>
      document.documentElement.scrollWidth > ancho + 2
        ? document.documentElement.scrollWidth : 0, m.width);
    if (desborde) errores.push(`desborde horizontal: ${desborde}px de ancho`);

    await pagina.screenshot({ path: `capturas/${nombre}-${m.nombre}.png`, fullPage: m.nombre === "1440" });

    if (errores.length) { problemas += errores.length; console.log(`✗ ${nombre} @${m.nombre}\n   ` + errores.join("\n   ")); }
    else console.log(`✓ ${nombre} @${m.nombre}`);
    await pagina.close();
  }
}

// enlaces internos: que todos apunten a un archivo que existe
const pagina = await navegador.newPage();
const vistos = new Set();
for (const nombre of PAGINAS) {
  await pagina.goto("file://" + path.join(RAIZ, nombre + ".html"), { waitUntil: "domcontentloaded" });
  const enlaces = await pagina.evaluate(() =>
    [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")));
  for (const h of enlaces) {
    if (!h || h.startsWith("#") || h.startsWith("http") || h.startsWith("mailto:")) continue;
    vistos.add(h.split("?")[0]);
  }
}
const { existsSync } = await import("node:fs");
for (const destino of vistos) {
  if (!existsSync(path.join(RAIZ, destino))) { console.log("✗ enlace roto: " + destino); problemas++; }
}
await navegador.close();
console.log(problemas ? `\n${problemas} problema(s)` : "\nSin errores de consola, sin desbordes y sin enlaces rotos.");

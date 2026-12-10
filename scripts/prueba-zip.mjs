// Comprueba que el ZIP descomprimido abre con doble clic (file://) y carga todo.
// Uso: node scripts/prueba-zip.mjs /ruta/a/la/carpeta-descomprimida
import puppeteer from "puppeteer-core";
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const carpeta = process.argv[2];
if (!carpeta) { console.error("Falta la ruta de la carpeta descomprimida."); process.exit(1); }
const BASE = "file://" + carpeta.replace(/\/$/, "") + "/";

const nav = await puppeteer.launch({ executablePath: CHROME, headless: "new" });
const p = await nav.newPage();
await p.setViewport({ width: 1440, height: 900 });
const fallos = [];
p.on("pageerror", (e) => fallos.push("JS: " + e.message));
p.on("requestfailed", (r) => fallos.push("no cargó: " + r.url().split("/").pop()));

for (const pagina of ["index", "portafolio", "proyecto", "servicios", "vajilla", "cotizador", "contacto", "solicitud", "confirmacion"]) {
  await p.goto(BASE + pagina + ".html", { waitUntil: "networkidle0" });
  /* Las fotos llevan loading="lazy". Para comprobar que los archivos existen
     se fuerzan todas a carga inmediata y se espera a que terminen. */
  await p.evaluate(() => {
    document.querySelectorAll("img").forEach((i) => { i.loading = "eager"; i.src = i.src; });
  });
  await p.waitForFunction(
    () => [...document.querySelectorAll("img")].every((i) => i.complete),
    { timeout: 15000 }
  );
  const rotas = await p.$$eval("img", (e) => e.filter((i) => !i.complete || i.naturalWidth === 0).length);
  const fuente = await p.evaluate(() => getComputedStyle(document.body).fontFamily);
  const bootstrap = await p.evaluate(() => typeof window.bootstrap !== "undefined");
  const propio = await p.evaluate(() => typeof window.DH !== "undefined");
  const bien = rotas === 0 && fuente.includes("DM Sans") && bootstrap && propio;
  console.log(`${bien ? "✓" : "✗"} ${pagina}: imágenes rotas ${rotas} · fuente ${fuente.split(",")[0]} · bootstrap ${bootstrap} · app.js ${propio}`);
  if (!bien) fallos.push(pagina);
}
await nav.close();
console.log(fallos.length ? "\nFALLOS en: " + fallos.join(", ") : "\nEl ZIP descomprimido abre bien con doble clic.");
process.exit(fallos.length ? 1 : 0);

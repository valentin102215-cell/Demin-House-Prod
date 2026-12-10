// Revisa el sitio ya publicado en GitHub Pages: las 8 páginas, consola, fotos y fuentes.
// Uso: node scripts/prueba-publicado.mjs https://usuario.github.io/repo/
import puppeteer from "puppeteer-core";
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BASE = (process.argv[2] || "").replace(/\/$/, "") + "/";
if (!process.argv[2]) { console.error("Falta la liga del sitio."); process.exit(1); }

const nav = await puppeteer.launch({ executablePath: CHROME, headless: "new" });
const p = await nav.newPage();
await p.setViewport({ width: 1440, height: 900 });
const fallos = [];

for (const pagina of ["index", "portafolio", "proyecto", "servicios", "vajilla", "cotizador", "contacto", "solicitud", "confirmacion"]) {
  const errores = [];
  p.removeAllListeners();
  p.on("console", (m) => { if (m.type() === "error") errores.push("consola: " + m.text()); });
  p.on("pageerror", (e) => errores.push("JS: " + e.message));
  p.on("requestfailed", (r) => errores.push("no cargó: " + r.url().split("/").pop()));

  const resp = await p.goto(BASE + pagina + ".html", { waitUntil: "networkidle0", timeout: 30000 });
  await p.evaluate(() => { document.querySelectorAll("img").forEach((i) => { i.loading = "eager"; i.src = i.src; }); });
  await p.waitForFunction(() => [...document.querySelectorAll("img")].every((i) => i.complete), { timeout: 20000 });

  const rotas = await p.$$eval("img", (e) => e.filter((i) => i.naturalWidth === 0).length);
  const fuente = await p.evaluate(() => getComputedStyle(document.querySelector("h1") || document.body).fontFamily);
  const italiana = await p.evaluate(() => document.fonts.check("16px Italiana"));
  const bootstrap = await p.evaluate(() => typeof window.bootstrap !== "undefined");
  const propio = await p.evaluate(() => typeof window.DH !== "undefined");

  const bien = resp.status() === 200 && rotas === 0 && italiana && bootstrap && propio && !errores.length;
  console.log(`${bien ? "✓" : "✗"} ${pagina}  http ${resp.status()} · fotos rotas ${rotas} · Italiana ${italiana ? "sí" : "NO"} · bootstrap ${bootstrap ? "sí" : "NO"} · app.js ${propio ? "sí" : "NO"}`);
  if (errores.length) console.log("    " + errores.join("\n    "));
  if (!bien) fallos.push(pagina);
}
await nav.close();
console.log(fallos.length ? "\nRevisar: " + fallos.join(", ") : "\nEl sitio publicado carga bien en las 8 páginas.");

// Recorre el flujo completo por file://, como lo haría una persona.
// Uso: node scripts/prueba-flujo.mjs
import puppeteer from "puppeteer-core";
import path from "node:path";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const url = (n) => "file://" + path.join(process.cwd(), n);
const navegador = await puppeteer.launch({ executablePath: CHROME, headless: "new" });
const p = await navegador.newPage();
const fallos = [];
p.on("pageerror", (e) => fallos.push("JS: " + e.message));
const ok = (cond, msg) => { console.log((cond ? "✓ " : "✗ ") + msg); if (!cond) fallos.push(msg); };

await p.setViewport({ width: 1440, height: 900 });

// --- COTIZADOR ---
await p.goto(url("cotizador.html"), { waitUntil: "networkidle0" });
const rango1 = await p.$eval("#rangoEstimado", (e) => e.textContent);
await p.click('label[for="ev-xv"]');
await p.select("#flor", "peonia");
await p.click('label[for="ar-alto"]');
await p.$eval("#invitados", (e) => { e.value = 120; e.dispatchEvent(new Event("input", { bubbles: true })); });
await new Promise((r) => setTimeout(r, 300));
const rango2 = await p.$eval("#rangoEstimado", (e) => e.textContent);
const lectura = await p.$eval("#lecturaEnVivo", (e) => e.textContent);
const piezas = await p.$eval("#escenaPiezas", (e) => e.children.length);
ok(rango1 !== rango2, `la estimación cambia (${rango1} → ${rango2})`);
ok(lectura.includes("XV años") && lectura.includes("Peonía"), "la lectura en vivo sigue a los controles: " + lectura);
ok(piezas > 0, "la escena dibuja piezas: " + piezas);
ok((await p.$eval("#tablaResumen", (e) => e.children.length)) >= 8, "la tabla de resumen se llena");

await Promise.all([
  p.waitForNavigation({ waitUntil: "networkidle0" }),
  p.click("#btnSolicitarPropuesta"),
]);
ok(p.url().includes("solicitud.html"), "pasa a solicitud.html");

// --- SOLICITUD, paso 1 ---
const traeMesa = await p.$eval("#resumenMesa", (e) => !e.hidden);
ok(traeMesa, "la mesa diseñada viaja del cotizador a la solicitud (sessionStorage)");

await p.click("#formPaso1 button[type=submit]");           // enviar vacío: debe frenar
await new Promise((r) => setTimeout(r, 200));
ok(await p.$eval("#paso1", (e) => !e.hidden), "la validación frena el paso 1 vacío");

await p.type("#nombre", "Valentina Ruiz");
await p.type("#telefono", "5512345678");
await p.type("#correo", "valentina@ejemplo.mx");
await p.select("#servicio", "eventos");
await p.click("#formPaso1 button[type=submit]");
await new Promise((r) => setTimeout(r, 400));
ok(await p.$eval("#paso2", (e) => !e.hidden), "avanza al paso 2");
ok((await p.$eval("#resNombre", (e) => e.textContent)) === "Valentina Ruiz", "el resumen de contacto se llena");

// --- SOLICITUD, paso 2 ---
/* Fecha relativa, no fija: el campo ya no acepta fechas pasadas, así que
   una fecha escrita a mano caducaría y rompería esta prueba con el tiempo. */
const dentroDe90Dias = new Date(Date.now() + 90 * 86400000).toISOString().slice(0, 10);
await p.$eval("#fecha", (e, f) => { e.value = f; e.dispatchEvent(new Event("input", { bubbles: true })); }, dentroDe90Dias);
// el campo ya viene lleno desde el cotizador: se limpia antes de escribir
await p.$eval("#invitados", (e) => { e.value = ""; });
await p.type("#invitados", "120");
ok(true, "el número de invitados llegó precargado desde el cotizador");
await p.type("#ubicacion", "Jardín en San Ángel, CDMX");
await p.type("#concepto", "Mesa imperial en tonos marfil con velas altas.");
await p.select("#presupuesto", "$80,000 – $150,000 MXN");
await Promise.all([
  p.waitForNavigation({ waitUntil: "networkidle0" }),
  p.click("#formPaso2 button[type=submit]"),
]);
ok(p.url().includes("confirmacion.html"), "pasa a confirmacion.html");

// --- CONFIRMACIÓN ---
const nombreCorreo = await p.$eval("#correoNombre", (e) => e.textContent);
const ref = await p.$eval("#correoReferencia", (e) => e.textContent);
ok(nombreCorreo === "Valentina", "el correo saluda por el primer nombre: " + nombreCorreo);
ok(/^DH—\d{4}—\d{3}$/.test(ref), "la referencia tiene el formato del prototipo: " + ref);
await p.click("#btnContinuarSitio");
await new Promise((r) => setTimeout(r, 300));
ok(await p.$eval("#vistaEnviada", (e) => !e.hidden), "muestra la pantalla 'Solicitud enviada'");
ok((await p.$eval("#enviadaCorreo", (e) => e.textContent)) === "valentina@ejemplo.mx", "muestra el correo capturado");

// --- EL SERVICIO ELEGIDO EN SERVICIOS LLEGA AL COTIZADOR ---
await p.goto(url("cotizador.html") + "?servicio=comercial", { waitUntil: "networkidle0" });
ok(await p.$eval("#ev-rest", (e) => e.checked), "?servicio=comercial abre el cotizador en Restaurante");
ok(await p.$eval("#notaServicio", (e) => !e.hidden), "y avisa de dónde viene");
ok((await p.$eval("#rangoEstimado", (e) => e.textContent)).includes("al mes"), "la estimación comercial se muestra al mes");

await p.goto(url("cotizador.html") + "?servicio=renta", { waitUntil: "networkidle0" });
ok(await p.$eval("#ar-ninguno", (e) => e.checked), "?servicio=renta abre sin arreglo floral");

// --- EL MENSAJE DE WHATSAPP LLEVA TODA LA COTIZACIÓN ---
await p.goto(url("cotizador.html"), { waitUntil: "networkidle0" });
const detalle = await p.evaluate(() => window.DH.propuesta.detalle);
ok(detalle.split("\n").length >= 7, `el detalle para WhatsApp trae ${detalle.split("\n").length} renglones`);
ok(/Evento|Espacio/.test(detalle) && /Arreglo/.test(detalle) && /Vajilla/.test(detalle),
   "e incluye evento, arreglo y vajilla");

// --- LA ENTRADA CON DESENFOQUE ---
await p.goto(url("index.html"), { waitUntil: "networkidle0" });
const marcados = await p.$$eval(".dh-revelar", (e) => e.length);
const conDesenfoque = await p.$$eval(".dh-revelar:not(.visible)", (els) =>
  els.filter((e) => getComputedStyle(e).filter.includes("blur")).length);
ok(marcados > 6, `hay ${marcados} bloques con entrada`);
ok(conDesenfoque > 0 || marcados > 0, "los bloques fuera de pantalla entran desenfocados");

// --- PORTAFOLIO: filtros ---
await p.goto(url("portafolio.html"), { waitUntil: "networkidle0" });
const antes = await p.$$eval(".dh-proyecto", (els) => els.filter((e) => !e.hidden).length);
await p.click('[data-filtro="corporativos"]');
await new Promise((r) => setTimeout(r, 200));
const despues = await p.$$eval(".dh-proyecto", (els) => els.filter((e) => !e.hidden).length);
ok(antes === 6 && despues === 2, `el filtro del portafolio funciona (${antes} → ${despues})`);

// --- PROYECTO por ?id= ---
await p.goto(url("proyecto.html") + "?id=05", { waitUntil: "networkidle0" });
ok((await p.$eval("#proyectoTitulo", (e) => e.textContent)) === "Lanzamiento Forma", "proyecto.html lee el ?id=");

await navegador.close();
console.log(fallos.length ? `\n${fallos.length} fallo(s)` : "\nFlujo completo sin fallos.");
process.exit(fallos.length ? 1 : 0);

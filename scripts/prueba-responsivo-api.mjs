/* Los bloques nuevos —el clima y la nota del tipo de cambio— con datos de
   verdad dentro, en los cinco anchos que importan: los tres del entregable
   anterior más los dos cortes de Bootstrap que tocan este diseño.
   Comprueba que nada se sale, que el texto se lee y que lo que hay que
   poder pulsar tiene área suficiente para un dedo. */
import puppeteer from "puppeteer-core";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const destino = path.join(raiz, "capturas");

const ANCHOS = [
  { nombre: "390 celular", w: 390, h: 844 },
  { nombre: "576 sm", w: 576, h: 900 },
  { nombre: "768 tableta", w: 768, h: 1024 },
  { nombre: "1200 lg", w: 1200, h: 900 },
  { nombre: "1440 escritorio", w: 1440, h: 900 }
];

let bien = 0, mal = 0;
const check = (nombre, ok, detalle = "") => {
  console.log((ok ? "  ok   " : "  FALLA ") + nombre + (detalle ? "   " + detalle : ""));
  ok ? bien++ : mal++;
};
const enDias = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);

const nav = await puppeteer.launch({ executablePath: CHROME, headless: "new" });

for (const a of ANCHOS) {
  console.log("\n" + a.nombre);
  const p = await nav.newPage();
  const errores = [];
  p.on("console", (m) => { if (m.type() === "error") errores.push(m.text()); });
  p.on("pageerror", (e) => errores.push(String(e.message)));
  await p.setViewport({ width: a.w, height: a.h });
  await p.goto("file://" + path.join(raiz, "cotizador.html"), { waitUntil: "load" });

  /* Nota del tipo de cambio */
  await p.waitForFunction(() => {
    const n = document.getElementById("notaCambio");
    return n && !n.hidden;
  }, { timeout: 20000, polling: 200 });

  /* Clima con datos reales */
  await p.evaluate((fecha) => {
    document.getElementById("fechaEvento").value = fecha;
    const l = document.getElementById("lugarEvento");
    l.value = "Coyoacán";
    l.dispatchEvent(new Event("change", { bubbles: true }));
  }, enDias(7));
  await p.waitForFunction(() => {
    const g = document.getElementById("climaGirador"), d = document.getElementById("climaDatos");
    return g && g.hidden && !d.hidden;
  }, { timeout: 25000, polling: 200 });

  /* Todo revelado, para medir el alto real */
  await p.evaluate(() => {
    document.querySelectorAll(".dh-revelar").forEach((e) => e.classList.add("visible"));
    return new Promise((r) => setTimeout(r, 300));
  });

  const m = await p.evaluate(() => {
    const caja = (id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const c = el.getBoundingClientRect();
      const s = getComputedStyle(el);
      return { x: c.left, der: c.right, ancho: c.width, alto: c.height, fuente: parseFloat(s.fontSize) };
    };
    const clima = caja("bloqueClima");
    const datos = [...document.querySelectorAll("#climaDatos dd")].map((d) => {
      const c = d.getBoundingClientRect();
      return { der: c.right, fuente: parseFloat(getComputedStyle(d).fontSize) };
    });
    return {
      ventana: document.documentElement.clientWidth,
      scrollTotal: document.documentElement.scrollWidth,
      clima: clima,
      nota: caja("notaCambio"),
      consejos: caja("climaConsejos"),
      datos: datos,
      fuente: caja("climaFuente"),
      /* ¿Los consejos se leen o se cortan? */
      consejosCortados: [...document.querySelectorAll("#climaConsejos li")]
        .some((li) => li.scrollWidth > li.clientWidth + 1)
    };
  });

  check("la página no se sale a lo ancho", m.scrollTotal <= m.ventana + 1,
    m.scrollTotal + " de " + m.ventana);
  check("el bloque del clima cabe dentro",
    m.clima.x >= -1 && m.clima.der <= m.ventana + 1,
    Math.round(m.clima.ancho) + "px de ancho");
  check("los tres números caben", m.datos.every((d) => d.der <= m.ventana + 1),
    m.datos.length + " datos");
  check("los números se leen (14px o más)", m.datos.every((d) => d.fuente >= 14),
    m.datos[0].fuente + "px");
  check("las recomendaciones no se cortan", !m.consejosCortados);
  check("la nota del dólar se lee (11px o más)", m.nota.fuente >= 11, m.nota.fuente + "px");
  check("el pie de la fuente se lee (11px o más)", m.fuente.fuente >= 11, m.fuente.fuente + "px");

  /* El botón de reintentar, con área de dedo */
  const boton = await p.evaluate(() => {
    const e = document.getElementById("climaError"), r = document.getElementById("climaReintentar");
    e.hidden = false; e.textContent = "Prueba de medida del aviso.";
    r.hidden = false;
    const c = r.getBoundingClientRect();
    const ce = e.getBoundingClientRect();
    return { ancho: c.width, alto: c.height, der: c.right, avisoDer: ce.right, ventana: document.documentElement.clientWidth };
  });
  check("el botón de reintentar tiene área de dedo (44px)", boton.alto >= 44,
    Math.round(boton.ancho) + "×" + Math.round(boton.alto) + " px");
  check("el aviso de error cabe dentro", boton.avisoDer <= boton.ventana + 1);

  check("cero errores de consola", errores.length === 0, errores.join(" | ").slice(0, 100));

  await p.screenshot({ path: path.join(destino, "api-cotizador-" + a.w + ".png"), fullPage: false });
  await p.close();
}

/* Y la solicitud, en celular y escritorio */
for (const a of [ANCHOS[0], ANCHOS[4]]) {
  console.log("\nsolicitud @" + a.w);
  const p = await nav.newPage();
  const errores = [];
  p.on("console", (m) => { if (m.type() === "error") errores.push(m.text()); });
  p.on("pageerror", (e) => errores.push(String(e.message)));
  await p.setViewport({ width: a.w, height: a.h });
  await p.goto("file://" + path.join(raiz, "solicitud.html"), { waitUntil: "load" });
  await p.evaluate(() => {
    document.getElementById("nombre").value = "Ana Prueba";
    document.getElementById("telefono").value = "5512345678";
    document.getElementById("correo").value = "ana@ejemplo.mx";
    document.getElementById("servicio").value = "eventos";
    document.getElementById("formPaso1").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  });
  await p.waitForFunction(() => !document.getElementById("paso2").hidden, { timeout: 5000 });
  await p.evaluate((fecha) => {
    document.getElementById("fecha").value = fecha;
    const l = document.getElementById("ubicacion");
    l.value = "Mérida";
    l.dispatchEvent(new Event("change", { bubbles: true }));
  }, enDias(10));
  await p.waitForFunction(() => {
    const g = document.getElementById("climaGirador"), d = document.getElementById("climaDatos");
    return g && g.hidden && !d.hidden;
  }, { timeout: 25000, polling: 200 });

  const m = await p.evaluate(() => {
    const c = document.getElementById("bloqueClima").getBoundingClientRect();
    return {
      ventana: document.documentElement.clientWidth,
      scrollTotal: document.documentElement.scrollWidth,
      x: c.left, der: c.right, ancho: c.width,
      lugar: document.getElementById("climaLugar").textContent.trim()
    };
  });
  check("la página no se sale a lo ancho", m.scrollTotal <= m.ventana + 1, m.scrollTotal + " de " + m.ventana);
  check("el bloque cabe en el formulario", m.x >= -1 && m.der <= m.ventana + 1,
    Math.round(m.ancho) + "px · " + m.lugar);
  check("cero errores de consola", errores.length === 0, errores.join(" | ").slice(0, 100));
  await p.screenshot({ path: path.join(destino, "api-solicitud-" + a.w + ".png"), fullPage: false });
  await p.close();
}

await nav.close();
console.log("\n" + bien + " de " + (bien + mal) + " comprobaciones bien" + (mal ? " · " + mal + " FALLAN" : ""));
process.exit(mal ? 1 : 0);

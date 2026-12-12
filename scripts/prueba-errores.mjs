/* Qué ve la persona cuando el servicio falla.
   Cada caso se fuerza de verdad —cortando la red, devolviendo un 500, un
   texto que no es JSON, o dejando la petición colgada— y se comprueba que
   el aviso aparece en pantalla, que dice algo útil y que la página sigue
   funcionando. Un error en la consola no cuenta como manejar el error. */
import puppeteer from "puppeteer-core";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const CLIMA = /open-meteo\.com/;
const CAMBIO = /open\.er-api\.com/;

let bien = 0, mal = 0;
const check = (nombre, ok, detalle = "") => {
  console.log((ok ? "  ok   " : "  FALLA ") + nombre + (detalle ? "   " + detalle : ""));
  ok ? bien++ : mal++;
};
const enDias = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);

/* El servicio de verdad manda Access-Control-Allow-Origin, así que la
   respuesta simulada también: si no, el navegador la bloquea antes de que
   el sitio la vea y cualquier fallo parecería un fallo de red. */
const conCors = (r) => ({ ...r, headers: { "Access-Control-Allow-Origin": "*" } });

const nav = await puppeteer.launch({ executablePath: CHROME, headless: "new" });

/* En solicitud.html el bloque del clima vive en el paso 2: hay que llegar
   ahí para que esté de verdad en pantalla. */
async function abrirPaso2(p) {
  await p.evaluate(() => {
    document.getElementById("nombre").value = "Ana Prueba";
    document.getElementById("telefono").value = "5512345678";
    document.getElementById("correo").value = "ana@ejemplo.mx";
    document.getElementById("servicio").value = "eventos";
    document.getElementById("formPaso1").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  });
  await p.waitForFunction(() => !document.getElementById("paso2").hidden, { timeout: 5000 });
}

/**
 * Abre una página con un trato especial para ciertas peticiones.
 * @param {Function} trato  (url, peticion) -> true si ya la atendió
 */
async function abrir(archivo, trato) {
  const p = await nav.newPage();
  const consola = [];
  /* Chrome anota cualquier respuesta HTTP de error, y aquí las provocamos
     a propósito: eso no es un error sin manejar. Lo que no puede haber es
     una excepción de JavaScript suelta. */
  const propioDelNavegador = (t) => /Failed to load resource/.test(t);
  p.on("console", (m) => {
    if (m.type() === "error" && !propioDelNavegador(m.text())) consola.push(m.text());
  });
  p.on("pageerror", (e) => consola.push(String(e.message)));

  if (trato) {
    await p.setRequestInterception(true);
    p.on("request", (pet) => {
      try { if (trato(pet.url(), pet)) return; pet.continue(); }
      catch (e) { try { pet.continue(); } catch (_) {} }
    });
  }
  await p.goto("file://" + path.join(raiz, archivo), { waitUntil: "load" });
  await p.evaluate(() => new Promise((r) => setTimeout(r, 300)));
  return { p, consola };
}

/* Llena fecha y lugar y espera a que el bloque deje de cargar. */
async function climaEn(p, idFecha, idLugar, fecha, lugar, espera = 30000) {
  await p.evaluate(({ idFecha, idLugar, fecha, lugar }) => {
    const f = document.getElementById(idFecha), l = document.getElementById(idLugar);
    f.value = fecha; l.value = lugar;
    l.dispatchEvent(new Event("change", { bubbles: true }));
  }, { idFecha, idLugar, fecha, lugar });

  await p.waitForFunction(() => {
    const g = document.getElementById("climaGirador");
    return g && g.hidden;
  }, { timeout: espera, polling: 200 });

  return p.evaluate(() => {
    /* Visible de verdad: con caja, en pantalla y sin un padre oculto.
       Que el atributo hidden no esté puesto no basta. */
    const seVe = (el) => {
      if (!el || el.hidden || !el.offsetParent) return false;
      const c = el.getBoundingClientRect();
      return c.width > 0 && c.height > 0;
    };
    const e = document.getElementById("climaError");
    const r = document.getElementById("climaReintentar");
    return {
      visible: seVe(e),
      mensaje: e.textContent.trim(),
      reintentar: seVe(r),
      anchoBoton: Math.round(r.getBoundingClientRect().width),
      altoBoton: Math.round(r.getBoundingClientRect().height),
      datos: seVe(document.getElementById("climaDatos")),
      bloqueVisible: seVe(document.getElementById("bloqueClima"))
    };
  });
}

/* ---------- 1. Sin conexión a internet ---------- */
console.log("\n1 · SIN CONEXIÓN");
{
  const { p, consola } = await abrir("solicitud.html");
  await p.setOfflineMode(true);
  await abrirPaso2(p);
  const r = await climaEn(p, "fecha", "ubicacion", enDias(5), "Puebla");
  check("avisa en pantalla", r.visible, r.mensaje);
  check("el aviso habla de la conexión", /conexión a internet/i.test(r.mensaje));
  check("el botón de reintentar se puede pulsar", r.reintentar,
    r.anchoBoton + "×" + r.altoBoton + " px");
  check("no deja datos viejos a la vista", !r.datos);
  check("sin errores sueltos en consola", consola.length === 0, consola.join(" | ").slice(0, 100));
  await p.setOfflineMode(false);
  await p.close();
}

/* ---------- 2. El servicio contesta con un error ---------- */
console.log("\n2 · ERROR DEL SERVIDOR (500)");
{
  const { p, consola } = await abrir("solicitud.html", (url, pet) => {
    if (CLIMA.test(url)) {
      pet.respond(conCors({ status: 500, contentType: "text/plain", body: "Internal Server Error" }));
      return true;
    }
    return false;
  });
  await abrirPaso2(p);
  const r = await climaEn(p, "fecha", "ubicacion", enDias(5), "Oaxaca");
  check("avisa en pantalla", r.visible, r.mensaje);
  check("el aviso dice que el servicio no está disponible", /no está disponible/i.test(r.mensaje));
  check("el botón de reintentar se puede pulsar", r.reintentar,
    r.anchoBoton + "×" + r.altoBoton + " px");
  check("sin errores sueltos en consola", consola.length === 0, consola.join(" | ").slice(0, 100));
  await p.close();
}

/* ---------- 3. Contesta bien, pero no manda JSON ---------- */
console.log("\n3 · RESPUESTA ILEGIBLE (no es JSON)");
{
  const { p, consola } = await abrir("solicitud.html", (url, pet) => {
    if (CLIMA.test(url)) {
      pet.respond(conCors({ status: 200, contentType: "text/html", body: "<html>mantenimiento</html>" }));
      return true;
    }
    return false;
  });
  await abrirPaso2(p);
  const r = await climaEn(p, "fecha", "ubicacion", enDias(5), "Mérida");
  check("avisa en pantalla", r.visible, r.mensaje);
  check("el aviso dice que no se pudo leer", /no pudimos leer/i.test(r.mensaje));
  check("sin errores sueltos en consola", consola.length === 0, consola.join(" | ").slice(0, 100));
  await p.close();
}

/* ---------- 4. El servicio no contesta nunca ---------- */
console.log("\n4 · TIEMPO AGOTADO (la petición queda colgada)");
{
  const { p, consola } = await abrir("solicitud.html", (url, pet) => {
    if (CLIMA.test(url)) return true;   /* nunca se responde ni se aborta */
    return false;
  });
  const t0 = Date.now();
  await abrirPaso2(p);
  const r = await climaEn(p, "fecha", "ubicacion", enDias(5), "Tijuana", 20000);
  const tardo = Date.now() - t0;
  check("se rinde solo, sin dejar la página esperando", r.visible, Math.round(tardo / 1000) + "s");
  check("tarda cerca de los 8 s previstos", tardo > 7000 && tardo < 14000, tardo + "ms");
  check("el aviso habla del tiempo de espera", /tardó demasiado/i.test(r.mensaje), r.mensaje);
  check("el botón de reintentar se puede pulsar", r.reintentar,
    r.anchoBoton + "×" + r.altoBoton + " px");
  check("sin errores sueltos en consola", consola.length === 0, consola.join(" | ").slice(0, 100));
  await p.close();
}

/* ---------- 5. El botón de reintentar funciona ---------- */
console.log("\n5 · REINTENTAR DESPUÉS DE UN FALLO");
{
  let caer = true;
  const { p } = await abrir("solicitud.html", (url, pet) => {
    if (CLIMA.test(url) && caer) {
      pet.respond(conCors({ status: 503, contentType: "text/plain", body: "no" }));
      return true;
    }
    return false;
  });
  await abrirPaso2(p);
  const malo = await climaEn(p, "fecha", "ubicacion", enDias(7), "Querétaro");
  check("primero falla, como se le pidió", malo.visible && malo.reintentar);

  caer = false;   /* el servicio vuelve */
  await p.click("#climaReintentar");
  await p.waitForFunction(() => {
    const g = document.getElementById("climaGirador");
    const d = document.getElementById("climaDatos");
    return g && g.hidden && !d.hidden;
  }, { timeout: 25000, polling: 200 });
  const bueno = await p.evaluate(() => ({
    lugar: document.getElementById("climaLugar").textContent.trim(),
    lluvia: document.getElementById("climaLluvia").textContent.trim(),
    errorOculto: document.getElementById("climaError").hidden
  }));
  check("al reintentar se pinta el dato", /%$/.test(bueno.lluvia), bueno.lugar + " · " + bueno.lluvia);
  check("y el aviso de error desaparece", bueno.errorOculto);
  await p.close();
}

/* ---------- 6. Sin tipo de cambio, el cotizador sigue cotizando ---------- */
console.log("\n6 · TIPO DE CAMBIO NO DISPONIBLE");
{
  const { p, consola } = await abrir("cotizador.html", (url, pet) => {
    if (CAMBIO.test(url)) {
      pet.respond(conCors({ status: 429, contentType: "text/plain", body: "demasiadas peticiones" }));
      return true;
    }
    return false;
  });
  await p.waitForFunction(() => {
    const n = document.getElementById("notaCambio");
    return n && !n.hidden && n.textContent.trim().length > 10;
  }, { timeout: 20000, polling: 200 });

  const r = await p.evaluate(() => {
    const s = document.getElementById("flor");
    s.value = "peonia"; s.dispatchEvent(new Event("change", { bubbles: true }));
    return {
      nota: document.getElementById("notaCambio").textContent.trim(),
      rango: document.getElementById("rangoEstimado").textContent.trim(),
      filas: [...document.querySelectorAll("#tablaResumen tr")].map((f) => f.cells[0].textContent),
      tabla: document.querySelectorAll("#tablaResumen tr").length
    };
  });
  check("avisa que no se pudo consultar el dólar", /tipo de cambio/i.test(r.nota), r.nota);
  check("dice que usa el último valor conocido", /último valor conocido/i.test(r.nota));
  check("el cotizador sigue dando un precio", /\$[\d,]+ MXN – \$[\d,]+ MXN/.test(r.rango), r.rango);
  check("el resumen sigue completo", r.tabla >= 8, r.tabla + " filas");
  check("y no menciona un dólar que no tiene", !r.filas.includes("Flor importada"));
  check("sin errores sueltos en consola", consola.length === 0, consola.join(" | ").slice(0, 100));
  await p.close();
}

/* ---------- 7. Falla el geocoding, no el clima ---------- */
console.log("\n7 · FALLA LA BÚSQUEDA DEL LUGAR");
{
  const { p, consola } = await abrir("cotizador.html", (url, pet) => {
    if (/geocoding-api/.test(url)) {
      pet.respond(conCors({ status: 502, contentType: "text/plain", body: "bad gateway" }));
      return true;
    }
    return false;
  });
  const r = await climaEn(p, "fechaEvento", "lugarEvento", enDias(9), "Veracruz");
  check("avisa en pantalla", r.visible, r.mensaje);
  check("el botón de reintentar se puede pulsar", r.reintentar,
    r.anchoBoton + "×" + r.altoBoton + " px");
  const sigue = await p.evaluate(() => ({
    rango: document.getElementById("rangoEstimado").textContent.trim(),
    escena: document.querySelectorAll("#escenaMesa *").length
  }));
  check("el cotizador sigue funcionando igual", /\$/.test(sigue.rango) && sigue.escena > 10,
    sigue.rango + " · " + sigue.escena + " piezas en la escena");
  check("sin errores sueltos en consola", consola.length === 0, consola.join(" | ").slice(0, 100));
  await p.close();
}

await nav.close();
console.log("\n" + bien + " de " + (bien + mal) + " comprobaciones bien" + (mal ? " · " + mal + " FALLAN" : ""));
process.exit(mal ? 1 : 0);

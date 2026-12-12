/* Prueba las consultas del Entregable 4 en las páginas reales, abiertas
   como ARCHIVO LOCAL (file://), que es como las abre el profesor desde el
   ZIP. Comprueba el camino bueno, los avisos de error y la caché. */
import puppeteer from "puppeteer-core";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

let bien = 0, mal = 0;
const check = (nombre, ok, detalle = "") => {
  console.log((ok ? "  ok   " : "  FALLA ") + nombre + (detalle ? "   " + detalle : ""));
  ok ? bien++ : mal++;
};

const enDias = (n) => {
  const d = new Date(Date.now() + n * 86400000);
  return d.toISOString().slice(0, 10);
};

const nav = await puppeteer.launch({ executablePath: CHROME, headless: "new" });

async function pagina(archivo) {
  const p = await nav.newPage();
  const errores = [];
  p.on("console", (m) => { if (m.type() === "error") errores.push(m.text()); });
  p.on("pageerror", (e) => errores.push(String(e.message)));
  await p.goto("file://" + path.join(raiz, archivo), { waitUntil: "load" });
  await p.evaluate(() => new Promise((r) => setTimeout(r, 400)));
  return { p, errores };
}

/* Llena fecha y lugar, y espera a que el bloque de clima termine. */
async function pedirClima(p, idFecha, idLugar, fecha, lugar) {
  await p.evaluate(({ idFecha, idLugar, fecha, lugar }) => {
    const f = document.getElementById(idFecha), l = document.getElementById(idLugar);
    f.value = fecha; f.dispatchEvent(new Event("change", { bubbles: true }));
    l.value = lugar; l.dispatchEvent(new Event("change", { bubbles: true }));
  }, { idFecha, idLugar, fecha, lugar });

  await p.waitForFunction(() => {
    const g = document.getElementById("climaGirador");
    const d = document.getElementById("climaDatos");
    const e = document.getElementById("climaError");
    return g && g.hidden && (!d.hidden || !e.hidden);
  }, { timeout: 25000 });

  return p.evaluate(() => ({
    etiqueta: document.getElementById("climaEtiqueta").textContent.trim(),
    lugar: document.getElementById("climaLugar").textContent.trim(),
    lluvia: document.getElementById("climaLluvia").textContent.trim(),
    temp: document.getElementById("climaTemp").textContent.trim(),
    viento: document.getElementById("climaViento").textContent.trim(),
    consejos: [...document.querySelectorAll("#climaConsejos li")].map((x) => x.textContent.trim()),
    fuente: document.getElementById("climaFuente").textContent.trim(),
    error: document.getElementById("climaError").hidden ? "" : document.getElementById("climaError").textContent.trim(),
    reintentar: !document.getElementById("climaReintentar").hidden,
    datosVisibles: !document.getElementById("climaDatos").hidden
  }));
}

/* ============================ COTIZADOR ============================ */
console.log("\nCOTIZADOR — cotizador.html");
{
  const { p, errores } = await pagina("cotizador.html");

  // 1. Tipo de cambio: la nota aparece y la estimación cambia con él
  await p.waitForFunction(() => {
    const n = document.getElementById("notaCambio");
    return n && !n.hidden && n.textContent.trim().length > 10;
  }, { timeout: 20000 });
  const cambio = await p.evaluate(() => ({
    nota: document.getElementById("notaCambio").textContent.trim(),
    rango: document.getElementById("rangoEstimado").textContent.trim(),
    filas: [...document.querySelectorAll("#tablaResumen tr")].map((f) => f.cells[0].textContent)
  }));
  check("la nota del tipo de cambio se pinta", /\$\d\d\.\d\d MXN/.test(cambio.nota), cambio.nota.slice(0, 80));
  check("la estimación sigue dando un rango", /\$[\d,]+ MXN – \$[\d,]+ MXN/.test(cambio.rango), cambio.rango);

  // 2. El dólar solo aparece en la tabla si la flor es importada
  const conRosa = cambio.filas.includes("Flor importada");
  await p.select("#flor", "peonia");
  await p.evaluate(() => new Promise((r) => setTimeout(r, 150)));
  const conPeonia = await p.evaluate(() =>
    [...document.querySelectorAll("#tablaResumen tr")].some((f) => f.cells[0].textContent === "Flor importada"));
  await p.select("#flor", "temporada");
  await p.evaluate(() => new Promise((r) => setTimeout(r, 150)));
  const conTemporada = await p.evaluate(() =>
    [...document.querySelectorAll("#tablaResumen tr")].some((f) => f.cells[0].textContent === "Flor importada"));
  check("la peonía sí menciona el dólar en la tabla", conPeonia);
  check("la flor de temporada no lo menciona (es nacional)", !conTemporada);

  // 3. El precio de la peonía se mueve con el dólar, el de temporada no
  const precios = await p.evaluate(() => {
    const leer = () => document.getElementById("rangoEstimado").textContent;
    const poner = (v) => { const s = document.getElementById("flor"); s.value = v; s.dispatchEvent(new Event("change", { bubbles: true })); };
    poner("peonia"); const a = leer();
    poner("temporada"); const b = leer();
    return { peonia: a, temporada: b };
  });
  check("cada flor da un precio distinto", precios.peonia !== precios.temporada,
    precios.peonia + "  vs  " + precios.temporada);

  // 4. Clima dentro de los 16 días: pronóstico real
  const cerca = await pedirClima(p, "fechaEvento", "lugarEvento", enDias(8), "Coyoacán");
  check("pronóstico a 8 días: se pinta", cerca.datosVisibles && !cerca.error);
  check("dice «Clima previsto»", cerca.etiqueta === "Clima previsto", cerca.etiqueta);
  check("resolvió el lugar con su estado", /Coyoac.n, /.test(cerca.lugar), cerca.lugar);
  check("lluvia, temperatura y viento con unidades",
    /%$/.test(cerca.lluvia) && /°$/.test(cerca.temp) && /km\/h$/.test(cerca.viento),
    [cerca.lluvia, cerca.temp, cerca.viento].join(" · "));
  check("da al menos una recomendación de montaje", cerca.consejos.length >= 1, cerca.consejos[0]?.slice(0, 70));
  check("dice de dónde sale el dato", /Open-Meteo/.test(cerca.fuente));

  // 5. Fecha lejana: tendencia, no pronóstico
  const lejos = await pedirClima(p, "fechaEvento", "lugarEvento", enDias(200), "Guadalajara");
  check("fecha a 200 días: se pinta", lejos.datosVisibles && !lejos.error);
  check("la llama tendencia, no pronóstico", lejos.etiqueta === "Tendencia de esa fecha", lejos.etiqueta);
  check("explica que no hay pronóstico a ese plazo",
    /no existe pronóstico/.test(lejos.fuente) && /tendencia, no un pronóstico/.test(lejos.fuente));

  // 6. Lugar que no existe: aviso visible, sin botón de reintentar
  const malLugar = await pedirClima(p, "fechaEvento", "lugarEvento", enDias(5), "Zzzqqxwv");
  check("lugar inexistente: avisa en pantalla", !!malLugar.error, malLugar.error.slice(0, 60));
  check("no ofrece reintentar lo que no se arregla reintentando", !malLugar.reintentar);

  // 7. Fecha pasada
  const pasada = await p.evaluate(() => new Promise((listo) => {
    window.DH.api.clima(19.35, -99.16, "2020-01-01", () => listo({ ok: true }), (m, motivo) => listo({ m, motivo }));
  }));
  check("fecha pasada: la rechaza con su propio mensaje", pasada.motivo === "pasado", pasada.m);

  // 8. Caché: la segunda vez no vuelve a pedir
  const cache = await p.evaluate(() => new Promise((listo) => {
    window.DH.api.tipoCambio((a) => {
      const t = performance.now();
      window.DH.api.tipoCambio(() => listo({ ms: performance.now() - t, mxn: a.mxn }), () => listo({ error: true }));
    }, () => listo({ error: true }));
  }));
  check("la segunda consulta sale de la caché", cache.ms < 20, Math.round(cache.ms) + "ms");

  // 9. El mensaje de WhatsApp lleva la cotización y el clima
  await pedirClima(p, "fechaEvento", "lugarEvento", enDias(6), "Monterrey");
  const wa = await p.evaluate(() => {
    let copiado = "";
    document.execCommand = function () { copiado = document.querySelector("textarea[readonly]").value; return true; };
    document.getElementById("btnWhatsapp").click();
    return copiado;
  });
  check("el mensaje lleva el detalle de la mesa", /Evento:/.test(wa) && /Arreglo:/.test(wa));
  check("el mensaje lleva la estimación", /Estimación de ejemplo del sitio: \$/.test(wa));
  check("el mensaje lleva el clima y la recomendación",
    /(Clima previsto|Tendencia del clima) en Monterrey/.test(wa) && /Recomendación:/.test(wa));

  // 10. El enlace abre WhatsApp con el mensaje ya escrito, no solo copiado
  const enlace = await p.evaluate(() => document.getElementById("btnWhatsapp").href);
  check("el enlace apunta a wa.me con el número del negocio",
    /^https:\/\/wa\.me\/\d{10,15}\?text=/.test(enlace), enlace.slice(0, 46) + "…");
  const textoEnlace = decodeURIComponent((enlace.split("?text=")[1] || ""));
  check("el enlace lleva dentro la cotización", /Evento:/.test(textoEnlace) && /Estimación/.test(textoEnlace));
  check("y también el clima", /(Clima previsto|Tendencia del clima)/.test(textoEnlace));
  check("la dirección no se pasa de largo", enlace.length < 1800, enlace.length + " caracteres");

  // El enlace se rehace al cambiar la mesa
  const antes = await p.evaluate(() => document.getElementById("btnWhatsapp").href);
  await p.select("#vajilla", "lino");
  await p.evaluate(() => new Promise((r) => setTimeout(r, 200)));
  const despues = await p.evaluate(() => document.getElementById("btnWhatsapp").href);
  check("el enlace se rehace al cambiar la mesa", antes !== despues &&
    /Lino Crudo/.test(decodeURIComponent(despues.split("?text=")[1] || "")));

  check("cero errores de consola en el cotizador", errores.length === 0, errores.join(" | ").slice(0, 120));
  await p.close();
}

/* ============================ SOLICITUD ============================ */
console.log("\nSOLICITUD — solicitud.html");
{
  const { p, errores } = await pagina("solicitud.html");

  // Paso 1 para llegar al paso 2
  await p.evaluate(() => {
    document.getElementById("nombre").value = "Ana Prueba";
    document.getElementById("telefono").value = "5512345678";
    document.getElementById("correo").value = "ana@ejemplo.mx";
    document.getElementById("servicio").value = "eventos";
    document.getElementById("formPaso1").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
  });
  await p.waitForFunction(() => !document.getElementById("paso2").hidden, { timeout: 5000 });
  check("el paso 2 se abre con el formulario validado", true);

  // El bloque de clima usa los campos que el formulario ya pedía
  const r = await pedirClima(p, "fecha", "ubicacion", enDias(12), "Jardín San Ángel, CDMX");
  check("resuelve «Jardín San Ángel, CDMX» a una ciudad real", r.datosVisibles && !r.error, r.lugar);
  check("la lectura aparece junto al formulario", /%$/.test(r.lluvia));

  // Se envía y la lectura viaja a la confirmación
  await p.evaluate(() => {
    document.getElementById("invitados").value = "90";
    document.getElementById("concepto").value = "Mesa larga en marfil con velas.";
    document.getElementById("presupuesto").value = "$40,000 – $80,000 MXN";
  });
  const guardado = await p.evaluate(() => {
    document.getElementById("formPaso2").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    const s = JSON.parse(sessionStorage.getItem("dh-solicitud") || "{}");
    return { tieneClima: !!(s.clima && s.clima.clima), lugar: s.clima && s.clima.sitio && s.clima.sitio.nombre };
  });
  check("la solicitud guarda la lectura del clima", guardado.tieneClima, guardado.lugar || "");

  check("cero errores de consola en la solicitud", errores.length === 0, errores.join(" | ").slice(0, 120));
  await p.close();
}

await nav.close();
console.log("\n" + bien + " de " + (bien + mal) + " comprobaciones bien" + (mal ? " · " + mal + " FALLAN" : ""));
process.exit(mal ? 1 : 0);

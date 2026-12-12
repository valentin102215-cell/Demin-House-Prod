/* El Paso 7 del PDF, al pie de la letra: la aplicación en sm (576),
   md (768), lg (992) y por debajo de sm, comprobando el navbar, las
   tarjetas, las imágenes, los formularios, los botones, el Modal, el
   Offcanvas, que no haya desplazamiento horizontal y que la navegación
   entre páginas funcione en todos los tamaños. */
import puppeteer from "puppeteer-core";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const TAMANOS = [
  { nombre: "menor a sm", w: 375, h: 812, menu: "offcanvas" },
  { nombre: "sm  576", w: 576, h: 900, menu: "offcanvas" },
  { nombre: "md  768", w: 768, h: 1024, menu: "offcanvas" },
  { nombre: "lg  992", w: 992, h: 900, menu: "barra" },
  { nombre: "xl 1200", w: 1200, h: 900, menu: "barra" }
];

let bien = 0, mal = 0;
const check = (n, ok, d = "") => { console.log((ok ? "  ok   " : "  FALLA ") + n + (d ? "   " + d : "")); ok ? bien++ : mal++; };

const nav = await puppeteer.launch({ executablePath: CHROME, headless: "new" });

for (const t of TAMANOS) {
  console.log("\n" + t.nombre + " px");
  const p = await nav.newPage();
  const errores = [];
  p.on("console", (m) => { if (m.type() === "error") errores.push(m.text()); });
  p.on("pageerror", (e) => errores.push(String(e.message)));
  await p.setViewport({ width: t.w, height: t.h });
  await p.goto("file://" + path.join(raiz, "portafolio.html"), { waitUntil: "load" });
  await p.evaluate(() => {
    document.querySelectorAll(".dh-revelar").forEach((e) => e.classList.add("visible"));
    return new Promise((r) => setTimeout(r, 300));
  });

  /* --- Navbar: barra en escritorio, botón de menú en pantallas chicas --- */
  const barra = await p.evaluate(() => {
    const boton = document.querySelector(".navbar-toggler");
    const cuerpo = document.querySelector(".offcanvas-body");
    /* Un offcanvas cerrado sigue existiendo, solo que fuera de la
       pantalla: hay que mirar dónde cae, no si tiene caja. */
    const verse = (el) => {
      if (!el || !el.offsetParent) return false;
      const c = el.getBoundingClientRect();
      return c.height > 0 && c.left < document.documentElement.clientWidth && c.right > 0;
    };
    return {
      botonVisible: verse(boton),
      enlacesVisibles: cuerpo ? [...cuerpo.querySelectorAll("a")].filter(verse).length : 0,
      altoBoton: boton ? Math.round(boton.getBoundingClientRect().height) : 0
    };
  });
  if (t.menu === "offcanvas") {
    check("el menú se pliega en el botón", barra.botonVisible && barra.enlacesVisibles === 0,
      "botón de " + barra.altoBoton + "px");
  } else {
    check("el menú se ve desplegado en la barra", !barra.botonVisible && barra.enlacesVisibles >= 5,
      barra.enlacesVisibles + " enlaces");
  }

  /* --- Offcanvas: se abre, cabe y se cierra --- */
  if (t.menu === "offcanvas") {
    await p.click(".navbar-toggler");
    await p.waitForFunction(() => {
      const o = document.getElementById("menuMovil");
      return o && o.classList.contains("show");
    }, { timeout: 5000, polling: 100 });
    await p.evaluate(() => new Promise((r) => setTimeout(r, 450)));
    const off = await p.evaluate(() => {
      const o = document.getElementById("menuMovil");
      const c = o.getBoundingClientRect();
      const enlaces = [...o.querySelectorAll("a")].map((a) => a.getBoundingClientRect());
      return {
        dentro: c.left >= -1 && c.right <= document.documentElement.clientWidth + 1,
        ancho: Math.round(c.width),
        enlaces: enlaces.length,
        enlacesDentro: enlaces.every((e) => e.right <= document.documentElement.clientWidth + 1),
        altoMinimo: Math.round(Math.min(...enlaces.map((e) => e.height))),
        cerrar: !!document.querySelector("#menuMovil .btn-close")
      };
    });
    check("el offcanvas se abre y cabe en la pantalla", off.dentro, off.ancho + "px de ancho");
    check("sus enlaces caben y se pueden tocar", off.enlacesDentro && off.altoMinimo >= 24,
      off.enlaces + " enlaces, el más bajo de " + off.altoMinimo + "px");
    check("tiene botón de cerrar", off.cerrar);
    await p.click("#menuMovil .btn-close");
    await p.evaluate(() => new Promise((r) => setTimeout(r, 500)));
    const cerrado = await p.evaluate(() => !document.getElementById("menuMovil").classList.contains("show"));
    check("y se cierra", cerrado);
  }

  /* --- Tarjetas: cambian de distribución --- */
  const tarjetas = await p.evaluate(() => {
    const t = [...document.querySelectorAll(".dh-proyecto, .card")].filter((e) => e.offsetParent);
    if (!t.length) return { n: 0 };
    const filas = {};
    t.forEach((e) => {
      const y = Math.round(e.getBoundingClientRect().top / 10) * 10;
      filas[y] = (filas[y] || 0) + 1;
    });
    return { n: t.length, porFila: Math.max(...Object.values(filas)),
      desbordan: t.some((e) => e.getBoundingClientRect().right > document.documentElement.clientWidth + 1) };
  });
  check("las tarjetas se reparten según el ancho", tarjetas.n > 0 && !tarjetas.desbordan,
    tarjetas.n + " tarjetas, " + tarjetas.porFila + " por fila");

  /* --- Imágenes dentro del ancho --- */
  const imgs = await p.evaluate(() => {
    const v = [...document.images].filter((i) => i.offsetParent);
    return { n: v.length, fuera: v.filter((i) => i.getBoundingClientRect().right > document.documentElement.clientWidth + 1).length };
  });
  check("ninguna imagen se sale del ancho", imgs.fuera === 0, imgs.n + " imágenes");

  /* --- Modal: se abre, cabe y se cierra --- */
  await p.click("[data-bs-target='#modalProyecto']");
  await p.waitForFunction(() => {
    const m = document.getElementById("modalProyecto");
    return m && m.classList.contains("show");
  }, { timeout: 5000, polling: 100 });
  await p.evaluate(() => new Promise((r) => setTimeout(r, 450)));
  const modal = await p.evaluate(() => {
    const d = document.querySelector("#modalProyecto .modal-dialog");
    const c = d.getBoundingClientRect();
    const img = document.querySelector("#modalProyecto img");
    return {
      dentroAncho: c.left >= -1 && c.right <= document.documentElement.clientWidth + 1,
      ancho: Math.round(c.width),
      cabeAlto: c.height <= document.documentElement.clientHeight + 1,
      alto: Math.round(c.height),
      ventanaAlto: document.documentElement.clientHeight,
      sePuedeDesplazar: document.querySelector("#modalProyecto").scrollHeight >= c.height,
      imagenDentro: !img || img.getBoundingClientRect().right <= document.documentElement.clientWidth + 1,
      cerrar: !!document.querySelector("#modalProyecto .btn-close"),
      scrollH: document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1
    };
  });
  check("el modal cabe a lo ancho", modal.dentroAncho, modal.ancho + "px");
  check("su imagen no se sale", modal.imagenDentro);
  check("si es más alto que la pantalla, se puede desplazar",
    modal.cabeAlto || modal.sePuedeDesplazar, modal.alto + " de " + modal.ventanaAlto + "px");
  check("el modal no provoca barra horizontal", modal.scrollH);
  check("tiene botón de cerrar", modal.cerrar);
  await p.click("#modalProyecto .btn-close");
  await p.evaluate(() => new Promise((r) => setTimeout(r, 500)));
  check("y se cierra", await p.evaluate(() => !document.getElementById("modalProyecto").classList.contains("show")));

  /* --- Formulario legible y botones usables (en el cotizador) --- */
  await p.goto("file://" + path.join(raiz, "cotizador.html"), { waitUntil: "load" });
  await p.evaluate(() => new Promise((r) => setTimeout(r, 400)));
  const form = await p.evaluate(() => {
    const campos = [...document.querySelectorAll("input, select, textarea, label, .btn-dh, .dh-opcion")]
      .filter((e) => e.offsetParent && !e.closest(".offcanvas:not(.show)"));
    /* 11px es el tamaño de los botones y las etiquetas del prototipo:
       mayúsculas con tracking, que a ese cuerpo se leen. Está documentado
       en docs/DESIGN.md. Por debajo de 11 sí sería un problema. */
    const chicos = campos.filter((e) => parseFloat(getComputedStyle(e).fontSize) < 11).length;
    const tocables = [...document.querySelectorAll(".btn-dh, .dh-opcion, button, .dh-filtro")]
      .filter((e) => e.offsetParent && !e.closest(".offcanvas:not(.show)"))
      .map((e) => e.getBoundingClientRect().height);
    return {
      n: campos.length,
      textoChico: chicos,
      botonMasBajo: tocables.length ? Math.round(Math.min(...tocables)) : 0,
      fuera: campos.filter((e) => e.getBoundingClientRect().right > document.documentElement.clientWidth + 1).length,
      scrollH: document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1
    };
  });
  check("el formulario se lee (nada bajo 11px)", form.textoChico === 0, form.n + " elementos");
  check("sus campos caben a lo ancho", form.fuera === 0);
  check("los botones se pueden pulsar", form.botonMasBajo >= 44, "el más bajo mide " + form.botonMasBajo + "px");
  check("sin desplazamiento horizontal", form.scrollH);

  /* --- Navegación entre páginas, en este tamaño --- */
  const irA = async (sel, espera) => {
    await Promise.all([p.waitForNavigation({ waitUntil: "load" }), p.click(sel)]);
    return p.url().includes(espera);
  };
  await p.goto("file://" + path.join(raiz, "index.html"), { waitUntil: "load" });
  let llego;
  if (t.menu === "offcanvas") {
    await p.click(".navbar-toggler");
    await p.waitForFunction(() => document.getElementById("menuMovil").classList.contains("show"), { timeout: 5000, polling: 100 });
    await p.evaluate(() => new Promise((r) => setTimeout(r, 450)));
    llego = await irA("#menuMovil a[href='servicios.html']", "servicios.html");
  } else {
    llego = await irA("a[href='servicios.html']", "servicios.html");
  }
  check("se puede navegar con el menú de este tamaño", llego, p.url().split("/").pop());

  check("cero errores de consola", errores.length === 0, errores.join(" | ").slice(0, 90));
  await p.close();
}

await nav.close();
console.log("\n" + bien + " de " + (bien + mal) + " comprobaciones bien" + (mal ? " · " + mal + " FALLAN" : ""));
process.exit(mal ? 1 : 0);

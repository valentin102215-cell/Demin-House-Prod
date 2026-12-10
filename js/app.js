/* ==========================================================================
   Demin House — js/app.js
   JavaScript propio de la maqueta. Script clásico (sin módulos ES) para que
   el sitio abra con doble clic desde el ZIP descomprimido, sin servidor.
   Cada bloque se activa solo si su página está presente.
   ========================================================================== */
(function () {
  "use strict";

  var DH = window.DH || (window.DH = {});

  /* Enlace de WhatsApp del negocio. Se cambia aquí y en ningún otro lado. */
  DH.whatsapp = "https://wa.link/wv5t1o";

  /* ======================================================================
     1. DATOS DE EJEMPLO
     Mañana esto llega de una API. La función obtenerCatalogo() ya tiene la
     forma final (recibe un callback), así que el día que exista el endpoint
     solo se descomenta el fetch y nada más del archivo cambia.
     Precios FICTICIOS: ver docs/catalogo-y-precios.md.
     ====================================================================== */
  DH.catalogo = {
    eventos: {
      boda:        { nombre: "Boda",                  base: 14000, mult: 1.00, mesa: "imperial" },
      xv:          { nombre: "XV años",               base: 12000, mult: 0.95, mesa: "redonda", backdrop: 9500 },
      corporativo: { nombre: "Cena corporativa",      base: 16000, mult: 1.15, mesa: "imperial" },
      intima:      { nombre: "Celebración íntima",    base: 8000,  mult: 0.80, mesa: "redonda" }
    },
    arreglos: {
      bajo:     { nombre: "Centro bajo",            precio: 950,   porMesa: true },
      alto:     { nombre: "Alto con candelabro",    precio: 2400,  porMesa: true },
      camino:   { nombre: "Camino floral",          precio: 3600,  porMesa: true },
      colgante: { nombre: "Instalación colgante",   precio: 26000, porMesa: false }
    },
    flores: {
      temporada:  { nombre: "Flor de temporada", mult: 0.70 },
      rosa:       { nombre: "Rosa garden",       mult: 1.00 },
      peonia:     { nombre: "Peonía",            mult: 1.45 },
      lisianthus: { nombre: "Lisianthus",        mult: 1.10 },
      gypsophila: { nombre: "Gypsophila",        mult: 0.85 },
      seca:       { nombre: "Seca / pampas",     mult: 0.80 }
    },
    vajillas: {
      arena: { nombre: "Colección Arena", porCubierto: 220 },
      jarra: { nombre: "Jarra Forma",     porCubierto: 290 },
      humo:  { nombre: "Cristal Humo",    porCubierto: 380 },
      lino:  { nombre: "Lino Crudo",      porCubierto: 450 }
    },
    paletas: {
      marfil:    { nombre: "Marfil",           flor: "#F3EDE4", hoja: "#A9B29C" },
      rubor:     { nombre: "Rubor",            flor: "#E6C9C2", hoja: "#A9B29C" },
      terracota: { nombre: "Terracota",        flor: "#C98A6B", hoja: "#9AA68F" },
      salvia:    { nombre: "Verde salvia",     flor: "#DCE3D6", hoja: "#A7B5A0" },
      blanco:    { nombre: "Monocromo blanco", flor: "#FFFFFF", hoja: "#C3CBBC" }
    },
    extras: { velas: 120, follaje: 180, temporadaAlta: 1.25 },
    invitadosPorMesa: 10
  };

  /**
   * Devuelve el catálogo. Hoy entrega los datos de ejemplo; mañana hará la
   * llamada a la API sin que cambie quien la usa.
   */
  DH.obtenerCatalogo = function (alListo) {
    // --- Cuando exista la API de la siguiente etapa, se usa esto: ---------
    // fetch("https://api.deminhouse.mx/catalogo")
    //   .then(function (r) { return r.json(); })
    //   .then(function (datos) { DH.catalogo = datos; alListo(datos); })
    //   .catch(function () { alListo(DH.catalogo); });   // respaldo local
    // ---------------------------------------------------------------------
    alListo(DH.catalogo);
  };

  /** Proyectos del portafolio (datos de ejemplo). */
  DH.proyectos = [
    { id: "01", categoria: "Mesas para eventos sociales", titulo: "Cena entre jardines",
      descripcion: "Una mesa orgánica en marfil, cristal y follaje silvestre.",
      foto: "img/portafolio-01-cena-entre-jardines.jpg", ano: "2025", espacio: "Jardín privado, CDMX", invitados: "80" },
    { id: "02", categoria: "Eventos corporativos", titulo: "Encuentro Nómada",
      descripcion: "Sobriedad contemporánea para una cena de marca.",
      foto: "img/portafolio-02-encuentro-nomada.jpg", ano: "2025", espacio: "Terraza, Polanco", invitados: "60" },
    { id: "03", categoria: "Ambientación de restaurantes", titulo: "Casa Oliva",
      descripcion: "Ritmo natural, cerámica y flor de temporada.",
      foto: "img/portafolio-03-casa-oliva.jpg", ano: "2025", espacio: "Restaurante, Roma Norte", invitados: "—" },
    { id: "04", categoria: "Mesas para eventos sociales", titulo: "Celebración íntima",
      descripcion: "Una composición cálida a la luz de las velas.",
      foto: "img/portafolio-04-celebracion-intima.jpg", ano: "2024", espacio: "Casa particular, Coyoacán", invitados: "24" },
    { id: "05", categoria: "Eventos corporativos", titulo: "Lanzamiento Forma",
      descripcion: "Volúmenes escultóricos y una paleta monocromática.",
      foto: "img/portafolio-05-lanzamiento-forma.jpg", ano: "2024", espacio: "Galería, Juárez", invitados: "120" },
    { id: "06", categoria: "Ambientación de bares y cafeterías", titulo: "Bar Lento",
      descripcion: "Texturas honestas para un espacio que invita a quedarse.",
      foto: "img/portafolio-06-bar-lento.jpg", ano: "2024", espacio: "Bar, Condesa", invitados: "—" }
  ];

  /* ======================================================================
     2. UTILIDADES
     ====================================================================== */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function pesos(n) {
    return "$" + Math.round(n).toLocaleString("es-MX") + " MXN";
  }

  /** sessionStorage siempre entre try/catch: en file:// puede estar bloqueado. */
  function guardar(clave, valor) {
    try { window.sessionStorage.setItem(clave, JSON.stringify(valor)); return true; }
    catch (e) { return false; }
  }
  function leer(clave) {
    try { return JSON.parse(window.sessionStorage.getItem(clave)); }
    catch (e) { return null; }
  }

  function parametro(nombre) {
    var busqueda = window.location.search.substring(1).split("&");
    for (var i = 0; i < busqueda.length; i++) {
      var par = busqueda[i].split("=");
      if (decodeURIComponent(par[0]) === nombre) return decodeURIComponent(par[1] || "");
    }
    return null;
  }

  function copiarTexto(texto) {
    try {
      var area = document.createElement("textarea");
      area.value = texto;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch (e) { return false; }
  }

  /* ======================================================================
     3. ENTRADAS AL HACER SCROLL
     ====================================================================== */
  var puedeAnimar = "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (puedeAnimar) document.documentElement.classList.add("js-revelar");

  function activarRevelados() {
    if (!puedeAnimar) return;
    var elementos = $$(".dh-revelar");
    if (!elementos.length) return;

    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add("visible");
        observador.unobserve(entrada.target);   // una sola vez, nunca se repite
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.1 });

    elementos.forEach(function (el) { observador.observe(el); });

    /* Red de seguridad: más vale verlo sin animación que no verlo. */
    window.setTimeout(function () {
      $$(".dh-revelar:not(.visible)").forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("visible");
      });
    }, 2500);
  }

  /* ======================================================================
     4. PORTAFOLIO — filtros y vista rápida
     ====================================================================== */
  function activarPortafolio() {
    var rejilla = $("#rejillaProyectos");
    if (!rejilla) return;

    var tarjetas = $$(".dh-proyecto", rejilla);
    var sinResultados = $("#sinResultados");

    $$(".dh-filtro").forEach(function (boton) {
      boton.addEventListener("click", function () {
        var filtro = boton.getAttribute("data-filtro");
        $$(".dh-filtro").forEach(function (b) { b.classList.remove("activo"); });
        boton.classList.add("activo");

        var visibles = 0;
        tarjetas.forEach(function (tarjeta) {
          var coincide = filtro === "todos" || tarjeta.getAttribute("data-categoria") === filtro;
          tarjeta.hidden = !coincide;
          if (coincide) visibles++;
        });
        if (sinResultados) sinResultados.hidden = visibles > 0;
      });
    });

    var modal = $("#modalProyecto");
    if (!modal) return;
    modal.addEventListener("show.bs.modal", function (evento) {
      var origen = evento.relatedTarget;
      if (!origen) return;
      $("#modalProyectoTitulo").textContent = origen.getAttribute("data-titulo");
      $("#modalProyectoCategoria").textContent = origen.getAttribute("data-categoria");
      $("#modalProyectoDescripcion").textContent = origen.getAttribute("data-descripcion");
      var foto = $("#modalProyectoFoto");
      foto.src = origen.getAttribute("data-foto");
      foto.alt = "Fotografía del proyecto " + origen.getAttribute("data-titulo");
      $("#modalProyectoLink").href = "proyecto.html?id=" + origen.getAttribute("data-id");
    });
  }

  /* ======================================================================
     5. VAJILLA — modal de pieza
     ====================================================================== */
  function activarVajilla() {
    var modal = $("#modalPieza");
    if (!modal) return;
    modal.addEventListener("show.bs.modal", function (evento) {
      var origen = evento.relatedTarget;
      if (!origen) return;
      $("#modalPiezaTitulo").textContent = origen.getAttribute("data-titulo");
      $("#modalPiezaCategoria").textContent = origen.getAttribute("data-categoria");
      $("#modalPiezaDescripcion").textContent = origen.getAttribute("data-descripcion");
      var foto = $("#modalPiezaFoto");
      foto.src = origen.getAttribute("data-foto");
      foto.alt = origen.getAttribute("data-titulo");
    });
  }

  /* ======================================================================
     6. PROYECTO — contenido según ?id=
     ====================================================================== */
  function activarProyecto() {
    var titulo = $("#proyectoTitulo");
    if (!titulo || !$("#otrosProyectos")) return;

    var id = parametro("id") || "01";
    var proyecto = DH.proyectos.filter(function (p) { return p.id === id; })[0] || DH.proyectos[0];

    document.title = proyecto.titulo + " · Demin House";
    titulo.textContent = proyecto.titulo;
    $("#proyectoRuta").textContent = proyecto.titulo;
    $("#proyectoCategoria").textContent = proyecto.categoria;
    $("#proyectoDescripcion").textContent = proyecto.descripcion;
    $("#fichaCategoria").textContent = proyecto.categoria;
    $("#fichaAno").textContent = proyecto.ano;
    $("#fichaEspacio").textContent = proyecto.espacio;
    $("#fichaInvitados").textContent = proyecto.invitados;
    var foto = $("#proyectoFoto");
    foto.src = proyecto.foto;
    foto.alt = "Fotografía del proyecto " + proyecto.titulo;

    var otros = DH.proyectos.filter(function (p) { return p.id !== proyecto.id; }).slice(0, 3);
    $("#otrosProyectos").innerHTML = otros.map(function (p) {
      return '<div class="col-md-4"><a class="card dh-card" href="proyecto.html?id=' + p.id + '">' +
        '<div class="dh-foto dh-ratio-retrato position-relative"><span class="dh-insignia">' + p.id + '</span>' +
        '<img src="' + p.foto + '" width="1200" height="1800" loading="lazy" alt="Proyecto ' + p.titulo + '"></div>' +
        '<div class="card-body"><span class="dh-eyebrow">' + p.categoria + '</span><h3>' + p.titulo + '</h3></div></a></div>';
    }).join("");
  }

  /* ======================================================================
     7. COTIZADOR — escena, resumen y estimación de ejemplo
     ====================================================================== */
  function activarCotizador() {
    var form = $("#formCotizador");
    if (!form) return;

    DH.obtenerCatalogo(function (cat) {
      var salidaInvitados = $("#invitadosValor");
      var rangoInvitados = $("#invitados");

      function seleccion(nombre) {
        var marcado = form.querySelector('input[name="' + nombre + '"]:checked');
        return marcado ? marcado.value : null;
      }

      function estado() {
        var invitados = parseInt(rangoInvitados.value, 10);
        return {
          evento: seleccion("evento"),
          arreglo: seleccion("arreglo"),
          paleta: seleccion("paleta"),
          flor: $("#flor").value,
          vajilla: $("#vajilla").value,
          invitados: invitados,
          mesas: Math.max(1, Math.ceil(invitados / cat.invitadosPorMesa)),
          eucalipto: $("#eucalipto").checked,
          helecho: $("#helecho").checked,
          olivo: $("#olivo").checked,
          velas: $("#velas").checked,
          temporadaAlta: $("#temporadaAlta").checked
        };
      }

      function calcular(e) {
        var ev = cat.eventos[e.evento], ar = cat.arreglos[e.arreglo];
        var fl = cat.flores[e.flor], va = cat.vajillas[e.vajilla];
        var total = ev.base * ev.mult;
        total += ar.porMesa ? ar.precio * fl.mult * e.mesas : ar.precio * fl.mult;
        total += va.porCubierto * e.invitados;
        if (e.velas) total += cat.extras.velas * e.mesas;
        var follajes = (e.eucalipto ? 1 : 0) + (e.helecho ? 1 : 0) + (e.olivo ? 1 : 0);
        total += cat.extras.follaje * follajes * e.mesas;
        if (ev.backdrop) total += ev.backdrop;
        if (e.temporadaAlta) total *= cat.extras.temporadaAlta;
        return total;
      }

      function pintarTabla(e, total) {
        var ev = cat.eventos[e.evento], ar = cat.arreglos[e.arreglo];
        var follajes = [];
        if (e.eucalipto) follajes.push("Eucalipto");
        if (e.helecho) follajes.push("Helecho");
        if (e.olivo) follajes.push("Olivo");

        var filas = [
          ["Evento", ev.nombre],
          ["Invitados", e.invitados + " · " + e.mesas + (e.mesas === 1 ? " mesa" : " mesas")],
          ["Arreglo", ar.nombre],
          ["Flor principal", cat.flores[e.flor].nombre],
          ["Paleta", cat.paletas[e.paleta].nombre],
          ["Vajilla y textiles", cat.vajillas[e.vajilla].nombre],
          ["Follaje", follajes.length ? follajes.join(" · ") : "Sin follaje adicional"],
          ["Velas altas", e.velas ? "Sí" : "No"]
        ];
        if (ev.backdrop) filas.push(["Backdrop floral", "Incluido"]);
        if (e.temporadaAlta) filas.push(["Temporada alta", "Sí (+25%)"]);

        $("#tablaResumen").innerHTML = filas.map(function (f) {
          return "<tr><th scope=\"row\">" + f[0] + "</th><td>" + f[1] + "</td></tr>";
        }).join("");

        var bajo = Math.round(total * 0.88 / 100) * 100;
        var alto = Math.round(total * 1.12 / 100) * 100;
        $("#rangoEstimado").textContent = pesos(bajo) + " – " + pesos(alto);
        return { bajo: bajo, alto: alto };
      }

      function lectura(e) {
        var ev = cat.eventos[e.evento];
        return [ev.nombre, e.invitados + " invitados", cat.arreglos[e.arreglo].nombre,
                cat.flores[e.flor].nombre, "Paleta " + cat.paletas[e.paleta].nombre.toLowerCase()].join(" · ");
      }

      /* --- Escena provisional. La escena isométrica de anatomy la sustituye
             en la siguiente fase; el contrato (este mismo estado) no cambia. --- */
      function pintarEscena(e) {
        var paleta = cat.paletas[e.paleta];
        var redonda = cat.eventos[e.evento].mesa === "redonda";
        var forma = $("#escenaMesaForma");
        if (forma) {
          forma.innerHTML = redonda
            ? '<ellipse cx="260" cy="215" rx="120" ry="58" fill="#D9CDBC"/>' +
              '<path d="M140 215 a120 58 0 0 0 240 0 l0 16 a120 58 0 0 1 -240 0 Z" fill="#C9BCA9"/>'
            : '<path d="M110 215 L260 160 L410 215 L260 270 Z" fill="#D9CDBC"/>' +
              '<path d="M110 215 L260 270 L260 286 L110 231 Z" fill="#C9BCA9"/>' +
              '<path d="M410 215 L260 270 L260 286 L410 231 Z" fill="#BFB09B"/>';
        }

        var piezas = "", n = Math.min(e.invitados, 12);
        for (var i = 0; i < n; i++) {
          var t = (i / Math.max(1, n - 1)) - 0.5;
          var x = redonda ? 260 + Math.cos(i / n * 6.283) * 92 : 260 + t * 230;
          var y = redonda ? 215 + Math.sin(i / n * 6.283) * 44 : 215 + t * 52 * (i % 2 ? 1 : -1) * 0.6 + (i % 2 ? 16 : -16);
          piezas += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="13" ry="7"/>';
          if (e.velas && i % 3 === 0) {
            piezas += '<rect x="' + (x - 1).toFixed(1) + '" y="' + (y - 34).toFixed(1) +
                      '" width="2" height="26" fill="#EFE6D8" stroke="none"/>';
          }
        }
        var gPiezas = $("#escenaPiezas");
        if (gPiezas) gPiezas.innerHTML = piezas;

        var arreglo = "", c = paleta.flor, h = paleta.hoja;
        if (e.arreglo === "camino") {
          for (var j = 0; j < 7; j++) {
            var cx = 260 + (j - 3) * 32, cy = 215 + (j - 3) * 11;
            arreglo += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="17" ry="9" fill="' + h + '"/>' +
                       '<circle cx="' + cx + '" cy="' + (cy - 5) + '" r="7" fill="' + c + '"/>';
          }
        } else if (e.arreglo === "alto") {
          arreglo += '<rect x="258" y="150" width="4" height="60" fill="#C9BCA9"/>' +
                     '<ellipse cx="260" cy="148" rx="34" ry="16" fill="' + h + '"/>' +
                     '<circle cx="246" cy="142" r="11" fill="' + c + '"/><circle cx="268" cy="138" r="13" fill="' + c + '"/>' +
                     '<circle cx="278" cy="150" r="9" fill="' + c + '"/>';
        } else if (e.arreglo === "colgante") {
          arreglo += '<path d="M150 40 L370 40" stroke="#C9BCA9" stroke-width="2"/>';
          for (var k = 0; k < 5; k++) {
            var hx = 170 + k * 45, hy = 60 + (k % 2 ? 26 : 10);
            arreglo += '<line x1="' + hx + '" y1="40" x2="' + hx + '" y2="' + hy + '" stroke="' + h + '" stroke-width="2"/>' +
                       '<circle cx="' + hx + '" cy="' + (hy + 10) + '" r="12" fill="' + c + '"/>';
          }
        } else {
          arreglo += '<ellipse cx="260" cy="206" rx="46" ry="20" fill="' + h + '"/>' +
                     '<circle cx="240" cy="200" r="13" fill="' + c + '"/>' +
                     '<circle cx="262" cy="195" r="15" fill="' + c + '"/>' +
                     '<circle cx="282" cy="203" r="12" fill="' + c + '"/>';
        }
        var gArreglo = $("#escenaArreglo");
        if (gArreglo) gArreglo.innerHTML = arreglo;
      }

      function actualizar() {
        var e = estado();
        salidaInvitados.textContent = e.invitados;
        $("#conteoMesas").textContent = e.mesas + (e.mesas === 1 ? " mesa" : " mesas") +
          " de " + cat.invitadosPorMesa + " invitados";
        var total = calcular(e);
        var rango = pintarTabla(e, total);
        $("#lecturaEnVivo").textContent = lectura(e);
        pintarEscena(e);

        DH.propuesta = {
          resumen: lectura(e),
          rango: pesos(rango.bajo) + " – " + pesos(rango.alto),
          evento: cat.eventos[e.evento].nombre,
          invitados: e.invitados,
          servicio: "eventos"
        };
      }

      form.addEventListener("input", actualizar);
      form.addEventListener("change", actualizar);
      actualizar();

      $("#btnSolicitarPropuesta").addEventListener("click", function () {
        guardar("dh-propuesta", DH.propuesta);
      });

      $("#btnWhatsapp").addEventListener("click", function () {
        copiarTexto("Hola Demin House, diseñé esta mesa en su cotizador:\n" +
          DH.propuesta.resumen + "\nEstimación de ejemplo: " + DH.propuesta.rango);
      });
    });
  }

  /* ======================================================================
     8. SOLICITUD — dos pasos, validación y resumen
     ====================================================================== */
  function activarSolicitud() {
    var form1 = $("#formPaso1");
    if (!form1) return;

    var paso1 = $("#paso1"), paso2 = $("#paso2"), form2 = $("#formPaso2");
    var servicios = { eventos: "Diseño de eventos", comercial: "Ambientación comercial", renta: "Renta de vajilla y mobiliario" };

    /* Si llega desde Servicios o desde el cotizador, el servicio ya viene elegido. */
    var propuesta = leer("dh-propuesta");
    var servicioUrl = parametro("servicio");
    if (servicioUrl && servicios[servicioUrl]) $("#servicio").value = servicioUrl;
    if (propuesta) {
      if (!servicioUrl) $("#servicio").value = propuesta.servicio || "eventos";
      $("#resumenMesa").hidden = false;
      $("#resMesaTexto").textContent = propuesta.resumen + " · " + propuesta.rango;
      if (propuesta.invitados) $("#invitados").value = propuesta.invitados;
    }

    form1.addEventListener("submit", function (evento) {
      evento.preventDefault();
      form1.classList.add("was-validated");
      if (!form1.checkValidity()) {
        var primero = form1.querySelector(":invalid");
        if (primero) primero.focus();
        return;
      }

      $("#resNombre").textContent = $("#nombre").value;
      $("#resTelefono").textContent = $("#telefono").value;
      $("#resCorreo").textContent = $("#correo").value;
      $("#resServicio").textContent = servicios[$("#servicio").value];
      $("#servicioElegido").textContent = servicios[$("#servicio").value];

      paso1.hidden = true;
      paso2.hidden = false;
      window.scrollTo(0, 0);
      var primerCampo = $("#fecha");
      if (primerCampo) primerCampo.focus();
    });

    $("#btnEditar").addEventListener("click", function () {
      paso2.hidden = true;
      paso1.hidden = false;
      window.scrollTo(0, 0);
    });

    form2.addEventListener("submit", function (evento) {
      evento.preventDefault();
      form2.classList.add("was-validated");
      var alerta = $("#alertaError");
      if (!form2.checkValidity()) {
        alerta.hidden = false;
        var primero = form2.querySelector(":invalid");
        if (primero) primero.focus();
        return;
      }
      alerta.hidden = true;

      var solicitud = {
        nombre: $("#nombre").value,
        correo: $("#correo").value,
        telefono: $("#telefono").value,
        servicio: servicios[$("#servicio").value],
        fecha: $("#fecha").value,
        invitados: $("#invitados").value,
        ubicacion: $("#ubicacion").value,
        concepto: $("#concepto").value,
        presupuesto: $("#presupuesto").value,
        referencia: "DH—" + new Date().getFullYear() + "—" +
          String(Math.floor(Math.random() * 900) + 100),
        propuesta: propuesta ? propuesta.resumen : null
      };
      guardar("dh-solicitud", solicitud);
      DH.enviarSolicitud(solicitud, function () {
        window.location.href = "confirmacion.html";
      });
    });
  }

  /**
   * Envío de la solicitud. Hoy no hay backend: guarda y sigue.
   * La forma de la función ya es la definitiva para la siguiente etapa.
   */
  DH.enviarSolicitud = function (solicitud, alTerminar) {
    // --- Con la API de la siguiente etapa: --------------------------------
    // fetch("https://api.deminhouse.mx/solicitudes", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(solicitud)
    // }).then(function () { alTerminar(); })
    //   .catch(function () { alTerminar(); });
    // ----------------------------------------------------------------------
    alTerminar();
  };

  /* ======================================================================
     9. CONFIRMACIÓN — correo, vista enviada y WhatsApp
     ====================================================================== */
  function activarConfirmacion() {
    var vistaCorreo = $("#vistaCorreo");
    if (!vistaCorreo) return;

    var s = leer("dh-solicitud") || {
      nombre: "Demo", correo: "tu@correo.com", servicio: "Diseño de eventos",
      referencia: "DH—2026—024"
    };
    var primerNombre = String(s.nombre || "Demo").split(" ")[0];

    $("#correoNombre").textContent = primerNombre;
    $("#correoServicio").textContent = s.servicio;
    $("#correoServicio2").textContent = s.servicio;
    $("#correoReferencia").textContent = s.referencia;
    $("#enviadaCorreo").textContent = s.correo;
    $("#enviadaReferencia").textContent = s.referencia;

    $("#btnContinuarSitio").addEventListener("click", function () {
      vistaCorreo.hidden = true;
      $("#vistaEnviada").hidden = false;
      document.body.classList.remove("dh-body-arena");
      window.scrollTo(0, 0);
    });

    $("#btnWhatsappConfirmacion").addEventListener("click", function () {
      var texto = "Hola Demin House, acabo de enviar una solicitud.\n" +
        "Referencia: " + s.referencia + "\nNombre: " + s.nombre + "\nServicio: " + s.servicio +
        (s.fecha ? "\nFecha: " + s.fecha : "") +
        (s.invitados ? "\nInvitados: " + s.invitados : "") +
        (s.propuesta ? "\nMesa diseñada: " + s.propuesta : "");
      if (copiarTexto(texto)) $("#avisoCopiado").hidden = false;
    });
  }

  /* ======================================================================
     10. ARRANQUE
     ====================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    activarRevelados();
    activarPortafolio();
    activarVajilla();
    activarProyecto();
    activarCotizador();
    activarSolicitud();
    activarConfirmacion();
  });
})();

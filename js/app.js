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
      intima:      { nombre: "Celebración íntima",    base: 8000,  mult: 0.80, mesa: "redonda" },
      restaurante: { nombre: "Restaurante",            base: 0, mult: 1, mesa: "bistro", recurrente: true, mensual: 19800 },
      bar:         { nombre: "Bar o cafetería",        base: 0, mult: 1, mesa: "barra",  recurrente: true, mensual: 8500 }
    },
    arreglos: {
      bajo:     { nombre: "Centro bajo",            precio: 950,   porMesa: true },
      alto:     { nombre: "Alto con candelabro",    precio: 2400,  porMesa: true },
      camino:   { nombre: "Camino floral",          precio: 3600,  porMesa: true },
      colgante: { nombre: "Instalación colgante",   precio: 26000, porMesa: false },
      ninguno:  { nombre: "Sin arreglo floral",     precio: 0,     porMesa: true }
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

  /* Bloques que entran con desenfoque, además de los marcados en el HTML.
     Se salta el hero (se ve al cargar) y lo que ya esté dentro de otro bloque
     revelado, para que nada se desenfoque dos veces. */
  function marcarRevelados() {
    var candidatos = ".dh-seccion .row, .dh-oscuro .dh-contenedor, .dh-destacado-foto, " +
      ".dh-correo-hoja, .dh-tarjeta-paso2, .dh-footer .row";
    $$(candidatos).forEach(function (el) {
      if (el.closest(".dh-hero")) return;
      if (el.classList.contains("dh-revelar")) return;
      if (el.parentElement && el.parentElement.closest(".dh-revelar")) return;
      if (el.querySelector(".dh-revelar")) return;
      el.classList.add("dh-revelar");
    });
  }

  function activarRevelados() {
    if (!puedeAnimar) return;
    marcarRevelados();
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

      /* Si vienes de Servicios, el cotizador abre ya en ese servicio. */
      var SERVICIOS = {
        eventos:   { evento: "boda",        nota: "Vienes de «Diseño y montaje de mesas». Cambia el tipo de evento si es otra ocasión." },
        comercial: { evento: "restaurante", nota: "Vienes de «Ambientación comercial»: la estimación es un plan mensual con cambio semanal." },
        renta:     { evento: "boda", arreglo: "ninguno", nota: "Vienes de «Renta de vajilla y mobiliario»: la estimación cuenta solo las piezas, sin diseño floral." }
      };
      var deServicio = SERVICIOS[parametro("servicio")];
      if (deServicio) {
        var radioEvento = form.querySelector('input[name="evento"][value="' + deServicio.evento + '"]');
        if (radioEvento) radioEvento.checked = true;
        if (deServicio.arreglo) {
          var radioArreglo = form.querySelector('input[name="arreglo"][value="' + deServicio.arreglo + '"]');
          if (radioArreglo) radioArreglo.checked = true;
        }
        var nota = $("#notaServicio");
        if (nota) { nota.textContent = deServicio.nota; nota.hidden = false; }
      }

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
        var follajes = (e.eucalipto ? 1 : 0) + (e.helecho ? 1 : 0) + (e.olivo ? 1 : 0);

        /* Restaurante y bar se cotizan como plan recurrente: cuota mensual más
           el arreglo por mesa. No llevan vajilla, porque el local pone la suya. */
        if (ev.recurrente) {
          var mensual = ev.mensual + ar.precio * fl.mult * e.mesas;
          if (e.velas) mensual += cat.extras.velas * e.mesas;
          mensual += cat.extras.follaje * follajes * e.mesas;
          return mensual;
        }

        var total = ev.base * ev.mult;
        total += ar.porMesa ? ar.precio * fl.mult * e.mesas : ar.precio * fl.mult;
        total += va.porCubierto * e.invitados;
        if (e.velas) total += cat.extras.velas * e.mesas;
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

        var filas = [[ev.recurrente ? "Espacio" : "Evento", ev.nombre]];
        if (ev.recurrente) {
          filas.push(["Plan", "Cambio semanal, mantenimiento incluido"]);
          filas.push(["Mesas del local", e.mesas + (e.mesas === 1 ? " mesa" : " mesas")]);
        } else {
          filas.push(["Invitados", e.invitados + " · " + e.mesas + (e.mesas === 1 ? " mesa" : " mesas")]);
        }
        filas.push(["Arreglo", ar.nombre]);
        if (e.arreglo !== "ninguno") filas.push(["Flor principal", cat.flores[e.flor].nombre]);
        filas.push(["Paleta", cat.paletas[e.paleta].nombre]);
        if (!ev.recurrente) filas.push(["Vajilla y textiles", cat.vajillas[e.vajilla].nombre]);
        filas.push(["Follaje", follajes.length ? follajes.join(" · ") : "Sin follaje adicional"]);
        filas.push(["Velas altas", e.velas ? "Sí" : "No"]);
        if (ev.backdrop) filas.push(["Backdrop floral", "Incluido"]);
        if (e.temporadaAlta && !ev.recurrente) filas.push(["Temporada alta", "Sí (+25%)"]);

        $("#tablaResumen").innerHTML = filas.map(function (f) {
          return "<tr><th scope=\"row\">" + f[0] + "</th><td>" + f[1] + "</td></tr>";
        }).join("");

        var bajo = Math.round(total * 0.88 / 100) * 100;
        var alto = Math.round(total * 1.12 / 100) * 100;
        var sufijo = ev.recurrente ? " al mes" : "";
        $("#rangoEstimado").textContent = pesos(bajo) + " – " + pesos(alto) + sufijo;
        $("#etiquetaEstimacion").textContent = ev.recurrente ? "Estimación mensual" : "Estimación";
        return { bajo: bajo, alto: alto, texto: pesos(bajo) + " – " + pesos(alto) + sufijo };
      }

      function lectura(e) {
        var ev = cat.eventos[e.evento];
        var partes = [ev.nombre];
        partes.push(ev.recurrente ? e.mesas + " mesas · cambio semanal" : e.invitados + " invitados");
        partes.push(cat.arreglos[e.arreglo].nombre);
        if (e.arreglo !== "ninguno") partes.push(cat.flores[e.flor].nombre);
        partes.push("Paleta " + cat.paletas[e.paleta].nombre.toLowerCase());
        return partes.join(" · ");
      }

      /* --- Escena isométrica --------------------------------------------
         Proyección isométrica de verdad: cada pieza se coloca en coordenadas
         de la mesa (x a lo largo, y a lo ancho) y se proyecta a la pantalla.
         Así los platos caen sobre el perímetro real y el camino floral sigue
         el eje de la mesa. Se pinta de atrás hacia adelante. --------------- */
      var ISO = { cx: 260, cy: 164, kx: 0.866, ky: 0.5 };
      var ANGULO = 30;   // la dirección del eje largo en pantalla

      function iso(x, y) {
        return [ISO.cx + (x - y) * ISO.kx, ISO.cy + (x + y) * ISO.ky];
      }
      function pol(lista) {
        return lista.map(function (q) { return q[0].toFixed(1) + "," + q[1].toFixed(1); }).join(" ");
      }

      var MESAS = {
        imperial: { forma: "rect", largo: 215, ancho: 88, alto: 15 },
        redonda:  { forma: "circ", radio: 95, alto: 15 },
        bistro:   { forma: "circ", radio: 58, alto: 14 },
        barra:    { forma: "rect", largo: 245, ancho: 46, alto: 30 }
      };

      /** Posiciones de los comensales sobre el perímetro de la mesa. */
      function lugares(mesa, cuantos) {
        var lista = [], i;
        if (mesa.forma === "circ") {
          for (i = 0; i < cuantos; i++) {
            var a = (i / cuantos) * Math.PI * 2;
            lista.push({ x: Math.cos(a), y: Math.sin(a), r: mesa.radio });
          }
        } else {
          var porLado = Math.ceil(cuantos / 2), n = 0;
          for (var lado = -1; lado <= 1; lado += 2) {
            for (i = 0; i < porLado && n < cuantos; i++, n++) {
              var t = (i + 0.5) / porLado;                       // 0..1 a lo largo
              var x = (-mesa.largo / 2 + 14) + t * (mesa.largo - 28);
              lista.push({ x: x, y: lado, recto: true, ancho: mesa.ancho });
            }
          }
        }
        return lista;
      }

      function pintarEscena(e) {
        var paleta = cat.paletas[e.paleta];
        var mesa = MESAS[cat.eventos[e.evento].mesa] || MESAS.imperial;
        var flor = paleta.flor, hoja = paleta.hoja;
        var MADERA = "#D9CDBC", CANTO = "#BFB09B", SILLA = "#C4B6A2";

        /* ---------- tablero ---------- */
        var tablero = "", sombra = "";
        if (mesa.forma === "rect") {
          var A = iso(-mesa.largo / 2, -mesa.ancho / 2), B = iso(mesa.largo / 2, -mesa.ancho / 2);
          var C = iso(mesa.largo / 2, mesa.ancho / 2), D = iso(-mesa.largo / 2, mesa.ancho / 2);
          var h = mesa.alto;
          tablero =
            '<polygon points="' + pol([D, C, [C[0], C[1] + h], [D[0], D[1] + h]]) + '" fill="' + CANTO + '"/>' +
            '<polygon points="' + pol([C, B, [B[0], B[1] + h], [C[0], C[1] + h]]) + '" fill="#B3A28C"/>' +
            '<polygon points="' + pol([A, B, C, D]) + '" fill="' + MADERA + '"/>';
          sombra = '<ellipse cx="' + ((A[0] + C[0]) / 2).toFixed(1) + '" cy="' + (C[1] + h + 6).toFixed(1) +
                   '" rx="' + ((B[0] - D[0]) / 2 - 6).toFixed(1) + '" ry="16" fill="#E0D4C4" opacity=".55"/>';
        } else {
          var borde = [], bajo = [], k;
          for (k = 0; k <= 48; k++) {
            var ang = (k / 48) * Math.PI * 2;
            var q = iso(Math.cos(ang) * mesa.radio, Math.sin(ang) * mesa.radio);
            borde.push(q);
            bajo.push([q[0], q[1] + mesa.alto]);
          }
          tablero =
            '<polygon points="' + pol(borde.concat(bajo.slice().reverse())) + '" fill="' + CANTO + '"/>' +
            '<polygon points="' + pol(borde) + '" fill="' + MADERA + '"/>';
          sombra = '<ellipse cx="' + ISO.cx + '" cy="' + (ISO.cy + mesa.radio * 0.707 + mesa.alto + 6).toFixed(1) +
                   '" rx="' + (mesa.radio * 1.3).toFixed(1) + '" ry="16" fill="#E0D4C4" opacity=".55"/>';
        }

        /* ---------- comensales: silla, plato, copa ---------- */
        var cuantos = Math.max(2, Math.min(e.invitados, mesa.forma === "circ" ? 12 : 16));
        var piezas = [];
        lugares(mesa, cuantos).forEach(function (lugar) {
          var px, py, sx, sy;
          if (lugar.recto) {
            var dentro = lugar.y * (lugar.ancho / 2 - 13);
            var fuera = lugar.y * (lugar.ancho / 2 + 13);
            px = iso(lugar.x, dentro); sx = iso(lugar.x, fuera);
          } else {
            px = iso(lugar.x * (lugar.r - 17), lugar.y * (lugar.r - 17));
            sx = iso(lugar.x * (lugar.r + 14), lugar.y * (lugar.r + 14));
          }
          py = px[1]; sy = sx[1];
          /* respaldo detrás y asiento al frente: la silla se apoya en la mesa */
          piezas.push({ y: sy - 2, svg:
            '<rect x="' + (sx[0] - 7).toFixed(1) + '" y="' + (sy - 19).toFixed(1) +
            '" width="14" height="17" rx="1.5" fill="' + SILLA + '"/>' +
            '<ellipse cx="' + sx[0].toFixed(1) + '" cy="' + (sy - 1).toFixed(1) + '" rx="9" ry="4.5" fill="#CFC2AE"/>' });
          piezas.push({ y: py, svg:
            '<ellipse cx="' + px[0].toFixed(1) + '" cy="' + py.toFixed(1) + '" rx="12" ry="6.5" fill="#FAF7F2" stroke="#D5C9B6"/>' +
            '<ellipse cx="' + px[0].toFixed(1) + '" cy="' + py.toFixed(1) + '" rx="6" ry="3.2" fill="#F2EADF"/>' +
            '<ellipse cx="' + (px[0] + 15).toFixed(1) + '" cy="' + (py - 4).toFixed(1) + '" rx="3.4" ry="4.6" fill="#EDE6DA" opacity=".95"/>' });
        });

        /* ---------- arreglo floral ---------- */
        function ramo(cx, cy, escala, conHoja) {
          var g = "";
          if (conHoja !== false) {
            g += '<ellipse cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" rx="' + (26 * escala).toFixed(1) +
                 '" ry="' + (11 * escala).toFixed(1) + '" fill="' + hoja + '" transform="rotate(' + ANGULO + ' ' +
                 cx.toFixed(1) + ' ' + cy.toFixed(1) + ')"/>';
          }
          var puntos = [[-11, -3, 7], [0, -7, 8.5], [11, -2, 6.5], [-4, 2, 5.5], [6, 3, 5]];
          puntos.forEach(function (d) {
            g += '<circle cx="' + (cx + d[0] * escala).toFixed(1) + '" cy="' + (cy + d[1] * escala).toFixed(1) +
                 '" r="' + (d[2] * escala).toFixed(1) + '" fill="' + flor + '"/>';
          });
          return g;
        }

        if (e.arreglo === "camino") {
          /* camino continuo siguiendo el eje largo de la mesa */
          var largo = mesa.forma === "rect" ? mesa.largo - 50 : mesa.radio * 1.2;
          var pasos = Math.max(6, Math.round(largo / 18));
          for (var i = 0; i <= pasos; i++) {
            var tx = -largo / 2 + (largo * i) / pasos;
            var q = iso(tx, (i % 2 ? 4 : -4));
            piezas.push({ y: q[1], svg:
              '<ellipse cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" rx="17" ry="8" fill="' + hoja +
              '" transform="rotate(' + ANGULO + ' ' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + ')"/>' +
              '<circle cx="' + (q[0] + (i % 3 - 1) * 5).toFixed(1) + '" cy="' + (q[1] - 5).toFixed(1) +
              '" r="' + (i % 2 ? 6.5 : 5).toFixed(1) + '" fill="' + flor + '"/>' });
          }
        } else if (e.arreglo === "alto") {
          var base = iso(0, 0);
          piezas.push({ y: base[1] + 1, svg:
            '<ellipse cx="' + base[0].toFixed(1) + '" cy="' + base[1].toFixed(1) + '" rx="20" ry="9" fill="#CFC2AE"/>' +
            '<rect x="' + (base[0] - 3).toFixed(1) + '" y="' + (base[1] - 62).toFixed(1) + '" width="6" height="62" fill="#C6B6A0"/>' +
            '<ellipse cx="' + base[0].toFixed(1) + '" cy="' + (base[1] - 62).toFixed(1) + '" rx="16" ry="7" fill="#C6B6A0"/>' +
            ramo(base[0], base[1] - 72, 1.25) });
        } else if (e.arreglo === "colgante") {
          var techo = ISO.cy - 118;
          var col = '<path d="M' + (ISO.cx - 120) + ' ' + techo + ' L' + (ISO.cx + 120) + ' ' + techo +
                    '" stroke="#C6B6A0" stroke-width="3"/>';
          for (var j = 0; j < 6; j++) {
            var hx = ISO.cx - 100 + j * 40, hy = techo + 16 + (j % 2 ? 30 : 12);
            col += '<line x1="' + hx + '" y1="' + techo + '" x2="' + hx + '" y2="' + hy + '" stroke="' + hoja + '" stroke-width="2.5"/>' +
                   '<circle cx="' + hx + '" cy="' + (hy + 9) + '" r="9" fill="' + flor + '"/>' +
                   '<ellipse cx="' + hx + '" cy="' + (hy + 2) + '" rx="12" ry="5" fill="' + hoja + '"/>';
          }
          piezas.push({ y: techo, svg: col });
        } else if (e.arreglo !== "ninguno") {
          var c0 = iso(0, 0);
          piezas.push({ y: c0[1], svg: ramo(c0[0], c0[1] - 6, 1) });
        }

        /* ---------- velas ---------- */
        if (e.velas) {
          var cuantas = mesa.forma === "rect" ? 4 : 3;
          for (var v = 0; v < cuantas; v++) {
            var vt = mesa.forma === "rect"
              ? iso(-mesa.largo / 2 + 36 + v * ((mesa.largo - 72) / Math.max(1, cuantas - 1)), v % 2 ? 16 : -16)
              : iso(Math.cos(v / cuantas * 6.28) * mesa.radio * 0.45, Math.sin(v / cuantas * 6.28) * mesa.radio * 0.45);
            piezas.push({ y: vt[1], svg:
              '<rect x="' + (vt[0] - 1.6).toFixed(1) + '" y="' + (vt[1] - 44).toFixed(1) + '" width="3.2" height="44" fill="#F3EADC"/>' +
              '<ellipse cx="' + vt[0].toFixed(1) + '" cy="' + (vt[1] - 47).toFixed(1) + '" rx="2" ry="3.4" fill="#E8C98B"/>' });
          }
        }

        /* ---------- pintado de atrás hacia adelante ---------- */
        piezas.sort(function (a, b) { return a.y - b.y; });
        var svg = $("#escenaMesa").querySelector("svg");
        svg.innerHTML =
          '<g>' + sombra + '</g>' +
          '<g id="escenaMesaForma">' + tablero + '</g>' +
          '<g id="escenaPiezas">' + piezas.map(function (q) { return q.svg; }).join("") + '</g>' +
          '<g id="escenaArreglo"></g>';
      }

      function actualizar() {
        var e = estado();
        var ev = cat.eventos[e.evento];
        salidaInvitados.textContent = e.invitados;
        $("#conteoMesas").textContent = ev.recurrente
          ? e.mesas + (e.mesas === 1 ? " mesa" : " mesas") + " en el local"
          : e.mesas + (e.mesas === 1 ? " mesa" : " mesas") + " de " + cat.invitadosPorMesa + " invitados";
        var total = calcular(e);
        var rango = pintarTabla(e, total);
        $("#lecturaEnVivo").textContent = lectura(e);
        pintarEscena(e);

        /* El detalle completo viaja al formulario y al mensaje de WhatsApp. */
        var detalle = $$("#tablaResumen tr").map(function (fila) {
          return "• " + fila.cells[0].textContent + ": " + fila.cells[1].textContent;
        }).join("\n");

        DH.propuesta = {
          resumen: lectura(e),
          rango: rango.texto,
          detalle: detalle,
          evento: ev.nombre,
          invitados: e.invitados,
          servicio: ev.recurrente ? "comercial" : (e.arreglo === "ninguno" ? "renta" : "eventos")
        };
      }

      form.addEventListener("input", actualizar);
      form.addEventListener("change", actualizar);
      actualizar();

      $("#btnSolicitarPropuesta").addEventListener("click", function () {
        guardar("dh-propuesta", DH.propuesta);
      });

      $("#btnWhatsapp").addEventListener("click", function () {
        var texto = "Hola Demin House, diseñé esta mesa en su cotizador y quiero una propuesta.\n\n" +
          DH.propuesta.detalle + "\n\n" +
          "Estimación de ejemplo del sitio: " + DH.propuesta.rango + "\n" +
          "(Entiendo que la propuesta final la prepara su equipo.)";
        if (copiarTexto(texto)) {
          var aviso = $("#avisoCopiadoCotizador");
          if (aviso) aviso.hidden = false;
        }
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
        propuesta: propuesta ? propuesta.resumen : null,
        detalle: propuesta ? propuesta.detalle : null,
        rango: propuesta ? propuesta.rango : null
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
      var lineas = [
        "Hola Demin House, acabo de enviar una solicitud desde el sitio.",
        "",
        "Referencia: " + s.referencia,
        "Nombre: " + s.nombre,
        "Teléfono: " + s.telefono,
        "Correo: " + s.correo,
        "Servicio: " + s.servicio
      ];
      if (s.fecha) lineas.push("Fecha del evento: " + s.fecha);
      if (s.invitados) lineas.push("Invitados: " + s.invitados);
      if (s.ubicacion) lineas.push("Ubicación: " + s.ubicacion);
      if (s.concepto) lineas.push("Concepto: " + s.concepto);
      if (s.presupuesto) lineas.push("Presupuesto estimado: " + s.presupuesto);
      if (s.detalle) lineas.push("", "Mesa que diseñé en el cotizador:", s.detalle);
      if (s.rango) lineas.push("Estimación de ejemplo del sitio: " + s.rango);
      if (copiarTexto(lineas.join("\n"))) $("#avisoCopiado").hidden = false;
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

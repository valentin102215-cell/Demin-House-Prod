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

  /* El número al que lleva ese enlace corto. Hace falta aparte porque
     wa.link no admite mensaje precargado y wa.me sí: con el número se
     puede abrir el chat con el texto ya escrito, que es lo que convierte
     el botón en algo útil. Si el negocio cambia de número, wa.link se
     actualiza solo pero esta línea no: hay que tocarla aquí.
     Sale de seguir la redirección de wa.link/wv5t1o. */
  DH.whatsappNumero = "52115951225116";

  /**
   * Abre el chat del negocio con el mensaje ya escrito.
   * Si por lo que sea no hay número, se cae al enlace corto de siempre,
   * que al menos abre la conversación.
   */
  DH.enlaceWhatsapp = function (texto) {
    if (!DH.whatsappNumero) return DH.whatsapp;
    return "https://wa.me/" + DH.whatsappNumero + "?text=" + encodeURIComponent(texto || "");
  };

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
    /* «importada» es qué parte del costo de esa flor viene de fuera del
       país. Es lo único que el tipo de cambio del dólar mueve: la flor de
       temporada se corta aquí y no se entera, la peonía casi toda llega
       de Holanda. Ver docs/catalogo-y-precios.md. */
    flores: {
      temporada:  { nombre: "Flor de temporada", mult: 0.70, importada: 0.00 },
      rosa:       { nombre: "Rosa garden",       mult: 1.00, importada: 0.15 },
      peonia:     { nombre: "Peonía",            mult: 1.45, importada: 0.85 },
      lisianthus: { nombre: "Lisianthus",        mult: 1.10, importada: 0.45 },
      gypsophila: { nombre: "Gypsophila",        mult: 0.85, importada: 0.10 },
      seca:       { nombre: "Seca / pampas",     mult: 0.80, importada: 0.60 }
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
    invitadosPorMesa: 10,
    /* Dólar con el que se fijaron estos precios. El cotizador consulta el
       de hoy y ajusta la parte importada contra este valor. */
    cambioBase: 19.50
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

  /** Variantes del color de la flor, para que los pétalos tengan volumen. */
  function mezclar(hex, destino, cantidad) {
    var n = parseInt(hex.replace("#", ""), 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    r = Math.round(r + (destino - r) * cantidad);
    g = Math.round(g + (destino - g) * cantidad);
    b = Math.round(b + (destino - b) * cantidad);
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function oscurecer(hex, f) { return mezclar(hex, 0, 1 - f); }
  function aclarar(hex, f) { return mezclar(hex, 255, f); }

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
     3. SERVICIOS EXTERNOS — consultas en vivo con fetch
     ----------------------------------------------------------------------
     Dos servicios, los dos gratuitos y sin llave de acceso, para que el
     sitio siga abriendo con doble clic desde el ZIP:

       · Open-Meteo        clima de la fecha y el lugar del evento
                           (y su registro histórico para fechas lejanas)
       · open.er-api.com   tipo de cambio del dólar, que mueve el costo de
                           la flor importada

     Todas las consultas pasan por DH.api.pedir(): es el único lugar del
     sitio donde se llama a fetch(). Ahí viven el tiempo de espera, el
     try/catch, la revisión de la respuesta y la caché, de modo que cada
     pantalla solo se ocupa de pintar el resultado o el aviso de error.
     ====================================================================== */
  DH.api = {};

  /** Cuánto se espera antes de dar una consulta por perdida. */
  var ESPERA_MAXIMA = 8000;

  /** Cuánto vale una respuesta guardada antes de volver a preguntar. */
  var VIDA_CACHE = {
    clima:  30 * 60 * 1000,        /* media hora */
    lugar:  24 * 60 * 60 * 1000,   /* un día: las coordenadas no se mueven */
    cambio: 60 * 60 * 1000         /* una hora: el servicio cambia 1 vez al día */
  };

  /* Un texto para cada falla posible. Nadie se queda mirando una pantalla
     vacía sin saber qué pasó ni qué puede hacer. */
  DH.api.MENSAJES = {
    red:      "No pudimos conectarnos. Revisa tu conexión a internet e inténtalo de nuevo.",
    espera:   "El servicio tardó demasiado en responder. Inténtalo de nuevo en un momento.",
    servidor: "El servicio de consulta no está disponible ahora. Vuelve a intentarlo más tarde.",
    formato:  "El servicio respondió algo que no pudimos leer. Inténtalo de nuevo.",
    sinLugar: "No encontramos ese lugar. Prueba con la ciudad o la alcaldía, por ejemplo «Coyoacán» o «Guadalajara».",
    pasado:   "Esa fecha ya pasó. Elige una fecha futura para ver el clima previsto.",
    cambio:   "No pudimos consultar el tipo de cambio de hoy. La estimación usa el último valor conocido."
  };

  /* ---------------------------------------------------------------------
     Caché. En memoria para la página que está abierta y en sessionStorage
     para que al pasar de una página a otra no se vuelva a preguntar.
     --------------------------------------------------------------------- */
  var cacheMemoria = {};

  function deCache(clave, vida) {
    var sobre = cacheMemoria[clave] || leer(clave);
    if (!sobre || !sobre.cuando) return null;
    if (Date.now() - sobre.cuando > vida) return null;
    cacheMemoria[clave] = sobre;
    return sobre.datos;
  }

  function aCache(clave, datos) {
    var sobre = { cuando: Date.now(), datos: datos };
    cacheMemoria[clave] = sobre;
    guardar(clave, sobre);
  }

  /**
   * Única puerta del sitio hacia internet.
   *
   * @param {Object}   pet       { url, clave, vida }. clave y vida son de la caché;
   *                             sin clave, la consulta no se guarda.
   * @param {Function} alListo   recibe (datos, veniaDeCache)
   * @param {Function} alFallar  recibe (mensaje, motivo) para poder avisar en pantalla
   */
  DH.api.pedir = function (pet, alListo, alFallar) {
    var fallar = alFallar || function () {};

    /* 1. Si ya lo preguntamos hace poco, no se vuelve a preguntar. */
    if (pet.clave) {
      var previo = deCache(pet.clave, pet.vida || VIDA_CACHE.clima);
      if (previo) { alListo(previo, true); return; }
    }

    /* 2. Sin conexión no hay nada que intentar: se avisa de inmediato. */
    if ("onLine" in window.navigator && window.navigator.onLine === false) {
      fallar(DH.api.MENSAJES.red, "red");
      return;
    }

    /* 3. En un navegador sin fetch el sitio sigue funcionando sin esto. */
    if (typeof window.fetch !== "function") {
      fallar(DH.api.MENSAJES.red, "red");
      return;
    }

    /* 4. Tiempo de espera: una consulta que no vuelve se corta sola. */
    var corta = null, reloj = null;
    try {
      if (typeof window.AbortController === "function") {
        corta = new window.AbortController();
        reloj = window.setTimeout(function () { corta.abort(); }, ESPERA_MAXIMA);
      }
    } catch (e) { corta = null; }

    window.fetch(pet.url, corta ? { signal: corta.signal } : {})
      .then(function (respuesta) {
        if (reloj) { window.clearTimeout(reloj); reloj = null; }

        /* 5. El servicio contestó, pero con un error: 404, 429, 500... */
        if (!respuesta.ok) {
          var falla = new Error("http " + respuesta.status);
          falla.motivo = "servidor";
          throw falla;
        }

        /* 6. Contestó bien, pero lo que mandó no es JSON legible. */
        return respuesta.json().catch(function () {
          var mala = new Error("json ilegible");
          mala.motivo = "formato";
          throw mala;
        });
      })
      .then(function (datos) {
        if (pet.clave) aCache(pet.clave, datos);
        alListo(datos, false);
      })
      .catch(function (error) {
        if (reloj) { window.clearTimeout(reloj); reloj = null; }
        var motivo = error && error.motivo;
        if (!motivo) motivo = (error && error.name === "AbortError") ? "espera" : "red";
        fallar(DH.api.MENSAJES[motivo] || DH.api.MENSAJES.red, motivo);
      });
  };

  /* ---------------------------------------------------------------------
     3.1 De texto a coordenadas
     La persona escribe "Jardín San Ángel, CDMX" y el servicio del clima
     necesita latitud y longitud. Se prueban varias formas del texto, de la
     más completa a la más simple, porque el nombre del salón no está en
     ningún mapa pero el de la ciudad sí.
     --------------------------------------------------------------------- */
  var SINONIMOS = {
    "cdmx": "Ciudad de México", "df": "Ciudad de México", "d.f.": "Ciudad de México",
    "mexico df": "Ciudad de México", "méxico df": "Ciudad de México",
    "edomex": "Toluca", "estado de mexico": "Toluca", "estado de méxico": "Toluca",
    "gdl": "Guadalajara", "mty": "Monterrey",
    "qro": "Santiago de Querétaro", "querétaro": "Santiago de Querétaro",
    "queretaro": "Santiago de Querétaro",
    "sma": "San Miguel de Allende", "pv": "Puerto Vallarta"
  };

  /** Quita el tipo de lugar ("Jardín", "Hacienda") y deja el nombre propio. */
  function limpiarLugar(texto) {
    return String(texto || "")
      .replace(/^\s*(jard[ií]n|hacienda|sal[óo]n|quinta|terraza|casa|club|hotel|rancho|viñedo|finca|parque|centro)\s+(de\s+)?/i, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function candidatosDeLugar(texto) {
    var lista = [];
    function sumar(valor) {
      var v = limpiarLugar(valor);
      var sin = SINONIMOS[v.toLowerCase()];
      if (sin) v = sin;
      if (v.length >= 3 && lista.indexOf(v) === -1) lista.push(v);
    }
    var base = String(texto || "").trim();
    if (base.indexOf(",") > -1) {
      var partes = base.split(",");
      /* La ciudad casi siempre va al final: "Jardín San Ángel, CDMX". */
      sumar(partes[partes.length - 1]);
      sumar(partes[0]);
    }
    sumar(base);
    return lista;
  }

  /**
   * Busca un lugar en México y devuelve sus coordenadas.
   * Entrega también el estado, porque hay varios Coyoacán en el país y la
   * pantalla tiene que poder mostrar cuál se usó.
   */
  DH.api.lugar = function (texto, alListo, alFallar) {
    var fallar = alFallar || function () {};
    var candidatos = candidatosDeLugar(texto);
    if (!candidatos.length) { fallar(DH.api.MENSAJES.sinLugar, "sinLugar"); return; }

    (function intentar(i) {
      if (i >= candidatos.length) { fallar(DH.api.MENSAJES.sinLugar, "sinLugar"); return; }
      var busca = candidatos[i];

      DH.api.pedir({
        url: "https://geocoding-api.open-meteo.com/v1/search?name=" +
             encodeURIComponent(busca) + "&count=20&language=es&countryCode=MX",
        clave: "dh-lugar-" + busca.toLowerCase(),
        vida: VIDA_CACHE.lugar
      }, function (datos) {
        var encontrados = (datos && datos.results) || [];
        /* Sin resultados no es un error del servicio: se prueba la
           siguiente forma del texto antes de darse por vencido. */
        if (!encontrados.length) { intentar(i + 1); return; }

        /* El servicio devuelve los homónimos en orden propio, y a veces el
           primero es un pueblo de ocho habitantes. Gana el más poblado:
           quien escribe "Coyoacán" se refiere al de la Ciudad de México,
           no al de Tabasco. */
        encontrados = encontrados.slice().sort(function (a, b) {
          return (b.population || 0) - (a.population || 0);
        });

        var r = encontrados[0];
        alListo({
          nombre: r.name,
          estado: r.admin1 || "México",
          lat: r.latitude,
          lon: r.longitude,
          buscado: busca,
          otros: encontrados.slice(1, 3).filter(function (o) {
            return (o.population || 0) >= 5000;
          }).map(function (o) {
            return o.name + (o.admin1 ? ", " + o.admin1 : "");
          })
        });
      }, function (mensaje, motivo) {
        /* Un fallo de red sí se reporta: no tiene sentido reintentar. */
        fallar(mensaje, motivo);
      });
    })(0);
  };

  /* ---------------------------------------------------------------------
     3.2 Clima de la fecha del evento
     Hasta 16 días existe pronóstico de verdad. Más allá no existe, así que
     se consulta el registro de esa misma fecha el año pasado y se devuelve
     marcado como tendencia, para que la pantalla no lo presente como un
     pronóstico que nadie puede dar.
     --------------------------------------------------------------------- */
  function soloFecha(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  /** Días entre hoy y una fecha "AAAA-MM-DD", sin que la zona horaria estorbe. */
  function diasDesdeHoy(iso) {
    var p = String(iso || "").split("-");
    if (p.length !== 3) return null;
    var objetivo = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    if (isNaN(objetivo.getTime())) return null;
    return Math.round((objetivo - soloFecha(new Date())) / 86400000);
  }

  function iso(d) {
    var m = d.getMonth() + 1, dia = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" + m : m) + "-" + (dia < 10 ? "0" + dia : dia);
  }

  DH.api.clima = function (lat, lon, fecha, alListo, alFallar) {
    var fallar = alFallar || function () {};
    var dias = diasDesdeHoy(fecha);

    if (dias === null) { fallar(DH.api.MENSAJES.formato, "formato"); return; }
    if (dias < 0) { fallar(DH.api.MENSAJES.pasado, "pasado"); return; }

    var coord = "latitude=" + lat.toFixed(3) + "&longitude=" + lon.toFixed(3);
    var zona = "&timezone=America%2FMexico_City";

    /* --- Caso A: dentro de los próximos 16 días. Pronóstico real. ------ */
    if (dias <= 15) {
      DH.api.pedir({
        url: "https://api.open-meteo.com/v1/forecast?" + coord +
             "&daily=precipitation_probability_max,temperature_2m_max,temperature_2m_min,wind_speed_10m_max" +
             zona + "&forecast_days=16",
        clave: "dh-clima-" + lat.toFixed(2) + "," + lon.toFixed(2),
        vida: VIDA_CACHE.clima
      }, function (datos) {
        var d = datos && datos.daily;
        if (!d || !d.time || !d.time.length) { fallar(DH.api.MENSAJES.formato, "formato"); return; }

        var i = d.time.indexOf(fecha);
        if (i === -1) { fallar(DH.api.MENSAJES.formato, "formato"); return; }

        alListo({
          tipo: "pronostico",
          fecha: fecha,
          dias: dias,
          lluvia: d.precipitation_probability_max[i],
          maxC: d.temperature_2m_max[i],
          minC: d.temperature_2m_min[i],
          viento: d.wind_speed_10m_max[i]
        });
      }, fallar);
      return;
    }

    /* --- Caso B: más allá de 16 días. Tendencia del año pasado. -------- */
    var p = String(fecha).split("-");
    var mismoDiaAnioPasado = new Date(Number(p[0]) - 1, Number(p[1]) - 1, Number(p[2]));
    var desde = new Date(mismoDiaAnioPasado.getTime() - 3 * 86400000);
    var hasta = new Date(mismoDiaAnioPasado.getTime() + 3 * 86400000);

    DH.api.pedir({
      url: "https://archive-api.open-meteo.com/v1/archive?" + coord +
           "&start_date=" + iso(desde) + "&end_date=" + iso(hasta) +
           "&daily=precipitation_sum,temperature_2m_max,temperature_2m_min,wind_speed_10m_max" + zona,
      clave: "dh-tendencia-" + lat.toFixed(2) + "," + lon.toFixed(2) + "-" + p[1] + p[2],
      vida: VIDA_CACHE.lugar
    }, function (datos) {
      var d = datos && datos.daily;
      if (!d || !d.time || !d.time.length) { fallar(DH.api.MENSAJES.formato, "formato"); return; }

      /* Se procesan los días crudos: cuántos llovió, y los promedios. */
      var validos = 0, conLluvia = 0, sumaMax = 0, sumaMin = 0, maxViento = 0;
      for (var i = 0; i < d.time.length; i++) {
        if (d.temperature_2m_max[i] === null) continue;
        validos++;
        if (d.precipitation_sum[i] > 0.2) conLluvia++;
        sumaMax += d.temperature_2m_max[i];
        sumaMin += d.temperature_2m_min[i];
        if (d.wind_speed_10m_max[i] > maxViento) maxViento = d.wind_speed_10m_max[i];
      }
      if (!validos) { fallar(DH.api.MENSAJES.formato, "formato"); return; }

      alListo({
        tipo: "tendencia",
        fecha: fecha,
        dias: dias,
        anio: Number(p[0]) - 1,
        diasMedidos: validos,
        diasConLluvia: conLluvia,
        lluvia: Math.round((conLluvia / validos) * 100),
        maxC: sumaMax / validos,
        minC: sumaMin / validos,
        viento: maxViento
      });
    }, fallar);
  };

  /**
   * Convierte la lectura del clima en recomendaciones de montaje.
   * Esto es lo que hace útil el dato: no se muestra un número suelto, se
   * dice qué conviene hacer con la mesa ese día.
   */
  DH.api.consejoClima = function (c) {
    var consejos = [];
    if (c.lluvia >= 55) {
      consejos.push("Alta probabilidad de lluvia: conviene montaje techado o carpa, y un plan B para los arreglos altos.");
    } else if (c.lluvia >= 25) {
      consejos.push("Hay probabilidad de lluvia: vale dejar una carpa de respaldo prevista en el contrato.");
    }
    if (c.maxC >= 28) {
      consejos.push("Calor de " + Math.round(c.maxC) + " °C: recomendamos flor resistente —clavel, crisantemo, follaje— y evitar peonía expuesta al sol.");
    } else if (c.maxC <= 15) {
      consejos.push("Día fresco, alrededor de " + Math.round(c.maxC) + " °C: las velas altas y los textiles de lino crudo ayudan a la sensación de calidez.");
    }
    if (c.viento >= 25) {
      consejos.push("Viento de hasta " + Math.round(c.viento) + " km/h: velas con bombilla de cristal y centros bajos, para que nada se vuelque.");
    }
    if (!consejos.length) {
      consejos.push("Condiciones favorables para montaje al aire libre: se puede plantear mesa descubierta y velas sin bombilla.");
    }
    return consejos;
  };

  /* ---------------------------------------------------------------------
     3.3 Tipo de cambio del dólar
     Buena parte de la flor premium es importada, así que su costo sigue al
     dólar. Los precios del catálogo se fijaron con el dólar en
     DH.catalogo.cambioBase; aquí se consulta el de hoy y se ajusta solo la
     parte importada de cada flor.
     --------------------------------------------------------------------- */
  DH.api.tipoCambio = function (alListo, alFallar) {
    var fallar = alFallar || function () {};
    DH.api.pedir({
      url: "https://open.er-api.com/v6/latest/USD",
      clave: "dh-cambio-usd",
      vida: VIDA_CACHE.cambio
    }, function (datos) {
      var mxn = datos && datos.rates && datos.rates.MXN;
      if (typeof mxn !== "number" || !(mxn > 0)) { fallar(DH.api.MENSAJES.formato, "formato"); return; }
      alListo({
        mxn: mxn,
        actualizado: (datos.time_last_update_utc || "").slice(0, 16)
      });
    }, function (mensaje, motivo) {
      /* El cotizador tiene que seguir dando un precio: se avisa con el
         texto del tipo de cambio, no con el error crudo del servicio. */
      fallar(DH.api.MENSAJES.cambio, motivo);
    });
  };

  /* ======================================================================
     4. CLIMA EN PANTALLA — el bloque que se llena con la consulta
     ----------------------------------------------------------------------
     Una sola función para las dos pantallas que lo usan (el cotizador y la
     solicitud): el mismo bloque, los mismos textos y el mismo manejo de
     errores en las dos. Si el servicio no contesta, el aviso se ve y el
     resto de la página sigue funcionando igual.
     ====================================================================== */
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio",
               "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  function fechaLegible(isoTexto) {
    var p = String(isoTexto || "").split("-");
    if (p.length !== 3) return isoTexto;
    return Number(p[2]) + " de " + MESES[Number(p[1]) - 1] + " de " + p[0];
  }

  /**
   * Conecta un campo de fecha y uno de lugar con el bloque de clima.
   * @param {Object} ids { fecha, lugar } selectores de los dos campos
   * @return {Object|null} { consultar, lectura } o null si la página no lo tiene
   */
  function activarClima(ids) {
    var campoFecha = $(ids.fecha), campoLugar = $(ids.lugar), bloque = $("#bloqueClima");
    if (!campoFecha || !campoLugar || !bloque) return null;

    var girador = $("#climaGirador"), etiqueta = $("#climaEtiqueta");
    var textoLugar = $("#climaLugar"), datos = $("#climaDatos");
    var consejos = $("#climaConsejos"), fuente = $("#climaFuente");
    var aviso = $("#climaError"), reintentar = $("#climaReintentar");
    var temporizador = null;
    var ultima = null;
    /* Cada consulta se queda con un turno. Si la persona cambia la fecha o
       el lugar mientras la anterior viaja, la que vuelve tarde ya no pinta:
       sin esto, una respuesta vieja puede llegar después de la nueva y
       dejar en pantalla un dato que no corresponde a lo que se ve. */
    var turno = 0;

    /* La fecha de un evento no puede ser de ayer. */
    campoFecha.setAttribute("min", iso(new Date()));

    function limpiar() {
      datos.hidden = true;
      consejos.hidden = true;
      fuente.hidden = true;
      aviso.hidden = true;
      reintentar.hidden = true;
    }

    function cargando() {
      bloque.hidden = false;
      limpiar();
      girador.hidden = false;
      etiqueta.textContent = "Clima del día del evento";
      textoLugar.textContent = "Consultando…";
    }

    function fallo(mensaje, sePuedeReintentar) {
      girador.hidden = true;
      limpiar();
      bloque.hidden = false;
      etiqueta.textContent = "Clima del día del evento";
      textoLugar.textContent = "";
      aviso.textContent = mensaje;
      aviso.hidden = false;
      reintentar.hidden = !sePuedeReintentar;
      ultima = null;
      DH.clima = null;
    }

    function pintar(sitio, c) {
      girador.hidden = true;
      limpiar();
      bloque.hidden = false;

      etiqueta.textContent = c.tipo === "pronostico" ? "Clima previsto" : "Tendencia de esa fecha";

      /* El nombre viene del servicio: va con textContent, nunca con HTML. */
      textoLugar.textContent = sitio.nombre + ", " + sitio.estado;

      /* En el pronóstico, la probabilidad de ese día. En la tendencia,
         los días que llovió: un «100%» ahí se leería como una certeza que
         nadie puede dar a seis meses vista. */
      var etiquetaLluvia = $("#climaLluviaEtiqueta");
      if (c.tipo === "tendencia") {
        if (etiquetaLluvia) etiquetaLluvia.textContent = "Días con lluvia";
        $("#climaLluvia").textContent = c.diasConLluvia + " de " + c.diasMedidos;
      } else {
        if (etiquetaLluvia) etiquetaLluvia.textContent = "Lluvia";
        $("#climaLluvia").textContent = Math.round(c.lluvia) + "%";
      }
      $("#climaTemp").textContent = Math.round(c.minC) + "° – " + Math.round(c.maxC) + "°";
      $("#climaViento").textContent = Math.round(c.viento) + " km/h";
      datos.hidden = false;

      consejos.innerHTML = DH.api.consejoClima(c).map(function (t) {
        return "<li>" + t + "</li>";
      }).join("");
      consejos.hidden = false;

      /* Decir de dónde sale el dato y hasta dónde vale. */
      var pie;
      if (c.tipo === "pronostico") {
        pie = "Pronóstico de Open-Meteo para el " + fechaLegible(c.fecha) +
              (c.dias === 0 ? ", hoy mismo." : ", a " + c.dias + (c.dias === 1 ? " día." : " días."));
      } else {
        pie = "Faltan " + c.dias + " días y no existe pronóstico a ese plazo. " +
              "Esto es lo que registró Open-Meteo en esas mismas fechas de " + c.anio +
              " (llovió " + c.diasConLluvia + " de " + c.diasMedidos + " días). " +
              "Es una tendencia, no un pronóstico.";
      }
      if (sitio.otros && sitio.otros.length) {
        pie += " Si te referías a otro lugar, escribe «" + sitio.otros[0] + "».";
      }
      fuente.textContent = pie;
      fuente.hidden = false;

      ultima = { sitio: sitio, clima: c };
      DH.clima = ultima;
    }

    function consultar() {
      var fecha = campoFecha.value;
      var lugar = (campoLugar.value || "").trim();
      var mio = ++turno;
      var vigente = function () { return mio === turno; };

      /* Hacen falta las dos cosas. Sin una, el bloque no estorba. */
      if (!fecha || lugar.length < 3) {
        bloque.hidden = true;
        ultima = null;
        DH.clima = null;
        return;
      }

      cargando();
      DH.api.lugar(lugar, function (sitio) {
        if (!vigente()) return;
        DH.api.clima(sitio.lat, sitio.lon, fecha, function (c) {
          if (!vigente()) return;
          pintar(sitio, c);
        }, function (mensaje, motivo) {
          if (!vigente()) return;
          /* Una fecha pasada no se arregla reintentando: se arregla
             cambiando la fecha. */
          fallo(mensaje, motivo !== "pasado");
        });
      }, function (mensaje, motivo) {
        if (!vigente()) return;
        fallo(mensaje, motivo !== "sinLugar");
      });
    }

    /* Al escribir se espera a que la persona termine: una consulta por
       palabra, no una por tecla. */
    function conEspera() {
      if (temporizador) window.clearTimeout(temporizador);
      temporizador = window.setTimeout(consultar, 700);
    }

    campoFecha.addEventListener("change", consultar);
    campoLugar.addEventListener("input", conEspera);
    campoLugar.addEventListener("change", consultar);
    reintentar.addEventListener("click", consultar);

    /* Si los campos ya venían llenos (al volver atrás, por ejemplo). */
    if (campoFecha.value && (campoLugar.value || "").trim().length >= 3) consultar();

    return { consultar: consultar, lectura: function () { return ultima; } };
  }

  /**
   * La lectura del clima en líneas de texto, para el mensaje de WhatsApp.
   * Devuelve [] si no hay nada que contar, así que quien la usa solo
   * concatena sin preguntar.
   */
  DH.textoClima = function () {
    var l = DH.clima;
    if (!l) return [];
    var c = l.clima;
    return [
      "",
      (c.tipo === "pronostico" ? "Clima previsto" : "Tendencia del clima") +
        " en " + l.sitio.nombre + ", " + l.sitio.estado + " el " + fechaLegible(c.fecha) + ":",
      "Lluvia " + Math.round(c.lluvia) + "% · " +
        Math.round(c.minC) + "° a " + Math.round(c.maxC) + "° · viento " +
        Math.round(c.viento) + " km/h",
      "Recomendación: " + DH.api.consejoClima(c)[0]
    ];
  };

  /* ======================================================================
     5. ENTRADAS AL HACER SCROLL
     ====================================================================== */
  var puedeAnimar = "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (puedeAnimar) document.documentElement.classList.add("js-revelar");

  function activarRevelados() {
    if (!puedeAnimar) return;
    var pendientes = $$(".dh-revelar");
    if (!pendientes.length) return;

    function revelar(el) {
      el.classList.add("visible");
      var i = pendientes.indexOf(el);
      if (i > -1) pendientes.splice(i, 1);
    }

    /* Repaso directo de lo que está a la vista. Es la red que garantiza que
       ningún bloque se quede invisible: con el observador, el pie de página y
       los cierres oscuros se quedaban atrás. */
    var ultimo = 0;
    function repasar() {
      ultimo = Date.now();
      for (var i = pendientes.length - 1; i >= 0; i--) {
        var caja = pendientes[i].getBoundingClientRect();
        if (caja.top < window.innerHeight * 0.92 && caja.bottom > 0) revelar(pendientes[i]);
      }
      if (!pendientes.length) {
        window.removeEventListener("scroll", alMover);
        window.removeEventListener("resize", alMover);
      }
    }
    /* Sin requestAnimationFrame a propósito: en pestañas en segundo plano no
       se dispara, y entonces hay bloques que nunca aparecerían. */
    function alMover() {
      if (Date.now() - ultimo > 60) repasar();
    }

    window.addEventListener("scroll", alMover, { passive: true });
    window.addEventListener("resize", alMover);
    repasar();                       // lo que ya se ve al cargar
    window.setTimeout(repasar, 300); // por si las fuentes movieron el layout

    /* Red de seguridad: a los 3 segundos se revela todo lo que quede, mire
       donde mire el usuario. Vale mil veces más ver el contenido sin animación
       que arriesgarse a que un bloque se quede invisible. */
    window.setTimeout(function () {
      while (pendientes.length) revelar(pendientes[0]);
      window.removeEventListener("scroll", alMover);
      window.removeEventListener("resize", alMover);
    }, 3000);
  }

  /* ======================================================================
     6. PORTAFOLIO — filtros y vista rápida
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
     7. VAJILLA — modal de pieza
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
     8. PROYECTO — contenido según ?id=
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
     9. COTIZADOR — escena, resumen y estimación de ejemplo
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

      /* Cuánto se mueve la flor importada respecto al dólar con el que se
         fijaron los precios. 1 = los precios del catálogo tal cual, que es
         lo que vale mientras la consulta no haya vuelto o haya fallado. */
      var ajusteCambio = 1;
      var cambioHoy = null;

      /** El precio de la flor, con la parte importada al dólar de hoy. */
      function conCambio(precio, fl) {
        var parte = typeof fl.importada === "number" ? fl.importada : 0;
        return precio * (1 - parte + parte * ajusteCambio);
      }

      function calcular(e) {
        var ev = cat.eventos[e.evento], ar = cat.arreglos[e.arreglo];
        var fl = cat.flores[e.flor], va = cat.vajillas[e.vajilla];
        var follajes = (e.eucalipto ? 1 : 0) + (e.helecho ? 1 : 0) + (e.olivo ? 1 : 0);

        /* Restaurante y bar se cotizan como plan recurrente: cuota mensual más
           el arreglo por mesa. No llevan vajilla, porque el local pone la suya. */
        if (ev.recurrente) {
          var mensual = ev.mensual + conCambio(ar.precio * fl.mult * e.mesas, fl);
          if (e.velas) mensual += cat.extras.velas * e.mesas;
          mensual += cat.extras.follaje * follajes * e.mesas;
          return mensual;
        }

        var total = ev.base * ev.mult;
        total += conCambio(ar.porMesa ? ar.precio * fl.mult * e.mesas : ar.precio * fl.mult, fl);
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

        /* Solo se menciona el dólar si de verdad movió algo: si la flor
           elegida es nacional, no tiene por qué aparecer. */
        var fl2 = cat.flores[e.flor];
        if (cambioHoy && e.arreglo !== "ninguno" && fl2.importada > 0) {
          filas.push(["Flor importada", Math.round(fl2.importada * 100) +
            "% del costo de la flor, al dólar de hoy ($" + cambioHoy.mxn.toFixed(2) + ")"]);
        }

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
        var base = MESAS[cat.eventos[e.evento].mesa] || MESAS.imperial;

        /* Con arreglo, la mesa se hace más ancha: el centro necesita su espacio
           y los platos no tienen por qué quedar aplastados contra las flores. */
        var mesa = { forma: base.forma, alto: base.alto };
        var aire = e.arreglo === "ninguno" ? 0 : (e.arreglo === "camino" ? 26 : 20);
        if (base.forma === "rect") { mesa.largo = base.largo; mesa.ancho = base.ancho + aire; }
        else { mesa.radio = base.radio + aire * 0.7; }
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

        /* ---------- flores ------------------------------------------------
           Cada especie se dibuja con su forma: pétalos en capas para la rosa y
           la peonía, pétalos puntiagudos para el lisianthus, racimo de puntos
           para la gypsophila y espiga para la seca. ----------------------- */
        var sombraFlor = oscurecer(flor, 0.88), luzFlor = aclarar(flor, 0.55);

        function petalos(cx, cy, r, n, rx, ry, color, giro) {
          var g = "", c = cx.toFixed(1), y = cy.toFixed(1);
          for (var i = 0; i < n; i++) {
            g += '<ellipse cx="' + c + '" cy="' + (cy - r * 0.5).toFixed(1) +
                 '" rx="' + rx.toFixed(1) + '" ry="' + ry.toFixed(1) + '" fill="' + color +
                 '" transform="rotate(' + (giro + (360 / n) * i).toFixed(1) + ' ' + c + ' ' + y + ')"/>';
          }
          return g;
        }

        function unaFlor(cx, cy, r, tipo) {
          var c = cx.toFixed(1), y = cy.toFixed(1), g = "";
          switch (tipo) {
            case "peonia":
              g += petalos(cx, cy, r, 9, r * 0.50, r * 0.44, sombraFlor, 0);
              g += petalos(cx, cy, r * 0.74, 7, r * 0.38, r * 0.34, flor, 25);
              g += petalos(cx, cy, r * 0.44, 5, r * 0.26, r * 0.24, luzFlor, 12);
              return g;
            case "lisianthus":
              g += petalos(cx, cy, r, 5, r * 0.40, r * 0.52, flor, 0);
              g += '<circle cx="' + c + '" cy="' + y + '" r="' + (r * 0.20).toFixed(1) + '" fill="' + sombraFlor + '"/>';
              return g;
            case "gypsophila":
              var nube = [[0, 0, .34], [-.55, -.22, .26], [.55, -.18, .26], [-.3, .3, .22],
                          [.34, .32, .22], [0, -.52, .24], [-.7, .12, .18], [.72, .1, .18]];
              nube.forEach(function (d) {
                g += '<circle cx="' + (cx + d[0] * r).toFixed(1) + '" cy="' + (cy + d[1] * r).toFixed(1) +
                     '" r="' + (d[2] * r).toFixed(1) + '" fill="' + flor + '"/>';
              });
              return g;
            case "seca":
              g += '<ellipse cx="' + c + '" cy="' + (cy - r * 0.35).toFixed(1) + '" rx="' + (r * 0.34).toFixed(1) +
                   '" ry="' + (r * 0.95).toFixed(1) + '" fill="' + flor + '"/>';
              g += '<ellipse cx="' + c + '" cy="' + (cy - r * 0.5).toFixed(1) + '" rx="' + (r * 0.16).toFixed(1) +
                   '" ry="' + (r * 0.6).toFixed(1) + '" fill="' + luzFlor + '"/>';
              return g;
            case "rosa":
              g += petalos(cx, cy, r, 6, r * 0.48, r * 0.40, sombraFlor, 0);
              g += petalos(cx, cy, r * 0.68, 5, r * 0.34, r * 0.30, flor, 32);
              g += '<circle cx="' + c + '" cy="' + y + '" r="' + (r * 0.20).toFixed(1) + '" fill="' + luzFlor + '"/>';
              return g;
            default:   /* flor de temporada: margarita */
              g += petalos(cx, cy, r, 7, r * 0.26, r * 0.48, flor, 0);
              g += '<circle cx="' + c + '" cy="' + y + '" r="' + (r * 0.26).toFixed(1) + '" fill="' + sombraFlor + '"/>';
              return g;
          }
        }

        /* Un ramo: follaje debajo y tres flores de la especie elegida. */
        function ramo(cx, cy, escala) {
          var g = '<ellipse cx="' + cx.toFixed(1) + '" cy="' + (cy + 4 * escala).toFixed(1) +
                  '" rx="' + (27 * escala).toFixed(1) + '" ry="' + (11 * escala).toFixed(1) + '" fill="' + hoja +
                  '" transform="rotate(' + ANGULO + ' ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ')"/>';
          g += '<ellipse cx="' + (cx - 20 * escala).toFixed(1) + '" cy="' + (cy + 1 * escala).toFixed(1) +
               '" rx="' + (11 * escala).toFixed(1) + '" ry="' + (5 * escala).toFixed(1) + '" fill="' + hoja + '"/>';
          g += '<ellipse cx="' + (cx + 20 * escala).toFixed(1) + '" cy="' + (cy + 2 * escala).toFixed(1) +
               '" rx="' + (11 * escala).toFixed(1) + '" ry="' + (5 * escala).toFixed(1) + '" fill="' + hoja + '"/>';
          [[-13, -2, 9], [1, -8, 11], [13, 0, 8.5]].forEach(function (d) {
            g += unaFlor(cx + d[0] * escala, cy + d[1] * escala, d[2] * escala, e.flor);
          });
          return g;
        }

        if (e.arreglo === "camino") {
          /* Camino continuo sobre el eje largo: primero el follaje, y encima
             flores de tres especies en tamaños distintos, para que se lea como
             un camino de verdad y no como una fila de puntos iguales. */
          var largo = mesa.forma === "rect" ? mesa.largo - 46 : mesa.radio * 1.3;
          var pasos = Math.max(8, Math.round(largo / 15));
          var acompana = e.flor === "gypsophila" ? "rosa" : "gypsophila";
          var tercera = (e.flor === "rosa" || e.flor === "peonia") ? "lisianthus" : "rosa";
          var i;
          for (i = 0; i <= pasos; i++) {
            var tx = -largo / 2 + (largo * i) / pasos;
            var qh = iso(tx, (i % 2 ? 5 : -5));
            piezas.push({ y: qh[1] - 0.5, svg:
              '<ellipse cx="' + qh[0].toFixed(1) + '" cy="' + qh[1].toFixed(1) + '" rx="16" ry="7.5" fill="' + hoja +
              '" transform="rotate(' + ANGULO + ' ' + qh[0].toFixed(1) + ' ' + qh[1].toFixed(1) + ')"/>' });
          }
          for (i = 0; i <= pasos; i++) {
            var fx = -largo / 2 + (largo * i) / pasos;
            var q = iso(fx, (i % 3 - 1) * 5);
            var tipo = i % 3 === 0 ? e.flor : (i % 3 === 1 ? acompana : tercera);
            var radio = i % 3 === 0 ? 9 : (i % 3 === 1 ? 6.5 : 7.5);
            piezas.push({ y: q[1], svg: unaFlor(q[0], q[1] - 4, radio, tipo) });
          }
        } else if (e.arreglo === "alto") {
          var base = iso(0, 0);
          piezas.push({ y: base[1] + 1, svg:
            '<ellipse cx="' + base[0].toFixed(1) + '" cy="' + base[1].toFixed(1) + '" rx="20" ry="9" fill="#CFC2AE"/>' +
            '<rect x="' + (base[0] - 3).toFixed(1) + '" y="' + (base[1] - 62).toFixed(1) + '" width="6" height="62" fill="#C6B6A0"/>' +
            '<ellipse cx="' + base[0].toFixed(1) + '" cy="' + (base[1] - 62).toFixed(1) + '" rx="16" ry="7" fill="#C6B6A0"/>' +
            ramo(base[0], base[1] - 74, 1.5) });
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
          var tamano = mesa.forma === "circ" ? (mesa.radio > 70 ? 1.55 : 1.15) : 1.65;
          piezas.push({ y: c0[1], svg: ramo(c0[0], c0[1] - 8, tamano) });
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

        /* La cámara se aleja según lo que haya sobre la mesa: el camino floral
           se aprecia de lejos, como una mesa vista desde el otro lado del salón. */
        var CAMARA = { camino: 0.82, colgante: 0.86, alto: 0.90 };
        var zoom = CAMARA[e.arreglo] || 0.96;
        if (e.invitados > 90 && mesa.forma === "rect") zoom *= 0.95;
        var pivoteX = ISO.cx, pivoteY = ISO.cy + 30;

        var svg = $("#escenaMesa").querySelector("svg");
        svg.innerHTML =
          '<g transform="translate(' + pivoteX + ' ' + pivoteY + ') scale(' + zoom.toFixed(3) +
          ') translate(' + (-pivoteX) + ' ' + (-pivoteY) + ')">' +
            '<g>' + sombra + '</g>' +
            '<g id="escenaMesaForma">' + tablero + '</g>' +
            '<g id="escenaPiezas">' + piezas.map(function (q) { return q.svg; }).join("") + '</g>' +
            '<g id="escenaArreglo"></g>' +
          '</g>';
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

      /* --- Tipo de cambio del día -------------------------------------- */
      var notaCambio = $("#notaCambio");

      function pedirCambio() {
        DH.api.tipoCambio(function (tc) {
          cambioHoy = tc;
          ajusteCambio = tc.mxn / (cat.cambioBase || 19.5);
          if (notaCambio) {
            notaCambio.innerHTML = "La flor importada está calculada con el dólar de hoy a " +
              "<strong>$" + tc.mxn.toFixed(2) + " MXN</strong>; los precios base se fijaron a $" +
              (cat.cambioBase || 19.5).toFixed(2) + ".";
            notaCambio.hidden = false;
          }
          actualizar();
        }, function (mensaje) {
          /* El cotizador tiene que seguir dando un precio: usa el del
             catálogo y lo dice en pantalla. */
          ajusteCambio = 1;
          cambioHoy = null;
          if (notaCambio) {
            notaCambio.textContent = mensaje;
            notaCambio.hidden = false;
          }
          actualizar();
        });
      }
      pedirCambio();

      /* --- Clima de la fecha y el lugar, si la persona los da ---------- */
      activarClima({ fecha: "#fechaEvento", lugar: "#lugarEvento" });

      $("#btnSolicitarPropuesta").addEventListener("click", function () {
        guardar("dh-propuesta", DH.propuesta);
      });

      /* El mensaje de WhatsApp del cotizador, armado a partir de lo que
         hay elegido en ese momento. */
      function mensajeWhatsapp() {
        var lineas = [
          "Hola Demin House, diseñé esta mesa en su cotizador y quiero una propuesta.",
          "",
          DH.propuesta.detalle,
          "",
          "Estimación de ejemplo del sitio: " + DH.propuesta.rango
        ];
        /* Si se consultó el clima, va en el mismo mensaje: así la
           conversación empieza con el montaje ya conversado. */
        lineas = lineas.concat(DH.textoClima());
        lineas.push("", "(Entiendo que la propuesta final la prepara su equipo.)");
        return lineas.join("\n");
      }

      var botonWhatsapp = $("#btnWhatsapp");

      /* El enlace se rehace cada vez que cambia la mesa, para que lleve
         siempre lo que se ve en pantalla —y para que funcione también si
         alguien copia la dirección con el botón derecho. */
      function refrescarWhatsapp() {
        botonWhatsapp.href = DH.enlaceWhatsapp(mensajeWhatsapp());
      }
      refrescarWhatsapp();
      form.addEventListener("input", refrescarWhatsapp);
      form.addEventListener("change", refrescarWhatsapp);

      botonWhatsapp.addEventListener("click", function () {
        refrescarWhatsapp();
        /* El mensaje ya va en el enlace. La copia es la red por si el
           teléfono abre WhatsApp sin cargarlo. */
        if (copiarTexto(mensajeWhatsapp())) {
          var aviso = $("#avisoCopiadoCotizador");
          if (aviso) aviso.hidden = false;
        }
      });
    });
  }

  /* ======================================================================
     10. SOLICITUD — dos pasos, validación y resumen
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

    /* El clima se consulta con los campos que el formulario ya pedía:
       la fecha y la ubicación del evento. */
    activarClima({ fecha: "#fecha", lugar: "#ubicacion" });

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
        rango: propuesta ? propuesta.rango : null,
        /* La lectura del clima viaja con la solicitud para que la
           confirmación pueda repetirla sin volver a consultar. */
        clima: DH.clima || null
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
     11. CONFIRMACIÓN — correo, vista enviada y WhatsApp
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

    /* El mensaje de la confirmación: lleva los datos del formulario, la
       mesa del cotizador si la hubo, y la lectura del clima. */
    function mensajeConfirmacion() {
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
      if (s.clima) { DH.clima = s.clima; lineas = lineas.concat(DH.textoClima()); }
      return lineas.join("\n");
    }

    var botonWhatsapp = $("#btnWhatsappConfirmacion");
    /* El enlace ya lleva el mensaje escrito: al abrir WhatsApp aparece en
       la caja de texto y solo hay que darle a enviar. */
    botonWhatsapp.href = DH.enlaceWhatsapp(mensajeConfirmacion());

    botonWhatsapp.addEventListener("click", function () {
      /* La copia es la red por si el teléfono abre WhatsApp sin cargarlo. */
      if (copiarTexto(mensajeConfirmacion())) $("#avisoCopiado").hidden = false;
    });
  }

  /* ======================================================================
     12. ARRANQUE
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

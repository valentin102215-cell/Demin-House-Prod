/* ==========================================================================
   Demin House · js/api.js
   La capa que habla con los servicios de fuera. Es el único archivo del
   sitio donde se llama a fetch().

   Se carga ANTES que js/app.js, que la usa a través de DH.api. Separarla
   tiene una razón práctica: las pantallas no deberían saber de tiempos de
   espera, de códigos HTTP ni de caché, y aquí no se sabe nada de cómo se
   pinta nada.
   ========================================================================== */
(function () {
  "use strict";

  var DH = window.DH || (window.DH = {});

  /* ----------------------------------------------------------------------
     Guardar y leer entre páginas. Siempre entre try/catch: hay navegadores
     que bloquean el almacenamiento y entonces estas llamadas revientan.
     Viven aquí porque la caché de las consultas los necesita, y js/app.js
     los toma de DH para no tener dos copias.
     ---------------------------------------------------------------------- */
  function guardar(clave, valor) {
    try { window.sessionStorage.setItem(clave, JSON.stringify(valor)); return true; }
    catch (e) { return false; }
  }
  function leer(clave) {
    try { return JSON.parse(window.sessionStorage.getItem(clave)); }
    catch (e) { return null; }
  }

  /**
   * ¿Se puede guardar algo entre una página y otra?
   * Hay navegadores que bloquean el almacenamiento —modo privado estricto,
   * cookies de terceros desactivadas, políticas de la empresa— y entonces
   * los datos de la solicitud no sobreviven al cambio de página. Hace
   * falta saberlo para poder avisar, en vez de mostrar datos de ejemplo
   * como si fueran los del usuario.
   */
  function almacenDisponible() {
    try {
      var prueba = "dh-prueba-almacen";
      window.sessionStorage.setItem(prueba, "1");
      window.sessionStorage.removeItem(prueba);
      return true;
    } catch (e) { return false; }
  }

  DH.guardar = guardar;
  DH.leer = leer;
  DH.almacenDisponible = almacenDisponible;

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
      /* Que la respuesta llegue sin el peso es tan inútil como que no
         llegue: lo que la persona necesita saber es lo mismo, que la
         estimación va con el valor de siempre. */
      if (typeof mxn !== "number" || !(mxn > 0)) { fallar(DH.api.MENSAJES.cambio, "formato"); return; }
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


  /* La fecha en formato AAAA-MM-DD la usa también js/app.js. */
  DH.api.iso = iso;
})();

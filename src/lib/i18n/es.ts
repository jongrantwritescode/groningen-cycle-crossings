import type { Messages } from "./en";

/** The site text in Spanish (neutral, as used in Spain). Same shape as en.ts; `{name}` slots are filled in at run time. */
export const es: Messages = {
  ui: {
    siteTagline: "En bici con cabeza por Groningen",
    homeLabel: "Inicio de Fietswijs",
    viewsLabel: "Vistas",
    tabLearn: "Aprende",
    tabLearnMore: " lo básico",
    tabExplore: "Explora",
    tabExploreMore: " el mapa completo",
    tabPlan: "Planificar",
    tabResources: "Recursos",
    languageLabel: "Idioma",
    disclaimerTitle: "Aviso legal.",
    disclaimer:
      "Fietswijs es una herramienta de aprendizaje; no es una fuente oficial ni constituye asesoramiento jurídico. Los dibujos se elaboran a partir de datos de calles cartografiados por voluntarios y pueden estar incompletos o desactualizados; los coches y la bici «Tú» son ejemplos, no tráfico en tiempo real. En la calle, respeta siempre las señales, los semáforos y las marcas viales reales, así como las normas de tráfico neerlandesas, y circula bajo tu propia responsabilidad.",
    translationNote:
      "Esta página es una traducción del sitio en inglés. En caso de duda, prevalece el texto en inglés.",
    bikeSpaceKey: "Líneas rojas = pistas bici, carriles bici y calles ciclistas",
    notFoundTitle: "Página no encontrada",
    notFoundText: "La página que buscas no existe o se ha movido.",
    goHome: "Ir al inicio",
    errorTitle: "Esta página no se ha cargado",
    errorText:
      "Algo ha fallado por nuestra parte. Puedes probar a recargar la página o volver al inicio.",
    tryAgain: "Reintentar",
    mapLabel: "Mapa de Groningen",
    mapLoading: "Cargando el mapa de Groningen…",
    mapFailed:
      "Ahora mismo no se ha podido cargar el mapa. Aun así, puedes abrirlo todo desde la lista de al lado.",
    stepsCounter: "{done} de {total} pasos",
    exploredCounter: "{count} explorados",
    progressSaveFailed:
      "Este navegador no ha podido guardar tu progreso. Solo se conservará hasta que salgas de esta página.",
    stepPinTitle: "Paso {number}: {title}",
    backToSixJunctions: "Volver a los seis cruces",
    backToNamed: "Volver a {name}",
    backToTheJunction: "la ficha del cruce",
    backToMap: "Volver al mapa",
    backToSteps: "Volver a los pasos",
    exploreTitle: "Ahora explora los cruces reales.",
    exploreIntro:
      "Cada punto del mapa es un cruce real de Groningen, y también puedes hacer clic en cualquier otro cruce de calles. Haz clic en uno para ver cómo está dispuesto, hacia dónde circula el tráfico y qué significa cada carril y cada marca.",
    dotsTitle: "Qué significan los puntos",
    dotsHintBefore: "Elige un tipo para ver solo esos puntos. El botón",
    dotsHintAfter: "abre su ejemplo explicado.",
    exampleLabel: "Ejemplo: {kind}",
    seeWorkedExample: "Ver el ejemplo explicado",
    exploredKey: "Verde = ya lo has explorado",
    showAllKinds: "Mostrar todos los tipos",
    openByName: "Abrir un cruce por su nombre",
    chooseJunction: "Elige un cruce…",
    learnTitle: "Aprende las normas ciclistas neerlandesas en seis pasos.",
    learnIntro:
      "Recorre los seis cruces numerados del mapa de Groningen. Cada uno abre un dibujo: señala o toca las marcas y las señales para descubrir qué significan.",
    done: "hecho",
    seeMoreHarder: "Ver más: seis cruces más difíciles",
    allDoneTitle: "¡Has completado los seis pasos!",
    allDoneText:
      "¿Te animas con los cruces reales? Mira cómo están dispuestos de verdad {count} cruces de toda Groningen.",
    continueToMap: "Ir al mapa completo",
    skipSteps: "Saltar los pasos",
    comingSoonTitle: "Próximamente",
    comingSoonText:
      "Todavía no hemos dibujado este lugar. Prueba a hacer clic justo encima de un cruce de dos calles o elige uno de los puntos del mapa.",
    stepEyebrow: "Paso {step} de {total} · {dutch}",
    explainerLooks: "Cómo es",
    explainerPurpose: "Para qué sirve",
    explainerTip: "Cómo recordarlo",
    readMore: "Para saber más",
    wikipediaEnglish: "Wikipedia, en inglés",
    wikipediaDutch: "Wikipedia, en neerlandés",
    sketchLabel: "Boceto de ejemplo, no es un lugar real",
    realJunction: "Ver el cruce real",
    backToSketch: "Volver al boceto",
    seeMoreExamples: "Ver más: seis ejemplos reales",
    nextStep: "Siguiente: paso {step}",
    finishSteps: "Terminar los seis pasos",
    pictureFailed: "No se ha podido cargar la imagen",
    drawingThumb: "Dibujando…",
    legendYou: "Tú",
    legendBikes: "Bicis",
    legendCars: "Coches",
    legendBikeSpace: "Espacio ciclista",
    legendRoad: "Calzada",
    legendFootpath: "Acera",
    switchesSaveFailed:
      "Este navegador no ha podido guardar tus preferencias de visualización para otras ventanas ni para tu próxima visita.",
    visitSaveFailed:
      "Este navegador no ha podido guardar este cruce explorado para tu próxima visita.",
    overlayVisibility: "Qué mostrar encima",
    annotations: "Anotaciones",
    traffic: "Tráfico",
    drawingLoading: "Dibujando el cruce…",
    drawingFailed: "No se ha podido cargar este dibujo.",
    remember: "Recuerda",
    markings: "Marcas",
    priority: "Prioridad",
    markingsHint: "Señala o toca un carril, una marca o una letra del dibujo, o elige uno abajo.",
    whoGoesFirst: "Quién pasa primero",
    numbersStep: "Los números del dibujo muestran dónde está cada uno.",
    numbersTeeth: "Los números del dibujo lo indican en cada fila de dientes de tiburón.",
    drawingCredit:
      "El norte está arriba. Las líneas discontinuas en movimiento indican el sentido del tráfico; la bici amarilla eres tú, y los coches son ejemplos, no tráfico en tiempo real. Dibujado a partir del trazado real de las calles; las marcas que no figuran en los datos del mapa no aparecen. ©",
    osmContributors: "colaboradores de OpenStreetMap",
    drawingOf: "Dibujo de {name}",
    sceneYou: "Tú",
    viewChoice: "Dibujo, mapa o vista de calle",
    viewDrawing: "Dibujo",
    viewMap: "Mapa",
    viewStreet: "Vista de calle",
    streetLoading: "Cargando la vista de calle…",
    streetNone: "Google no tiene fotos de vista de calle de este lugar.",
    streetFailed: "Ahora mismo no se ha podido cargar la vista de calle.",
    streetViewOf: "Vista de calle de {name}",
    openInGoogleMaps: "Abrir este lugar en Google Maps",
    openInOpenStreetMap: "Abrir este lugar en OpenStreetMap",
    aerialPhoto: "Foto aérea",
    mapOrAerialPhoto: "Mapa o foto aérea",
    zoomIn: "Acercar",
    zoomOut: "Alejar",
    bikeData: "Datos ciclistas",
    mapOf: "Mapa de {name}",
    smallMapLoading: "Cargando el mapa…",
    smallMapFailed: "Ahora mismo no se ha podido cargar el mapa.",
    nearJunction: "Cerca de {name}",
    spotOnMap: "Un punto del mapa",
    sharedWithCars: "Compartido con coches",
    chipSignals: "semáforos",
    chipRoundabout: "rotonda",
    chipPriority: "dientes de tiburón",
    bikeBox: "avanzabici",
    storeFailed:
      "Este navegador no ha permitido guardar la ruta. Comprueba que la configuración del navegador permite a este sitio guardar datos (cookies y datos de sitios).",
    savedOnDevice: "Guardada en este dispositivo.",
    routeDeleted: "Ruta eliminada.",
    startPin: "Salida: {name}",
    endPin: "Llegada: {name}",
    savedCounter: "{count} guardadas",
    planTitle: "Planifica un trayecto y descubre qué te vas a encontrar.",
    planIntro:
      "Elige dónde empiezas (A) y adónde vas (B): desde las listas, haciendo clic en el mapa o buscando una dirección. El primer clic en el mapa fija A y el siguiente fija B. La ruta da preferencia a las pistas bici y a las calles ciclistas, y enumera las normas ciclistas que necesitarás por el camino.",
    entryOptions: "Opciones para introducir la ruta",
    chooseJunctions: "Elegir cruces",
    enterAddresses: "Introducir direcciones",
    fromAddress: "Dirección de salida (A)",
    toAddress: "Dirección de llegada (B)",
    addressesFrom: "Direcciones de Groningen procedentes de",
    addressesHelp:
      ". Elige un resultado y repite lo mismo para el otro extremo. Las rutas empiezan y terminan en la calle accesible en bici más cercana.",
    from: "Desde (A)",
    to: "Hasta (B)",
    swap: "Intercambiar",
    clear: "Borrar",
    routeDots: "Puntos de los cruces de la ruta",
    routeDotsText: "Puntos = cruces a lo largo de tu ruta. Haz clic en uno para ver su dibujo.",
    networkFailed: "No se han podido cargar los datos de calles para planificar.",
    workingOut: "Calculando tu ruta…",
    noRoute:
      "No hemos encontrado ninguna forma de ir en bici entre estos dos puntos. Prueba con un punto más cercano a una calle.",
    yourRoute: "Tu ruta",
    routeSummary: "unos {minutes} min a ritmo tranquilo · {share} % por espacio ciclista",
    chipWithBox: "con avanzabici",
    alongRoute: "A lo largo de tu ruta",
    alongHint: "De A a B. Elige un cruce para abrir su dibujo.",
    smallerOne:
      "También pasas por 1 cruce más pequeño sin semáforos ni dientes de tiburón registrados: busca señales y, si no hay ninguna, el tráfico que viene por la derecha pasa primero. ",
    smallerMany:
      "También pasas por {count} cruces más pequeños sin semáforos ni dientes de tiburón registrados: busca señales y, si no hay ninguna, el tráfico que viene por la derecha pasa primero. ",
    shortLeftOut: "Los tramos de menos de {length} no aparecen en la lista.",
    knowOnRide: "Qué debes saber en este trayecto",
    saveThisRoute: "Guardar esta ruta",
    saveRoute: "Guardar ruta",
    browserOnly: "Por ahora, las rutas solo se guardan en este navegador.",
    savedRoutes: "Rutas guardadas",
    nothingSaved:
      "Todavía no hay nada guardado. Planifica una ruta y guárdala para encontrarla aquí la próxima vez.",
    deleteRoute: "Eliminar {name}",
    backToRoute: "Volver a la ruta",
    addressPlaceholder: "Calle y número en Groningen",
    searching: "Buscando…",
    findStart: "Buscar dirección de salida",
    findDestination: "Buscar dirección de llegada",
    noAddresses:
      "No se han encontrado direcciones en Groningen. Prueba con el nombre de la calle y el número.",
    addressFailed:
      "No se ha podido cargar la búsqueda de direcciones. Vuelve a intentarlo o elige un cruce o un punto del mapa.",
    searchingAddresses: "Buscando direcciones de Groningen…",
    currentLocation: "Lugar elegido: {name}",
    chooseResult: "Elige un resultado de la búsqueda para fijar esta ubicación.",
    addressResults: "Resultados: {label}",
    resourcesTitle: "Recursos",
    resourcesIntro:
      "Más lecturas sobre las normas de tráfico neerlandesas, elaboradas por otras personas. Cada enlace abre su propio sitio web en una pestaña nueva.",
    opensNewTab: "(se abre en una pestaña nueva)",
    servedBy: " · alojado en el sitio web de {host}",
    noticeTitle: "Materiales de terceros y ausencia de vinculación",
    noticeSummary:
      "Proyecto independiente, sin vinculación con IWCN, Verkeerswijzer Groningen ni la University of Twente. Los materiales enlazados pertenecen a sus respectivos titulares.",
    noticeMore: "Leer el aviso completo",
    notice1:
      "Fietswijs es un proyecto de aprendizaje independiente. No está vinculado a la University of Twente, Verkeerswijzer Groningen, International Welcome Center North (IWCN) ni a ninguna otra organización o persona cuyo material figure o esté enlazado en esta página, ni cuenta con su respaldo o patrocinio, ni guarda con ellas relación alguna de otro tipo, y ninguna de ellas ha revisado ni aprobado Fietswijs.",
    notice2:
      "Todo el material enlazado, incluidos sus textos, ilustraciones, nombres y logotipos, es propiedad de sus respectivos titulares y puede estar protegido por derechos de autor, derechos de marca y otros derechos de propiedad intelectual e industrial. Fietswijs no aloja, copia ni modifica dicho material; únicamente enlaza al lugar donde está publicado. Los nombres de organizaciones y los títulos de obras se utilizan exclusivamente para identificar la fuente de cada elemento. No se concede, ni expresa ni implícitamente, licencia ni derecho alguno de uso sobre ninguno de ellos.",
    notice3:
      "Los enlaces se facilitan únicamente con fines informativos. Un enlace no implica que Fietswijs respalde a la organización enlazada, sus opiniones o sus servicios. Fietswijs no controla el contenido, la exactitud, la integridad, la disponibilidad ni la seguridad de ningún material o sitio web enlazado, ni asume responsabilidad alguna por ellos ni por cualquier pérdida o daño derivado de su uso. Al visitar el sitio web enlazado, se aplican sus condiciones de uso y su política de privacidad.",
    noticeTranslation:
      "El presente aviso es una traducción. En caso de discrepancia entre esta traducción y la versión en inglés, prevalecerá la versión en inglés.",
  },
  parts: {
    roundabout: {
      label: "Rotonda",
      description:
        "Todo el mundo circula en sentido contrario a las agujas del reloj, también las bicis. El tráfico que ya está en la rotonda pasa antes que el que entra. Extiende el brazo derecho antes de salir.",
    },
    signals: {
      label: "Semáforos",
      description:
        "Sigue el semáforo pequeño con el símbolo de la bici, no el grande para coches. En muchos cruces de Groningen todos los semáforos para bicis se ponen en verde a la vez («Tegelijk groen»), así que los ciclistas pueden cruzar en cualquier dirección al mismo tiempo.",
    },
    teeth: {
      label: "Dientes de tiburón",
      description:
        "Una fila de triángulos blancos de lado a lado de un carril. Quien tenga las puntas mirando hacia sí debe ceder el paso a todo el tráfico de la calzada o la vía que tiene delante. No tienes que detenerte si está despejado.",
    },
    stop: {
      label: "Línea de detención",
      description:
        "Una línea blanca continua con una señal de stop: detente por completo, también en bici, y después cede el paso a todo el tráfico que cruza.",
    },
    bikebox: {
      label: "Avanzabici",
      description:
        "Una zona de espera roja para bicis delante de la línea de detención de los coches. Con el semáforo en rojo, adelanta a la cola y espera en esa zona, donde todos los conductores pueden verte; con el verde, sales tú primero.",
    },
    cyclepath: {
      label: "Pista bici",
      description:
        "Una vía roja separada de los coches. Donde hay una junto a la calzada, debes usarla en lugar de la calzada. Las flechas indican si es de sentido único o si admite bicis en ambos sentidos; en cualquier caso, circula por la derecha.",
    },
    bikelane: {
      label: "Carril bici",
      description:
        "Una franja roja junto al borde de la calzada. Si la línea es continua, los coches no pueden invadirla; si es discontinua, pueden cruzarla brevemente. Nadie puede aparcar en ella.",
    },
    fietsstraat: {
      label: "Calle ciclista",
      description:
        "Toda la calle es roja y está pensada para las bicis; los coches pueden entrar como invitados. Se espera que los conductores se queden detrás de ti y moderen la velocidad.",
    },
    contra: {
      label: "Sentido único, excepto bicis",
      description:
        "Aquí los coches solo pueden circular en un sentido, pero una señal con el texto «uitgezonderd» y una bici te permite circular en sentido contrario. Mantente bien a la derecha: puede que los conductores no te esperen.",
    },
    zebra: {
      label: "Paso de cebra",
      description:
        "Los peatones que están en el paso de cebra, o que claramente van a entrar en él, pasan primero: antes que los coches y antes que tú en bici.",
    },
    mainroad: {
      label: "Calzada",
      description:
        "La calzada para coches, autobuses y camiones, que circulan por la derecha. Si al lado hay una pista bici o un carril bici, es por ahí por donde debes circular.",
    },
    street: {
      label: "Calle residencial",
      description:
        "No hay espacio separado para bicis: compartes la calle y circulas por la derecha. Donde una calle residencial se encuentra con otra vía sin señales ni dientes de tiburón, el tráfico que viene por la derecha pasa primero.",
    },
    bus: {
      label: "Carril bus",
      description:
        "Reservado a los autobuses. No circules por él en bici y, cuando cruces uno, recuerda que los autobuses son rápidos, silenciosos y a menudo tienen sus propios semáforos.",
    },
    footpath: {
      label: "Acera",
      description:
        "Solo para peatones. No está permitido ir en bici por la acera: bájate y lleva la bici a pie si necesitas usarla.",
    },
  },
  kinds: {
    roundabout: {
      label: "Rotonda",
      intro:
        "Aquí todo el mundo gira en sentido contrario a las agujas del reloj. En la ciudad, los ciclistas del anillo rojo suelen pasar antes que los coches que entran o salen; donde hay dientes de tiburón, estos indican quién tiene que esperar.",
      order: [
        "Los ciclistas del anillo rojo y los coches que van dando la vuelta a la rotonda.",
        "Los coches que salen de la rotonda, cuando no hay ciclistas en el anillo delante de ellos.",
        "El tráfico que espera para entrar en la rotonda.",
      ],
      takeaway:
        "Circula en sentido contrario a las agujas del reloj, fíjate hacia dónde apuntan los dientes y señaliza antes de salir.",
    },
    signals: {
      label: "Cruce con semáforos",
      intro:
        "Aquí los semáforos deciden quién pasa. Fíjate en los semáforos pequeños para bicis, no en los grandes para coches.",
      order: [
        "Quien tiene el semáforo en verde.",
        "Entre quienes tienen verde: el tráfico que sigue recto y los peatones que cruzan.",
        "El tráfico que gira atravesando su trayectoria: deja pasar primero a los demás.",
      ],
      takeaway:
        "Espera a tu propio semáforo para bicis y, cuando esté en verde, sigue atento al tráfico que gira.",
    },
    priority: {
      label: "Cruce con prioridad",
      intro:
        "Sin semáforos: los dientes de tiburón del suelo deciden quién pasa primero. Si las puntas miran hacia ti, esperas tú.",
      order: [
        "Todos los que circulan por la calzada o la vía que no tiene dientes de tiburón, tanto bicis como coches.",
        "El tráfico que tiene delante los dientes de tiburón, cuando el paso está despejado.",
      ],
      takeaway:
        "Dientes que apuntan hacia ti = cede el paso a todo lo que circule por la calzada o la vía que tienes delante.",
    },
    plain: {
      label: "Cruce",
      intro:
        "Aquí no hay semáforos ni dientes de tiburón registrados, así que busca señales. Donde no haya ninguna, el tráfico que viene por tu derecha pasa primero.",
      order: [
        "El tráfico que viene por la derecha, sea una bici o un coche.",
        "Después, entre el tráfico que viene de direcciones opuestas: el tráfico que sigue recto.",
        "Por último: el tráfico que gira a la izquierda atravesando el tráfico que viene de frente.",
      ],
      takeaway:
        "¿Sin señales, sin dientes, sin semáforos? Quien viene por la derecha pasa primero, sea bici o coche.",
    },
  },
  lessons: {
    sharkteeth: {
      title: "Dientes de tiburón y ceda el paso",
      intro:
        "Aquí una calle lateral desemboca en una vía con más tráfico. Los triángulos blancos del suelo indican a quien sale de la calle lateral (tú incluido) que debe esperar.",
      order: [
        "Los coches y ciclistas que ya circulan por la vía principal.",
        "Cualquiera que salga de la calle lateral: espera detrás de los dientes de tiburón hasta que esté despejado.",
      ],
      takeaway:
        "Dientes que apuntan hacia ti = esperas a todos los que circulan por la vía a la que te incorporas.",
      looks:
        "Una fila de triángulos blancos pintados de lado a lado de la calzada, justo antes de que se una a otra vía. Sus puntas miran hacia el tráfico que tiene que esperar. A menudo hay al lado una señal con un triángulo rojo invertido.",
      purpose:
        "Te indican que cedas el paso. Deja pasar primero a todos los que circulan por la vía a la que te incorporas, bicis y coches por igual, y sigue solo cuando esté despejado.",
      tip: "Piensa en la boca abierta de un tiburón: ahí no te metes. Si las puntas te apuntan a ti, esperas.",
      sketchAlt:
        "Boceto de una calle lateral que desemboca en una vía principal. Una fila de triángulos blancos de lado a lado de la calle lateral apunta hacia una bici amarilla, que espera mientras un coche pasa por la vía principal.",
    },
    roundabout: {
      title: "Rotonda con anillo ciclista",
      intro:
        "Los ciclistas tienen su propio anillo rojo alrededor de la rotonda. En la ciudad, los coches suelen tener que esperarte, pero fíjate siempre en las marcas.",
      order: [
        "Los ciclistas del anillo rojo.",
        "Los coches que ya están en la rotonda; al salir, esperan a los del anillo.",
        "Los coches que esperan para entrar.",
      ],
      takeaway:
        "Circula en sentido contrario a las agujas del reloj, fíjate en los dientes y extiende el brazo al salir.",
      looks:
        "Una isleta redonda alrededor de la cual gira el tráfico. En Groningen, a menudo una pista bici roja la rodea por fuera como un anillo, con dientes de tiburón donde las calles la cruzan.",
      purpose:
        "Todo el mundo gira en sentido contrario a las agujas del reloj, así que nadie viene de frente hacia otro. En la ciudad, los coches que cruzan la pista bici roja suelen tener dientes de tiburón delante y te esperan. Fuera de la ciudad, en cambio, a menudo son las bicis de la pista bici roja las que esperan a los coches, así que fíjate siempre hacia dónde apuntan los dientes.",
      tip: "Rodea la isleta en sentido contrario a las agujas del reloj y deja que los dientes te digan quién espera.",
      sketchAlt:
        "Boceto de una rotonda rodeada por una pista bici roja. En cada calle, los dientes de tiburón apuntan hacia los coches, y una bici amarilla da la vuelta por la pista bici roja.",
    },
    equal: {
      title: "Prioridad a la derecha",
      intro:
        "Un cruce tranquilo de una zona residencial, sin señales, sin semáforos y sin marcas. Imagina que llegas en bici desde el sur, la parte de abajo del dibujo: una sola norma sencilla decide quién pasa.",
      order: [
        "El tráfico que viene por tu derecha, por el ramal este.",
        "Tú, que llegas desde el sur.",
        "El tráfico que viene por tu izquierda, por el ramal oeste: te espera a ti.",
      ],
      takeaway:
        "¿Sin señales ni dientes? Quien viene por tu derecha pasa primero, sea bici o coche.",
      looks:
        "Nada de nada: ni señales, ni dientes de tiburón, ni semáforos. Solo dos calles tranquilas que se cruzan.",
      purpose:
        "Cuando nada indica quién pasa primero, pasa primero el tráfico que viene por tu derecha. La norma es la misma para bicis y coches, así que un coche que llega por tu izquierda te espera.",
      tip: "¿No ves nada? Mira a la derecha. Quien viene por tu derecha pasa primero.",
      sketchAlt:
        "Boceto de dos calles que se cruzan sin marcas. Una bici amarilla llega desde abajo y espera a un coche que viene por su derecha.",
    },
    allgreen: {
      title: "Verde en todas las direcciones",
      intro:
        "Una especialidad de Groningen: todos los semáforos para bicis se ponen en verde a la vez mientras todos los coches esperan. Durante unos segundos, el cruce es tuyo.",
      order: [
        "Todos los ciclistas, desde todas las direcciones a la vez. Cuando se encuentran dos ciclistas, pasa primero el que viene por la derecha.",
        "Los coches: se quedan detrás de sus líneas de detención hasta que termina la fase de las bicis.",
      ],
      takeaway:
        "Todas las bicis pasan a la vez: cruza como quieras, pero estad atentos unos a otros.",
      looks:
        "Un cruce con semáforos donde todos los semáforos para bicis se ponen en verde a la vez, mientras todos los de los coches siguen en rojo.",
      purpose:
        "Durante un rato, el cruce es solo para bicis, así que puedes cruzar en cualquier dirección sin coches que giren delante de ti. Aquí ningún ciclista pasa antes que otro, ni siquiera el que viene por la derecha, así que miraos y dejaos sitio.",
      tip: "Todas las bicis en verde, todos los coches en rojo. Entonces mira a los demás ciclistas y poneos de acuerdo en quién pasa primero.",
      sketchAlt:
        "Boceto de un cruce con semáforos. Llegan bicis por los cuatro lados en verde, mientras los coches esperan en rojo detrás de las líneas blancas de detención.",
    },
    fietsstraat: {
      title: "Calle ciclista",
      intro:
        "Una calle pensada para las bicis en la que los coches pueden entrar como invitados. La reconocerás por el pavimento rojo de bordillo a bordillo.",
      order: [
        "Los ciclistas que circulan por la calle ciclista.",
        "Un coche en la calle ciclista: es un invitado y va a tu ritmo.",
        "El tráfico de la calle que cruza: los dientes de tiburón le indican que espere.",
      ],
      takeaway: "En una calle ciclista, el ritmo lo marcas tú; los coches van detrás.",
      looks:
        "Una calle pavimentada en rojo de un lado a otro. Al principio suele haber una señal que dice «fietsstraat» (calle ciclista) y «auto te gast» (los coches son invitados).",
      purpose:
        "La calle está pensada para las bicis, y se espera que los coches se queden detrás de ti en lugar de adelantarte a la fuerza. La señal no es una señal de tráfico oficial, así que siguen valiendo las normas de prioridad de siempre.",
      tip: "Roja de lado a lado: una calle para bicis, con los coches como invitados.",
      sketchAlt:
        "Boceto de una calle roja de lado a lado. Una bici amarilla va por el centro y un coche la sigue por detrás.",
    },
    bikebox: {
      title: "Avanzabici y ángulo muerto",
      intro:
        "En estos semáforos, los ciclistas tienen una zona de espera roja delante de los coches: busca en el dibujo los recuadros rojos con una bicicleta blanca. Esperar ahí hace que te vean, sobre todo los conductores de camiones.",
      order: [
        "El tráfico de la vía que cruza, mientras tu semáforo está en rojo.",
        "Cuando tu semáforo se pone en verde: los ciclistas que esperan en el recuadro rojo salen primero.",
        "Los coches y camiones que están detrás del recuadro van después.",
      ],
      takeaway:
        "Espera en el avanzabici, donde los conductores pueden verte, nunca al lado de un camión.",
      looks:
        "En los semáforos, una zona roja con una bici blanca pintada, delante de la línea donde paran los coches. Un carril bici lleva hasta ella.",
      purpose:
        "Esta zona roja es el avanzabici. Con el semáforo en rojo, esperas en ella, delante de los coches, donde los conductores pueden verte. El sitio justo al lado de la parte delantera del camión, donde va sentado el conductor, se llama ángulo muerto. Ahí el conductor no puede ver una bici.",
      tip: "Espera delante del camión, nunca a su lado. Si no ves al conductor, el conductor no te ve a ti.",
      sketchAlt:
        "Boceto de un recuadro rojo con una bici blanca, delante de una línea de detención. Una bici amarilla espera en el recuadro y un camión espera detrás de la línea. Una zona sombreada al lado del camión muestra dónde su conductor no puede ver.",
    },
  },
  galleries: {
    main: {
      title: "Seis cruces reales, de fácil a difícil",
      description:
        "Lugares reales de Groningen, cada uno con algo más de tráfico que el anterior. Elige una imagen para abrir su dibujo.",
      levels: ["Para empezar", "Fácil", "Intermedio", "Concurrido", "Difícil", "El más difícil"],
    },
    sharkteeth: {
      title: "Seis cruces con dientes de tiburón",
      description:
        "Lugares reales de Groningen donde los triángulos blancos indican a alguien que debe esperar, desde una sola fila de dientes hasta muchas. Elige una imagen para abrir su dibujo.",
      levels: [],
    },
    roundabout: {
      title: "Seis rotondas",
      description:
        "Rotondas reales de Groningen, desde un anillo sencillo hasta otras con pistas bici y pasos por todo alrededor. Elige una imagen para abrir su dibujo.",
      levels: [],
    },
    equal: {
      title: "Seis cruces sin dientes ni semáforos",
      description:
        "Lugares reales de Groningen sin dientes de tiburón, líneas de detención ni semáforos en los datos del mapa. Las señales no están registradas, así que compruébalas en la calle. Elige una imagen para abrir su dibujo.",
      levels: [],
    },
    allgreen: {
      title: "Seis cruces con semáforos",
      description:
        "Cruces reales con semáforos en Groningen. Los datos del mapa no registran cuáles dan verde a todos los ciclistas a la vez: busca la señal en la calle. Elige una imagen para abrir su dibujo.",
      levels: [],
    },
    fietsstraat: {
      title: "Seis cruces en calles ciclistas",
      description:
        "Lugares reales de Groningen donde una calle ciclista se cruza con otras calles. Elige una imagen para abrir su dibujo.",
      levels: [],
    },
    bikebox: {
      title: "Seis semáforos donde esperan las bicis",
      description:
        "Los cuatro primeros tienen un avanzabici en los datos del mapa, dibujado en rojo delante de los coches. Los dos últimos son semáforos con carril bici donde no hay ningún avanzabici registrado: compruébalo en la calle. Elige una imagen para abrir su dibujo.",
      levels: [],
    },
  },
  resources: {
    fietsfriend: {
      title: "FietsFriend: ir en bici con confianza",
      description:
        "La iniciativa FietsFriend de IWCN ayuda a aprender a ir en bici, a entender las normas de tráfico neerlandesas y a descubrir la ciudad en bici. Visita su página para informarte sobre el FietsFriend Festival y sobre cómo pedir clases de bici individuales.",
      format: "Iniciativa ciclista y clases",
      action: "Descubrir FietsFriend",
    },
    "traffic-in-the-netherlands": {
      title: "El tráfico en los Países Bajos: caminar e ir en bici con seguridad",
      description:
        "Un folleto ilustrado para personas recién llegadas a los Países Bajos. Explica las normas más importantes para circular a pie y en bici, con el texto en neerlandés, árabe, inglés, francés y tigriña.",
      format: "PDF, 52 páginas, unos 10 MB",
      action: "Abrir el folleto",
    },
  },
};

import type { Messages } from "./en";

/** The site text in Papiamento (Papiamentu as written in Curaçao and Bonaire, the official orthography). Same shape as en.ts; `{name}` slots are filled in at run time. */
export const pap: Messages = {
  ui: {
    siteTagline: "Kore baiskel sabi na Groningen",
    homeLabel: "Fietswijs, pàgina prinsipal",
    viewsLabel: "Vista",
    tabLearn: "Siña",
    tabLearnMore: " lo básiko",
    tabExplore: "Eksplorá",
    tabExploreMore: " henter e mapa",
    tabPlan: "Planifiká",
    tabResources: "Rekurso",
    languageLabel: "Idioma",
    disclaimerTitle: "Aviso legal.",
    disclaimer:
      "Fietswijs ta un yudansa pa siña; e no ta un fuente ofisial i e no ta konseho legal. E dibuhonan ta trahá ku datos di kaya ku boluntario a mapiá, i nan por ta inkompleto òf no aktualisá; e outonan i e baiskel “Abo” ta ehempel, no tráfiko real di e momento. Riba kaya, semper sigui e bòrchinan, lusnan di tráfiko i markanan riba kaminda ku ta realmente einan, i e reglanan di tráfiko hulandes, i kore baiskel bou di bo mes riesgo.",
    translationNote:
      "E pàgina aki ta un tradukshon di e website na ingles. Den kaso di duda, e teksto na ingles ta konta.",
    bikeSpaceKey: "Liña kòrá = kaminda di baiskel, faha di baiskel i kaya di baiskel",
    notFoundTitle: "No a haña e pàgina",
    notFoundText: "E pàgina ku bo ta buska no ta eksistí òf a kambia di lugá.",
    goHome: "Bai na pàgina prinsipal",
    errorTitle: "E pàgina aki no a karga",
    errorText:
      "Algu a bai robes na nos banda. Bo por purba karga e pàgina di nobo òf bai bèk na pàgina prinsipal.",
    tryAgain: "Purba atrobe",
    mapLabel: "Mapa di Groningen",
    mapLoading: "Kargando e mapa di Groningen…",
    mapFailed:
      "No por a karga e mapa awor aki. Bo por habri tur kos ainda for di e lista banda di dje.",
    stepsCounter: "{done} di {total} paso",
    exploredCounter: "{count} eksplorá",
    progressSaveFailed:
      "E navegador aki no por a warda bo progreso. E ta keda solamente te ora bo sali for di e pàgina aki.",
    stepPinTitle: "Paso {number}: {title}",
    backToSixJunctions: "Bèk na e seis krusadanan",
    backToNamed: "Bèk na {name}",
    backToTheJunction: "e krusada",
    backToMap: "Bèk na e mapa",
    backToSteps: "Bèk na e pasonan",
    exploreTitle: "Awor eksplorá e kos real.",
    exploreIntro:
      "Kada punto riba e mapa ta un krusada real na Groningen — i bo por klek tambe riba kualke otro krusada di kaya. Klek riba un pa mira kon e ta parti, den kua direkshon e tráfiko ta move, i kiko kada baan i marka ta nifiká.",
    dotsTitle: "Kiko e puntonan ta nifiká",
    dotsHintBefore: "Skohe un tipo pa mustra solamente e puntonan ei. E",
    dotsHintAfter: "ta habri e ehempel ku splikashon pa e tipo ei.",
    exampleLabel: "Ehempel: {kind}",
    seeWorkedExample: "Mira e ehempel ku splikashon",
    exploredKey: "Bèrdè = bo a eksplorá esaki kaba",
    showAllKinds: "Mustra tur tipo",
    openByName: "Habri un krusada pa su nòmber",
    chooseJunction: "Skohe un krusada…",
    learnTitle: "Siña e reglanan hulandes pa baiskel den seis paso.",
    learnIntro:
      "Pasa den e seis krusadanan numerá riba e mapa di Groningen. Kada un ta habri un dibuho — pasa ku bo mouse riba e markanan i bòrchinan òf toka nan pa sa kiko nan ta nifiká.",
    done: "kla",
    seeMoreHarder: "Mira mas: seis krusada mas difísil",
    allDoneTitle: "Bo a kaba tur seis paso!",
    allDoneText:
      "Bo ta kla pa e kos real? Mira kon {count} krusada rònt Groningen ta parti di bèrdat.",
    continueToMap: "Sigui na e mapa kompleto",
    skipSteps: "Salta e pasonan",
    comingSoonTitle: "Pronto",
    comingSoonText:
      "Nos no a dibuhá e lugá aki ainda. Purba klek mes riba un krusada di dos kaya, òf skohe un di e puntonan riba e mapa.",
    stepEyebrow: "Paso {step} di {total} · {dutch}",
    explainerLooks: "Kon e ta parse",
    explainerPurpose: "Pa kiko e ta sirbi",
    explainerTip: "Kon pa kòrda",
    readMore: "Lesa mas",
    wikipediaEnglish: "Wikipedia, na ingles",
    wikipediaDutch: "Wikipedia, na hulandes",
    sketchLabel: "Dibuho di ehempel, no un lugá real",
    realJunction: "Mira e krusada real",
    backToSketch: "Bèk na e dibuho di ehempel",
    seeMoreExamples: "Mira mas: seis ehempel real",
    nextStep: "Siguiente: paso {step}",
    finishSteps: "Kaba e seis pasonan",
    pictureFailed: "No por a karga e potrèt",
    drawingThumb: "Dibuhando…",
    legendYou: "Abo",
    legendBikes: "Baiskel",
    legendCars: "Outo",
    legendBikeSpace: "Espasio pa baiskel",
    legendRoad: "Kaminda",
    legendFootpath: "Kaminda pa peaton",
    switchesSaveFailed:
      "E navegador aki no por a warda e opshonnan ku bo a skohe pa otro bentana òf pa bo siguiente bishita.",
    visitSaveFailed:
      "E navegador aki no por a warda ku bo a eksplorá e krusada aki pa bo siguiente bishita.",
    overlayVisibility: "Kiko ta mustra riba e dibuho",
    annotations: "Anotashon",
    traffic: "Tráfiko",
    drawingLoading: "Dibuhando e krusada…",
    drawingFailed: "No por a karga e dibuho aki.",
    remember: "Kòrda",
    markings: "Marka",
    priority: "Preferensia",
    markingsHint:
      "Pasa ku bo mouse riba òf toka un baan, marka òf lèter den e dibuho — òf skohe un aki bou.",
    whoGoesFirst: "Ken ta bai promé",
    numbersStep: "E numbernan den e dibuho ta mustra unda kada un ta.",
    numbersTeeth: "E numbernan den e dibuho ta mustra esaki na kada fila di djente di tribon.",
    drawingCredit:
      "Nort ta ariba. E strepinan ku ta move ta mustra direkshon di tráfiko; e baiskel hel ta abo, i e outonan ta ehempel, no tráfiko real di e momento. Dibuhá segun e struktura real di e kayanan; markanan ku no ta registrá den e datos di mapa no ta aparesé. ©",
    osmContributors: "kontribuidónan di OpenStreetMap",
    drawingOf: "Dibuho di {name}",
    sceneYou: "Abo",
    viewChoice: "Dibuho, mapa òf vista di kaya",
    viewDrawing: "Dibuho",
    viewMap: "Mapa",
    viewStreet: "Vista di kaya",
    streetLoading: "Kargando vista di kaya…",
    streetNone: "Google no tin potrèt di vista di kaya di e lugá aki.",
    streetFailed: "No por a karga vista di kaya awor aki.",
    streetViewOf: "Vista di kaya di {name}",
    openInGoogleMaps: "Habri e lugá aki den Google Maps",
    openInOpenStreetMap: "Habri e lugá aki den OpenStreetMap",
    aerialPhoto: "Potrèt aéreo",
    mapOrAerialPhoto: "Mapa òf potrèt aéreo",
    zoomIn: "Zoom aden",
    zoomOut: "Zoom afó",
    bikeData: "Datos di baiskel",
    mapOf: "Mapa di {name}",
    smallMapLoading: "Kargando e mapa…",
    smallMapFailed: "No por a karga e mapa awor aki.",
    nearJunction: "Serka di {name}",
    spotOnMap: "Un lugá riba e mapa",
    sharedWithCars: "Kompartí ku outo",
    chipSignals: "lus di tráfiko",
    chipRoundabout: "rotonde",
    chipPriority: "djente di tribon",
    bikeBox: "kaha di baiskel",
    storeFailed:
      "E navegador aki no a warda e ruta. Wak si e ajustenan di bo navegador ta permití e sitio aki warda datos (cookies i datos di sitio).",
    savedOnDevice: "Wardá riba e aparato aki.",
    routeDeleted: "Ruta kitá.",
    startPin: "Salida: {name}",
    endPin: "Destino: {name}",
    savedCounter: "{count} wardá",
    planTitle: "Planifiká un biahe, mira kiko lo bo topa.",
    planIntro:
      "Skohe unda bo ta kuminsá (A) i unda bo ta bai (B) — for di e listanan, klek riba e mapa, òf buska un adrès: e promé klek riba e mapa ta pone A, e siguiente ta pone B. E ruta ta preferá kaminda di baiskel i kaya di baiskel, i e ta mustra e reglanan di baiskel ku lo bo mester sa riba kaminda.",
    entryOptions: "Opshon pa yena e ruta",
    chooseJunctions: "Skohe krusada",
    enterAddresses: "Yena adrès",
    fromAddress: "Adrès di salida (A)",
    toAddress: "Adrès di destino (B)",
    addressesFrom: "Adrès na Groningen for di",
    addressesHelp:
      ". Skohe un resultado, despues hasi meskos pa e otro punta. E ruta ta kuminsá òf kaba na e kaya mas serka kaminda baiskel por kore.",
    from: "For di (A)",
    to: "Te (B)",
    swap: "Kambia",
    clear: "Limpia",
    routeDots: "Puntonan di krusada riba e ruta",
    routeDotsText: "Punto = krusada riba bo ruta. Klek riba un pa mira su dibuho.",
    networkFailed: "No por a karga e datos di kaya pa planifiká.",
    workingOut: "Kalkulando bo ruta…",
    noRoute:
      "Nos no por a haña un manera pa kore baiskel entre e dos lugánan aki. Purba un lugá mas serka di un kaya.",
    yourRoute: "Bo ruta",
    routeSummary:
      "mas o ménos {minutes} min na un velosidat trankil · {share}% riba espasio pa baiskel",
    chipWithBox: "ku kaha di baiskel",
    alongRoute: "Riba bo ruta",
    alongHint: "For di A te B. Skohe un krusada pa habri su dibuho.",
    smallerOne:
      "Bo ta pasa tambe 1 krusada mas chikí sin lus òf djente di tribon registrá: wak pa bòrchi, i si no tin ningun, tráfiko ku ta bini for di banda drechi ta bai promé. ",
    smallerMany:
      "Bo ta pasa tambe {count} krusada mas chikí sin lus òf djente di tribon registrá: wak pa bòrchi, i si no tin ningun, tráfiko ku ta bini for di banda drechi ta bai promé. ",
    shortLeftOut: "Pidanan mas kòrtiku ku {length} no ta den e lista.",
    knowOnRide: "Kiko bo mester sa riba e biahe aki",
    saveThisRoute: "Warda e ruta aki",
    saveRoute: "Warda ruta",
    browserOnly: "Pa awor, rutanan ta wardá solamente den e navegador aki.",
    savedRoutes: "Rutanan wardá",
    nothingSaved:
      "Ainda bo no a warda nada. Planifiká un ruta i warda e, pa bo haña e aki otro biaha.",
    deleteRoute: "Kita {name}",
    backToRoute: "Bèk na e ruta",
    addressPlaceholder: "Kaya i number di kas na Groningen",
    searching: "Buskando…",
    findStart: "Buska adrès di salida",
    findDestination: "Buska adrès di destino",
    noAddresses: "No a haña ningun adrès na Groningen. Purba ku nòmber di e kaya i number di kas.",
    addressFailed:
      "No por a karga e búskeda di adrès. Purba atrobe, òf skohe un krusada òf un lugá riba e mapa.",
    searchingAddresses: "Buskando adrès na Groningen…",
    currentLocation: "Lugá skohí: {name}",
    chooseResult: "Skohe un resultado di búskeda pa fiha e lugá aki.",
    addressResults: "Resultado di búskeda pa {label}",
    resourcesTitle: "Rekurso",
    resourcesIntro:
      "Mas lektura tokante reglanan di tráfiko hulandes, trahá pa otro hende. Kada link ta habri nan mes website den un tab nobo.",
    opensNewTab: "(ta habri den un tab nobo)",
    servedBy: " · for di e website di {host}",
    noticeTitle: "Material di terseru i ningun afiliashon",
    noticeSummary:
      "Proyekto independiente, no afiliá ku IWCN, Verkeerswijzer Groningen ni University of Twente. E materialnan ku link ta pertenesé na nan doñonan.",
    noticeMore: "Lesa e aviso kompleto",
    notice1:
      "Fietswijs ta un proyekto independiente di enseñansa. E no ta afiliá ku, apoyá pa, patrosiná pa, ni konektá di ningun otro manera ku University of Twente, Verkeerswijzer Groningen, International Welcome Center North (IWCN), ni ningun otro organisashon òf persona kende su material ta menshoná òf tin link riba e pàgina aki, i ningun di nan no a revisá ni aprobá Fietswijs.",
    notice2:
      "Tur material ku tin link, inkluso su teksto, ilustrashon, nòmber i logo, ta propiedat di su doñonan respektivo i por ta protehá pa derechi di outor, marka registrá i otro derechinan di propiedat intelektual. Fietswijs no ta hospedá, kopiá ni kambia e material aki; e ta duna solamente un link na e lugá kaminda e ta publiká. Nòmber di organisashon i título di obra ta wòrdu usá solamente pa identifiká e fuente di kada artíkulo. No ta otorgá ni implisá ningun lisensia ni otro derechi pa usa ningun parti di dje.",
    notice3:
      "Link ta wòrdu ofresé solamente komo informashon. Un link no ta nifiká ku Fietswijs ta apoyá e organisashon ku tin link, su opinionnan òf su servisionan. Fietswijs no ta kontrolá, i no ta aseptá ningun responsabilidat ni obligashon legal pa, e kontenido, eksaktitut, kompletesa, disponibilidat òf siguridat di kualke material òf website ku tin link, ni pa kualke pèrdida òf daño ku ta resultá di su uso. Ora bo bishitá e website ku tin link, su kondishonnan di uso i su maneho di privasidat ta konta.",
    noticeTranslation:
      "E aviso aki ta un tradukshon. Den kaso di kualke diferensia entre e tradukshon aki i e version na ingles, e version na ingles ta prevalesé.",
  },
  parts: {
    roundabout: {
      label: "Rotonde",
      description:
        "Tur hende ta kore rònt kontra direkshon di oloshi, inkluso baiskel. Tráfiko ku ta riba e rotonde kaba ta bai promé ku tráfiko ku ta drenta. Saka bo brasa drechi promé ku bo sali for di e rotonde.",
    },
    signals: {
      label: "Lus di tráfiko",
      description:
        "Sigui e lus chikí ku e símbolo di baiskel, no e lus grandi pa outo. Na hopi krusada na Groningen tur lus di baiskel ta bira bèrdè na mes momento (“Tegelijk groen”), asina ku siklistanan por krusa den kualke direkshon tur na mes tempu.",
    },
    teeth: {
      label: "Djente di tribon",
      description:
        "Un fila di triángulo blanku atraves di un baan. Esun ku e puntanan ta mustra na su banda mester duna preferensia na tur tráfiko riba e kaminda òf pasada dilanti di dje. Bo no tin mester para si no tin nada ta bini.",
    },
    stop: {
      label: "Liña di stop",
      description:
        "Un liña blanku sòlido ku un bòrchi di stop: para kompletamente, tambe riba baiskel, i despues duna preferensia na tur tráfiko ku ta krusa.",
    },
    bikebox: {
      label: "Kaha di baiskel",
      description:
        "Un área kòrá pa baiskel warda, dilanti di e liña di stop di outo. Ora lus ta kòrá, pasa e fila di outo i warda den e kaha, kaminda tur chófer por mira bo; ora e bira bèrdè, abo ta sali promé.",
    },
    cyclepath: {
      label: "Kaminda di baiskel",
      description:
        "Un kaminda kòrá separá for di e outonan. Unda un ta kore banda di e kaminda pa outo, bo mester usa esaki en bes di e kaminda pa outo. E flechanan ta mustra si e ta di un direkshon so òf si baiskel por kore den tur dos direkshon riba dje — den tur dos kaso, keda na banda drechi.",
    },
    bikelane: {
      label: "Faha di baiskel",
      description:
        "Un faha kòrá na kantu di e kaminda. Ku un liña sòlido, outo mester keda afó di dje; ku un liña interumpí, nan por krusa e pa un ratu kòrtiku. Ningun hende no por parkia riba dje.",
    },
    fietsstraat: {
      label: "Kaya di baiskel",
      description:
        "Henter e kaya ta kòrá i trahá pa baiskel; outo por drenta komo invitado. Ta spera ku chófernan ta keda tras di bo i maneha ku poko velosidat.",
    },
    contra: {
      label: "Un direkshon, ku eksepshon di baiskel",
      description:
        "Outo por kore den un direkshon so akinan, pero un bòrchi ku “uitgezonderd” (esta, ‘ku eksepshon di’) i un baiskel ta permití bo kore kontra e direkshon di tráfiko. Keda bon na banda drechi — chófernan por no spera bo.",
    },
    zebra: {
      label: "Pasada di zebra",
      description:
        "Peatonnan ku ta riba e zebra, òf ku klaramente ta bai stap riba dje, ta bai promé — promé ku outo i promé ku abo riba baiskel.",
    },
    mainroad: {
      label: "Kaminda prinsipal",
      description:
        "E kaminda pa outo, bùs i trùk, ku ta kore na banda drechi. Si tin un kaminda di baiskel òf faha di baiskel banda di dje, ei ta unda bo ta kore.",
    },
    street: {
      label: "Kaya lokal",
      description:
        "No tin espasio separá pa baiskel: bo ta kompartí e kaya i keda na banda drechi. Unda un kaya lokal ta topa ku otro kaminda sin bòrchi ni djente di tribon, tráfiko ku ta bini for di banda drechi ta bai promé.",
    },
    bus: {
      label: "Baan di bùs",
      description:
        "Reservá pa bùs. No kore baiskel riba dje, i ora bo krusa un, kòrda ku bùsnan ta lihé, nan no ta hasi hopi zonido i hopi biaha nan tin nan mes lus di tráfiko.",
    },
    footpath: {
      label: "Kaminda pa peaton",
      description:
        "Solamente pa peaton. No ta permití kore baiskel riba trotoar — baha for di bo baiskel i kana kuné si bo mester usa e trotoar.",
    },
  },
  kinds: {
    roundabout: {
      label: "Rotonde",
      intro:
        "Tur hende ta kore rònt kontra direkshon di oloshi aki. Den stat, siklistanan riba e sírkulo kòrá normalmente ta bai promé ku outo ku ta drenta òf sali — unda tin djente di tribon, nan ta mustra ken mester warda.",
      order: [
        "Siklistanan riba e sírkulo kòrá i outonan ku ta bai rònt riba e rotonde.",
        "Outonan ku ta sali for di e rotonde, ora no tin siklista riba e sírkulo dilanti di nan.",
        "Tráfiko ku ta warda pa drenta e rotonde.",
      ],
      takeaway:
        "Kore kontra direkshon di oloshi, wak pa kua banda e djentenan ta mustra, i duna señal promé ku bo sali.",
    },
    signals: {
      label: "Krusada ku lus di tráfiko",
      intro:
        "Lus di tráfiko ta disidí ken ta bai aki. Wak e lusnan chikí pa baiskel en bes di e lusnan grandi pa outo.",
      order: [
        "Esun ku tin lus bèrdè.",
        "Entre esnan ku tin bèrdè: tráfiko ku ta sigui stret, i peatonnan ku ta krusa.",
        "Tráfiko ku ta dobla atraves di nan — e ta laga e otronan pasa promé.",
      ],
      takeaway:
        "Warda bo mes lus di baiskel — i ora e ta bèrdè, sigui tene kuidou ku tráfiko ku ta dobla.",
    },
    priority: {
      label: "Krusada ku preferensia",
      intro:
        "No tin lus di tráfiko: e djente di tribon riba suela ta disidí ken ta bai promé. Si e puntanan ta mustra na bo banda, abo ta warda.",
      order: [
        "Tur hende riba e kaminda òf pasada ku no tin djente di tribon — baiskel meskos ku outo.",
        "Tráfiko ku tin e djente di tribon dilanti, ora kaminda ta liber.",
      ],
      takeaway:
        "Djente ta mustra na bo = duna preferensia na tur kos riba e kaminda òf pasada dilanti di bo.",
    },
    plain: {
      label: "Krusada",
      intro:
        "Aki no tin lus ni djente di tribon registrá, pues wak pa bòrchi. Unda no tin ningun, tráfiko ku ta bini for di bo banda drechi ta bai promé.",
      order: [
        "Tráfiko ku ta bini for di banda drechi — sea ta un baiskel òf un outo.",
        "Despues, entre tráfiko ku ta bini for di direkshonnan opuesto: tráfiko ku ta sigui stret.",
        "Último: tráfiko ku ta dobla na robes atraves di tráfiko ku ta bini di enfrente.",
      ],
      takeaway:
        "Sin bòrchi, sin djente, sin lus? Esun ku ta bini for di banda drechi ta bai promé — baiskel òf outo.",
    },
  },
  lessons: {
    sharkteeth: {
      title: "Djente di tribon i duna preferensia",
      intro:
        "Aki un kaya di banda ta yega na un kaminda ku mas tráfiko. E triángulonan blanku riba suela ta bisa esun ku ta sali for di e kaya di banda — abo tambe — pa warda.",
      order: [
        "Outo i siklista ku ta riba e kaminda prinsipal kaba.",
        "Tur hende ku ta sali for di e kaya di banda: nan ta warda tras di e djente di tribon te ora kaminda ta liber.",
      ],
      takeaway:
        "Djente ta mustra na bo = abo ta warda pa tur hende riba e kaminda ku bo ta drenta.",
      looks:
        "Un fila di triángulo blanku pintá atraves di kaminda, djis promé ku e ta yega na otro kaminda. Nan puntanan ta mustra na e tráfiko ku mester warda. Hopi biaha un bòrchi ku un triángulo kòrá ku su punta pabou ta pará banda di nan.",
      purpose:
        "Nan ta bisa bo pa duna preferensia. Laga tur hende riba e kaminda ku bo ta drenta bai promé, baiskel i outo meskos, i sigui kore solamente ora kaminda ta liber.",
      tip: "Pensa riba e boka habrí di un tribon: bo no ta drenta den dje. Si e puntanan ta mustra na bo, abo ta warda.",
      sketchAlt:
        "Dibuho di ehempel di un kaya di banda ku ta yega na un kaminda prinsipal. Un fila di triángulo blanku atraves di e kaya di banda ta mustra na un baiskel hel, ku ta warda miéntras un outo ta pasa riba e kaminda prinsipal.",
    },
    roundabout: {
      title: "Rotonde ku sírkulo pa baiskel",
      intro:
        "Siklistanan tin nan mes sírkulo kòrá rònt di e rotonde. Den stat, normalmente outo mester warda pa bo — pero semper wak e markanan.",
      order: [
        "Siklistanan riba e sírkulo kòrá.",
        "Outonan ku ta riba e rotonde kaba; nan ta warda pa e sírkulo ora nan ta sali.",
        "Outonan ku ta warda pa drenta.",
      ],
      takeaway: "Kore kontra direkshon di oloshi, wak e djentenan, i saka bo brasa ora bo ta sali.",
      looks:
        "Un isla rondó ku tráfiko ta bai rònt di dje. Na Groningen hopi biaha un kaminda di baiskel kòrá ta forma un sírkulo rònt di e banda pafó, ku djente di tribon unda e kayanan ta krusa e.",
      purpose:
        "Tur hende ta kore rònt kontra direkshon di oloshi, asina ningun hende no ta bini stret riba otro. Den stat, outonan ku ta krusa e kaminda di baiskel kòrá normalmente tin djente di tribon dilanti di nan, i nan ta warda pa bo. Pafó di stat, hopi biaha ta e baiskelnan riba e kaminda di baiskel kòrá ku ta warda pa e outonan, pues semper wak pa kua banda e djentenan ta mustra.",
      tip: "Kore rònt di e isla kontra direkshon di oloshi, i laga e djentenan bisa bo ken ta warda.",
      sketchAlt:
        "Dibuho di ehempel di un rotonde ku un kaminda di baiskel kòrá rònt di dje. E djente di tribon riba kada kaminda ta mustra na e outonan, i un baiskel hel ta kore rònt riba e kaminda di baiskel kòrá.",
    },
    equal: {
      title: "Banda drechi ta bai promé",
      intro:
        "Un krusada trankil den un bario residensial, sin bòrchi, sin lus i sin marka. Imaginá bo ta bini riba baiskel for di zùit, e banda abou di e dibuho: un regla simpel ta disidí ken ta bai.",
      order: [
        "Tráfiko ku ta bini for di bo banda drechi, riba e kaya na banda ost.",
        "Abo, ku ta bini riba baiskel for di zùit.",
        "Tráfiko ku ta bini for di bo banda robes, riba e kaya na banda wèst — e ta warda pa bo.",
      ],
      takeaway:
        "Sin bòrchi ni djente? Esun ku ta bini for di bo banda drechi ta bai promé — baiskel òf outo.",
      looks:
        "Nada mes: no tin bòrchi, no tin djente di tribon i no tin lus di tráfiko. Djis dos kaya trankil ku ta krusa otro.",
      purpose:
        "Ora nada no ta bisa ken ta bai promé, tráfiko ku ta bini for di bo banda drechi ta bai promé. E regla ta meskos pa baiskel i pa outo, pues un outo ku ta bini for di bo banda robes ta warda pa bo.",
      tip: "Nada pa mira? Wak banda drechi. Esun ku ta bini for di bo banda drechi ta bai promé.",
      sketchAlt:
        "Dibuho di ehempel di dos kaya ku ta krusa otro sin marka. Un baiskel hel ta bini for di abou i ta warda pa un outo ku ta bini for di su banda drechi.",
    },
    allgreen: {
      title: "Bèrdè pa tur direkshon",
      intro:
        "Un spesialidat di Groningen: tur lus di baiskel ta bira bèrdè na mes momento, miéntras tur outo ta warda. Pa algun sekònde e krusada ta di bo.",
      order: [
        "Tur siklista, for di tur direkshon na mes momento. Ora dos siklista topa, esun ku ta bini for di banda drechi ta pasa promé.",
        "Outonan: nan ta keda tras di nan liña di stop te ora e fase di baiskel kaba.",
      ],
      takeaway:
        "Tur baiskel ta bai huntu — krusa den kualke direkshon ku bo ke, pero tene kuidou ku otro.",
      looks:
        "Un krusada ku lus di tráfiko kaminda tur lus di baiskel ta bira bèrdè na mes momento, miéntras tur lus di outo ta keda kòrá.",
      purpose:
        "Pa un ratu kòrtiku e krusada ta pa baiskel so, asina bo por krusa den kualke direkshon sin outo ku ta dobla atraves di bo kaminda. Aki ningun siklista no ta bai promé ku otro, ni esun ku ta bini for di banda drechi, pues wak otro i duna otro lugá.",
      tip: "Tur baiskel bèrdè, tur outo kòrá. Despues wak e otro siklistanan i bini di akuerdo ken ta bai promé.",
      sketchAlt:
        "Dibuho di ehempel di un krusada ku lus di tráfiko. Baiskel ta bini for di tur kuater banda ku lus bèrdè, miéntras outonan ta warda na lus kòrá tras di e liñanan blanku kaminda nan ta para.",
    },
    fietsstraat: {
      title: "Kaya di baiskel",
      intro:
        "Un kaya trahá pa baiskel, kaminda outo por drenta komo invitado. Bo ta rekonosé e na e superfisie kòrá, di un trotoar te na e otro.",
      order: [
        "Siklistanan ku ta kore lo largu di e kaya di baiskel.",
        "Un outo riba e kaya di baiskel — un invitado, e ta sigui bo velosidat.",
        "Tráfiko riba e kaya ku ta krusa: e djente di tribon ta bisa nan pa warda.",
      ],
      takeaway: "Riba un kaya di baiskel abo ta disidí e velosidat; outo ta sigui.",
      looks:
        "Un kaya kompletamente kòrá, di un banda te na e otro. Na e kuminsamentu hopi biaha tin un bòrchi ku ta bisa “fietsstraat” (kaya di baiskel) i “auto te gast” (outo ta invitado).",
      purpose:
        "E kaya ta trahá pa baiskel, i ta spera ku outonan ta keda tras di bo en bes di forsa pasa bo. E bòrchi no ta un bòrchi di tráfiko ofisial, pues e reglanan normal di ken ta bai promé ta konta ainda.",
      tip: "Kòrá di un banda te na e otro: un kaya pa baiskel, ku outo komo invitado.",
      sketchAlt:
        "Dibuho di ehempel di un kaya ku ta kòrá di un banda te na e otro. Un baiskel hel ta kore meimei, i un outo ta sigui tras di dje.",
    },
    bikebox: {
      title: "Kaha di baiskel i ángulo morto",
      intro:
        "Na e lusnan aki siklistanan tin un área kòrá pa warda dilanti di e outonan — buska e kahanan kòrá ku un baiskel blanku den e dibuho. Si bo warda einan, hende por mira bo, spesialmente chófernan di trùk.",
      order: [
        "Tráfiko riba e kaminda ku ta krusa, miéntras bo lus ta kòrá.",
        "Ora bo lus bira bèrdè: siklistanan ku ta warda den e kaha kòrá ta sali promé.",
        "Outo i trùk tras di e kaha ta sigui.",
      ],
      takeaway: "Warda den e kaha, kaminda chófernan por mira bo, i nunka banda di un trùk.",
      looks:
        "Na lus di tráfiko, un área kòrá ku un baiskel blanku pintá aden, dilanti di e liña kaminda outonan ta para. Un faha di baiskel ta hiba te na dje.",
      purpose:
        "E área kòrá aki ta e kaha di baiskel. Miéntras e lus ta kòrá, bo ta warda aden, dilanti di e outonan, kaminda chófernan por mira bo. E lugá mes banda di e parti dilanti di e trùk, kaminda e chófer ta sinta, ta yama ángulo morto. E chófer no por mira un baiskel einan.",
      tip: "Warda dilanti di e trùk, nunka banda di dje. Si bo no por mira e chófer, e chófer no por mira bo.",
      sketchAlt:
        "Dibuho di ehempel di un kaha kòrá ku un baiskel blanku, dilanti di un liña di stop. Un baiskel hel ta warda den e kaha i un trùk ta warda tras di e liña. Un área sombrá banda di e trùk ta mustra unda su chófer no por mira.",
    },
  },
  galleries: {
    main: {
      title: "Seis krusada real, for di fásil te difísil",
      description:
        "Lugánan real na Groningen, kada un un tiki mas tráfiko ku esun promé. Skohe un potrèt pa habri su dibuho.",
      levels: [
        "Kuminsamentu suave",
        "Fásil",
        "Mediano",
        "Ku hopi tráfiko",
        "Difísil",
        "Mas difísil",
      ],
    },
    sharkteeth: {
      title: "Seis krusada ku djente di tribon",
      description:
        "Lugánan real na Groningen kaminda e triángulonan blanku ta bisa un hende pa warda, for di un fila di djente te hopi. Skohe un potrèt pa habri su dibuho.",
      levels: [],
    },
    roundabout: {
      title: "Seis rotonde",
      description:
        "Rotondenan real na Groningen, for di un sírkulo simpel te rotondenan ku kaminda di baiskel i pasada rònt kompletamente. Skohe un potrèt pa habri su dibuho.",
      levels: [],
    },
    equal: {
      title: "Seis krusada sin djente ni lus",
      description:
        "Lugánan real na Groningen sin djente di tribon, liña di stop ni lus di tráfiko den e datos di mapa. Bòrchinan no ta registrá, pues wak pa nan riba kaya. Skohe un potrèt pa habri su dibuho.",
      levels: [],
    },
    allgreen: {
      title: "Seis krusada ku lus di tráfiko",
      description:
        "Krusadanan real ku lus na Groningen. E datos di mapa no ta registrá kua di nan ta duna tur siklista bèrdè na mes momento — wak pa e bòrchi riba kaya. Skohe un potrèt pa habri su dibuho.",
      levels: [],
    },
    fietsstraat: {
      title: "Seis krusada riba kaya di baiskel",
      description:
        "Lugánan real na Groningen kaminda un kaya di baiskel ta topa ku otro kaya. Skohe un potrèt pa habri su dibuho.",
      levels: [],
    },
    bikebox: {
      title: "Seis lus di tráfiko kaminda baiskel ta warda",
      description:
        "E promé kuater tin un kaha di baiskel den e datos di mapa, dibuhá kòrá dilanti di e outonan. E último dos ta lus ku faha di baiskel kaminda no tin kaha registrá — wak riba kaya. Skohe un potrèt pa habri su dibuho.",
      levels: [],
    },
  },
  resources: {
    fietsfriend: {
      title: "FietsFriend: kore baiskel ku konfiansa",
      description:
        "E inisiativa FietsFriend di IWCN ta yuda hende siña kore baiskel, komprondé e reglanan di tráfiko hulandes i deskubrí e stat riba baiskel. Bishitá nan pàgina pa informashon tokante e FietsFriend Festival i kon pa puntra pa lès individual di kore baiskel.",
      format: "Inisiativa di baiskel i lès",
      action: "Eksplorá FietsFriend",
    },
    "traffic-in-the-netherlands": {
      title: "Tráfiko na Hulanda: kana i kore baiskel sin peliger",
      description:
        "Un foyeto ilustrá pa hende ku a yega Hulanda resientemente. E ta splika e reglanan mas importante pa partisipá den tráfiko na pia i riba baiskel, ku e teksto na hulandes, arabe, ingles, franses i tigriña.",
      format: "PDF, 52 pàgina, mas o ménos 10 MB",
      action: "Habri e foyeto",
    },
  },
};

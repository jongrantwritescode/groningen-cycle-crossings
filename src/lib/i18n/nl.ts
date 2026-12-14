import type { Messages } from "./en";

/** The site text in Dutch. Same shape as en.ts; `{name}` slots are filled in at run time. */
export const nl: Messages = {
  ui: {
    siteTagline: "Fietswijs in Groningen",
    homeLabel: "Fietswijs, naar de startpagina",
    viewsLabel: "Weergaven",
    tabLearn: "Leer",
    tabLearnMore: " de basis",
    tabExplore: "Verken",
    tabExploreMore: " de hele kaart",
    tabPlan: "Plannen",
    tabResources: "Bronnen",
    languageLabel: "Taal",
    disclaimerTitle: "Disclaimer.",
    disclaimer:
      "Fietswijs is een leermiddel, geen officiële bron en geen juridisch advies. De tekeningen zijn gemaakt op basis van straatgegevens die door vrijwilligers in kaart zijn gebracht en kunnen onvolledig of verouderd zijn; de auto’s en de fiets met „Jij” zijn voorbeelden, geen actueel verkeer. Volg op straat altijd de werkelijke verkeersborden, verkeerslichten en wegmarkeringen en de Nederlandse verkeersregels. Je fietst op eigen risico.",
    translationNote:
      "Deze pagina is een vertaling van de Engelse website. Bij twijfel geldt de Engelse tekst.",
    bikeSpaceKey: "Rode lijnen = fietspaden, fietsstroken en fietsstraten",
    notFoundTitle: "Pagina niet gevonden",
    notFoundText: "De pagina die je zoekt bestaat niet of is verplaatst.",
    goHome: "Naar de startpagina",
    errorTitle: "Deze pagina is niet geladen",
    errorText:
      "Er ging bij ons iets mis. Probeer de pagina te vernieuwen of ga terug naar de startpagina.",
    tryAgain: "Opnieuw proberen",
    mapLabel: "Kaart van Groningen",
    mapLoading: "De kaart van Groningen wordt geladen…",
    mapFailed:
      "De kaart kan nu niet worden geladen. Je kunt alles nog steeds openen via de lijst ernaast.",
    stepsCounter: "{done} van {total} stappen",
    exploredCounter: "{count} verkend",
    progressSaveFailed:
      "Deze browser kon je voortgang niet opslaan. Die blijft alleen bewaard tot je deze pagina verlaat.",
    stepPinTitle: "Stap {number}: {title}",
    backToSixJunctions: "Terug naar de zes kruispunten",
    backToNamed: "Terug naar {name}",
    backToTheJunction: "het kruispunt",
    backToMap: "Terug naar de kaart",
    backToSteps: "Terug naar de stappen",
    exploreTitle: "Verken nu de echte straten.",
    exploreIntro:
      "Elke stip op de kaart is een echt kruispunt in Groningen, en je kunt ook op elke andere plek klikken waar straten elkaar kruisen. Klik erop om te zien hoe het kruispunt is ingedeeld, welke kant het verkeer op rijdt en wat elke strook en markering betekent.",
    dotsTitle: "Wat de stippen betekenen",
    dotsHintBefore: "Kies een soort om alleen die stippen te tonen. De knop",
    dotsHintAfter: "opent het uitgewerkte voorbeeld ervan.",
    exampleLabel: "Voorbeeld: {kind}",
    seeWorkedExample: "Bekijk het uitgewerkte voorbeeld",
    exploredKey: "Groen = dit heb je al verkend",
    showAllKinds: "Alle soorten tonen",
    openByName: "Open een kruispunt op naam",
    chooseJunction: "Kies een kruispunt…",
    learnTitle: "Leer de Nederlandse fietsregels in zes stappen.",
    learnIntro:
      "Werk de zes genummerde kruispunten op de kaart van Groningen af. Elk kruispunt opent een tekening: wijs de markeringen en borden aan of tik erop om te ontdekken wat ze betekenen.",
    done: "klaar",
    seeMoreHarder: "Meer zien: zes moeilijkere kruispunten",
    allDoneTitle: "Alle zes stappen klaar!",
    allDoneText:
      "Klaar voor het echte werk? Bekijk hoe {count} kruispunten in Groningen er echt uitzien.",
    continueToMap: "Door naar de hele kaart",
    skipSteps: "Stappen overslaan",
    comingSoonTitle: "Binnenkort",
    comingSoonText:
      "Deze plek hebben we nog niet getekend. Klik precies op een kruising van twee straten, of kies een van de stippen op de kaart.",
    stepEyebrow: "Stap {step} van {total} · {dutch}",
    explainerLooks: "Hoe het eruitziet",
    explainerPurpose: "Waar het voor is",
    explainerTip: "Zo onthoud je het",
    readMore: "Meer lezen",
    wikipediaEnglish: "Wikipedia, in het Engels",
    wikipediaDutch: "Wikipedia, in het Nederlands",
    sketchLabel: "Voorbeeldschets, geen echte plek",
    realJunction: "Bekijk het echte kruispunt",
    backToSketch: "Terug naar de schets",
    seeMoreExamples: "Meer zien: zes echte voorbeelden",
    nextStep: "Volgende: stap {step}",
    finishSteps: "Rond de zes stappen af",
    pictureFailed: "Afbeelding kon niet worden geladen",
    drawingThumb: "Tekenen…",
    legendYou: "Jij",
    legendBikes: "Fietsen",
    legendCars: "Auto’s",
    legendBikeSpace: "Fietsvoorziening",
    legendRoad: "Weg",
    legendFootpath: "Voetpad",
    switchesSaveFailed:
      "Deze browser kon je keuzes voor de schakelaars niet opslaan voor andere pop-ups of je volgende bezoek.",
    visitSaveFailed:
      "Deze browser kon niet opslaan dat je dit kruispunt hebt verkend, dus bij je volgende bezoek is dat niet meer bekend.",
    overlayVisibility: "Wat over de tekening te zien is",
    annotations: "Aanduidingen",
    traffic: "Verkeer",
    drawingLoading: "Het kruispunt wordt getekend…",
    drawingFailed: "Deze tekening kon niet worden geladen.",
    remember: "Onthoud",
    markings: "Markeringen",
    priority: "Voorrang",
    markingsHint:
      "Wijs een strook, markering of letter in de tekening aan of tik erop, of kies er hieronder een.",
    whoGoesFirst: "Wie gaat eerst",
    numbersStep: "De cijfers in de tekening laten zien waar iedereen is.",
    numbersTeeth: "De cijfers in de tekening laten dit zien bij elke rij haaientanden.",
    drawingCredit:
      "Het noorden is boven. Bewegende streepjes tonen de rijrichting van het verkeer; de gele fiets ben jij, en de auto’s zijn voorbeelden, geen actueel verkeer. Getekend naar de echte indeling van de straten; markeringen die niet in de kaartgegevens staan, worden niet getoond. ©",
    osmContributors: "bijdragers aan OpenStreetMap",
    drawingOf: "Tekening van {name}",
    sceneYou: "Jij",
    viewChoice: "Tekening, kaart of Street View",
    viewDrawing: "Tekening",
    viewMap: "Kaart",
    viewStreet: "Street View",
    streetLoading: "Street View wordt geladen…",
    streetNone: "Google heeft geen Street View-foto’s van deze plek.",
    streetFailed: "Street View kan nu niet worden geladen.",
    streetViewOf: "Street View van {name}",
    openInGoogleMaps: "Open deze plek in Google Maps",
    openInOpenStreetMap: "Open deze plek in OpenStreetMap",
    aerialPhoto: "Luchtfoto",
    mapOrAerialPhoto: "Kaart of luchtfoto",
    zoomIn: "Inzoomen",
    zoomOut: "Uitzoomen",
    bikeData: "Fietsgegevens",
    mapOf: "Kaart van {name}",
    smallMapLoading: "De kaart wordt geladen…",
    smallMapFailed: "De kaart kan nu niet worden geladen.",
    nearJunction: "Bij {name}",
    spotOnMap: "Een plek op de kaart",
    sharedWithCars: "Gedeeld met auto’s",
    chipSignals: "verkeerslichten",
    chipRoundabout: "rotonde",
    chipPriority: "haaientanden",
    bikeBox: "fietsopstelstrook",
    storeFailed:
      "Deze browser kon de route niet opslaan. Controleer of je browserinstellingen deze site toestaan gegevens op te slaan (cookies en sitegegevens).",
    savedOnDevice: "Opgeslagen op dit apparaat.",
    routeDeleted: "Route verwijderd.",
    startPin: "Start: {name}",
    endPin: "Eind: {name}",
    savedCounter: "{count} opgeslagen",
    planTitle: "Plan een rit en zie wat je onderweg tegenkomt.",
    planIntro:
      "Kies waar je begint (A) en waar je heen gaat (B): uit de lijsten, door op de kaart te klikken, of zoek een adres. De eerste klik op de kaart zet A, de volgende zet B. De route kiest bij voorkeur fietspaden en fietsstraten, en laat zien welke fietsregels je onderweg nodig hebt.",
    entryOptions: "Manieren om je route in te voeren",
    chooseJunctions: "Kruispunten kiezen",
    enterAddresses: "Adressen invoeren",
    fromAddress: "Vertrekadres (A)",
    toAddress: "Bestemmingsadres (B)",
    addressesFrom: "Adressen in Groningen van",
    addressesHelp:
      ". Kies een resultaat en doe daarna hetzelfde voor het andere eindpunt. Routes beginnen en eindigen op de dichtstbijzijnde straat waar je mag fietsen.",
    from: "Van (A)",
    to: "Naar (B)",
    swap: "Omdraaien",
    clear: "Wissen",
    routeDots: "Stippen voor kruispunten op de route",
    routeDotsText: "Stippen = kruispunten op je route. Klik op een stip om de tekening te zien.",
    networkFailed: "De straatgegevens voor het plannen konden niet worden geladen.",
    workingOut: "Je route wordt berekend…",
    noRoute:
      "We konden geen fietsroute tussen deze twee plekken vinden. Kies een plek dichter bij een straat.",
    yourRoute: "Je route",
    routeSummary: "ongeveer {minutes} min in een rustig tempo · {share}% over fietsvoorzieningen",
    chipWithBox: "met een fietsopstelstrook",
    alongRoute: "Op je route",
    alongHint: "Van A naar B. Kies een kruispunt om de tekening te openen.",
    smallerOne:
      "Je passeert ook 1 kleiner kruispunt zonder vastgelegde verkeerslichten of haaientanden: let op verkeersborden. Zijn die er niet, dan gaat verkeer van rechts voor. ",
    smallerMany:
      "Je passeert ook {count} kleinere kruispunten zonder vastgelegde verkeerslichten of haaientanden: let op verkeersborden. Zijn die er niet, dan gaat verkeer van rechts voor. ",
    shortLeftOut: "Delen van de route korter dan {length} staan niet in de lijst.",
    knowOnRide: "Wat je moet weten voor deze rit",
    saveThisRoute: "Deze route opslaan",
    saveRoute: "Route opslaan",
    browserOnly: "Routes worden voorlopig alleen in deze browser bewaard.",
    savedRoutes: "Opgeslagen routes",
    nothingSaved:
      "Nog niets opgeslagen. Plan een route en sla die op, dan vind je hem hier de volgende keer terug.",
    deleteRoute: "{name} verwijderen",
    backToRoute: "Terug naar de route",
    addressPlaceholder: "Straat en huisnummer in Groningen",
    searching: "Zoeken…",
    findStart: "Vertrekadres zoeken",
    findDestination: "Bestemmingsadres zoeken",
    noAddresses: "Geen adressen gevonden in Groningen. Probeer de straatnaam en het huisnummer.",
    addressFailed:
      "Het zoeken naar adressen is niet gelukt. Probeer het opnieuw, of kies een kruispunt of een plek op de kaart.",
    searchingAddresses: "Adressen in Groningen zoeken…",
    currentLocation: "Gekozen plek: {name}",
    chooseResult: "Kies een zoekresultaat om deze plek in te stellen.",
    addressResults: "{label}: zoekresultaten",
    resourcesTitle: "Bronnen",
    resourcesIntro:
      "Meer lezen over de Nederlandse verkeersregels, gemaakt door anderen. Elke link opent hun eigen website in een nieuw tabblad.",
    opensNewTab: "(opent in een nieuw tabblad)",
    servedBy: " · aangeboden via de website van {host}",
    noticeTitle: "Materiaal van derden en geen verbondenheid",
    noticeSummary:
      "Onafhankelijk project, niet verbonden aan IWCN, Verkeerswijzer Groningen of de Universiteit Twente. Gelinkt materiaal is eigendom van de respectieve eigenaren.",
    noticeMore: "Lees de volledige verklaring",
    notice1:
      "Fietswijs is een onafhankelijk leerproject. Fietswijs is niet gelieerd aan, wordt niet onderschreven of gesponsord door en is op geen enkele andere wijze verbonden met de Universiteit Twente, Verkeerswijzer Groningen, International Welcome Center North (IWCN) of enige andere organisatie of persoon van wie materiaal op deze pagina wordt vermeld of gelinkt, en geen van hen heeft Fietswijs beoordeeld of goedgekeurd.",
    notice2:
      "Al het gelinkte materiaal, met inbegrip van de teksten, illustraties, namen en logo’s daarvan, is eigendom van de respectieve eigenaren en kan beschermd zijn door auteursrecht, merkenrecht en andere intellectuele-eigendomsrechten. Fietswijs host, kopieert of wijzigt dit materiaal niet, maar verwijst uitsluitend naar de plaats waar het is gepubliceerd. Namen van organisaties en titels van werken worden uitsluitend gebruikt om de bron van elk item aan te duiden. Er wordt geen licentie of ander recht tot gebruik daarvan verleend, uitdrukkelijk noch stilzwijgend.",
    notice3:
      "Links worden uitsluitend ter informatie aangeboden. Een link betekent niet dat Fietswijs de gelinkte organisatie, haar standpunten of haar diensten onderschrijft. Fietswijs heeft geen zeggenschap over, en aanvaardt geen verantwoordelijkheid of aansprakelijkheid voor, de inhoud, juistheid, volledigheid, beschikbaarheid of beveiliging van gelinkt materiaal of gelinkte websites, noch voor enig verlies of enige schade die voortvloeit uit het gebruik daarvan. Bij een bezoek aan de gelinkte website zijn de gebruiksvoorwaarden en het privacybeleid van die website van toepassing.",
    noticeTranslation:
      "Deze verklaring is een vertaling. Bij verschillen tussen deze vertaling en de Engelse versie prevaleert de Engelse versie.",
  },
  parts: {
    roundabout: {
      label: "Rotonde",
      description:
        "Iedereen rijdt tegen de klok in rond, ook fietsers. Verkeer dat al op de rotonde is, gaat voor verkeer dat de rotonde op wil. Steek je rechterarm uit voordat je de rotonde verlaat.",
    },
    signals: {
      label: "Verkeerslichten",
      description:
        "Volg het kleine licht met het fietssymbool, niet het grote licht voor auto’s. Op veel kruispunten in Groningen springen alle fietslichten tegelijk op groen („Tegelijk groen”), zodat fietsers in alle richtingen tegelijk kunnen oversteken.",
    },
    teeth: {
      label: "Haaientanden",
      description:
        "Een rij witte driehoeken dwars over een rijstrook. Wie de punten naar zich toe gericht heeft, moet voorrang geven aan al het verkeer op de weg of het pad waar hij op komt. Je hoeft niet te stoppen als de weg vrij is.",
    },
    stop: {
      label: "Stopstreep",
      description:
        "Een doorgetrokken witte streep met een stopbord: stop volledig, ook op de fiets, en geef dan voorrang aan al het kruisende verkeer.",
    },
    bikebox: {
      label: "Fietsopstelstrook (OFOS)",
      description:
        "Een rood wachtvak voor fietsers vóór de stopstreep van de auto’s. Bij rood licht rijd je langs de rij wachtende auto’s en wacht je in het vak, waar elke bestuurder je kan zien; bij groen vertrek jij als eerste.",
    },
    cyclepath: {
      label: "Fietspad",
      description:
        "Een rood pad, gescheiden van de auto’s. Ligt er een naast de weg, dan moet je dat fietspad gebruiken in plaats van de weg. De pijlen laten zien of het in één richting is of in beide richtingen fietsers heeft. Houd in beide gevallen rechts.",
    },
    bikelane: {
      label: "Fietsstrook",
      description:
        "Een rode strook langs de rand van de weg. Bij een doorgetrokken streep moeten auto’s eraf blijven; bij een onderbroken streep mogen ze er even overheen rijden. Niemand mag erop parkeren.",
    },
    fietsstraat: {
      label: "Fietsstraat",
      description:
        "De hele straat is rood en gemaakt voor fietsers; auto’s zijn er te gast. Van automobilisten wordt verwacht dat ze achter je blijven en rustig rijden.",
    },
    contra: {
      label: "Eenrichtingsverkeer, uitgezonderd fietsers",
      description:
        "Auto’s mogen hier maar in één richting rijden, maar met een bord met „uitgezonderd” en een fiets mag je tegen de rijrichting in fietsen. Houd goed rechts: automobilisten verwachten je misschien niet.",
    },
    zebra: {
      label: "Zebrapad",
      description:
        "Voetgangers die op het zebrapad zijn, of duidelijk op het punt staan het op te stappen, gaan voor: vóór auto’s en ook vóór jou op de fiets.",
    },
    mainroad: {
      label: "Rijbaan",
      description:
        "De weg voor auto’s, bussen en vrachtwagens, die rechts rijden. Ligt er een fietspad of fietsstrook langs, dan fiets je daar.",
    },
    street: {
      label: "Woonstraat",
      description:
        "Geen aparte ruimte voor fietsers: je deelt de straat en houdt rechts. Waar een woonstraat een andere weg kruist zonder borden of haaientanden, gaat verkeer van rechts voor.",
    },
    bus: {
      label: "Busbaan",
      description:
        "Alleen voor bussen. Fiets er niet op, en denk er bij het oversteken aan dat bussen snel en stil zijn en vaak eigen verkeerslichten hebben.",
    },
    footpath: {
      label: "Voetpad",
      description:
        "Alleen voor voetgangers. Fietsen op de stoep is niet toegestaan: stap af en loop met je fiets aan de hand als je het voetpad moet gebruiken.",
    },
  },
  kinds: {
    roundabout: {
      label: "Rotonde",
      intro:
        "Iedereen rijdt hier tegen de klok in rond. Binnen de bebouwde kom gaan fietsers op de rode ring meestal voor auto’s die de rotonde op of af rijden. Waar haaientanden liggen, laten die zien wie moet wachten.",
      order: [
        "Fietsers op de rode ring en auto’s die over de rotonde rijden.",
        "Auto’s die de rotonde verlaten, zodra er vóór hen geen fietsers op de ring zijn.",
        "Verkeer dat wacht om de rotonde op te gaan.",
      ],
      takeaway:
        "Rijd tegen de klok in, kijk welke kant de haaientanden op wijzen, en geef richting aan voordat je de rotonde verlaat.",
    },
    signals: {
      label: "Kruispunt met verkeerslichten",
      intro:
        "Hier bepalen verkeerslichten wie er gaat. Let op de kleine fietslichten, niet op de grote lichten voor auto’s.",
      order: [
        "Wie groen licht heeft.",
        "Van wie groen heeft: verkeer dat rechtdoor gaat, en voetgangers die oversteken.",
        "Verkeer dat afslaat en hun pad kruist: dat laat de anderen eerst gaan.",
      ],
      takeaway: "Wacht op je eigen fietslicht, en let ook bij groen op afslaand verkeer.",
    },
    priority: {
      label: "Voorrangskruispunt",
      intro:
        "Geen verkeerslichten: de haaientanden op de weg bepalen wie eerst gaat. Wijzen de punten naar jou, dan wacht je.",
      order: [
        "Iedereen op de weg of het pad zonder haaientanden, fietsers net zo goed als auto’s.",
        "Verkeer dat voor de haaientanden staat, zodra de weg vrij is.",
      ],
      takeaway:
        "Haaientanden naar jou gericht = voorrang geven aan alles op de weg of het pad waar je op komt.",
    },
    plain: {
      label: "Kruispunt",
      intro:
        "Hier zijn geen verkeerslichten of haaientanden vastgelegd, dus let op verkeersborden. Zijn die er niet, dan gaat verkeer van rechts voor.",
      order: [
        "Verkeer dat van rechts komt, of het nu een fiets of een auto is.",
        "Daarna, tussen verkeer uit tegenovergestelde richtingen: verkeer dat rechtdoor gaat.",
        "Als laatste: verkeer dat linksaf slaat en tegemoetkomend verkeer kruist.",
      ],
      takeaway:
        "Geen borden, geen haaientanden, geen verkeerslichten? Wie van rechts komt, gaat eerst, fiets of auto.",
    },
  },
  lessons: {
    sharkteeth: {
      title: "Haaientanden en voorrang geven",
      intro:
        "Hier komt een zijstraat uit op een drukkere weg. De witte driehoeken op de weg zeggen tegen iedereen die uit de zijstraat komt, ook tegen jou, dat hij moet wachten.",
      order: [
        "Auto’s en fietsers die al op de hoofdweg zijn.",
        "Iedereen die uit de zijstraat komt: die wacht achter de haaientanden tot de weg vrij is.",
      ],
      takeaway: "Haaientanden naar jou gericht = jij wacht op iedereen op de weg waar je op komt.",
      looks:
        "Een rij witte driehoeken dwars over de weg, vlak voordat die op een andere weg uitkomt. De punten wijzen naar het verkeer dat moet wachten. Vaak staat er een bord naast met een rode driehoek op zijn kop.",
      purpose:
        "Ze zeggen dat je voorrang moet geven. Laat iedereen op de weg waar je op komt eerst gaan, fietsers en auto’s, en rijd pas verder als de weg vrij is.",
      tip: "Denk aan de open bek van een haai: daar rijd je niet in. Wijzen de punten naar jou, dan wacht je.",
      sketchAlt:
        "Een schets van een zijstraat die uitkomt op een hoofdweg. Een rij witte driehoeken over de zijstraat wijst naar een gele fiets, die wacht terwijl er een auto over de hoofdweg rijdt.",
    },
    roundabout: {
      title: "Rotonde met een fietsring",
      intro:
        "Fietsers hebben hier hun eigen rode ring rond de rotonde. Binnen de bebouwde kom moeten auto’s meestal op jou wachten, maar kijk altijd naar de markeringen.",
      order: [
        "Fietsers op de rode ring.",
        "Auto’s die al op de rotonde zijn; als ze eraf gaan, wachten ze op de ring.",
        "Auto’s die wachten om de rotonde op te gaan.",
      ],
      takeaway:
        "Rijd tegen de klok in, kijk naar de haaientanden, en steek je arm uit als je de rotonde verlaat.",
      looks:
        "Een rond eiland waar het verkeer omheen rijdt. In Groningen loopt er vaak een rood fietspad als een ring om de buitenkant, met haaientanden waar de wegen het fietspad kruisen.",
      purpose:
        "Iedereen rijdt tegen de klok in rond, dus niemand komt recht op een ander af. Binnen de bebouwde kom hebben auto’s die het rode fietspad oversteken meestal haaientanden voor zich, en wachten ze op jou. Buiten de bebouwde kom wachten fietsers op het rode fietspad vaak juist op de auto’s, dus kijk altijd welke kant de haaientanden op wijzen.",
      tip: "Rijd tegen de klok in om het eiland, en laat de haaientanden zeggen wie er wacht.",
      sketchAlt:
        "Een schets van een rotonde met een rood fietspad eromheen. Op elke weg wijzen haaientanden naar de auto’s, en een gele fiets rijdt rond over het rode fietspad.",
    },
    equal: {
      title: "Rechts gaat voor",
      intro:
        "Een rustige kruising in een woonwijk zonder borden, zonder verkeerslichten en zonder markeringen. Stel je voor dat je vanuit het zuiden komt aanfietsen, vanaf de onderkant van de tekening: één eenvoudige regel bepaalt wie er gaat.",
      order: [
        "Verkeer dat van rechts komt, uit de oostelijke tak.",
        "Jij, vanuit het zuiden.",
        "Verkeer dat van links komt, uit de westelijke tak: dat wacht op jou.",
      ],
      takeaway: "Geen borden of haaientanden? Wie van rechts komt, gaat eerst, fiets of auto.",
      looks:
        "Helemaal niets: geen borden, geen haaientanden en geen verkeerslichten. Gewoon twee rustige straten die elkaar kruisen.",
      purpose:
        "Als niets zegt wie eerst gaat, gaat verkeer van rechts voor. Die regel geldt voor fietsers en auto’s, dus een auto die van links komt, wacht op jou.",
      tip: "Niets te zien? Kijk naar rechts. Wie van rechts komt, gaat eerst.",
      sketchAlt:
        "Een schets van twee straten die elkaar kruisen, zonder markeringen. Een gele fiets komt van onderen en wacht op een auto die van rechts komt.",
    },
    allgreen: {
      title: "Tegelijk groen",
      intro:
        "Een Groningse specialiteit: alle fietslichten springen tegelijk op groen terwijl alle auto’s wachten. Een paar seconden lang is het kruispunt van jou.",
      order: [
        "Alle fietsers, uit alle richtingen tegelijk. Geen fietser gaat voor een ander. Kijk dus naar elkaar en geef elkaar ruimte.",
        "Auto’s: die blijven achter hun stopstreep tot de fietsfase voorbij is.",
      ],
      takeaway:
        "Alle fietsers gaan tegelijk: steek over in welke richting je wilt, maar let op elkaar.",
      looks:
        "Een kruispunt met verkeerslichten waar alle fietslichten tegelijk op groen springen, terwijl alle lichten voor auto’s op rood blijven.",
      purpose:
        "Even is het kruispunt alleen voor fietsers, dus je kunt in elke richting oversteken zonder dat er auto’s voor je langs afslaan. Hier gaat geen fietser voor een ander, ook niet wie van rechts komt. Kijk dus naar elkaar en geef elkaar ruimte.",
      tip: "Alle fietsen groen, alle auto’s rood. Kijk dan naar de andere fietsers en spreek samen af wie eerst gaat.",
      sketchAlt:
        "Een schets van een kruispunt met verkeerslichten. Fietsen komen bij groen van alle vier de kanten, terwijl auto’s bij rood wachten achter de witte stopstrepen.",
    },
    fietsstraat: {
      title: "Fietsstraat",
      intro:
        "Een straat gemaakt voor fietsers, waar auto’s te gast zijn. Je herkent hem aan het rode wegdek van stoeprand tot stoeprand.",
      order: [
        "Fietsers die over de fietsstraat rijden.",
        "Een auto op de fietsstraat: die is te gast en volgt jouw tempo.",
        "Verkeer op de kruisende straat: de haaientanden zeggen dat het moet wachten.",
      ],
      takeaway: "Op een fietsstraat bepaal jij het tempo; auto’s volgen.",
      looks:
        "Een straat met een rood wegdek van de ene kant tot de andere. Aan het begin staat vaak een bord met „fietsstraat” en „auto te gast”.",
      purpose:
        "De straat is ingericht voor fietsers, en auto’s horen achter je te blijven in plaats van zich langs je te dringen. Het bord is geen officieel verkeersbord, dus de gewone voorrangsregels blijven gelden.",
      tip: "Rood van kant tot kant: een straat voor fietsers, met auto’s als gast.",
      sketchAlt:
        "Een schets van een straat die van kant tot kant rood is. Een gele fiets rijdt in het midden, en een auto rijdt erachter.",
    },
    bikebox: {
      title: "Fietsopstelstrook en dode hoek",
      intro:
        "Bij deze verkeerslichten hebben fietsers een rood wachtvak vóór de auto’s: zoek in de tekening de rode vakken met een witte fiets. Als je daar wacht, blijf je zichtbaar, vooral voor vrachtwagenchauffeurs.",
      order: [
        "Verkeer op de kruisende weg, zolang jouw licht rood is.",
        "Als jouw licht groen wordt: fietsers die in het rode vak wachten, vertrekken als eerste.",
        "Auto’s en vrachtwagens achter het vak volgen.",
      ],
      takeaway:
        "Wacht in het vak, waar bestuurders je kunnen zien, en nooit naast een vrachtwagen.",
      looks:
        "Bij verkeerslichten een rood vak met een witte fiets erin, vóór de streep waar de auto’s stoppen. Er loopt een fietsstrook naartoe.",
      purpose:
        "Dit rode vak is de fietsopstelstrook. Bij rood licht wacht je erin, vóór de auto’s, waar bestuurders je kunnen zien. De plek vlak naast de voorkant van de vrachtwagen, waar de chauffeur zit, heet de dode hoek. Daar kan de chauffeur geen fiets zien.",
      tip: "Wacht vóór de vrachtwagen, nooit ernaast. Zie jij de chauffeur niet, dan ziet de chauffeur jou ook niet.",
      sketchAlt:
        "Een schets van een rood vak met een witte fiets, vóór een stopstreep. Een gele fiets wacht in het vak en een vrachtwagen wacht achter de streep. Een gearceerd vlak naast de vrachtwagen laat zien waar de chauffeur niets kan zien.",
    },
  },
  galleries: {
    main: {
      title: "Zes echte kruispunten, van makkelijk naar moeilijk",
      description:
        "Echte plekken in Groningen, elk een beetje drukker dan de vorige. Kies een afbeelding om de tekening te openen.",
      levels: ["Rustig begin", "Makkelijk", "Gemiddeld", "Druk", "Moeilijk", "Moeilijkst"],
    },
    sharkteeth: {
      title: "Zes kruispunten met haaientanden",
      description:
        "Echte plekken in Groningen waar witte driehoeken iemand laten wachten, van één rij haaientanden tot veel rijen. Kies een afbeelding om de tekening te openen.",
      levels: [],
    },
    roundabout: {
      title: "Zes rotondes",
      description:
        "Echte rotondes in Groningen, van een eenvoudige ring tot rotondes met fietspaden en oversteekplaatsen rondom. Kies een afbeelding om de tekening te openen.",
      levels: [],
    },
    equal: {
      title: "Zes kruispunten zonder haaientanden of verkeerslichten",
      description:
        "Echte plekken in Groningen zonder haaientanden, stopstrepen of verkeerslichten in de kaartgegevens. Verkeersborden zijn niet vastgelegd, dus let daar op straat op. Kies een afbeelding om de tekening te openen.",
      levels: [],
    },
    allgreen: {
      title: "Zes kruispunten met verkeerslichten",
      description:
        "Echte kruispunten met verkeerslichten in Groningen. In de kaartgegevens staat niet welke alle fietsers tegelijk groen geven: kijk op straat of het bord er staat. Kies een afbeelding om de tekening te openen.",
      levels: [],
    },
    fietsstraat: {
      title: "Zes kruispunten aan fietsstraten",
      description:
        "Echte plekken in Groningen waar een fietsstraat andere straten kruist. Kies een afbeelding om de tekening te openen.",
      levels: [],
    },
    bikebox: {
      title: "Zes verkeerslichten waar fietsers wachten",
      description:
        "De eerste vier hebben een fietsopstelstrook in de kaartgegevens, in het rood getekend vóór de auto’s. De laatste twee zijn verkeerslichten met fietsstroken waar geen opstelstrook is vastgelegd: kijk op straat. Kies een afbeelding om de tekening te openen.",
      levels: [],
    },
  },
  resources: {
    fietsfriend: {
      title: "FietsFriend: met vertrouwen fietsen",
      description:
        "Het FietsFriend-initiatief van IWCN helpt mensen om te leren fietsen, de Nederlandse verkeersregels te begrijpen en de stad per fiets te ontdekken. Op hun pagina vind je informatie over het FietsFriend Festival en lees je hoe je naar individuele fietslessen kunt vragen.",
      format: "Fietsinitiatief en lessen",
      action: "Bekijk FietsFriend",
    },
    "traffic-in-the-netherlands": {
      title: "Verkeer in Nederland: veilig lopen en fietsen",
      description:
        "Een geïllustreerde brochure voor mensen die pas in Nederland zijn. Ze legt de belangrijkste regels uit om te voet en op de fiets aan het verkeer deel te nemen, met de tekst in het Nederlands, Arabisch, Engels, Frans en Tigrinya.",
      format: "PDF, 52 pagina’s, ongeveer 10 MB",
      action: "Open de brochure",
    },
  },
};

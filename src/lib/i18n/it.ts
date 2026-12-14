import type { Messages } from "./en";

/** The site text in Italian. Same shape as en.ts; `{name}` slots are filled in at run time. */
export const it: Messages = {
  ui: {
    siteTagline: "In bici con giudizio a Groningen",
    homeLabel: "Home di Fietswijs",
    viewsLabel: "Viste",
    tabLearn: "Impara",
    tabLearnMore: " le basi",
    tabExplore: "Esplora",
    tabExploreMore: " la mappa completa",
    tabPlan: "Percorsi",
    tabResources: "Risorse",
    languageLabel: "Lingua",
    disclaimerTitle: "Avvertenza.",
    disclaimer:
      "Fietswijs è uno strumento didattico; non costituisce una fonte ufficiale né una consulenza legale. I disegni sono ricavati da dati stradali mappati da volontari e possono essere incompleti o non aggiornati; le auto e la bici «Tu» sono esempi e non rappresentano il traffico in tempo reale. Per strada attieniti sempre ai cartelli, ai semafori e alla segnaletica orizzontale effettivamente presenti e alle norme della circolazione stradale dei Paesi Bassi, e circola a tuo rischio.",
    translationNote:
      "Questa pagina è una traduzione del sito in inglese. In caso di dubbio fa fede il testo inglese.",
    bikeSpaceKey: "Linee rosse = piste ciclabili, corsie ciclabili e strade ciclabili",
    notFoundTitle: "Pagina non trovata",
    notFoundText: "La pagina che cerchi non esiste o è stata spostata.",
    goHome: "Torna alla home",
    errorTitle: "Questa pagina non si è caricata",
    errorText:
      "Qualcosa non ha funzionato da parte nostra. Prova a ricaricare la pagina o torna alla home.",
    tryAgain: "Riprova",
    mapLabel: "Mappa di Groningen",
    mapLoading: "Caricamento della mappa di Groningen…",
    mapFailed:
      "Al momento la mappa non si carica. Puoi comunque aprire tutto dall’elenco qui accanto.",
    stepsCounter: "{done} di {total} passi",
    exploredCounter: "{count} esplorati",
    progressSaveFailed:
      "Questo browser non è riuscito a salvare i tuoi progressi. Resteranno solo finché non lasci questa pagina.",
    stepPinTitle: "Passo {number}: {title}",
    backToSixJunctions: "Torna ai sei incroci",
    backToNamed: "Indietro: {name}",
    backToTheJunction: "l’incrocio",
    backToMap: "Torna alla mappa",
    backToSteps: "Torna ai passi",
    exploreTitle: "Ora esplora la realtà.",
    exploreIntro:
      "Ogni punto sulla mappa è un vero incrocio di Groningen, e puoi cliccare anche su qualsiasi altro punto in cui due strade si incrociano. Cliccane uno per vedere com’è fatto, in che direzione scorre il traffico e cosa significano ogni corsia e ogni segnaletica.",
    dotsTitle: "Cosa significano i punti",
    dotsHintBefore: "Scegli un tipo per mostrare solo quei punti. Il simbolo",
    dotsHintAfter: "apre l’esempio guidato corrispondente.",
    exampleLabel: "Esempio: {kind}",
    seeWorkedExample: "Vedi l’esempio guidato",
    exploredKey: "Verde = l’hai già esplorato",
    showAllKinds: "Mostra tutti i tipi",
    openByName: "Apri un incrocio per nome",
    chooseJunction: "Scegli un incrocio…",
    learnTitle: "Impara le regole olandesi per la bici in sei passi.",
    learnIntro:
      "Segui i sei incroci numerati sulla mappa di Groningen. Ognuno apre un disegno: passa il mouse o tocca la segnaletica e i cartelli per scoprire cosa significano.",
    done: "fatto",
    seeMoreHarder: "Vedi altro: sei incroci più difficili",
    allDoneTitle: "Hai completato tutti e sei i passi!",
    allDoneText:
      "Pronto per la realtà? Guarda come sono fatti davvero {count} incroci in tutta Groningen.",
    continueToMap: "Vai alla mappa completa",
    skipSteps: "Salta i passi",
    comingSoonTitle: "Presto disponibile",
    comingSoonText:
      "Non abbiamo ancora disegnato questo punto. Prova a cliccare proprio sull’incrocio di due strade, oppure scegli uno dei punti sulla mappa.",
    stepEyebrow: "Passo {step} di {total} · {dutch}",
    explainerLooks: "Com’è fatto",
    explainerPurpose: "A cosa serve",
    explainerTip: "Come ricordarlo",
    readMore: "Per saperne di più",
    wikipediaEnglish: "Wikipedia, in inglese",
    wikipediaDutch: "Wikipedia, in olandese",
    sketchLabel: "Schizzo di esempio, non un luogo reale",
    realJunction: "Vedi l’incrocio reale",
    backToSketch: "Torna allo schizzo",
    seeMoreExamples: "Vedi altro: sei esempi reali",
    nextStep: "Avanti: passo {step}",
    finishSteps: "Completa i sei passi",
    pictureFailed: "Impossibile caricare l’immagine",
    drawingThumb: "Disegno in corso…",
    legendYou: "Tu",
    legendBikes: "Bici",
    legendCars: "Auto",
    legendBikeSpace: "Spazio per le bici",
    legendRoad: "Strada",
    legendFootpath: "Percorso pedonale",
    switchesSaveFailed:
      "Questo browser non è riuscito a salvare le tue scelte degli interruttori per le altre finestre o per la tua prossima visita.",
    visitSaveFailed:
      "Questo browser non è riuscito a salvare questo incrocio esplorato per la tua prossima visita.",
    overlayVisibility: "Visibilità della sovrapposizione",
    annotations: "Annotazioni",
    traffic: "Traffico",
    drawingLoading: "Disegno dell’incrocio in corso…",
    drawingFailed: "Impossibile caricare questo disegno.",
    remember: "Ricorda",
    markings: "Segnaletica",
    priority: "Precedenza",
    markingsHint:
      "Passa il mouse o tocca una corsia, una segnaletica o una lettera nel disegno, oppure scegline una qui sotto.",
    whoGoesFirst: "Chi passa per primo",
    numbersStep: "I numeri nel disegno mostrano dove si trova ciascuno.",
    numbersTeeth: "I numeri nel disegno lo mostrano a ogni fila di denti di squalo.",
    drawingCredit:
      "Il nord è in alto. Le linee tratteggiate in movimento indicano la direzione del traffico; la bici gialla sei tu e le auto sono esempi, non traffico in tempo reale. Disegnato in base alla reale disposizione delle strade; la segnaletica che non è registrata nei dati della mappa non compare. ©",
    osmContributors: "collaboratori di OpenStreetMap",
    drawingOf: "Disegno di {name}",
    sceneYou: "Tu",
    viewChoice: "Disegno, mappa o street view",
    viewDrawing: "Disegno",
    viewMap: "Mappa",
    viewStreet: "Street view",
    streetLoading: "Caricamento di street view…",
    streetNone: "Google non ha foto street view di questo punto.",
    streetFailed: "Al momento street view non si carica.",
    streetViewOf: "Street view di {name}",
    openInGoogleMaps: "Apri questo punto in Google Maps",
    openInOpenStreetMap: "Apri questo punto in OpenStreetMap",
    aerialPhoto: "Foto aerea",
    mapOrAerialPhoto: "Mappa o foto aerea",
    zoomIn: "Ingrandisci",
    zoomOut: "Riduci",
    bikeData: "Dati sulle bici",
    mapOf: "Mappa di {name}",
    smallMapLoading: "Caricamento della mappa…",
    smallMapFailed: "Al momento la mappa non si carica.",
    nearJunction: "Vicino a {name}",
    spotOnMap: "Un punto sulla mappa",
    sharedWithCars: "In comune con le auto",
    chipSignals: "semafori",
    chipRoundabout: "rotatoria",
    chipPriority: "denti di squalo",
    bikeBox: "casa avanzata",
    storeFailed:
      "Questo browser non ha permesso di salvare il percorso. Controlla che le impostazioni del browser consentano a questo sito di salvare dati (cookie e dati dei siti).",
    savedOnDevice: "Salvato su questo dispositivo.",
    routeDeleted: "Percorso eliminato.",
    startPin: "Partenza: {name}",
    endPin: "Arrivo: {name}",
    savedCounter: "{count} salvati",
    planTitle: "Pianifica un giro e scopri cosa incontrerai.",
    planIntro:
      "Scegli da dove parti (A) e dove vai (B): dagli elenchi, cliccando sulla mappa oppure cercando un indirizzo. Il primo clic sulla mappa imposta A, il successivo imposta B. Il percorso preferisce le piste ciclabili e le strade ciclabili, ed elenca le regole per la bici che ti serviranno lungo la strada.",
    entryOptions: "Modi per inserire il percorso",
    chooseJunctions: "Scegli gli incroci",
    enterAddresses: "Inserisci gli indirizzi",
    fromAddress: "Indirizzo di partenza (A)",
    toAddress: "Indirizzo di arrivo (B)",
    addressesFrom: "Indirizzi di Groningen forniti da",
    addressesHelp:
      ". Scegli un risultato, poi ripeti per l’altro estremo. Il percorso parte dalla strada più vicina percorribile in bici.",
    from: "Da (A)",
    to: "A (B)",
    swap: "Inverti",
    clear: "Cancella",
    routeDots: "Punti degli incroci sul percorso",
    routeDotsText: "Punti = incroci lungo il tuo percorso. Cliccane uno per vederne il disegno.",
    networkFailed: "Impossibile caricare i dati stradali per pianificare il percorso.",
    workingOut: "Calcolo del percorso in corso…",
    noRoute:
      "Non abbiamo trovato un modo per andare in bici tra questi due punti. Prova con un punto più vicino a una strada.",
    yourRoute: "Il tuo percorso",
    routeSummary: "circa {minutes} min a passo tranquillo · {share}% su spazi per bici",
    chipWithBox: "con casa avanzata",
    alongRoute: "Lungo il percorso",
    alongHint: "Da A a B. Scegli un incrocio per aprirne il disegno.",
    smallerOne:
      "Passi anche per 1 incrocio minore senza semafori né denti di squalo registrati: cerca i cartelli e, se non ce ne sono, ha la precedenza il traffico che viene da destra. ",
    smallerMany:
      "Passi anche per {count} incroci minori senza semafori né denti di squalo registrati: cerca i cartelli e, se non ce ne sono, ha la precedenza il traffico che viene da destra. ",
    shortLeftOut: "I tratti più corti di {length} non compaiono nell’elenco.",
    knowOnRide: "Cosa sapere per questo giro",
    saveThisRoute: "Salva questo percorso",
    saveRoute: "Salva percorso",
    browserOnly: "Per ora i percorsi vengono conservati solo in questo browser.",
    savedRoutes: "Percorsi salvati",
    nothingSaved:
      "Ancora niente di salvato. Pianifica un percorso e salvalo per ritrovarlo qui la prossima volta.",
    deleteRoute: "Elimina {name}",
    backToRoute: "Torna al percorso",
    addressPlaceholder: "Via e numero civico a Groningen",
    searching: "Ricerca in corso…",
    findStart: "Cerca l’indirizzo di partenza",
    findDestination: "Cerca l’indirizzo di arrivo",
    noAddresses:
      "Nessun indirizzo trovato a Groningen. Prova con il nome della via e il numero civico.",
    addressFailed:
      "Impossibile caricare la ricerca degli indirizzi. Riprova, oppure scegli un incrocio o un punto sulla mappa.",
    searchingAddresses: "Ricerca degli indirizzi di Groningen in corso…",
    currentLocation: "Punto scelto: {name}",
    chooseResult: "Scegli un risultato della ricerca per impostare questa posizione.",
    addressResults: "{label}: risultati della ricerca",
    resourcesTitle: "Risorse",
    resourcesIntro:
      "Altre letture sulle norme della circolazione stradale nei Paesi Bassi, realizzate da altri. Ogni link apre il loro sito in una nuova scheda.",
    opensNewTab: "(si apre in una nuova scheda)",
    servedBy: " · fornito dal sito web di {host}",
    noticeTitle: "Materiali di terzi e assenza di affiliazione",
    noticeSummary:
      "Progetto indipendente, non affiliato a IWCN, Verkeerswijzer Groningen né alla University of Twente. I materiali collegati appartengono ai rispettivi titolari.",
    noticeMore: "Leggi l’avviso completo",
    notice1:
      "Fietswijs è un progetto didattico indipendente. Non è affiliato, approvato, sponsorizzato né altrimenti collegato alla University of Twente, a Verkeerswijzer Groningen, all’International Welcome Center North (IWCN) o a qualsiasi altra organizzazione o persona i cui materiali siano elencati o collegati in questa pagina, e nessuno di essi ha esaminato o approvato Fietswijs.",
    notice2:
      "Tutti i materiali collegati, compresi testi, illustrazioni, nomi e loghi, sono di proprietà dei rispettivi titolari e possono essere tutelati dal diritto d’autore, dal diritto dei marchi e da altri diritti di proprietà intellettuale. Fietswijs non ospita, non copia né modifica tali materiali; si limita a rimandare al luogo in cui sono pubblicati. I nomi delle organizzazioni e i titoli delle opere sono utilizzati al solo scopo di identificare la fonte di ciascun elemento. Non viene concessa, né espressamente né implicitamente, alcuna licenza o altro diritto di utilizzarli.",
    notice3:
      "I link sono forniti a solo scopo informativo. La presenza di un link non implica che Fietswijs approvi l’organizzazione collegata, le sue opinioni o i suoi servizi. Fietswijs non controlla, e non si assume alcuna responsabilità per, il contenuto, l’esattezza, la completezza, la disponibilità o la sicurezza dei materiali o dei siti web collegati, né per eventuali perdite o danni derivanti dal loro utilizzo. Quando visiti il sito web collegato si applicano le relative condizioni d’uso e informativa sulla privacy.",
    noticeTranslation:
      "Il presente avviso è una traduzione. In caso di discordanza con la versione inglese, prevale la versione inglese.",
  },
  parts: {
    roundabout: {
      label: "Rotatoria",
      description:
        "Tutti girano in senso antiorario, bici comprese. Chi è già nella rotatoria ha la precedenza su chi sta entrando. Prima di uscire, tendi il braccio destro.",
    },
    signals: {
      label: "Semaforo",
      description:
        "Segui la piccola luce con il simbolo della bici, non quella grande per le auto. In molti incroci di Groningen tutti i semafori per bici diventano verdi insieme («Tegelijk groen»), così i ciclisti possono attraversare contemporaneamente in qualsiasi direzione.",
    },
    teeth: {
      label: "Denti di squalo",
      description:
        "Una fila di triangoli bianchi di traverso su una corsia. Chi ha le punte rivolte verso di sé deve dare la precedenza a tutto il traffico sulla strada o sul percorso davanti. Se la via è libera non devi fermarti.",
    },
    stop: {
      label: "Linea di arresto",
      description:
        "Una linea bianca continua con un cartello di stop: fermati completamente, anche in bici, poi dai la precedenza a tutto il traffico che attraversa.",
    },
    bikebox: {
      label: "Casa avanzata",
      description:
        "Un’area d’attesa rossa per le bici davanti alla linea di arresto delle auto. Con il rosso supera la fila e aspetta nella casa avanzata, dove tutti i conducenti possono vederti; con il verde parti per primo.",
    },
    cyclepath: {
      label: "Pista ciclabile",
      description:
        "Un percorso rosso separato dalle auto. Dove ce n’è una accanto alla strada devi usarla al posto della strada. Le frecce indicano se è a senso unico o se le bici la percorrono in entrambi i sensi: in ogni caso tieni la destra.",
    },
    bikelane: {
      label: "Corsia ciclabile",
      description:
        "Una striscia rossa lungo il bordo della strada. Se la linea è continua le auto non possono entrarci; se è tratteggiata possono attraversarla per breve tempo. Nessuno può sostarci.",
    },
    fietsstraat: {
      label: "Strada ciclabile",
      description:
        "Tutta la strada è rossa e pensata per le bici; le auto vi sono ammesse come ospiti. Ci si aspetta che i conducenti restino dietro di te e vadano piano.",
    },
    contra: {
      label: "Senso unico, eccetto bici",
      description:
        "Qui le auto possono circolare in un solo senso, ma un cartello con la scritta «uitgezonderd» e una bici ti permette di andare controsenso. Tieni bene la destra: i conducenti potrebbero non aspettarsi di vederti.",
    },
    zebra: {
      label: "Attraversamento pedonale",
      description:
        "I pedoni che sono sulle strisce, o che stanno chiaramente per salirci, passano per primi: prima delle auto e prima di te in bici.",
    },
    mainroad: {
      label: "Strada principale",
      description:
        "La carreggiata per auto, autobus e camion, che circolano a destra. Se accanto c’è una pista ciclabile o una corsia ciclabile, è lì che vai in bici.",
    },
    street: {
      label: "Strada locale",
      description:
        "Nessuno spazio separato per le bici: condividi la strada e tieni la destra. Dove una strada locale incrocia un’altra strada senza cartelli né denti di squalo, ha la precedenza il traffico che viene da destra.",
    },
    bus: {
      label: "Corsia riservata ai bus",
      description:
        "Riservata agli autobus. Non percorrerla in bici e, quando la attraversi, ricorda che gli autobus sono veloci, silenziosi e spesso hanno semafori propri.",
    },
    footpath: {
      label: "Percorso pedonale",
      description:
        "Solo per i pedoni. Andare in bici sul marciapiede non è consentito: se devi usarlo, scendi e porta la bici a mano.",
    },
  },
  kinds: {
    roundabout: {
      label: "Rotatoria",
      intro:
        "Qui tutti girano in senso antiorario. In città i ciclisti sull’anello rosso di solito hanno la precedenza sulle auto che entrano o escono; dove ci sono i denti di squalo, sono loro a indicare chi deve aspettare.",
      order: [
        "I ciclisti sull’anello rosso e le auto che girano nella rotatoria.",
        "Le auto che escono dalla rotatoria, quando sull’anello davanti a loro non ci sono ciclisti.",
        "Il traffico in attesa di entrare nella rotatoria.",
      ],
      takeaway:
        "Gira in senso antiorario, controlla da che parte puntano i denti e segnala prima di uscire.",
    },
    signals: {
      label: "Incrocio con semaforo",
      intro:
        "Qui sono i semafori a decidere chi passa. Guarda i piccoli semafori per bici, non quelli grandi per le auto.",
      order: [
        "Chi ha il verde.",
        "Tra chi ha il verde: il traffico che va dritto e i pedoni che attraversano.",
        "Il traffico che svolta tagliando la loro strada: lascia passare prima gli altri.",
      ],
      takeaway:
        "Aspetta il tuo semaforo per bici e, quando è verde, fai comunque attenzione a chi svolta.",
    },
    priority: {
      label: "Incrocio con precedenza",
      intro:
        "Niente semafori: sono i denti di squalo a terra a decidere chi passa per primo. Se le punte sono rivolte verso di te, aspetti.",
      order: [
        "Tutti quelli sulla strada o sul percorso senza denti di squalo, sia bici sia auto.",
        "Il traffico davanti ai denti di squalo, quando la via è libera.",
      ],
      takeaway:
        "Denti rivolti verso di te = dai la precedenza a tutti sulla strada o sul percorso davanti.",
    },
    plain: {
      label: "Incrocio",
      intro:
        "Qui non sono registrati semafori né denti di squalo, quindi cerca i cartelli. Se non ce ne sono, ha la precedenza il traffico che viene dalla tua destra.",
      order: [
        "Il traffico che viene da destra, che sia una bici o un’auto.",
        "Poi, tra chi arriva da direzioni opposte: il traffico che va dritto.",
        "Per ultimo: il traffico che svolta a sinistra tagliando la strada a chi arriva di fronte.",
      ],
      takeaway:
        "Niente cartelli, niente denti, niente semafori? Chi viene da destra passa per primo, bici o auto che sia.",
    },
  },
  lessons: {
    sharkteeth: {
      title: "Denti di squalo e precedenza",
      intro:
        "Qui una strada laterale si immette in una strada più trafficata. I triangoli bianchi a terra dicono a chi esce dalla strada laterale, te compreso, di aspettare.",
      order: [
        "Auto e ciclisti già sulla strada principale.",
        "Chiunque esca dalla strada laterale: aspetta dietro i denti di squalo finché la via non è libera.",
      ],
      takeaway:
        "Denti rivolti verso di te = aspetti tutti quelli sulla strada in cui ti stai immettendo.",
      looks:
        "Una fila di triangoli bianchi dipinti di traverso sulla strada, poco prima che si immetta in un’altra. Le punte sono rivolte verso il traffico che deve aspettare. Spesso accanto c’è un cartello con un triangolo rosso capovolto.",
      purpose:
        "Ti dicono di dare la precedenza. Lascia passare prima tutti quelli sulla strada in cui ti stai immettendo, bici e auto, e riparti solo quando la via è libera.",
      tip: "Pensa alla bocca aperta di uno squalo: lì dentro non ci entri. Se le punte sono rivolte verso di te, aspetti.",
      sketchAlt:
        "Schizzo di una strada laterale che si immette in una strada principale. Una fila di triangoli bianchi di traverso sulla strada laterale punta verso una bici gialla, che aspetta mentre un’auto passa sulla strada principale.",
    },
    roundabout: {
      title: "Rotatoria con anello ciclabile",
      intro:
        "I ciclisti hanno un proprio anello rosso intorno alla rotatoria. In città di solito sono le auto a doverti aspettare, ma controlla sempre la segnaletica.",
      order: [
        "I ciclisti sull’anello rosso.",
        "Le auto già nella rotatoria; quando escono, aspettano chi è sull’anello.",
        "Le auto in attesa di entrare.",
      ],
      takeaway: "Gira in senso antiorario, controlla i denti e tendi il braccio quando esci.",
      looks:
        "Un’isola rotonda con il traffico che le gira intorno. A Groningen spesso una pista ciclabile rossa forma un anello tutto intorno, con i denti di squalo dove le strade la attraversano.",
      purpose:
        "Tutti girano in senso antiorario, così nessuno arriva dritto contro un altro. In città le auto che attraversano la pista ciclabile rossa di solito hanno davanti i denti di squalo e aspettano te. Fuori città spesso sono invece le bici sulla pista ciclabile rossa ad aspettare le auto, quindi controlla sempre da che parte puntano i denti.",
      tip: "Gira intorno all’isola nel senso opposto alle lancette dell’orologio, e lascia che siano i denti a dirti chi aspetta.",
      sketchAlt:
        "Schizzo di una rotatoria con una pista ciclabile rossa tutto intorno. I denti di squalo su ogni strada sono rivolti verso le auto, e una bici gialla gira sulla pista ciclabile rossa.",
    },
    equal: {
      title: "Precedenza a destra",
      intro:
        "Un incrocio tranquillo in una zona residenziale, senza cartelli, semafori né segnaletica. Immagina di arrivare da sud, dal basso nel disegno: un’unica semplice regola decide chi passa.",
      order: [
        "Il traffico che viene dalla tua destra, sul ramo est.",
        "Tu, che arrivi da sud.",
        "Il traffico che viene dalla tua sinistra, sul ramo ovest: aspetta te.",
      ],
      takeaway:
        "Niente cartelli né denti? Chi viene dalla tua destra passa per primo, bici o auto che sia.",
      looks:
        "Proprio niente: niente cartelli, niente denti di squalo e niente semafori. Solo due strade tranquille che si incrociano.",
      purpose:
        "Quando niente dice chi passa per primo, ha la precedenza il traffico che viene dalla tua destra. La regola vale sia per le bici sia per le auto, quindi un’auto che arriva dalla tua sinistra aspetta te.",
      tip: "Non vedi niente? Guarda a destra. Chi viene dalla tua destra passa per primo.",
      sketchAlt:
        "Schizzo di due strade che si incrociano senza segnaletica. Una bici gialla arriva dal basso e aspetta un’auto che viene dalla sua destra.",
    },
    allgreen: {
      title: "Verde in tutte le direzioni",
      intro:
        "Una specialità di Groningen: tutti i semafori per bici diventano verdi insieme mentre tutte le auto aspettano. Per qualche secondo l’incrocio è tuo.",
      order: [
        "Tutti i ciclisti, da ogni direzione contemporaneamente. Nessun ciclista passa prima di un altro, quindi guardatevi e fatevi spazio a vicenda.",
        "Le auto: restano dietro le linee di arresto finché non finisce la fase per le bici.",
      ],
      takeaway:
        "Tutte le bici partono insieme: attraversa nella direzione che vuoi, ma fai attenzione agli altri ciclisti.",
      looks:
        "Un incrocio con semafori dove tutti i semafori per bici diventano verdi nello stesso momento, mentre quelli per le auto restano tutti rossi.",
      purpose:
        "Per un breve momento l’incrocio è solo per le bici, così puoi attraversare in qualsiasi direzione senza auto che svoltano tagliandoti la strada. Qui nessun ciclista passa prima di un altro, nemmeno chi viene da destra, quindi guardatevi e fatevi spazio a vicenda.",
      tip: "Tutte le bici col verde, tutte le auto col rosso. Poi guarda gli altri ciclisti e mettetevi d’accordo su chi passa per primo.",
      sketchAlt:
        "Schizzo di un incrocio con semafori. Le bici arrivano da tutti e quattro i lati col verde, mentre le auto aspettano col rosso dietro le linee bianche dove si fermano.",
    },
    fietsstraat: {
      title: "Strada ciclabile",
      intro:
        "Una strada pensata per le bici, dove le auto sono ammesse come ospiti. La riconosci dalla pavimentazione rossa da un marciapiede all’altro.",
      order: [
        "I ciclisti che percorrono la strada ciclabile.",
        "Un’auto sulla strada ciclabile: è un’ospite e segue al tuo ritmo.",
        "Il traffico sulla strada che incrocia: i denti di squalo gli dicono di aspettare.",
      ],
      takeaway: "Su una strada ciclabile il ritmo lo decidi tu; le auto seguono.",
      looks:
        "Una strada pavimentata di rosso da un lato all’altro. All’inizio spesso c’è un cartello con scritto «fietsstraat» (strada ciclabile) e «auto te gast» (le auto sono ospiti).",
      purpose:
        "La strada è pensata per le bici, e ci si aspetta che le auto restino dietro di te invece di sorpassarti a forza. Il cartello non è un segnale stradale ufficiale, quindi per la precedenza valgono le solite regole.",
      tip: "Rossa da un lato all’altro: una strada per le bici, dove le auto sono ospiti.",
      sketchAlt:
        "Schizzo di una strada rossa da un lato all’altro. Una bici gialla va nel mezzo e un’auto la segue.",
    },
    bikebox: {
      title: "Casa avanzata e angolo cieco",
      intro:
        "A questo semaforo i ciclisti hanno un’area d’attesa rossa davanti alle auto: cerca nel disegno i riquadri rossi con una bici bianca. Aspettare lì ti rende visibile, soprattutto ai camionisti.",
      order: [
        "Il traffico sulla strada che incrocia, mentre il tuo semaforo è rosso.",
        "Quando il tuo semaforo diventa verde: partono per primi i ciclisti in attesa nella casa avanzata.",
        "Seguono le auto e i camion dietro la casa avanzata.",
      ],
      takeaway:
        "Aspetta nella casa avanzata, dove i conducenti possono vederti, mai accanto a un camion.",
      looks:
        "A un semaforo, un’area rossa con una bici bianca dipinta sopra, davanti alla linea dove si fermano le auto. Una corsia ciclabile porta fin lì.",
      purpose:
        "Quest’area rossa è la casa avanzata. Finché il semaforo è rosso, aspetti lì dentro, davanti alle auto, dove i conducenti possono vederti. Il punto proprio accanto alla parte anteriore del camion, dove siede il conducente, si chiama angolo cieco. Lì il conducente non vede una bici.",
      tip: "Aspetta davanti al camion, mai accanto. Se tu non vedi il conducente, il conducente non vede te.",
      sketchAlt:
        "Schizzo di un riquadro rosso con una bici bianca, davanti a una linea di arresto. Una bici gialla aspetta nel riquadro e un camion aspetta dietro la linea. Un’area ombreggiata accanto al camion mostra dove il conducente non vede.",
    },
  },
  galleries: {
    main: {
      title: "Sei incroci reali, dal facile al difficile",
      description:
        "Luoghi reali di Groningen, ognuno un po’ più trafficato del precedente. Scegli un’immagine per aprirne il disegno.",
      levels: ["Per iniziare", "Facile", "Medio", "Trafficato", "Difficile", "Il più difficile"],
    },
    sharkteeth: {
      title: "Sei incroci con denti di squalo",
      description:
        "Luoghi reali di Groningen dove i triangoli bianchi dicono a qualcuno di aspettare, da una sola fila di denti a molte. Scegli un’immagine per aprirne il disegno.",
      levels: [],
    },
    roundabout: {
      title: "Sei rotatorie",
      description:
        "Rotatorie reali di Groningen, da un semplice anello ad altre con piste ciclabili e attraversamenti tutto intorno. Scegli un’immagine per aprirne il disegno.",
      levels: [],
    },
    equal: {
      title: "Sei incroci senza denti né semafori",
      description:
        "Luoghi reali di Groningen senza denti di squalo, linee di arresto o semafori nei dati della mappa. I cartelli non sono registrati, quindi controlla sul posto. Scegli un’immagine per aprirne il disegno.",
      levels: [],
    },
    allgreen: {
      title: "Sei incroci con semaforo",
      description:
        "Incroci reali con semafori a Groningen. I dati della mappa non indicano quali danno il verde a tutti i ciclisti insieme: cerca il cartello sul posto. Scegli un’immagine per aprirne il disegno.",
      levels: [],
    },
    fietsstraat: {
      title: "Sei incroci su strade ciclabili",
      description:
        "Luoghi reali di Groningen dove una strada ciclabile incrocia altre strade. Scegli un’immagine per aprirne il disegno.",
      levels: [],
    },
    bikebox: {
      title: "Sei semafori dove le bici aspettano",
      description:
        "I primi quattro hanno una casa avanzata nei dati della mappa, disegnata in rosso davanti alle auto. Gli ultimi due sono semafori con corsie ciclabili dove non è registrata nessuna casa avanzata: controlla sul posto. Scegli un’immagine per aprirne il disegno.",
      levels: [],
    },
  },
  resources: {
    fietsfriend: {
      title: "FietsFriend: pedalare con sicurezza",
      description:
        "L’iniziativa FietsFriend dell’IWCN aiuta le persone a imparare ad andare in bici, a capire le norme stradali olandesi e a scoprire la città in bicicletta. Visita la loro pagina per informazioni sul FietsFriend Festival e per sapere come chiedere lezioni di bici individuali.",
      format: "Iniziativa ciclistica e lezioni",
      action: "Scopri FietsFriend",
    },
    "traffic-in-the-netherlands": {
      title: "Il traffico nei Paesi Bassi: camminare e pedalare in sicurezza",
      description:
        "Un opuscolo illustrato per chi è arrivato da poco nei Paesi Bassi. Spiega le regole più importanti per muoversi nel traffico a piedi e in bici, con il testo in olandese, arabo, inglese, francese e tigrino.",
      format: "PDF, 52 pagine, circa 10 MB",
      action: "Apri l’opuscolo",
    },
  },
};

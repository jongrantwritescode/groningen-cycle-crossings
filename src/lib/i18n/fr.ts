import type { Messages } from "./en";

/** The site text in French. Same shape as en.ts; `{name}` slots are filled in at run time. */
export const fr: Messages = {
  ui: {
    siteTagline: "Le vélo en toute sagesse à Groningen",
    homeLabel: "Accueil Fietswijs",
    viewsLabel: "Vues",
    tabLearn: "Apprendre",
    tabLearnMore: " les bases",
    tabExplore: "Explorer",
    tabExploreMore: " toute la carte",
    tabPlan: "Itinéraire",
    tabResources: "Ressources",
    languageLabel: "Langue",
    disclaimerTitle: "Avertissement.",
    disclaimer:
      "Fietswijs est un outil d’apprentissage ; il ne constitue ni une source officielle ni un conseil juridique. Les dessins sont réalisés à partir de données cartographiques collectées par des bénévoles et peuvent être incomplets ou obsolètes ; les voitures et le vélo « Vous » sont des exemples et non la circulation en temps réel. Dans la rue, respectez toujours la signalisation, les feux et le marquage au sol effectivement en place ainsi que le code de la route néerlandais, et circulez à vos propres risques.",
    translationNote:
      "Cette page est une traduction du site en anglais. En cas de doute, le texte anglais fait foi.",
    bikeSpaceKey: "Lignes rouges = pistes cyclables, bandes cyclables et rues cyclables",
    notFoundTitle: "Page introuvable",
    notFoundText: "La page que vous cherchez n’existe pas ou a été déplacée.",
    goHome: "Retour à l’accueil",
    errorTitle: "Cette page ne s’est pas chargée",
    errorText:
      "Un problème est survenu de notre côté. Vous pouvez actualiser la page ou revenir à l’accueil.",
    tryAgain: "Réessayer",
    mapLabel: "Carte de Groningen",
    mapLoading: "Chargement de la carte de Groningen…",
    mapFailed:
      "La carte n’a pas pu se charger pour le moment. Vous pouvez tout de même tout ouvrir depuis la liste à côté.",
    stepsCounter: "{done} étapes sur {total}",
    exploredCounter: "{count} explorés",
    progressSaveFailed:
      "Ce navigateur n’a pas pu enregistrer votre progression. Elle ne sera conservée que jusqu’à ce que vous quittiez cette page.",
    stepPinTitle: "Étape {number} : {title}",
    backToSixJunctions: "Retour aux six carrefours",
    backToNamed: "Retour à {name}",
    backToTheJunction: "l’intersection",
    backToMap: "Retour à la carte",
    backToSteps: "Retour aux étapes",
    exploreTitle: "Place maintenant au terrain.",
    exploreIntro:
      "Chaque point sur la carte est un vrai carrefour de Groningen — et vous pouvez aussi cliquer sur n’importe quel autre croisement de rues. Cliquez sur l’un d’eux pour voir sa configuration, le sens de circulation et la signification de chaque voie et de chaque marquage.",
    dotsTitle: "Ce que signifient les points",
    dotsHintBefore: "Choisissez un type pour n’afficher que ces points. Le bouton",
    dotsHintAfter: "ouvre l’exemple commenté correspondant.",
    exampleLabel: "Exemple : {kind}",
    seeWorkedExample: "Voir l’exemple commenté",
    exploredKey: "Vert = vous l’avez exploré",
    showAllKinds: "Afficher tous les types",
    openByName: "Ouvrir un carrefour par son nom",
    chooseJunction: "Choisissez un carrefour…",
    learnTitle: "Apprenez les règles néerlandaises du vélo en six étapes.",
    learnIntro:
      "Parcourez les six carrefours numérotés sur la carte de Groningen. Chacun ouvre un dessin : survolez ou touchez les marquages et les panneaux pour découvrir leur signification.",
    done: "terminé",
    seeMoreHarder: "Voir plus : six carrefours plus difficiles",
    allDoneTitle: "Les six étapes sont terminées !",
    allDoneText:
      "Prêt pour le terrain ? Découvrez la configuration réelle de {count} carrefours de Groningen.",
    continueToMap: "Continuer vers la carte complète",
    skipSteps: "Passer les étapes",
    comingSoonTitle: "Bientôt disponible",
    comingSoonText:
      "Nous n’avons pas encore dessiné cet endroit. Essayez de cliquer juste sur un croisement de deux rues, ou choisissez l’un des points de la carte.",
    stepEyebrow: "Étape {step} sur {total} · {dutch}",
    explainerLooks: "À quoi ça ressemble",
    explainerPurpose: "À quoi ça sert",
    explainerTip: "Pour s’en souvenir",
    readMore: "Pour en savoir plus",
    wikipediaEnglish: "Wikipédia, en anglais",
    wikipediaDutch: "Wikipédia, en néerlandais",
    sketchLabel: "Croquis d’exemple, pas un lieu réel",
    realJunction: "Voir le vrai carrefour",
    backToSketch: "Retour au croquis",
    seeMoreExamples: "Voir plus : six exemples réels",
    nextStep: "Suivant : étape {step}",
    finishSteps: "Terminer les six étapes",
    pictureFailed: "L’image n’a pas pu être chargée",
    drawingThumb: "Dessin en cours…",
    legendYou: "Vous",
    legendBikes: "Vélos",
    legendCars: "Voitures",
    legendBikeSpace: "Espace vélo",
    legendRoad: "Route",
    legendFootpath: "Voie piétonne",
    switchesSaveFailed:
      "Ce navigateur n’a pas pu enregistrer vos choix d’affichage pour les autres fenêtres ou votre prochaine visite.",
    visitSaveFailed:
      "Ce navigateur n’a pas pu enregistrer ce carrefour exploré pour votre prochaine visite.",
    overlayVisibility: "Affichage des surcouches",
    annotations: "Annotations",
    traffic: "Circulation",
    drawingLoading: "Dessin du carrefour en cours…",
    drawingFailed: "Ce dessin n’a pas pu être chargé.",
    remember: "À retenir",
    markings: "Marquages",
    priority: "Priorité",
    markingsHint:
      "Survolez ou touchez une voie, un marquage ou une lettre dans le dessin, ou choisissez-en un ci-dessous.",
    whoGoesFirst: "Qui passe en premier",
    numbersStep: "Les numéros du dessin indiquent où se trouve chacun.",
    numbersTeeth: "Les numéros du dessin l’indiquent à chaque rangée de dents de requin.",
    drawingCredit:
      "Le nord est en haut. Les pointillés animés indiquent le sens de circulation ; le vélo jaune, c’est vous, et les voitures sont des exemples, pas la circulation en temps réel. Dessiné d’après la configuration réelle des rues ; les marquages absents des données cartographiques n’apparaissent pas. ©",
    osmContributors: "les contributeurs d’OpenStreetMap",
    drawingOf: "Dessin de {name}",
    sceneYou: "Vous",
    viewChoice: "Dessin, carte ou vue de la rue",
    viewDrawing: "Dessin",
    viewMap: "Carte",
    viewStreet: "Vue de la rue",
    streetLoading: "Chargement de la vue de la rue…",
    streetNone: "Google n’a pas de photos de cet endroit en vue de la rue.",
    streetFailed: "La vue de la rue n’a pas pu se charger pour le moment.",
    streetViewOf: "Vue de la rue de {name}",
    openInGoogleMaps: "Ouvrir cet endroit dans Google Maps",
    openInOpenStreetMap: "Ouvrir cet endroit dans OpenStreetMap",
    aerialPhoto: "Photo aérienne",
    mapOrAerialPhoto: "Carte ou photo aérienne",
    zoomIn: "Zoom avant",
    zoomOut: "Zoom arrière",
    bikeData: "Données vélo",
    mapOf: "Carte de {name}",
    smallMapLoading: "Chargement de la carte…",
    smallMapFailed: "La carte n’a pas pu se charger pour le moment.",
    nearJunction: "Près de {name}",
    spotOnMap: "Un point sur la carte",
    sharedWithCars: "Partagé avec les voitures",
    chipSignals: "feux tricolores",
    chipRoundabout: "rond-point",
    chipPriority: "dents de requin",
    bikeBox: "sas vélo",
    storeFailed:
      "Ce navigateur n’a pas voulu enregistrer l’itinéraire. Vérifiez que les réglages de votre navigateur autorisent ce site à enregistrer des données (cookies et données de site).",
    savedOnDevice: "Enregistré sur cet appareil.",
    routeDeleted: "Itinéraire supprimé.",
    startPin: "Départ : {name}",
    endPin: "Arrivée : {name}",
    savedCounter: "{count} enregistrés",
    planTitle: "Préparez votre trajet et découvrez ce qui vous attend.",
    planIntro:
      "Choisissez votre point de départ (A) et votre destination (B) : dans les listes, en cliquant sur la carte ou en cherchant une adresse. Le premier clic sur la carte fixe A, le suivant fixe B. L’itinéraire privilégie les pistes cyclables et les rues cyclables, et indique les règles vélo à connaître en chemin.",
    entryOptions: "Options de saisie de l’itinéraire",
    chooseJunctions: "Choisir des carrefours",
    enterAddresses: "Saisir des adresses",
    fromAddress: "Adresse de départ (A)",
    toAddress: "Adresse d’arrivée (B)",
    addressesFrom: "Adresses de Groningen fournies par",
    addressesHelp:
      ". Choisissez un résultat, puis recommencez pour l’autre extrémité. Les itinéraires partent de la rue accessible aux vélos la plus proche.",
    from: "Départ (A)",
    to: "Arrivée (B)",
    swap: "Inverser",
    clear: "Effacer",
    routeDots: "Points des carrefours de l’itinéraire",
    routeDotsText:
      "Points = carrefours sur votre itinéraire. Cliquez sur l’un d’eux pour voir son dessin.",
    networkFailed:
      "Les données des rues nécessaires au calcul d’itinéraire n’ont pas pu être chargées.",
    workingOut: "Calcul de votre itinéraire…",
    noRoute:
      "Nous n’avons pas trouvé de trajet à vélo entre ces deux endroits. Essayez un point plus proche d’une rue.",
    yourRoute: "Votre itinéraire",
    routeSummary: "environ {minutes} min à allure tranquille · {share} % sur des voies cyclables",
    chipWithBox: "avec sas vélo",
    alongRoute: "Sur votre itinéraire",
    alongHint: "De A à B. Choisissez un carrefour pour ouvrir son dessin.",
    smallerOne:
      "Vous passez aussi par 1 petit carrefour sans feux ni dents de requin enregistrés : cherchez les panneaux ; s’il n’y en a pas, la circulation venant de droite passe en premier. ",
    smallerMany:
      "Vous passez aussi par {count} petits carrefours sans feux ni dents de requin enregistrés : cherchez les panneaux ; s’il n’y en a pas, la circulation venant de droite passe en premier. ",
    shortLeftOut: "Les tronçons de moins de {length} ne figurent pas dans la liste.",
    knowOnRide: "À savoir sur ce trajet",
    saveThisRoute: "Enregistrer cet itinéraire",
    saveRoute: "Enregistrer",
    browserOnly: "Pour l’instant, les itinéraires sont conservés uniquement dans ce navigateur.",
    savedRoutes: "Itinéraires enregistrés",
    nothingSaved:
      "Rien d’enregistré pour l’instant. Préparez un itinéraire et enregistrez-le pour le retrouver ici la prochaine fois.",
    deleteRoute: "Supprimer {name}",
    backToRoute: "Retour à l’itinéraire",
    addressPlaceholder: "Rue et numéro à Groningen",
    searching: "Recherche…",
    findStart: "Chercher l’adresse de départ",
    findDestination: "Chercher l’adresse d’arrivée",
    noAddresses: "Aucune adresse trouvée à Groningen. Essayez le nom de la rue et le numéro.",
    addressFailed:
      "La recherche d’adresse n’a pas pu se charger. Réessayez, ou choisissez un carrefour ou un point sur la carte.",
    searchingAddresses: "Recherche d’adresses à Groningen…",
    currentLocation: "Lieu choisi : {name}",
    chooseResult: "Choisissez un résultat de recherche pour définir cet emplacement.",
    addressResults: "{label} : résultats",
    resourcesTitle: "Ressources",
    resourcesIntro:
      "D’autres lectures sur le code de la route néerlandais, réalisées par d’autres personnes. Chaque lien ouvre leur propre site dans un nouvel onglet.",
    opensNewTab: "(s’ouvre dans un nouvel onglet)",
    servedBy: " · hébergé sur le site {host}",
    noticeTitle: "Contenus de tiers et absence d’affiliation",
    noticeSummary:
      "Projet indépendant, sans affiliation avec IWCN, Verkeerswijzer Groningen ni la University of Twente. Les contenus liés appartiennent à leurs titulaires respectifs.",
    noticeMore: "Lire l’avis complet",
    notice1:
      "Fietswijs est un projet d’apprentissage indépendant. Il n’est ni affilié à, ni approuvé, ni parrainé par, ni lié d’aucune autre manière à la University of Twente, Verkeerswijzer Groningen, l’International Welcome Center North (IWCN) ou toute autre organisation ou personne dont les contenus sont répertoriés ou liés sur cette page, et aucune d’entre elles n’a examiné ni approuvé Fietswijs.",
    notice2:
      "L’ensemble des contenus liés, y compris leurs textes, illustrations, noms et logos, est la propriété de leurs titulaires respectifs et peut être protégé par le droit d’auteur, le droit des marques et d’autres droits de propriété intellectuelle. Fietswijs n’héberge, ne copie ni ne modifie ces contenus ; il se borne à renvoyer vers le lieu où ils sont publiés. Les noms des organisations et les titres des œuvres sont utilisés uniquement afin d’identifier la source de chaque élément. Aucune licence ni aucun autre droit d’utilisation n’est concédé, expressément ou implicitement.",
    notice3:
      "Les liens sont fournis à titre purement informatif. Un lien ne signifie pas que Fietswijs approuve l’organisation liée, ses opinions ou ses services. Fietswijs n’exerce aucun contrôle et décline toute responsabilité quant au contenu, à l’exactitude, à l’exhaustivité, à la disponibilité ou à la sécurité de tout contenu ou site lié, ainsi que pour toute perte ou tout dommage résultant de son utilisation. Les conditions d’utilisation et la politique de confidentialité du site lié s’appliquent lorsque vous le consultez.",
    noticeTranslation:
      "Le présent avis est une traduction. En cas de divergence avec la version anglaise, la version anglaise prévaut.",
  },
  parts: {
    roundabout: {
      label: "Rond-point",
      description:
        "Tout le monde tourne dans le sens inverse des aiguilles d’une montre, vélos compris. La circulation déjà engagée sur le rond-point passe avant celle qui y entre. Tendez le bras droit avant d’en sortir.",
    },
    signals: {
      label: "Feux tricolores",
      description:
        "Suivez le petit feu avec le symbole vélo, pas le grand feu destiné aux voitures. À de nombreux carrefours de Groningen, tous les feux vélo passent au vert en même temps (« Tegelijk groen »), si bien que les cyclistes peuvent traverser dans toutes les directions à la fois.",
    },
    teeth: {
      label: "Dents de requin",
      description:
        "Une rangée de triangles blancs en travers d’une voie. Celui qui a les pointes tournées vers lui doit céder le passage à toute la circulation sur la route ou la piste devant lui. Vous n’êtes pas obligé de vous arrêter si la voie est libre.",
    },
    stop: {
      label: "Ligne d’arrêt",
      description:
        "Une ligne blanche continue accompagnée d’un panneau stop : marquez l’arrêt complet, à vélo aussi, puis cédez le passage à toute la circulation transversale.",
    },
    bikebox: {
      label: "Sas vélo",
      description:
        "Une zone d’attente rouge pour les vélos, devant la ligne d’arrêt des voitures. Au feu rouge, remontez la file et attendez dans le sas, où tous les conducteurs peuvent vous voir ; au vert, vous partez en premier.",
    },
    cyclepath: {
      label: "Piste cyclable",
      description:
        "Une voie rouge séparée des voitures. Lorsqu’elle longe la route, vous devez l’emprunter au lieu de la route. Les flèches indiquent si elle est à sens unique ou à double sens pour les vélos ; dans les deux cas, tenez votre droite.",
    },
    bikelane: {
      label: "Bande cyclable",
      description:
        "Une bande rouge le long du bord de la chaussée. Si elle est délimitée par une ligne continue, les voitures ne doivent pas y circuler ; avec une ligne discontinue, elles peuvent la franchir brièvement. Personne n’a le droit d’y stationner.",
    },
    fietsstraat: {
      label: "Rue cyclable",
      description:
        "Toute la rue est rouge et conçue pour les vélos ; les voitures y sont admises en tant qu’invitées. Les conducteurs sont censés rester derrière vous et modérer leur vitesse.",
    },
    contra: {
      label: "Sens unique, sauf vélos",
      description:
        "Les voitures ne peuvent circuler ici que dans un sens, mais un panneau portant la mention « uitgezonderd » avec un vélo vous permet de rouler à contresens. Tenez bien votre droite : les conducteurs ne s’attendent peut-être pas à vous voir.",
    },
    zebra: {
      label: "Passage piéton",
      description:
        "Les piétons qui sont sur le passage piéton, ou qui s’apprêtent manifestement à s’y engager, passent en premier : avant les voitures et avant vous à vélo.",
    },
    mainroad: {
      label: "Chaussée principale",
      description:
        "La chaussée réservée aux voitures, bus et poids lourds, qui circulent à droite. S’il y a une piste cyclable ou une bande cyclable à côté, c’est là que vous roulez.",
    },
    street: {
      label: "Rue résidentielle",
      description:
        "Pas d’espace séparé pour les vélos : vous partagez la rue et tenez votre droite. Là où une rue résidentielle croise une autre voie sans panneaux ni dents de requin, la circulation venant de droite passe en premier.",
    },
    bus: {
      label: "Voie de bus",
      description:
        "Réservée aux bus. N’y roulez pas à vélo, et quand vous en traversez une, n’oubliez pas que les bus sont rapides, silencieux et ont souvent leurs propres feux.",
    },
    footpath: {
      label: "Voie piétonne",
      description:
        "Réservée aux piétons. Il est interdit de rouler à vélo sur le trottoir : descendez et poussez votre vélo si vous devez l’emprunter.",
    },
  },
  kinds: {
    roundabout: {
      label: "Rond-point",
      intro:
        "Ici, tout le monde tourne dans le sens inverse des aiguilles d’une montre. En ville, les cyclistes sur l’anneau rouge passent généralement avant les voitures qui entrent ou sortent ; là où il y a des dents de requin, elles indiquent qui doit attendre.",
      order: [
        "Les cyclistes sur l’anneau rouge et les voitures qui tournent sur le rond-point.",
        "Les voitures qui quittent le rond-point, une fois qu’aucun cycliste n’est sur l’anneau devant elles.",
        "La circulation qui attend pour entrer sur le rond-point.",
      ],
      takeaway:
        "Roulez dans le sens inverse des aiguilles d’une montre, regardez dans quel sens pointent les dents et signalez votre sortie.",
    },
    signals: {
      label: "Carrefour à feux",
      intro:
        "Ici, ce sont les feux qui décident qui passe. Regardez les petits feux vélo plutôt que les grands feux destinés aux voitures.",
      order: [
        "Ceux qui ont le feu vert.",
        "Parmi ceux qui ont le vert : la circulation qui va tout droit et les piétons qui traversent.",
        "La circulation qui tourne en coupant leur trajectoire : elle laisse d’abord passer les autres.",
      ],
      takeaway:
        "Attendez votre propre feu vélo et, quand il est vert, restez attentif aux véhicules qui tournent.",
    },
    priority: {
      label: "Carrefour avec priorité",
      intro:
        "Pas de feux : ce sont les dents de requin au sol qui décident qui passe en premier. Si les pointes sont tournées vers vous, vous attendez.",
      order: [
        "Tous ceux qui sont sur la route ou la piste sans dents de requin, vélos comme voitures.",
        "La circulation face aux dents de requin, une fois la voie libre.",
      ],
      takeaway:
        "Dents tournées vers vous = cédez le passage à tous ceux qui sont sur la route ou la piste devant vous.",
    },
    plain: {
      label: "Carrefour",
      intro:
        "Aucun feu ni aucune dent de requin n’est enregistré ici, alors cherchez les panneaux. En leur absence, la circulation venant de votre droite passe en premier.",
      order: [
        "La circulation venant de droite, qu’il s’agisse d’un vélo ou d’une voiture.",
        "Ensuite, entre véhicules venant de directions opposées : la circulation qui va tout droit.",
        "En dernier : la circulation qui tourne à gauche en coupant la circulation en sens inverse.",
      ],
      takeaway:
        "Ni panneaux, ni dents, ni feux ? Celui qui vient de droite passe en premier, vélo ou voiture.",
    },
  },
  lessons: {
    sharkteeth: {
      title: "Dents de requin et céder le passage",
      intro:
        "Ici, une rue latérale débouche sur une route plus fréquentée. Les triangles blancs au sol indiquent à ceux qui sortent de la rue latérale, vous compris, qu’ils doivent attendre.",
      order: [
        "Les voitures et les cyclistes déjà sur la route principale.",
        "Ceux qui sortent de la rue latérale : ils attendent derrière les dents de requin jusqu’à ce que la voie soit libre.",
      ],
      takeaway:
        "Dents tournées vers vous = vous attendez tous ceux qui sont sur la route où vous vous engagez.",
      looks:
        "Une rangée de triangles blancs peints en travers de la route, juste avant qu’elle en rejoigne une autre. Leurs pointes sont tournées vers la circulation qui doit attendre. Un panneau avec un triangle rouge pointe en bas se trouve souvent à côté.",
      purpose:
        "Elles vous indiquent de céder le passage. Laissez passer d’abord tous ceux qui sont sur la route où vous vous engagez, vélos comme voitures, et ne repartez que lorsque la voie est libre.",
      tip: "Pensez à la gueule ouverte d’un requin : on n’y entre pas. Si les pointes sont tournées vers vous, vous attendez.",
      sketchAlt:
        "Croquis d’une rue latérale qui rejoint une route principale. Une rangée de triangles blancs en travers de la rue latérale pointe vers un vélo jaune, qui attend pendant qu’une voiture passe sur la route principale.",
    },
    roundabout: {
      title: "Rond-point avec anneau cyclable",
      intro:
        "Les cyclistes ont leur propre anneau rouge autour du rond-point. En ville, les voitures doivent généralement vous attendre, mais vérifiez toujours le marquage.",
      order: [
        "Les cyclistes sur l’anneau rouge.",
        "Les voitures déjà engagées sur le rond-point ; elles attendent l’anneau quand elles sortent.",
        "Les voitures qui attendent pour entrer.",
      ],
      takeaway:
        "Roulez dans le sens inverse des aiguilles d’une montre, regardez les dents et tendez le bras quand vous sortez.",
      looks:
        "Un îlot rond autour duquel tourne la circulation. À Groningen, une piste cyclable rouge en fait souvent le tour par l’extérieur, comme un anneau, avec des dents de requin là où les routes la croisent.",
      purpose:
        "Tout le monde tourne dans le sens inverse des aiguilles d’une montre, donc personne n’arrive droit sur quelqu’un d’autre. En ville, les voitures qui croisent la piste cyclable rouge ont généralement des dents de requin devant elles et vous attendent. Hors agglomération, ce sont souvent les vélos sur la piste cyclable rouge qui attendent les voitures, alors regardez toujours de quel côté pointent les dents.",
      tip: "Faites le tour de l’îlot dans le sens inverse des aiguilles d’une montre, et laissez les dents vous dire qui attend.",
      sketchAlt:
        "Croquis d’un rond-point entouré d’une piste cyclable rouge. Sur chaque route, des dents de requin sont tournées vers les voitures, et un vélo jaune fait le tour sur la piste cyclable rouge.",
    },
    equal: {
      title: "Priorité à droite",
      intro:
        "Un croisement résidentiel calme, sans panneaux, sans feux et sans marquage. Imaginez que vous arrivez par le sud, en bas du dessin : une seule règle simple décide qui passe.",
      order: [
        "La circulation venant de votre droite, sur la branche est.",
        "Vous, qui arrivez par le sud.",
        "La circulation venant de votre gauche, sur la branche ouest : elle vous attend.",
      ],
      takeaway:
        "Ni panneaux ni dents ? Celui qui vient de votre droite passe en premier, vélo ou voiture.",
      looks:
        "Rien du tout : pas de panneaux, pas de dents de requin et pas de feux. Juste deux rues calmes qui se croisent.",
      purpose:
        "Quand rien n’indique qui passe en premier, la circulation venant de votre droite passe d’abord. La règle est la même pour les vélos et les voitures, donc une voiture qui arrive de votre gauche vous attend.",
      tip: "Rien à voir ? Regardez à droite. Celui qui vient de votre droite passe en premier.",
      sketchAlt:
        "Croquis de deux rues qui se croisent sans aucun marquage. Un vélo jaune arrive par le bas et attend une voiture qui vient de sa droite.",
    },
    allgreen: {
      title: "Vert dans toutes les directions",
      intro:
        "Une spécialité de Groningen : tous les feux vélo passent au vert en même temps pendant que toutes les voitures attendent. Le carrefour est à vous pendant quelques secondes.",
      order: [
        "Tous les cyclistes, venant de toutes les directions à la fois. Aucun cycliste ne passe avant un autre. Regardez-vous donc et laissez-vous de la place.",
        "Les voitures : elles restent derrière leur ligne d’arrêt jusqu’à la fin de la phase vélo.",
      ],
      takeaway:
        "Tous les vélos partent ensemble : traversez dans le sens que vous voulez, mais faites attention les uns aux autres.",
      looks:
        "Un carrefour à feux où tous les feux vélo passent au vert en même temps, pendant que tous les feux des voitures restent au rouge.",
      purpose:
        "Pendant un court moment, le carrefour est réservé aux vélos : vous pouvez traverser dans n’importe quelle direction sans qu’une voiture tourne devant vous. Ici, aucun cycliste ne passe avant un autre, pas même celui qui vient de droite. Regardez-vous donc et laissez-vous de la place.",
      tip: "Tous les vélos au vert, toutes les voitures au rouge. Regardez alors les autres cyclistes et mettez-vous d’accord sur qui passe en premier.",
      sketchAlt:
        "Croquis d’un carrefour à feux. Des vélos arrivent des quatre côtés au vert, pendant que les voitures attendent au rouge derrière les lignes d’arrêt blanches.",
    },
    fietsstraat: {
      title: "Rue cyclable",
      intro:
        "Une rue conçue pour les vélos, où les voitures sont admises en tant qu’invitées. Vous la reconnaîtrez à son revêtement rouge d’un trottoir à l’autre.",
      order: [
        "Les cyclistes qui roulent dans la rue cyclable.",
        "Une voiture dans la rue cyclable : invitée, elle suit à votre rythme.",
        "La circulation sur la rue transversale : les dents de requin lui indiquent d’attendre.",
      ],
      takeaway: "Dans une rue cyclable, c’est vous qui donnez le rythme ; les voitures suivent.",
      looks:
        "Une rue au revêtement rouge d’un bord à l’autre. Au début, un panneau indique souvent « fietsstraat » (rue cyclable) et « auto te gast » (les voitures sont invitées).",
      purpose:
        "La rue est conçue pour les vélos, et les voitures sont censées rester derrière vous plutôt que de forcer le passage. Ce panneau n’est pas un panneau de signalisation officiel, donc les règles de priorité habituelles s’appliquent toujours.",
      tip: "Rouge d’un bord à l’autre : une rue pour les vélos, où les voitures sont invitées.",
      sketchAlt:
        "Croquis d’une rue rouge d’un bord à l’autre. Un vélo jaune roule au milieu, et une voiture le suit.",
    },
    bikebox: {
      title: "Sas vélo et angle mort",
      intro:
        "À ces feux, les cyclistes disposent d’une zone d’attente rouge devant les voitures : repérez dans le dessin les cases rouges avec un vélo blanc. En attendant là, vous restez visible, surtout pour les conducteurs de poids lourds.",
      order: [
        "La circulation sur la route transversale, tant que votre feu est rouge.",
        "Quand votre feu passe au vert : les cyclistes qui attendent dans le sas rouge partent en premier.",
        "Les voitures et les poids lourds derrière le sas suivent.",
      ],
      takeaway:
        "Attendez dans le sas, là où les conducteurs vous voient, jamais à côté d’un poids lourd.",
      looks:
        "Aux feux, une zone rouge avec un vélo blanc peint dedans, devant la ligne où les voitures s’arrêtent. Une bande cyclable y mène.",
      purpose:
        "Cette zone rouge, c’est le sas vélo. Quand le feu est rouge, vous y attendez, devant les voitures, là où les conducteurs vous voient. L’endroit juste à côté de l’avant du poids lourd, là où le conducteur est assis, s’appelle l’angle mort. Le conducteur ne peut pas y voir un vélo.",
      tip: "Attendez devant le poids lourd, jamais à côté. Si vous ne voyez pas le conducteur, le conducteur ne vous voit pas.",
      sketchAlt:
        "Croquis d’une case rouge avec un vélo blanc, devant une ligne d’arrêt. Un vélo jaune attend dans la case et un poids lourd attend derrière la ligne. Une zone ombrée à côté du poids lourd montre où son conducteur ne voit rien.",
    },
  },
  galleries: {
    main: {
      title: "Six vrais carrefours, du plus facile au plus difficile",
      description:
        "Des lieux réels de Groningen, chacun un peu plus fréquenté que le précédent. Choisissez une image pour ouvrir son dessin.",
      levels: [
        "Pour commencer en douceur",
        "Facile",
        "Moyen",
        "Fréquenté",
        "Difficile",
        "Le plus difficile",
      ],
    },
    sharkteeth: {
      title: "Six carrefours avec dents de requin",
      description:
        "Des lieux réels de Groningen où les triangles blancs indiquent à quelqu’un d’attendre, d’une seule rangée de dents à plusieurs. Choisissez une image pour ouvrir son dessin.",
      levels: [],
    },
    roundabout: {
      title: "Six ronds-points",
      description:
        "De vrais ronds-points de Groningen, du simple anneau à ceux entourés de pistes cyclables et de passages. Choisissez une image pour ouvrir son dessin.",
      levels: [],
    },
    equal: {
      title: "Six carrefours sans dents ni feux",
      description:
        "Des lieux réels de Groningen sans dents de requin, lignes d’arrêt ni feux dans les données cartographiques. Les panneaux n’y sont pas enregistrés : vérifiez donc sur place. Choisissez une image pour ouvrir son dessin.",
      levels: [],
    },
    allgreen: {
      title: "Six carrefours à feux",
      description:
        "De vrais carrefours à feux de Groningen. Les données cartographiques n’indiquent pas lesquels donnent le vert à tous les cyclistes en même temps : cherchez le panneau sur place. Choisissez une image pour ouvrir son dessin.",
      levels: [],
    },
    fietsstraat: {
      title: "Six carrefours dans des rues cyclables",
      description:
        "Des lieux réels de Groningen où une rue cyclable croise d’autres rues. Choisissez une image pour ouvrir son dessin.",
      levels: [],
    },
    bikebox: {
      title: "Six feux où les vélos attendent",
      description:
        "Les quatre premiers ont un sas vélo dans les données cartographiques, dessiné en rouge devant les voitures. Les deux derniers sont des feux avec bandes cyclables où aucun sas n’est enregistré : vérifiez sur place. Choisissez une image pour ouvrir son dessin.",
      levels: [],
    },
  },
  resources: {
    fietsfriend: {
      title: "FietsFriend : pédaler en toute confiance",
      description:
        "L’initiative FietsFriend de l’IWCN aide à apprendre à faire du vélo, à comprendre le code de la route néerlandais et à découvrir la ville à vélo. Consultez leur page pour en savoir plus sur le FietsFriend Festival et sur la manière de demander des cours de vélo individuels.",
      format: "Initiative vélo et cours",
      action: "Découvrir FietsFriend",
    },
    "traffic-in-the-netherlands": {
      title: "La circulation aux Pays-Bas : marcher et rouler à vélo en sécurité",
      description:
        "Une brochure illustrée destinée aux personnes récemment arrivées aux Pays-Bas. Elle explique les règles les plus importantes pour circuler à pied et à vélo, avec le texte en néerlandais, arabe, anglais, français et tigrigna.",
      format: "PDF, 52 pages, environ 10 Mo",
      action: "Ouvrir la brochure",
    },
  },
};

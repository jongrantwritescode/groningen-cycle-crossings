import type { Messages } from "./en";

/** The site text in Romanian. Same shape as en.ts; `{name}` slots are filled in at run time. */
export const ro: Messages = {
  ui: {
    siteTagline: "Cu bicicleta, cu cap, în Groningen",
    homeLabel: "Fietswijs – pagina principală",
    viewsLabel: "Vizualizări",
    tabLearn: "Învață",
    tabLearnMore: " elementele de bază",
    tabExplore: "Explorează",
    tabExploreMore: " harta completă",
    tabPlan: "Planificare",
    tabResources: "Resurse",
    languageLabel: "Limbă",
    disclaimerTitle: "Declinarea răspunderii.",
    disclaimer:
      "Fietswijs este un material de învățare, nu o sursă oficială și nici consultanță juridică. Desenele sunt realizate pe baza unor date stradale cartografiate de voluntari și pot fi incomplete sau depășite; mașinile și bicicleta „Tu” sunt exemple, nu trafic în timp real. Pe stradă, respectă întotdeauna indicatoarele, semafoarele și marcajele rutiere existente, precum și regulile de circulație din Țările de Jos; circuli pe propria răspundere.",
    translationNote:
      "Această pagină este o traducere a site-ului în limba engleză. În caz de îndoială, textul în limba engleză are prioritate.",
    bikeSpaceKey: "Linii roșii = piste, benzi și străzi pentru biciclete",
    notFoundTitle: "Pagina nu a fost găsită",
    notFoundText: "Pagina pe care o cauți nu există sau a fost mutată.",
    goHome: "Mergi la pagina principală",
    errorTitle: "Pagina nu s-a încărcat",
    errorText:
      "Ceva n-a mers bine la noi. Poți încerca să reîncarci pagina sau să revii la pagina principală.",
    tryAgain: "Încearcă din nou",
    mapLabel: "Harta orașului Groningen",
    mapLoading: "Se încarcă harta orașului Groningen…",
    mapFailed: "Harta nu s-a putut încărca acum. Poți deschide totuși orice din lista de lângă ea.",
    stepsCounter: "{done} din {total} pași",
    exploredCounter: "{count} explorate",
    progressSaveFailed:
      "Acest browser nu ți-a putut salva progresul. Se va păstra doar până când părăsești pagina.",
    stepPinTitle: "Pasul {number}: {title}",
    backToSixJunctions: "Înapoi la cele șase intersecții",
    backToNamed: "Înapoi la {name}",
    backToTheJunction: "intersecție",
    backToMap: "Înapoi la hartă",
    backToSteps: "Înapoi la pași",
    exploreTitle: "Acum explorează realitatea.",
    exploreIntro:
      "Fiecare punct de pe hartă este o intersecție reală din Groningen — și poți da clic și pe orice altă încrucișare de străzi. Dă clic pe una ca să vezi cum este construită, în ce direcție circulă traficul și ce înseamnă fiecare bandă și fiecare marcaj.",
    dotsTitle: "Ce înseamnă punctele",
    dotsHintBefore: "Alege un tip ca să vezi doar acele puncte. Butonul",
    dotsHintAfter: "deschide exemplul explicat pentru acel tip.",
    exampleLabel: "Exemplu: {kind}",
    seeWorkedExample: "Vezi exemplul explicat",
    exploredKey: "Verde = ai explorat-o deja",
    showAllKinds: "Arată toate tipurile",
    openByName: "Deschide o intersecție după nume",
    chooseJunction: "Alege o intersecție…",
    learnTitle: "Învață regulile olandeze pentru bicicliști în șase pași.",
    learnIntro:
      "Parcurge cele șase intersecții numerotate de pe harta orașului Groningen. Fiecare deschide un desen — treci cu mouse-ul peste marcaje și indicatoare sau atinge-le ca să afli ce înseamnă.",
    done: "gata",
    seeMoreHarder: "Vezi mai multe: șase intersecții mai grele",
    allDoneTitle: "Ai terminat toți cei șase pași!",
    allDoneText:
      "Ești gata pentru realitate? Vezi cum arată de fapt {count} intersecții din tot orașul Groningen.",
    continueToMap: "Continuă la harta completă",
    skipSteps: "Sari peste pași",
    comingSoonTitle: "În curând",
    comingSoonText:
      "Încă n-am desenat acest loc. Încearcă să dai clic exact pe încrucișarea a două străzi sau alege unul dintre punctele de pe hartă.",
    stepEyebrow: "Pasul {step} din {total} · {dutch}",
    explainerLooks: "Cum arată",
    explainerPurpose: "La ce folosește",
    explainerTip: "Cum să ții minte",
    readMore: "Citește mai mult",
    wikipediaEnglish: "Wikipedia, în engleză",
    wikipediaDutch: "Wikipedia, în neerlandeză",
    sketchLabel: "Schiță de exemplu, nu un loc real",
    realJunction: "Vezi intersecția reală",
    backToSketch: "Înapoi la schiță",
    seeMoreExamples: "Vezi mai multe: șase exemple reale",
    nextStep: "Următorul: pasul {step}",
    finishSteps: "Termină cei șase pași",
    pictureFailed: "Imaginea nu s-a putut încărca",
    drawingThumb: "Se desenează…",
    legendYou: "Tu",
    legendBikes: "Biciclete",
    legendCars: "Mașini",
    legendBikeSpace: "Spațiu pentru biciclete",
    legendRoad: "Drum",
    legendFootpath: "Trotuar",
    switchesSaveFailed:
      "Acest browser nu ți-a putut salva opțiunile pentru alte ferestre sau pentru următoarea vizită.",
    visitSaveFailed:
      "Acest browser nu a putut salva această intersecție explorată pentru următoarea vizită.",
    overlayVisibility: "Ce se afișează peste desen",
    annotations: "Adnotări",
    traffic: "Trafic",
    drawingLoading: "Se desenează intersecția…",
    drawingFailed: "Acest desen nu s-a putut încărca.",
    remember: "Reține",
    markings: "Marcaje",
    priority: "Prioritate",
    markingsHint:
      "Treci cu mouse-ul peste o bandă, un marcaj sau o literă din desen ori atinge-le — sau alege una mai jos.",
    whoGoesFirst: "Cine trece primul",
    numbersStep: "Numerele din desen arată unde se află fiecare.",
    numbersTeeth: "Numerele din desen arată acest lucru la fiecare rând de dinți de rechin.",
    drawingCredit:
      "Nordul este în sus. Liniile punctate în mișcare arată sensul de circulație; bicicleta galbenă ești tu, iar mașinile sunt exemple, nu trafic în timp real. Desenat după configurația reală a străzilor; marcajele care nu sunt înregistrate în datele hărții nu apar. ©",
    osmContributors: "contributorii OpenStreetMap",
    drawingOf: "Desenul intersecției {name}",
    sceneYou: "Tu",
    viewChoice: "Desen, hartă sau Street View",
    viewDrawing: "Desen",
    viewMap: "Hartă",
    viewStreet: "Street View",
    streetLoading: "Se încarcă Street View…",
    streetNone: "Google nu are fotografii Street View pentru acest loc.",
    streetFailed: "Street View nu s-a putut încărca acum.",
    streetViewOf: "Street View pentru {name}",
    openInGoogleMaps: "Deschide acest loc în Google Maps",
    openInOpenStreetMap: "Deschide acest loc în OpenStreetMap",
    aerialPhoto: "Fotografie aeriană",
    mapOrAerialPhoto: "Hartă sau fotografie aeriană",
    zoomIn: "Mărește",
    zoomOut: "Micșorează",
    bikeData: "Date despre biciclete",
    mapOf: "Harta pentru {name}",
    smallMapLoading: "Se încarcă harta…",
    smallMapFailed: "Harta nu s-a putut încărca acum.",
    nearJunction: "Lângă {name}",
    spotOnMap: "Un loc pe hartă",
    sharedWithCars: "Împărțit cu mașinile",
    chipSignals: "semafoare",
    chipRoundabout: "sens giratoriu",
    chipPriority: "dinți de rechin",
    bikeBox: "zonă de așteptare pentru biciclete",
    storeFailed:
      "Acest browser nu a vrut să salveze traseul. Verifică dacă setările browserului permit acestui site să salveze date (cookie-uri și date ale site-urilor).",
    savedOnDevice: "Salvat pe acest dispozitiv.",
    routeDeleted: "Traseu șters.",
    startPin: "Plecare: {name}",
    endPin: "Sosire: {name}",
    savedCounter: "{count} salvate",
    planTitle: "Planifică un drum și vezi ce te așteaptă.",
    planIntro:
      "Alege de unde pleci (A) și unde mergi (B) — din liste, dând clic pe hartă sau căutând o adresă: primul clic pe hartă stabilește punctul A, următorul punctul B. Traseul preferă pistele și străzile pentru biciclete și enumeră regulile pentru bicicliști de care vei avea nevoie pe drum.",
    entryOptions: "Moduri de a introduce traseul",
    chooseJunctions: "Alege intersecții",
    enterAddresses: "Introdu adrese",
    fromAddress: "Adresa de plecare (A)",
    toAddress: "Adresa de destinație (B)",
    addressesFrom: "Adrese din Groningen preluate din",
    addressesHelp:
      ". Alege un rezultat, apoi repetă pentru celălalt capăt. Traseele pornesc de la cea mai apropiată stradă accesibilă bicicletelor.",
    from: "De la (A)",
    to: "Până la (B)",
    swap: "Inversează",
    clear: "Șterge",
    routeDots: "Punctele intersecțiilor de pe traseu",
    routeDotsText: "Puncte = intersecțiile de pe traseul tău. Dă clic pe unul ca să vezi desenul.",
    networkFailed: "Datele despre străzi pentru planificare nu s-au putut încărca.",
    workingOut: "Se calculează traseul…",
    noRoute:
      "N-am găsit niciun drum cu bicicleta între aceste două locuri. Încearcă un loc mai aproape de o stradă.",
    yourRoute: "Traseul tău",
    routeSummary: "cam {minutes} min într-un ritm lejer · {share}% pe spațiu pentru biciclete",
    chipWithBox: "cu zonă de așteptare pentru biciclete",
    alongRoute: "Pe traseul tău",
    alongHint: "De la A la B. Alege o intersecție ca să-i deschizi desenul.",
    smallerOne:
      "Mai treci și printr-o intersecție mai mică fără semafoare sau dinți de rechin înregistrați: caută indicatoare, iar dacă nu există niciunul, are prioritate traficul care vine din dreapta. ",
    smallerMany:
      "Mai treci și prin {count} intersecții mai mici fără semafoare sau dinți de rechin înregistrați: caută indicatoare, iar dacă nu există niciunul, are prioritate traficul care vine din dreapta. ",
    shortLeftOut: "Porțiunile mai scurte de {length} nu apar în listă.",
    knowOnRide: "Ce trebuie să știi pe acest drum",
    saveThisRoute: "Salvează acest traseu",
    saveRoute: "Salvează traseul",
    browserOnly: "Deocamdată traseele se păstrează doar în acest browser.",
    savedRoutes: "Trasee salvate",
    nothingSaved:
      "Nimic salvat încă. Planifică un traseu și salvează-l ca să-l găsești aici data viitoare.",
    deleteRoute: "Șterge {name}",
    backToRoute: "Înapoi la traseu",
    addressPlaceholder: "Strada și numărul din Groningen",
    searching: "Se caută…",
    findStart: "Caută adresa de plecare",
    findDestination: "Caută adresa de destinație",
    noAddresses:
      "Nu s-a găsit nicio adresă în Groningen. Încearcă numele străzii și numărul casei.",
    addressFailed:
      "Căutarea adreselor nu s-a putut încărca. Încearcă din nou sau alege o intersecție ori un loc pe hartă.",
    searchingAddresses: "Se caută adrese în Groningen…",
    currentLocation: "Locul ales: {name}",
    chooseResult: "Alege un rezultat al căutării ca să stabilești acest loc.",
    addressResults: "Rezultatele căutării: {label}",
    resourcesTitle: "Resurse",
    resourcesIntro:
      "Mai multe materiale despre regulile de circulație din Țările de Jos, realizate de alte persoane. Fiecare link le deschide propriul site într-o filă nouă.",
    opensNewTab: "(se deschide într-o filă nouă)",
    servedBy: " · găzduit pe site-ul {host}",
    noticeTitle: "Materiale ale terților și lipsa oricărei afilieri",
    noticeSummary:
      "Proiect independent, neafiliat cu IWCN, Verkeerswijzer Groningen sau University of Twente. Materialele la care se face trimitere aparțin proprietarilor lor.",
    noticeMore: "Citește notificarea completă",
    notice1:
      "Fietswijs este un proiect de învățare independent. Acesta nu este afiliat cu, susținut de, sponsorizat de sau legat în orice alt mod de University of Twente, Verkeerswijzer Groningen, International Welcome Center North (IWCN) ori de orice altă organizație sau persoană ale cărei materiale sunt enumerate sau la care se face trimitere pe această pagină, iar niciuna dintre acestea nu a examinat sau aprobat Fietswijs.",
    notice2:
      "Toate materialele la care se face trimitere, inclusiv textele, ilustrațiile, denumirile și siglele acestora, sunt proprietatea titularilor respectivi și pot fi protejate prin drepturi de autor, drepturi asupra mărcilor și alte drepturi de proprietate intelectuală. Fietswijs nu găzduiește, nu copiază și nu modifică aceste materiale; doar face trimitere la locul în care sunt publicate. Denumirile organizațiilor și titlurile lucrărilor sunt folosite exclusiv pentru a identifica sursa fiecărui material. Nu se acordă și nu se subînțelege nicio licență sau alt drept de utilizare a vreunuia dintre acestea.",
    notice3:
      "Linkurile sunt furnizate exclusiv în scop informativ. Un link nu înseamnă că Fietswijs susține organizația la care se face trimitere, opiniile sau serviciile acesteia. Fietswijs nu controlează și nu își asumă nicio responsabilitate sau răspundere pentru conținutul, exactitatea, caracterul complet, disponibilitatea sau securitatea oricărui material sau site web la care se face trimitere ori pentru orice pierdere sau prejudiciu rezultat din utilizarea acestora. Atunci când vizitezi site-ul web la care se face trimitere, se aplică termenii de utilizare și politica de confidențialitate ale acestuia.",
    noticeTranslation:
      "Prezenta notificare este o traducere. În cazul oricărei neconcordanțe între aceasta și versiunea în limba engleză, versiunea în limba engleză prevalează.",
  },
  parts: {
    roundabout: {
      label: "Sens giratoriu",
      description:
        "Toată lumea circulă în sens invers acelor de ceasornic, inclusiv bicicletele. Traficul aflat deja în sensul giratoriu are prioritate față de cel care intră. Întinde brațul drept înainte să ieși din el.",
    },
    signals: {
      label: "Semafoare",
      description:
        "Urmează semaforul mic cu simbolul bicicletei, nu pe cel mare pentru mașini. La multe intersecții din Groningen toate semafoarele pentru biciclete se fac verzi în același timp („Tegelijk groen”), așa că bicicliștii pot traversa în orice direcție deodată.",
    },
    teeth: {
      label: "Dinți de rechin",
      description:
        "Un rând de triunghiuri albe de-a curmezișul unei benzi. Cel spre care sunt îndreptate vârfurile trebuie să cedeze trecerea întregului trafic de pe drumul sau pista din față. Nu e obligatoriu să oprești dacă drumul este liber.",
    },
    stop: {
      label: "Linie de oprire",
      description:
        "O linie albă continuă, însoțită de un indicator STOP: oprește complet, chiar și pe bicicletă, apoi cedează trecerea întregului trafic care traversează.",
    },
    bikebox: {
      label: "Zonă de așteptare pentru biciclete",
      description:
        "O zonă roșie de așteptare pentru biciclete, în fața liniei de oprire a mașinilor. La roșu, treci pe lângă coloana de mașini și așteaptă în această zonă, unde te vede orice șofer; la verde pornești primul.",
    },
    cyclepath: {
      label: "Pistă pentru biciclete",
      description:
        "O pistă roșie, separată de mașini. Acolo unde o astfel de pistă merge pe lângă drum, ești obligat să circuli pe ea, nu pe drum. Săgețile arată dacă are sens unic sau dacă bicicletele circulă pe ea în ambele sensuri — în ambele cazuri, ține dreapta.",
    },
    bikelane: {
      label: "Bandă pentru biciclete",
      description:
        "O bandă roșie de-a lungul marginii drumului. Dacă este delimitată de o linie continuă, mașinile nu au voie pe ea; dacă linia este întreruptă, o pot încălca pentru scurt timp. Nimeni nu are voie să parcheze pe ea.",
    },
    fietsstraat: {
      label: "Stradă pentru biciclete",
      description:
        "Toată strada este roșie și construită pentru biciclete; mașinile au acces ca oaspeți. Șoferii trebuie să rămână în spatele tău și să circule cu viteză redusă.",
    },
    contra: {
      label: "Sens unic, cu excepția bicicletelor",
      description:
        "Mașinile pot circula aici într-un singur sens, dar un panou cu textul „uitgezonderd” și o bicicletă îți permite să circuli în sens opus. Ține bine dreapta — șoferii s-ar putea să nu se aștepte la tine.",
    },
    zebra: {
      label: "Trecere de pietoni",
      description:
        "Pietonii care sunt pe trecere sau care sunt vizibil pe punctul de a se angaja pe ea au prioritate — înaintea mașinilor și înaintea ta, pe bicicletă.",
    },
    mainroad: {
      label: "Drum principal",
      description:
        "Partea carosabilă pentru mașini, autobuze și camioane, cu circulație pe dreapta. Dacă alături există o pistă sau o bandă pentru biciclete, acolo trebuie să circuli.",
    },
    street: {
      label: "Stradă locală",
      description:
        "Nu există spațiu separat pentru biciclete: împarți strada cu ceilalți și ții dreapta. Acolo unde o stradă locală se întâlnește cu alt drum fără indicatoare sau dinți de rechin, are prioritate traficul care vine din dreapta.",
    },
    bus: {
      label: "Bandă pentru autobuze",
      description:
        "Rezervată autobuzelor. Nu circula pe ea cu bicicleta, iar când traversezi una, ține minte că autobuzele sunt rapide, silențioase și au adesea semafoare proprii.",
    },
    footpath: {
      label: "Trotuar",
      description:
        "Doar pentru pietoni. Pe trotuar nu ai voie să mergi cu bicicleta — dacă trebuie să-l folosești, coboară și împinge bicicleta pe lângă tine.",
    },
  },
  kinds: {
    roundabout: {
      label: "Sens giratoriu",
      intro:
        "Aici toată lumea circulă în sens invers acelor de ceasornic. În oraș, bicicliștii de pe inelul roșu au de obicei prioritate față de mașinile care intră sau ies — acolo unde există dinți de rechin, aceștia arată cine trebuie să aștepte.",
      order: [
        "Bicicliștii de pe inelul roșu și mașinile care circulă în sensul giratoriu.",
        "Mașinile care ies din sensul giratoriu, după ce nu mai sunt bicicliști pe inel în fața lor.",
        "Traficul care așteaptă să intre în sensul giratoriu.",
      ],
      takeaway:
        "Circulă în sens invers acelor de ceasornic, verifică încotro sunt îndreptați dinții și semnalizează înainte să ieși.",
    },
    signals: {
      label: "Intersecție cu semafoare",
      intro:
        "Aici semafoarele decid cine trece. Urmărește semafoarele mici pentru biciclete, nu pe cele mari pentru mașini.",
      order: [
        "Cine are verde.",
        "Dintre cei care au verde: traficul care merge înainte și pietonii care traversează.",
        "Traficul care virează peste traiectoria lor — îi lasă pe ceilalți să treacă mai întâi.",
      ],
      takeaway:
        "Așteaptă semaforul tău pentru biciclete — iar când e verde, fii totuși atent la traficul care virează.",
    },
    priority: {
      label: "Intersecție cu prioritate",
      intro:
        "Fără semafoare: dinții de rechin de pe carosabil decid cine trece primul. Dacă vârfurile sunt îndreptate spre tine, aștepți.",
      order: [
        "Toți cei de pe drumul sau pista fără dinți de rechin — atât bicicletele, cât și mașinile.",
        "Traficul din fața dinților de rechin, după ce drumul este liber.",
      ],
      takeaway:
        "Dinți îndreptați spre tine = cedezi trecerea tuturor celor de pe drumul sau pista din față.",
    },
    plain: {
      label: "Intersecție",
      intro:
        "Aici nu sunt înregistrate semafoare sau dinți de rechin, așa că uită-te după indicatoare. Acolo unde nu există niciunul, are prioritate traficul care vine din dreapta ta.",
      order: [
        "Traficul care vine din dreapta — fie bicicletă, fie mașină.",
        "Apoi, între cei care vin din direcții opuse: traficul care merge înainte.",
        "La final: traficul care virează la stânga, peste traiectoria celor care vin din față.",
      ],
      takeaway:
        "Fără indicatoare, fără dinți, fără semafoare? Cine vine din dreapta trece primul — bicicletă sau mașină.",
    },
  },
  lessons: {
    sharkteeth: {
      title: "Dinți de rechin și cedarea trecerii",
      intro:
        "Aici o stradă laterală se unește cu un drum mai aglomerat. Triunghiurile albe de pe carosabil le spun celor care ies de pe strada laterală — inclusiv ție — să aștepte.",
      order: [
        "Mașinile și bicicliștii aflați deja pe drumul principal.",
        "Oricine iese de pe strada laterală: așteaptă în spatele dinților de rechin până când drumul este liber.",
      ],
      takeaway: "Dinți îndreptați spre tine = aștepți pe toți cei de pe drumul în care intri.",
      looks:
        "Un rând de triunghiuri albe pictate de-a curmezișul drumului, chiar înainte ca acesta să se unească cu altul. Vârfurile lor sunt îndreptate spre traficul care trebuie să aștepte. Adesea, alături se află un indicator cu un triunghi roșu întors cu vârful în jos.",
      purpose:
        "Îți spun să cedezi trecerea. Lasă-i să treacă mai întâi pe toți cei de pe drumul în care intri, biciclete și mașini deopotrivă, și pornește mai departe doar când drumul este liber.",
      tip: "Gândește-te la gura deschisă a unui rechin: nu intri în ea. Dacă vârfurile sunt îndreptate spre tine, aștepți.",
      sketchAlt:
        "Schiță a unei străzi laterale care se unește cu un drum principal. Un rând de triunghiuri albe de-a curmezișul străzii laterale arată spre o bicicletă galbenă, care așteaptă cât timp o mașină trece pe drumul principal.",
    },
    roundabout: {
      title: "Sens giratoriu cu inel pentru biciclete",
      intro:
        "Bicicliștii au propriul inel roșu în jurul sensului giratoriu. În oraș, de obicei mașinile trebuie să te aștepte — dar verifică întotdeauna marcajele.",
      order: [
        "Bicicliștii de pe inelul roșu.",
        "Mașinile aflate deja în sensul giratoriu; când ies, așteaptă ca inelul să fie liber.",
        "Mașinile care așteaptă să intre.",
      ],
      takeaway:
        "Circulă în sens invers acelor de ceasornic, verifică dinții și întinde brațul când ieși.",
      looks:
        "O insulă rotundă, în jurul căreia circulă traficul. În Groningen, o pistă roșie pentru biciclete face adesea un inel pe exterior, cu dinți de rechin acolo unde drumurile o traversează.",
      purpose:
        "Toată lumea circulă în sens invers acelor de ceasornic, așa că nimeni nu vine direct din față spre altcineva. În oraș, mașinile care traversează pista roșie pentru biciclete au de obicei dinți de rechin în față și te așteaptă pe tine. În afara orașului, adesea bicicletele de pe pista roșie sunt cele care așteaptă mașinile, așa că verifică întotdeauna încotro sunt îndreptați dinții.",
      tip: "Ocolește insula în sens invers acelor de ceasornic și lasă dinții să-ți spună cine așteaptă.",
      sketchAlt:
        "Schiță a unui sens giratoriu cu o pistă roșie pentru biciclete de jur împrejur. Dinții de rechin de pe fiecare drum sunt îndreptați spre mașini, iar o bicicletă galbenă circulă pe pista roșie.",
    },
    equal: {
      title: "Prioritate de dreapta",
      intro:
        "O intersecție liniștită dintr-un cartier de locuințe, fără indicatoare, fără semafoare și fără marcaje. Imaginează-ți că vii dinspre sud, din partea de jos a desenului: o singură regulă simplă decide cine trece.",
      order: [
        "Traficul care vine din dreapta ta, pe brațul de est.",
        "Tu, venind dinspre sud.",
        "Traficul care vine din stânga ta, pe brațul de vest — el te așteaptă pe tine.",
      ],
      takeaway:
        "Fără indicatoare sau dinți? Cine vine din dreapta ta trece primul — bicicletă sau mașină.",
      looks:
        "Absolut nimic: fără indicatoare, fără dinți de rechin și fără semafoare. Doar două străzi liniștite care se intersectează.",
      purpose:
        "Când nimic nu arată cine trece primul, are prioritate traficul care vine din dreapta ta. Regula e aceeași pentru biciclete și mașini, așa că o mașină care vine din stânga ta te așteaptă pe tine.",
      tip: "Nu vezi nimic? Uită-te la dreapta. Cine vine din dreapta ta trece primul.",
      sketchAlt:
        "Schiță a două străzi care se intersectează fără marcaje. O bicicletă galbenă vine de jos și așteaptă o mașină care vine din dreapta ei.",
    },
    allgreen: {
      title: "Verde în toate direcțiile",
      intro:
        "O specialitate a orașului Groningen: toate semafoarele pentru biciclete se fac verzi deodată, în timp ce toate mașinile așteaptă. Pentru câteva secunde, intersecția este a ta.",
      order: [
        "Toți bicicliștii, din toate direcțiile deodată. Niciun biciclist nu trece înaintea altuia, așa că uitați-vă unii la alții și faceți-vă loc unii altora.",
        "Mașinile: rămân în spatele liniilor de oprire până se termină faza pentru biciclete.",
      ],
      takeaway:
        "Toate bicicletele pornesc împreună — traversează cum vrei, dar fiți atenți unii la alții.",
      looks:
        "O intersecție cu semafoare în care toate semafoarele pentru biciclete se fac verzi în același timp, iar toate semafoarele pentru mașini rămân roșii.",
      purpose:
        "Pentru scurt timp, intersecția este doar pentru biciclete, așa că poți traversa în orice direcție fără mașini care să vireze peste traiectoria ta. Aici niciun biciclist nu trece înaintea altuia, nici măcar cel care vine din dreapta, așa că uitați-vă unii la alții și faceți-vă loc unii altora.",
      tip: "Toate bicicletele pe verde, toate mașinile pe roșu. Apoi uită-te la ceilalți bicicliști și înțelegeți-vă cine trece primul.",
      sketchAlt:
        "Schiță a unei intersecții cu semafoare. Bicicletele vin din toate cele patru părți pe verde, în timp ce mașinile așteaptă la roșu în spatele liniilor albe la care opresc.",
    },
    fietsstraat: {
      title: "Stradă pentru biciclete",
      intro:
        "O stradă construită pentru biciclete, pe care mașinile au acces ca oaspeți. O recunoști după suprafața roșie de la o bordură la alta.",
      order: [
        "Bicicliștii care circulă pe strada pentru biciclete.",
        "O mașină pe strada pentru biciclete — un oaspete, care merge în ritmul tău.",
        "Traficul de pe strada transversală: dinții de rechin îi spun să aștepte.",
      ],
      takeaway: "Pe o stradă pentru biciclete tu dai ritmul; mașinile vin în urma ta.",
      looks:
        "O stradă pavată cu roșu de la o margine la alta. La început, un indicator scrie adesea „fietsstraat” (stradă pentru biciclete) și „auto te gast” (mașinile sunt oaspeți).",
      purpose:
        "Strada este amenajată pentru biciclete, iar de la mașini se așteaptă să rămână în spatele tău, nu să te depășească forțat. Indicatorul nu este unul oficial de circulație, așa că regulile obișnuite despre cine trece primul se aplică în continuare.",
      tip: "Roșie de la o margine la alta: o stradă pentru biciclete, cu mașinile ca oaspeți.",
      sketchAlt:
        "Schiță a unei străzi roșii de la o margine la alta. O bicicletă galbenă merge pe mijloc, iar o mașină vine în urma ei.",
    },
    bikebox: {
      title: "Zona de așteptare pentru biciclete și unghiul mort",
      intro:
        "La aceste semafoare bicicliștii au o zonă roșie de așteptare în fața mașinilor — caută în desen dreptunghiurile roșii cu o bicicletă albă. Dacă aștepți acolo, rămâi vizibil, mai ales pentru șoferii de camioane.",
      order: [
        "Traficul de pe drumul transversal, cât timp ai roșu.",
        "Când ți se face verde: bicicliștii care așteaptă în zona roșie pornesc primii.",
        "Mașinile și camioanele din spatele zonei vin după ei.",
      ],
      takeaway: "Așteaptă în zona marcată, unde te văd șoferii, niciodată lângă un camion.",
      looks:
        "La semafoare, o zonă roșie cu o bicicletă albă pictată pe ea, în fața liniei la care opresc mașinile. O bandă pentru biciclete duce până la ea.",
      purpose:
        "Această zonă roșie este zona de așteptare pentru biciclete. Cât timp semaforul e roșu, aștepți în ea, în fața mașinilor, unde te văd șoferii. Locul de chiar lângă partea din față a camionului, unde stă șoferul, se numește unghi mort. Șoferul nu poate vedea o bicicletă acolo.",
      tip: "Așteaptă în fața camionului, niciodată lângă el. Dacă tu nu-l vezi pe șofer, nici șoferul nu te vede pe tine.",
      sketchAlt:
        "Schiță a unei zone roșii cu o bicicletă albă, în fața unei linii de oprire. O bicicletă galbenă așteaptă în zonă, iar un camion așteaptă în spatele liniei. O zonă umbrită de lângă camion arată unde șoferul nu vede.",
    },
  },
  galleries: {
    main: {
      title: "Șase intersecții reale, de la ușor la greu",
      description:
        "Locuri reale din Groningen, fiecare puțin mai aglomerat decât precedentul. Alege o imagine ca să-i deschizi desenul.",
      levels: ["Început lin", "Ușor", "Mediu", "Aglomerat", "Greu", "Cel mai greu"],
    },
    sharkteeth: {
      title: "Șase intersecții cu dinți de rechin",
      description:
        "Locuri reale din Groningen în care triunghiurile albe îi spun cuiva să aștepte, de la un singur rând de dinți la mai multe. Alege o imagine ca să-i deschizi desenul.",
      levels: [],
    },
    roundabout: {
      title: "Șase sensuri giratorii",
      description:
        "Sensuri giratorii reale din Groningen, de la un inel simplu la unele cu piste pentru biciclete și treceri de jur împrejur. Alege o imagine ca să-i deschizi desenul.",
      levels: [],
    },
    equal: {
      title: "Șase intersecții fără dinți sau semafoare",
      description:
        "Locuri reale din Groningen fără dinți de rechin, linii de oprire sau semafoare în datele hărții. Indicatoarele nu sunt înregistrate, așa că verifică-le pe stradă. Alege o imagine ca să-i deschizi desenul.",
      levels: [],
    },
    allgreen: {
      title: "Șase intersecții cu semafoare",
      description:
        "Intersecții reale cu semafoare din Groningen. Datele hărții nu arată care dintre ele dau verde tuturor bicicliștilor deodată — caută indicatorul pe stradă. Alege o imagine ca să-i deschizi desenul.",
      levels: [],
    },
    fietsstraat: {
      title: "Șase intersecții pe străzi pentru biciclete",
      description:
        "Locuri reale din Groningen în care o stradă pentru biciclete se întâlnește cu alte străzi. Alege o imagine ca să-i deschizi desenul.",
      levels: [],
    },
    bikebox: {
      title: "Șase semafoare la care așteaptă bicicletele",
      description:
        "Primele patru au o zonă de așteptare pentru biciclete în datele hărții, desenată cu roșu în fața mașinilor. Ultimele două sunt semafoare cu benzi pentru biciclete unde nu este înregistrată nicio astfel de zonă — verifică pe stradă. Alege o imagine ca să-i deschizi desenul.",
      levels: [],
    },
  },
  resources: {
    fietsfriend: {
      title: "FietsFriend: pe bicicletă, cu încredere",
      description:
        "Inițiativa FietsFriend a IWCN îi ajută pe oameni să învețe să meargă cu bicicleta, să înțeleagă regulile de circulație din Țările de Jos și să descopere orașul pe bicicletă. Intră pe pagina lor pentru informații despre FietsFriend Festival și despre cum poți cere lecții individuale de mers cu bicicleta.",
      format: "Inițiativă pentru bicicliști și lecții",
      action: "Descoperă FietsFriend",
    },
    "traffic-in-the-netherlands": {
      title: "Traficul în Țările de Jos: mersul pe jos și cu bicicleta în siguranță",
      description:
        "O broșură ilustrată pentru persoanele sosite de curând în Țările de Jos. Explică cele mai importante reguli pentru participarea la trafic pe jos și cu bicicleta, cu textul în neerlandeză, arabă, engleză, franceză și tigrina.",
      format: "PDF, 52 de pagini, circa 10 MB",
      action: "Deschide broșura",
    },
  },
};

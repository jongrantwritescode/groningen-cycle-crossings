import type { Messages } from "./en";

/** The site text in Turkish. Same shape as en.ts; `{name}` slots are filled in at run time. */
export const tr: Messages = {
  ui: {
    siteTagline: "Groningen’de bilinçli bisiklet",
    homeLabel: "Fietswijs ana sayfa",
    viewsLabel: "Görünümler",
    tabLearn: "Başlangıç",
    tabLearnMore: " rehberi",
    tabExplore: "Keşif",
    tabExploreMore: " haritası",
    tabPlan: "Planlama",
    tabResources: "Kaynaklar",
    languageLabel: "Dil",
    disclaimerTitle: "Sorumluluk reddi.",
    disclaimer:
      "Fietswijs bir öğrenme aracıdır; resmî bir kaynak değildir ve hukuki tavsiye niteliği taşımaz. Çizimler gönüllülerin haritaladığı sokak verilerinden üretilir ve eksik ya da güncelliğini yitirmiş olabilir; arabalar ve “Siz” bisikleti örnektir, gerçek zamanlı trafiği göstermez. Yolda her zaman gerçek trafik işaretlerine, ışıklara ve yol çizgilerine ve Hollanda trafik kurallarına uyun; bisiklet kullanmanın riski size aittir.",
    translationNote:
      "Bu sayfa İngilizce sitenin çevirisidir. Herhangi bir şüphe durumunda İngilizce metin geçerlidir.",
    bikeSpaceKey: "Kırmızı çizgiler = bisiklet yolları, bisiklet şeritleri ve bisiklet sokakları",
    notFoundTitle: "Sayfa bulunamadı",
    notFoundText: "Aradığınız sayfa mevcut değil ya da taşınmış.",
    goHome: "Ana sayfaya dön",
    errorTitle: "Bu sayfa yüklenemedi",
    errorText:
      "Bizim tarafımızda bir sorun oluştu. Sayfayı yenilemeyi deneyebilir ya da ana sayfaya dönebilirsiniz.",
    tryAgain: "Tekrar deneyin",
    mapLabel: "Groningen haritası",
    mapLoading: "Groningen haritası yükleniyor…",
    mapFailed: "Harita şu anda yüklenemedi. Yine de her şeyi yanındaki listeden açabilirsiniz.",
    stepsCounter: "{done} / {total} adım",
    exploredCounter: "{count} keşfedildi",
    progressSaveFailed:
      "Bu tarayıcı ilerlemenizi kaydedemedi. İlerlemeniz yalnızca bu sayfadan ayrılana kadar korunacak.",
    stepPinTitle: "Adım {number}: {title}",
    backToSixJunctions: "Altı kavşağa geri dön",
    backToNamed: "Geri dön: {name}",
    backToTheJunction: "kavşak",
    backToMap: "Haritaya geri dön",
    backToSteps: "Adımlara geri dön",
    exploreTitle: "Şimdi gerçeğini keşfedin.",
    exploreIntro:
      "Haritadaki her nokta Groningen’de gerçek bir kavşaktır; ayrıca sokakların kesiştiği başka herhangi bir yere de tıklayabilirsiniz. Nasıl düzenlendiğini, trafiğin hangi yönde aktığını ve her şeridin ve işaretin ne anlama geldiğini görmek için birine tıklayın.",
    dotsTitle: "Noktaların anlamı",
    dotsHintBefore: "Yalnızca o türdeki noktaları göstermek için bir tür seçin.",
    dotsHintAfter: "simgesi, o türün açıklamalı örneğini açar.",
    exampleLabel: "Örnek: {kind}",
    seeWorkedExample: "Açıklamalı örneği görün",
    exploredKey: "Yeşil = keşfettiğiniz yerler",
    showAllKinds: "Tüm türleri göster",
    openByName: "Adına göre kavşak açın",
    chooseJunction: "Bir kavşak seçin…",
    learnTitle: "Hollanda bisiklet kurallarını altı adımda öğrenin.",
    learnIntro:
      "Groningen haritasındaki numaralı altı kavşağı sırayla inceleyin. Her biri bir çizim açar; ne anlama geldiklerini öğrenmek için imleci işaretlerin ve levhaların üzerine getirin ya da onlara dokunun.",
    done: "tamamlandı",
    seeMoreHarder: "Daha fazlası: altı zor kavşak",
    allDoneTitle: "Altı adımın hepsi tamamlandı!",
    allDoneText:
      "Gerçeğine hazır mısınız? Groningen genelindeki {count} kavşağın gerçekte nasıl düzenlendiğini görün.",
    continueToMap: "Tüm haritaya geçin",
    skipSteps: "Adımları atla",
    comingSoonTitle: "Çok yakında",
    comingSoonText:
      "Bu noktayı henüz çizmedik. İki sokağın tam kesiştiği yere tıklamayı deneyin ya da haritadaki noktalardan birini seçin.",
    stepEyebrow: "Adım {step} / {total} · {dutch}",
    explainerLooks: "Neye benzer",
    explainerPurpose: "Ne işe yarar",
    explainerTip: "Nasıl akılda tutulur",
    readMore: "Daha fazlasını okuyun",
    wikipediaEnglish: "Wikipedia, İngilizce",
    wikipediaDutch: "Wikipedia, Felemenkçe",
    sketchLabel: "Örnek eskiz, gerçek bir yer değil",
    realJunction: "Gerçek kavşağı görün",
    backToSketch: "Eskize geri dön",
    seeMoreExamples: "Daha fazlası: altı gerçek örnek",
    nextStep: "Sonraki: adım {step}",
    finishSteps: "Altı adımı bitirin",
    pictureFailed: "Resim yüklenemedi",
    drawingThumb: "Çiziliyor…",
    legendYou: "Siz",
    legendBikes: "Bisikletler",
    legendCars: "Arabalar",
    legendBikeSpace: "Bisiklet alanı",
    legendRoad: "Taşıt yolu",
    legendFootpath: "Yaya yolu",
    switchesSaveFailed:
      "Bu tarayıcı, anahtar seçimlerinizi diğer pencereler ya da bir sonraki ziyaretiniz için kaydedemedi.",
    visitSaveFailed:
      "Bu tarayıcı, keşfettiğiniz bu kavşağı bir sonraki ziyaretiniz için kaydedemedi.",
    overlayVisibility: "Katman görünürlüğü",
    annotations: "Açıklamalar",
    traffic: "Trafik",
    drawingLoading: "Kavşak çiziliyor…",
    drawingFailed: "Bu çizim yüklenemedi.",
    remember: "Unutmayın",
    markings: "İşaretler",
    priority: "Geçiş önceliği",
    markingsHint:
      "Çizimde bir şeridin, işaretin ya da harfin üzerine gelin veya ona dokunun ya da aşağıdan birini seçin.",
    whoGoesFirst: "Önce kim geçer",
    numbersStep: "Çizimdeki numaralar her birinin nerede olduğunu gösterir.",
    numbersTeeth: "Çizimdeki numaralar bunu her köpekbalığı dişi sırasında gösterir.",
    drawingCredit:
      "Kuzey yukarıdadır. Hareketli kesik çizgiler trafiğin yönünü gösterir; sarı bisiklet sizsiniz, arabalar ise örnektir, gerçek zamanlı trafik değildir. Gerçek sokak düzeninden çizilmiştir; harita verilerinde kayıtlı olmayan işaretler görünmez. ©",
    osmContributors: "OpenStreetMap katkıcıları",
    drawingOf: "Çizim: {name}",
    sceneYou: "Siz",
    viewChoice: "Çizim, harita ya da sokak görünümü",
    viewDrawing: "Çizim",
    viewMap: "Harita",
    viewStreet: "Sokak görünümü",
    streetLoading: "Sokak görünümü yükleniyor…",
    streetNone: "Google’ın bu nokta için sokak görünümü fotoğrafı yok.",
    streetFailed: "Sokak görünümü şu anda yüklenemedi.",
    streetViewOf: "Sokak görünümü: {name}",
    openInGoogleMaps: "Bu noktayı Google Maps’te açın",
    openInOpenStreetMap: "Bu noktayı OpenStreetMap’te açın",
    aerialPhoto: "Hava fotoğrafı",
    mapOrAerialPhoto: "Harita veya hava fotoğrafı",
    zoomIn: "Yakınlaştır",
    zoomOut: "Uzaklaştır",
    bikeData: "Bisiklet verileri",
    mapOf: "Harita: {name}",
    smallMapLoading: "Harita yükleniyor…",
    smallMapFailed: "Harita şu anda yüklenemedi.",
    nearJunction: "{name} yakınında",
    spotOnMap: "Haritada bir nokta",
    sharedWithCars: "Arabalarla ortak",
    chipSignals: "trafik ışıkları",
    chipRoundabout: "dönel kavşak",
    chipPriority: "köpekbalığı dişleri",
    bikeBox: "bisiklet bekleme alanı",
    storeFailed:
      "Bu tarayıcı rotayı kaydetmedi. Tarayıcı ayarlarınızın bu sitenin veri kaydetmesine izin verdiğinden emin olun (çerezler ve site verileri).",
    savedOnDevice: "Bu cihaza kaydedildi.",
    routeDeleted: "Rota silindi.",
    startPin: "Başlangıç: {name}",
    endPin: "Varış: {name}",
    savedCounter: "{count} kayıtlı",
    planTitle: "Yolculuğunuzu planlayın, yolda neyle karşılaşacağınızı görün.",
    planIntro:
      "Nereden başlayacağınızı (A) ve nereye gideceğinizi (B) seçin: listelerden, haritaya tıklayarak ya da bir adres arayarak. Haritaya ilk tıklamanız A’yı, ikincisi B’yi belirler. Rota bisiklet yollarını ve bisiklet sokaklarını tercih eder ve yol boyunca ihtiyaç duyacağınız bisiklet kurallarını listeler.",
    entryOptions: "Rota giriş seçenekleri",
    chooseJunctions: "Kavşak seçin",
    enterAddresses: "Adres girin",
    fromAddress: "Başlangıç (A) adresi",
    toAddress: "Varış (B) adresi",
    addressesFrom: "Groningen adreslerinin kaynağı:",
    addressesHelp:
      ". Bir sonuç seçin, ardından diğer uç için de aynısını yapın. Rotalar, bisikletle girilebilen en yakın sokaktan başlar ya da biter.",
    from: "Başlangıç (A)",
    to: "Varış (B)",
    swap: "Yer değiştir",
    clear: "Temizle",
    routeDots: "Rota üzerindeki kavşak noktaları",
    routeDotsText: "Noktalar = rotanız üzerindeki kavşaklar. Çizimini görmek için birine tıklayın.",
    networkFailed: "Planlama için gereken sokak verileri yüklenemedi.",
    workingOut: "Rotanız hesaplanıyor…",
    noRoute:
      "Bu iki nokta arasında bisikletle gidilebilecek bir yol bulamadık. Bir sokağa daha yakın bir nokta deneyin.",
    yourRoute: "Rotanız",
    routeSummary:
      "rahat bir tempoyla yaklaşık {minutes} dk · yolun %{share} kadarı bisiklet alanında",
    chipWithBox: "bisiklet bekleme alanı var",
    alongRoute: "Rotanız boyunca",
    alongHint: "A’dan B’ye. Çizimini açmak için bir kavşak seçin.",
    smallerOne:
      "Ayrıca ışık ya da köpekbalığı dişi kaydı olmayan 1 küçük kavşaktan geçiyorsunuz: levhalara dikkat edin; hiç levha yoksa sağdan gelen trafik önce geçer. ",
    smallerMany:
      "Ayrıca ışık ya da köpekbalığı dişi kaydı olmayan {count} küçük kavşaktan geçiyorsunuz: levhalara dikkat edin; hiç levha yoksa sağdan gelen trafik önce geçer. ",
    shortLeftOut: "Uzunluğu {length} altında kalan kısa bölümler listeye alınmadı.",
    knowOnRide: "Bu yolculukta bilmeniz gerekenler",
    saveThisRoute: "Bu rotayı kaydedin",
    saveRoute: "Rotayı kaydet",
    browserOnly: "Rotalar şimdilik yalnızca bu tarayıcıda saklanır.",
    savedRoutes: "Kayıtlı rotalar",
    nothingSaved:
      "Henüz kayıtlı bir şey yok. Bir rota planlayıp kaydedin; bir dahaki sefere burada bulursunuz.",
    deleteRoute: "Sil: {name}",
    backToRoute: "Rotaya geri dön",
    addressPlaceholder: "Groningen’de sokak ve kapı numarası",
    searching: "Aranıyor…",
    findStart: "Başlangıç adresini bul",
    findDestination: "Varış adresini bul",
    noAddresses: "Groningen’de adres bulunamadı. Sokak adını ve kapı numarasını deneyin.",
    addressFailed:
      "Adres araması yüklenemedi. Tekrar deneyin ya da bir kavşak veya haritada bir nokta seçin.",
    searchingAddresses: "Groningen adresleri aranıyor…",
    currentLocation: "Seçili konum: {name}",
    chooseResult: "Bu konumu belirlemek için bir arama sonucu seçin.",
    addressResults: "Arama sonuçları: {label}",
    resourcesTitle: "Kaynaklar",
    resourcesIntro:
      "Hollanda trafik kuralları hakkında başkalarının hazırladığı ek okumalar. Her bağlantı, ilgili kişilerin kendi web sitesini yeni bir sekmede açar.",
    opensNewTab: "(yeni sekmede açılır)",
    servedBy: " · {host} web sitesi üzerinden sunulur",
    noticeTitle: "Üçüncü taraf materyalleri ve bağlantısızlık beyanı",
    noticeSummary:
      "Bağımsız bir projedir; IWCN, Verkeerswijzer Groningen veya University of Twente ile herhangi bir bağlantısı yoktur. Bağlantı verilen materyaller sahiplerine aittir.",
    noticeMore: "Beyanın tam metnini okuyun",
    notice1:
      "Fietswijs bağımsız bir öğrenme projesidir. University of Twente, Verkeerswijzer Groningen, International Welcome Center North (IWCN) veya materyali bu sayfada listelenen ya da bu sayfadan bağlantı verilen başka herhangi bir kuruluş veya kişi ile bağlantılı değildir; bunlar tarafından onaylanmamakta, desteklenmemekte veya sponsorluk almamaktadır ve bunlarla başka herhangi bir şekilde ilişkili değildir. Bunlardan hiçbiri Fietswijs’i incelememiş veya onaylamamıştır.",
    notice2:
      "Metinleri, çizimleri, adları ve logoları dahil olmak üzere bağlantı verilen tüm materyaller ilgili sahiplerinin mülkiyetindedir ve telif hakkı, marka hakkı ve diğer fikri mülkiyet hakları ile korunuyor olabilir. Fietswijs bu materyalleri barındırmaz, kopyalamaz veya değiştirmez; yalnızca yayımlandıkları yere bağlantı verir. Kuruluş adları ve eser başlıkları yalnızca her bir öğenin kaynağını belirtmek amacıyla kullanılmaktadır. Bunların herhangi birini kullanmaya yönelik hiçbir lisans veya başka bir hak açıkça ya da zımnen verilmemektedir.",
    notice3:
      "Bağlantılar yalnızca bilgilendirme amacıyla sunulmaktadır. Bir bağlantı, Fietswijs’in bağlantı verilen kuruluşu, onun görüşlerini veya hizmetlerini desteklediği anlamına gelmez. Fietswijs, bağlantı verilen herhangi bir materyalin veya web sitesinin içeriği, doğruluğu, eksiksizliği, erişilebilirliği veya güvenliği üzerinde kontrol sahibi değildir ve bunlardan ya da bunların kullanımından doğan herhangi bir kayıp veya zarardan dolayı hiçbir sorumluluk veya yükümlülük kabul etmez. Bağlantı verilen web sitesini ziyaret ettiğinizde o sitenin kullanım koşulları ve gizlilik politikası geçerlidir.",
    noticeTranslation:
      "Bu beyan İngilizce aslının çevirisidir. Bu çeviri ile İngilizce metin arasında herhangi bir farklılık bulunması halinde İngilizce metin esas alınır.",
  },
  parts: {
    roundabout: {
      label: "Dönel kavşak",
      description:
        "Bisikletler dahil herkes saat yönünün tersine döner. Dönel kavşağın içindeki trafik, kavşağa girmek isteyen trafikten önce geçer. Kavşaktan çıkmadan önce sağ kolunuzu uzatın.",
    },
    signals: {
      label: "Trafik ışıkları",
      description:
        "Arabalar için olan büyük ışığa değil, bisiklet simgeli küçük ışığa uyun. Groningen’deki pek çok kavşakta tüm bisiklet ışıkları aynı anda yeşile döner (“Tegelijk groen”); böylece bisikletliler aynı anda her yöne geçebilir.",
    },
    teeth: {
      label: "Köpekbalığı dişleri",
      description:
        "Bir şeridin enine çizilmiş bir sıra beyaz üçgen. Üçgenlerin sivri uçları kendisine dönük olan kişi, öndeki taşıt yolundaki ya da bisiklet yolundaki tüm trafiğe yol vermek zorundadır. Yol boşsa durmanız gerekmez.",
    },
    stop: {
      label: "Dur çizgisi",
      description:
        "Dur levhasıyla birlikte düz beyaz bir çizgi: bisikletle de olsa tamamen durun, ardından kesişen tüm trafiğe yol verin.",
    },
    bikebox: {
      label: "Bisiklet bekleme alanı",
      description:
        "Arabaların dur çizgisinin önünde bisikletler için ayrılmış kırmızı bir bekleme alanı. Kırmızı ışıkta sıradaki araçların yanından geçip her sürücünün sizi görebileceği bu alanda bekleyin; yeşil yanınca ilk siz hareket edersiniz.",
    },
    cyclepath: {
      label: "Bisiklet yolu",
      description:
        "Arabalardan ayrılmış kırmızı bir yol. Taşıt yolunun yanında bisiklet yolu varsa taşıt yolu yerine onu kullanmak zorundasınız. Oklar, yolun tek yönlü mü yoksa iki yönlü bisiklet trafiğine açık mı olduğunu gösterir; her iki durumda da sağdan gidin.",
    },
    bikelane: {
      label: "Bisiklet şeridi",
      description:
        "Taşıt yolunun kenarında kırmızı bir şerit. Çizgi düzse arabalar şeride giremez; kesikliyse kısa süreliğine üzerinden geçebilir. Şeride kimse park edemez.",
    },
    fietsstraat: {
      label: "Bisiklet sokağı",
      description:
        "Sokağın tamamı kırmızıdır ve bisikletler için yapılmıştır; arabalar buraya misafir olarak girebilir. Sürücülerin sizin arkanızda kalması ve hızlarını düşük tutması beklenir.",
    },
    contra: {
      label: "Tek yön, bisikletler hariç",
      description:
        "Arabalar burada yalnızca tek yönde gidebilir, ancak bisiklet resmi ve “uitgezonderd” yazısı olan bir levha, trafiğe karşı yönde gitmenize izin verir. Sağdan, kenara yakın gidin; sürücüler sizi beklemiyor olabilir.",
    },
    zebra: {
      label: "Yaya geçidi",
      description:
        "Yaya geçidinin üzerindeki ya da açıkça geçide adım atmak üzere olan yayalar önce geçer: arabalardan önce ve bisikletli olarak sizden önce.",
    },
    mainroad: {
      label: "Ana yol",
      description:
        "Arabaların, otobüslerin ve kamyonların sağdan gittiği taşıt yolu. Yanında bisiklet yolu ya da bisiklet şeridi varsa siz orada gidersiniz.",
    },
    street: {
      label: "Mahalle sokağı",
      description:
        "Bisikletler için ayrı bir alan yoktur: sokağı paylaşır ve sağdan gidersiniz. Bir mahalle sokağı, levha ya da köpekbalığı dişi olmayan bir yerde başka bir yolla kesiştiğinde sağdan gelen trafik önce geçer.",
    },
    bus: {
      label: "Otobüs şeridi",
      description:
        "Otobüslere ayrılmıştır. Bu şeritte bisiklet sürmeyin; bir otobüs şeridini geçerken otobüslerin hızlı ve sessiz olduğunu ve çoğu zaman kendi trafik ışıkları bulunduğunu unutmayın.",
    },
    footpath: {
      label: "Yaya yolu",
      description:
        "Yalnızca yayalar içindir. Kaldırımda bisiklet sürmek yasaktır; kullanmanız gerekirse inin ve bisikletinizi yürüterek götürün.",
    },
  },
  kinds: {
    roundabout: {
      label: "Dönel kavşak",
      intro:
        "Burada herkes saat yönünün tersine döner. Şehir içinde kırmızı halkadaki bisikletliler genellikle kavşağa giren ya da kavşaktan çıkan arabalardan önce geçer; köpekbalığı dişleri olan yerlerde kimin beklemesi gerektiğini onlar gösterir.",
      order: [
        "Kırmızı halkadaki bisikletliler ve dönel kavşakta dönen arabalar.",
        "Dönel kavşaktan çıkan arabalar, önlerindeki halkada bisikletli kalmadığında.",
        "Dönel kavşağa girmek için bekleyen trafik.",
      ],
      takeaway:
        "Saat yönünün tersine gidin, dişlerin hangi yöne baktığını kontrol edin ve çıkmadan önce işaret verin.",
    },
    signals: {
      label: "Işıklı kavşak",
      intro:
        "Burada kimin geçeceğine trafik ışıkları karar verir. Arabalar için olan büyük ışıklara değil, küçük bisiklet ışıklarına bakın.",
      order: [
        "Işığı yeşil olan herkes.",
        "Işığı yeşil olanlar arasında: düz giden trafik ve karşıya geçen yayalar.",
        "Onların önünden dönen trafik; önce diğerlerinin geçmesine izin verir.",
      ],
      takeaway:
        "Kendi bisiklet ışığınızı bekleyin; yeşil yandığında da dönen araçlara dikkat edin.",
    },
    priority: {
      label: "Öncelikli kavşak",
      intro:
        "Trafik ışığı yoktur: önce kimin geçeceğine yerdeki köpekbalığı dişleri karar verir. Sivri uçlar size dönükse siz beklersiniz.",
      order: [
        "Köpekbalığı dişi olmayan taşıt yolundaki ya da bisiklet yolundaki herkes; arabalar kadar bisikletler de.",
        "Köpekbalığı dişlerine bakan trafik, yol boşaldığında.",
      ],
      takeaway:
        "Dişler size dönükse = öndeki taşıt yolundaki ya da bisiklet yolundaki herkese yol verin.",
    },
    plain: {
      label: "Kavşak",
      intro:
        "Burada kayıtlı ışık ya da köpekbalığı dişi yoktur, bu yüzden levhalara bakın. Hiç levha olmayan yerlerde sağınızdan gelen trafik önce geçer.",
      order: [
        "Sağdan gelen trafik; bisiklet de olsa araba da olsa.",
        "Sonra, karşı yönlerden gelenler arasında: düz giden trafik.",
        "En son: karşıdan gelen trafiğin önünden sola dönen trafik.",
      ],
      takeaway:
        "Levha yok, diş yok, ışık yok mu? Sağdan gelen önce geçer; bisiklet de olsa araba da olsa.",
    },
  },
  lessons: {
    sharkteeth: {
      title: "Köpekbalığı dişleri ve yol verme",
      intro:
        "Burada bir yan sokak daha işlek bir yola bağlanıyor. Yerdeki beyaz üçgenler, yan sokaktan çıkan herkese (siz de dahil) beklemesini söyler.",
      order: [
        "Ana yoldaki arabalar ve bisikletliler.",
        "Yan sokaktan çıkan herkes: yol boşalana kadar köpekbalığı dişlerinin gerisinde bekler.",
      ],
      takeaway: "Dişler size dönükse = katıldığınız yoldaki herkesi beklersiniz.",
      looks:
        "Bir yol başka bir yola bağlanmadan hemen önce, yolun enine boyanmış bir sıra beyaz üçgen. Sivri uçları, beklemesi gereken trafiğe dönüktür. Yanlarında çoğu zaman ters duran kırmızı üçgenli bir levha bulunur.",
      purpose:
        "Size yol vermenizi söylerler. Katıldığınız yoldaki herkesin, bisikletlerin de arabaların da önce geçmesine izin verin ve ancak yol boşken devam edin.",
      tip: "Bir köpekbalığının açık ağzını düşünün: içine girmezsiniz. Sivri uçlar size dönükse beklersiniz.",
      sketchAlt:
        "Ana yola bağlanan bir yan sokağın eskizi. Yan sokağın enine çizilmiş bir sıra beyaz üçgenin uçları sarı bir bisiklete dönüktür; bisiklet, ana yoldan bir araba geçerken bekler.",
    },
    roundabout: {
      title: "Bisiklet halkalı dönel kavşak",
      intro:
        "Bisikletlilerin dönel kavşağın çevresinde kendilerine ait kırmızı bir halkası vardır. Şehir içinde arabalar genellikle sizi beklemek zorundadır; ancak her zaman işaretleri kontrol edin.",
      order: [
        "Kırmızı halkadaki bisikletliler.",
        "Dönel kavşağın içindeki arabalar; çıkarken halkadakileri beklerler.",
        "Kavşağa girmek için bekleyen arabalar.",
      ],
      takeaway: "Saat yönünün tersine gidin, dişleri kontrol edin ve çıkarken kolunuzu uzatın.",
      looks:
        "Çevresinde trafiğin döndüğü yuvarlak bir ada. Groningen’de dış tarafta çoğu zaman halka şeklinde kırmızı bir bisiklet yolu bulunur; yolların onu kestiği yerlerde köpekbalığı dişleri vardır.",
      purpose:
        "Herkes saat yönünün tersine döner, böylece kimse kimsenin üzerine doğru gelmez. Şehir içinde kırmızı bisiklet yolunu geçen arabaların önünde genellikle köpekbalığı dişleri vardır ve sizi beklerler. Şehir dışında ise çoğu zaman kırmızı bisiklet yolundaki bisikletler arabaları bekler; bu yüzden dişlerin hangi yöne baktığını her zaman kontrol edin.",
      tip: "Adanın çevresinde saat yönünün tersine dönün; kimin bekleyeceğini dişler size söylesin.",
      sketchAlt:
        "Çevresinde kırmızı bir bisiklet yolu olan bir dönel kavşağın eskizi. Her yoldaki köpekbalığı dişleri arabalara dönüktür ve sarı bir bisiklet kırmızı bisiklet yolunda döner.",
    },
    equal: {
      title: "Sağdan gelenin önceliği",
      intro:
        "Levhası, ışığı ve yol çizgisi olmayan sakin bir mahalle kavşağı. Güneyden, yani çizimin alt tarafından geldiğinizi düşünün: kimin geçeceğine basit tek bir kural karar verir.",
      order: [
        "Sağınızdan, doğu kolundan gelen trafik.",
        "Siz, güneyden gelirken.",
        "Solunuzdan, batı kolundan gelen trafik; sizi bekler.",
      ],
      takeaway:
        "Levha ya da diş yok mu? Sağınızdan gelen önce geçer; bisiklet de olsa araba da olsa.",
      looks:
        "Hiçbir şey: levha yok, köpekbalığı dişi yok, trafik ışığı yok. Yalnızca kesişen iki sakin sokak.",
      purpose:
        "Önce kimin geçeceğini hiçbir şey söylemiyorsa sağınızdan gelen trafik önce geçer. Kural bisikletler ve arabalar için aynıdır; yani solunuzdan gelen bir araba sizi bekler.",
      tip: "Görecek bir şey yok mu? Sağa bakın. Sağınızdan gelen önce geçer.",
      sketchAlt:
        "Hiçbir işaret olmadan kesişen iki sokağın eskizi. Sarı bir bisiklet alttan gelir ve sağından gelen bir arabayı bekler.",
    },
    allgreen: {
      title: "Her yön yeşil",
      intro:
        "Groningen’e özgü bir uygulama: tüm arabalar beklerken bütün bisiklet ışıkları aynı anda yeşile döner. Kavşak birkaç saniyeliğine sizindir.",
      order: [
        "Her yönden aynı anda tüm bisikletliler. Hiçbir bisikletli diğerinden önce geçmez; bu yüzden birbirinize bakın ve birbirinize yer açın.",
        "Arabalar: bisiklet aşaması bitene kadar dur çizgilerinin gerisinde kalırlar.",
      ],
      takeaway:
        "Bütün bisikletler birlikte geçer; istediğiniz yönde geçin, ama birbirinize dikkat edin.",
      looks:
        "Tüm bisiklet ışıklarının aynı anda yeşile döndüğü, tüm araba ışıklarının ise kırmızı kaldığı ışıklı bir kavşak.",
      purpose:
        "Kısa bir süre için kavşak yalnızca bisikletlerindir; böylece önünüzden dönen araba olmadan istediğiniz yöne geçebilirsiniz. Burada hiçbir bisikletli diğerinden önce geçmez, sağdan gelen bile; bu yüzden birbirinize bakın ve birbirinize yer açın.",
      tip: "Bütün bisikletlere yeşil, bütün arabalara kırmızı. Sonra diğer bisikletlilere bakın ve önce kimin geçeceğinde anlaşın.",
      sketchAlt:
        "Trafik ışıklı bir kavşağın eskizi. Bisikletler yeşil ışıkta dört yönden gelir, arabalar ise kırmızı ışıkta durdukları beyaz çizgilerin gerisinde bekler.",
    },
    fietsstraat: {
      title: "Bisiklet sokağı",
      intro:
        "Bisikletler için yapılmış, arabaların misafir olarak girebildiği bir sokak. Kaldırımdan kaldırıma kırmızı yüzeyinden tanıyabilirsiniz.",
      order: [
        "Bisiklet sokağı boyunca giden bisikletliler.",
        "Bisiklet sokağındaki bir araba; misafirdir, sizin hızınızda arkanızdan gelir.",
        "Kesişen sokaktaki trafik: köpekbalığı dişleri ona beklemesini söyler.",
      ],
      takeaway: "Bisiklet sokağında hızı siz belirlersiniz; arabalar sizi izler.",
      looks:
        "Bir kenardan öbür kenara kırmızı kaplanmış bir sokak. Başındaki levhada çoğu zaman “fietsstraat” (bisiklet sokağı) ve “auto te gast” (arabalar misafirdir) yazar.",
      purpose:
        "Sokak bisikletler için düzenlenmiştir; arabaların sizi zorla geçmek yerine arkanızda kalması beklenir. Bu levha resmî bir trafik işareti değildir, bu yüzden önce kimin geçeceğine dair olağan kurallar yine geçerlidir.",
      tip: "Kenardan kenara kırmızı: arabaların misafir olduğu bir bisiklet sokağı.",
      sketchAlt:
        "Kenardan kenara kırmızı bir sokağın eskizi. Sarı bir bisiklet ortada gider, bir araba da arkasından gelir.",
    },
    bikebox: {
      title: "Bisiklet bekleme alanı ve kör nokta",
      intro:
        "Bu ışıklarda bisikletlilerin arabaların önünde kırmızı bir bekleme alanı vardır; çizimde beyaz bisiklet resimli kırmızı alanları bulun. Orada beklemek, özellikle kamyon sürücülerinin sizi görebilmesini sağlar.",
      order: [
        "Sizin ışığınız kırmızıyken kesişen yoldaki trafik.",
        "Işığınız yeşile döndüğünde: kırmızı alanda bekleyen bisikletliler ilk hareket eder.",
        "Alanın arkasındaki arabalar ve kamyonlar onları izler.",
      ],
      takeaway:
        "Sürücülerin sizi görebileceği bekleme alanında bekleyin, asla bir kamyonun yanında değil.",
      looks:
        "Trafik ışıklarında, arabaların durduğu çizginin önünde, içine beyaz bir bisiklet boyanmış kırmızı bir alan. Buraya bir bisiklet şeridi ulaşır.",
      purpose:
        "Bu kırmızı alan bisiklet bekleme alanıdır. Işık kırmızıyken arabaların önünde, sürücülerin sizi görebileceği bu alanda beklersiniz. Kamyonun ön kısmının hemen yanındaki, sürücünün oturduğu taraftaki yere kör nokta denir. Sürücü orada bir bisikleti göremez.",
      tip: "Kamyonun önünde bekleyin, asla yanında değil. Siz sürücüyü göremiyorsanız sürücü de sizi göremez.",
      sketchAlt:
        "Dur çizgisinin önünde, içinde beyaz bir bisiklet olan kırmızı bir alanın eskizi. Sarı bir bisiklet alanda, bir kamyon da çizginin gerisinde bekler. Kamyonun yanındaki gölgeli bir alan, sürücüsünün göremediği yeri gösterir.",
    },
  },
  galleries: {
    main: {
      title: "Kolaydan zora altı gerçek kavşak",
      description:
        "Groningen’den gerçek yerler; her biri bir öncekinden biraz daha işlek. Çizimini açmak için bir resim seçin.",
      levels: ["Yumuşak başlangıç", "Kolay", "Orta", "İşlek", "Zor", "En zor"],
    },
    sharkteeth: {
      title: "Köpekbalığı dişli altı kavşak",
      description:
        "Groningen’de beyaz üçgenlerin birine beklemesini söylediği gerçek yerler; tek sıra dişten çok sayıda sıraya kadar. Çizimini açmak için bir resim seçin.",
      levels: [],
    },
    roundabout: {
      title: "Altı dönel kavşak",
      description:
        "Groningen’den gerçek dönel kavşaklar; sade bir halkadan, çevresi bisiklet yolları ve geçitlerle dolu olanlara kadar. Çizimini açmak için bir resim seçin.",
      levels: [],
    },
    equal: {
      title: "Dişsiz ve ışıksız altı kavşak",
      description:
        "Groningen’de harita verilerinde köpekbalığı dişi, dur çizgisi ya da trafik ışığı bulunmayan gerçek yerler. Levhalar kayıtlı değildir, bu yüzden yolda levhalara bakın. Çizimini açmak için bir resim seçin.",
      levels: [],
    },
    allgreen: {
      title: "Altı ışıklı kavşak",
      description:
        "Groningen’de ışıklı gerçek kavşaklar. Harita verileri, hangilerinin tüm bisikletlilere aynı anda yeşil yaktığını kaydetmez; yolda levhaya bakın. Çizimini açmak için bir resim seçin.",
      levels: [],
    },
    fietsstraat: {
      title: "Bisiklet sokaklarında altı kavşak",
      description:
        "Groningen’de bir bisiklet sokağının başka sokaklarla kesiştiği gerçek yerler. Çizimini açmak için bir resim seçin.",
      levels: [],
    },
    bikebox: {
      title: "Bisikletlerin beklediği altı trafik ışığı",
      description:
        "İlk dördünün harita verilerinde bir bisiklet bekleme alanı vardır; arabaların önünde kırmızıyla çizilmiştir. Son ikisi, bekleme alanı kaydı olmayan, bisiklet şeritli ışıklardır; yolda kontrol edin. Çizimini açmak için bir resim seçin.",
      levels: [],
    },
  },
  resources: {
    fietsfriend: {
      title: "FietsFriend: güvenle bisiklet sürmek",
      description:
        "IWCN’nin FietsFriend girişimi, insanların bisiklet sürmeyi öğrenmesine, Hollanda trafik kurallarını anlamasına ve şehri bisikletle keşfetmesine yardımcı olur. FietsFriend Festival hakkında bilgi almak ve birebir bisiklet dersleri hakkında nasıl bilgi isteyebileceğinizi öğrenmek için sayfalarını ziyaret edin.",
      format: "Bisiklet girişimi ve dersler",
      action: "FietsFriend’i keşfedin",
    },
    "traffic-in-the-netherlands": {
      title: "Hollanda’da trafik: güvenli yürüme ve bisiklet sürme",
      description:
        "Hollanda’ya yeni gelmiş kişiler için resimli bir broşür. Yaya olarak ve bisikletle trafiğe katılmanın en önemli kurallarını açıklar; metin Felemenkçe, Arapça, İngilizce, Fransızca ve Tigrinya dillerindedir.",
      format: "PDF, 52 sayfa, yaklaşık 10 MB",
      action: "Broşürü açın",
    },
  },
};

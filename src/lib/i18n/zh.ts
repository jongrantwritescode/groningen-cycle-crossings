import type { Messages } from "./en";

/** The site text in Simplified Chinese (Mandarin, mainland usage). Same shape as en.ts; `{name}` slots are filled in at run time. */
export const zh: Messages = {
  ui: {
    siteTagline: "在 Groningen 聪明骑车",
    homeLabel: "Fietswijs 首页",
    viewsLabel: "视图",
    tabLearn: "学习",
    tabLearnMore: "基础知识",
    tabExplore: "探索",
    tabExploreMore: "完整地图",
    tabPlan: "路线规划",
    tabResources: "资料",
    languageLabel: "语言",
    disclaimerTitle: "免责声明：",
    disclaimer:
      "Fietswijs 是一个学习辅助工具，不是官方信息来源，也不构成法律意见。图中内容依据志愿者绘制的街道数据生成，可能不完整或已过时；图中的汽车和标有“你”的自行车只是示例，并非实时交通。在路上，请始终遵守现场实际的交通标志、信号灯、道路标线以及荷兰交通法规，骑行风险由你自行承担。",
    translationNote: "本页面译自英文网站，如有疑义，以英文原文为准。",
    bikeSpaceKey: "红线 = 独立自行车道、自行车道和自行车街",
    notFoundTitle: "找不到页面",
    notFoundText: "你要找的页面不存在或已被移动。",
    goHome: "返回首页",
    errorTitle: "页面加载失败",
    errorText: "我们这边出了点问题。你可以刷新页面重试，或返回首页。",
    tryAgain: "重试",
    mapLabel: "Groningen 地图",
    mapLoading: "正在加载 Groningen 地图……",
    mapFailed: "地图暂时无法加载。你仍然可以从旁边的列表打开所有内容。",
    stepsCounter: "已完成 {done}/{total} 步",
    exploredCounter: "已探索 {count} 个",
    progressSaveFailed: "此浏览器无法保存你的学习进度，进度只会保留到你离开本页面为止。",
    stepPinTitle: "第 {number} 步：{title}",
    backToSixJunctions: "返回六个路口",
    backToNamed: "返回{name}",
    backToTheJunction: "路口",
    backToMap: "返回地图",
    backToSteps: "返回步骤",
    exploreTitle: "现在来看看真实的路口吧。",
    exploreIntro:
      "地图上的每个圆点都是 Groningen 的一个真实路口，你也可以点击任何其他街道交叉处。点击一个路口，就能看到它的布局、车流方向，以及每条车道和每种标线的含义。",
    dotsTitle: "圆点的含义",
    dotsHintBefore: "选择一种类型，只显示这类圆点。点击",
    dotsHintAfter: "可打开该类型的详解示例。",
    exampleLabel: "示例：{kind}",
    seeWorkedExample: "查看详解示例",
    exploredKey: "绿色 = 你已探索过",
    showAllKinds: "显示所有类型",
    openByName: "按名称打开路口",
    chooseJunction: "选择一个路口……",
    learnTitle: "六步学会荷兰自行车交通规则。",
    learnIntro:
      "依次查看 Groningen 地图上编号的六个路口。每个路口都会打开一幅示意图，把鼠标移到标线和标志上或轻点它们，就能了解它们的含义。",
    done: "已完成",
    seeMoreHarder: "查看更多：六个更难的路口",
    allDoneTitle: "六个步骤全部完成！",
    allDoneText: "准备好面对真实路况了吗？看看 Groningen 各地 {count} 个路口的实际布局。",
    continueToMap: "继续查看完整地图",
    skipSteps: "跳过这些步骤",
    comingSoonTitle: "即将推出",
    comingSoonText:
      "我们还没有绘制这个地点。请试着直接点击两条街道的交叉处，或选择地图上的一个圆点。",
    stepEyebrow: "第 {step} 步，共 {total} 步 · {dutch}",
    explainerLooks: "它是什么样子",
    explainerPurpose: "它有什么用",
    explainerTip: "怎么记住它",
    readMore: "延伸阅读",
    wikipediaEnglish: "维基百科，英文版",
    wikipediaDutch: "维基百科，荷兰文版",
    sketchLabel: "示例草图，并非真实地点",
    realJunction: "查看真实路口",
    backToSketch: "返回草图",
    seeMoreExamples: "查看更多：六个真实示例",
    nextStep: "下一步：第 {step} 步",
    finishSteps: "完成六个步骤",
    pictureFailed: "图片无法加载",
    drawingThumb: "正在绘制……",
    legendYou: "你",
    legendBikes: "自行车",
    legendCars: "汽车",
    legendBikeSpace: "自行车空间",
    legendRoad: "道路",
    legendFootpath: "人行道",
    switchesSaveFailed: "此浏览器无法保存你的开关设置，其他弹窗或下次访问时将不会沿用。",
    visitSaveFailed: "此浏览器无法记录你已探索过这个路口，下次访问时将不会显示。",
    overlayVisibility: "叠加内容显示",
    annotations: "注释",
    traffic: "车流",
    drawingLoading: "正在绘制路口……",
    drawingFailed: "这幅示意图无法加载。",
    remember: "请记住",
    markings: "标线",
    priority: "通行顺序",
    markingsHint: "把鼠标移到图中的车道、标线或字母上或轻点它们，或在下方选择一项。",
    whoGoesFirst: "谁先走",
    numbersStep: "图中的数字标出了各方所在的位置。",
    numbersTeeth: "图中的数字在每一排鲨鱼齿标线处标出了这一顺序。",
    drawingCredit:
      "上方为北。移动的虚线表示车流方向；黄色自行车代表你，汽车只是示例，并非实时交通。本图依据真实街道布局绘制；地图数据中未记录的标线不会显示。©",
    osmContributors: "OpenStreetMap 贡献者",
    drawingOf: "{name}示意图",
    sceneYou: "你",
    viewChoice: "示意图、地图或街景",
    viewDrawing: "示意图",
    viewMap: "地图",
    viewStreet: "街景",
    streetLoading: "正在加载街景……",
    streetNone: "Google 没有这个地点的街景照片。",
    streetFailed: "街景暂时无法加载。",
    streetViewOf: "{name}街景",
    openInGoogleMaps: "在 Google Maps 中打开此地点",
    openInOpenStreetMap: "在 OpenStreetMap 中打开此地点",
    aerialPhoto: "航拍照片",
    mapOrAerialPhoto: "地图或航拍照片",
    zoomIn: "放大",
    zoomOut: "缩小",
    bikeData: "自行车数据",
    mapOf: "{name}地图",
    smallMapLoading: "正在加载地图……",
    smallMapFailed: "地图暂时无法加载。",
    nearJunction: "{name}附近",
    spotOnMap: "地图上的一个地点",
    sharedWithCars: "与汽车共用",
    chipSignals: "信号灯",
    chipRoundabout: "环岛",
    chipPriority: "鲨鱼齿标线",
    bikeBox: "自行车待行区",
    storeFailed:
      "此浏览器无法保存这条路线。请检查浏览器设置是否允许本网站保存数据（Cookie 和网站数据）。",
    savedOnDevice: "已保存在此设备上。",
    routeDeleted: "路线已删除。",
    startPin: "起点：{name}",
    endPin: "终点：{name}",
    savedCounter: "已保存 {count} 条",
    planTitle: "规划骑行路线，提前了解沿途路况。",
    planIntro:
      "选择你的起点（A）和目的地（B）：可以从列表中选择，也可以点击地图，或者搜索地址。第一次点击地图设定 A，第二次设定 B。路线会优先选择独立自行车道和自行车街，并列出沿途需要了解的自行车交通规则。",
    entryOptions: "路线输入方式",
    chooseJunctions: "选择路口",
    enterAddresses: "输入地址",
    fromAddress: "起点（A）地址",
    toAddress: "终点（B）地址",
    addressesFrom: "Groningen 地址数据来自",
    addressesHelp: "。选择一个结果，然后对另一端重复此操作。路线会接入最近的可骑自行车的街道。",
    from: "起点（A）",
    to: "终点（B）",
    swap: "交换",
    clear: "清除",
    routeDots: "路线上的路口圆点",
    routeDotsText: "圆点 = 你路线上的路口。点击即可查看示意图。",
    networkFailed: "无法加载用于路线规划的街道数据。",
    workingOut: "正在计算你的路线……",
    noRoute: "我们找不到在这两个地点之间骑行的路线。请试着选择离街道更近的地点。",
    yourRoute: "你的路线",
    routeSummary: "悠闲骑行约 {minutes} 分钟 · {share}% 的路段为自行车空间",
    chipWithBox: "设有自行车待行区",
    alongRoute: "沿途路口",
    alongHint: "从 A 到 B。选择一个路口即可打开它的示意图。",
    smallerOne:
      "你还会经过 1 个较小的路口，那里没有记录信号灯或鲨鱼齿标线：请留意交通标志；如果没有标志，右方来车先行。",
    smallerMany:
      "你还会经过 {count} 个较小的路口，那里没有记录信号灯或鲨鱼齿标线：请留意交通标志；如果没有标志，右方来车先行。",
    shortLeftOut: "短于 {length} 的路段未列入清单。",
    knowOnRide: "这次骑行需要了解的规则",
    saveThisRoute: "保存这条路线",
    saveRoute: "保存路线",
    browserOnly: "目前路线只保存在此浏览器中。",
    savedRoutes: "已保存的路线",
    nothingSaved: "还没有保存任何路线。规划并保存一条路线，下次就能在这里找到。",
    deleteRoute: "删除{name}",
    backToRoute: "返回路线",
    addressPlaceholder: "Groningen 的街道名和门牌号",
    searching: "正在搜索……",
    findStart: "查找起点地址",
    findDestination: "查找目的地地址",
    noAddresses: "在 Groningen 没有找到地址。请输入街道名和门牌号试试。",
    addressFailed: "地址搜索无法加载。请重试，或者选择一个路口或地图上的一个地点。",
    searchingAddresses: "正在搜索 Groningen 的地址……",
    currentLocation: "所选地点：{name}",
    chooseResult: "选择一个搜索结果来设定此位置。",
    addressResults: "{label}搜索结果",
    resourcesTitle: "资料",
    resourcesIntro:
      "由其他人制作的更多荷兰交通规则阅读资料。每个链接都会在新标签页中打开对方自己的网站。",
    opensNewTab: "（在新标签页中打开）",
    servedBy: " · 由 {host} 网站提供",
    noticeTitle: "第三方材料及无关联声明",
    noticeSummary:
      "本项目为独立项目，与 IWCN、Verkeerswijzer Groningen 或特文特大学（University of Twente）均无关联。所链接的材料归其各自所有者所有。",
    noticeMore: "阅读完整声明",
    notice1:
      "Fietswijs 是一个独立的学习项目。Fietswijs 与特文特大学（University of Twente）、Verkeerswijzer Groningen、International Welcome Center North（IWCN），以及其材料在本页面列出或链接的任何其他组织或个人，均不存在任何隶属、认可、赞助或其他关联关系；上述各方均未审阅或批准 Fietswijs。",
    notice2:
      "所有被链接的材料，包括其文字、插图、名称和标志，均为其各自所有者的财产，并可能受著作权、商标权及其他知识产权的保护。Fietswijs 不托管、复制或修改这些材料，仅提供指向其发布位置的链接。组织名称和作品标题仅用于标明各项材料的来源。本网站不以明示或默示方式授予使用上述任何材料的许可或其他权利。",
    notice3:
      "链接仅供参考。提供链接并不代表 Fietswijs 认可被链接的组织、其观点或其服务。对于任何被链接材料或网站的内容、准确性、完整性、可用性或安全性，以及因使用这些材料或网站而产生的任何损失或损害，Fietswijs 均无控制权，亦不承担任何责任。你访问被链接网站时，适用该网站的使用条款和隐私政策。",
    noticeTranslation: "本声明为译文。如本声明与英文版本有任何不一致之处，以英文版本为准。",
  },
  parts: {
    roundabout: {
      label: "环岛",
      description:
        "所有人都按逆时针方向绕行，自行车也一样。已在环岛内的车辆优先于正在驶入的车辆。离开环岛前，请伸出右臂示意。",
    },
    signals: {
      label: "信号灯",
      description:
        "请看带自行车图案的小信号灯，而不是给汽车看的大信号灯。在 Groningen 的许多路口，所有自行车信号灯会同时变绿（“Tegelijk groen”），骑车人可以同时朝任何方向通过。",
    },
    teeth: {
      label: "鲨鱼齿标线",
      description:
        "横跨车道的一排白色三角形。三角形尖端朝向谁，谁就必须让行前方道路或车道上的所有交通。如果路况畅通，不必停车。",
    },
    stop: {
      label: "停止线",
      description:
        "一条白色实线，并配有停车让行标志：必须完全停下（骑自行车也一样），然后让所有横向来车先行。",
    },
    bikebox: {
      label: "自行车待行区",
      description:
        "设在汽车停止线前方、供自行车等候的红色区域。红灯时，你可以骑过排队的车辆，在待行区内等候，这样每位司机都能看到你；绿灯亮起时你先出发。",
    },
    cyclepath: {
      label: "独立自行车道",
      description:
        "与汽车道路分隔开的红色车道。如果道路旁设有这种车道，你必须走它，而不能走机动车道。箭头表示它是单行道还是双向通行，无论哪种情况都要靠右骑行。",
    },
    bikelane: {
      label: "自行车道",
      description:
        "沿道路边缘铺设的红色车道。如果是实线，汽车不得驶入；如果是虚线，汽车可以短暂越过。任何人都不得在上面停车。",
    },
    fietsstraat: {
      label: "自行车街",
      description:
        "整条街道都是红色的，专为自行车设计；汽车可以作为“客人”驶入。司机应跟在你后面，并保持低速。",
    },
    contra: {
      label: "单行道，自行车除外",
      description:
        "汽车在这里只能单向行驶，但如果有写着“uitgezonderd”并带有自行车图案的标志，你就可以逆向骑行。请尽量靠右，因为司机可能想不到会有你。",
    },
    zebra: {
      label: "人行横道",
      description:
        "已经走在人行横道上或明显正要踏上人行横道的行人先行，优先于汽车，也优先于骑自行车的你。",
    },
    mainroad: {
      label: "主路",
      description:
        "供汽车、公交车和卡车行驶的车行道，靠右行驶。如果旁边有独立自行车道或自行车道，你就应该在那里骑行。",
    },
    street: {
      label: "居民区街道",
      description:
        "没有单独的自行车空间：你与其他车辆共用街道，并靠右骑行。居民区街道与另一条道路相交且没有标志或鲨鱼齿标线时，右方来车先行。",
    },
    bus: {
      label: "公交专用道",
      description:
        "仅供公交车使用。不要在上面骑车；横穿公交专用道时请记住，公交车速度快、声音小，而且往往有自己的信号灯。",
    },
    footpath: {
      label: "人行道",
      description: "仅供行人使用。不允许在人行道上骑车；如果需要走人行道，请下车推行。",
    },
  },
  kinds: {
    roundabout: {
      label: "环岛",
      intro:
        "这里所有人都按逆时针方向绕行。在城区，红色环形车道上的骑车人通常优先于正在驶入或驶出的汽车；如果有鲨鱼齿标线，就看标线来判断谁必须等待。",
      order: [
        "红色环形车道上的骑车人，以及正在环岛内绕行的汽车。",
        "驶出环岛的汽车，须等前方环形车道上没有骑车人后再驶出。",
        "等待驶入环岛的车辆。",
      ],
      takeaway: "逆时针骑行，看清鲨鱼齿的朝向，离开前打手势示意。",
    },
    signals: {
      label: "信号灯路口",
      intro: "这里由信号灯决定谁先走。请看小的自行车信号灯，而不是给汽车看的大信号灯。",
      order: [
        "亮绿灯的一方。",
        "在亮绿灯的各方中：直行的车辆和正在过马路的行人。",
        "横穿他们行进路线的转弯车辆：它要先让其他人通过。",
      ],
      takeaway: "等你自己的自行车信号灯；即使是绿灯，也仍要留意转弯车辆。",
    },
    priority: {
      label: "让行路口",
      intro: "这里没有信号灯：地面上的鲨鱼齿标线决定谁先走。如果三角形尖端朝向你，你就要等待。",
      order: [
        "没有鲨鱼齿标线的道路或车道上的所有交通，自行车和汽车都包括在内。",
        "面对鲨鱼齿标线的一方，须等路况畅通后再通过。",
      ],
      takeaway: "三角形尖端朝向你 = 让行前方道路或车道上的所有交通。",
    },
    plain: {
      label: "路口",
      intro:
        "这里没有记录信号灯或鲨鱼齿标线，所以请留意交通标志。如果没有标志，从你右方来的车辆先行。",
      order: [
        "右方来车，无论是自行车还是汽车。",
        "其次，在相对方向驶来的车辆之间：直行车辆。",
        "最后：左转并横穿对向车流的车辆。",
      ],
      takeaway: "没有标志、没有鲨鱼齿、没有信号灯？右方来的先行，无论是自行车还是汽车。",
    },
  },
  lessons: {
    sharkteeth: {
      title: "鲨鱼齿标线与让行",
      intro:
        "这里有一条支路汇入一条较繁忙的道路。地面上的白色三角形告诉从支路出来的所有人（包括你）要等待。",
      order: [
        "已在主路上的汽车和骑车人。",
        "从支路出来的所有人：他们要在鲨鱼齿标线后面等待，直到路况畅通。",
      ],
      takeaway: "三角形尖端朝向你 = 你要等待你将要汇入的道路上的所有人。",
      looks:
        "在一条路汇入另一条路之前，路面上横画着一排白色三角形。三角形的尖端朝向必须等待的一方。旁边常常还立着一块倒三角形的红色标志。",
      purpose:
        "它们告诉你要让行。让你将要汇入的道路上的所有人先走，无论是自行车还是汽车，等路况畅通后再骑过去。",
      tip: "把它想象成鲨鱼张开的嘴：你可不会往里骑。尖端朝向你，你就要等。",
      sketchAlt:
        "草图：一条支路汇入一条主路。支路上横着一排白色三角形，尖端指向一辆黄色自行车；它正在等待，一辆汽车从主路上驶过。",
    },
    roundabout: {
      title: "带自行车环道的环岛",
      intro: "骑车人在环岛周围有自己的红色环形车道。在城区，汽车通常必须等你，但一定要看清标线。",
      order: [
        "红色环形车道上的骑车人。",
        "已在环岛内的汽车；它们驶出时要等环形车道上的骑车人。",
        "等待驶入的汽车。",
      ],
      takeaway: "逆时针骑行，看清鲨鱼齿，离开时伸出手臂示意。",
      looks:
        "一个圆形的中心岛，车辆绕着它行驶。在 Groningen，外圈常常有一条红色的环形自行车道，道路与它相交的地方画有鲨鱼齿标线。",
      purpose:
        "所有人都按逆时针方向绕行，所以没有人会迎面朝别人驶来。在城区，横穿红色自行车道的汽车通常面对鲨鱼齿标线，要等你先过。在城外，红色自行车道上的自行车往往反过来要等汽车，所以一定要看清鲨鱼齿朝哪个方向。",
      tip: "沿着与时钟指针相反的方向绕岛骑行，让鲨鱼齿告诉你谁该等待。",
      sketchAlt:
        "草图：一个外圈有红色自行车道的环岛。每条道路上的鲨鱼齿都朝向汽车，一辆黄色自行车正沿着红色自行车道绕行。",
    },
    equal: {
      title: "右方先行",
      intro:
        "一个安静的居民区十字路口，没有标志、没有信号灯，也没有标线。想象你从南边（也就是图的下方）骑过来：一条简单的规则决定谁先走。",
      order: [
        "从你右方、也就是东侧路口来的车辆。",
        "你，从南边骑过来。",
        "从你左方、也就是西侧路口来的车辆：它要等你。",
      ],
      takeaway: "没有标志或鲨鱼齿？从你右方来的先行，无论是自行车还是汽车。",
      looks: "什么都没有：没有标志，没有鲨鱼齿，也没有信号灯。只是两条安静的街道相交。",
      purpose:
        "如果没有任何东西说明谁先走，就由右方来车先行。这条规则对自行车和汽车都一样，所以从你左边来的汽车要等你。",
      tip: "什么都看不到？那就往右看。从你右边来的先走。",
      sketchAlt:
        "草图：两条没有任何标线的街道相交。一辆黄色自行车从下方骑来，正在等一辆从它右边驶来的汽车。",
    },
    allgreen: {
      title: "全方向绿灯",
      intro:
        "这是 Groningen 的一大特色：所有自行车信号灯同时变绿，而所有汽车都在等待。在这几秒钟里，整个路口都属于你。",
      order: [
        "来自各个方向的所有骑车人同时通行。骑车人之间没有谁先谁后，所以要互相看一眼，彼此留出空间。",
        "汽车：它们停在各自的停止线后，直到自行车通行阶段结束。",
      ],
      takeaway: "所有自行车一起走：你可以随意选择方向穿过路口，但要互相留意。",
      looks: "一个有信号灯的路口，所有自行车信号灯同时变绿，而所有汽车信号灯都保持红灯。",
      purpose:
        "在短短一段时间里，这个路口只属于自行车，你可以朝任何方向穿过，不会有汽车转弯横穿你的路线。在这里，骑车人之间没有谁先谁后，右方来的也不例外，所以要互相看一眼，彼此留出空间。",
      tip: "自行车全绿，汽车全红。然后看看其他骑车人，说好谁先走。",
      sketchAlt:
        "草图：一个有信号灯的十字路口。绿灯时，自行车从四个方向驶来，汽车则在红灯下停在白色停止线后面等待。",
    },
    fietsstraat: {
      title: "自行车街",
      intro:
        "一条专为自行车打造的街道，汽车可以作为“客人”驶入。你可以从路缘到路缘全是红色的路面认出它。",
      order: [
        "沿自行车街骑行的骑车人。",
        "自行车街上的汽车：它是“客人”，要按你的速度跟在后面。",
        "横向街道上的车辆：鲨鱼齿标线告诉它们要等待。",
      ],
      takeaway: "在自行车街上，由你决定速度；汽车跟在后面。",
      looks:
        "一条从一侧到另一侧全铺成红色的街道。街道起点常有一块标志，写着“fietsstraat”（自行车街）和“auto te gast”（汽车是客人）。",
      purpose:
        "这条街是为自行车设计的，汽车应跟在你后面，而不是硬挤过去。这块标志不是正式的交通标志，所以关于谁先走的常规规则仍然适用。",
      tip: "从一侧到另一侧全是红色：这是自行车的街道，汽车只是客人。",
      sketchAlt:
        "草图：一条从一侧到另一侧全是红色的街道。一辆黄色自行车骑在路中间，一辆汽车跟在它后面。",
    },
    bikebox: {
      title: "自行车待行区与盲区",
      intro:
        "在这些信号灯处，骑车人在汽车前方有一个红色的等候区域。请在图中找到画有白色自行车的红色方框。在那里等候能让别人看见你，尤其是卡车司机。",
      order: [
        "你这边是红灯时，横向道路上的车辆。",
        "你的信号灯变绿时：在红色待行区内等候的骑车人先出发。",
        "待行区后面的汽车和卡车随后跟上。",
      ],
      takeaway: "在司机看得见你的待行区里等候，千万不要停在卡车旁边。",
      looks: "在信号灯处，汽车停止线前方有一块画着白色自行车的红色区域，一条自行车道通向那里。",
      purpose:
        "这块红色区域就是自行车待行区。红灯时，你在这里等候，位于汽车前方，司机能看到你。卡车车头旁边、紧挨司机座位的地方叫作盲区，司机在那里看不到自行车。",
      tip: "在卡车前方等候，千万不要停在它旁边。如果你看不到司机，司机也看不到你。",
      sketchAlt:
        "草图：停止线前方有一个画着白色自行车的红色方框。一辆黄色自行车在方框里等候，一辆卡车在线后等候。卡车旁边的阴影区域表示司机看不到的地方。",
    },
  },
  galleries: {
    main: {
      title: "六个真实路口，由易到难",
      description: "Groningen 的真实地点，一个比一个繁忙。选择一张图片即可打开它的示意图。",
      levels: ["轻松入门", "简单", "中等", "繁忙", "困难", "最难"],
    },
    sharkteeth: {
      title: "六个有鲨鱼齿标线的路口",
      description:
        "Groningen 的真实地点，白色三角形在这里告诉某一方要等待，从一排鲨鱼齿到很多排都有。选择一张图片即可打开它的示意图。",
      levels: [],
    },
    roundabout: {
      title: "六个环岛",
      description:
        "Groningen 的真实环岛，从简单的环形路口到四周都有自行车道和过街处的环岛。选择一张图片即可打开它的示意图。",
      levels: [],
    },
    equal: {
      title: "六个没有鲨鱼齿或信号灯的路口",
      description:
        "Groningen 的真实地点，地图数据中没有记录鲨鱼齿标线、停止线或信号灯。交通标志没有被记录，所以请在现场留意。选择一张图片即可打开它的示意图。",
      levels: [],
    },
    allgreen: {
      title: "六个信号灯路口",
      description:
        "Groningen 有信号灯的真实路口。地图数据没有记录哪些路口会让所有骑车人同时亮绿灯，请在现场留意相关标志。选择一张图片即可打开它的示意图。",
      levels: [],
    },
    fietsstraat: {
      title: "六个位于自行车街上的路口",
      description:
        "Groningen 的真实地点，自行车街在这里与其他街道相交。选择一张图片即可打开它的示意图。",
      levels: [],
    },
    bikebox: {
      title: "六个供自行车等候的信号灯路口",
      description:
        "前四个在地图数据中设有自行车待行区，以红色画在汽车前方。后两个是设有自行车道的信号灯路口，但没有记录待行区，请在现场确认。选择一张图片即可打开它的示意图。",
      levels: [],
    },
  },
  resources: {
    fietsfriend: {
      title: "FietsFriend：自信骑车",
      description:
        "IWCN 的 FietsFriend 项目帮助大家学骑自行车、了解荷兰道路规则，并骑车探索这座城市。访问他们的页面，可了解 FietsFriend Festival 的相关信息，以及如何咨询一对一骑车课程。",
      format: "骑行项目与课程",
      action: "了解 FietsFriend",
    },
    "traffic-in-the-netherlands": {
      title: "荷兰交通：安全步行和骑车",
      description:
        "一本为刚到荷兰的人编写的图解手册。它介绍了步行和骑车出行时最重要的交通规则，文字有荷兰语、阿拉伯语、英语、法语和提格利尼亚语版本。",
      format: "PDF，52 页，约 10 MB",
      action: "打开手册",
    },
  },
};

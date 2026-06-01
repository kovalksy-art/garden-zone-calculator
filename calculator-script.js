const form = document.querySelector("#garden-form");
const waitingResult = document.querySelector("#waiting-result");
const result = document.querySelector("#result");
const saveZoneButton = document.querySelector("#save-zone");
const zonesList = document.querySelector("#zones-list");
const totalAreaElement = document.querySelector("#total-area");
const totalPlantsElement = document.querySelector("#total-plants");
const zoneTypeSelect = document.querySelector("#zone-type");
const cityInput = document.querySelector("#city");
const styleInput = document.querySelector("#style");
const selectedRegionElement = document.querySelector("#selected-region");
const selectedZoneElement = document.querySelector("#selected-zone");
const selectedStyleElement = document.querySelector("#selected-style");
const regionOptions = document.querySelectorAll(".region-option");
const styleOptions = document.querySelectorAll(".style-option");
const choiceOptions = document.querySelectorAll(".choice-option");
const scenarioCards = document.querySelectorAll(".scenario-card");
const calculatorSection = document.querySelector("#calculator");
const stylePanel = document.querySelector("#garden-style");
const compositionPreview = document.querySelector("#composition-preview");
const referenceLabels = document.querySelector("#reference-labels");
const printListButton = document.querySelector("#print-list");

const climateLabels = {
  "cold": "горные районы Сербии / прохладнее",
  "temperate": "центральная Сербия / умеренный климат",
  "southern": "юг Сербии / теплее и суше",
  "dry-hot": "сухие солнечные участки Сербии",
  "humid-mild": "Белград и долина Дуная / теплый умеренный климат"
};

const lightLabels = {
  sun: "солнце",
  partial: "полутень",
  shade: "тень"
};

const zoneTypeLabels = {
  flowerbed: "клумба",
  entrance: "входная группа",
  path: "вдоль дорожки",
  terrace: "зона у террасы",
  containers: "оформление кашпо",
  "rest-corner": "уголок отдыха",
  free: "свободная композиция"
};

const styleLabels = {
  natural: "живой и пышный",
  modern: "ритмичный и аккуратный",
  mediterranean: "ароматный и солнечный",
  minimal: "легкий и спокойный"
};

const budgetLabels = {
  economy: "постепенный эффект",
  standard: "эффект в первый сезон",
  premium: "готовый вид"
};

const maintenanceLabels = {
  low: "минимум ухода",
  medium: "сезонный уход"
};

const potSizeLabels = {
  economy: {
    accent: "C2-C3",
    middle: "C1-C2",
    low: "P9-C1"
  },
  standard: {
    accent: "C3-C5",
    middle: "C2",
    low: "C1-C2"
  },
  premium: {
    accent: "C5-C7",
    middle: "C2-C3",
    low: "C2"
  }
};

// Матрица демоверсии: каждый выбранный параметр меняет визуальную подачу,
// расшифровку посадки и список покупок.
const styleProfiles = {
  natural: {
    className: "style-natural",
    reference: "Живой пышный образ строится на разных высотах, мягких пятнах, движении злаков и продолжительном цветении.",
    scheme: "Читать как живые садовые пятна: акцент сзади, цветущие многолетники рядом, низкий край впереди."
  },
  modern: {
    className: "style-modern",
    reference: "Ритмичный аккуратный образ строится на повторе растений, ясных линиях, компактных объемах и чистом крае посадки.",
    scheme: "Читать как повтор блоков: один выразительный акцент, затем ровные группы среднего и нижнего яруса."
  },
  mediterranean: {
    className: "style-mediterranean",
    reference: "Ароматный солнечный образ держится на лаванде, шалфее, злаках, светлом гравии и растениях, которые любят тепло.",
    scheme: "Читать как теплую сухую посадку: ароматный средний ярус, злаки, гравий и компактные акценты."
  },
  minimal: {
    className: "style-minimal",
    reference: "Легкий спокойный образ оставляет меньше видов, больше воздуха и повторяет крупные понятные группы растений.",
    scheme: "Читать как простую структуру: 2-3 вида растений повторяются крупными спокойными группами."
  }
};

const lightProfiles = {
  sun: {
    reference: "Для солнца делаем ставку на цветение, ароматные травы и устойчивые декоративные злаки.",
    tag: "солнечная сторона"
  },
  partial: {
    reference: "Для полутени добавляем больше мягкой листвы и растений, которые не требуют полного солнца.",
    tag: "мягкая полутень"
  },
  shade: {
    reference: "Для тени визуал строится на фактурной листве, спокойных зеленых слоях и почвопокровных растениях.",
    tag: "теневая посадка"
  }
};

const budgetProfiles = {
  economy: {
    reference: "Постепенный эффект: молодые растения небольшого размера, мульча и простая подготовка почвы.",
    material: "мульча из коры или недорогой декоративный гравий",
    shopping: ["мульча из коры", "базовый компост", "молодые растения в небольших контейнерах"]
  },
  standard: {
    reference: "Эффект в первый сезон: часть растений можно брать уже подросшими, а край оформить аккуратным гравием.",
    material: "декоративный гравий среднего размера",
    shopping: ["декоративный гравий", "садовая земля / компост", "растения среднего размера"]
  },
  premium: {
    reference: "Готовый вид быстрее: крупнее акцентные растения, чистый край посадки и более выразительные материалы.",
    material: "каменная крошка, бордюр и улучшенный грунт",
    shopping: ["крупные акцентные растения", "каменная крошка или светлый гравий", "бордюр для чистого края"]
  }
};

const maintenanceProfiles = {
  low: {
    reference: "Минимум ухода: меньше сезонного цветения, больше устойчивых кустарников, злаков и мульчи.",
    shopping: "мульча для удержания влаги и снижения прополки"
  },
  medium: {
    reference: "Сезонный уход: можно добавить больше цветения, обрезку и подкормки.",
    shopping: "удобрение для многолетников и секатор для сезонной обрезки"
  }
};

const zoneReadingProfiles = {
  flowerbed: "Акцент ставим ближе к фасаду, средний ярус собираем вокруг, низкий ярус ведем по переднему краю.",
  entrance: "Две стороны входа читаются симметрично: акценты у двери, средний ярус рядом, низкие растения у края дорожки.",
  path: "Посадка читается ритмом: повторяем одинаковые группы вдоль дорожки, чтобы линия была понятной и спокойной.",
  terrace: "Ближе к террасе ставим ароматные и мягкие растения, а более крупные объемы уводим на задний план.",
  containers: "Кашпо читаются группой: один высокий акцент, несколько средних объемов и низкие растения, которые смягчают край горшка.",
  "rest-corner": "В зоне отдыха важны мягкие кулисы: злаки и многолетники создают спокойный фон вокруг места сидения.",
  free: "Свободная композиция читается слоями: высокий акцент, несколько средних групп и низкое заполнение между ними."
};

const stylePlantPriority = {
  natural: ["перовския", "котовник", "шалфей", "эхинацея", "рудбекия", "вейник Karl Foerster", "пеннисетум Hameln"],
  modern: ["вейник Karl Foerster", "пеннисетум Hameln", "спирея", "котовник", "шалфей", "эхинацея"],
  mediterranean: ["лаванда", "шалфей", "перовския", "котовник", "рудбекия", "пеннисетум Hameln"],
  minimal: ["вейник Karl Foerster", "пеннисетум Hameln", "спирея", "котовник", "шалфей"]
};

const lowMaintenancePriority = [
  "лаванда",
  "шалфей",
  "котовник",
  "перовския",
  "вейник Karl Foerster",
  "пеннисетум Hameln",
  "спирея",
  "рудбекия"
];

const serbiaRegionRules = [
  {
    cities: ["ртань", "rtanj", "планина ртань", "mount rtanj", "rtanj mountain"],
    climate: "temperate",
    microclimateTitle: "Ртань / предгорная долина около 250 м",
    microclimate: "Умеренно-континентальный предгорный сценарий: теплое лето, холодная зима, заметные перепады между днем и ночью и возможные локальные заморозки в переходные сезоны. Для посадок важны дренаж, мульча, защита от ветра на открытых местах и устойчивые многолетники."
  },
  {
    cities: ["белград", "belgrade", "beograd", "земун", "нови београд", "панчево"],
    climate: "humid-mild",
    microclimateTitle: "Белград и долина Дуная",
    microclimate: "Теплый городской и речной микроклимат: жаркое лето, мягче зима, больше тепловой нагрузки на солнечных участках."
  },
  {
    cities: ["нови сад", "novi sad", "суботица", "subotica", "зренянин", "zrenjanin", "сомбор", "sombor"],
    climate: "temperate",
    microclimateTitle: "Воеводина / равнинная Сербия",
    microclimate: "Открытые равнинные участки: много солнца и ветра, летом возможна засуха, зимой участок может продуваться."
  },
  {
    cities: ["ниш", "nis", "niš", "лесковац", "leskovac", "вране", "vranje"],
    climate: "southern",
    microclimateTitle: "Юг Сербии",
    microclimate: "Более теплый и сухой летний сценарий: нужны засухоустойчивые растения, мульча и аккуратный полив в первый сезон."
  },
  {
    cities: ["златибор", "zlatibor", "копаоник", "kopaonik", "тара", "tаra", "дивчибаре", "divcibare", "divčibare"],
    climate: "cold",
    microclimateTitle: "Горные районы Сербии",
    microclimate: "Прохладнее ночи и длиннее холодный период: лучше выбирать морозостойкие кустарники, злаки и многолетники."
  },
  {
    cities: ["крагуевац", "kragujevac", "чачак", "cacak", "čačak", "крушевац", "krusevac", "kruševac", "другой город сербии"],
    climate: "temperate",
    microclimateTitle: "Центральная Сербия",
    microclimate: "Умеренный континентальный сценарий: подходят универсальные устойчивые многолетники, кустарники и злаки."
  }
];

const plantBase = {
  cold: {
    sun: ["спирея", "вейник Karl Foerster", "эхинацея", "котовник", "шалфей"],
    partial: ["спирея", "вейник Karl Foerster", "котовник", "эхинацея"],
    shade: ["спирея", "вейник Karl Foerster", "котовник"]
  },
  temperate: {
    sun: ["лаванда", "шалфей", "котовник", "эхинацея", "пеннисетум Hameln", "вейник Karl Foerster"],
    partial: ["спирея", "котовник", "вейник Karl Foerster", "эхинацея"],
    shade: ["спирея", "вейник Karl Foerster", "котовник"]
  },
  southern: {
    sun: ["лаванда", "перовския", "шалфей", "пеннисетум Hameln", "рудбекия", "котовник"],
    partial: ["спирея", "вейник Karl Foerster", "котовник", "эхинацея"],
    shade: ["спирея", "вейник Karl Foerster", "котовник"]
  },
  "dry-hot": {
    sun: ["перовския", "лаванда", "шалфей", "пеннисетум Hameln", "рудбекия", "котовник"],
    partial: ["спирея", "вейник Karl Foerster", "котовник"],
    shade: ["спирея", "вейник Karl Foerster"]
  },
  "humid-mild": {
    sun: ["спирея", "вейник Karl Foerster", "эхинацея", "котовник", "шалфей"],
    partial: ["спирея", "котовник", "вейник Karl Foerster", "эхинацея"],
    shade: ["спирея", "вейник Karl Foerster", "котовник"]
  }
};

const zonePlantRecipes = {
  flowerbed: {
    accent: ["спирея"],
    middle: ["вейник Karl Foerster", "эхинацея"],
    low: ["котовник", "шалфей"]
  },
  entrance: {
    accent: ["спирея"],
    middle: ["пеннисетум Hameln", "эхинацея"],
    low: ["котовник", "шалфей"]
  },
  path: {
    accent: ["вейник Karl Foerster"],
    middle: ["пеннисетум Hameln", "шалфей"],
    low: ["котовник", "рудбекия", "тысячелистник"]
  },
  terrace: {
    accent: ["перовския"],
    middle: ["пеннисетум Hameln", "вейник Karl Foerster"],
    low: ["лаванда", "котовник", "спирея"]
  },
  containers: {
    accent: ["перовския"],
    middle: ["пеннисетум Hameln", "лаванда"],
    low: ["шалфей", "котовник"]
  },
  "rest-corner": {
    accent: ["вейник Karl Foerster"],
    middle: ["пеннисетум Hameln", "перовския"],
    low: ["котовник", "лаванда", "эхинацея"]
  },
  free: {
    accent: ["перовския"],
    middle: ["вейник Karl Foerster", "спирея", "эхинацея"],
    low: ["котовник", "лаванда", "рудбекия"]
  }
};

const plantLibrary = {
  "котовник": {
    latin: "Nepeta x faassenii",
    ru: "котовник Фассена",
    sr: "mačija metvica / nepeta",
    height: "35-50 см",
    width: "45-60 см",
    bloom: "май-сентябрь",
    bloomMonths: ["май", "июнь", "июль", "август", "сентябрь"],
    light: "солнце / легкая полутень",
    drought: "высокая после укоренения",
    frost: "примерно до -25 °C",
    cost: "низкая-средняя",
    density: "4-5 шт./м²",
    winter: "сухая фактура слабая, лучше срезать весной",
    companions: ["шалфей", "лаванда", "эхинацея", "стипа"],
    type: "flower-purple",
    role: "средний цветущий ярус",
    note: "лавандовые облака цветения и мягкий край посадки"
  },
  "шалфей": {
    latin: "Salvia nemorosa",
    ru: "шалфей дубравный",
    sr: "ukrasna žalfija",
    height: "40-60 см",
    width: "35-45 см",
    bloom: "май-июль, повторно после обрезки",
    bloomMonths: ["май", "июнь", "июль", "август"],
    light: "солнце",
    drought: "высокая",
    frost: "примерно до -25 °C",
    cost: "низкая-средняя",
    density: "5-7 шт./м²",
    winter: "низкая, сухие цветоносы можно оставить до весны",
    companions: ["котовник", "лаванда", "тысячелистник", "вейник Karl Foerster"],
    type: "flower-purple",
    role: "вертикальный средний ярус",
    note: "фиолетовые вертикальные свечи, хорошо читаются в современной посадке"
  },
  "лаванда": {
    latin: "Lavandula angustifolia",
    ru: "лаванда узколистная",
    sr: "lavanda",
    height: "45-70 см",
    width: "45-60 см",
    bloom: "июнь-август",
    bloomMonths: ["июнь", "июль", "август"],
    light: "полное солнце",
    drought: "очень высокая при хорошем дренаже",
    frost: "примерно до -20 °C, важен сухой дренаж",
    cost: "низкая-средняя",
    density: "4-5 шт./м²",
    winter: "серебристая полукустарниковая фактура",
    companions: ["шалфей", "стипа", "перовския", "тысячелистник"],
    type: "flower-purple",
    role: "ароматный средний ярус",
    note: "серебристая листва и фиолетовые колоски для южного настроения"
  },
  "эхинацея": {
    latin: "Echinacea purpurea",
    ru: "эхинацея пурпурная",
    sr: "ehinacea",
    height: "70-100 см",
    width: "40-50 см",
    bloom: "июль-сентябрь",
    bloomMonths: ["июль", "август", "сентябрь"],
    light: "солнце / легкая полутень",
    drought: "средняя-высокая после укоренения",
    frost: "примерно до -30 °C",
    cost: "средняя",
    density: "5-6 шт./м²",
    winter: "семенные головки декоративны зимой",
    companions: ["котовник", "шалфей", "вейник Karl Foerster", "тысячелистник"],
    type: "flower-pink",
    role: "цветущий средний ярус",
    note: "ромашковые цветы и зимние семенные головки"
  },
  "тысячелистник": {
    latin: "Achillea millefolium",
    ru: "тысячелистник",
    sr: "hajdučka trava",
    height: "45-70 см",
    width: "35-50 см",
    bloom: "июнь-сентябрь",
    bloomMonths: ["июнь", "июль", "август", "сентябрь"],
    light: "солнце",
    drought: "очень высокая",
    frost: "примерно до -30 °C",
    cost: "низкая-средняя",
    density: "5-7 шт./м²",
    winter: "сухие зонтики могут держать структуру",
    companions: ["лаванда", "шалфей", "стипа", "перовския"],
    type: "flower-yellow",
    role: "средний цветущий ярус",
    note: "плоские зонтики, хороши для природных устойчивых посадок"
  },
  "герань садовая": {
    latin: "Geranium x cantabrigiense / Geranium macrorrhizum",
    ru: "садовая герань",
    sr: "baštenski geranijum",
    height: "25-40 см",
    width: "40-60 см",
    bloom: "май-июль",
    bloomMonths: ["май", "июнь", "июль"],
    light: "полутень / солнце при поливе",
    drought: "средняя, хороша после укоренения",
    frost: "примерно до -25 °C",
    cost: "средняя",
    density: "5-7 шт./м²",
    winter: "часть листвы может сохраняться в мягкую зиму",
    companions: ["спирея", "котовник", "вейник Karl Foerster"],
    type: "groundcover",
    role: "нижний ярус и заполнение края",
    note: "мягкий зеленый ковер для края посадки и полутени"
  },
  "перовския": {
    latin: "Perovskia atriplicifolia / Salvia yangii",
    ru: "перовския",
    sr: "ruska žalfija / perovskia",
    height: "80-120 см",
    width: "70-100 см",
    bloom: "июль-сентябрь",
    bloomMonths: ["июль", "август", "сентябрь"],
    light: "полное солнце",
    drought: "очень высокая",
    frost: "примерно до -25 °C",
    cost: "средняя",
    density: "2-3 шт./м²",
    winter: "серебристые побеги держат легкую структуру",
    companions: ["лаванда", "стипа", "шалфей", "тысячелистник"],
    type: "flower-purple",
    role: "воздушный акцент",
    note: "серебристая дымка и сине-фиолетовое цветение для сухих солнечных мест"
  },
  "спирея": {
    latin: "Spiraea japonica",
    ru: "спирея японская",
    sr: "spirea",
    height: "50-80 см",
    width: "60-90 см",
    bloom: "июнь-июль",
    bloomMonths: ["июнь", "июль"],
    light: "солнце / полутень",
    drought: "средняя после укоренения",
    frost: "примерно до -30 °C",
    cost: "низкая-средняя",
    density: "2-3 шт./м²",
    winter: "зимняя декоративность низкая, дает надежный объем",
    companions: ["герань садовая", "котовник", "вейник Karl Foerster"],
    type: "flower-soft",
    role: "компактный кустарниковый объем",
    note: "надежный куст для структуры, входных зон и краев посадки"
  },
  "вейник Karl Foerster": {
    latin: "Calamagrostis x acutiflora 'Karl Foerster'",
    ru: "вейник остроцветковый Karl Foerster",
    sr: "kalamagrostis Karl Foerster",
    height: "120-160 см",
    width: "45-60 см",
    bloom: "июнь-октябрь",
    bloomMonths: ["июнь", "июль", "август", "сентябрь", "октябрь"],
    light: "солнце / полутень",
    drought: "средняя, лучше с мульчей",
    frost: "примерно до -30 °C",
    cost: "средняя",
    density: "3-4 шт./м²",
    winter: "очень высокая, сухие вертикали держат композицию",
    companions: ["эхинацея", "шалфей", "спирея", "герань садовая"],
    type: "grass",
    role: "вертикальный злак",
    note: "четкие вертикали, которые дают спокойный современный ритм"
  },
  "пеннисетум Hameln": {
    latin: "Pennisetum alopecuroides 'Hameln'",
    ru: "пеннисетум лисохвостный Hameln",
    sr: "pennisetum Hameln",
    height: "50-80 см",
    width: "50-70 см",
    bloom: "июль-октябрь",
    bloomMonths: ["июль", "август", "сентябрь", "октябрь"],
    light: "солнце / легкая полутень",
    drought: "средняя-высокая после укоренения",
    frost: "примерно до -20 °C, лучше с дренажом",
    cost: "средняя",
    density: "3-5 шт./м²",
    winter: "сухие колоски дают мягкую зимнюю фактуру",
    companions: ["лаванда", "котовник", "перовския", "эхинацея"],
    type: "grass",
    role: "мягкий декоративный злак",
    note: "округлые травяные кочки и пушистые колоски"
  },
  "рудбекия": {
    latin: "Rudbeckia fulgida 'Goldsturm'",
    ru: "рудбекия блестящая Goldsturm",
    sr: "rudbekija",
    height: "60-80 см",
    width: "40-50 см",
    bloom: "июль-сентябрь",
    bloomMonths: ["июль", "август", "сентябрь"],
    light: "солнце / легкая полутень",
    drought: "средняя-высокая после укоренения",
    frost: "примерно до -30 °C",
    cost: "низкая-средняя",
    density: "5-7 шт./м²",
    winter: "семенные головки можно оставить до весны",
    companions: ["эхинацея", "шалфей", "котовник", "вейник Karl Foerster"],
    type: "flower-yellow",
    role: "солнечный цветущий ярус",
    note: "желтые ромашковые цветы для теплого акцента"
  },
  "стипа": {
    latin: "Stipa tenuissima / Nassella tenuissima",
    ru: "ковыль тончайший",
    sr: "stipa / ukrasna trava",
    height: "40-60 см",
    width: "40-50 см",
    bloom: "июнь-август",
    bloomMonths: ["июнь", "июль", "август"],
    light: "полное солнце",
    drought: "очень высокая",
    frost: "примерно до -18 °C, лучше в дренированной почве",
    cost: "средняя",
    density: "5-7 шт./м²",
    winter: "мягкая соломенная фактура, зависит от зимы",
    companions: ["лаванда", "перовския", "шалфей", "тысячелистник"],
    type: "grass",
    role: "мягкий нижний злак",
    note: "легкое движение и воздушность в стиле природных посадок"
  }
};

const zoneConceptImages = {
  flowerbed: "assets/concept-flowerbed-serbia.png",
  entrance: "assets/concept-entrance-serbia.png",
  path: "assets/concept-path-serbia.png",
  terrace: "assets/concept-terrace-serbia.png",
  containers: "assets/concept-containers-serbia.png",
  "rest-corner": "assets/concept-rest-corner-serbia.png",
  free: "assets/concept-free-serbia.png"
};

const plantVisuals = {
  "агава": { type: "succulent", role: "скульптурный акцент", note: "розетка жестких листьев" },
  "агапантус": { type: "flower-purple", role: "цветущий акцент", note: "шары синих соцветий" },
  "астильба": { type: "flower-soft", role: "цветущий средний ярус", note: "пушистые метелки" },
  "барвинок": { type: "groundcover", role: "низкий ярус", note: "стелющийся ковер" },
  "бруннера": { type: "leaf-silver", role: "низкий ярус", note: "серебристые листья" },
  "гейхера": { type: "leaf-burgundy", role: "средний ярус", note: "декоративная листва" },
  "гортензия": { type: "flower-ball", role: "акцентный кустарник", note: "крупные цветочные шапки" },
  "гортензия метельчатая": { type: "flower-panicle", role: "акцентный кустарник", note: "воздушные белые метелки" },
  "дерен": { type: "shrub", role: "акцентный кустарник", note: "плотный куст с яркими побегами" },
  "злаки": { type: "grass", role: "средний ярус", note: "мягкие травяные кочки" },
  "котовник": { type: "flower-purple", role: "средний ярус", note: "лавандовые облака цветения" },
  "лаванда": { type: "flower-purple", role: "средний ярус", note: "фиолетовые колоски" },
  "лапчатка": { type: "flower-yellow", role: "средний ярус", note: "низкий куст с желтыми цветами" },
  "мирт": { type: "shrub", role: "акцентный кустарник", note: "вечнозеленая фактура" },
  "мискантус": { type: "grass", role: "акцентная трава", note: "высокие воздушные метелки" },
  "можжевельник": { type: "conifer", role: "структурный акцент", note: "хвойная форма" },
  "овсяница": { type: "grass-blue", role: "низкий ярус", note: "голубоватые травяные кочки" },
  "папоротник": { type: "fern", role: "теневой ярус", note: "ажурные листья" },
  "питтоспорум": { type: "shrub", role: "акцентный кустарник", note: "плотная вечнозеленая форма" },
  "плющ": { type: "vine", role: "почвопокровное растение", note: "ползущие побеги" },
  "розмарин": { type: "herb", role: "ароматный средний ярус", note: "узкие вечнозеленые листья" },
  "рудбекия": { type: "flower-yellow", role: "цветущий средний ярус", note: "желтые ромашковые цветы" },
  "сантолина": { type: "silver-shrub", role: "низкий ярус", note: "серебристая подушка" },
  "спирея": { type: "flower-soft", role: "акцентный кустарник", note: "мягкое кустовое цветение" },
  "тимьян": { type: "groundcover", role: "низкий ароматный ярус", note: "стелющийся ковер" },
  "тысячелистник": { type: "flower-yellow", role: "средний ярус", note: "плоские желтые зонтики" },
  "хоста": { type: "leaf-large", role: "теневой средний ярус", note: "крупные листья" },
  "чистец": { type: "leaf-silver", role: "низкий серебристый ярус", note: "мягкие серебристые листья" },
  "шалфей": { type: "flower-purple", role: "средний ярус", note: "вертикальные цветочные свечи" },
  "перовския": { type: "flower-purple", role: "воздушный средний ярус", note: "серебристые побеги и фиолетовая дымка" },
  "эхинацея": { type: "flower-pink", role: "цветущий средний ярус", note: "ромашковые цветы" }
};

const compositionIdeas = {
  flowerbed: "Центральный акцентный кустарник, вокруг многолетники и почвопокровные растения.",
  entrance: "Симметричная композиция с декоративными кустарниками и сезонным цветением.",
  path: "Ритмичная посадка из повторяющихся растений для аккуратного визуального эффекта.",
  terrace: "Мягкая посадка рядом с террасой из ароматных трав, декоративных злаков и компактных кустарников.",
  containers: "Группа кашпо разной высоты: высокий акцент, ароматные многолетники и низкие растения по краю для завершенного вида.",
  "rest-corner": "Спокойная композиция из злаков, многолетников и ароматных растений для уютной атмосферы.",
  free: "Смешанная посадка с разными высотами растений, чтобы создать естественный садовый вид."
};

let currentResult = null;
let savedZones = [];

// Определяем диапазоны растений по площади зоны.
function getPlantCounts(area) {
  if (area <= 5) {
    return {
      accent: "1",
      middle: "3-5",
      low: "5-9",
      totalEstimate: 15
    };
  }

  if (area <= 10) {
    return {
      accent: "2-3",
      middle: "7-12",
      low: "12-20",
      totalEstimate: 35
    };
  }

  return {
    accent: "3-5",
    middle: "12-20",
    low: "20-40",
    totalEstimate: 65
  };
}

function getPriorityIndex(priorityList, plant) {
  const index = priorityList.indexOf(plant);
  return index === -1 ? 99 : index;
}

// Берем растения из демо-рецепта зоны, чтобы картинка, схема и список совпадали.
function getRecommendedPlants(climate, light, style, maintenance, zoneType) {
  const recipe = zonePlantRecipes[zoneType] || zonePlantRecipes.flowerbed;
  return [...recipe.accent, ...recipe.middle, ...recipe.low];
}

// Добавляем стилевой нюанс к базовой идее композиции.
function getCompositionIdea(zoneType, style, light, budget, maintenance) {
  const baseIdea = compositionIdeas[zoneType];
  return [
    baseIdea,
    styleProfiles[style].reference,
    lightProfiles[light].reference,
    maintenanceProfiles[maintenance].reference,
    budgetProfiles[budget].reference
  ].join(" ");
}

function formatArea(area) {
  return `${area.toFixed(area % 1 === 0 ? 0 : 1)} м²`;
}

function normalizePlace(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ё/g, "е")
    .trim();
}

function includesAny(source, variants) {
  return variants.some((variant) => source.includes(normalizePlace(variant)));
}

// Автоматически подбираем учебную климатическую зону внутри Сербии.
function detectClimate(country, city) {
  const normalizedCity = normalizePlace(city);

  const cityMatch = serbiaRegionRules.find((rule) => includesAny(normalizedCity, rule.cities));

  if (cityMatch) {
    return {
      climate: cityMatch.climate,
      note: cityMatch.microclimate,
      microclimateTitle: cityMatch.microclimateTitle,
      microclimate: cityMatch.microclimate
    };
  }

  return {
    climate: "temperate",
    note: "Умеренный континентальный сценарий: подходят универсальные устойчивые многолетники, кустарники и злаки.",
    microclimateTitle: "Центральная Сербия",
    microclimate: "Умеренный континентальный сценарий: подходят универсальные устойчивые многолетники, кустарники и злаки."
  };
}

function getFormData() {
  const data = new FormData(form);
  const length = Number(data.get("length"));
  const width = Number(data.get("width"));
  const country = data.get("country").trim();
  const city = data.get("city").trim();
  const climateData = detectClimate(country, city);

  return {
    country,
    city,
    climate: climateData.climate,
    climateNote: climateData.note,
    microclimateTitle: climateData.microclimateTitle,
    microclimate: climateData.microclimate,
    zoneType: data.get("zoneType"),
    length,
    width,
    light: data.get("light"),
    style: data.get("style"),
    maintenance: data.get("maintenance"),
    budget: data.get("budget")
  };
}

// Собираем полный объект результата, чтобы его можно было показать и сохранить.
function calculateZone(formData) {
  const area = formData.length * formData.width;
  const counts = getPlantCounts(area);
  const plants = getRecommendedPlants(formData.climate, formData.light, formData.style, formData.maintenance, formData.zoneType);
  const idea = getCompositionIdea(formData.zoneType, formData.style, formData.light, formData.budget, formData.maintenance);
  const budgetShopping = budgetProfiles[formData.budget].shopping;
  const maintenanceShopping = maintenanceProfiles[formData.maintenance].shopping;

  return {
    ...formData,
    area,
    counts,
    plants,
    idea,
    totalEstimate: counts.totalEstimate,
    shoppingList: [
      `акцентные растения: ${counts.accent}`,
      `средние растения: ${counts.middle}`,
      `низкие растения: ${counts.low}`,
      ...budgetShopping,
      maintenanceShopping,
      "садовая земля / компост"
    ]
  };
}

function getPlantVisual(plant) {
  return plantLibrary[plant] || plantVisuals[plant] || { type: "shrub", role: "растение для композиции", note: "садовая фактура" };
}

function getPlantLayers(zone) {
  const recipe = zonePlantRecipes[zone.zoneType];

  if (recipe) {
    return recipe;
  }

  const middlePlants = zone.plants.length > 3 ? zone.plants.slice(1, 3) : zone.plants.slice(1, 2);
  const lowPlants = zone.plants.length > 3 ? zone.plants.slice(3) : zone.plants.slice(2);

  return {
    accent: [zone.plants[0]],
    middle: middlePlants.length ? middlePlants : [zone.plants[0]],
    low: lowPlants.length ? lowPlants : [zone.plants[zone.plants.length - 1]]
  };
}

function formatPlantNames(plants) {
  return plants
    .filter(Boolean)
    .map((plant) => plantLibrary[plant]?.ru || plant)
    .join(", ");
}

function getMatrixProfile(zone) {
  const layers = getPlantLayers(zone);

  return {
    style: styleProfiles[zone.style],
    light: lightProfiles[zone.light],
    budget: budgetProfiles[zone.budget],
    maintenance: maintenanceProfiles[zone.maintenance],
    layers,
    title: `${styleLabels[zone.style]} образ · ${zoneTypeLabels[zone.zoneType]}`,
    description: [
      zoneReadingProfiles[zone.zoneType],
      styleProfiles[zone.style].scheme,
      `Вариант матрицы: ${lightProfiles[zone.light].tag}, бюджет ${budgetLabels[zone.budget]}, ${maintenanceLabels[zone.maintenance]}.`
    ].join(" "),
    labels: [
      { type: "accent", title: "Акцент", text: formatPlantNames(layers.accent) },
      { type: "middle", title: "Средний ярус", text: formatPlantNames(layers.middle) },
      { type: "low", title: "Нижний край", text: formatPlantNames(layers.low) },
      { type: "material", title: "Материал", text: budgetProfiles[zone.budget].material }
    ]
  };
}

function parsePlantRange(rangeText) {
  const numbers = rangeText.match(/\d+/g).map(Number);

  if (numbers.length === 1) {
    return { min: numbers[0], max: numbers[0] };
  }

  return { min: numbers[0], max: numbers[1] };
}

function splitPlantRange(rangeText, parts, index) {
  const range = parsePlantRange(rangeText);
  const minValue = Math.floor(range.min / parts) + (index < range.min % parts ? 1 : 0);
  const maxValue = Math.floor(range.max / parts) + (index < range.max % parts ? 1 : 0);

  if (minValue === maxValue) {
    return `${minValue} шт.`;
  }

  return `${minValue}-${maxValue} шт.`;
}

function createPlantPlan(zone, matrix) {
  const layerGroups = [
    { key: "accent", title: "Акцент", plants: matrix.layers.accent, range: zone.counts.accent },
    { key: "middle", title: "Средний ярус", plants: matrix.layers.middle, range: zone.counts.middle },
    { key: "low", title: "Нижний край", plants: matrix.layers.low, range: zone.counts.low }
  ];
  let number = 1;

  return layerGroups.flatMap((group) => {
    return group.plants.map((plant, index) => {
      const visual = getPlantVisual(plant);

      return {
        number: number++,
        plant,
        layer: group.key,
        layerTitle: group.title,
        quantity: splitPlantRange(group.range, group.plants.length, index),
        potSize: potSizeLabels[zone.budget][group.key],
        role: visual.role,
        note: visual.note,
        type: visual.type
      };
    });
  });
}

const referenceLabelPositions = {
  flowerbed: [{ x: 10, y: 46 }, { x: 52, y: 30 }, { x: 68, y: 48 }, { x: 12, y: 72 }, { x: 54, y: 72 }],
  entrance: [{ x: 11, y: 42 }, { x: 66, y: 42 }, { x: 44, y: 58 }, { x: 15, y: 72 }, { x: 64, y: 72 }],
  path: [{ x: 18, y: 24 }, { x: 66, y: 34 }, { x: 18, y: 60 }, { x: 62, y: 68 }, { x: 38, y: 78 }],
  terrace: [{ x: 68, y: 34 }, { x: 48, y: 44 }, { x: 72, y: 62 }, { x: 42, y: 72 }, { x: 16, y: 74 }],
  containers: [{ x: 20, y: 40 }, { x: 48, y: 42 }, { x: 66, y: 56 }, { x: 32, y: 72 }, { x: 68, y: 72 }],
  "rest-corner": [{ x: 18, y: 30 }, { x: 68, y: 34 }, { x: 46, y: 50 }, { x: 22, y: 72 }, { x: 62, y: 72 }],
  free: [{ x: 44, y: 34 }, { x: 66, y: 44 }, { x: 28, y: 50 }, { x: 22, y: 72 }, { x: 58, y: 72 }]
};

const schemeFeatures = {
  flowerbed: [
    { className: "scheme-feature-hardscape", x: 0, y: 0, w: 100, h: 25, r: "0" },
    { className: "scheme-feature-bed", x: 8, y: 30, w: 84, h: 58, r: "46% 52% 38% 42%" }
  ],
  entrance: [
    { className: "scheme-feature-hardscape", x: 42, y: 8, w: 16, h: 80, r: "12px" },
    { className: "scheme-feature-bed", x: 7, y: 26, w: 31, h: 58, r: "34% 48% 42% 34%" },
    { className: "scheme-feature-bed", x: 62, y: 26, w: 31, h: 58, r: "48% 34% 34% 42%" }
  ],
  path: [
    { className: "scheme-feature-hardscape", x: 41, y: -5, w: 18, h: 110, r: "999px", rot: "-6deg" },
    { className: "scheme-feature-bed", x: 9, y: 7, w: 28, h: 86, r: "42% 36% 48% 34%" },
    { className: "scheme-feature-bed", x: 63, y: 7, w: 28, h: 86, r: "36% 42% 34% 48%" }
  ],
  terrace: [
    { className: "scheme-feature-hardscape", x: 4, y: 6, w: 44, h: 46, r: "10px" },
    { className: "scheme-feature-bed", x: 42, y: 22, w: 51, h: 61, r: "48% 35% 40% 54%" }
  ],
  containers: [
    { className: "scheme-feature-hardscape", x: 5, y: 8, w: 90, h: 78, r: "12px" },
    { className: "scheme-feature-pot", x: 19, y: 34, w: 18, h: 28, r: "48%" },
    { className: "scheme-feature-pot", x: 44, y: 40, w: 18, h: 24, r: "46%" },
    { className: "scheme-feature-pot", x: 64, y: 30, w: 22, h: 32, r: "48%" },
    { className: "scheme-feature-pot", x: 34, y: 63, w: 17, h: 18, r: "46%" },
    { className: "scheme-feature-pot", x: 70, y: 63, w: 18, h: 18, r: "46%" }
  ],
  "rest-corner": [
    { className: "scheme-feature-bed", x: 8, y: 16, w: 84, h: 64, r: "42% 50% 38% 46%" },
    { className: "scheme-feature-hardscape", x: 36, y: 42, w: 30, h: 16, r: "10px" }
  ],
  free: [
    { className: "scheme-feature-bed", x: 10, y: 20, w: 80, h: 61, r: "50% 44% 48% 42%" }
  ]
};

const schemeDotSlots = {
  flowerbed: {
    accent: [{ x: 18, y: 44, s: 62 }, { x: 25, y: 48, s: 58 }],
    middle: [{ x: 44, y: 43, s: 50 }, { x: 62, y: 47, s: 50 }, { x: 76, y: 52, s: 46 }],
    low: [{ x: 23, y: 70, s: 39 }, { x: 39, y: 72, s: 39 }, { x: 56, y: 70, s: 39 }, { x: 72, y: 66, s: 39 }]
  },
  entrance: {
    accent: [{ x: 24, y: 42, s: 56 }, { x: 76, y: 42, s: 56 }],
    middle: [{ x: 32, y: 58, s: 46 }, { x: 68, y: 58, s: 46 }, { x: 50, y: 50, s: 44 }],
    low: [{ x: 22, y: 72, s: 37 }, { x: 37, y: 75, s: 37 }, { x: 63, y: 75, s: 37 }, { x: 78, y: 72, s: 37 }]
  },
  path: {
    accent: [{ x: 33, y: 20, s: 48 }, { x: 66, y: 42, s: 48 }, { x: 35, y: 65, s: 48 }],
    middle: [{ x: 24, y: 38, s: 42 }, { x: 76, y: 58, s: 42 }, { x: 25, y: 80, s: 42 }, { x: 75, y: 24, s: 42 }],
    low: [{ x: 18, y: 24, s: 35 }, { x: 82, y: 36, s: 35 }, { x: 18, y: 56, s: 35 }, { x: 82, y: 76, s: 35 }, { x: 50, y: 86, s: 35 }]
  },
  terrace: {
    accent: [{ x: 76, y: 34, s: 58 }, { x: 68, y: 48, s: 52 }],
    middle: [{ x: 56, y: 36, s: 45 }, { x: 82, y: 56, s: 45 }, { x: 62, y: 68, s: 45 }],
    low: [{ x: 45, y: 52, s: 36 }, { x: 72, y: 72, s: 36 }, { x: 88, y: 42, s: 36 }, { x: 55, y: 78, s: 36 }]
  },
  containers: {
    accent: [{ x: 28, y: 45, s: 42 }],
    middle: [{ x: 50, y: 52, s: 38 }, { x: 74, y: 44, s: 38 }],
    low: [{ x: 41, y: 72, s: 32 }, { x: 76, y: 72, s: 32 }]
  },
  "rest-corner": {
    accent: [{ x: 24, y: 30, s: 55 }, { x: 78, y: 32, s: 55 }],
    middle: [{ x: 36, y: 48, s: 44 }, { x: 64, y: 48, s: 44 }, { x: 52, y: 36, s: 44 }],
    low: [{ x: 25, y: 69, s: 36 }, { x: 44, y: 72, s: 36 }, { x: 62, y: 70, s: 36 }, { x: 80, y: 66, s: 36 }]
  },
  free: {
    accent: [{ x: 46, y: 36, s: 58 }, { x: 58, y: 43, s: 52 }],
    middle: [{ x: 28, y: 45, s: 45 }, { x: 68, y: 50, s: 45 }, { x: 48, y: 58, s: 45 }],
    low: [{ x: 22, y: 68, s: 36 }, { x: 40, y: 72, s: 36 }, { x: 58, y: 72, s: 36 }, { x: 76, y: 68, s: 36 }, { x: 34, y: 60, s: 34 }]
  }
};

function renderSchemeFeatures(board, zoneType) {
  const features = schemeFeatures[zoneType] || schemeFeatures.free;

  features.forEach((feature) => {
    const item = document.createElement("span");
    item.className = `scheme-feature ${feature.className}`;
    item.style.setProperty("--x", `${feature.x}%`);
    item.style.setProperty("--y", `${feature.y}%`);
    item.style.setProperty("--w", `${feature.w}%`);
    item.style.setProperty("--h", `${feature.h}%`);
    item.style.setProperty("--r", feature.r);
    item.style.setProperty("--rot", feature.rot || "0deg");
    board.append(item);
  });
}

function getSchemeDots(zoneType, planItems) {
  const slots = schemeDotSlots[zoneType] || schemeDotSlots.free;
  const slotIndexes = { accent: 0, middle: 0, low: 0 };
  const maxRepeats = { accent: 2, middle: 2, low: 2 };
  const layerItemCounts = planItems.reduce((counts, item) => {
    counts[item.layer] += 1;
    return counts;
  }, { accent: 0, middle: 0, low: 0 });

  return planItems.flatMap((item) => {
    const itemSlots = [];
    const availableSlots = slots[item.layer].length;
    const layerCount = Math.max(layerItemCounts[item.layer], 1);
    const repeatCount = Math.max(1, Math.min(maxRepeats[item.layer], Math.floor(availableSlots / layerCount)));

    for (let index = 0; index < repeatCount; index += 1) {
      const slot = slots[item.layer][slotIndexes[item.layer] % slots[item.layer].length];
      slotIndexes[item.layer] += 1;
      itemSlots.push({ ...slot, number: item.number, layer: item.layer });
    }

    return itemSlots;
  });
}

function renderReferenceLabels(zone, plantPlan) {
  referenceLabels.innerHTML = "";
  referenceLabels.className = "reference-labels";
  const positions = referenceLabelPositions[zone.zoneType] || referenceLabelPositions.free;

  plantPlan.slice(0, 5).forEach((plant, index) => {
    const visual = getPlantVisual(plant.plant);
    const position = positions[index] || positions[positions.length - 1];
    const item = document.createElement("span");
    item.className = "ref-label ref-plant";
    item.style.setProperty("--x", `${position.x}%`);
    item.style.setProperty("--y", `${position.y}%`);
    item.innerHTML = `<strong>${plant.number}. ${plant.layerTitle}</strong>${visual.ru || plant.plant}`;
    referenceLabels.append(item);
  });
}

function renderResult(zone) {
  const matrix = getMatrixProfile(zone);
  const plantPlan = createPlantPlan(zone, matrix);

  document.querySelector("#result-area").textContent = formatArea(zone.area);
  document.querySelector("#result-location").textContent = `${zone.country}, ${zone.city}`;
  document.querySelector("#result-climate").textContent = climateLabels[zone.climate];
  document.querySelector("#microclimate-note").textContent = `${zone.microclimateTitle}: ${zone.microclimate}`;
  document.querySelector("#accent-count").textContent = zone.counts.accent;
  document.querySelector("#middle-count").textContent = zone.counts.middle;
  document.querySelector("#low-count").textContent = zone.counts.low;
  document.querySelector("#recommended-plants").textContent = `${formatPlantNames(zone.plants)} (${lightLabels[zone.light]})`;
  document.querySelector("#composition-idea").textContent = zone.idea;
  document.querySelector("#concept-image").src = zoneConceptImages[zone.zoneType];
  document.querySelector("#concept-image").alt = `Визуальный референс: ${zoneTypeLabels[zone.zoneType]}, ${styleLabels[zone.style]} образ`;
  document.querySelector("#preview-title").textContent = matrix.title;
  document.querySelector("#preview-plants").textContent = matrix.description;
  compositionPreview.className = `composition-preview ${matrix.style.className} light-${zone.light} budget-${zone.budget} care-${zone.maintenance}`;
  renderReferenceLabels(zone, plantPlan);
  renderPlantGuide(zone, matrix, plantPlan);
  renderPlantShoppingList(zone, matrix, plantPlan);

  const shoppingList = document.querySelector("#shopping-list");
  shoppingList.innerHTML = "";
  zone.shoppingList.slice(3).forEach((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    shoppingList.append(listItem);
  });

  waitingResult.classList.add("hidden");
  result.classList.remove("hidden");
}

function renderPlantShoppingList(zone, matrix, plantPlan) {
  const plantShoppingList = document.querySelector("#plant-shopping-list");
  plantShoppingList.innerHTML = "";

  plantPlan.forEach((item) => {
    const info = getPlantVisual(item.plant);
    const card = document.createElement("article");
    card.className = "plant-buy-card";
    card.innerHTML = `
      <span class="plant-buy-visual">
        <span class="plant-number">${item.number}</span>
        <span class="plant-thumb plant-thumb-${item.type}" aria-hidden="true"></span>
      </span>
      <div>
        <strong>${info.ru || item.plant}</strong>
        <span>${info.latin || item.plant} · ${info.sr || "название в питомнике уточнить"}</span>
        <p>${item.quantity} · ${item.potSize} · ${item.layerTitle}. Как выглядит: ${item.note}. На схеме отмечено номером ${item.number}.</p>
      </div>
    `;
    plantShoppingList.append(card);
  });

  const materialCard = document.createElement("article");
  materialCard.className = "plant-buy-card";
  materialCard.innerHTML = `
    <span class="plant-buy-visual">
      <span class="plant-number">M</span>
      <span class="plant-thumb plant-thumb-material" aria-hidden="true"></span>
    </span>
    <div>
      <strong>${matrix.budget.material}</strong>
      <span>${budgetLabels[zone.budget]} бюджет</span>
      <p>${matrix.maintenance.shopping}</p>
    </div>
  `;
  plantShoppingList.append(materialCard);
}

function renderPlantGuide(zone, matrix, plantPlan) {
  const plantMap = document.querySelector("#plant-map");
  plantMap.innerHTML = "";
  plantMap.className = "plant-map";

  const board = document.createElement("div");
  board.className = `scheme-board scheme-${zone.zoneType}`;
  board.innerHTML = `
    <span class="scheme-bed-label">${zoneTypeLabels[zone.zoneType]}</span>
    <span class="scheme-material">${matrix.budget.material}</span>
  `;
  renderSchemeFeatures(board, zone.zoneType);

  getSchemeDots(zone.zoneType, plantPlan).forEach((dot) => {
    const marker = document.createElement("span");
    marker.className = `scheme-dot scheme-dot-${dot.layer}`;
    marker.style.setProperty("--x", `${dot.x}%`);
    marker.style.setProperty("--y", `${dot.y}%`);
    marker.style.setProperty("--s", `${dot.s}px`);
    marker.textContent = dot.number;
    board.append(marker);
  });

  const legend = document.createElement("div");
  legend.className = "scheme-legend";

  plantPlan.forEach((item) => {
    const info = getPlantVisual(item.plant);
    const card = document.createElement("article");
    card.className = "scheme-legend-item";
    card.innerHTML = `
      <span class="plant-number">${item.number}</span>
      <div>
        <strong>${info.ru || item.plant}</strong>
        <p>${item.quantity} · ${item.potSize} · ${item.layerTitle}. ${item.note}.</p>
      </div>
    `;
    legend.append(card);
  });

  plantMap.append(board, legend);
}

// Перерисовываем список сохраненных зон и суммарные показатели.
function renderSavedZones() {
  zonesList.innerHTML = "";

  if (savedZones.length === 0) {
    zonesList.innerHTML = '<p class="empty-list">Пока нет сохраненных зон.</p>';
    totalAreaElement.textContent = "0 м²";
    totalPlantsElement.textContent = "0";
    return;
  }

  let totalArea = 0;
  let totalPlants = 0;

  savedZones.forEach((zone) => {
    totalArea += zone.area;
    totalPlants += zone.totalEstimate;

    const item = document.createElement("article");
    item.className = "saved-zone-item";

    const content = document.createElement("div");
    const title = document.createElement("h4");
    const location = document.createElement("p");
    const climate = document.createElement("p");
    const count = document.createElement("span");

    title.textContent = zoneTypeLabels[zone.zoneType];
    location.textContent = `${formatArea(zone.area)} · ${zone.country}, ${zone.city}`;
    climate.textContent = climateLabels[zone.climate];
    count.className = "saved-zone-count";
    count.textContent = `${zone.totalEstimate} растений`;

    content.append(title, location, climate);
    item.append(content, count);

    zonesList.append(item);
  });

  totalAreaElement.textContent = formatArea(totalArea);
  totalPlantsElement.textContent = totalPlants;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const formData = getFormData();

  if (formData.length <= 0 || formData.width <= 0) {
    alert("Введите длину и ширину больше 0.");
    return;
  }

  currentResult = calculateZone(formData);
  renderResult(currentResult);
});

saveZoneButton.addEventListener("click", () => {
  if (!currentResult) {
    return;
  }

  savedZones = [...savedZones, currentResult];
  renderSavedZones();
});

printListButton.addEventListener("click", () => {
  window.print();
});

function setScenarioSelection(selectedZone) {
  zoneTypeSelect.value = selectedZone;
  selectedZoneElement.textContent = zoneTypeLabels[selectedZone];

  scenarioCards.forEach((item) => {
    const isSelected = item.dataset.zone === selectedZone;
    item.classList.toggle("is-selected", isSelected);
    item.setAttribute("aria-pressed", String(isSelected));
  });
}

function setStyleSelection(selectedStyle) {
  styleInput.value = selectedStyle;
  selectedStyleElement.textContent = styleLabels[selectedStyle];

  styleOptions.forEach((item) => {
    const isSelected = item.dataset.style === selectedStyle;
    item.classList.toggle("is-selected", isSelected);
    item.setAttribute("aria-pressed", String(isSelected));
  });
}

function setRegionSelection(selectedCity) {
  cityInput.value = selectedCity;
  selectedRegionElement.textContent = selectedCity;

  regionOptions.forEach((item) => {
    const isSelected = item.dataset.city === selectedCity;
    item.classList.toggle("is-selected", isSelected);
    item.setAttribute("aria-pressed", String(isSelected));
  });
}

function setIconChoice(targetName, selectedValue) {
  const targetInput = document.querySelector(`#${targetName}`);
  targetInput.value = selectedValue;

  choiceOptions.forEach((item) => {
    if (item.dataset.target !== targetName) {
      return;
    }

    const isSelected = item.dataset.value === selectedValue;
    item.classList.toggle("is-selected", isSelected);
    item.setAttribute("aria-pressed", String(isSelected));
  });
}

scenarioCards.forEach((card) => {
  card.addEventListener("click", () => {
    const selectedZone = card.dataset.zone;
    setScenarioSelection(selectedZone);

    stylePanel.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

regionOptions.forEach((card) => {
  card.addEventListener("click", () => {
    setRegionSelection(card.dataset.city);
  });
});

styleOptions.forEach((card) => {
  card.addEventListener("click", () => {
    setStyleSelection(card.dataset.style);

    calculatorSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

choiceOptions.forEach((card) => {
  card.addEventListener("click", () => {
    setIconChoice(card.dataset.target, card.dataset.value);
  });
});

setScenarioSelection(zoneTypeSelect.value);
setStyleSelection(styleInput.value);
setRegionSelection(cityInput.value);
setIconChoice("light", document.querySelector("#light").value);
setIconChoice("maintenance", document.querySelector("#maintenance").value);
setIconChoice("budget", document.querySelector("#budget").value);

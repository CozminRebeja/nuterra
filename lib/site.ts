export const LANGS = ["ro", "ru", "en"] as const
export type Lang = (typeof LANGS)[number]

export const LANG_LABEL: Record<Lang, string> = { ro: "RO", ru: "RU", en: "EN" }

type Product = {
  name: string
  body: string
  image: string
  alt: string
}

type Dict = {
  langName: string
  hero: { eyebrow: string; title: [string, string] }
  statement: string
  productsHeading: string
  products: [Product, Product, Product]
  aboutHeading: string
  about: [string, string, string]
  aboutAlt: string
  contact: string
  address: string
  rights: string
  metaTitle: string
  metaDescription: string
}

/** Product photography is the same in every language; only the words change. */
const IMG = [
  "/img/nuca-chandler.webp",
  "/img/nuca-pescianski.webp",
  "/img/piersica-plata.webp",
] as const

/** Romanian is the Figma copy, transcribed verbatim. */
const ro: Dict = {
  langName: "Limba",
  hero: {
    eyebrow: "Localizat pe teritoriul Republicii Moldova",
    title: ["Peste 200 de hectare", "de teren fertil"],
  },
  statement:
    "Nuterra Group lucrează 200 de acri în Moldova. Cultivăm nuci și piersici plate două culturi care cer lucruri complet diferite de la noi. Nucul cere ani. Piersica plată cere să fii acolo în ziua potrivită. Ne-am construit ferma în jurul acestei diferențe.",
  productsHeading: "Produse",
  products: [
    {
      name: "Nucă Chandler",
      body: "Soiul după care se măsoară restul lumii. Miez deschis, înfrunzire târzie.",
      image: IMG[0],
      alt: "Nucă Chandler în coajă verde, pe ramură",
    },
    {
      name: "Nucă Pescianski",
      body: "Soi ales deliberat. trimiteți-mi motivul, îl scriu corect.",
      image: IMG[1],
      alt: "Nucă Pescianski coaptă, cu coaja crăpată",
    },
    {
      name: "Piersică plată",
      body: "Mai dulce și mai puțin acidă decât cea rotundă. Culeasă manual, la copt.",
      image: IMG[2],
      alt: "Piersici plate coapte pe ramură",
    },
  ],
  aboutHeading: "Despre Noi",
  about: [
    "Principalele activități Nuterra Group sunt grădinile industriale și cultura de nuc.",
    "Compania este specializată în cultivarea piersicilor, prunelor, migdalelor, nucilor, merelor și a strugurilor.",
    "La fondarea sa, activele companiei au devenit mai mult de 200 de hectare de teren fertil, aflat în Moldova.",
  ],
  aboutAlt: "Vedere aeriană a utilajelor la lucru pe terenurile Nuterra Group",
  contact: "Contactează-ne",
  address: "str. Mateevici 31, Chisinau, Moldova",
  rights: "© 2012 NuterraGroup",
  metaTitle: "Nuterra Group — Peste 200 de hectare de teren fertil",
  metaDescription:
    "Nuterra Group lucrează 200 de acri în Moldova. Cultivăm nuci și piersici plate — două culturi care cer lucruri complet diferite de la noi.",
}

const ru: Dict = {
  langName: "Язык",
  hero: {
    eyebrow: "Расположено на территории Республики Молдова",
    title: ["Более 200 гектаров", "плодородной земли"],
  },
  statement:
    "Nuterra Group обрабатывает 200 акров в Молдове. Мы выращиваем орех и инжирный персик — две культуры, которые требуют от нас совершенно разного. Ореху нужны годы. Инжирному персику нужно, чтобы вы оказались рядом в нужный день. Мы построили хозяйство вокруг этой разницы.",
  productsHeading: "Продукция",
  products: [
    {
      name: "Орех Чандлер",
      body: "Сорт, по которому меряют весь остальной мир. Светлое ядро, позднее распускание.",
      image: IMG[0],
      alt: "Орех Чандлер в зелёной кожуре, на ветке",
    },
    {
      name: "Орех Песчанский",
      body: "Сорт выбран осознанно. пришлите мне причину, я напишу её правильно.",
      image: IMG[1],
      alt: "Спелый орех Песчанский с раскрывшейся кожурой",
    },
    {
      name: "Инжирный персик",
      body: "Слаще и менее кислый, чем круглый. Собирается вручную, в спелости.",
      image: IMG[2],
      alt: "Спелые инжирные персики на ветке",
    },
  ],
  aboutHeading: "О нас",
  about: [
    "Основные направления деятельности Nuterra Group — промышленные сады и культура ореха.",
    "Компания специализируется на выращивании персиков, слив, миндаля, орехов, яблок и винограда.",
    "При основании активами компании стали более 200 гектаров плодородной земли в Молдове.",
  ],
  aboutAlt: "Вид с воздуха на технику в работе на полях Nuterra Group",
  contact: "Свяжитесь с нами",
  address: "ул. Матеевич 31, Кишинёв, Молдова",
  rights: "© 2012 NuterraGroup",
  metaTitle: "Nuterra Group — Более 200 гектаров плодородной земли",
  metaDescription:
    "Nuterra Group обрабатывает 200 акров в Молдове. Мы выращиваем орех и инжирный персик — две культуры, которые требуют совершенно разного.",
}

const en: Dict = {
  langName: "Language",
  hero: {
    eyebrow: "Located in the Republic of Moldova",
    title: ["Over 200 hectares", "of fertile land"],
  },
  statement:
    "Nuterra Group works 200 acres in Moldova. We grow walnuts and flat peaches two crops that ask completely different things of us. The walnut asks for years. The flat peach asks you to be there on the right day. We built the farm around that difference.",
  productsHeading: "Products",
  products: [
    {
      name: "Chandler Walnut",
      body: "The variety the rest of the world is measured against. Light kernel, late leafing.",
      image: IMG[0],
      alt: "Chandler walnut in its green husk, on the branch",
    },
    {
      name: "Pescianski Walnut",
      body: "Chosen deliberately. send me the reason and I'll write it properly.",
      image: IMG[1],
      alt: "A ripe Pescianski walnut, husk split open",
    },
    {
      name: "Flat peach",
      body: "Sweeter and less acidic than the round kind. Hand-picked, at ripeness.",
      image: IMG[2],
      alt: "Ripe flat peaches on the branch",
    },
  ],
  aboutHeading: "About Us",
  about: [
    "Nuterra Group's main activities are industrial orchards and walnut cultivation.",
    "The company specialises in growing peaches, plums, almonds, walnuts, apples and grapes.",
    "At its founding, the company's assets became more than 200 hectares of fertile land in Moldova.",
  ],
  aboutAlt: "Aerial view of machinery working Nuterra Group's fields",
  contact: "Contact us",
  address: "31 Mateevici St, Chisinau, Moldova",
  rights: "© 2012 NuterraGroup",
  metaTitle: "Nuterra Group — Over 200 hectares of fertile land",
  metaDescription:
    "Nuterra Group works 200 acres in Moldova. We grow walnuts and flat peaches — two crops that ask completely different things of us.",
}

export const CONTENT: Record<Lang, Dict> = { ro, ru, en }

export const EMAIL = "office@nuterra.md"

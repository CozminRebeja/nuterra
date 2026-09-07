export const LANGS = ["ro", "ru", "en"] as const
export type Lang = (typeof LANGS)[number]

export const LANG_LABEL: Record<Lang, string> = { ro: "RO", ru: "RU", en: "EN" }

type Product = { name: string; body: string; image: string; alt: string }
type Stat = { value: string; unit?: string; label: string }
/** One contact column: a role, a person, a phone and a mailbox. */
type Contact = { role: string; name: string; phone: string; email: string }

type Dict = {
  langName: string
  hero: { badge: string; title: [string, string]; body: string }
  stats: [Stat, Stat, Stat, Stat]
  statementHeading: string
  statement: string
  statementMore: string
  productsHeading: string
  products: [Product, Product, Product]
  aboutHeading: string
  about: [string, string]
  aboutAlt: string
  galleryHeading: string
  galleryAlt: string
  contactsHeading: string
  mapAlt: string
  officeRole: string
  address: string
  contacts: [Contact, Contact]
  cta: string
  outro: { title: [string, string]; body: string }
  idno: string
  footAddress: string
  rights: string
  privacy: string
  terms: string
  metaTitle: string
  metaDescription: string
}

/** Photography is the same in every language; only the words change. */
const IMG = [
  "/img/nuca-chandler.webp",
  "/img/nuca-pescianski.webp",
  "/img/piersica-plata.webp",
] as const

const PHONE_OFFICE = "+373 68 11 13 13"
const PHONE_DIRECTOR = "+373 76 72 77 77"

/** Romanian is the Figma copy, transcribed from the file. */
const ro: Dict = {
  langName: "Limba",
  hero: {
    badge: "Localizat in sud-vestul Republicii Moldova",
    title: ["Peste 100 de hectare.", "Trei culturi. Un singur standard."],
    body: "Nuterra Group este un grup de companii cu activitate agro-industrială din 2012.",
  },
  stats: [
    { value: "3", label: "culturi" },
    { value: "100+", label: "hectare de livadă" },
    { value: "67", unit: "tone", label: "volum anual" },
    { value: "69", label: "angajați în toată țara" },
  ],
  statementHeading: "Specializare, nu asortiment",
  statement:
    "Nuterra Group prelucrează pământ moldovenesc din 2012. Plantăm, recoltăm și ambalăm trei culturi — nucă Chandler, nucă Pescianski și piersică plată — pentru că, și dacă comandă un palet, și dacă comandă patruzeci, clientul trebuie să deschidă aceeași cutie.",
  statementMore:
    "Livezile sunt plantate după scheme moderne și funcționează pe irigare prin picurare. Tot ce recoltăm trece prin liniile noastre de sortare, calibrare și ambalare înainte să părăsească țara. Nimic nu este dat în subantrepriză, deci nimic nu se pierde între pom și palet.",
  productsHeading: "Produse",
  products: [
    {
      name: "Nucă Chandler",
      body: "Etalonul pieței internaționale. Miez deschis la culoare și uniform, coajă subțire care se sparge curat.",
      image: IMG[0],
      alt: "Nucă Chandler în coajă verde, pe ramură",
    },
    {
      name: "Nucă Pescianski",
      body: "Soi regional cu coajă foarte subțire și randament ridicat de miez. Gust mai dulce decât al soiurilor internaționale.",
      image: IMG[1],
      alt: "Nucă Pescianski coaptă, cu coaja crăpată",
    },
    {
      name: "Piersică plată",
      body: "Aciditate mică, zahăr mult, sâmbure mic. Sezon scurt, manipulare atentă, raft premium.",
      image: IMG[2],
      alt: "Piersici plate coapte pe ramură",
    },
  ],
  aboutHeading: "Despre Noi",
  about: [
    "Livezile, recolta și capacitățile de procesare sunt ale noastre. Asta contează mai mult decât pare. Când sortarea, calibrarea și ambalarea stau în aceeași companie care a tăiat pomii, o problemă de calitate se depistează într-o după-amiază, nu într-un sezon.",
    "Procesatori de miez, importatori de retail, angrosiști și producători de cofetărie — în principal din UE, Turcia și Orientul Mijlociu. Lucrăm la fel de bine pe contracte anuale repetate și pe containere singulare.",
  ],
  aboutAlt: "Culegători la lucru în livada de piersici",
  galleryHeading: "Galerie",
  galleryAlt: "Livezile și recolta Nuterra Group",
  contactsHeading: "Contacte",
  mapAlt: "Harta sediului Nuterra Group, Cărpineni, Hîncești",
  officeRole: "Oficiu",
  address: "str. Ştefan-Vodă 127, Hîncești, Cărpineni",
  contacts: [
    {
      role: "Administrator",
      name: "Administrator Nume",
      phone: PHONE_OFFICE,
      email: "administrator@nuterra.com",
    },
    {
      role: "Director Executiv",
      name: "Director Executiv Nume",
      phone: PHONE_DIRECTOR,
      email: "director@nuterra.com",
    },
  ],
  cta: "Contactează-ne",
  outro: {
    title: ["Spuneți-ne ce", "vă trebuie și când."],
    body: "Trimiteți cultura, categoria, volumul și fereastra de livrare. Revenim cu preț, termen și mostră.",
  },
  idno: "IDNO 1015600034563",
  footAddress: "str. Ştefan-Vodă 127, Hîncești, Cărpineni, MD-3420",
  rights: "2026 © S.R.L. Nuterra",
  privacy: "Confidențialitate",
  terms: "Termeni și condiții",
  metaTitle: "Nuterra Group — Trei culturi. Un singur standard.",
  metaDescription:
    "Peste 100 de hectare de livadă în sud-vestul Republicii Moldova. Nucă Chandler, nucă Pescianski și piersică plată, sortate și ambalate în casă.",
}

const ru: Dict = {
  langName: "Язык",
  hero: {
    badge: "Юго-запад Республики Молдова",
    title: ["Более 100 гектаров.", "Три культуры. Один стандарт."],
    body: "Nuterra Group — группа компаний, работающая в агропромышленной сфере с 2012 года.",
  },
  stats: [
    { value: "3", label: "культуры" },
    { value: "100+", label: "гектаров сада" },
    { value: "67", unit: "тонн", label: "годовой объём" },
    { value: "69", label: "сотрудников по стране" },
  ],
  statementHeading: "Специализация, а не ассортимент",
  statement:
    "Nuterra Group обрабатывает молдавскую землю с 2012 года. Мы сажаем, убираем и упаковываем три культуры — орех Чандлер, орех Песчанский и инжирный персик — потому что и на одном паллете, и на сорока клиент должен открыть одну и ту же коробку.",
  statementMore:
    "Сады заложены по современным схемам и работают на капельном орошении. Всё собранное проходит через наши линии сортировки, калибровки и упаковки, прежде чем покинуть страну. Ничего не отдаётся на подряд, поэтому ничего не теряется между деревом и паллетой.",
  productsHeading: "Продукция",
  products: [
    {
      name: "Орех Чандлер",
      body: "Эталон международного рынка. Светлое и однородное ядро, тонкая скорлупа, которая колется чисто.",
      image: IMG[0],
      alt: "Орех Чандлер в зелёной кожуре, на ветке",
    },
    {
      name: "Орех Песчанский",
      body: "Региональный сорт с очень тонкой скорлупой и высоким выходом ядра. Слаще международных сортов.",
      image: IMG[1],
      alt: "Спелый орех Песчанский с раскрывшейся кожурой",
    },
    {
      name: "Инжирный персик",
      body: "Низкая кислотность, много сахара, маленькая косточка. Короткий сезон, бережная обработка, премиальная полка.",
      image: IMG[2],
      alt: "Спелые инжирные персики на ветке",
    },
  ],
  aboutHeading: "О нас",
  about: [
    "Сады, урожай и мощности переработки — наши. Это значит больше, чем кажется. Когда сортировка, калибровка и упаковка находятся в той же компании, что сажала деревья, проблема качества обнаруживается за полдня, а не за сезон.",
    "Переработчики ядра, розничные импортёры, оптовики и кондитерские производства — в основном из ЕС, Турции и Ближнего Востока. Мы одинаково хорошо работаем и по годовым контрактам, и по разовым контейнерам.",
  ],
  aboutAlt: "Сборщики за работой в персиковом саду",
  galleryHeading: "Галерея",
  galleryAlt: "Сады и урожай Nuterra Group",
  contactsHeading: "Контакты",
  mapAlt: "Карта офиса Nuterra Group, Кэрпинень, Хынчешть",
  officeRole: "Офис",
  address: "ул. Штефан-Водэ 127, Хынчешть, Кэрпинень",
  contacts: [
    {
      role: "Администратор",
      name: "Имя администратора",
      phone: PHONE_OFFICE,
      email: "administrator@nuterra.com",
    },
    {
      role: "Исполнительный директор",
      name: "Имя директора",
      phone: PHONE_DIRECTOR,
      email: "director@nuterra.com",
    },
  ],
  cta: "Свяжитесь с нами",
  outro: {
    title: ["Скажите, что вам", "нужно и когда."],
    body: "Пришлите культуру, категорию, объём и окно поставки. Вернёмся с ценой, сроком и образцом.",
  },
  idno: "IDNO 1015600034563",
  footAddress: "ул. Штефан-Водэ 127, Хынчешть, Кэрпинень, MD-3420",
  rights: "2026 © S.R.L. Nuterra",
  privacy: "Конфиденциальность",
  terms: "Условия использования",
  metaTitle: "Nuterra Group — Три культуры. Один стандарт.",
  metaDescription:
    "Более 100 гектаров сада на юго-западе Молдовы. Орех Чандлер, орех Песчанский и инжирный персик, отсортированные и упакованные внутри компании.",
}

const en: Dict = {
  langName: "Language",
  hero: {
    badge: "Located in south-west Republic of Moldova",
    title: ["Over 100 hectares.", "Three crops. One standard."],
    body: "Nuterra Group is a group of companies engaged in agro-industrial activities since 2012.",
  },
  stats: [
    { value: "3", label: "crops" },
    { value: "100+", label: "hectares of orchard" },
    { value: "67", unit: "tonnes", label: "annual volume" },
    { value: "69", label: "employees nationwide" },
  ],
  statementHeading: "Specialisation, not assortment",
  statement:
    "Nuterra Group has worked Moldovan land since 2012. We plant, harvest and pack three crops — Chandler walnut, Pescianski walnut and flat peach — because whether the order is one pallet or forty, the customer has to open the same box.",
  statementMore:
    "The orchards are planted to modern schemes and run on drip irrigation. Everything we harvest passes through our own sorting, grading and packing lines before it leaves the country. Nothing is subcontracted, so nothing is lost between tree and pallet.",
  productsHeading: "Products",
  products: [
    {
      name: "Chandler Walnut",
      body: "The international benchmark. Light, even kernel and a thin shell that cracks clean.",
      image: IMG[0],
      alt: "Chandler walnut in its green husk, on the branch",
    },
    {
      name: "Pescianski Walnut",
      body: "A regional variety with a very thin shell and a high kernel yield. Sweeter than the international varieties.",
      image: IMG[1],
      alt: "A ripe Pescianski walnut, husk split open",
    },
    {
      name: "Flat peach",
      body: "Low acidity, high sugar, small stone. Short season, careful handling, premium shelf.",
      image: IMG[2],
      alt: "Ripe flat peaches on the branch",
    },
  ],
  aboutHeading: "About Us",
  about: [
    "The orchards, the harvest and the processing capacity are ours. That matters more than it sounds. When sorting, grading and packing sit inside the same company that pruned the trees, a quality problem shows up in an afternoon rather than in a season.",
    "Kernel processors, retail importers, wholesalers and confectionery manufacturers — mainly from the EU, Turkey and the Middle East. We work equally well on repeat annual contracts and on single containers.",
  ],
  aboutAlt: "Pickers at work in the peach orchard",
  galleryHeading: "Gallery",
  galleryAlt: "Nuterra Group's orchards and harvest",
  contactsHeading: "Contacts",
  mapAlt: "Map of the Nuterra Group office, Cărpineni, Hîncești",
  officeRole: "Office",
  address: "31 Ştefan-Vodă St, Hîncești, Cărpineni",
  contacts: [
    {
      role: "Administrator",
      name: "Administrator Name",
      phone: PHONE_OFFICE,
      email: "administrator@nuterra.com",
    },
    {
      role: "Executive Director",
      name: "Executive Director Name",
      phone: PHONE_DIRECTOR,
      email: "director@nuterra.com",
    },
  ],
  cta: "Contact us",
  outro: {
    title: ["Tell us what you", "need and when."],
    body: "Send the crop, the grade, the volume and the delivery window. We come back with a price, a lead time and a sample.",
  },
  idno: "IDNO 1015600034563",
  footAddress: "127 Ştefan-Vodă St, Hîncești, Cărpineni, MD-3420",
  rights: "2026 © S.R.L. Nuterra",
  privacy: "Privacy",
  terms: "Terms & Conditions",
  metaTitle: "Nuterra Group — Three crops. One standard.",
  metaDescription:
    "Over 100 hectares of orchard in south-west Moldova. Chandler walnut, Pescianski walnut and flat peach, sorted and packed in house.",
}

export const CONTENT: Record<Lang, Dict> = { ro, ru, en }

export const EMAIL = "office@nuterra.com"

/**
 * Gallery slots, in Figma's masonry order: three columns with an alternating
 * crop so the run stays ragged. Every source is a portrait phone photo, so the
 * aspects here are the crop, not the original. Sources are ~/Downloads
 * originals, EXIF rotation baked in (WebP does not carry the tag).
 */
export const GALLERY = [
  { src: "/img/gallery/1.webp", aspect: "3/4" },
  { src: "/img/gallery/2.webp", aspect: "9/16" },
  { src: "/img/gallery/3.webp", aspect: "3/4" },
  { src: "/img/gallery/4.webp", aspect: "9/16" },
  { src: "/img/gallery/5.webp", aspect: "3/4" },
  { src: "/img/gallery/6.webp", aspect: "3/4" },
  { src: "/img/gallery/7.webp", aspect: "9/16" },
  { src: "/img/gallery/8.webp", aspect: "3/4" },
  { src: "/img/gallery/9.webp", aspect: "9/16" },
] as const

/** Certifications shown under the About copy, tinted to the bark green. */
export const CERTS = [
  { src: "/img/cert/iso-22000.png", alt: "ISO 22000" },
  { src: "/img/cert/haccp.png", alt: "HACCP Certified" },
  { src: "/img/cert/eu-organic.svg", alt: "EU Organic" },
] as const

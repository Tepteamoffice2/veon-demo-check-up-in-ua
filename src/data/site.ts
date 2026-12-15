// All facts come from veon/client.json (ids in comments). Nothing here is invented.

export const contacts = {
  // company.contacts.messengers[0]
  telegram: { handle: "@CheckUpinua", href: "https://t.me/CheckUpinua" },
  // company.contacts.messengers[1]
  bot: { handle: "@checkupsbot", href: "https://t.me/checkupsbot" },
  // company.contacts.messengers[2], phones[1]
  viber: { label: "+38 073 277-86-76", href: "viber://chat?number=%2B380732778676" },
  phones: [
    { label: "+38 073 277-86-76", href: "tel:+380732778676" },
    { label: "+38 099 247-64-78", href: "tel:+380992476478" },
  ],
  // company.contacts.emails
  email: { label: "info@check-up.in.ua", href: "mailto:info@check-up.in.ua" },
  partners: { label: "ceo@check-up.in.ua", href: "mailto:ceo@check-up.in.ua" },
} as const;

// socials (confirmed / probable in client.json)
export const socials = {
  facebook: "https://www.facebook.com/checkup.ua/",
  instagram: "https://www.instagram.com/checkuponline/",
  telegram: "https://telegram.me/CheckUpinua",
  maps: "https://maps.google.com/?cid=757083190297362749",
} as const;

// company.geography[0] — 15 city pages; the locative form is used in the request text and the city-page note.
export interface City { name: string; loc: string; price?: string; }
export const cities: City[] = [
  { name: "Біла Церква", loc: "Білій Церкві" },
  { name: "Вінниця", loc: "Вінниці" },
  { name: "Дніпро", loc: "Дніпрі" },
  { name: "Київ", loc: "Києві" },
  { name: "Кропивницький", loc: "Кропивницькому" },
  { name: "Львів", loc: "Львові" },
  { name: "Миколаїв", loc: "Миколаєві" },
  { name: "Одеса", loc: "Одесі" },
  { name: "Полтава", loc: "Полтаві" },
  { name: "Рівне", loc: "Рівному" },
  { name: "Суми", loc: "Сумах" },
  { name: "Ужгород", loc: "Ужгороді" },
  // company.products_services[0]
  { name: "Харків", loc: "Харкові", price: "від 9 464 грн" },
  { name: "Черкаси", loc: "Черкасах" },
  { name: "Чернігів", loc: "Чернігові" },
];
export const istanbul: City = { name: "Стамбул", loc: "Стамбулі" };

// company.products_services[2]
export const turkeyCenters = [
  { name: "Liv Hospital", uk: "Лів Хоспітал", price: "620" },
  { name: "Anadolu", uk: "Анадолу", price: "985" },
  { name: "Acibadem", uk: "Аджибадем", price: "3 600" },
];

// company.products_services[3] — 9 doctors on the client's homepage by specialty; the immunologist is the named example.
export const specialties = [
  { name: "Імунологія", who: "Волянський А. Ю.", where: "Харків, Київ, онлайн" },
  { name: "Ендокринологія" },
  { name: "Гінекологія" },
  { name: "Кардіохірургія" },
  { name: "Гепатологія" },
  { name: "Гематологія" },
  { name: "Мамологія та онкохірургія" },
  { name: "Генетика" },
] as { name: string; who?: string; where?: string }[];

// company.business_lines[2]
export const surgery = ["Пролапс тазових органів", "Міома матки", "Викривлення носової перегородки", "Аденоїди"];

export const futureNote = "Розділ у розробці";

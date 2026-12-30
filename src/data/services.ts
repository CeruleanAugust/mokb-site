export type CitizenshipType = 'rb' | 'cis' | 'foreign';

export interface ServicePrice {
  id: string;
  name: string;
  category: string;
  citizenship: CitizenshipType[];
  priceFrom: string;
  priceTo: string;
  note?: string;
}

export const SERVICE_CATEGORIES_RB = [
  'Все направления',
  'Пластическая хирургия',
  'Хирургия сосудов',
];

export const SERVICE_CATEGORIES_FOREIGN = [
  'Все направления',
  'Кардиология',
  'Общая хирургия',
  'Урология',
  'Травматология и ортопедия',
  'Пластическая хирургия',
];

export const SERVICES: ServicePrice[] = [
  // Граждане РБ и СНГ — Пластическая хирургия
  {
    id: 'blepharo-upper',
    name: 'Верхняя блефаропластика',
    category: 'Пластическая хирургия',
    citizenship: ['rb', 'cis'],
    priceFrom: '1 870,06',
    priceTo: '3 283,24',
    note: 'Включает операцию, анестезию, пребывание и расходные материалы',
  },
  {
    id: 'blepharo-lower',
    name: 'Нижняя блефаропластика',
    category: 'Пластическая хирургия',
    citizenship: ['rb', 'cis'],
    priceFrom: '2 365,45',
    priceTo: '3 778,63',
    note: 'Включает операцию, анестезию, пребывание и расходные материалы',
  },
  {
    id: 'endo-browlift',
    name: 'Эндоскопическая подтяжка лба',
    category: 'Пластическая хирургия',
    citizenship: ['rb', 'cis'],
    priceFrom: '4 980,18',
    priceTo: '6 015,28',
  },
  {
    id: 'composite-facelift',
    name: 'Композитная подтяжка лица',
    category: 'Пластическая хирургия',
    citizenship: ['rb', 'cis'],
    priceFrom: '9 578,96',
    priceTo: '11 142,16',
  },
  {
    id: 'otoplasty',
    name: 'Отопластика',
    category: 'Пластическая хирургия',
    citizenship: ['rb', 'cis'],
    priceFrom: '1 937,35',
    priceTo: '3 683,13',
  },
  {
    id: 'rhinoplasty-cartilage',
    name: 'Ринопластика хрящевого отдела носа (первичная)',
    category: 'Пластическая хирургия',
    citizenship: ['rb', 'cis'],
    priceFrom: '3 845,35',
    priceTo: '4 964,75',
  },
  {
    id: 'septoplasty',
    name: 'Септопластика',
    category: 'Пластическая хирургия',
    citizenship: ['rb', 'cis'],
    priceFrom: '3 586,19',
    priceTo: '4 508,49',
  },
  {
    id: 'mastopexy',
    name: 'Подтяжка груди',
    category: 'Пластическая хирургия',
    citizenship: ['rb', 'cis'],
    priceFrom: '5 089,23',
    priceTo: '6 624,33',
  },
  {
    id: 'breast-aug',
    name: 'Увеличение груди эндопротезом',
    category: 'Пластическая хирургия',
    citizenship: ['rb', 'cis'],
    priceFrom: '9 013,24',
    priceTo: '13 217,34',
    note: 'Включает импланты, операцию, анестезию и стационар',
  },
  {
    id: 'abdominoplasty',
    name: 'Абдоминопластика',
    category: 'Пластическая хирургия',
    citizenship: ['rb', 'cis'],
    priceFrom: '7 503,80',
    priceTo: '8 898,00',
  },
  {
    id: 'liposuction',
    name: 'Липосакция (1 анатомическая зона)',
    category: 'Пластическая хирургия',
    citizenship: ['rb', 'cis'],
    priceFrom: '2 663,21',
    priceTo: '3 529,31',
  },

  // Граждане РБ — Хирургия сосудов
  {
    id: 'evlo-isolated',
    name: 'Изолированная ЭВЛО стволов подкожных вен',
    category: 'Хирургия сосудов',
    citizenship: ['rb'],
    priceFrom: '2 140,00',
    priceTo: '2 200,00',
    note: 'Эндовенозная лазерная облитерация',
  },
  {
    id: 'evlo-miniphleb',
    name: 'ЭВЛО с минифлебэктомией',
    category: 'Хирургия сосудов',
    citizenship: ['rb'],
    priceFrom: '2 420,00',
    priceTo: '2 500,00',
    note: 'Комплексное малоинвазивное лечение варикоза',
  },

  // Иностранные граждане
  {
    id: 'healthy-heart',
    name: 'Комплекс «Здоровое сердце»',
    category: 'Кардиология',
    citizenship: ['foreign'],
    priceFrom: '1 371,84',
    priceTo: '1 561,84',
    note: '3–5 дней: консультация, анализы, ЭхоКГ, УЗИ, Холтер, ВЭМ, СМАД, ЭКГ',
  },
  {
    id: 'coronarography',
    name: 'Коронарография',
    category: 'Кардиология',
    citizenship: ['foreign'],
    priceFrom: '3 466,36',
    priceTo: '3 856,36',
    note: '3–5 дней в условиях стационара',
  },
  {
    id: 'cholecystectomy',
    name: 'Лапароскопическая холецистэктомия',
    category: 'Общая хирургия',
    citizenship: ['foreign'],
    priceFrom: '4 531,45',
    priceTo: '5 841,45',
  },
  {
    id: 'sleeve-gastrectomy',
    name: 'Рукавная резекция желудка',
    category: 'Общая хирургия',
    citizenship: ['foreign'],
    priceFrom: '11 999,00',
    priceTo: '13 509,00',
  },
  {
    id: 'tur-prostate',
    name: 'Биполярный ТУР простаты',
    category: 'Урология',
    citizenship: ['foreign'],
    priceFrom: '8 010,00',
    priceTo: '9 090,00',
  },
  {
    id: 'knee-arthroscopy',
    name: 'Артроскопия коленного сустава',
    category: 'Травматология и ортопедия',
    citizenship: ['foreign'],
    priceFrom: '3 785,04',
    priceTo: '6 895,04',
  },
  {
    id: 'knee-replacement',
    name: 'Тотальное эндопротезирование коленного сустава',
    category: 'Травматология и ортопедия',
    citizenship: ['foreign'],
    priceFrom: '17 052,87',
    priceTo: '19 642,87',
  },
];

export const FOREIGN_EXTRA_DIRECTIONS = [
  'Кардиология',
  'Нейрохирургия',
  'Общая хирургия',
  'Пластическая и реконструктивно-восстановительная хирургия',
  'Проктология',
  'Сосудистая хирургия',
  'Травматология и ортопедия',
  'Урология',
];

export const ERIP_PATH =
  'Общереспубликанские → Соцобслуживание, здравоохранение → Здравоохранение → Больницы → Минская обл. → Минский р-н → Минская областная больница';

export const PAYMENT_METHODS = [
  {
    title: 'Система «Расчёт» (ЕРИП)',
    description: 'Оплата по номеру договора через интернет-банкинг, мобильное приложение или инфокиоск.',
  },
  {
    title: 'Банковская карта',
    description: 'Через платёжные терминалы в кассе больницы (кроме ряда стоматологических и косметологических услуг).',
  },
  {
    title: 'Наличные средства',
    description: 'В кабинете платных услуг (2 окна с электронной очередью).',
  },
  {
    title: 'Безналичный расчёт',
    description: 'Банковский перевод на расчётный счёт учреждения для физических и юридических лиц.',
  },
];

export const INSURANCE_PARTNERS = [
  'БЕЛГОССТРАХ',
  'Белнефтестрах',
  'ТАСК',
  'КУПАЛА',
  'КЕНТАВР',
  'БЕЛЭКСИМГАРАНТ',
];

export const PAID_HIGHLIGHTS = [
  {
    title: 'Пластическая хирургия',
    phone: '+375 (44) 711-23-82',
    description: 'Пластика лица, груди, тела, интимная пластика, отопластика и реконструктивная микрохирургия.',
  },
  {
    title: 'Центр китайской медицины',
    phone: '+375 (17) 515-55-77',
    description: 'Работает с декабря 2017 г. Приём ведут врачи-рефлексотерапевты из КНР, 4 процедурных кабинета.',
  },
  {
    title: 'Функциональная диагностика',
    phone: '+375 (17) 515-55-77',
    description: 'ЭхоКГ, Холтер, СМАД, велоэргометрия, УЗИ и комплексные обследования в удобное время.',
  },
];

export const PRICE_DISCLAIMER =
  'Обращаем внимание: указанные цены носят справочный характер и не являются публичной офертой (ст. 407 Гражданского кодекса Республики Беларусь). Оказание платных медицинских услуг осуществляется на основании договора, заключаемого при предъявлении паспорта. Итоговая стоимость хирургического лечения формируется с учётом операции, анестезии, стационарного пребывания, предоперационного обследования и расходных материалов.';

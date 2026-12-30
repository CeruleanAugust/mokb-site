export interface MedicalPackage {
  id: string;
  specialty: string;
  title: string;
  duration: string;
  priceRange?: string;
  summary: string;
  includes: string[];
}

export const MEDICAL_PACKAGES: MedicalPackage[] = [
  {
    id: 'cardio-checkup',
    specialty: 'Кардиология',
    title: 'Комплекс «Здоровое сердце» и коронарография',
    duration: '3–5 дней',
    priceRange: 'от 1 371,84 до 1 561,84 BYN',
    summary: 'Углублённое обследование сердечно-сосудистой системы в условиях современного областного кардиоцентра.',
    includes: [
      'Консультация врача-кардиолога',
      'Расширенная лабораторная панель',
      'Эхокардиография (ЭхоКГ) и ЭКГ',
      'УЗИ органов брюшной полости и щитовидной железы',
      'Холтеровское мониторирование ЭКГ и СМАД',
      'Велоэргометрия (нагрузочный тест)',
    ],
  },
  {
    id: 'neuro-checkup',
    specialty: 'Неврология',
    title: 'Комплекс «Здоровая нервная система»',
    duration: '7–10 дней',
    summary: 'Полная нейровизуализация и составление индивидуального плана лечения и физиотерапевтической реабилитации.',
    includes: [
      'Консультация врача-невролога',
      'Комплекс лабораторных анализов и гормоны щитовидной железы',
      'МРТ головного мозга',
      'МРТ позвоночника',
      'УЗИ брахиоцефальных артерий (БЦА)',
      'Курс физиотерапевтических процедур',
    ],
  },
  {
    id: 'gastro-checkup',
    specialty: 'Гастроэнтерология',
    title: 'Комплекс «Здоровое пищеварение»',
    duration: '7–10 дней',
    summary: 'Экспертная диагностика органов ЖКТ, включая эндоскопию под наркозом и контрастные КТ-исследования.',
    includes: [
      'Консультация врача-гастроэнтеролога и лабораторная панель',
      'ЭГДС и колоноскопия под анестезией',
      'УЗИ брюшной полости, почек и мочевого пузыря',
      'КТ-энтерография и КТ брюшной полости с контрастом',
      'Рентгеноскопия и цифровая ирригоскопия',
      'Физиотерапевтическое сопровождение',
    ],
  },
  {
    id: 'surgery-packages',
    specialty: 'Хирургия',
    title: 'Малоинвазивная, ортопедическая и пластическая хирургия',
    duration: 'Индивидуально',
    summary: 'Высокотехнологичные лапароскопические, эндоскопические, роботические и реконструктивные операции с круглосуточным уходом.',
    includes: [
      'Очная или дистанционная оценка медицинских документов',
      'Предоперационное обследование и консультация анестезиолога',
      'Операция, расходные материалы и круглосуточный стационар',
      'Подготовка выписного эпикриза и рекомендаций',
    ],
  },
];

export const TOURISM_STEPS = [
  {
    step: '01',
    title: 'Визовая поддержка',
    description: 'Официальные партнёрские агентства помогают оформить необходимые документы и приглашения для въезда.',
  },
  {
    step: '02',
    title: 'Трансфер',
    description: 'Организация встречи в аэропорту или на вокзале и комфортного трансфера до клиники и отеля.',
  },
  {
    step: '03',
    title: 'Проживание в Минске',
    description: 'Подбор отелей и апартаментов для пациентов и сопровождающих лиц на период обследования и лечения.',
  },
  {
    step: '04',
    title: 'Перевод документов',
    description: 'Сопровождение переводчика и профессиональный перевод медицинских заключений и выписок.',
  },
];

export interface PartnerAgency {
  name: string;
  phone: string;
  extraPhones?: string[];
  email: string;
  website: string;
  note?: string;
}

export const PARTNER_AGENCIES: PartnerAgency[] = [
  {
    name: 'ООО «Триостайл»',
    phone: '+375 (29) 779-37-74',
    email: 'info@triostylemed.com',
    website: 'triostylemed.com',
  },
  {
    name: 'ООО «МедТурКонсалт»',
    phone: '+375 (33) 686-86-92',
    email: 'info@wellnesstourism.by',
    website: 'wellnesstourism.ru',
  },
  {
    name: 'ООО «Русский медицинский туризм»',
    phone: '+7 (495) 981-65-81',
    email: 'info-rmt@mail.ru',
    website: 'rus-medtour.ru',
  },
  {
    name: 'ЧП «МедКурортТУР»',
    phone: '+375 (17) 209-65-14',
    email: 'info@medkurort.by',
    website: 'medkurort.by',
  },
  {
    name: 'ООО «ЭКСПОРТТУРИЗМ»',
    phone: '+375 (29) 687-40-00',
    email: 'info@med-belarus.com',
    website: 'med-belarus.com',
  },
  {
    name: 'ООО «Ви энд Ви Медикал» / Med Travel Belarus™',
    phone: '+375 (29) 165-60-47',
    email: 'info@medtravelbelarus.com',
    website: 'medtravelbelarus.com',
  },
  {
    name: 'Доктор Анна (ИП Кротова А.Н.)',
    phone: '+375 (29) 118-46-06',
    email: 'doctoranna2017@mail.ru',
    website: 'doctoranna.by',
  },
  {
    name: 'MediGlobus',
    phone: '+38 (063) 514-49-56',
    email: 'request@mediglobus.com',
    website: 'mediglobus.com',
  },
  {
    name: 'Precision Medical',
    phone: '+375 (25) 780-00-10',
    extraPhones: ['+44 (800) 046-58-77', '+375 (15) 255-52-52'],
    email: 'info@silvering.by',
    website: 'silvering.by',
    note: 'Viber / WhatsApp: +375 (25) 780-00-10',
  },
];

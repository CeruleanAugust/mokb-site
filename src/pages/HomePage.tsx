import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Bus,
  CalendarCheck,
  Clock,
  CreditCard,
  FileCheck2,
  Globe,
  HeartPulse,
  MapPin,
  Newspaper,
  Phone,
  ShieldCheck,
  Stethoscope,
  X,
} from 'lucide-react';
import {
  HOSPITAL_INFO,
  HOSPITAL_STATS,
} from '../data/hospital';
import { HelplinesSection } from '../components/HelplinesSection';
import { CampusMiniMap } from '../components/CampusMiniMap';
import {
  DEPARTMENTS,
  DEPARTMENT_PROFILE_LABELS,
  type DepartmentProfile,
} from '../data/departments';
import { NEWS_ITEMS, type NewsItem } from '../data/news';
import { assetUrl } from '../utils/assetUrl';

const PROFILE_TABS: { id: DepartmentProfile; label: string; icon: typeof Stethoscope }[] = [
  { id: 'surgical', label: 'Хирургия', icon: Activity },
  { id: 'therapeutic', label: 'Терапия', icon: HeartPulse },
  { id: 'diagnostic', label: 'Диагностика', icon: Stethoscope },
  { id: 'other', label: 'Поликлиника', icon: Building2 },
];

const TONE_GRADIENTS: Record<NewsItem['tone'], string> = {
  blue: 'from-[#0068C9] via-[#0B5394] to-[#0A2540]',
  navy: 'from-[#163A5F] via-[#0E2F50] to-[#071B30]',
  sky: 'from-[#0EA5E9] via-[#0284C7] to-[#075985]',
  teal: 'from-[#0F766E] via-[#115E59] to-[#0D3F3D]',
};

export function HomePage() {
  const [activeProfile, setActiveProfile] = useState<DepartmentProfile>('surgical');
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const previewDepartments = DEPARTMENTS.filter((d) => d.profile === activeProfile).slice(0, 6);
  const homeNews = NEWS_ITEMS.slice(0, 3);

  return (
    <div>
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4F8FD] via-white to-white pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[500px] bg-[radial-gradient(ellipse_70%_50%_at_75%_20%,rgba(0,104,201,0.09),transparent)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 md:grid-cols-12 lg:gap-12">
            {/* Left content */}
            <div className="md:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0068C9]/15 bg-[#EBF4FD] px-3.5 py-1.5 text-xs font-semibold text-[#0052A3]">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>3-й уровень высокотехнологичной помощи · с 1799 года</span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl lg:text-[46px] lg:leading-[1.12]">
                Минская областная клиническая больница
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base lg:text-lg">
                Современный многопрофильный центр с 4 республиканскими центрами,
                роботической хирургией и консультативной поликлиникой в аг. Лесной.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0068C9] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(0,104,201,0.24)] transition hover:bg-[#0052A3]"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>Онлайн-талон</span>
                </Link>

                <a
                  href="#campus-map"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-[#0068C9]/40 hover:bg-[#EBF4FD] hover:text-[#0052A3]"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Карта корпусов</span>
                </a>
              </div>

              {/* Compact phone strip */}
              <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2.5 border-t border-slate-200/80 pt-5 text-sm tabular-nums">
                <div>
                  <div className="text-[11px] font-medium text-slate-500">Регистратура / колл-центр</div>
                  <a
                    href="tel:+375175177755"
                    className="mt-0.5 inline-flex items-center gap-1.5 font-bold text-slate-900 transition hover:text-[#0068C9]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#0068C9]" />
                    +375 (17) 517-77-55
                  </a>
                </div>
                <div>
                  <div className="text-[11px] font-medium text-slate-500">Платные услуги</div>
                  <a
                    href="tel:+375175155577"
                    className="mt-0.5 inline-flex items-center gap-1.5 font-bold text-slate-900 transition hover:text-[#0068C9]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#0068C9]" />
                    +375 (17) 515-55-77
                  </a>
                </div>
              </div>
            </div>

            {/* Right visual + floating weekend services card */}
            <div className="relative md:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200/70 bg-gradient-to-br from-[#DCEBFA] to-[#0A2540] shadow-[0_22px_54px_rgba(10,37,64,0.14)]">
                <img
                  src={assetUrl('images/hero-mokb-facade.jpg')}
                  alt="Главный фасад и зелёный двор УЗ «Минская областная клиническая больница» в аг. Лесной"
                  className="aspect-[16/10] w-full object-cover object-center"
                />
              </div>

              {/* Floating card: Weekend paid services */}
              <div className="mt-3 rounded-2xl border border-slate-200/90 bg-white/96 p-4 shadow-[0_14px_34px_rgba(10,37,64,0.10)] backdrop-blur-md lg:absolute lg:-bottom-6 lg:-left-6 lg:mt-0 lg:max-w-[340px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700">
                    <Clock className="h-3 w-3" />
                    Выходные и праздники
                  </span>
                  <span className="text-[10.5px] font-medium text-slate-400">Для граждан РБ</span>
                </div>
                <h2 className="mt-2 text-sm font-bold text-slate-950">
                  Платные медицинские услуги
                </h2>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {HOSPITAL_INFO.weekendServices.map((ws) => (
                    <span
                      key={ws.name}
                      className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                    >
                      {ws.name}
                    </span>
                  ))}
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-slate-100 pt-2 text-xs tabular-nums">
                  <a
                    href="tel:+375445396381"
                    className="font-semibold text-[#0068C9] hover:underline"
                  >
                    +375 (44) 539-63-81
                  </a>
                  <span className="text-slate-400">Пн–Пт 8:00–16:00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. HIGH-EMPHASIS HELPLINES (moved higher per user request!) */}
      <HelplinesSection />

      {/* 3. PATIENT JOURNEYS BENTO */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Быстрый маршрут пациента
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Все ключевые сервисы УЗ «МОКБ» собраны в понятные карточки — без перегруженных меню.
            </p>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              to="/booking"
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5 transition hover:-translate-y-0.5 hover:border-[#0068C9]/35 hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF4FD] text-[#0068C9]">
                  <CalendarCheck className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-950">
                  Бесплатный приём по направлению
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Направление с 3 печатями. Хирург и уролог-андролог — без направления.
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0068C9]">
                <span>Записаться</span>
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </Link>

            <Link
              to="/services"
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5 transition hover:-translate-y-0.5 hover:border-[#0068C9]/35 hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                  <CreditCard className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-950">
                  Платные услуги и цены
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Цены в BYN, пластическая хирургия, ЕРИП и 6 страховых компаний ДМС.
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0068C9]">
                <span>Смотреть цены</span>
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </Link>

            <Link
              to="/citizens"
              className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5 transition hover:-translate-y-0.5 hover:border-[#0068C9]/35 hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <FileCheck2 className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-950">
                  Гражданам и Одно окно
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Электронные обращения, эндопротезирование (АИС), справки и вопрос-ответ.
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0068C9]">
                <span>Перейти</span>
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </Link>

            <Link
              to="/medical-tourism"
              className="group flex flex-col justify-between rounded-2xl bg-[#0A2540] p-5 text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#103052] hover:shadow-md"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-sky-300">
                  <Globe className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-white">
                  Медицинский туризм
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  Программы для иностранных граждан, виза, трансфер и 9 партнёрских агентств.
                </p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300">
                <span>Подробнее</span>
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. REAL INTERACTIVE LEAFLET CAMPUS MAP */}
      <section className="border-y border-slate-200/70 bg-[#F4F8FD] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CampusMiniMap />
        </div>
      </section>

      {/* 5. DEPARTMENTS PREVIEW */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                Отделения по профилям
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-600 sm:text-base">
                47 подразделений: хирургия, терапия, диагностика и консультативная поликлиника.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 rounded-2xl bg-slate-100 p-1">
              {PROFILE_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeProfile === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveProfile(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? 'bg-white text-[#0068C9] shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {previewDepartments.map((dept) => (
              <Link
                key={dept.id}
                to={`/departments?profile=${dept.profile}&search=${encodeURIComponent(dept.name)}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 transition hover:border-[#0068C9]/35 hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-400">
                      {DEPARTMENT_PROFILE_LABELS[dept.profile]}
                    </span>
                    {dept.badge && (
                      <span className="shrink-0 rounded-full bg-[#EBF4FD] px-2 py-0.5 text-[10px] font-semibold text-[#0052A3]">
                        {dept.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-base font-bold leading-snug text-slate-950 group-hover:text-[#0068C9]">
                    {dept.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                    {dept.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                  <span className="font-semibold text-slate-700 tabular-nums">{dept.phone}</span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:text-[#0068C9]" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-7 flex justify-center">
            <Link
              to="/departments"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-[#0068C9] hover:text-[#0068C9]"
            >
              <span>Посмотреть все 47 отделений</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. NEWS (with real hospital photos!) */}
      <section className="border-t border-slate-200/70 bg-[#F7F9FC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                Новости больницы
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                События, достижения клиники и профилактические акции.
              </p>
            </div>
            <Link
              to="/news"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0068C9] hover:text-[#0052A3]"
            >
              <span>Все новости ({NEWS_ITEMS.length})</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {homeNews.map((item) => (
              <article
                key={item.id}
                onClick={() => setSelectedNews(item)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition hover:-translate-y-0.5 hover:border-[#0068C9]/30 hover:shadow-md"
              >
                <div className="relative h-44 overflow-hidden bg-slate-100">
                  {item.image ? (
                    <img
                      src={assetUrl(item.image)}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`flex h-full w-full items-center justify-center bg-gradient-to-br text-white ${TONE_GRADIENTS[item.tone]}`}
                    >
                      <Newspaper className="h-10 w-10 opacity-40" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
                  <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-slate-900 shadow-xs">
                      {item.category}
                    </span>
                    {item.date && (
                      <span className="rounded-full bg-slate-950/65 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-xs">
                        {item.date}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="line-clamp-3 text-base font-bold leading-snug text-slate-950 group-hover:text-[#0068C9]">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0068C9]">
                    <span>Читать далее</span>
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. MEDICAL TOURISM FEATURE */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl bg-[#0A2540] shadow-[0_22px_54px_rgba(10,37,64,0.16)]">
            <div className="grid md:grid-cols-12">
              <div className="flex flex-col justify-center p-7 sm:p-9 md:col-span-6 lg:p-11">
                <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-sky-300">
                  <Globe className="h-3.5 w-3.5" />
                  <span>Medical Tourism · Беларусь</span>
                </div>
                <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Комплексное лечение для иностранных граждан
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Сочетание высокотехнологичной хирургии, углублённой диагностики и реабилитации в УЗ «МОКБ».
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {['Здоровое сердце (3–5 дн.)', 'Неврология (7–10 дн.)', 'Гастроэнтерология', 'Хирургия'].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    to="/medical-tourism"
                    className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-5 py-2.5 text-sm font-bold text-[#0A2540] transition hover:bg-sky-300"
                  >
                    <span>Программы и партнёры</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href="tel:+375445502028"
                    className="text-sm font-semibold text-white tabular-nums hover:text-sky-300"
                  >
                    +375 (44) 550-20-28 · Viber / WhatsApp
                  </a>
                </div>
              </div>

              <div className="relative min-h-[240px] bg-gradient-to-br from-[#123354] to-[#071B30] md:col-span-6">
                <img
                  src={assetUrl('images/med-tourism.jpg')}
                  alt="Зона ожидания и консультаций для иностранных пациентов МОКБ"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. HOW TO GET THERE (moved right above Trust Metrics per user request!) */}
      <section className="border-t border-slate-200/70 bg-[#F7F9FC] py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-5 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs md:grid-cols-12 sm:p-7">
            <div className="md:col-span-5">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0068C9]">
                <MapPin className="h-4 w-4" />
                <span>Как добраться</span>
              </div>
              <p className="mt-1.5 text-base font-bold text-slate-950">{HOSPITAL_INFO.address}</p>
              <p className="mt-1 text-xs text-slate-500 tabular-nums">
                GPS: {HOSPITAL_INFO.coordinates.lat}, {HOSPITAL_INFO.coordinates.lng}
              </p>
            </div>

            <div className="md:col-span-4">
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                <Bus className="h-4 w-4 text-[#0068C9]" />
                <span>Автобусы из Минска</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {HOSPITAL_INFO.buses.map((bus) => (
                  <span
                    key={bus}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-bold text-slate-900"
                  >
                    {bus}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 md:col-span-3 md:justify-end">
              <Link
                to="/contacts"
                className="inline-flex items-center gap-2 rounded-full bg-[#0A2540] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#123354]"
              >
                <span>Схема и контакты</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. TRUST METRICS (moved lower, single clean 5-col row at md+!) */}
      <section className="border-t border-slate-200/70 bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">
              МОКБ в фактах и цифрах
            </h2>
            <Link
              to="/about"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0068C9] hover:underline"
            >
              <span>Подробнее о больнице</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5 lg:gap-8">
            {HOSPITAL_STATS.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <div className="font-display text-2xl font-extrabold tracking-tight text-[#0A2540] tabular-nums lg:text-3xl">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-slate-800">{stat.label}</div>
                <div className="text-xs leading-snug text-slate-500">{stat.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News reader modal */}
      {selectedNews && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedNews(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {selectedNews.image ? (
              <div className="relative h-56 overflow-hidden bg-slate-900 sm:h-64">
                <img
                  src={assetUrl(selectedNews.image)}
                  alt={selectedNews.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelectedNews(null)}
                  className="absolute top-4 right-4 rounded-full bg-slate-950/50 p-2 text-white backdrop-blur-sm transition hover:bg-slate-950/75"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="absolute right-6 bottom-5 left-6 text-white">
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                    {selectedNews.category}
                    {selectedNews.date ? ` · ${selectedNews.date}` : ''}
                  </span>
                  <h3 className="mt-2.5 text-xl font-extrabold leading-snug sm:text-2xl">
                    {selectedNews.title}
                  </h3>
                </div>
              </div>
            ) : (
              <div
                className={`bg-gradient-to-br p-6 text-white sm:p-8 ${TONE_GRADIENTS[selectedNews.tone]}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                    {selectedNews.category}
                    {selectedNews.date ? ` · ${selectedNews.date}` : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedNews(null)}
                    className="rounded-full bg-white/15 p-1.5 text-white transition hover:bg-white/25"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <h3 className="mt-4 text-xl font-extrabold leading-snug sm:text-2xl">
                  {selectedNews.title}
                </h3>
              </div>
            )}
            <div className="space-y-4 p-6 text-base leading-relaxed text-slate-700 sm:p-8">
              {selectedNews.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
              <div className="border-t border-slate-100 pt-5">
                <Link
                  to="/news"
                  onClick={() => setSelectedNews(null)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0068C9] hover:text-[#0052A3]"
                >
                  <span>Перейти ко всем новостям</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

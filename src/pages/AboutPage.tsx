import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building2,
  Clock,
  GraduationCap,
  Phone,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import {
  CAPACITY_DETAILS,
  HOSPITAL_INFO,
  LEADERSHIP,
  REPUBLICAN_CENTERS,
} from '../data/hospital';
import { assetUrl } from '../utils/assetUrl';

const DEPARTMENT_HEADS = [
  {
    name: 'Милошевский Павел Валентинович',
    role: 'Заведующий урологическим отделением №1',
    detail: 'к.м.н., доцент · Высшая квалификационная категория',
  },
  {
    name: 'Васюкевич Александр Николаевич',
    role: 'Заведующий урологическим (андрологическим) отделением №2',
    detail: 'Высшая квалификационная категория врача-уролога',
  },
  {
    name: 'Бондарь Александр Степанович',
    role: 'Заведующий проктологическим отделением',
    detail: 'Высшая квалификационная категория врача-проктолога',
  },
  {
    name: 'Бонцевич Дмитрий Николаевич',
    role: 'Заведующий отделением сосудистой хирургии',
    detail: 'Врач-ангиохирург · Высшая квалификационная категория',
  },
  {
    name: 'Подгайский Александр Владимирович',
    role: 'Заведующий отделением микрохирургии',
    detail: 'Врач-хирург · Высшая квалификационная категория',
  },
  {
    name: 'Лагодич Наталья Анатольевна',
    role: 'Заведующий эндоскопическим отделением',
    detail: 'к.м.н., доцент · Высшая квалификационная категория',
  },
  {
    name: 'Бельская Людмила Александровна',
    role: 'Заведующий кардиологическим отделением',
    detail: 'Врач-кардиолог · Первая квалификационная категория',
  },
  {
    name: 'Мазго Надежда Васильевна',
    role: 'Заведующий неврологическим отделением №1',
    detail: 'Врач-невролог · Первая квалификационная категория',
  },
  {
    name: 'Бобко Сергей Анатольевич',
    role: 'Заведующий отделением анестезиологии и реанимации №2',
    detail: 'Высшая квалификационная категория врача',
  },
  {
    name: 'Асмоловский Денис Олегович',
    role: 'Заведующий ангиографическим кабинетом №2',
    detail: 'Рентгеноэндоваскулярный хирург · Высшая категория',
  },
  {
    name: 'Писаренко Василий Николаевич',
    role: 'Заведующий отделением ультразвуковой диагностики',
    detail: 'Высшая квалификационная категория врача УЗИ',
  },
  {
    name: 'Мурзина Татьяна Владимировна',
    role: 'Заведующий отделением медицинской реабилитации',
    detail: 'Врач-реабилитолог · Первая квалификационная категория',
  },
];

export function AboutPage() {
  return (
    <div className="bg-[#F7F9FC] pb-20">
      {/* Intro Hero */}
      <section className="border-b border-slate-200/80 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
                Об учреждении · с 1799 года
              </span>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                {HOSPITAL_INFO.name}
              </h1>
              <p className="mt-3 text-sm font-medium text-slate-500">
                {HOSPITAL_INFO.fullName}
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                История больницы берёт начало в 1799 году, когда на Сенной площади в Минске открылось учреждение на 25 коек. Сегодня УЗ «МОКБ» — это многопрофильный клинический комплекс 3-го уровня, обеспечивающий специализированную и высокотехнологичную помощь жителям Минской области (включая 8 районов в радиусе 90 км) и пациентам из-за рубежа.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/departments"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0068C9] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0052A3]"
                >
                  <span>Каталог отделений</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#leadership"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
                >
                  <span>Администрация</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-100 shadow-lg">
                <img
                  src={assetUrl('images/mokb-robot.jpg')}
                  alt="Хирурги УЗ «МОКБ» в операционной с роботической системой MEDBOT"
                  className="aspect-[16/10] w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capacity stats */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CAPACITY_DETAILS.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
            >
              <div className="font-display text-2xl font-extrabold text-[#0A2540] tabular-nums sm:text-3xl">
                {item.value}
              </div>
              <div className="mt-1 text-sm font-bold text-slate-900">{item.label}</div>
              <div className="mt-1 text-xs text-slate-500">{item.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Republican Centers & Chinese Medicine */}
      <section id="centers" className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
            <Award className="h-4 w-4" />
            <span>Экспертные базы</span>
          </div>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            4 республиканских центра на базе МОКБ
          </h2>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {REPUBLICAN_CENTERS.map((center) => (
            <div
              key={center.name}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs"
            >
              <h3 className="text-lg font-bold text-slate-950">{center.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{center.description}</p>
            </div>
          ))}
        </div>

        {/* Academic + Chinese Medicine highlights */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl bg-[#0A2540] p-6 text-white sm:p-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
              <GraduationCap className="h-4 w-4" />
              <span>Наука и образование</span>
            </div>
            <h3 className="mt-2 text-xl font-bold">11 клинических кафедр БГМУ и ИПКиПКЗ</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              УЗ «МОКБ» служит ведущей клинической базой для подготовки и повышения квалификации врачей, внедрения передовых протоколов и проведения научно-практических конференций.
            </p>
          </div>

          <div className="rounded-2xl border border-teal-200/80 bg-teal-50/70 p-6 sm:p-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-800">
              <Sparkles className="h-4 w-4" />
              <span>С 1 декабря 2017 года</span>
            </div>
            <h3 className="mt-2 text-xl font-bold text-slate-950">
              Центр традиционной китайской медицины
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              Работают 2 врача-рефлексотерапевта из КНР и 4 современных процедурных кабинета. Запись по телефону платных услуг{' '}
              <a href="tel:+375175155577" className="font-bold text-[#0068C9] tabular-nums hover:underline">
                +375 (17) 515-55-77
              </a>.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
              <Building2 className="h-4 w-4" />
              <span>Терапевтический корпус, 1 этаж</span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Администрация и руководство
            </h2>
          </div>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEADERSHIP.map((leader) => (
            <div
              key={leader.name}
              className={`flex flex-col justify-between rounded-2xl border p-5 ${
                leader.featured
                  ? 'border-[#0068C9] bg-[#EBF4FD]/60 sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8'
                  : 'border-slate-200/80 bg-white'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      leader.featured
                        ? 'bg-[#0068C9] text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {leader.role}
                  </span>
                  {leader.degree && (
                    <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                      {leader.degree}
                    </span>
                  )}
                </div>
                <h3
                  className={`mt-2.5 font-extrabold text-slate-950 ${
                    leader.featured ? 'text-xl sm:text-2xl' : 'text-base'
                  }`}
                >
                  {leader.name}
                </h3>
                {leader.reception && (
                  <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#0052A3]">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Личный приём: {leader.reception}</span>
                  </div>
                )}
              </div>

              <div
                className={`mt-4 space-y-1 text-xs tabular-nums ${
                  leader.featured ? 'lg:mt-0 lg:shrink-0 lg:text-right' : 'border-t border-slate-100 pt-3'
                }`}
              >
                {leader.phone && (
                  <a
                    href={`tel:${leader.phone.replace(/[^+\d]/g, '')}`}
                    className={`inline-flex items-center gap-1.5 font-bold text-[#0068C9] hover:underline ${
                      leader.featured ? 'text-lg' : 'text-sm'
                    }`}
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{leader.phone}</span>
                  </a>
                )}
                <div className="text-slate-500">{leader.hours}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Department Heads */}
      <section id="doctors" className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
              <Stethoscope className="h-4 w-4" />
              <span>Наши врачи</span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Заведующие отделениями
            </h2>
          </div>
          <Link
            to="/career#vacancies"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0068C9] hover:underline"
          >
            <span>Вакансии для врачей</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DEPARTMENT_HEADS.map((doc) => (
            <div
              key={doc.name}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0068C9]">
                {doc.role}
              </div>
              <h3 className="mt-1.5 text-base font-bold text-slate-950">{doc.name}</h3>
              <p className="mt-1 text-xs text-slate-500">{doc.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

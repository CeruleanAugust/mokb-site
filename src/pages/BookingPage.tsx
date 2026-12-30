import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CalendarCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { HOSPITAL_INFO } from '../data/hospital';

type VisitType = 'referral' | 'paid' | 'direct';

const VISIT_TYPES: {
  id: VisitType;
  title: string;
  subtitle: string;
  badge: string;
}[] = [
  {
    id: 'referral',
    title: 'Бесплатный приём (по направлению)',
    subtitle: 'Требуется направление ЦРБ, областного или республиканского учреждения с 3 печатями.',
    badge: 'Бюджет',
  },
  {
    id: 'paid',
    title: 'Платный приём (без направления)',
    subtitle: 'Консультация специалистов, оказывающих платные услуги, и услуги в выходные дни.',
    badge: 'Платно',
  },
  {
    id: 'direct',
    title: 'Хирург / уролог-андролог',
    subtitle: 'Исключение: запись к врачу-хирургу и урологу андрологического кабинета доступна без направления.',
    badge: 'Без направления',
  },
];

const SPECIALTIES_BY_TYPE: Record<VisitType, string[]> = {
  referral: [
    'Кардиология',
    'Неврология',
    'Травматология и ортопедия',
    'Урология',
    'Эндокринология / терапия',
    'Гастроэнтерология',
    'Оториноларингология (ЛОР)',
    'Офтальмология',
    'Нейрохирургия',
    'Сосудистая хирургия',
  ],
  paid: [
    'Травматология и ортопедия',
    'Урология',
    'Эндоскопия',
    'Нейрохирургия',
    'Пластическая хирургия',
    'Сосудистая хирургия (ЭВЛО)',
    'Центр китайской медицины',
    'Функциональная диагностика',
  ],
  direct: [
    'Врач-хирург',
    'Врач-уролог андрологического кабинета',
  ],
};

export function BookingPage() {
  const [visitType, setVisitType] = useState<VisitType>('referral');
  const [specialty, setSpecialty] = useState(SPECIALTIES_BY_TYPE.referral[0]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleTypeChange = (type: VisitType) => {
    setVisitType(type);
    setSpecialty(SPECIALTIES_BY_TYPE[type][0]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F7F9FC] pb-20">
      {/* Header */}
      <section className="border-b border-slate-200/80 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
                Консультативная поликлиника
              </span>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Онлайн-талон и правила записи
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Никаких блокирующих всплывающих окон на главной странице — выберите тип приёма, ознакомьтесь с требованиями и перейдите к официальному заказу талона.
              </p>
            </div>
            <a
              href={HOSPITAL_INFO.onlineBookingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#0068C9] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0052A3]"
            >
              <span>Официальный сервис талонов</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Interactive booking assistant */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
              {submitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="mt-4 text-2xl font-extrabold text-slate-950">
                    Заявка сформирована
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                    Вы выбрали: <strong>{specialty}</strong> ({VISIT_TYPES.find((v) => v.id === visitType)?.title}).
                    Это демо-форма редизайна — для реального бронирования талона перейдите в официальный сервис УЗ «МОКБ» или позвоните в колл-центр.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={HOSPITAL_INFO.onlineBookingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#0068C9] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0052A3]"
                    >
                      <span>Открыть medic-service.by</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      Заполнить заново
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h2 className="text-xl font-extrabold text-slate-950">
                      1. Выберите тип приёма
                    </h2>
                    <div className="mt-4 grid gap-3">
                      {VISIT_TYPES.map((vt) => {
                        const active = visitType === vt.id;
                        return (
                          <button
                            key={vt.id}
                            type="button"
                            onClick={() => handleTypeChange(vt.id)}
                            className={`rounded-2xl border p-4 text-left transition ${
                              active
                                ? 'border-[#0068C9] bg-[#EBF4FD]/60 ring-2 ring-[#0068C9]/15'
                                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-bold text-slate-950">{vt.title}</span>
                              <span
                                className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                  vt.id === 'direct'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : active
                                    ? 'bg-[#0068C9] text-white'
                                    : 'bg-slate-100 text-slate-600'
                                }`}
                              >
                                {vt.badge}
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                              {vt.subtitle}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Профиль / специалист
                      </label>
                      <select
                        value={specialty}
                        onChange={(e) => setSpecialty(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 focus:border-[#0068C9] focus:ring-4 focus:ring-[#0068C9]/10 focus:outline-none"
                      >
                        {SPECIALTIES_BY_TYPE[visitType].map((sp) => (
                          <option key={sp} value={sp}>
                            {sp}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Желаемая дата
                      </label>
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 focus:border-[#0068C9] focus:ring-4 focus:ring-[#0068C9]/10 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        ФИО пациента *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Иванов Иван Иванович"
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0068C9] focus:ring-4 focus:ring-[#0068C9]/10 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Телефон для связи *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+375 (29) 000-00-00"
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-[#0068C9] focus:ring-4 focus:ring-[#0068C9]/10 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Комментарий (необязательно)
                    </label>
                    <textarea
                      rows={3}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Удобное время звонка или уточнение по направлению / исследованиям..."
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0068C9] focus:ring-4 focus:ring-[#0068C9]/10 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#0068C9] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0052A3]"
                    >
                      <CalendarCheck className="h-4 w-4" />
                      <span>Сформировать заявку</span>
                    </button>
                    <a
                      href={HOSPITAL_INFO.onlineBookingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      <span>Заказать напрямую на medic-service.by</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right: Rules checklist */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-7">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
                <FileText className="h-4 w-4" />
                <span>Памятка перед визитом</span>
              </div>

              <ul className="mt-5 space-y-4 text-sm text-slate-700">
                <li className="flex gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0068C9]" />
                  <div>
                    <div className="font-bold text-slate-950">Требования к направлению</div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                      Для бесплатного приёма требуется направление ЦРБ, областного или республиканского учреждения с <strong>подписью и печатью лечащего врача, заведующего отделением и печатью учреждения</strong>.
                    </p>
                  </div>
                </li>

                <li className="flex gap-3">
                  <FileText className="mt-0.5 h-5 w-5 shrink-0 text-[#0068C9]" />
                  <div>
                    <div className="font-bold text-slate-950">Необходимые документы</div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                      Паспорт (или документ, удостоверяющий личность; для детей до 14 лет — свидетельство о рождении) и имеющиеся результаты лабораторных / инструментальных исследований.
                    </p>
                  </div>
                </li>

                <li className="flex gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0068C9]" />
                  <div>
                    <div className="font-bold text-slate-950">График поликлиники</div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                      Будни: 8:00–16:12 (обед 13:00–13:30). Регистратура: 7:30–16:12. Колл-центр: 8:00–16:30.
                    </p>
                    <p className="mt-1.5 rounded-lg bg-[#EBF4FD] px-3 py-1.5 text-xs font-medium text-[#0052A3]">
                      С 1 апреля 2026 г. по четвергам: <strong>11:48–20:00</strong> (перерыв 15:00–15:30).
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* 30-min arrival alert */}
            <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <p className="text-xs leading-relaxed">
                <strong>Просьба о времени прибытия:</strong> настоятельно рекомендуем не обращаться в консультативную поликлинику ранее, чем за <strong>30 минут</strong> до назначенного времени приёма.
              </p>
            </div>

            {/* Direct call card */}
            <div className="rounded-3xl bg-[#0A2540] p-6 text-white">
              <h3 className="text-base font-bold">Телефоны для записи</h3>
              <div className="mt-4 space-y-3 text-sm tabular-nums">
                <div>
                  <div className="text-xs text-slate-400">Многоканальный колл-центр (8:00–16:30)</div>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 font-bold text-sky-300">
                    <a href="tel:+375175177755" className="inline-flex items-center gap-1.5 hover:text-sky-200">
                      <Phone className="h-3.5 w-3.5" />
                      +375 (17) 517-77-55
                    </a>
                    <a href="tel:+375445177745" className="hover:text-sky-200">
                      +375 (44) 517-77-45
                    </a>
                  </div>
                </div>
                <div className="border-t border-white/10 pt-3">
                  <div className="text-xs text-slate-400">Кабинет платных услуг</div>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 font-bold text-white">
                    <a href="tel:+375175155577" className="hover:text-sky-300">
                      +375 (17) 515-55-77
                    </a>
                    <a href="tel:+375445396381" className="hover:text-sky-300">
                      +375 (44) 539-63-81
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

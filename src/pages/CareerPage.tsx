import { useMemo, useState, type FormEvent } from 'react';
import {
  Briefcase,
  CheckCircle2,
  FileText,
  GraduationCap,
  Phone,
  Send,
} from 'lucide-react';
import {
  ABITURIENT_INFO,
  HR_HEAD_PHONE,
  HR_PHONE,
  VACANCIES,
  type VacancyCategory,
} from '../data/career';

type TabFilter = 'Все' | VacancyCategory;
const TABS: TabFilter[] = ['Все', 'Врачи', 'Средний медперсонал', 'Другие должности'];

export function CareerPage() {
  const [category, setCategory] = useState<TabFilter>('Все');
  const [sent, setSent] = useState(false);
  const [applicantName, setApplicantName] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantRole, setApplicantRole] = useState(VACANCIES[0].title);

  const filtered = useMemo(() => {
    if (category === 'Все') return VACANCIES;
    return VACANCIES.filter((v) => v.category === category);
  }, [category]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="bg-[#F7F9FC] pb-20">
      {/* Header */}
      <section className="border-b border-slate-200/80 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
                Карьера и обучение
              </span>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Вакансии и целевая подготовка
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Присоединяйтесь к команде одного из крупнейших клинических центров Беларуси — более 1 938 штатных ставок, 11 клинических кафедр БГМУ и современные операционные.
              </p>
            </div>
            <div className="rounded-2xl border border-[#0068C9]/20 bg-[#EBF4FD] px-5 py-3.5 text-sm tabular-nums">
              <div className="text-xs font-semibold text-[#0052A3]">Отдел кадров (трудоустройство)</div>
              <a
                href={`tel:${HR_PHONE.replace(/[^+\d]/g, '')}`}
                className="mt-1 inline-flex items-center gap-1.5 text-lg font-extrabold text-[#0A2540] hover:text-[#0068C9]"
              >
                <Phone className="h-4 w-4 text-[#0068C9]" />
                {HR_PHONE}
              </a>
              <div className="mt-0.5 text-[11px] text-slate-600">
                Начальник отдела кадров: {HR_HEAD_PHONE}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vacancies */}
      <section id="vacancies" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-[#0068C9]" />
                <h2 className="text-2xl font-extrabold text-slate-950">Открытые вакансии</h2>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {TABS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setCategory(t)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                      category === t
                        ? 'border-[#0068C9] bg-[#0068C9] text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {filtered.map((v) => (
                <div
                  key={v.title}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs transition hover:border-[#0068C9]/35"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-[10.5px] font-semibold text-slate-600">
                      {v.category}
                    </span>
                    <h3 className="mt-2 text-sm font-bold leading-snug text-slate-950">
                      {v.title}
                    </h3>
                    {v.note && <p className="mt-1 text-xs text-slate-500">{v.note}</p>}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setApplicantRole(v.title);
                      setSent(false);
                    }}
                    className="mt-3 w-fit text-xs font-semibold text-[#0068C9] hover:underline"
                  >
                    Откликнуться →
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Apply sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs">
              <h3 className="text-lg font-extrabold text-slate-950">Отклик на вакансию</h3>
              <p className="mt-1 text-xs text-slate-500">
                Просьба звонить по номеру отдела кадров {HR_PHONE} только по вопросам трудоустройства.
              </p>

              {sent ? (
                <div className="mt-5 rounded-2xl bg-emerald-50 p-5 text-center">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
                  <p className="mt-2 text-sm font-bold text-slate-900">Отклик подготовлен</p>
                  <p className="mt-1 text-xs text-slate-600">
                    Выбранная позиция: <strong>{applicantRole}</strong>. В демо-версии отправка не выполняется — позвоните по телефону {HR_PHONE}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-4 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    Отправить ещё
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">Должность</label>
                    <select
                      value={applicantRole}
                      onChange={(e) => setApplicantRole(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-[#0068C9] focus:outline-none"
                    >
                      {VACANCIES.map((v) => (
                        <option key={v.title} value={v.title}>
                          {v.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">Ваше ФИО *</label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Иванова Анна Сергеевна"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0068C9] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">Телефон *</label>
                    <input
                      type="tel"
                      required
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder="+375 (29) 000-00-00"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:border-[#0068C9] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0068C9] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0052A3]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Отправить отклик</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Abiturient / Target Training 2026 */}
      <section id="abiturient" className="mx-auto mt-14 max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#0A2540] p-7 text-white shadow-lg sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-sky-300">
                <GraduationCap className="h-4 w-4" />
                <span>Абитуриенту · 2026</span>
              </div>
              <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
                {ABITURIENT_INFO.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Приём документов для заключения договоров на целевую подготовку специалистов со средним специальным образованием по направлению «Здравоохранение»: <strong>{ABITURIENT_INFO.period}</strong>.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {ABITURIENT_INFO.specialties.map((sp) => (
                  <div
                    key={sp.name}
                    className="rounded-2xl border border-white/15 bg-white/10 p-4"
                  >
                    <div className="text-base font-bold text-white">{sp.name}</div>
                    <div className="mt-1 text-xs text-sky-200">{sp.base}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/5 p-5 lg:w-80">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300">
                <FileText className="h-4 w-4" />
                <span>Необходимые документы</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
                {ABITURIENT_INFO.documents.map((doc) => (
                  <li key={doc} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-white/15 pt-4 text-xs text-slate-300 tabular-nums">
                Консультация по целевому договору:{' '}
                <a href={`tel:${HR_PHONE.replace(/[^+\d]/g, '')}`} className="font-bold text-white hover:text-sky-300">
                  {HR_PHONE}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

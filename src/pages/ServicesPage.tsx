import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Check,
  Copy,
  CreditCard,
  Info,
  Phone,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  ERIP_PATH,
  FOREIGN_EXTRA_DIRECTIONS,
  INSURANCE_PARTNERS,
  PAID_HIGHLIGHTS,
  PAYMENT_METHODS,
  PRICE_DISCLAIMER,
  SERVICES,
  SERVICE_CATEGORIES_FOREIGN,
  SERVICE_CATEGORIES_RB,
  type CitizenshipType,
} from '../data/services';

const CITIZENSHIP_TABS: { id: CitizenshipType; label: string }[] = [
  { id: 'rb', label: 'Граждане РБ' },
  { id: 'cis', label: 'Граждане СНГ' },
  { id: 'foreign', label: 'Иностранные граждане' },
];

export function ServicesPage() {
  const [searchParams] = useSearchParams();
  const [citizenship, setCitizenship] = useState<CitizenshipType>('rb');
  const [category, setCategory] = useState('Все направления');
  const [query, setQuery] = useState(searchParams.get('search') || '');
  const [copiedErip, setCopiedErip] = useState(false);

  const categories = useMemo(() => {
    if (citizenship === 'foreign') return SERVICE_CATEGORIES_FOREIGN;
    if (citizenship === 'cis') return ['Все направления', 'Пластическая хирургия'];
    return SERVICE_CATEGORIES_RB;
  }, [citizenship]);

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter((s) => {
      if (!s.citizenship.includes(citizenship)) return false;
      if (category !== 'Все направления' && s.category !== category) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        (s.note?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [citizenship, category, query]);

  const handleCitizenshipChange = (next: CitizenshipType) => {
    setCitizenship(next);
    setCategory('Все направления');
  };

  const copyErip = async () => {
    try {
      await navigator.clipboard.writeText(ERIP_PATH);
      setCopiedErip(true);
      setTimeout(() => setCopiedErip(false), 2200);
    } catch {
      // clipboard fallback ignored
    }
  };

  return (
    <div className="bg-[#F7F9FC] pb-20">
      {/* Header */}
      <section className="border-b border-slate-200/80 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
                Платные услуги
              </span>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Услуги и ориентировочные цены
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                2 окна платных услуг с электронной очередью. Актуальные диапазоны стоимости в белорусских рублях (BYN) по данным minsk-okb.by.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm tabular-nums">
              <div className="text-xs text-slate-500">Запись на платные услуги</div>
              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 font-bold text-[#0068C9]">
                <a href="tel:+375175155577" className="hover:underline">
                  +375 (17) 515-55-77
                </a>
                <a href="tel:+375445396381" className="hover:underline">
                  +375 (44) 539-63-81
                </a>
              </div>
            </div>
          </div>

          {/* 3 Featured Paid Directions */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {PAID_HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200/80 bg-[#F7F9FC] p-5"
              >
                <h2 className="text-base font-bold text-slate-950">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                <a
                  href={`tel:${item.phone.replace(/[^+\d]/g, '')}`}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0068C9] tabular-nums hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {item.phone}
                </a>
              </div>
            ))}
          </div>

          {/* Plastic surgery center showcase */}
          <div className="mt-6 rounded-2xl border border-[#0068C9]/15 bg-gradient-to-r from-[#EBF4FD] to-white p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0068C9]">
                  Республиканский центр пластической хирургии
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                  Направления: <strong>маммопластика</strong>, <strong>мастопексия</strong>, <strong>ринопластика</strong>, <strong>блефаропластика</strong>, <strong>абдоминопластика</strong>, <strong>липосакция</strong>, <strong>отопластика</strong>, <strong>септопластика</strong> и интимная пластика.
                </p>
              </div>
              <a
                href="tel:+375447112382"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0068C9] px-5 py-2.5 text-sm font-semibold text-white tabular-nums transition hover:bg-[#0052A3]"
              >
                <Phone className="h-4 w-4" />
                <span>+375 (44) 711-23-82</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Price Table Section */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-8">
          {/* Citizenship switch + search */}
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-slate-100 p-1.5">
              {CITIZENSHIP_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleCitizenshipChange(tab.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    citizenship === tab.id
                      ? 'bg-white text-[#0068C9] shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Поиск услуги..."
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0068C9] focus:ring-4 focus:ring-[#0068C9]/10 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Category chips */}
          <div className="mt-5 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  category === cat
                    ? 'border-[#0068C9] bg-[#EBF4FD] text-[#0052A3]'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="mt-6 overflow-x-auto">
            {filteredServices.length === 0 ? (
              <div className="py-12 text-center text-sm text-slate-500">
                По вашему запросу услуги не найдены. Попробуйте сбросить фильтр.
              </div>
            ) : (
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <th className="py-3 pr-4">Наименование услуги</th>
                    <th className="py-3 px-4">Направление</th>
                    <th className="py-3 pl-4 text-right">Стоимость (BYN)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredServices.map((s) => (
                    <tr key={s.id} className="transition hover:bg-slate-50/80">
                      <td className="py-4 pr-4">
                        <div className="font-semibold text-slate-950">{s.name}</div>
                        {s.note && (
                          <div className="mt-0.5 text-xs text-slate-500">{s.note}</div>
                        )}
                      </td>
                      <td className="py-4 px-4">
                        <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                          {s.category}
                        </span>
                      </td>
                      <td className="py-4 pl-4 text-right font-bold whitespace-nowrap text-[#0A2540] tabular-nums">
                        от {s.priceFrom} до {s.priceTo}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {citizenship === 'foreign' && (
            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Все направления для иностранных граждан на сайте
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {FOREIGN_EXTRA_DIRECTIONS.map((dir) => (
                  <span
                    key={dir}
                    className="rounded-lg bg-white px-3 py-1 text-xs font-medium text-slate-700 border border-slate-200"
                  >
                    {dir}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Legal disclaimer */}
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200/70 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <p>{PRICE_DISCLAIMER}</p>
          </div>
        </div>
      </section>

      {/* Payment & ERIP + Insurance */}
      <section id="payment" className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Payment methods & ERIP */}
          <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
              <CreditCard className="h-4 w-4" />
              <span>Способы оплаты</span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-950">
              Как оплатить платные услуги
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {PAYMENT_METHODS.map((pm) => (
                <div key={pm.title} className="rounded-2xl bg-slate-50 p-4">
                  <h3 className="text-sm font-bold text-slate-950">{pm.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{pm.description}</p>
                </div>
              ))}
            </div>

            {/* ERIP path copy card */}
            <div className="mt-6 rounded-2xl border border-[#0068C9]/25 bg-[#EBF4FD]/60 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0052A3]">
                  Путь в дереве ЕРИП (по номеру договора)
                </div>
                <button
                  type="button"
                  onClick={copyErip}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0068C9] shadow-xs transition hover:bg-sky-50"
                >
                  {copiedErip ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Скопировано</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Копировать путь</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-2.5 text-sm font-medium leading-relaxed text-slate-900">
                {ERIP_PATH}
              </p>
            </div>
          </div>

          {/* Insurance / DMS */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-[#0A2540] p-6 text-white sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
                <ShieldCheck className="h-4 w-4" />
                <span>Страхование / ДМС</span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold">
                Работаем по полисам ДМС
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Обслуживание по договорам обязательного и добровольного медицинского страхования с ведущими страховыми организациями Республики Беларусь.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-2.5">
                {INSURANCE_PARTNERS.map((partner) => (
                  <div
                    key={partner}
                    className="flex items-center justify-center rounded-xl border border-white/15 bg-white/10 px-3 py-3 text-center text-xs font-bold tracking-wide text-white"
                  >
                    {partner}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-white/15 pt-5">
              <div className="text-xs text-slate-400">
                Страховые организации / ДМС (8:00–16:12, обед 13:00–13:30)
              </div>
              <a
                href="tel:+375445501020"
                className="mt-1.5 inline-flex items-center gap-2 text-lg font-extrabold text-sky-300 tabular-nums hover:text-sky-200"
              >
                <Phone className="h-4 w-4" />
                +375 (44) 550-10-20
              </a>
              <div className="mt-4">
                <Link
                  to="/booking"
                  className="inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#0A2540] transition hover:bg-sky-100"
                >
                  Перейти к записи
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

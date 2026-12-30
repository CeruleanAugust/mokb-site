import { useMemo, useState, type FormEvent } from 'react';
import {
  Bus,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Search,
  Send,
} from 'lucide-react';
import { HOSPITAL_INFO, PHONE_DIRECTORY } from '../data/hospital';
import { CampusMiniMap } from '../components/CampusMiniMap';

export function ContactsPage() {
  const [query, setQuery] = useState('');
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const [formSent, setFormSent] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderContact, setSenderContact] = useState('');
  const [message, setMessage] = useState('');

  const filteredPhones = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PHONE_DIRECTORY;
    return PHONE_DIRECTORY.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.note?.toLowerCase().includes(q) ?? false) ||
        p.phones.some((num) => num.includes(q))
    );
  }, [query]);

  const copyPhone = async (num: string) => {
    try {
      await navigator.clipboard.writeText(num);
      setCopiedPhone(num);
      setTimeout(() => setCopiedPhone(null), 1800);
    } catch {
      // ignore
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormSent(true);
  };

  const { lat, lng } = HOSPITAL_INFO.coordinates;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.012}%2C${lat - 0.008}%2C${lng + 0.012}%2C${lat + 0.008}&layer=mapnik&marker=${lat}%2C${lng}`;

  return (
    <div className="bg-[#F7F9FC] pb-20">
      {/* Header */}
      <section className="border-b border-slate-200/80 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
            Контактная информация
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Контакты и схема проезда
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-600">
            {HOSPITAL_INFO.fullName}
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/80 bg-[#F7F9FC] p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
                <MapPin className="h-4 w-4" />
                <span>Адрес</span>
              </div>
              <p className="mt-2 text-sm font-bold text-slate-950">{HOSPITAL_INFO.address}</p>
              <p className="mt-1 text-xs text-slate-500 tabular-nums">
                GPS: {lat}, {lng}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-[#F7F9FC] p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
                <Bus className="h-4 w-4" />
                <span>Общественный транспорт</span>
              </div>
              <p className="mt-2 text-sm font-medium text-slate-700">Автобусы из Минска:</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {HOSPITAL_INFO.buses.map((bus) => (
                  <span
                    key={bus}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-sm font-bold text-slate-900"
                  >
                    {bus}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-[#F7F9FC] p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
                <Mail className="h-4 w-4" />
                <span>Электронная почта и факс</span>
              </div>
              <a
                href={`mailto:${HOSPITAL_INFO.email}`}
                className="mt-2 block text-base font-bold text-[#0068C9] hover:underline"
              >
                {HOSPITAL_INFO.email}
              </a>
              <p className="mt-1 text-xs text-slate-600 tabular-nums">
                Факс: +375 (17) 265-21-26
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Campus Scheme */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <CampusMiniMap id="scheme" />
      </section>

      {/* Directory + Map */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Phone directory */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <h2 className="text-xl font-extrabold text-slate-950">
                  Телефонный справочник
                </h2>
                <div className="relative w-full sm:max-w-xs">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Поиск отдела или номера..."
                    className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0068C9] focus:ring-4 focus:ring-[#0068C9]/10 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 divide-y divide-slate-100">
                {filteredPhones.length === 0 ? (
                  <p className="py-8 text-center text-sm text-slate-500">
                    Ничего не найдено по запросу «{query}».
                  </p>
                ) : (
                  filteredPhones.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          {item.category}
                        </div>
                        <div className="mt-0.5 text-sm font-bold text-slate-950">{item.title}</div>
                        <div className="mt-0.5 text-xs text-slate-500">{item.hours}</div>
                        {item.note && (
                          <div className="mt-0.5 text-xs text-[#0052A3]">{item.note}</div>
                        )}
                      </div>

                      <div className="flex shrink-0 flex-col gap-1.5 sm:items-end">
                        {item.phones.map((num) => (
                          <div key={num} className="inline-flex items-center gap-1.5">
                            <a
                              href={`tel:${num.replace(/[^+\d]/g, '')}`}
                              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0068C9] tabular-nums hover:underline"
                            >
                              <Phone className="h-3.5 w-3.5" />
                              <span>{num}</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => copyPhone(num)}
                              title="Скопировать номер"
                              className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                            >
                              {copiedPhone === num ? (
                                <Check className="h-3.5 w-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="h-3.5 w-3.5" />
                              )}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right column: Map + Question Form */}
          <div className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs">
              <div className="aspect-[16/11] w-full bg-slate-100">
                <iframe
                  title="Карта расположения УЗ МОКБ"
                  src={osmEmbedUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-wrap gap-2.5 p-4">
                <a
                  href={HOSPITAL_INFO.yandexMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#0A2540] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#123354]"
                >
                  <span>Яндекс Карты</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={HOSPITAL_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Feedback form */}
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-7">
              <h2 className="text-xl font-extrabold text-slate-950">Задать вопрос</h2>
              <p className="mt-1 text-xs text-slate-500">
                Форма обратной связи для общих и справочных вопросов.
              </p>

              {formSent ? (
                <div className="mt-5 rounded-2xl bg-emerald-50 p-5 text-center">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
                  <p className="mt-2 text-sm font-bold text-slate-900">
                    Сообщение подготовлено
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    В демо-версии отправка не выполняется. Для официального обращения напишите на{' '}
                    <a href={`mailto:${HOSPITAL_INFO.email}`} className="font-semibold text-[#0068C9] underline">
                      {HOSPITAL_INFO.email}
                    </a>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSent(false);
                      setSenderName('');
                      setSenderContact('');
                      setMessage('');
                    }}
                    className="mt-4 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    Написать ещё
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Ваше имя *
                    </label>
                    <input
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Имя и фамилия"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0068C9] focus:ring-4 focus:ring-[#0068C9]/10 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Телефон или Email *
                    </label>
                    <input
                      type="text"
                      required
                      value={senderContact}
                      onChange={(e) => setSenderContact(e.target.value)}
                      placeholder="+375... или email@example.com"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0068C9] focus:ring-4 focus:ring-[#0068C9]/10 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      Сообщение *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Опишите ваш вопрос..."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0068C9] focus:ring-4 focus:ring-[#0068C9]/10 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0068C9] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0052A3]"
                  >
                    <Send className="h-4 w-4" />
                    <span>Отправить вопрос</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileCheck2,
  HelpCircle,
  MessageSquare,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  CITIZENS_FAQ,
  ENDOPROSTHETICS_INFO,
  ONE_WINDOW_DOCS,
} from '../data/citizens';
import { HOSPITAL_INFO } from '../data/hospital';

export function CitizensPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formSent, setFormSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <div className="bg-[#F7F9FC] pb-20">
      {/* Hero */}
      <section className="border-b border-slate-200/80 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
            Гражданам и обращения
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Одно окно, обращения и эндопротезирование
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
            Вся официальная информация раздела «Гражданам» с minsk-okb.by: административные процедуры, порядок подачи электронных обращений через обращения.бел, очередь на эндопротезирование и ответы на частые вопросы.
          </p>

          <div className="mt-7 flex flex-wrap gap-2.5">
            <a
              href="#one-window"
              className="rounded-full bg-[#0A2540] px-4 py-2 text-xs font-semibold text-white hover:bg-[#123354]"
            >
              Одно окно
            </a>
            <a
              href="#electronic"
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              Электронные обращения
            </a>
            <a
              href="#endoprosthetics"
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              Эндопротезирование
            </a>
            <a
              href="#faq"
              className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              Вопрос-ответ
            </a>
          </div>
        </div>
      </section>

      {/* One Window */}
      <section id="one-window" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
              <FileCheck2 className="h-4 w-4" />
              <span>Административные процедуры</span>
            </div>
            <h2 className="mt-1.5 text-2xl font-extrabold text-slate-950 sm:text-3xl">
              Служба «Одно окно»
            </h2>
          </div>
          <Link
            to="/about#leadership"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0068C9] hover:underline"
          >
            <span>График приёма администрацией</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ONE_WINDOW_DOCS.map((doc) => (
            <div
              key={doc.title}
              className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
            >
              <span className="inline-flex rounded-full bg-[#EBF4FD] px-2.5 py-0.5 text-[11px] font-semibold text-[#0052A3]">
                {doc.tag}
              </span>
              <h3 className="mt-3 text-base font-bold leading-snug text-slate-950">{doc.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">{doc.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Electronic appeals (обращения.бел) */}
      <section id="electronic" className="mx-auto mt-12 max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#0A2540] p-7 text-white shadow-lg sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-sky-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Закон РБ от 18.07.2011 № 300-З</span>
              </div>
              <h2 className="mt-4 text-2xl font-extrabold sm:text-3xl">
                Электронные обращения граждан и юрлиц
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                Со 2 января 2023 года официальные электронные обращения подаются исключительно через государственную единую (интегрированную) республиканскую информационную систему учёта и обработки обращений граждан и юридических лиц — <strong>обращения.бел</strong>.
              </p>
              <p className="mt-2 text-xs text-slate-400">
                Заявитель имеет право отозвать своё обращение до рассмотрения его по существу в письменной или электронной форме.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <a
                href="https://xn--80ab2anoq0a.xn--90ais/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-sky-400 px-6 py-3.5 text-sm font-bold text-[#0A2540] transition hover:bg-sky-300 lg:w-auto"
              >
                <span>Перейти на обращения.бел</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <span className="text-xs text-slate-400">
                Официальный портал Республики Беларусь
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Endoprosthetics */}
      <section id="endoprosthetics" className="mx-auto mt-12 max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
                <CalendarClock className="h-4 w-4" />
                <span>Лист ожидания</span>
              </div>
              <h2 className="mt-1.5 text-2xl font-extrabold text-slate-950 sm:text-3xl">
                {ENDOPROSTHETICS_INFO.title}
              </h2>
            </div>
            <div className="rounded-2xl bg-[#EBF4FD] px-4 py-2.5 text-xs font-semibold text-[#0052A3]">
              Комиссия: {ENDOPROSTHETICS_INFO.commissionSchedule}
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            {ENDOPROSTHETICS_INFO.howToEnroll}
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {ENDOPROSTHETICS_INFO.queueSummary.map((q) => (
              <div key={q.joint} className="rounded-2xl border border-slate-200 bg-[#F7F9FC] p-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Ориентир вызова на операцию
                </div>
                <h3 className="mt-1 text-lg font-extrabold text-slate-950">{q.joint}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{q.callingDate}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <p>{ENDOPROSTHETICS_INFO.warningQr}</p>
          </div>
        </div>
      </section>

      {/* FAQ + Ask Question */}
      <section id="faq" className="mx-auto mt-12 max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* FAQ accordion */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
              <HelpCircle className="h-4 w-4" />
              <span>Частые вопросы</span>
            </div>
            <h2 className="mt-1.5 text-2xl font-extrabold text-slate-950 sm:text-3xl">
              Вопрос-ответ
            </h2>

            <div className="mt-6 space-y-3">
              {CITIZENS_FAQ.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-slate-950 transition hover:bg-slate-50"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition ${
                          isOpen ? 'rotate-180 text-[#0068C9]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ask question form */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-7">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
                <MessageSquare className="h-4 w-4" />
                <span>Задать вопрос</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                Вопросы в рубрике «Вопрос-ответ» не являются официальным электронным обращением по Закону №300-З.
              </p>

              {formSent ? (
                <div className="mt-6 rounded-2xl bg-emerald-50 p-5 text-center">
                  <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
                  <p className="mt-2 text-sm font-bold text-slate-900">Вопрос сформирован</p>
                  <p className="mt-1 text-xs text-slate-600">
                    В демо-версии отправка не выполняется. Вы можете написать на{' '}
                    <a href={`mailto:${HOSPITAL_INFO.email}`} className="font-semibold text-[#0068C9] underline">
                      {HOSPITAL_INFO.email}
                    </a>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSent(false);
                      setName('');
                      setEmail('');
                      setAddress('');
                      setMessage('');
                    }}
                    className="mt-4 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    Новый вопрос
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">ФИО *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Фамилия Имя Отчество"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0068C9] focus:ring-4 focus:ring-[#0068C9]/10 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">E-mail *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0068C9] focus:ring-4 focus:ring-[#0068C9]/10 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">Адрес места жительства</label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Город / район"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0068C9] focus:ring-4 focus:ring-[#0068C9]/10 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">Сообщение *</label>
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

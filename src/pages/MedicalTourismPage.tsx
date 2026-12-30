import {
  CheckCircle2,
  ExternalLink,
  Globe,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  MEDICAL_PACKAGES,
  PARTNER_AGENCIES,
  TOURISM_STEPS,
} from '../data/medtourism';
import { assetUrl } from '../utils/assetUrl';

export function MedicalTourismPage() {
  return (
    <div className="bg-[#F7F9FC] pb-20">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0A2540] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-sky-300">
                <Globe className="h-3.5 w-3.5" />
                <span>Medical Tourism · Treatment in Belarus</span>
              </div>
              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-tight">
                Медицинский туризм в УЗ «МОКБ»
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                Минская областная клиническая больница — один из ведущих медицинских центров Беларуси для иностранных пациентов: сочетание высокотехнологичной хирургии, комплексной диагностики и реабилитации.
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">
                International patients receive full support: comprehensive diagnostics, minimally invasive &amp; robotic surgery, inpatient care, visa assistance, airport transfer, accommodation, and medical document translation.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="tel:+375445502028"
                  className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-6 py-3.5 text-sm font-bold text-[#0A2540] transition hover:bg-sky-300 tabular-nums"
                >
                  <Phone className="h-4 w-4" />
                  <span>+375 (44) 550-20-28</span>
                </a>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-3 text-xs font-medium text-slate-200">
                  <MessageCircle className="h-4 w-4 text-sky-300" />
                  <span>Viber / WhatsApp · 8:00–16:12 (обед 13:30–14:00)</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/5 shadow-2xl">
                <img
                  src={assetUrl('images/med-tourism.jpg')}
                  alt="Современный зал ожидания и консультаций для иностранных пациентов"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
            Комплексные программы
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            Пакеты диагностики и лечения для иностранных граждан
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Включают консультации врачей-специалистов, диагностику, круглосуточный стационар и расходные материалы. Точную стоимость уточняйте по телефону координатора.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {MEDICAL_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#EBF4FD] px-3 py-1 text-xs font-semibold text-[#0052A3]">
                    {pkg.specialty}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    Длительность: {pkg.duration}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-extrabold text-slate-950">{pkg.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{pkg.summary}</p>

                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  {pkg.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0068C9]" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                {pkg.priceRange ? (
                  <div className="text-sm font-extrabold text-[#0A2540] tabular-nums">
                    {pkg.priceRange}
                  </div>
                ) : (
                  <div className="text-xs font-medium text-slate-500">
                    Расчёт стоимости по мед. документам
                  </div>
                )}
                <a
                  href="tel:+375445502028"
                  className="text-xs font-semibold text-[#0068C9] hover:underline"
                >
                  Уточнить детали →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-10">
          <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
            Организация поездки через партнёров
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Официальные партнёрские агентства берут на себя все организационные этапы медицинского тура.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TOURISM_STEPS.map((st) => (
              <div key={st.step} className="relative rounded-2xl bg-[#F7F9FC] p-5">
                <div className="font-display text-2xl font-extrabold text-[#0068C9]/30 tabular-nums">
                  {st.step}
                </div>
                <h3 className="mt-2 text-base font-bold text-slate-950">{st.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{st.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Official Partner Agencies */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
              Аккредитованные партнёры
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Официальные агентства ({PARTNER_AGENCIES.length})
            </h2>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PARTNER_AGENCIES.map((agency) => (
            <div
              key={agency.name}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs"
            >
              <div>
                <h3 className="text-base font-bold leading-snug text-slate-950">{agency.name}</h3>
                <div className="mt-4 space-y-2 text-sm">
                  <a
                    href={`tel:${agency.phone.replace(/[^+\d]/g, '')}`}
                    className="flex items-center gap-2 font-semibold text-[#0068C9] tabular-nums hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    <span>{agency.phone}</span>
                  </a>
                  {agency.extraPhones && (
                    <div className="pl-5 text-xs text-slate-500 tabular-nums">
                      {agency.extraPhones.join(' · ')}
                    </div>
                  )}
                  <a
                    href={`mailto:${agency.email}`}
                    className="flex items-center gap-2 text-xs text-slate-600 hover:text-slate-950"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span className="truncate">{agency.email}</span>
                  </a>
                </div>
                {agency.note && (
                  <div className="mt-3 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-medium text-emerald-800">
                    {agency.note}
                  </div>
                )}
              </div>

              <div className="mt-5 border-t border-slate-100 pt-3">
                <a
                  href={`https://${agency.website}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 transition hover:text-[#0068C9]"
                >
                  <span>{agency.website}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

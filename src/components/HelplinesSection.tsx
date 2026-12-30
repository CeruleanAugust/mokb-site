import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  HeartHandshake,
  PhoneCall,
  ShieldAlert,
} from 'lucide-react';
import { HELPLINES } from '../data/hospital';

export function HelplinesSection() {
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);

  const featured = HELPLINES.find((h) => h.isFeatured) ?? HELPLINES[0];
  const secondary = HELPLINES.filter((h) => h.id !== featured.id);

  const handleCopy = async (num: string) => {
    try {
      await navigator.clipboard.writeText(num);
      setCopiedPhone(num);
      setTimeout(() => setCopiedPhone(null), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <section
      id="helplines"
      className="relative scroll-mt-24 border-y border-sky-200/70 bg-gradient-to-br from-[#EEF5FC] via-[#F7FAFE] to-[#E6F1FC] py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact header */}
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#0068C9]/20 bg-white px-3 py-1 text-[11px] font-bold text-[#0052A3] shadow-2xs">
              <HeartHandshake className="h-3.5 w-3.5 text-[#0068C9]" />
              <span>Важные телефоны поддержки</span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
              Экстренная помощь и горячие линии
            </h2>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-emerald-200/70 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 sm:inline-flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>Линии доверия работают 24/7</span>
          </div>
        </div>

        {/* Tight md:grid-cols-12 layout so 133 + 4 cards fit cleanly even at 923px */}
        <div className="mt-6 grid gap-4 md:grid-cols-12">
          {/* Left 5 cols: Featured 133 */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#004A99] via-[#0068C9] to-[#0A2540] p-6 text-white shadow-[0_18px_42px_rgba(0,74,153,0.26)] md:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-sky-300/20 blur-3xl"
            />
            <div className="relative">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/12 px-2.5 py-1 text-[10.5px] font-semibold text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>24/7 · Бесплатно · Анонимно</span>
              </div>
              <h3 className="mt-3.5 text-lg font-extrabold leading-snug text-white lg:text-xl">
                {featured.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-sky-100/90 sm:text-sm">
                Единый короткий номер психологической помощи в кризисной ситуации. Звонок с мобильного и стационарного телефонов бесплатный.
              </p>
            </div>

            <div className="relative mt-6">
              <div className="flex items-center gap-2.5">
                <a
                  href="tel:133"
                  className="group inline-flex flex-1 items-center justify-center gap-2.5 rounded-2xl bg-white px-5 py-3 text-[#004A99] shadow-lg transition hover:bg-sky-50"
                >
                  <PhoneCall className="h-6 w-6 shrink-0 text-[#0068C9] transition group-hover:rotate-12" />
                  <span className="font-display text-4xl font-extrabold tracking-tight tabular-nums lg:text-5xl">
                    133
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('133')}
                  aria-label="Скопировать номер 133"
                  className="inline-flex h-[64px] w-12 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-white/10 text-white transition hover:bg-white/20 lg:h-[72px]"
                >
                  {copiedPhone === '133' ? (
                    <Check className="h-5 w-5 text-emerald-300" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right 7 cols: Compact 2x2 grid */}
          <div className="grid gap-3 sm:grid-cols-2 md:col-span-7">
            {secondary.map((line) => {
              const isHospital = Boolean(line.isHospital);
              return (
                <div
                  key={line.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4 shadow-xs transition hover:shadow-md ${
                    isHospital
                      ? 'border-[#0A2540]/25 bg-white ring-1 ring-[#0A2540]/10'
                      : 'border-slate-200/90 bg-white'
                  }`}
                >
                  <div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
                        isHospital
                          ? 'bg-[#0A2540] text-white'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {isHospital ? (
                        <Clock className="h-2.5 w-2.5" />
                      ) : (
                        <ShieldAlert className="h-2.5 w-2.5" />
                      )}
                      <span>{isHospital ? 'Горячая линия МОКБ' : line.hours}</span>
                    </span>
                    <h3 className="mt-2.5 text-[13.5px] font-bold leading-snug text-slate-950 lg:text-[14.5px]">
                      {line.title}
                    </h3>
                    {line.subtitle && (
                      <p className="mt-1 text-[11.5px] leading-snug text-slate-500">
                        {isHospital ? line.hours : line.subtitle}
                      </p>
                    )}
                  </div>

                  <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-2.5 tabular-nums">
                    {line.phones.map((phone) => (
                      <div key={phone} className="flex items-center justify-between gap-1.5">
                        <a
                          href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                          className={`inline-flex items-center gap-1.5 text-[14px] font-extrabold tracking-tight transition hover:underline lg:text-[15px] ${
                            isHospital ? 'text-[#0A2540]' : 'text-[#0068C9]'
                          }`}
                        >
                          <PhoneCall className="h-3.5 w-3.5 shrink-0 opacity-80" />
                          <span>{phone}</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy(phone)}
                          title="Скопировать номер"
                          aria-label={`Скопировать ${phone}`}
                          className="rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                        >
                          {copiedPhone === phone ? (
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { MokbLogo } from './MokbLogo';
import { HOSPITAL_INFO, OFFICIAL_PORTALS } from '../data/hospital';

const SOCIALS = [
  { label: 'Telegram', url: 'https://t.me/minsk_okb' },
  { label: 'Instagram', url: 'https://www.instagram.com/' },
  { label: 'VK', url: 'https://vk.com/' },
  { label: 'YouTube', url: 'https://www.youtube.com/' },
  { label: 'OK', url: 'https://ok.ru/' },
];

export function Footer() {
  return (
    <footer className="bg-[#0A2540] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <MokbLogo variant="white" showSubtitle />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-300/90">
              {HOSPITAL_INFO.fullName}. Высокотехнологичная специализированная медицинская помощь с 1799 года.
            </p>
            <div className="mt-6 space-y-2.5 text-sm">
              <a
                href={HOSPITAL_INFO.yandexMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-2.5 text-slate-300 transition hover:text-white"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{HOSPITAL_INFO.address}</span>
              </a>
              <a
                href={`mailto:${HOSPITAL_INFO.email}`}
                className="flex items-center gap-2.5 text-slate-300 transition hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-sky-400" />
                <span>{HOSPITAL_INFO.email}</span>
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/50 hover:bg-white/10 hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 1 */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Больница
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="transition hover:text-white">
                  Об учреждении
                </Link>
              </li>
              <li>
                <Link to="/about#leadership" className="transition hover:text-white">
                  Администрация
                </Link>
              </li>
              <li>
                <Link to="/departments" className="transition hover:text-white">
                  Все отделения
                </Link>
              </li>
              <li>
                <Link to="/news" className="transition hover:text-white">
                  Новости
                </Link>
              </li>
              <li>
                <Link to="/career" className="transition hover:text-white">
                  Вакансии и абитуриенту
                </Link>
              </li>
              <li>
                <Link to="/contacts" className="transition hover:text-white">
                  Контакты и схема
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Пациентам
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/booking" className="transition hover:text-white">
                  Онлайн-талон и правила записи
                </Link>
              </li>
              <li>
                <Link to="/citizens" className="transition hover:text-white">
                  Гражданам и Одно окно
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition hover:text-white">
                  Платные услуги и цены (BYN)
                </Link>
              </li>
              <li>
                <Link to="/services#payment" className="transition hover:text-white">
                  Оплата через ЕРИП и ДМС
                </Link>
              </li>
              <li>
                <Link to="/medical-tourism" className="transition hover:text-white">
                  Медицинский туризм
                </Link>
              </li>
              <li>
                <a
                  href={HOSPITAL_INFO.onlineBookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sky-300 transition hover:text-sky-200"
                >
                  <span>Официальный сервис талонов</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Key phones */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Ключевые телефоны
            </h3>
            <ul className="mt-4 space-y-3 text-sm tabular-nums">
              <li>
                <div className="text-xs text-slate-400">Регистратура / колл-центр</div>
                <a
                  href="tel:+375175177755"
                  className="mt-0.5 inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-sky-300"
                >
                  <Phone className="h-3.5 w-3.5 text-sky-400" />
                  +375 (17) 517-77-55
                </a>
              </li>
              <li>
                <div className="text-xs text-slate-400">Платные услуги</div>
                <a
                  href="tel:+375175155577"
                  className="mt-0.5 inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-sky-300"
                >
                  <Phone className="h-3.5 w-3.5 text-sky-400" />
                  +375 (17) 515-55-77
                </a>
              </li>
              <li>
                <div className="text-xs text-slate-400">Иностранным гражданам</div>
                <a
                  href="tel:+375445502028"
                  className="mt-0.5 inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-sky-300"
                >
                  <Phone className="h-3.5 w-3.5 text-sky-400" />
                  +375 (44) 550-20-28
                </a>
              </li>
              <li>
                <div className="text-xs text-slate-400">«Горячая» линия УЗ «МОКБ»</div>
                <a
                  href="tel:+375172652004"
                  className="mt-0.5 inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-sky-300"
                >
                  <Phone className="h-3.5 w-3.5 text-sky-400" />
                  +375 (17) 265-20-04
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Official state portals — clean understated bar */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Официальные государственные ресурсы
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-300/80">
            {OFFICIAL_PORTALS.map((portal) => (
              <a
                key={portal.name}
                href={portal.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition hover:text-white"
              >
                <span>{portal.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© 2010–2026 УЗ «Минская областная клиническая больница»</p>
          <p>
            Оригинальный источник данных:{' '}
            <a
              href="https://minsk-okb.by/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-300 underline decoration-white/25 underline-offset-2 transition hover:text-white"
            >
              minsk-okb.by
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

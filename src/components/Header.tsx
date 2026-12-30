import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  CalendarCheck,
  Clock,
  Eye,
  MapPin,
  Menu,
  Phone,
  Search,
  X,
} from 'lucide-react';
import { MokbLogo } from './MokbLogo';
import { HOSPITAL_INFO } from '../data/hospital';
import { useAccessibility } from '../context/AccessibilityContext';

interface HeaderProps {
  onOpenSearch: () => void;
}

const NAV_ITEMS = [
  { to: '/about', label: 'О больнице' },
  { to: '/departments', label: 'Отделения' },
  { to: '/services', label: 'Услуги и цены' },
  { to: '/citizens', label: 'Гражданам' },
  { to: '/medical-tourism', label: 'Медтуризм' },
  { to: '/news', label: 'Новости' },
  { to: '/contacts', label: 'Контакты' },
];

export function Header({ onOpenSearch }: HeaderProps) {
  const [noticeVisible, setNoticeVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { enabled: a11yEnabled, toggleEnabled: toggleA11y } = useAccessibility();

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md">
      {/* Dismissible compact schedule announcement */}
      {noticeVisible && (
        <div className="bg-[#0A2540] text-white">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
            <div className="flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 shrink-0 text-sky-300" />
              <p className="leading-snug">
                <span className="font-semibold text-sky-200">{HOSPITAL_INFO.scheduleNotice.title}: </span>
                <span className="text-slate-100">{HOSPITAL_INFO.scheduleNotice.text}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setNoticeVisible(false)}
              aria-label="Скрыть уведомление"
              className="shrink-0 rounded p-1 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Utility bar (desktop) */}
      <div className="hidden border-b border-slate-100 bg-slate-50/90 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-1.5 text-xs text-slate-600 lg:px-8">
          <div className="flex items-center gap-4">
            <a
              href={HOSPITAL_INFO.yandexMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition hover:text-[#0068C9]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#0068C9]" />
              <span>{HOSPITAL_INFO.addressShort}</span>
            </a>
            <span className="h-3 w-px bg-slate-200" />
            <div className="flex items-center gap-3.5 tabular-nums">
              <a
                href="tel:+375175177755"
                className="inline-flex items-center gap-1 transition hover:text-[#0068C9]"
              >
                <Phone className="h-3.5 w-3.5 text-slate-400" />
                <span className="font-semibold text-slate-800">+375 (17) 517-77-55</span>
                <span className="text-slate-400">регистратура</span>
              </a>
              <a
                href="tel:+375175155577"
                className="inline-flex items-center gap-1 transition hover:text-[#0068C9]"
              >
                <span className="font-semibold text-slate-800">+375 (17) 515-55-77</span>
                <span className="text-slate-400">платные</span>
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/career#vacancies"
              className="font-medium text-slate-600 transition hover:text-[#0068C9]"
            >
              Вакансии
            </Link>
            <Link
              to="/career#abiturient"
              className="font-medium text-slate-600 transition hover:text-[#0068C9]"
            >
              Абитуриенту
            </Link>
            <span className="h-3 w-px bg-slate-200" />
            <Link
              to="/#helplines"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0068C9]/20 bg-[#EBF4FD] px-2.5 py-0.5 text-[11px] font-semibold text-[#0052A3] transition hover:bg-sky-100"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>Экстренная помощь:</span>
              <span className="font-extrabold tabular-nums">133</span>
            </Link>
            <button
              type="button"
              onClick={toggleA11y}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium transition ${
                a11yEnabled
                  ? 'bg-[#0A2540] text-white'
                  : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Слабовидящим</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main sticky nav bar */}
      <div className="border-b border-slate-200/80 shadow-[0_1px_12px_rgba(10,37,64,0.04)]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[68px] sm:px-6 lg:px-8">
          <Link to="/" className="shrink-0 focus:outline-none">
            <MokbLogo variant="blue" showSubtitle />
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Основная навигация" className="hidden items-center gap-0.5 xl:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-3 py-2 text-[13.5px] font-medium whitespace-nowrap transition ${
                    isActive
                      ? 'bg-[#EBF4FD] font-semibold text-[#0068C9]'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Поиск по сайту"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={toggleA11y}
              aria-label="Версия для слабовидящих"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 lg:hidden"
            >
              <Eye className="h-4 w-4" />
            </button>

            <Link
              to="/booking"
              className="hidden items-center gap-2 rounded-full bg-[#0068C9] px-4 py-2.5 text-sm font-semibold whitespace-nowrap text-white shadow-sm transition hover:bg-[#0052A3] sm:inline-flex"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>Онлайн-талон</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 transition hover:bg-slate-50 xl:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet drawer */}
      {mobileOpen && (
        <div className="border-b border-slate-200 bg-white shadow-xl xl:hidden">
          <div className="mx-auto max-w-7xl space-y-4 px-4 py-5 sm:px-6">
            <nav className="grid gap-1 sm:grid-cols-2">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#EBF4FD] font-semibold text-[#0068C9]'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/career#vacancies"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Вакансии и Абитуриенту
              </Link>
              <Link
                to="/#helplines"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl bg-[#EBF4FD] px-4 py-2.5 text-sm font-bold text-[#0052A3]"
              >
                Экстренная помощь: 133
              </Link>
            </nav>

            <div className="grid gap-2 border-t border-slate-100 pt-4 sm:grid-cols-2">
              <a
                href="tel:+375175177755"
                className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5 text-sm"
              >
                <span className="text-slate-500">Регистратура</span>
                <span className="font-semibold text-slate-900 tabular-nums">+375 (17) 517-77-55</span>
              </a>
              <a
                href="tel:+375175155577"
                className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5 text-sm"
              >
                <span className="text-slate-500">Платные услуги</span>
                <span className="font-semibold text-slate-900 tabular-nums">+375 (17) 515-55-77</span>
              </a>
            </div>

            <Link
              to="/booking"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0068C9] px-5 py-3 text-sm font-semibold text-white"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>Онлайн-талон и запись</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

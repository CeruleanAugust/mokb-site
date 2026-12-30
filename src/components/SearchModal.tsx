import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  Building2,
  CreditCard,
  Newspaper,
  Phone,
  Search,
  X,
} from 'lucide-react';
import { DEPARTMENTS } from '../data/departments';
import { SERVICES } from '../data/services';
import { PHONE_DIRECTORY } from '../data/hospital';
import { NEWS_ITEMS } from '../data/news';
import { VACANCIES } from '../data/career';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        departments: DEPARTMENTS.slice(0, 4),
        services: SERVICES.slice(0, 3),
        contacts: PHONE_DIRECTORY.slice(0, 2),
        news: NEWS_ITEMS.slice(0, 2),
        vacancies: [],
      };
    }

    return {
      departments: DEPARTMENTS.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q) ||
          d.bookingNote.toLowerCase().includes(q)
      ).slice(0, 5),
      services: SERVICES.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          (s.note?.toLowerCase().includes(q) ?? false)
      ).slice(0, 5),
      contacts: PHONE_DIRECTORY.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.phones.some((p) => p.includes(q))
      ).slice(0, 4),
      news: NEWS_ITEMS.filter(
        (n) => n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q)
      ).slice(0, 3),
      vacancies: VACANCIES.filter(
        (v) => v.title.toLowerCase().includes(q) || v.category.toLowerCase().includes(q)
      ).slice(0, 3),
    };
  }, [query]);

  if (!open) return null;

  const hasResults =
    results.departments.length > 0 ||
    results.services.length > 0 ||
    results.contacts.length > 0 ||
    results.news.length > 0 ||
    results.vacancies.length > 0;

  const go = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/50 px-4 pt-16 backdrop-blur-sm sm:pt-24"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-4">
          <Search className="h-5 w-5 shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по отделениям, услугам, ценам, телефонам и новостям..."
            className="w-full bg-transparent text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть поиск"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-3 sm:p-4">
          {!query && (
            <div className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Популярные разделы
            </div>
          )}

          {!hasResults ? (
            <div className="py-10 text-center">
              <p className="text-sm font-medium text-slate-700">По запросу «{query}» ничего не найдено</p>
              <p className="mt-1 text-xs text-slate-500">
                Попробуйте ввести: «урология», «МРТ», «блефаропластика», «регистратура»
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {results.departments.length > 0 && (
                <div>
                  <div className="mb-1.5 flex items-center gap-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <Building2 className="h-3.5 w-3.5" />
                    <span>Отделения</span>
                  </div>
                  <div className="space-y-1">
                    {results.departments.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => go(`/departments?search=${encodeURIComponent(d.name)}`)}
                        className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-50"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-slate-900">{d.name}</div>
                          <div className="truncate text-xs text-slate-500">{d.description}</div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-300" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.services.length > 0 && (
                <div>
                  <div className="mb-1.5 flex items-center gap-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <CreditCard className="h-3.5 w-3.5" />
                    <span>Платные услуги и цены</span>
                  </div>
                  <div className="space-y-1">
                    {results.services.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => go(`/services?search=${encodeURIComponent(s.name)}`)}
                        className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-50"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-slate-900">{s.name}</div>
                          <div className="text-xs text-slate-500">{s.category}</div>
                        </div>
                        <div className="shrink-0 text-xs font-semibold text-[#0068C9] tabular-nums">
                          от {s.priceFrom} BYN
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.contacts.length > 0 && (
                <div>
                  <div className="mb-1.5 flex items-center gap-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <Phone className="h-3.5 w-3.5" />
                    <span>Телефоны и контакты</span>
                  </div>
                  <div className="space-y-1">
                    {results.contacts.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => go('/contacts')}
                        className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-50"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-slate-900">{c.title}</div>
                          <div className="text-xs text-slate-500">{c.hours}</div>
                        </div>
                        <div className="shrink-0 text-xs font-semibold text-slate-700 tabular-nums">
                          {c.phones[0]}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.news.length > 0 && (
                <div>
                  <div className="mb-1.5 flex items-center gap-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <Newspaper className="h-3.5 w-3.5" />
                    <span>Новости</span>
                  </div>
                  <div className="space-y-1">
                    {results.news.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => go('/news')}
                        className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-50"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-slate-900">{n.title}</div>
                          <div className="truncate text-xs text-slate-500">{n.summary}</div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-300" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.vacancies.length > 0 && (
                <div>
                  <div className="mb-1.5 flex items-center gap-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <Briefcase className="h-3.5 w-3.5" />
                    <span>Вакансии</span>
                  </div>
                  <div className="space-y-1">
                    {results.vacancies.map((v) => (
                      <button
                        key={v.title}
                        type="button"
                        onClick={() => go('/career#vacancies')}
                        className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-slate-50"
                      >
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-slate-900">{v.title}</div>
                          <div className="text-xs text-slate-500">{v.category}</div>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-slate-300" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-5 py-2.5 text-xs text-slate-500">
          <span>Нажмите Esc, чтобы закрыть</span>
          <span className="hidden sm:inline">Ctrl + K / ⌘K для быстрого поиска</span>
        </div>
      </div>
    </div>
  );
}

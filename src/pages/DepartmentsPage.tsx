import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  MapPin,
  Phone,
  Search,
  X,
} from 'lucide-react';
import {
  DEPARTMENTS,
  DEPARTMENT_PROFILE_LABELS,
  type Department,
  type DepartmentProfile,
} from '../data/departments';
import { findDepartmentLocations } from '../data/campusMap';
import { CampusMiniMap } from '../components/CampusMiniMap';

type FilterTab = 'all' | DepartmentProfile;

export function DepartmentsPage() {
  const [searchParams] = useSearchParams();
  const initialProfile = (searchParams.get('profile') as FilterTab) || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [profile, setProfile] = useState<FilterTab>(
    ['all', 'surgical', 'therapeutic', 'diagnostic', 'other'].includes(initialProfile)
      ? initialProfile
      : 'all'
  );
  const [query, setQuery] = useState(initialSearch);
  const [selected, setSelected] = useState<Department | null>(null);

  const counts = useMemo(
    () => ({
      all: DEPARTMENTS.length,
      surgical: DEPARTMENTS.filter((d) => d.profile === 'surgical').length,
      therapeutic: DEPARTMENTS.filter((d) => d.profile === 'therapeutic').length,
      diagnostic: DEPARTMENTS.filter((d) => d.profile === 'diagnostic').length,
      other: DEPARTMENTS.filter((d) => d.profile === 'other').length,
    }),
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DEPARTMENTS.filter((d) => {
      if (profile !== 'all' && d.profile !== profile) return false;
      if (!q) return true;
      return (
        d.name.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        (d.badge?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [profile, query]);

  const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'all', label: 'Все отделения', count: counts.all },
    { id: 'surgical', label: 'Хирургический', count: counts.surgical },
    { id: 'therapeutic', label: 'Терапевтический', count: counts.therapeutic },
    { id: 'diagnostic', label: 'Диагностический', count: counts.diagnostic },
    { id: 'other', label: 'Поликлиника и приёмное', count: counts.other },
  ];

  return (
    <div className="bg-[#F7F9FC] pb-20">
      {/* Header */}
      <section className="border-b border-slate-200/80 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
                Структура больницы
              </span>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
                Отделения УЗ «МОКБ»
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Вместо громоздкого меню — удобный каталог всех {DEPARTMENTS.length} подразделений
                с мгновенным поиском, фильтрами по профилю и прямыми контактами.
              </p>
            </div>
            <a
              href="#campus-map"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#0068C9]/30 bg-[#EBF4FD] px-5 py-2.5 text-sm font-semibold text-[#0052A3] transition hover:bg-sky-100"
            >
              <MapPin className="h-4 w-4" />
              <span>Найти на схеме корпусов</span>
            </a>
          </div>

          {/* Search & tabs */}
          <div className="mt-8 space-y-4">
            <div className="relative max-w-xl">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Найти отделение (например: урология, МРТ, кардиология, ЭВЛО)..."
                className="w-full rounded-2xl border border-slate-300 bg-white py-3.5 pr-10 pl-11 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0068C9] focus:ring-4 focus:ring-[#0068C9]/10 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Очистить поиск"
                  className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setProfile(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    profile === tab.id
                      ? 'border-[#0068C9] bg-[#0068C9] text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] tabular-nums ${
                      profile === tab.id
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <p className="text-base font-semibold text-slate-900">Отделения не найдены</p>
            <p className="mt-1 text-sm text-slate-500">
              Попробуйте изменить поисковый запрос или выбрать другой профиль.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setProfile('all');
              }}
              className="mt-4 rounded-full bg-[#EBF4FD] px-5 py-2 text-sm font-semibold text-[#0068C9] hover:bg-sky-100"
            >
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((dept) => (
              <button
                key={dept.id}
                type="button"
                onClick={() => setSelected(dept)}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-[#0068C9]/40 hover:shadow-md"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {DEPARTMENT_PROFILE_LABELS[dept.profile]}
                    </span>
                    {dept.badge && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${
                          dept.badge.includes('Республиканский')
                            ? 'bg-amber-50 text-amber-800 border border-amber-200/70'
                            : dept.badge.includes('Без направления')
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-[#EBF4FD] text-[#0052A3]'
                        }`}
                      >
                        {dept.badge}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2.5 text-base font-bold leading-snug text-slate-950 group-hover:text-[#0068C9]">
                    {dept.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{dept.description}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                  <span className="font-semibold text-slate-700 tabular-nums">{dept.phone}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#0068C9]">
                    <span>Подробнее</span>
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Interactive Campus Mini-Map */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <CampusMiniMap id="campus-map" />
      </section>

      {/* Detail modal */}
      {selected && (() => {
        const locations = findDepartmentLocations(selected.name);
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <div
              className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
                    {DEPARTMENT_PROFILE_LABELS[selected.profile]}
                  </span>
                  <h3 className="mt-1.5 text-xl font-extrabold text-slate-950 sm:text-2xl">
                    {selected.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Закрыть"
                  className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {selected.badge && (
                <div className="mt-3 inline-flex rounded-full bg-[#EBF4FD] px-3 py-1 text-xs font-semibold text-[#0052A3]">
                  {selected.badge}
                </div>
              )}

              <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                {selected.description}
              </p>

              <div className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm">
                {locations.length > 0 && (
                  <div className="border-b border-slate-200 pb-3">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-[#0068C9]" />
                      <span>Расположение на схеме больницы</span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {locations.map((loc, i) => (
                        <span
                          key={`${loc.buildingId}-${loc.floorLabel}-${i}`}
                          className="inline-flex items-center rounded-lg border border-[#0068C9]/20 bg-[#EBF4FD] px-2.5 py-1 text-xs font-semibold text-[#0052A3]"
                        >
                          {loc.buildingName} · {loc.floorLabel}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <div>
                  <div className="text-xs font-semibold text-slate-500">Порядок записи и обращения</div>
                  <div className="mt-1 font-medium text-slate-900">{selected.bookingNote}</div>
                </div>
                <div className="border-t border-slate-200 pt-3">
                  <div className="text-xs font-semibold text-slate-500">Контактный телефон</div>
                  <a
                    href={`tel:${selected.phone.replace(/[^+\d]/g, '')}`}
                    className="mt-1 inline-flex items-center gap-2 text-base font-bold text-[#0068C9] tabular-nums hover:underline"
                  >
                    <Phone className="h-4 w-4" />
                    <span>{selected.phone}</span>
                  </a>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/booking"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0068C9] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0052A3]"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>Записаться на приём</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Закрыть
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

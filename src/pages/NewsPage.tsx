import { useMemo, useState } from 'react';
import { ArrowRight, Newspaper, X } from 'lucide-react';
import { NEWS_ITEMS, type NewsCategory, type NewsItem } from '../data/news';
import { assetUrl } from '../utils/assetUrl';

type CategoryFilter = 'Все' | NewsCategory;

const CATEGORIES: CategoryFilter[] = ['Все', 'Медицина', 'События', 'Профилактика'];

const TONE_GRADIENTS: Record<NewsItem['tone'], string> = {
  blue: 'from-[#0068C9] via-[#0B5394] to-[#0A2540]',
  navy: 'from-[#163A5F] via-[#0E2F50] to-[#071B30]',
  sky: 'from-[#0EA5E9] via-[#0284C7] to-[#075985]',
  teal: 'from-[#0F766E] via-[#115E59] to-[#0D3F3D]',
};

export function NewsPage() {
  const [category, setCategory] = useState<CategoryFilter>('Все');
  const [selected, setSelected] = useState<NewsItem | null>(null);

  const filtered = useMemo(() => {
    if (category === 'Все') return NEWS_ITEMS;
    return NEWS_ITEMS.filter((n) => n.category === category);
  }, [category]);

  const featuredItem = filtered.find((n) => n.featured) || filtered[0];
  const restItems = filtered.filter((n) => n.id !== featuredItem?.id);

  return (
    <div className="bg-[#F7F9FC] pb-20">
      {/* Header */}
      <section className="border-b border-slate-200/80 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#0068C9]">
            Пресс-центр
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Новости УЗ «МОКБ»
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Актуальные сообщения, клинические достижения, научно-практические конференции и профилактические акции.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  category === cat
                    ? 'border-[#0068C9] bg-[#0068C9] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        {/* Featured article */}
        {featuredItem && (
          <article
            onClick={() => setSelected(featuredItem)}
            className="group mb-8 grid cursor-pointer overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition hover:shadow-lg lg:grid-cols-12"
          >
            <div className="relative min-h-[240px] overflow-hidden bg-slate-900 lg:col-span-5">
              {featuredItem.image ? (
                <img
                  src={assetUrl(featuredItem.image)}
                  alt={featuredItem.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              ) : (
                <div
                  className={`flex h-full w-full flex-col justify-between bg-gradient-to-br p-8 text-white ${TONE_GRADIENTS[featuredItem.tone]}`}
                >
                  <Newspaper className="h-10 w-10 text-white/50" />
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
              <div className="absolute right-5 bottom-4 left-5 flex items-center justify-between gap-2 text-white">
                <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-900">
                  {featuredItem.category}
                </span>
                {featuredItem.date && (
                  <span className="rounded-full bg-slate-950/60 px-3 py-1 text-xs font-medium backdrop-blur-xs">
                    {featuredItem.date}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0068C9]">
                Главное событие
              </div>
              <h2 className="mt-2 text-2xl font-extrabold leading-snug text-slate-950 transition group-hover:text-[#0068C9] sm:text-3xl">
                {featuredItem.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {featuredItem.summary}
              </p>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0068C9]">
                <span>Читать полностью</span>
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </div>
          </article>
        )}

        {/* Uniform card grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {restItems.map((item) => (
            <article
              key={item.id}
              onClick={() => setSelected(item)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white transition hover:-translate-y-0.5 hover:border-[#0068C9]/30 hover:shadow-md"
            >
              <div className="relative h-44 overflow-hidden bg-slate-100">
                {item.image ? (
                  <img
                    src={assetUrl(item.image)}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full flex-col justify-between bg-gradient-to-br p-5 text-white ${TONE_GRADIENTS[item.tone]}`}
                  >
                    <Newspaper className="h-8 w-8 text-white/45" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
                <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-slate-900">
                    {item.category}
                  </span>
                  {item.date && (
                    <span className="rounded-full bg-slate-950/65 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-xs">
                      {item.date}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-3 text-base font-bold leading-snug text-slate-950 group-hover:text-[#0068C9]">
                  {item.title}
                </h3>
                <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
                  {item.summary}
                </p>
                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0068C9]">
                  <span>Читать далее</span>
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Article reader modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {selected.image ? (
              <div className="relative h-56 overflow-hidden bg-slate-900 sm:h-64">
                <img
                  src={assetUrl(selected.image)}
                  alt={selected.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 rounded-full bg-slate-950/50 p-2 text-white backdrop-blur-sm transition hover:bg-slate-950/75"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="absolute right-6 bottom-5 left-6 text-white">
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                    {selected.category}
                    {selected.date ? ` · ${selected.date}` : ''}
                  </span>
                  <h3 className="mt-2.5 text-xl font-extrabold leading-snug sm:text-2xl">
                    {selected.title}
                  </h3>
                </div>
              </div>
            ) : (
              <div
                className={`bg-gradient-to-br p-6 text-white sm:p-8 ${TONE_GRADIENTS[selected.tone]}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                    {selected.category}
                    {selected.date ? ` · ${selected.date}` : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    className="rounded-full bg-white/15 p-1.5 text-white transition hover:bg-white/25"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <h3 className="mt-4 text-xl font-extrabold leading-snug sm:text-2xl">
                  {selected.title}
                </h3>
              </div>
            )}
            <div className="space-y-4 p-6 text-base leading-relaxed text-slate-700 sm:p-8">
              {selected.body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
              <div className="border-t border-slate-100 pt-5 text-right">
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="rounded-full bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-200"
                >
                  Закрыть
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

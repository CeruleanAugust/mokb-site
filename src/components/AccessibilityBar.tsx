import { Eye, Image as ImageIcon, ImageOff, RotateCcw } from 'lucide-react';
import {
  useAccessibility,
  type A11yFontSize,
  type A11yTheme,
} from '../context/AccessibilityContext';

const FONT_SIZES: { id: A11yFontSize; label: string; title: string }[] = [
  { id: 'normal', label: 'A', title: 'Обычный шрифт' },
  { id: 'lg', label: 'A+', title: 'Увеличенный шрифт' },
  { id: 'xl', label: 'A++', title: 'Крупный шрифт' },
];

const THEMES: { id: A11yTheme; label: string; swatch: string }[] = [
  { id: 'bw', label: 'Ч/Б', swatch: 'bg-white text-black border-slate-300' },
  { id: 'wb', label: 'Б/Ч', swatch: 'bg-black text-white border-white/40' },
  { id: 'blue', label: 'Синяя', swatch: 'bg-[#9DD1FF] text-[#063462] border-[#063462]/40' },
];

export function AccessibilityBar() {
  const { enabled, fontSize, theme, showImages, setFontSize, setTheme, setShowImages, setEnabled } =
    useAccessibility();

  if (!enabled) return null;

  return (
    <div
      data-a11y-bar="true"
      className="sticky top-0 z-50 border-b border-white/20 bg-[#0A2540] px-4 py-2.5 text-white shadow-md"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 text-sm">
        <div className="flex items-center gap-2 font-semibold">
          <Eye className="h-4 w-4 text-sky-300" />
          <span>Версия для слабовидящих</span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {/* Font size */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-slate-300">Шрифт:</span>
            <div className="flex overflow-hidden rounded-lg border border-white/25">
              {FONT_SIZES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  title={s.title}
                  onClick={() => setFontSize(s.id)}
                  className={`px-2.5 py-1 text-xs font-bold transition ${
                    fontSize === s.id
                      ? 'bg-sky-400 text-[#0A2540]'
                      : 'bg-transparent text-white hover:bg-white/10'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contrast theme */}
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-slate-300">Цвет:</span>
            <div className="flex items-center gap-1">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTheme(t.id)}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-bold transition ${t.swatch} ${
                    theme === t.id ? 'ring-2 ring-sky-400 ring-offset-1 ring-offset-[#0A2540]' : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Images toggle */}
          <button
            type="button"
            onClick={() => setShowImages(!showImages)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-white/10"
          >
            {showImages ? (
              <>
                <ImageIcon className="h-3.5 w-3.5" />
                <span>Изображения: вкл</span>
              </>
            ) : (
              <>
                <ImageOff className="h-3.5 w-3.5" />
                <span>Изображения: выкл</span>
              </>
            )}
          </button>

          {/* Exit */}
          <button
            type="button"
            onClick={() => setEnabled(false)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1 text-xs font-semibold text-[#0A2540] transition hover:bg-sky-100"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Обычная версия</span>
          </button>
        </div>
      </div>
    </div>
  );
}

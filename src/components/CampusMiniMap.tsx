import { useMemo, useRef, useState, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  CalendarCheck,
  ExternalLink,
  Footprints,
  Layers,
  Map as MapIcon,
  MapPin,
  Minus,
  Navigation,
  Phone,
  Plus,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  CAMPUS_BUILDINGS,
  QUICK_FIND_CHIPS,
  type CampusBuildingId,
} from '../data/campusMap';

interface CampusMiniMapProps {
  id?: string;
  initialQuery?: string;
  title?: string;
  subtitle?: string;
}

type MapViewMode = 'schematic' | 'yandex';

/* ============================================================================
   Real-geometry non-mirrored rotation (det = +1) from exact OSM lat/lng
   Rotated so the main street (аг. Лесной) & «Главный вход» sit horizontally
   at the BOTTOM — natural "you are here" orientation facing into the campus!
   ============================================================================ */
const SVG_W = 640;
const SVG_H = 560;
const CENTER_LAT = 54.00425;
const CENTER_LNG = 27.68815;
const COS_LAT = Math.cos((54.0 * Math.PI) / 180);
const RAD = (-12.0 * Math.PI) / 180; // road lies horizontal at bottom, East points UP
const SIN_R = Math.sin(RAD);
const COS_R = Math.cos(RAD);
const ROT_SCALE = 112000;
const CX_RAW = 0.00043;
const CY_RAW = -0.000349;
const VIEW_CX = 320;
const VIEW_CY = 290;

function project(lat: number, lng: number): [number, number] {
  const e = (lng - CENTER_LNG) * COS_LAT;
  const n = lat - CENTER_LAT;
  const rx = e * SIN_R - n * COS_R;
  const ry = e * COS_R + n * SIN_R;
  const x = VIEW_CX + (rx - CX_RAW) * ROT_SCALE;
  const y = VIEW_CY - (ry - CY_RAW) * ROT_SCALE;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function toPolygonPoints(coords: [number, number][], dx = 0, dy = 0): string {
  return coords
    .map(([lat, lng]) => {
      const [x, y] = project(lat, lng);
      return `${(x + dx).toFixed(1)},${(y + dy).toFixed(1)}`;
    })
    .join(' ');
}

function toPathD(coords: [number, number][]): string {
  return coords
    .map(([lat, lng], i) => {
      const [x, y] = project(lat, lng);
      return `${i === 0 ? 'M' : 'L'}${x} ${y}`;
    })
    .join(' ');
}

// Generous, non-clipping, zero-overlap callout cards placed cleanly outside all building footprints
const CALLOUT_CONFIG: Record<
  CampusBuildingId,
  { tx: number; ty: number; ax: number; ay: number; width: number; sub: string; walkMin: string }
> = {
  surgical: {
    tx: 442,
    ty: 152,
    ax: 274,
    ay: 250,
    width: 166,
    sub: '6 эт. · Приёмное',
    walkMin: '~2 мин от входа',
  },
  polyclinic: {
    tx: 418,
    ty: 378,
    ax: 314,
    ay: 332,
    width: 162,
    sub: '2 эт. · Регистратура',
    walkMin: '~1 мин от входа',
  },
  'therapeutic-1': {
    tx: 530,
    ty: 278,
    ax: 430,
    ay: 272,
    width: 170,
    sub: '6 эт. · Кардиоцентр',
    walkMin: '~3 мин от входа',
  },
  'therapeutic-2': {
    tx: 268,
    ty: 114,
    ax: 162,
    ay: 116,
    width: 158,
    sub: '5 эт. · Реабилитация',
    walkMin: '~4 мин от входа',
  },
};

// Exact collision-free smooth walking paths strictly along open courtyards (0 interior hits)
const WALK_ROUTE_PATHS: Record<CampusBuildingId, { d: string; door: [number, number] }> = {
  polyclinic: {
    d: 'M265 412 L272 372 Q278 352 292 336',
    door: [292, 336],
  },
  surgical: {
    d: 'M265 412 L252 374 L238 336 Q244 308 250 284',
    door: [250, 284],
  },
  'therapeutic-1': {
    d: 'M265 412 L318 386 Q356 368 372 344 L388 312',
    door: [388, 312],
  },
  'therapeutic-2': {
    d: 'M265 412 L252 374 L238 336 Q192 316 178 282 L176 232 Q175 204 162 184',
    door: [162, 184],
  },
};

// Parking connector stub strictly north of Surgical building (y < 234)
const PARK_STUB_PATH = 'M176 232 Q198 220 220 208';

// Base paved walkways match the exact collision-free routes + parking stub
const BASE_WALKWAYS = [
  WALK_ROUTE_PATHS.polyclinic.d,
  WALK_ROUTE_PATHS.surgical.d,
  WALK_ROUTE_PATHS['therapeutic-1'].d,
  WALK_ROUTE_PATHS['therapeutic-2'].d,
  PARK_STUB_PATH,
];

// Main horizontal road running across the full bottom bleed
const MAIN_ROAD_PATH = toPathD([
  [54.0085, 27.68698],
  [54.00585, 27.68605],
  [54.00462, 27.68556],
  [54.00245, 27.68482],
  [53.9998, 27.68388],
]);

const FOUNTAIN_PT = project(54.004703, 27.687024);
const ENTRANCE_PT = project(54.00462, 27.68562);
const BUS_NORTH_PT = project(54.00489, 27.685961);
const BUS_SOUTH_PT = project(54.004156, 27.685088);
const PHARMACY_PT = project(54.004485, 27.685972);
const PARK_PT = project(54.00462, 27.68895);

// Pine forest canopies strictly clear of all buildings, walkways, parking & callout cards
const PINE_TREES: [number, number, number][] = [
  // Far back forest belt (north-east edge)
  [54.0063, 27.6909, 26],
  [54.0058, 27.6915, 28],
  [54.0051, 27.6917, 25],
  [54.0044, 27.6915, 26],
  [54.0037, 27.6912, 27],
  [54.0031, 27.6907, 24],
  [54.0026, 27.6900, 25],
  [54.0023, 27.6892, 22],
  // Far left forest edge (west of Corpus №2)
  [54.0064, 27.6895, 24],
  [54.0062, 27.6883, 22],
  [54.0059, 27.6872, 22],
  [54.0056, 27.6867, 18],
  [54.0053, 27.6862, 16],
  // Right edge forest backdrop
  [54.0019, 27.6877, 22],
  [54.0018, 27.6867, 20],
  [54.0024, 27.6858, 17],
  // Small clean park accents away from paths and buildings
  [54.0052, 27.6881, 13],
  [54.0047, 27.6863, 10],
  [54.0035, 27.6860, 11],
];

// Yandex Maps embedded live widget URL showing all 4 numbered buildings
const YANDEX_WIDGET_URL =
  'https://yandex.by/map-widget/v1/?ll=27.688150%2C54.004250&z=16&pt=27.687920,54.004420,pm2blm1~27.686960,54.004140,pm2blm2~27.687550,54.003280,pm2blm3~27.690280,54.005120,pm2blm4';

export function CampusMiniMap({
  id = 'campus-map',
  initialQuery = '',
  title = 'Схема корпусов и отделений',
  subtitle = 'Вход и остановка расположены внизу — смотрите на схему, как если бы стояли перед больницей. Нажмите на корпус, чтобы увидеть маршрут и этажи.',
}: CampusMiniMapProps) {
  const [viewMode, setViewMode] = useState<MapViewMode>('schematic');
  const [selectedId, setSelectedId] = useState<CampusBuildingId>('surgical');
  const [selectedFloor, setSelectedFloor] = useState<number | 'all'>('all');
  const [query, setQuery] = useState(initialQuery);
  const [hoveredId, setHoveredId] = useState<CampusBuildingId | null>(null);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  }>({ active: false, startX: 0, startY: 0, originX: 0, originY: 0 });

  const normalizedQuery = query.trim().toLowerCase().replace(/ё/g, 'е');

  const matchesByBuilding = useMemo(() => {
    const result: Record<CampusBuildingId, { floor: number; item: string }[]> = {
      surgical: [],
      polyclinic: [],
      'therapeutic-1': [],
      'therapeutic-2': [],
    };
    if (!normalizedQuery) return result;

    for (const b of CAMPUS_BUILDINGS) {
      for (const fl of b.floors) {
        for (const item of fl.items) {
          if (item.toLowerCase().replace(/ё/g, 'е').includes(normalizedQuery)) {
            result[b.id].push({ floor: fl.floor, item });
          }
        }
      }
    }
    return result;
  }, [normalizedQuery]);

  const matchedBuildings = useMemo(
    () => CAMPUS_BUILDINGS.filter((b) => matchesByBuilding[b.id].length > 0),
    [matchesByBuilding]
  );

  const activeBuilding = useMemo(
    () => CAMPUS_BUILDINGS.find((b) => b.id === selectedId) ?? CAMPUS_BUILDINGS[0],
    [selectedId]
  );

  const activeWalkMin = CALLOUT_CONFIG[activeBuilding.id].walkMin;

  const selectBuilding = (bId: CampusBuildingId) => {
    setSelectedId(bId);
    setSelectedFloor('all');
  };

  const handleSearchChange = (value: string) => {
    setQuery(value);
    const q = value.trim().toLowerCase().replace(/ё/g, 'е');
    if (!q) {
      setSelectedFloor('all');
      return;
    }
    const firstMatch = CAMPUS_BUILDINGS.find((b) =>
      b.floors.some((fl) =>
        fl.items.some((item) => item.toLowerCase().replace(/ё/g, 'е').includes(q))
      )
    );
    if (firstMatch) {
      selectBuilding(firstMatch.id);
    }
  };

  const zoomIn = () => setZoom((z) => Math.min(2.2, Number((z + 0.3).toFixed(2))));
  const zoomOut = () =>
    setZoom((z) => {
      const next = Math.max(1, Number((z - 0.3).toFixed(2)));
      if (next === 1) setPan({ x: 0, y: 0 });
      return next;
    });
  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      originX: pan.x,
      originY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const maxOffset = (zoom - 1) * 180;
    setPan({
      x: Math.max(-maxOffset, Math.min(maxOffset, dragRef.current.originX + dx)),
      y: Math.max(-maxOffset, Math.min(maxOffset, dragRef.current.originY + dy)),
    });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const visibleFloors = activeBuilding.floors.filter(
    (fl) => selectedFloor === 'all' || fl.floor === selectedFloor
  );

  const [bLat, bLng] = activeBuilding.center;
  const yandexBuildingUrl = `https://yandex.by/maps/?ll=${bLng}%2C${bLat}&z=17&pt=${bLng}%2C${bLat}%2Cpm2blm`;
  const yandexRouteUrl = `https://yandex.by/maps/?rtext=~${bLat}%2C${bLng}&rtt=auto`;
  const activeRoute = WALK_ROUTE_PATHS[activeBuilding.id];
  const activeRoutePath = activeRoute.d;
  const activeDoorPt = activeRoute.door;

  return (
    <section
      id={id}
      className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm"
    >
      {/* Clean header + live search */}
      <div className="border-b border-slate-100 px-5 py-4 sm:px-6 sm:py-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0068C9]">
              <MapPin className="h-3.5 w-3.5" />
              <span>Навигация по территории УЗ «МОКБ»</span>
            </div>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">
              {title}
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">{subtitle}</p>
          </div>

          <div className="relative w-full md:w-80 md:shrink-0">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Найти отделение, МРТ, КТ..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0068C9] focus:bg-white focus:ring-4 focus:ring-[#0068C9]/10 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label="Очистить поиск"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Single-row quick chips */}
        <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1">
          <span className="shrink-0 text-[11px] font-medium text-slate-400">Часто ищут:</span>
          {QUICK_FIND_CHIPS.map((chip) => {
            const active = normalizedQuery === chip.toLowerCase();
            return (
              <button
                key={chip}
                type="button"
                onClick={() => handleSearchChange(active ? '' : chip)}
                className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  active
                    ? 'border-[#0068C9] bg-[#0068C9] text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-[#0068C9]/40 hover:bg-[#EBF4FD] hover:text-[#0052A3]'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>

        {/* Search match bar */}
        {normalizedQuery && (
          <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-2 text-xs text-slate-800">
            {matchedBuildings.length > 0 ? (
              <>
                <span className="font-semibold text-emerald-900">
                  Найдено в {matchedBuildings.length}{' '}
                  {matchedBuildings.length === 1 ? 'корпусе' : 'корпусах'}:
                </span>
                {matchedBuildings.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => selectBuilding(b.id)}
                    className={`rounded-full px-2.5 py-0.5 font-semibold transition ${
                      selectedId === b.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-white text-emerald-800 ring-1 ring-emerald-300 hover:bg-emerald-100'
                    }`}
                  >
                    {b.shortName} ({matchesByBuilding[b.id].length})
                  </button>
                ))}
              </>
            ) : (
              <span className="text-slate-600">
                По запросу «{query}» ничего не найдено. Попробуйте: «МРТ», «урология», «приёмное».
              </span>
            )}
          </div>
        )}
      </div>

      {/* Main Side-by-Side Split */}
      <div className="grid md:grid-cols-12">
        {/* LEFT 7 COLS: Full-bleed Architectural Site Model OR Live Yandex Maps */}
        <div className="relative flex flex-col bg-[#EBF3ED] md:col-span-7 md:h-[540px]">
          {/* Top overlay bar */}
          <div className="pointer-events-none absolute top-3 right-3 left-3 z-20 flex flex-wrap items-center justify-between gap-2">
            <div className="pointer-events-auto inline-flex rounded-xl border border-slate-200/90 bg-white/95 p-1 shadow-md backdrop-blur-sm">
              <button
                type="button"
                onClick={() => setViewMode('schematic')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  viewMode === 'schematic'
                    ? 'bg-[#0068C9] text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Макет корпусов</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('yandex')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  viewMode === 'yandex'
                    ? 'bg-[#0A2540] text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                <MapIcon className="h-3.5 w-3.5" />
                <span>Яндекс Карта</span>
              </button>
            </div>

            <a
              href={yandexBuildingUrl}
              target="_blank"
              rel="noreferrer"
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-[#0A2540]/95 px-3 py-2 text-xs font-semibold text-white shadow-md backdrop-blur-sm transition hover:bg-[#123354]"
            >
              <span>Яндекс Карты</span>
              <ExternalLink className="h-3 w-3 text-sky-300" />
            </a>
          </div>

          {viewMode === 'yandex' ? (
            <div className="h-[420px] w-full flex-1 bg-slate-100 md:h-full">
              <iframe
                title="Интерактивная Яндекс Карта УЗ МОКБ"
                src={YANDEX_WIDGET_URL}
                className="h-full w-full border-0"
                allowFullScreen
                loading="lazy"
              />
            </div>
          ) : (
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`relative h-[420px] w-full flex-1 overflow-hidden md:h-full ${
                zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'
              }`}
              style={{ touchAction: zoom > 1 ? 'none' : 'auto' }}
            >
              <svg
                viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                preserveAspectRatio="xMidYMid slice"
                className="h-full w-full select-none"
                role="img"
                aria-label="Архитектурный макет корпусов УЗ МОКБ со входом снизу"
                style={{
                  transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                  transformOrigin: 'center center',
                  transition: dragRef.current.active
                    ? 'none'
                    : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <defs>
                  <pattern id="siteGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                    <circle cx="1.5" cy="1.5" r="0.9" fill="#9BB5A2" opacity="0.32" />
                  </pattern>
                  <linearGradient id="siteBase" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D7EAD9" />
                    <stop offset="55%" stopColor="#EAF3EC" />
                    <stop offset="100%" stopColor="#F3F7F4" />
                  </linearGradient>
                  <linearGradient id="lawnGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#CFE6D3" />
                    <stop offset="100%" stopColor="#DEEEE1" />
                  </linearGradient>
                  <linearGradient id="roofActive" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#1B82E6" />
                    <stop offset="100%" stopColor="#005CB8" />
                  </linearGradient>
                  <linearGradient id="roofMatch" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#34D399" />
                    <stop offset="100%" stopColor="#059669" />
                  </linearGradient>
                  <filter id="cardDrop" x="-20%" y="-25%" width="140%" height="170%">
                    <feDropShadow dx="0" dy="4" stdDeviation="4.5" floodColor="#0A2540" floodOpacity="0.16" />
                  </filter>
                  <filter id="activeGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor="#0068C9" floodOpacity="0.35" />
                  </filter>
                </defs>

                {/* Full-bleed site terrain — zero empty bars at any screen size */}
                <rect x="-260" y="-180" width="1160" height="920" fill="url(#siteBase)" />
                <rect x="-260" y="-180" width="1160" height="920" fill="url(#siteGrid)" />

                {/* Landscaped central park lawn */}
                <path
                  d="M55 390 Q45 200 130 110 Q270 30 430 95 Q540 165 520 340 Q480 410 300 415 Z"
                  fill="url(#lawnGrad)"
                  opacity="0.72"
                />

                {/* Soft pine forest massing at top behind hospital */}
                <path
                  d="M-260 -180 H900 V150 Q720 120 560 155 Q410 185 280 120 Q150 65 -260 165 Z"
                  fill="#C4E0CA"
                  opacity="0.78"
                />

                {/* Stylized pine canopies with ground shadows */}
                {PINE_TREES.map(([lat, lng, r], idx) => {
                  const [x, y] = project(lat, lng);
                  return (
                    <g key={idx}>
                      <ellipse cx={x + 4} cy={y + 6} rx={r} ry={r * 0.88} fill="#7CA887" opacity="0.24" />
                      <circle cx={x} cy={y} r={r} fill="#A7CFAF" opacity="0.92" />
                      <circle cx={x - r * 0.16} cy={y - r * 0.18} r={r * 0.62} fill="#C2E1C8" opacity="0.88" />
                      <circle cx={x - r * 0.25} cy={y - r * 0.28} r={r * 0.28} fill="#DCF0E0" opacity="0.85" />
                    </g>
                  );
                })}

                {/* Horizontal main road along bottom edge (аг. Лесной) */}
                <path
                  d={MAIN_ROAD_PATH}
                  fill="none"
                  stroke="#B8C7D6"
                  strokeWidth="44"
                  strokeLinecap="round"
                />
                <path
                  d={MAIN_ROAD_PATH}
                  fill="none"
                  stroke="#DCE4EC"
                  strokeWidth="36"
                  strokeLinecap="round"
                />
                <path
                  d={MAIN_ROAD_PATH}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                  strokeDasharray="10 12"
                  opacity="0.9"
                />

                {/* Crosswalk right at Main Entrance */}
                <g transform={`translate(${ENTRANCE_PT[0]}, ${ENTRANCE_PT[1] + 22})`}>
                  {[-16, -8, 0, 8, 16].map((ox) => (
                    <rect key={ox} x={ox - 2} y="-12" width="4.5" height="24" rx="1.5" fill="#FFFFFF" opacity="0.92" />
                  ))}
                </g>

                {/* Base paved walkways */}
                {BASE_WALKWAYS.map((d, i) => (
                  <g key={i}>
                    <path
                      d={d}
                      fill="none"
                      stroke="#C9D7E3"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity="0.9"
                    />
                    <path
                      d={d}
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                ))}

                {/* Parking bay above-left of Surgical */}
                <g transform={`translate(${PARK_PT[0] - 26}, ${PARK_PT[1] - 18})`}>
                  <rect width="52" height="32" rx="7" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="12" y1="7" x2="12" y2="17" stroke="#FFFFFF" strokeWidth="1.8" />
                  <line x1="26" y1="7" x2="26" y2="17" stroke="#FFFFFF" strokeWidth="1.8" />
                  <line x1="40" y1="7" x2="40" y2="17" stroke="#FFFFFF" strokeWidth="1.8" />
                  <text x="26" y="27" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="800">
                    Парковка P
                  </text>
                </g>

                {/* Animated walking route from Entrance → Selected Building */}
                <path
                  d={activeRoutePath}
                  fill="none"
                  stroke="#0068C9"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.22"
                />
                <path
                  d={activeRoutePath}
                  fill="none"
                  stroke="#0068C9"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="7 7"
                />

                {/* Fountain plaza */}
                <g>
                  <circle cx={FOUNTAIN_PT[0]} cy={FOUNTAIN_PT[1]} r="14" fill="#FFFFFF" opacity="0.88" />
                  <circle cx={FOUNTAIN_PT[0]} cy={FOUNTAIN_PT[1]} r="9.5" fill="#BAE6FD" stroke="#0EA5E9" strokeWidth="1.5" />
                  <circle cx={FOUNTAIN_PT[0]} cy={FOUNTAIN_PT[1]} r="3.5" fill="#0284C7" />
                </g>

                {/* REAL OSM BUILDING FOOTPRINTS WITH CRISP 2.5D EXTRUSION */}
                {CAMPUS_BUILDINGS.map((b) => {
                  const isActive = selectedId === b.id;
                  const isHovered = hoveredId === b.id;
                  const matchCount = matchesByBuilding[b.id].length;
                  const hasMatch = matchCount > 0;
                  const dimmed = Boolean(normalizedQuery) && !hasMatch;

                  const roofFill = isActive
                    ? 'url(#roofActive)'
                    : hasMatch
                    ? 'url(#roofMatch)'
                    : isHovered
                    ? '#EBF4FD'
                    : '#FFFFFF';
                  const roofStroke = isActive
                    ? '#003D80'
                    : hasMatch
                    ? '#047857'
                    : isHovered
                    ? '#0068C9'
                    : '#64748B';
                  const sideFill = isActive
                    ? '#004A99'
                    : hasMatch
                    ? '#047857'
                    : '#9FB1C3';

                  return (
                    <g
                      key={b.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${b.name}, ${b.floorsCount} этажей`}
                      onClick={() => selectBuilding(b.id)}
                      onMouseEnter={() => setHoveredId(b.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          selectBuilding(b.id);
                        }
                      }}
                      opacity={dimmed ? 0.35 : 1}
                      filter={isActive ? 'url(#activeGlow)' : undefined}
                      style={{ cursor: 'pointer', transition: 'opacity 180ms ease', outline: 'none' }}
                    >
                      {/* Deep soft ground shadow */}
                      {b.polygons.map((poly, idx) => (
                        <polygon
                          key={`sh-${idx}`}
                          points={toPolygonPoints(poly, 4, 11)}
                          fill="#0A2540"
                          opacity={isActive ? 0.24 : 0.14}
                        />
                      ))}
                      {/* 2.5D extruded vertical wall */}
                      {b.polygons.map((poly, idx) => (
                        <polygon
                          key={`wall-${idx}`}
                          points={toPolygonPoints(poly, 0, 7)}
                          fill={sideFill}
                          stroke={sideFill}
                          strokeWidth="1"
                          strokeLinejoin="round"
                        />
                      ))}
                      {/* Top roof slab */}
                      {b.polygons.map((poly, idx) => (
                        <polygon
                          key={`roof-${idx}`}
                          points={toPolygonPoints(poly, 0, 0)}
                          fill={roofFill}
                          stroke={roofStroke}
                          strokeWidth={isActive ? 2.2 : 1.5}
                          strokeLinejoin="round"
                        />
                      ))}
                    </g>
                  );
                })}

                {/* Active destination beacon at the building's exterior door */}
                <circle
                  cx={activeDoorPt[0]}
                  cy={activeDoorPt[1]}
                  r="10"
                  fill="#0068C9"
                  opacity="0.22"
                />
                <circle
                  cx={activeDoorPt[0]}
                  cy={activeDoorPt[1]}
                  r="5"
                  fill="#FFFFFF"
                  stroke="#0068C9"
                  strokeWidth="2.5"
                />

                {/* Bottom road landmarks: Bus stop, Main Entrance, Pharmacy */}
                <circle cx={BUS_NORTH_PT[0]} cy={BUS_NORTH_PT[1] + 28} r="4.5" fill="#0A2540" stroke="#FFFFFF" strokeWidth="1.5" />
                <circle cx={BUS_SOUTH_PT[0]} cy={BUS_SOUTH_PT[1] + 10} r="4.5" fill="#0A2540" stroke="#FFFFFF" strokeWidth="1.5" />

                <g transform={`translate(${BUS_NORTH_PT[0] - 134}, ${BUS_NORTH_PT[1] + 38})`} filter="url(#cardDrop)">
                  <rect width="144" height="24" rx="12" fill="#0A2540" />
                  <text x="72" y="15.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.8" fontWeight="700">
                    Ост. 145с, 113с, 115э
                  </text>
                </g>

                <g transform={`translate(${ENTRANCE_PT[0] - 58}, ${ENTRANCE_PT[1] + 38})`} filter="url(#cardDrop)">
                  <rect width="116" height="26" rx="13" fill="#0068C9" stroke="#FFFFFF" strokeWidth="2" />
                  <text x="58" y="16.5" textAnchor="middle" fill="#FFFFFF" fontSize="10.2" fontWeight="800">
                    ▲ Главный вход
                  </text>
                </g>

                <g transform={`translate(${PHARMACY_PT[0] + 20}, ${PHARMACY_PT[1] - 4})`} filter="url(#cardDrop)">
                  <rect width="74" height="22" rx="11" fill="#0F766E" />
                  <text x="37" y="14.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.8" fontWeight="700">
                    ＋ Аптека
                  </text>
                </g>

                {/* Generous, non-clipped, zero-overlap building callouts */}
                {CAMPUS_BUILDINGS.map((b) => {
                  const cfg = CALLOUT_CONFIG[b.id];
                  const cx = cfg.ax;
                  const cy = cfg.ay;
                  const lx = cfg.tx;
                  const ly = cfg.ty;
                  const isActive = selectedId === b.id;
                  const matchCount = matchesByBuilding[b.id].length;
                  const hasMatch = matchCount > 0;
                  const dimmed = Boolean(normalizedQuery) && !hasMatch;

                  const pillFill = isActive
                    ? '#0068C9'
                    : hasMatch
                    ? '#059669'
                    : '#FFFFFF';
                  const pillBorder = isActive
                    ? '#004A99'
                    : hasMatch
                    ? '#047857'
                    : '#CBD5E1';
                  const textFill = isActive || hasMatch ? '#FFFFFF' : '#0A2540';
                  const subFill = isActive ? '#DBEAFE' : hasMatch ? '#D1FAE5' : '#64748B';
                  const badgeFill = isActive || hasMatch ? '#FFFFFF' : '#0A2540';
                  const badgeText = isActive ? '#0068C9' : hasMatch ? '#059669' : '#FFFFFF';

                  return (
                    <g
                      key={`lbl-${b.id}`}
                      onClick={() => selectBuilding(b.id)}
                      onMouseEnter={() => setHoveredId(b.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      opacity={dimmed ? 0.4 : 1}
                      style={{ cursor: 'pointer', transition: 'opacity 180ms ease' }}
                    >
                      <line
                        x1={cx}
                        y1={cy}
                        x2={lx}
                        y2={ly}
                        stroke={isActive ? '#0068C9' : hasMatch ? '#059669' : '#64748B'}
                        strokeWidth={isActive ? 2 : 1.5}
                        strokeDasharray={isActive ? undefined : '3 3'}
                        opacity="0.8"
                      />
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isActive ? 4 : 3}
                        fill={isActive ? '#FFFFFF' : hasMatch ? '#10B981' : '#0A2540'}
                        stroke={isActive ? '#0068C9' : '#FFFFFF'}
                        strokeWidth="1.5"
                      />

                      <g
                        transform={`translate(${lx - cfg.width / 2}, ${ly - 22})`}
                        filter="url(#cardDrop)"
                      >
                        <rect
                          width={cfg.width}
                          height="44"
                          rx="12"
                          fill={pillFill}
                          stroke={pillBorder}
                          strokeWidth="1.5"
                        />
                        <circle cx="20" cy="22" r="11" fill={badgeFill} />
                        <text
                          x="20"
                          y="26"
                          textAnchor="middle"
                          fill={badgeText}
                          fontSize="11.5"
                          fontWeight="800"
                        >
                          {b.number}
                        </text>
                        <text
                          x="39"
                          y="19"
                          fill={textFill}
                          fontSize="11.8"
                          fontWeight="800"
                        >
                          {b.shortName}
                        </text>
                        <text
                          x="39"
                          y="33"
                          fill={subFill}
                          fontSize="9.6"
                          fontWeight="600"
                        >
                          {cfg.sub}
                        </text>

                        {hasMatch && (
                          <g transform={`translate(${cfg.width - 4}, 2)`}>
                            <circle r="10.5" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
                            <text
                              y="3.5"
                              textAnchor="middle"
                              fill="#FFFFFF"
                              fontSize="10"
                              fontWeight="800"
                            >
                              {matchCount}
                            </text>
                          </g>
                        )}
                      </g>
                    </g>
                  );
                })}

                {/* Real geographic North compass arrow (rotated -102° to match map orientation) */}
                <g transform="translate(596, 466)">
                  <circle r="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" opacity="0.94" />
                  <g transform="rotate(-102)">
                    <path d="M0 -12 L4 1 L0 -1.5 L-4 1 Z" fill="#0068C9" />
                    <path d="M0 12 L4 -1 L0 1.5 L-4 -1 Z" fill="#94A3B8" />
                  </g>
                  <text x="-2" y="3" textAnchor="middle" fill="#0A2540" fontSize="8" fontWeight="800" dy="1">
                    С
                  </text>
                </g>
              </svg>

              {/* Floating bottom-left zoom controls */}
              <div className="absolute bottom-3 left-3 z-20 flex items-center gap-1 rounded-xl border border-slate-200/90 bg-white/95 p-1 shadow-md backdrop-blur-sm">
                <button
                  type="button"
                  onClick={zoomIn}
                  aria-label="Приблизить схему"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-700 transition hover:bg-[#EBF4FD] hover:text-[#0068C9]"
                >
                  <Plus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={zoomOut}
                  aria-label="Отдалить схему"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-700 transition hover:bg-[#EBF4FD] hover:text-[#0068C9]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                {(zoom > 1 || pan.x !== 0 || pan.y !== 0) && (
                  <button
                    type="button"
                    onClick={resetView}
                    title="Сбросить масштаб"
                    className="inline-flex h-8 items-center gap-1 rounded-lg px-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Сброс</span>
                  </button>
                )}
              </div>

              {/* Compact legend bottom-right */}
              <div className="pointer-events-none absolute right-3 bottom-3 z-20 hidden items-center gap-3 rounded-xl border border-slate-200/80 bg-white/94 px-3 py-1.5 text-[10.5px] font-medium text-slate-600 shadow-sm backdrop-blur-sm sm:flex">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#0068C9]" />
                  Выбран
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-0.5 w-3.5 rounded-full bg-[#0068C9]" />
                  Маршрут от входа
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
                  Найдено
                </span>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT 5 COLS: Sleek Building & Floor Sidebar */}
        <div className="flex flex-col border-t border-slate-200/80 bg-[#F8FAFC] md:col-span-5 md:h-[540px] md:border-t-0 md:border-l">
          {/* Compact 2x2 building tabs */}
          <div className="grid grid-cols-2 gap-1.5 border-b border-slate-200/70 bg-white p-3">
            {CAMPUS_BUILDINGS.map((b) => {
              const isActive = selectedId === b.id;
              const matchCount = matchesByBuilding[b.id].length;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => selectBuilding(b.id)}
                  className={`flex items-center justify-between gap-1.5 rounded-xl border px-2.5 py-2 text-left text-xs font-semibold transition ${
                    isActive
                      ? 'border-[#0068C9] bg-[#0068C9] text-white shadow-xs'
                      : matchCount > 0
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span
                      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold ${
                        isActive ? 'bg-white text-[#0068C9]' : 'bg-[#0A2540] text-white'
                      }`}
                    >
                      {b.number}
                    </span>
                    <span className="truncate">{b.shortName}</span>
                  </span>
                  {matchCount > 0 && (
                    <span
                      className={`shrink-0 rounded-full px-1.5 text-[10px] font-bold tabular-nums ${
                        isActive ? 'bg-white/25 text-white' : 'bg-emerald-600 text-white'
                      }`}
                    >
                      {matchCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active building header + walk time + floor filter */}
          <div className="border-b border-slate-200/70 bg-white px-4 py-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-bold uppercase tracking-wider text-[#0068C9]">
                  <span className="inline-flex items-center gap-1">
                    <Building2 className="h-3.5 w-3.5" />
                    <span>Корпус {activeBuilding.number} · {activeBuilding.floorsCount} эт.</span>
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold normal-case tracking-normal text-emerald-700">
                    <Footprints className="h-3 w-3" />
                    {activeWalkMin}
                  </span>
                </div>
                <h3 className="mt-1 truncate text-base font-extrabold text-slate-950">
                  {activeBuilding.name}
                </h3>
              </div>
              <a
                href={`tel:${activeBuilding.phone.replace(/[^+\d]/g, '')}`}
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#EBF4FD] px-2.5 py-1 text-[11px] font-bold text-[#0052A3] tabular-nums hover:bg-sky-100"
              >
                <Phone className="h-3 w-3" />
                <span>Позвонить</span>
              </a>
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-slate-500 tabular-nums">
              <span className="font-semibold text-slate-700">{activeBuilding.phone}</span>
              {activeBuilding.extraPhone && <span>{activeBuilding.extraPhone}</span>}
            </div>

            {/* Floor pills */}
            <div className="mt-2.5 flex flex-wrap gap-1">
              <button
                type="button"
                onClick={() => setSelectedFloor('all')}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                  selectedFloor === 'all'
                    ? 'bg-[#0A2540] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Все
              </button>
              {activeBuilding.floors.map((fl) => {
                const floorHasMatch =
                  Boolean(normalizedQuery) &&
                  fl.items.some((item) =>
                    item.toLowerCase().replace(/ё/g, 'е').includes(normalizedQuery)
                  );
                return (
                  <button
                    key={fl.floor}
                    type="button"
                    onClick={() => setSelectedFloor(fl.floor)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold tabular-nums transition ${
                      selectedFloor === fl.floor
                        ? 'bg-[#0A2540] text-white'
                        : floorHasMatch
                        ? 'bg-emerald-100 text-emerald-900 ring-1 ring-emerald-400'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {fl.floor} эт.
                  </button>
                );
              })}
            </div>
          </div>

          {/* Independently scrollable floor directory */}
          <div className="max-h-[260px] flex-1 space-y-2 overflow-y-auto p-3 md:max-h-none">
            {visibleFloors.map((fl) => (
              <div
                key={fl.floor}
                className="rounded-xl border border-slate-200/70 bg-white p-3"
              >
                <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
                  {fl.label}
                </div>
                <ul className="mt-1.5 space-y-1 text-xs">
                  {fl.items.map((item) => {
                    const isMatch =
                      Boolean(normalizedQuery) &&
                      item.toLowerCase().replace(/ё/g, 'е').includes(normalizedQuery);
                    return (
                      <li
                        key={item}
                        className={`rounded-md px-2 py-1 leading-snug ${
                          isMatch
                            ? 'bg-emerald-50 font-bold text-emerald-900 ring-1 ring-emerald-300'
                            : 'text-slate-700'
                        }`}
                      >
                        {item}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* Pinned footer actions: Yandex Route + Booking */}
          <div className="grid grid-cols-2 gap-2 border-t border-slate-200/70 bg-white p-3">
            <a
              href={yandexRouteUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 transition hover:border-[#0068C9] hover:bg-[#EBF4FD] hover:text-[#0052A3]"
            >
              <Navigation className="h-3.5 w-3.5" />
              <span className="truncate">Маршрут</span>
            </a>
            <Link
              to="/booking"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0068C9] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0052A3]"
            >
              <CalendarCheck className="h-3.5 w-3.5" />
              <span className="truncate">Записаться</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

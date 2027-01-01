import { useState } from 'react';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  CircuitBoard,
  AlertTriangle,
  ExternalLink,
  Cpu,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import {
  MOTHERBOARD_HOTSPOTS,
  POWER_SEQUENCE_STAGES,
  type MotherboardHotspot,
} from '../data/motherboardLabData';
import { VERIFIED_PHOTOS } from '../data/verifiedMedia';
import { VerifiedPhotoCard } from './VerifiedPhotoCard';

const ZONE_COLORS: Record<
  MotherboardHotspot['zone'],
  { fill: string; stroke: string; badge: string; labelAr: string; labelEn: string }
> = {
  power: {
    fill: 'rgba(217, 119, 6, 0.16)',
    stroke: '#d97706',
    badge: '#b45309',
    labelAr: 'توزيع الطاقة VRM',
    labelEn: 'Power / VRM',
  },
  compute: {
    fill: 'rgba(2, 132, 199, 0.18)',
    stroke: '#0284c7',
    badge: '#0369a1',
    labelAr: 'المعالجة CPU',
    labelEn: 'Compute',
  },
  memory: {
    fill: 'rgba(5, 150, 105, 0.16)',
    stroke: '#059669',
    badge: '#047857',
    labelAr: 'الذاكرة RAM',
    labelEn: 'Memory',
  },
  chipset: {
    fill: 'rgba(124, 58, 237, 0.16)',
    stroke: '#7c3aed',
    badge: '#6d28d9',
    labelAr: 'الجسر / PCH',
    labelEn: 'Chipset / PCH',
  },
  io: {
    fill: 'rgba(71, 85, 105, 0.18)',
    stroke: '#475569',
    badge: '#334155',
    labelAr: 'المنافذ والتوسعة I/O',
    labelEn: 'Expansion & I/O',
  },
  control: {
    fill: 'rgba(220, 38, 38, 0.14)',
    stroke: '#dc2626',
    badge: '#b91c1c',
    labelAr: 'التحكم وBIOS',
    labelEn: 'Control & BIOS',
  },
};

export function MotherboardLabView() {
  const { lang, navigateTo, theme } = useApp();
  const [selected, setSelected] = useState<MotherboardHotspot>(MOTHERBOARD_HOTSPOTS[0]);
  const [zoom, setZoom] = useState(1);

  const adjustZoom = (delta: number) =>
    setZoom((z) => Math.max(0.8, Math.min(2.0, Number((z + delta).toFixed(2)))));

  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <div className="text-xs font-semibold text-sky-700 dark:text-sky-400">
          {lang === 'ar'
            ? 'مختبر هندسة اللوحة الأم التفاعلي'
            : 'Interactive Motherboard Architecture Lab'}
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          {lang === 'ar'
            ? 'معمارية اللوحة الأم (18 منطقة مرقّمة) وتسلسل الطاقة'
            : 'Motherboard Architecture (18 Zones) & Power Sequence'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          {lang === 'ar'
            ? 'انقر على أي رقم داخل المخطط المعماري لفحص الوظيفة الإلكترونية، خط الجهد النموذجي، أعراض العطل، وطريقة الاختبار. ملاحظة: هذا مخطط تعليمي معماري لمعيار ATX وليس بديلاً عن Boardview الموديل المحدد.'
            : 'Click any numbered zone inside the interactive ATX block diagram to inspect its electrical role, nominal rail, failure symptoms, and testing tips. Architectural reference only — never substitute for an exact model boardview.'}
        </p>
      </div>

      {/* Main Two-Zone Interactive Sandbox */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* Left/Primary Interactive Canvas */}
        <div className="lg:col-span-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <CircuitBoard className="w-4 h-4 text-sky-600" />
              <span>
                {lang === 'ar'
                  ? 'مخطط معماري ATX تفاعلي (ليس صورة حقيقية)'
                  : 'Interactive ATX Architectural Block Diagram'}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => adjustZoom(-0.2)}
                aria-label="Zoom out"
                className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono-tech w-12 text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                onClick={() => adjustZoom(0.2)}
                aria-label="Zoom in"
                className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => setZoom(1)}
                aria-label="Reset zoom"
                className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="overflow-auto p-4 pcb-grid max-h-[580px]" dir="ltr">
            <div
              style={{
                width: `${zoom * 100}%`,
                minWidth: '640px',
                transition: 'width 180ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <svg
                viewBox="0 0 880 700"
                className="w-full h-auto block select-none"
                role="img"
                aria-label="Interactive ATX Motherboard Block Diagram"
              >
                {/* PCB base outline */}
                <rect
                  x="36"
                  y="30"
                  width="808"
                  height="645"
                  rx="18"
                  fill={theme === 'dark' ? '#0f1d2f' : '#eef2f6'}
                  stroke={theme === 'dark' ? '#334155' : '#94a3b8'}
                  strokeWidth="3"
                />
                {/* Subtle mounting holes */}
                {[
                  [62, 56],
                  [440, 56],
                  [818, 56],
                  [62, 355],
                  [818, 355],
                  [62, 650],
                  [440, 650],
                  [818, 650],
                ].map(([cx, cy], idx) => (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={cy}
                    r="8"
                    fill={theme === 'dark' ? '#0b1120' : '#ffffff'}
                    stroke="#64748b"
                    strokeWidth="2"
                  />
                ))}

                {/* Copper trace bus lines connecting major functional zones */}
                <g
                  stroke={theme === 'dark' ? 'rgba(56,189,248,0.22)' : 'rgba(2,132,199,0.25)'}
                  strokeWidth="2.5"
                  fill="none"
                >
                  <path d="M520 265 H560" />
                  <path d="M310 265 H340" />
                  <path d="M430 163 V185" />
                  <path d="M430 350 V368" />
                  <path d="M360 350 V430" />
                  <path d="M520 330 L560 465" />
                  <path d="M685 260 H735" />
                  <path d="M705 520 H735" />
                  <path d="M455 556 H207" />
                  <path d="M560 556 H523" />
                </g>

                {/* Clickable numbered component zones */}
                {MOTHERBOARD_HOTSPOTS.map((spot) => {
                  const isSelected = selected.id === spot.id;
                  const style = ZONE_COLORS[spot.zone];
                  const cx = spot.x + spot.w / 2;
                  const cy = spot.y + spot.h / 2;
                  return (
                    <g
                      key={spot.id}
                      onClick={() => setSelected(spot)}
                      className="cursor-pointer transition-opacity"
                    >
                      <rect
                        x={spot.x}
                        y={spot.y}
                        width={spot.w}
                        height={spot.h}
                        rx="8"
                        fill={style.fill}
                        stroke={isSelected ? '#0ea5e9' : style.stroke}
                        strokeWidth={isSelected ? 4 : 2}
                      />
                      <circle
                        cx={cx}
                        cy={cy - 10}
                        r="16"
                        fill={isSelected ? '#0284c7' : style.badge}
                        stroke="#ffffff"
                        strokeWidth="2"
                      />
                      <text
                        x={cx}
                        y={cy - 5}
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="12"
                        fontWeight="700"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {spot.num}
                      </text>
                      <text
                        x={cx}
                        y={cy + 20}
                        textAnchor="middle"
                        fill={theme === 'dark' ? '#e2e8f0' : '#0f172a'}
                        fontSize="10.5"
                        fontWeight="600"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {spot.id.toUpperCase()}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Zone Legend */}
          <div className="px-4 py-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-slate-600 dark:text-slate-400">
            {Object.entries(ZONE_COLORS).map(([key, val]) => (
              <div key={key} className="inline-flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-sm shrink-0"
                  style={{ backgroundColor: val.badge }}
                />
                <span>{lang === 'ar' ? val.labelAr : val.labelEn}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right/Inspection Control Deck */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-mono-tech text-sky-700 dark:text-sky-400 font-semibold">
                  #{String(selected.num).padStart(2, '0')} · {selected.zone.toUpperCase()}
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5 leading-snug">
                  {selected.name[lang]}
                </h2>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-xs">
              <div className="text-slate-500 dark:text-slate-400 mb-0.5">
                {lang === 'ar' ? 'خط الجهد النموذجي (عام)' : 'Typical Nominal Rail (General)'}
              </div>
              <div className="font-mono-tech font-semibold text-slate-900 dark:text-white">
                {selected.typicalRail}
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'الوظيفة الهندسية' : 'Electrical Function'}
                </div>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-xs sm:text-sm">
                  {selected.functionText[lang]}
                </p>
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  {lang === 'ar' ? 'المواصفات التقنية' : 'Specifications'}
                </div>
                <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm">
                  {selected.specsText[lang]}
                </p>
              </div>
              <div>
                <div className="text-xs font-semibold text-rose-700 dark:text-rose-400 mb-1">
                  {lang === 'ar' ? 'أعراض العطل الشائعة' : 'Common Failure Symptoms'}
                </div>
                <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm">
                  {selected.failureSymptoms[lang]}
                </p>
              </div>
              <div>
                <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
                  {lang === 'ar' ? 'طريقة الفحص المبدئية' : 'Testing Guidance'}
                </div>
                <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm">
                  {selected.testingTip[lang]}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              {selected.relatedHardwareId && (
                <button
                  onClick={() => navigateTo('hardware', selected.relatedHardwareId)}
                  className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'فتح صفحة المكوّن' : 'Open Hardware Article'}</span>
                </button>
              )}
              {selected.relatedTroubleshootingId && (
                <button
                  onClick={() =>
                    navigateTo('troubleshooting', selected.relatedTroubleshootingId)
                  }
                  className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'دليل الإصلاح المرتبط' : 'Repair Guide'}</span>
                </button>
              )}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/70 dark:bg-amber-950/30 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              {lang === 'ar'
                ? 'لا تطبق قياس المقاومة على لوحة موصولة بالطاقة. استعن دائماً بمخطط اللوحة الدقيق ومراجعتها.'
                : 'Always disconnect AC and battery prior to resistance/diode checks. Confirm exact PCB revision schematics.'}
            </span>
          </div>
        </div>
      </div>

      {/* Quick Numbered Selector Grid */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          {lang === 'ar' ? 'فهرس المكونات المرقمة (1–18)' : 'Quick Component Index (1–18)'}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {MOTHERBOARD_HOTSPOTS.map((spot) => (
            <button
              key={spot.id}
              onClick={() => setSelected(spot)}
              className={`px-3 py-2 rounded-lg text-start text-xs border transition-colors ${
                selected.id === spot.id
                  ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/40 text-sky-900 dark:text-sky-200 font-semibold'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-slate-400'
              }`}
            >
              <span className="font-mono-tech me-1.5 text-slate-400">
                {String(spot.num).padStart(2, '0')}
              </span>
              <span className="truncate inline-block align-bottom max-w-[140px]">
                {spot.name[lang]}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Power Sequence Flow */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {lang === 'ar'
              ? 'تسلسل تشغيل الطاقة في اللوحة الأم (Power Sequence: S5 → S0)'
              : 'Motherboard Power Sequence (S5 → S0)'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {lang === 'ar'
              ? 'الترتيب المنطقي الذي يتتبعه المهندس عند تشخيص لوحة لا تقلع (No Power / No POST).'
              : 'Logical handshaking chain traced by board-level technicians diagnosing No Power / No POST.'}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {POWER_SEQUENCE_STAGES.map((st) => (
            <div
              key={st.step}
              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2"
            >
              <div className="flex items-center justify-between text-xs font-mono-tech">
                <span className="text-slate-400">Step {st.step}</span>
                <span className="font-semibold text-sky-700 dark:text-sky-400">{st.signal}</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {st.title[lang]}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {st.detail[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Real Motherboard Reference Photos */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          {lang === 'ar'
            ? 'صور فوتوغرافية حقيقية للوحات أم موثقة'
            : 'Verified Real Motherboard Reference Photographs'}
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <VerifiedPhotoCard photo={VERIFIED_PHOTOS.motherboardAtx} aspect="fourThree" />
          <VerifiedPhotoCard photo={VERIFIED_PHOTOS.laptopMainboard} aspect="fourThree" />
        </div>
      </section>
    </div>
  );
}

import { useState, useRef } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Gauge,
  Volume2,
  VolumeX,
  Zap,
  ZapOff,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import {
  VIRTUAL_SCENARIOS,
  VIRTUAL_TEST_POINTS,
  type MeterMode,
  type VirtualTestPoint,
} from '../data/motherboardLabData';
import { VERIFIED_PHOTOS } from '../data/verifiedMedia';
import { VerifiedPhotoCard } from './VerifiedPhotoCard';

export function VirtualMultimeterLab() {
  const { lang, toggleItemCompleted } = useApp();
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [mode, setMode] = useState<MeterMode>('DCV');
  const [selectedTp, setSelectedTp] = useState<VirtualTestPoint | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [diagnosisPick, setDiagnosisPick] = useState('');
  const [diagnosisResult, setDiagnosisResult] = useState<'none' | 'correct' | 'wrong'>('none');
  const [history, setHistory] = useState<
    { tp: string; mode: MeterMode; value: string; warning?: boolean }[]
  >([]);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const scenario = VIRTUAL_SCENARIOS[scenarioIdx];

  const playBeep = () => {
    if (!soundEnabled) return;
    try {
      const ctx = audioCtxRef.current || new AudioContext();
      audioCtxRef.current = ctx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 2100;
      gain.gain.value = 0.06;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.14);
    } catch {
      // AudioContext blocked or unavailable
    }
  };

  const getReading = (tp: VirtualTestPoint, m: MeterMode) => {
    if (m === 'OFF') return { display: '— — —', warning: false, buzz: false, note: '' };
    const data = scenario.readings[tp.id];
    if (!data) return { display: 'OL', warning: false, buzz: false, note: '' };

    // Safety interlock! Measuring Ω / Diode / Continuity on a powered board
    if (scenario.boardPowered && (m === 'OHM' || m === 'DIODE' || m === 'CONT')) {
      return {
        display: 'ERR · LIVE!',
        warning: true,
        buzz: false,
        note:
          lang === 'ar'
            ? 'خطأ سلامة! اللوحة متصلة بالطاقة حالياً. لا تستخدم وضع المقاومة أو الجرس أو الدايود على دائرة مشحونة بالكهرباء.'
            : 'SAFETY ERROR! Board is powered live. Never probe Ohms, Diode, or Continuity on a live rail!',
      };
    }

    if (m === 'DCV') {
      return {
        display: data.dcv,
        warning: Boolean(data.alert),
        buzz: false,
        note: data.alert ? data.alert[lang] : tp.note[lang],
      };
    }
    if (m === 'OHM') {
      return {
        display: data.ohm,
        warning: data.ohm.includes('0.2 Ω'),
        buzz: false,
        note: data.alert ? data.alert[lang] : tp.note[lang],
      };
    }
    if (m === 'DIODE') {
      return {
        display: data.diode,
        warning: data.diode === '0.001 V',
        buzz: false,
        note: data.alert ? data.alert[lang] : tp.note[lang],
      };
    }
    return {
      display: data.cont ? '0.00 Ω · BEEP' : 'OL (Open)',
      warning: data.cont && tp.id !== 'gnd',
      buzz: data.cont,
      note: data.alert ? data.alert[lang] : tp.note[lang],
    };
  };

  const activeReading = selectedTp ? getReading(selectedTp, mode) : null;

  const handleProbe = (tp: VirtualTestPoint) => {
    setSelectedTp(tp);
    const reading = getReading(tp, mode);
    if (reading.buzz) playBeep();
    if (mode !== 'OFF') {
      setHistory((prev) =>
        [{ tp: tp.label, mode, value: reading.display, warning: reading.warning }, ...prev].slice(
          0,
          8
        )
      );
    }
  };

  const handleScenarioChange = (idx: number) => {
    setScenarioIdx(idx);
    setSelectedTp(null);
    setDiagnosisPick('');
    setDiagnosisResult('none');
    setHistory([]);
    // Auto-select safe default meter mode based on scenario power state
    setMode(VIRTUAL_SCENARIOS[idx].boardPowered ? 'DCV' : 'OHM');
  };

  const verifyDiagnosis = () => {
    if (!diagnosisPick) return;
    if (diagnosisPick === scenario.expectedDiagnosisId) {
      setDiagnosisResult('correct');
      void toggleItemCompleted(`vlab-${scenario.id}`, 'lab');
    } else {
      setDiagnosisResult('wrong');
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="text-xs font-semibold text-sky-700 dark:text-sky-400">
          {lang === 'ar'
            ? 'المختبر الافتراضي الآمن للتدريب'
            : 'Risk-Free Virtual Electronics Training Sandbox'}
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          {lang === 'ar'
            ? 'مختبر فحص اللوحة الأم بالملتيميتر الرقمي'
            : 'Virtual Multimeter & Board Diagnostics Lab'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          {lang === 'ar'
            ? 'تدرب على اختيار وضع الملتيميتر المناسب وفحص نقاط الطاقة والبحث عن القِصر بأمان تام دون مخاطرة إتلاف قطعة حقيقية.'
            : 'Practice selecting multimeter modes, checking standby rails, and isolating shorts safely with zero risk of damaging real hardware.'}
        </p>
      </div>

      {/* Scenario selector */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {VIRTUAL_SCENARIOS.map((sc, idx) => (
          <button
            key={sc.id}
            onClick={() => handleScenarioChange(idx)}
            className={`text-start p-3.5 rounded-xl border transition-colors ${
              idx === scenarioIdx
                ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/40'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-400'
            }`}
          >
            <div className="flex items-center justify-between text-[11px] font-semibold mb-1">
              <span className="text-slate-500 dark:text-slate-400">
                #{idx + 1}
              </span>
              <span
                className={`inline-flex items-center gap-1 ${
                  sc.boardPowered
                    ? 'text-amber-700 dark:text-amber-400'
                    : 'text-emerald-700 dark:text-emerald-400'
                }`}
              >
                {sc.boardPowered ? <Zap className="w-3 h-3" /> : <ZapOff className="w-3 h-3" />}
                {sc.boardPowered
                  ? lang === 'ar'
                    ? 'متصلة بالكهرباء'
                    : 'POWERED'
                  : lang === 'ar'
                    ? 'مفصولة'
                    : 'UNPOWERED'}
              </span>
            </div>
            <div className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
              {sc.title[lang]}
            </div>
          </button>
        ))}
      </div>

      {/* Two-zone lab */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* PCB Probing Canvas */}
        <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-semibold text-slate-800 dark:text-slate-100">
              {scenario.title[lang]}
            </div>
            <span
              className={`text-[11px] font-semibold inline-flex items-center gap-1 ${
                scenario.boardPowered
                  ? 'text-amber-700 dark:text-amber-400'
                  : 'text-emerald-700 dark:text-emerald-400'
              }`}
            >
              {scenario.boardPowered ? <Zap className="w-3.5 h-3.5" /> : <ZapOff className="w-3.5 h-3.5" />}
              {scenario.boardPowered
                ? lang === 'ar'
                  ? 'حالة اللوحة: تعمل (استخدم DCV فقط!)'
                  : 'Board State: LIVE (Use DCV only!)'
                : lang === 'ar'
                  ? 'حالة اللوحة: مفصولة (مناسبة لـ Ω / Diode)'
                  : 'Board State: UNPOWERED (Safe for Ω / Diode)'}
            </span>
          </div>

          <p className="px-4 pt-3 text-xs text-slate-600 dark:text-slate-400">
            {scenario.description[lang]}
          </p>

          <div className="p-4 pcb-grid" dir="ltr">
            <svg viewBox="0 0 720 400" className="w-full h-auto block select-none">
              <rect
                x="24"
                y="24"
                width="672"
                height="352"
                rx="16"
                fill="#0e2a2f"
                stroke="#1e5159"
                strokeWidth="3"
              />
              {/* Schematic copper rails */}
              <g stroke="rgba(56,189,248,0.35)" strokeWidth="3" fill="none">
                <path d="M110 120 H250" />
                <path d="M250 120 H430 V180" />
                <path d="M250 120 V290" />
                <path d="M430 180 V290" />
                <path d="M430 180 H610 V150" />
                <path d="M110 310 H610 V290" />
              </g>
              {/* Reference chip rectangles */}
              <rect x="210" y="255" width="70" height="70" rx="6" fill="#1e293b" stroke="#64748b" />
              <text x="245" y="247" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="IBM Plex Mono">
                SPI BIOS IC
              </text>
              <circle cx="610" cy="290" r="34" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
              <text x="610" y="340" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="IBM Plex Mono">
                CR2032
              </text>
              <rect x="565" y="105" width="90" height="80" rx="6" fill="#1e293b" stroke="#64748b" />
              <text x="610" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="IBM Plex Mono">
                CPU VRM COIL
              </text>

              {/* Interactive test points */}
              {VIRTUAL_TEST_POINTS.map((tp) => {
                const isActive = selectedTp?.id === tp.id;
                return (
                  <g
                    key={tp.id}
                    onClick={() => handleProbe(tp)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={tp.x}
                      cy={tp.y}
                      r={isActive ? 22 : 18}
                      fill={isActive ? 'rgba(14,165,233,0.35)' : 'rgba(250,204,21,0.18)'}
                      stroke={isActive ? '#38bdf8' : '#facc15'}
                      strokeWidth={isActive ? 3.5 : 2}
                    />
                    <circle cx={tp.x} cy={tp.y} r="7" fill={tp.id === 'gnd' ? '#1e293b' : '#eab308'} stroke="#fff" strokeWidth="1.5" />
                    <rect
                      x={tp.x - 42}
                      y={tp.y - 42}
                      width="84"
                      height="18"
                      rx="4"
                      fill="rgba(15,23,42,0.9)"
                    />
                    <text
                      x={tp.x}
                      y={tp.y - 29}
                      textAnchor="middle"
                      fill="#f8fafc"
                      fontSize="10"
                      fontWeight="600"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      {tp.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div className="px-4 pb-3 text-[11px] text-slate-500 dark:text-slate-400">
            {lang === 'ar'
              ? 'المجس الأسود ثابت على الأرضي GND؛ انقر على أي نقطة ذهبية لملامستها بالمجس الأحمر.'
              : 'Black probe is referenced to GND. Click any gold test pad to touch the red probe.'}
          </div>
        </div>

        {/* Right: Virtual Digital Multimeter Console */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-900 text-white p-5 space-y-4 shadow-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400">
                <Gauge className="w-4 h-4" />
                <span>WISAM DMM-87 Simulator</span>
              </div>
              <button
                onClick={() => setSoundEnabled((s) => !s)}
                aria-label="Toggle continuity beep"
                className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200"
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
            </div>

            {/* LCD Display */}
            <div
              className={`rounded-lg p-4 border-2 transition-colors ${
                activeReading?.warning
                  ? 'bg-amber-950/90 border-amber-500 text-amber-200'
                  : 'bg-[#cad5c0] border-slate-700 text-slate-950'
              }`}
              dir="ltr"
            >
              <div className="flex items-center justify-between text-[11px] font-mono-tech opacity-80 mb-1">
                <span>MODE: {mode}</span>
                <span>{selectedTp ? selectedTp.label : 'STANDBY'}</span>
              </div>
              <div className="text-3xl sm:text-4xl font-bold font-mono-tech tracking-tight text-end py-1">
                {activeReading ? activeReading.display : mode === 'OFF' ? 'OFF' : '0.00'}
              </div>
            </div>

            {activeReading?.note && (
              <div
                className={`text-xs rounded-lg p-3 leading-relaxed flex items-start gap-2 ${
                  activeReading.warning
                    ? 'bg-amber-500/20 text-amber-200 border border-amber-500/40'
                    : 'bg-slate-800 text-slate-200'
                }`}
              >
                {activeReading.warning && <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />}
                <span>{activeReading.note}</span>
              </div>
            )}

            {/* Mode Dial Buttons */}
            <div className="grid grid-cols-5 gap-1.5">
              {(
                [
                  { id: 'OFF', label: 'OFF' },
                  { id: 'DCV', label: 'V⎓' },
                  { id: 'OHM', label: 'Ω' },
                  { id: 'DIODE', label: 'Diode' },
                  { id: 'CONT', label: 'Beep' },
                ] as { id: MeterMode; label: string }[]
              ).map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => setMode(btn.id)}
                  className={`py-2.5 rounded-lg text-xs font-mono-tech font-semibold transition-colors ${
                    mode === btn.id
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>

            {/* Probe History Log */}
            {history.length > 0 && (
              <div className="pt-2 border-t border-slate-800 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>{lang === 'ar' ? 'سجل القياسات' : 'Recent Readings'}</span>
                  <button
                    onClick={() => setHistory([])}
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{lang === 'ar' ? 'مسح' : 'Clear'}</span>
                  </button>
                </div>
                <div className="space-y-1 max-h-32 overflow-y-auto" dir="ltr">
                  {history.map((h, i) => (
                    <div
                      key={i}
                      className={`flex items-center justify-between text-[11px] font-mono-tech px-2 py-1 rounded ${
                        h.warning ? 'bg-amber-900/50 text-amber-200' : 'bg-slate-800/70 text-slate-200'
                      }`}
                    >
                      <span>
                        {h.tp} ({h.mode})
                      </span>
                      <span className="font-semibold">{h.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Interactive Diagnosis Check */}
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'تحقق من تشخيصك لهذه الحالة' : 'Submit Your Diagnosis'}
            </h2>
            <div className="space-y-2">
              {scenario.diagnosisOptions.map((opt) => (
                <label
                  key={opt.id}
                  className="flex items-start gap-2.5 text-xs sm:text-sm cursor-pointer p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <input
                    type="radio"
                    name="diag"
                    checked={diagnosisPick === opt.id}
                    onChange={() => {
                      setDiagnosisPick(opt.id);
                      setDiagnosisResult('none');
                    }}
                    className="mt-1"
                  />
                  <span className="text-slate-800 dark:text-slate-200">{opt.label[lang]}</span>
                </label>
              ))}
            </div>
            <button
              onClick={verifyDiagnosis}
              disabled={!diagnosisPick}
              className="w-full py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 disabled:opacity-40 text-white text-xs font-semibold transition-colors"
            >
              {lang === 'ar' ? 'تأكيد النتيجة' : 'Verify Diagnosis'}
            </button>

            {diagnosisResult === 'correct' && (
              <div className="p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-xs text-emerald-900 dark:text-emerald-200 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  {lang === 'ar' ? 'تشخيص صحيح! ' : 'Correct diagnosis! '}
                  {scenario.solutionExplanation[lang]}
                </span>
              </div>
            )}
            {diagnosisResult === 'wrong' && (
              <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs text-rose-900 dark:text-rose-200">
                {lang === 'ar'
                  ? 'التشخيص غير دقيق؛ أعد فحص جميع نقاط الاختبار باستخدام الوضع المناسب.'
                  : 'Not quite right — re-probe all test points using the safe meter mode.'}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Real multimeter reference photos */}
      <section className="grid md:grid-cols-2 gap-6">
        <VerifiedPhotoCard photo={VERIFIED_PHOTOS.multimeterFluke} aspect="fourThree" />
        <VerifiedPhotoCard photo={VERIFIED_PHOTOS.multimeterPcb} aspect="fourThree" />
      </section>
    </div>
  );
}

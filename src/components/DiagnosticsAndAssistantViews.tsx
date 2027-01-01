import { useState, useEffect } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Save,
  Stethoscope,
  Trash2,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { TROUBLESHOOTING_GUIDES, BSOD_CODES_TABLE } from '../data/troubleshootingData';
import type { TroubleshootingEntry } from '../types';

export function TroubleshootingCenterView() {
  const { lang, selectedItemId, setSelectedItemId } = useApp();
  const [filter, setFilter] = useState<'all' | 'hardware' | 'software' | 'bsod'>('all');
  const [active, setActive] = useState<TroubleshootingEntry | null>(null);

  useEffect(() => {
    if (selectedItemId) {
      const match = TROUBLESHOOTING_GUIDES.find((g) => g.id === selectedItemId);
      if (match) setActive(match);
    }
  }, [selectedItemId]);

  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const filtered =
    filter === 'all' || filter === 'bsod'
      ? TROUBLESHOOTING_GUIDES
      : TROUBLESHOOTING_GUIDES.filter((g) => g.type === filter);

  if (active) {
    return (
      <article className="space-y-6">
        <button
          onClick={() => {
            setActive(null);
            setSelectedItemId(null);
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 dark:text-sky-400 hover:underline"
        >
          <BackIcon className="w-4 h-4" />
          <span>{lang === 'ar' ? 'العودة إلى مركز الأعطال' : 'Back to Troubleshooting Center'}</span>
        </button>

        {active.safetyWarning && (
          <div className="p-4 rounded-xl border border-rose-200 dark:border-rose-900/70 bg-rose-50/80 dark:bg-rose-950/40 flex items-start gap-3 text-sm text-rose-900 dark:text-rose-200 font-medium">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{active.safetyWarning[lang]}</span>
          </div>
        )}

        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {active.type === 'hardware'
              ? lang === 'ar'
                ? 'عطل عتادي (Hardware)'
                : 'Hardware Failure'
              : lang === 'ar'
                ? 'عطل برمجي (Software)'
                : 'Software Failure'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {active.title[lang]}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {active.description[lang]}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'الأسباب المحتملة' : 'Possible Causes'}
            </h2>
            <ul className="list-disc ps-5 space-y-1 text-sm text-slate-600 dark:text-slate-300">
              {active.possibleCauses.map((c, i) => (
                <li key={i}>{c[lang]}</li>
              ))}
            </ul>
          </div>
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'الأعراض الملاحَظة' : 'Observed Symptoms'}
            </h2>
            <ul className="list-disc ps-5 space-y-1 text-sm text-slate-600 dark:text-slate-300">
              {active.symptoms.map((s, i) => (
                <li key={i}>{s[lang]}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="p-5 rounded-xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/70 dark:bg-sky-950/30 space-y-1.5">
          <h2 className="text-sm font-bold text-sky-900 dark:text-sky-200">
            {lang === 'ar'
              ? 'كيف تميّز بين الأسباب المحتملة (Differential Diagnosis)'
              : 'Differential Diagnosis (Separating Causes)'}
          </h2>
          <p className="text-sm text-sky-950/90 dark:text-sky-100/90 leading-relaxed">
            {active.differentialDiagnosis[lang]}
          </p>
        </div>

        <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {lang === 'ar' ? 'خطوات التشخيص المتسلسلة' : 'Step-by-Step Troubleshooting'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-700 dark:text-slate-200">
              {lang === 'ar' ? 'الأدوات المطلوبة: ' : 'Tools Required: '}
            </span>
            {active.toolsRequired.map((t) => t[lang]).join(' · ')}
          </p>
          <ol className="list-decimal ps-5 space-y-2 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
            {active.steps.map((st, i) => (
              <li key={i}>{st[lang]}</li>
            ))}
          </ol>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'عزل المكوّن المعيب وإجراء الإصلاح' : 'Isolating & Repairing'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {active.isolatingDefectivePart[lang]}
            </p>
            <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed pt-2 border-t border-slate-200 dark:border-slate-800">
              {active.repairProcedure[lang]}
            </p>
          </div>
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'التحقق بعد الإصلاح والوقاية' : 'Verification & Prevention'}
            </h2>
            <p className="text-sm text-emerald-800 dark:text-emerald-300 leading-relaxed">
              {active.verification[lang]}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-200 dark:border-slate-800">
              {active.prevention[lang]}
            </p>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {lang === 'ar'
              ? 'مركز الأعطال والصيانة الاحترافية (30 دليلاً)'
              : 'Repair & Troubleshooting Center (30 Guides)'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {lang === 'ar'
              ? 'مقسم حسب الأعراض المادية (18) والبرمجية (12) مع جدول رموز BSOD.'
              : 'Symptom-driven diagnostics covering 18 hardware faults, 12 software faults, and BSOD stop codes.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg w-fit">
          {(
            [
              { id: 'all', ar: 'الكل (30)', en: 'All (30)' },
              { id: 'hardware', ar: 'أعطال عتادية (18)', en: 'Hardware (18)' },
              { id: 'software', ar: 'أعطال برمجية (12)', en: 'Software (12)' },
              { id: 'bsod', ar: 'جدول BSOD', en: 'BSOD Codes' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              onClick={() => setFilter(t.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                filter === t.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {t[lang]}
            </button>
          ))}
        </div>
      </div>

      {filter === 'bsod' ? (
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-x-auto bg-white dark:bg-slate-900">
          <table className="w-full text-xs sm:text-sm min-w-[640px]">
            <thead className="bg-slate-100 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200">
              <tr>
                <th className="p-3 text-start">Stop Code</th>
                <th className="p-3 text-start">Hex</th>
                <th className="p-3 text-start">{lang === 'ar' ? 'المعنى' : 'Meaning'}</th>
                <th className="p-3 text-start">{lang === 'ar' ? 'أول إجراء فحص' : 'First Check'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {BSOD_CODES_TABLE.map((row) => (
                <tr key={row.hex}>
                  <td className="p-3 font-mono-tech font-semibold text-sky-700 dark:text-sky-400">
                    {row.code}
                  </td>
                  <td className="p-3 font-mono-tech text-slate-500">{row.hex}</td>
                  <td className="p-3 text-slate-700 dark:text-slate-300">{row.meaning[lang]}</td>
                  <td className="p-3 text-slate-800 dark:text-slate-200">{row.check[lang]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <button
              key={item.id}
              onClick={() => setActive(item)}
              className="text-start p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400 dark:hover:border-sky-600 transition-colors space-y-2 group"
            >
              <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                {item.type === 'hardware'
                  ? lang === 'ar'
                    ? 'عتاد · Hardware'
                    : 'Hardware'
                  : lang === 'ar'
                    ? 'برمجيات · Software'
                    : 'Software'}
              </div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-400 leading-snug">
                {item.title[lang]}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                {item.description[lang]}
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const SYMPTOM_PLANS: Record<
  string,
  {
    causes: { ar: string; en: string }[];
    steps: { ar: string; en: string }[];
    safetyNote?: { ar: string; en: string };
  }
> = {
  power: {
    causes: [
      { ar: 'عطل كابل الكهرباء أو الشاحن أو مقبس الحائط', en: 'Dead AC outlet, cord, or power adapter' },
      { ar: 'قِصر على خط الطاقة الرئيسي (19V B+ / +12V) يمنع التشغيل', en: 'Short circuit on main power rail (19V B+ / +12V)' },
      { ar: 'تلف زر التشغيل أو فشل مزود الطاقة PSU', en: 'Faulty power button switch or desktop PSU' },
    ],
    steps: [
      { ar: 'فحص الشاحن/كابل الكهرباء وإجراء تفريغ شحنة (Power Drain لمدة 20 ثانية).', en: 'Verify wall outlet/charger output and run a 20s power drain.' },
      { ar: 'فصل كافة الملحقات الخارجية (USB / Dock / SD Cards) وإعادة التجربة.', en: 'Strip all external USB devices/docks and retry.' },
      { ar: 'مكتبي: اختبار PSU خارجياً عبر ATX Tester — لابتوب: قياس جهد الشاحن عند الدخل.', en: 'Desktop: external PSU tester. Laptop: inspect adapter LED and DC_IN voltage.' },
      { ar: 'قياس الممانعة على الملفات الرئيسية باستخدام الملتيميتر (الجهاز مفصول تماماً!).', en: 'Measure resistance-to-ground across major coils with ALL power removed.' },
    ],
    safetyNote: {
      ar: 'ممنوع فتح مزود الطاقة المكتبي ATX PSU أو قياس المقاومة أثناء وجود كهرباء.',
      en: 'Never open an ATX PSU or measure Ohms on a live circuit.',
    },
  },
  display: {
    causes: [
      { ar: 'سوء تلامس أو عطل شريحة RAM', en: 'Unseated, oxidized, or faulty RAM stick' },
      { ar: 'انقطاع كابل الشاشة eDP أو تلف فيوز الإضاءة الخلفية', en: 'Damaged eDP flex cable or blown backlight fuse' },
      { ar: 'عطل BIOS أو توصيل كابل الشاشة بالمنفذ الخطأ', en: 'Corrupt BIOS or wrong display output port' },
    ],
    steps: [
      { ar: 'فحص استجابة مصباح Caps Lock عند الضغط المتكرر (يؤكد إن كان الجهاز قد اجتاز POST).', en: 'Test Caps Lock LED toggle to verify if POST completed.' },
      { ar: 'توصيل شاشة خارجية عبر HDMI / DisplayPort لعزل الشاشة المدمجة.', en: 'Connect external monitor via HDMI/DP to rule out LCD/eDP faults.' },
      { ar: 'تسليط مصباح هاتف بزاوية على الشاشة السوداء للبحث عن صورة باهتة (فحص Backlight).', en: 'Run diagonal flashlight test for dim unlit image.' },
      { ar: 'تنظيف وإعادة تركيب شريحة RAM واحدة منفردة ثم عمل Clear CMOS.', en: 'Test single clean RAM stick across slots and reset CMOS.' },
    ],
  },
  charging: {
    causes: [
      { ar: 'تلف سلك التعرف ID أو متحكم USB-C PD', en: 'Broken Center ID pin or faulty USB-C PD controller' },
      { ar: 'تدهور خلايا البطارية أو قفل دائرة BMS', en: 'Exhausted battery cells or BMS lockout' },
      { ar: 'خلل في منفذ الشحن أو دائرة الشحن Charger IC', en: 'Loose DC jack or defective charger IC' },
    ],
    steps: [
      { ar: 'قراءة حقل AC Adapter Type داخل BIOS للتحقق من تعرف الجهاز على القدرة بالواط.', en: 'Verify detected AC adapter wattage inside BIOS/UEFI.' },
      { ar: 'إصدار تقرير `powercfg /batteryreport` ومقارنة السعة التصميمية بالسعة الفعلية.', en: 'Run `powercfg /batteryreport` to check wear level.' },
      { ar: 'تجربة شاحن أصلي مطابق للقدرة الموصى بها للموديل.', en: 'Cross-test with a verified OEM adapter of correct wattage.' },
    ],
  },
  thermal: {
    causes: [
      { ar: 'انسداد زعانف المشتت بالوبر والغبار', en: 'Dust mat obstructing heatsink exhaust fins' },
      { ar: 'جفاف المعجون الحراري أو توقف المروحة/مضخة التبريد', en: 'Dried thermal paste or stalled fan/pump' },
      { ar: 'تلف أنبوب حراري Heatpipe', en: 'Punctured/failed heatpipe losing vacuum' },
    ],
    steps: [
      { ar: 'مراقبة الحرارة والتردد في HWiNFO64 أثناء الخمول وتحت الضغط.', en: 'Log idle vs load die temperatures in HWiNFO64.' },
      { ar: 'فحص دوران المراوح وتنظيف الفتحات مع تثبيت الشفرات باليد.', en: 'Clean intake/exhaust fins holding fan blades steady.' },
      { ar: 'تجديد المعجون الحراري والتأكد من إحكام قاعدة التبريد.', en: 'Repaste CPU/GPU dies cleanly.' },
    ],
  },
  boot: {
    causes: [
      { ar: 'فساد ملفات الإقلاع BCD/EFI أو تحديث Windows معيب', en: 'Corrupt EFI/BCD bootloader or broken OS update' },
      { ar: 'تغيير وضع SATA/AHCI/VMD في BIOS', en: 'Storage controller mode mismatch in BIOS' },
      { ar: 'تلف فيزيائي أو منطقي في SSD/HDD', en: 'Physical or logical storage drive failure' },
    ],
    steps: [
      { ar: 'التحقق من ظهور القرص الفيزيائي بسعته الحقيقية داخل BIOS.', en: 'Confirm physical drive model & capacity appear in BIOS.' },
      { ar: 'التأكد من توافق وضع Boot Mode (UEFI مع GPT / Legacy مع MBR).', en: 'Verify UEFI matches GPT partition scheme.' },
      { ar: 'الإقلاع إلى WinRE وفحص ملفات الإقلاع عبر `bcdboot` وإزالة آخر تحديث معيب.', en: 'Enter WinRE to inspect updates or rebuild boot records.' },
      { ar: 'فحص SMART للقرص من بيئة Linux Live قبل أي عملية فرمتة.', en: 'Check SMART counters before attempting repair or formatting.' },
    ],
  },
};

export function DiagnosticAssistantView() {
  const { lang, saveDiagnosticLog, diagnosticLogs, deleteDiagnosticLog } = useApp();
  const [deviceType, setDeviceType] = useState('Laptop');
  const [brand, setBrand] = useState('Dell');
  const [model, setModel] = useState('');
  const [os, setOs] = useState('Windows 11');
  const [category, setCategory] = useState<'power' | 'display' | 'charging' | 'thermal' | 'boot'>('display');
  const [symptoms, setSymptoms] = useState('');
  const [generated, setGenerated] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [savedNotice, setSavedNotice] = useState(false);

  const plan = SYMPTOM_PLANS[category];

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setGenerated(true);
    setCheckedSteps({});
    setSavedNotice(false);
  };

  const handleSaveLog = async () => {
    await saveDiagnosticLog({
      deviceType,
      brand,
      model: model.trim() || 'Unspecified',
      os,
      category,
      summary: (symptoms.trim() || `${brand} ${model} (${category})`).slice(0, 600),
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="text-xs font-semibold text-sky-700 dark:text-sky-400">
          {lang === 'ar'
            ? 'شجرة تشخيص هندسية منظمة'
            : 'Structured Engineering Diagnostic Wizard'}
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          {lang === 'ar' ? 'المساعد التشخيصي التفاعلي' : 'Interactive Diagnostic Assistant'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          {lang === 'ar'
            ? 'أدخل مواصفات الجهاز والأعراض المؤكدة ليولّد النظام خطة فحص منظمة تفصل بوضوح بين الحقائق المؤكدة والاحتمالات الممكنة.'
            : 'Select device metadata and confirmed symptoms to generate a structured troubleshooting sequence strictly separating confirmed findings from hypotheses.'}
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleGenerate}
          className="lg:col-span-5 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"
        >
          <div className="grid grid-cols-2 gap-3">
            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'ar' ? 'نوع الحاسوب' : 'Computer Type'}
              </span>
              <select
                value={deviceType}
                onChange={(e) => setDeviceType(e.target.value)}
                className="w-full h-9 px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
              >
                <option value="Laptop">Laptop</option>
                <option value="Desktop">Desktop</option>
                <option value="Workstation">Workstation</option>
                <option value="Mini PC">Mini PC</option>
                <option value="All-in-One">All-in-One</option>
              </select>
            </label>

            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'ar' ? 'العلامة التجارية' : 'Brand'}
              </span>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full h-9 px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
              >
                <option value="Dell">Dell</option>
                <option value="HP">HP</option>
                <option value="Lenovo">Lenovo</option>
                <option value="ASUS">ASUS</option>
                <option value="Acer">Acer</option>
                <option value="Apple">Apple</option>
                <option value="Custom PC">Custom PC</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'ar' ? 'الموديل (اختياري)' : 'Model'}
              </span>
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="e.g. Latitude 5420"
                className="w-full h-9 px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </label>
            <label className="block space-y-1 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'ar' ? 'نظام التشغيل' : 'Operating System'}
              </span>
              <select
                value={os}
                onChange={(e) => setOs(e.target.value)}
                className="w-full h-9 px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
              >
                <option value="Windows 11">Windows 11</option>
                <option value="Windows 10">Windows 10</option>
                <option value="Linux">Linux</option>
                <option value="macOS">macOS</option>
                <option value="No OS / BIOS Only">No OS / BIOS Only</option>
              </select>
            </label>
          </div>

          <label className="block space-y-1 text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {lang === 'ar' ? 'تصنيف المشكلة' : 'Problem Category'}
            </span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as typeof category)}
              className="w-full h-9 px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
            >
              <option value="display">
                {lang === 'ar' ? 'يعمل لكن الشاشة سوداء / لا توجد صورة' : 'Power on, black screen / no display'}
              </option>
              <option value="power">
                {lang === 'ar' ? 'لا يعمل نهائياً (Dead / No Power)' : 'Completely dead / no power'}
              </option>
              <option value="charging">
                {lang === 'ar' ? 'البطارية لا تشحن أو الشاحن غير معروف' : 'Battery not charging / adapter issue'}
              </option>
              <option value="thermal">
                {lang === 'ar' ? 'ارتفاع الحرارة / ضجيج مروحة / انطفاء' : 'Overheating / fan noise / throttling'}
              </option>
              <option value="boot">
                {lang === 'ar' ? 'Windows لا يقلع / Boot Loop' : 'OS boot failure / boot loop'}
              </option>
            </select>
          </label>

          <label className="block space-y-1 text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {lang === 'ar' ? 'وصف الأعراض المؤكدة التي لاحظتها' : 'Confirmed Observed Symptoms'}
            </span>
            <textarea
              rows={3}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder={
                lang === 'ar'
                  ? 'مثال: المروحة تدور، مصباح الطاقة مضيء، لكن الشاشة سوداء...'
                  : 'Example: Power LED turns on, fan spins, Caps Lock unresponsive...'
              }
              className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
            />
          </label>

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Stethoscope className="w-4 h-4" />
            <span>{lang === 'ar' ? 'توليد خطة الفحص المنظمة' : 'Generate Diagnostic Plan'}</span>
          </button>
        </form>

        {/* Diagnostic Output */}
        <div className="lg:col-span-7 space-y-4">
          {!generated ? (
            <div className="p-8 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-center space-y-2 bg-white/60 dark:bg-slate-900/40">
              <ClipboardCheck className="w-8 h-8 text-slate-400 mx-auto" />
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'ar'
                  ? 'اختر تفاصيل الجهاز والأعراض ثم اضغط "توليد خطة الفحص"'
                  : 'Enter device specs and symptoms to generate a structured diagnostic tree.'}
              </p>
            </div>
          ) : (
            <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {brand} {model || deviceType} — {os}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {lang === 'ar'
                      ? 'تمييز صارم بين المعطيات المؤكدة والأسباب المحتملة.'
                      : 'Strict separation between confirmed observations and hypotheses.'}
                  </p>
                </div>
                <button
                  onClick={() => void handleSaveLog()}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{savedNotice ? (lang === 'ar' ? 'تم الحفظ' : 'Saved') : (lang === 'ar' ? 'حفظ التقرير' : 'Save Log')}</span>
                </button>
              </div>

              {plan.safetyNote && (
                <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs text-rose-900 dark:text-rose-200 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{plan.safetyNote[lang]}</span>
                </div>
              )}

              <div className="p-3.5 rounded-lg bg-slate-100 dark:bg-slate-800/70 space-y-1">
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  {lang === 'ar' ? '1. المعطيات المؤكدة (Confirmed Input)' : '1. Confirmed User Observations'}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  {deviceType} · {brand} {model || '—'} · {os} ·{' '}
                  {symptoms.trim() || (lang === 'ar' ? 'حسب التصنيف المختار' : 'Per selected fault category')}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-bold text-amber-800 dark:text-amber-300">
                  {lang === 'ar'
                    ? '2. الأسباب المحتملة غير المؤكدة بعد (Possible Causes)'
                    : '2. Unconfirmed Possible Causes (Hypotheses)'}
                </div>
                <ul className="list-disc ps-5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 space-y-1">
                  {plan.causes.map((c, i) => (
                    <li key={i}>{c[lang]}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-bold text-sky-800 dark:text-sky-300">
                  {lang === 'ar'
                    ? '3. خطوات الفحص الموصى بها (علّم كل خطوة تنفذها)'
                    : '3. Ordered Inspection Checklist'}
                </div>
                {plan.steps.map((st, i) => (
                  <label
                    key={i}
                    className={`flex items-start gap-2.5 p-3 rounded-lg border text-xs sm:text-sm cursor-pointer transition-colors ${
                      checkedSteps[i]
                        ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 line-through opacity-80'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checkedSteps[i])}
                      onChange={() =>
                        setCheckedSteps((prev) => ({ ...prev, [i]: !prev[i] }))
                      }
                      className="mt-1"
                    />
                    <span>{st[lang]}</span>
                  </label>
                ))}
              </div>

              <div className="text-[11px] text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200 dark:border-slate-800">
                {lang === 'ar'
                  ? `تنبيه خاص بالموديل: يرجى الرجوع إلى دليل الصيانة الرسمي لجهاز ${brand} ${model || ''} قبل استبدال أي قطعة أو حقن جهد كهربائي.`
                  : `Model-specific caveat: Consult the official ${brand} ${model || ''} Service Manual/schematic before component rework or voltage injection.`}
              </div>
            </div>
          )}

          {/* Saved Diagnostic History */}
          {diagnosticLogs.length > 0 && (
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {lang === 'ar' ? 'سجل تقاريرك التشخيصية المحفوظة' : 'Saved Diagnostic Reports'}
              </h3>
              <div className="space-y-2">
                {diagnosticLogs.slice(0, 6).map((log) => (
                  <div
                    key={log.id}
                    className="flex items-start justify-between gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 text-xs"
                  >
                    <div className="space-y-0.5">
                      <div className="font-semibold text-slate-900 dark:text-white">
                        {log.brand} {log.model} · {log.category}
                      </div>
                      <p className="text-slate-600 dark:text-slate-400">{log.summary}</p>
                    </div>
                    <button
                      onClick={() => void deleteDiagnosticLog(log.id)}
                      aria-label="Delete log"
                      className="p-1 text-slate-400 hover:text-rose-600 shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

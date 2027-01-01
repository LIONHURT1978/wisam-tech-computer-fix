import { useState, useEffect } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { COMPUTER_TYPES } from '../data/computerTypesData';
import { HARDWARE_COMPONENTS } from '../data/hardwareData';
import { SOFTWARE_TOPICS } from '../data/softwareData';
import { VerifiedPhotoCard } from './VerifiedPhotoCard';
import type { ComputerTypeEntry, HardwareEntry, SoftwareEntry } from '../types';

export function ComputerTypesView() {
  const { lang, selectedItemId, setSelectedItemId, customArticles } = useApp();
  const [filter, setFilter] = useState<'all' | 'personal' | 'enterprise' | 'specialized'>('all');
  const [active, setActive] = useState<ComputerTypeEntry | null>(null);

  useEffect(() => {
    if (selectedItemId) {
      const match = COMPUTER_TYPES.find((c) => c.id === selectedItemId);
      if (match) setActive(match);
    }
  }, [selectedItemId]);

  const list =
    filter === 'all' ? COMPUTER_TYPES : COMPUTER_TYPES.filter((c) => c.category === filter);
  const cmsExtras = customArticles.filter((a) => a.section === 'computers');
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  if (active) {
    return (
      <article className="space-y-8">
        <button
          onClick={() => {
            setActive(null);
            setSelectedItemId(null);
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 dark:text-sky-400 hover:underline"
        >
          <BackIcon className="w-4 h-4" />
          <span>{lang === 'ar' ? 'العودة إلى أنواع الحواسيب' : 'Back to Computer Types'}</span>
        </button>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <VerifiedPhotoCard photo={active.photo} aspect="fourThree" />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              {lang === 'ar' ? 'موسوعة أنواع الحواسيب' : 'Computer Types Encyclopedia'}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {active.name[lang]}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {active.summary[lang]}
            </p>

            <div className="pt-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                {lang === 'ar' ? 'المواصفات التقنية المرجعية' : 'Technical Specifications'}
              </h2>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900">
                <table className="w-full text-xs sm:text-sm">
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {active.specs.map((s, i) => (
                      <tr key={i}>
                        <td className="p-3 font-semibold text-slate-700 dark:text-slate-300 w-2/5 bg-slate-50/70 dark:bg-slate-800/40">
                          {s.label[lang]}
                        </td>
                        <td className="p-3 font-mono-tech text-slate-900 dark:text-slate-100">
                          {s.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'مبدأ العمل' : 'How It Works'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {active.howItWorks[lang]}
            </p>
          </div>
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'البنية الداخلية والمكونات' : 'Internal Structure'}
            </h2>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 list-disc ps-5">
              {active.internalStructure.map((item, i) => (
                <li key={i}>{item[lang]}</li>
              ))}
            </ul>
          </div>
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'المميزات والعيوب' : 'Advantages & Disadvantages'}
            </h2>
            <div className="space-y-3 text-sm">
              <div>
                <div className="font-semibold text-emerald-700 dark:text-emerald-400 mb-1">
                  {lang === 'ar' ? 'المميزات' : 'Advantages'}
                </div>
                <ul className="list-disc ps-5 space-y-1 text-slate-600 dark:text-slate-300">
                  {active.pros.map((p, i) => (
                    <li key={i}>{p[lang]}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="font-semibold text-rose-700 dark:text-rose-400 mb-1">
                  {lang === 'ar' ? 'العيوب' : 'Disadvantages'}
                </div>
                <ul className="list-disc ps-5 space-y-1 text-slate-600 dark:text-slate-300">
                  {active.cons.map((c, i) => (
                    <li key={i}>{c[lang]}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'الأعطال الشائعة وطرق الصيانة' : 'Common Failures & Maintenance'}
            </h2>
            <ul className="list-disc ps-5 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              {active.commonFailures.map((f, i) => (
                <li key={i}>{f[lang]}</li>
              ))}
            </ul>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
              <ul className="list-disc ps-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
                {active.maintenanceAndRepair.map((m, i) => (
                  <li key={i}>{m[lang]}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-800/40 text-sm">
          <span className="font-bold text-slate-900 dark:text-white">
            {lang === 'ar' ? 'مقارنة مع أجهزة مشابهة: ' : 'Comparison with similar devices: '}
          </span>
          <span className="text-slate-700 dark:text-slate-300">{active.comparisonNote[lang]}</span>
        </div>
      </article>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {lang === 'ar' ? 'موسوعة أنواع الحواسيب (14 فئة)' : 'Computer Types Encyclopedia (14 Classes)'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {lang === 'ar'
              ? 'شرح معماري ومقارن لكل فئة من الأجهزة الشخصية والمؤسسية والصناعية والمدمجة.'
              : 'Deep architectural breakdown across personal, enterprise, industrial, and embedded systems.'}
          </p>
        </div>
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg self-start overflow-x-auto">
          {(
            [
              { id: 'all', ar: 'الكل', en: 'All' },
              { id: 'personal', ar: 'شخصي', en: 'Personal' },
              { id: 'enterprise', ar: 'مؤسسي', en: 'Enterprise' },
              { id: 'specialized', ar: 'متخصص', en: 'Specialized' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab[lang]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((comp) => (
          <button
            key={comp.id}
            onClick={() => setActive(comp)}
            className="text-start rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400 dark:hover:border-sky-600 transition-colors overflow-hidden flex flex-col group"
          >
            <VerifiedPhotoCard
              photo={comp.photo}
              aspect="fourThree"
              className="border-0 border-b rounded-none"
            />
            <div className="p-4 space-y-2 flex-1">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {comp.category === 'personal'
                  ? lang === 'ar'
                    ? 'حواسيب شخصية'
                    : 'Personal Computing'
                  : comp.category === 'enterprise'
                    ? lang === 'ar'
                      ? 'أنظمة مؤسسية وخوادم'
                      : 'Enterprise & HPC'
                    : lang === 'ar'
                      ? 'أنظمة صناعية ومدمجة'
                      : 'Industrial & Embedded'}
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors">
                {comp.name[lang]}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                {comp.summary[lang]}
              </p>
            </div>
          </button>
        ))}
      </div>

      {cmsExtras.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {lang === 'ar' ? 'مقالات مضافة من إدارة المحتوى' : 'Custom CMS Entries'}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {cmsExtras.map((art) => (
              <div
                key={art.id}
                className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2"
              >
                <div className="text-xs text-slate-500 dark:text-slate-400">{art.category}</div>
                <h3 className="font-bold text-slate-900 dark:text-white">
                  {lang === 'ar' ? art.titleAr : art.titleEn}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {lang === 'ar' ? art.summaryAr : art.summaryEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function HardwareEncyclopediaView() {
  const {
    lang,
    selectedItemId,
    setSelectedItemId,
    navigateTo,
    completedItems,
    toggleItemCompleted,
    customArticles,
  } = useApp();
  const [filter, setFilter] = useState<'all' | HardwareEntry['category']>('all');
  const [active, setActive] = useState<HardwareEntry | null>(null);

  useEffect(() => {
    if (selectedItemId) {
      const found = HARDWARE_COMPONENTS.find((h) => h.id === selectedItemId);
      if (found) setActive(found);
    }
  }, [selectedItemId]);

  const list =
    filter === 'all'
      ? HARDWARE_COMPONENTS
      : HARDWARE_COMPONENTS.filter((h) => h.category === filter);
  const cmsExtras = customArticles.filter((a) => a.section === 'hardware');
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  if (active) {
    const done = Boolean(completedItems[`hw-${active.id}`]);
    return (
      <article className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => {
              setActive(null);
              setSelectedItemId(null);
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 dark:text-sky-400 hover:underline"
          >
            <BackIcon className="w-4 h-4" />
            <span>{lang === 'ar' ? 'العودة لموسوعة العتاد' : 'Back to Hardware Encyclopedia'}</span>
          </button>

          <button
            onClick={() => void toggleItemCompleted(`hw-${active.id}`, 'hardware')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
              done
                ? 'bg-emerald-600 text-white'
                : 'border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {done
                ? lang === 'ar'
                  ? 'تمت الدراسة'
                  : 'Marked Studied'
                : lang === 'ar'
                  ? 'تحديد كمكتمل'
                  : 'Mark as Studied'}
            </span>
          </button>
        </div>

        {active.safetyWarning && (
          <div className="p-4 rounded-xl border border-rose-200 dark:border-rose-900/70 bg-rose-50/80 dark:bg-rose-950/40 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-rose-700 dark:text-rose-400 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-rose-900 dark:text-rose-200 leading-relaxed font-medium">
              {active.safetyWarning[lang]}
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <VerifiedPhotoCard photo={active.photo} aspect="fourThree" />
            {active.id === 'motherboard' && (
              <button
                onClick={() => navigateTo('motherboard')}
                className="w-full py-2.5 px-4 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors"
              >
                {lang === 'ar'
                  ? 'فتح مختبر اللوحة الأم التفاعلي (18 مكوّناً)'
                  : 'Open Interactive 18-Point Motherboard Lab'}
              </button>
            )}
          </div>
          <div className="lg:col-span-7 space-y-5">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {active.name[lang]}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                {active.summary[lang]}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900">
              <table className="w-full text-xs sm:text-sm">
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {active.specs.map((s, idx) => (
                    <tr key={idx}>
                      <td className="p-3 font-semibold text-slate-700 dark:text-slate-300 w-2/5 bg-slate-50/70 dark:bg-slate-800/40">
                        {s.label[lang]}
                      </td>
                      <td className="p-3 font-mono-tech text-slate-900 dark:text-slate-100">
                        {s.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                {lang === 'ar' ? 'البنية الداخلية' : 'Internal Component Structure'}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {active.structure[lang]}
              </p>
            </div>
          </div>
        </div>

        {/* Parts and functions */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {lang === 'ar' ? 'الأجزاء المرئية ووظيفة كل جزء' : 'Key Parts & Functions'}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {active.parts.map((p, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1"
              >
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {p.name[lang]}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {p.function[lang]}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'كيف تعمل القطعة إلكترونياً' : 'Electronic Operation'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {active.howItWorksElectronically[lang]}
            </p>
          </div>
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'التواصل مع باقي المكونات' : 'Bus Communication'}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {active.communication[lang]}
            </p>
          </div>
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'الأعطال الشائعة والأعراض' : 'Common Failures & Symptoms'}
            </h2>
            <ul className="list-disc ps-5 space-y-1 text-sm text-slate-600 dark:text-slate-300">
              {active.commonFailures.map((f, i) => (
                <li key={i}>{f[lang]}</li>
              ))}
            </ul>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-500 mb-1">
                {lang === 'ar' ? 'أعراض التلف:' : 'Observed Symptoms:'}
              </div>
              <ul className="list-disc ps-5 space-y-1 text-sm text-slate-700 dark:text-slate-200">
                {active.symptoms.map((s, i) => (
                  <li key={i}>{s[lang]}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white inline-flex items-center gap-2">
              <Wrench className="w-4 h-4 text-sky-600" />
              <span>{lang === 'ar' ? 'طريقة الفحص والأدوات المطلوبة' : 'Testing Procedure & Tools'}</span>
            </h2>
            <ol className="list-decimal ps-5 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              {active.testingProcedure.map((t, i) => (
                <li key={i}>{t[lang]}</li>
              ))}
            </ol>
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {lang === 'ar' ? 'الأدوات: ' : 'Required Tools: '}
              </span>
              {active.toolsRequired.map((t) => t[lang]).join(' · ')}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'خطوات الإصلاح والصيانة' : 'Step-by-Step Repair'}
            </h2>
            <ol className="list-decimal ps-5 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              {active.repairSteps.map((r, i) => (
                <li key={i}>{r[lang]}</li>
              ))}
            </ol>
          </div>
          <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'الصيانة الوقائية' : 'Preventive Maintenance'}
            </h2>
            <ul className="list-disc ps-5 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
              {active.preventiveMaintenance.map((m, i) => (
                <li key={i}>{m[lang]}</li>
              ))}
            </ul>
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
              ? 'موسوعة مكونات العتاد (23 مكوناً)'
              : 'Hardware Components Encyclopedia (23 Parts)'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {lang === 'ar'
              ? 'مرجع تفصيلي من 15 بنداً لكل مكون داخلي مع صور حقيقية موثقة وتحذيرات السلامة.'
              : '15-point electronic breakdown per component with verified photography and safety warnings.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg w-fit">
          {(
            [
              { id: 'all', ar: 'الكل', en: 'All' },
              { id: 'core', ar: 'المعالجة الأساسية', en: 'Core' },
              { id: 'storage', ar: 'التخزين', en: 'Storage' },
              { id: 'power-cooling', ar: 'الطاقة والتبريد', en: 'Power & Cooling' },
              { id: 'expansion-io', ar: 'التوسعة والشبكة', en: 'I/O & Expansion' },
              { id: 'laptop', ar: 'قطع اللابتوب', en: 'Laptop Parts' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab[lang]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((item) => {
          const isStudied = Boolean(completedItems[`hw-${item.id}`]);
          return (
            <button
              key={item.id}
              onClick={() => setActive(item)}
              className="text-start rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400 dark:hover:border-sky-600 transition-colors overflow-hidden flex flex-col group"
            >
              <VerifiedPhotoCard
                photo={item.photo}
                aspect="fourThree"
                className="border-0 border-b rounded-none"
              />
              <div className="p-4 space-y-2 flex-1">
                <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>{item.photo.available ? (lang === 'ar' ? 'صورة حقيقية موثقة' : 'Verified Photo') : (lang === 'ar' ? 'مرجع هندسي نصي' : 'Reference Entry')}</span>
                  {isStudied && (
                    <span className="text-emerald-700 dark:text-emerald-400 font-semibold">
                      {lang === 'ar' ? 'مكتمل' : 'Studied'}
                    </span>
                  )}
                </div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors">
                  {item.name[lang]}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                  {item.summary[lang]}
                </p>
                {item.safetyWarning && (
                  <div className="pt-1 flex items-center gap-1.5 text-[11px] text-rose-700 dark:text-rose-400 font-medium">
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                    <span>{lang === 'ar' ? 'يتضمن تحذير سلامة كهربائية' : 'Contains safety warning'}</span>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {cmsExtras.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {lang === 'ar' ? 'مكونات مضافة عبر CMS' : 'Custom CMS Hardware Entries'}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {cmsExtras.map((art) => (
              <div
                key={art.id}
                className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2"
              >
                <div className="text-xs text-slate-500">{art.category}</div>
                <h3 className="font-bold text-slate-900 dark:text-white">
                  {lang === 'ar' ? art.titleAr : art.titleEn}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {lang === 'ar' ? art.summaryAr : art.summaryEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function SoftwareEncyclopediaView() {
  const { lang, selectedItemId, setSelectedItemId, completedItems, toggleItemCompleted } =
    useApp();
  const [filter, setFilter] = useState<'all' | SoftwareEntry['category']>('all');
  const [active, setActive] = useState<SoftwareEntry | null>(null);
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  useEffect(() => {
    if (selectedItemId) {
      const found = SOFTWARE_TOPICS.find((s) => s.id === selectedItemId);
      if (found) setActive(found);
    }
  }, [selectedItemId]);

  const list =
    filter === 'all' ? SOFTWARE_TOPICS : SOFTWARE_TOPICS.filter((s) => s.category === filter);
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  const copyCommand = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(cmd);
      setTimeout(() => setCopiedCmd(null), 1500);
    } catch {
      // ignore clipboard errors
    }
  };

  if (active) {
    const done = Boolean(completedItems[`sw-${active.id}`]);
    return (
      <article className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => {
              setActive(null);
              setSelectedItemId(null);
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 dark:text-sky-400 hover:underline"
          >
            <BackIcon className="w-4 h-4" />
            <span>{lang === 'ar' ? 'العودة لموسوعة البرمجيات' : 'Back to Software Encyclopedia'}</span>
          </button>
          <button
            onClick={() => void toggleItemCompleted(`sw-${active.id}`, 'software')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 ${
              done
                ? 'bg-emerald-600 text-white'
                : 'border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{done ? (lang === 'ar' ? 'تمت الدراسة' : 'Studied') : (lang === 'ar' ? 'تحديد كمكتمل' : 'Mark Studied')}</span>
          </button>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {active.name[lang]}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            {active.summary[lang]}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900">
          <table className="w-full text-xs sm:text-sm">
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {active.specs.map((s, idx) => (
                <tr key={idx}>
                  <td className="p-3 font-semibold text-slate-700 dark:text-slate-300 w-1/3 bg-slate-50/70 dark:bg-slate-800/40">
                    {s.label[lang]}
                  </td>
                  <td className="p-3 font-mono-tech text-slate-900 dark:text-slate-100">
                    {s.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {[
            { t: { ar: 'التثبيت والإعداد الأولي', en: 'Installation' }, items: active.installation },
            { t: { ar: 'التكوين والضبط', en: 'Configuration' }, items: active.configuration },
            { t: { ar: 'التحسين والأداء', en: 'Optimization' }, items: active.optimization },
            { t: { ar: 'التحديث والصيانة الدورية', en: 'Updates & Maintenance' }, items: active.updatingAndMaintenance },
          ].map((blk, i) => (
            <div
              key={i}
              className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2"
            >
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">{blk.t[lang]}</h2>
              <ul className="list-disc ps-5 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                {blk.items.map((line, j) => (
                  <li key={j}>{line[lang]}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            {lang === 'ar' ? 'استكشاف الأخطاء وإصلاحها' : 'Troubleshooting Procedures'}
          </h2>
          <ul className="list-disc ps-5 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
            {active.troubleshooting.map((line, j) => (
              <li key={j}>{line[lang]}</li>
            ))}
          </ul>
        </div>

        {active.commands && active.commands.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'أوامر سطر الأوامر (CLI)' : 'Diagnostic CLI Commands'}
            </h2>
            <div className="space-y-3">
              {active.commands.map((c, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-slate-100 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span>{c.label}</span>
                    <button
                      onClick={() => void copyCommand(c.cmd)}
                      className="inline-flex items-center gap-1 text-sky-400 hover:text-sky-300"
                    >
                      {copiedCmd === c.cmd ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedCmd === c.cmd ? (lang === 'ar' ? 'تم النسخ' : 'Copied') : (lang === 'ar' ? 'نسخ' : 'Copy')}</span>
                    </button>
                  </div>
                  <pre className="font-mono-tech text-xs sm:text-sm overflow-x-auto text-emerald-300" dir="ltr">
                    {c.cmd}
                  </pre>
                  <p className="text-xs text-slate-400">{c.note[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </article>
    );
  }

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {lang === 'ar' ? 'موسوعة البرمجيات وأنظمة التشغيل' : 'Software & Operating Systems Encyclopedia'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {lang === 'ar'
              ? '14 موضوعاً تقنياً يغطي Windows وLinux وmacOS وBIOS/UEFI والتقسيم والحماية والأدوات.'
              : '14 comprehensive technical guides covering OS internals, firmware, partitioning, recovery, and security.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg w-fit">
          {(
            [
              { id: 'all', ar: 'الكل', en: 'All' },
              { id: 'os', ar: 'أنظمة التشغيل والتعريفات', en: 'OS & Drivers' },
              { id: 'firmware', ar: 'BIOS & UEFI', en: 'Firmware' },
              { id: 'storage-fs', ar: 'التقسيم وأنظمة الملفات', en: 'Disks & FS' },
              { id: 'security-recovery', ar: 'الأمان والاستعادة', en: 'Security & Recovery' },
              { id: 'virtualization', ar: 'المحاكاة الافتراضية', en: 'Virtualization' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                filter === tab.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab[lang]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map((topic) => (
          <button
            key={topic.id}
            onClick={() => setActive(topic)}
            className="text-start p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400 dark:hover:border-sky-600 transition-colors flex flex-col justify-between space-y-3 group"
          >
            <div className="space-y-2">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {topic.commands ? `${topic.commands.length} CLI cmds` : topic.category}
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors">
                {topic.name[lang]}
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {topic.summary[lang]}
              </p>
            </div>
            <div className="text-xs font-semibold text-sky-700 dark:text-sky-400">
              {lang === 'ar' ? 'فتح الدليل ←' : 'Read guide →'}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

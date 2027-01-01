import {
  ArrowLeft,
  ArrowRight,
  CircuitBoard,
  Cpu,
  Gauge,
  GraduationCap,
  ShieldAlert,
  Stethoscope,
  BookMarked,
  Wrench,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { VERIFIED_PHOTOS } from '../data/verifiedMedia';
import { LEARNING_PATHS } from '../data/manualsAndWorkshopsData';
import { VerifiedPhotoCard } from './VerifiedPhotoCard';

export function OverviewPage() {
  const { lang, navigateTo, completedItems } = useApp();
  const Arrow = lang === 'ar' ? ArrowLeft : ArrowRight;
  const completedCount = Object.values(completedItems).filter(Boolean).length;

  const showcaseItems = [
    {
      section: 'hardware' as const,
      id: 'motherboard',
      title: { ar: 'اللوحة الأم (ATX)', en: 'ATX Motherboard' },
      meta: { ar: '18 نقطة تشخيص تفاعلية', en: '18 interactive lab points' },
      photo: VERIFIED_PHOTOS.motherboardAtx,
    },
    {
      section: 'hardware' as const,
      id: 'cpu',
      title: { ar: 'المعالج المركزي CPU', en: 'Intel Core CPU' },
      meta: { ar: 'المعمارية وجهد VCore', en: 'Architecture & VCore rails' },
      photo: VERIFIED_PHOTOS.cpuIntel,
    },
    {
      section: 'hardware' as const,
      id: 'ram',
      title: { ar: 'الذاكرة العشوائية DDR4', en: 'DDR4 Memory Module' },
      meta: { ar: 'فحص MemTest86 وجهد 1.2V', en: 'MemTest86 & 1.2V JEDEC' },
      photo: VERIFIED_PHOTOS.ramDdr4,
    },
    {
      section: 'hardware' as const,
      id: 'nvme-ssd',
      title: { ar: 'التخزين NVMe M.2', en: 'M.2 NVMe SSD' },
      meta: { ar: 'مسارات PCIe والحرارة', en: 'PCIe lanes & throttling' },
      photo: VERIFIED_PHOTOS.nvmeWdBlack,
    },
  ];

  return (
    <div className="space-y-12">
      {/* Hero section */}
      <section className="grid lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
          <div className="text-xs font-semibold text-sky-700 dark:text-sky-400">
            {lang === 'ar'
              ? 'WISAM TECH · الموسوعة الهندسية الشاملة'
              : 'WISAM TECH · Engineering Reference & Academy'}
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            {lang === 'ar' ? 'أكاديمية وسام لهندسة وصيانة الحاسوب' : 'WISAM COMPUTER ACADEMY'}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
            {lang === 'ar'
              ? 'الموسوعة العربية والإنجليزية المتخصصة في علوم العتاد والبرمجيات، معمارية اللوحات الأم، أدلة الصيانة الأصلية، والتشخيص العملي من المبتدئ حتى فني صيانة اللوحات الإلكترونية المحترف.'
              : 'The Complete Computer Hardware, Software & Troubleshooting Encyclopedia — from PC fundamentals to schematic-driven motherboard repair and virtual multimeter diagnostics.'}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => navigateTo('assistant')}
              className="px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <Stethoscope className="w-4 h-4" />
              <span>{lang === 'ar' ? 'ابدأ المساعد التشخيصي' : 'Launch Diagnostic Wizard'}</span>
              <Arrow className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigateTo('virtual-lab')}
              className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
            >
              <Gauge className="w-4 h-4" />
              <span>{lang === 'ar' ? 'مختبر الملتيميتر الافتراضي' : 'Virtual Multimeter Lab'}</span>
            </button>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
            <div>
              <div className="text-xl font-extrabold font-mono-tech text-slate-900 dark:text-white">
                14
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'ar' ? 'نوع حاسوب موثق' : 'Computer Types'}
              </div>
            </div>
            <div>
              <div className="text-xl font-extrabold font-mono-tech text-slate-900 dark:text-white">
                23
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'ar' ? 'مكوّن عتادي مفصل' : 'Hardware Articles'}
              </div>
            </div>
            <div>
              <div className="text-xl font-extrabold font-mono-tech text-slate-900 dark:text-white">
                30
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'ar' ? 'دليل تشخيص عطل' : 'Repair Guides'}
              </div>
            </div>
            <div>
              <div className="text-xl font-extrabold font-mono-tech text-slate-900 dark:text-white">
                {completedCount}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'ar' ? 'دروس وورش منجزة' : 'Completed Items'}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col">
          <VerifiedPhotoCard
            photo={VERIFIED_PHOTOS.laptopMainboard}
            aspect="fourThree"
            className="h-full flex flex-col justify-between"
          />
        </div>
      </section>

      {/* Core Accuracy & Safety Notice */}
      <section className="rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/70 dark:bg-amber-950/30 p-5 flex items-start gap-3.5">
        <ShieldAlert className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h2 className="text-sm font-bold text-amber-900 dark:text-amber-200">
            {lang === 'ar'
              ? 'ميثاق الدقة الهندسية والسلامة الكهربائية'
              : 'Engineering Accuracy & Electrical Safety Policy'}
          </h2>
          <p className="text-xs sm:text-sm text-amber-900/90 dark:text-amber-200/90 leading-relaxed">
            {lang === 'ar'
              ? 'تلتزم الأكاديمية بعدم استخدام صور مولّدة بالذكاء الاصطناعي كبديل للصور الحقيقية للقطع. كل صورة معروضة موثقة من مصدرها الأصلي، وفي حال عدم توفر صورة مطابقة لموديل معين نوضح ذلك صراحةً. يُمنع فتح مزودات الطاقة ATX أو فحص المقاومة على لوحات متصلة بالكهرباء.'
              : 'This academy strictly forbids AI-generated substitute photographs for hardware components. Verified Wikimedia Commons photographs include direct attribution; unavailable slots remain honestly labeled. Never open ATX power supplies or probe resistance on live circuits.'}
          </p>
        </div>
      </section>

      {/* Verified Real Hardware Strip */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'صور حقيقية موثقة من موسوعة العتاد' : 'Verified Hardware Reference Gallery'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              {lang === 'ar'
                ? 'اضغط على أي قطعة للدخول إلى الشرح الإلكتروني وطرق الفحص والأعطال الشائعة.'
                : 'Select any component to read its full 15-point electronic breakdown and repair guide.'}
            </p>
          </div>
          <button
            onClick={() => navigateTo('hardware')}
            className="text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
          >
            <span>{lang === 'ar' ? 'تصفح جميع المكونات (23)' : 'Explore all 23 components'}</span>
            <Arrow className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {showcaseItems.map((item) => (
            <button
              key={item.id}
              onClick={() => navigateTo(item.section, item.id)}
              className="text-start group flex flex-col space-y-2.5"
            >
              <VerifiedPhotoCard photo={item.photo} aspect="fourThree" />
              <div className="px-0.5">
                <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors">
                  {item.title[lang]}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{item.meta[lang]}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Primary Labs & Libraries */}
      <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          {
            id: 'motherboard' as const,
            icon: CircuitBoard,
            title: { ar: 'مختبر اللوحة الأم التفاعلي', en: 'Interactive Motherboard Lab' },
            desc: {
              ar: 'خريطة تفاعلية بـ 18 مكوّناً قابلاً للتكبير والنقر مع تسلسل تشغيل الطاقة S5 إلى S0.',
              en: 'Zoomable 18-zone architectural schematic map and full S5-to-S0 power sequence.',
            },
          },
          {
            id: 'virtual-lab' as const,
            icon: Gauge,
            title: { ar: 'مختبر الملتيميتر الافتراضي', en: 'Virtual Multimeter Sandbox' },
            desc: {
              ar: 'تدرب على قياس DCV والمقاومة والدايود واكتشف الأعطال دون خطر إتلاف لوحة حقيقية.',
              en: 'Practice DCV, Ohms, Diode, and Continuity probing on realistic fault scenarios risk-free.',
            },
          },
          {
            id: 'manuals' as const,
            icon: BookMarked,
            title: { ar: 'مكتبة Service Manuals', en: 'OEM Service Manuals' },
            desc: {
              ar: 'روابط قانونية لأدلة صيانة Dell وHP وLenovo وASUS وApple وiFixit.',
              en: 'Authentic legal portals for Dell, HP, Lenovo, ASUS, Apple, and iFixit teardowns.',
            },
          },
          {
            id: 'troubleshooting' as const,
            icon: Wrench,
            title: { ar: 'مركز الأعطال والصيانة', en: 'Troubleshooting Center' },
            desc: {
              ar: '30 دليلاً مفصلاً للأعطال المادية والبرمجية ورموز الشاشة الزرقاء BSOD.',
              en: '30 step-by-step hardware/software diagnostic guides and BSOD stop codes.',
            },
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              onClick={() => navigateTo(card.id)}
              className="text-start p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400 dark:hover:border-sky-600 transition-colors space-y-3 group"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-sky-700 dark:text-sky-400">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors">
                {card.title[lang]}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {card.desc[lang]}
              </p>
            </button>
          );
        })}
      </section>

      {/* Learning Paths Summary */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'المسارات التعليمية والشهادات' : 'Structured Learning Paths'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              {lang === 'ar'
                ? 'منهج متدرج مع اختبارات تقييمية وشهادة إتمام قابلة للطباعة.'
                : 'Progressive curriculum with scored technical quizzes and printable completion certificates.'}
            </p>
          </div>
          <button
            onClick={() => navigateTo('academy')}
            className="text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline inline-flex items-center gap-1"
          >
            <GraduationCap className="w-4 h-4" />
            <span>{lang === 'ar' ? 'الانتقال للاختبارات والشهادات' : 'Go to Quizzes & Certificates'}</span>
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LEARNING_PATHS.map((level, idx) => (
            <button
              key={level.id}
              onClick={() => navigateTo('academy', level.id)}
              className="text-start p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400 dark:hover:border-sky-600 transition-colors space-y-2"
            >
              <div className="text-xs font-mono-tech text-slate-400">
                0{idx + 1} · {level.quiz.length}{' '}
                {lang === 'ar' ? 'أسئلة' : 'Quiz Qs'}
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                {level.title[lang]}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {level.subtitle[lang]}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Secondary Hardware Feature Row */}
      <section className="grid md:grid-cols-2 gap-6 items-stretch">
        <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="text-xs font-semibold text-sky-700 dark:text-sky-400">
              {lang === 'ar' ? 'مرجع فحص الطاقة والسلامة' : 'Safety & SMPS Reference'}
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {lang === 'ar'
                ? 'داخل مزود الطاقة المكتبي ATX PSU'
                : 'Inside an ATX Switched-Mode Power Supply'}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {lang === 'ar'
                ? 'تعرّف على القسم الأولي عالي الجهد (~320V DC) والمحول العازل والمكثفات الثانوية دون فتح الجهاز عملياً. راجع إجراءات الفحص الخارجي الآمن عبر ATX Tester.'
                : 'Understand primary high-voltage bulk capacitors, galvanic transformer isolation, and safe external testing using ATX PSU testers without opening the casing.'}
            </p>
          </div>
          <button
            onClick={() => navigateTo('hardware', 'psu')}
            className="self-start inline-flex items-center gap-2 text-sm font-semibold text-sky-700 dark:text-sky-400 hover:underline"
          >
            <Cpu className="w-4 h-4" />
            <span>{lang === 'ar' ? 'قراءة دليل مزود الطاقة PSU' : 'Read PSU Engineering Guide'}</span>
          </button>
        </div>
        <VerifiedPhotoCard photo={VERIFIED_PHOTOS.psuInterior} aspect="video" />
      </section>
    </div>
  );
}

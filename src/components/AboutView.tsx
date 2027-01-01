import { useState } from 'react';
import {
  Phone,
  Mail,
  Copy,
  Check,
  BookOpen,
  CircuitBoard,
  Wrench,
  ShieldCheck,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { COMPUTER_TYPES } from '../data/computerTypesData';
import { HARDWARE_COMPONENTS } from '../data/hardwareData';
import { SOFTWARE_TOPICS } from '../data/softwareData';
import { TROUBLESHOOTING_GUIDES } from '../data/troubleshootingData';
import { WORKSHOPS } from '../data/manualsAndWorkshopsData';

const FOUNDER_PHOTO =
  '/assets/aistudio/WhatsApp_Image_2026-10-04_at_10.20.28.jpeg_c75d504c_2K_41df7288.jpg';
const FOUNDER_PHONE = '07812636447';
const FOUNDER_EMAIL = 'iipswisam@gmail.com';

export function AboutView() {
  const { lang, navigateTo } = useApp();
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      void 0;
    }
  };

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const stats = [
    {
      value: COMPUTER_TYPES.length,
      ar: 'نوعاً من الحواسيب',
      en: 'Computer Types',
    },
    {
      value: HARDWARE_COMPONENTS.length,
      ar: 'مكوّناً عتادياً مشروحاً',
      en: 'Hardware Components',
    },
    {
      value: SOFTWARE_TOPICS.length,
      ar: 'محوراً في الأنظمة والبرمجيات',
      en: 'Software & OS Topics',
    },
    {
      value: TROUBLESHOOTING_GUIDES.length,
      ar: 'دليل تشخيص وإصلاح أعطال',
      en: 'Troubleshooting Guides',
    },
    {
      value: WORKSHOPS.length,
      ar: 'ورشة عملية مصورة',
      en: 'Practical Workshops',
    },
  ];

  const pillars = [
    {
      icon: BookOpen,
      title: {
        ar: 'موسوعة مفتوحة للجميع',
        en: 'Open Engineering Encyclopedia',
      },
      body: {
        ar: 'جميع الدروس والشروحات والموسوعات العلمية والصور متاحة مجاناً ومباشرة لكل زائر دون الحاجة لتسجيل حساب أو كلمة مرور.',
        en: 'Every lesson, technical breakdown, reference table, and photograph is freely accessible to every visitor with no account or sign-in required.',
      },
    },
    {
      icon: CircuitBoard,
      title: {
        ar: 'فهم إلكتروني وعملي عميق',
        en: 'Deep Circuit & Board Knowledge',
      },
      body: {
        ar: 'تركز الأكاديمية على تشريح الدوائر الإلكترونية، تسلسل الطاقة، مختبر اللوحة الأم التفاعلي، وقياس الجهود والممانعات باستخدام الملتيميتر الافتراضي.',
        en: 'Focused on power sequencing, motherboard circuit blocks, interactive hardware mapping, and safe DMM measurement discipline.',
      },
    },
    {
      icon: Wrench,
      title: {
        ar: 'منهجية تشخيص احترافية',
        en: 'Systematic Repair Workflow',
      },
      body: {
        ar: 'دلائل صيانة عملية خطوة بخطوة، ومكتبة مراجع رسمية للشركات المصنعة، وأدوات مساعدة للتفريق الدقيق بين أعطال العتاد والبرمجيات.',
        en: 'Step-by-step repair workshops, official OEM service portal references, and structured workflows isolating hardware vs. software faults.',
      },
    },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          {lang === 'ar' ? 'عن الأكاديمية والمؤسس' : 'About the Academy & Founder'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
          {lang === 'ar'
            ? 'تعرف على رؤية أكاديمية وسام لهندسة الحاسوب وطرق التواصل المباشر للاستفسارات أو الاقتراحات التقنية.'
            : 'Learn about the mission behind WISAM Computer Academy and reach out directly with questions or technical feedback.'}
        </p>
      </div>

      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8">
          <div className="w-48 h-60 sm:w-52 sm:h-64 shrink-0 overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
            <img
              src={FOUNDER_PHOTO}
              alt={lang === 'ar' ? 'صورة وسام مؤسس الأكاديمية' : 'Portrait of Wisam, founder of the academy'}
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="flex-1 min-w-0 space-y-5 text-center md:text-start">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold tracking-wide text-sky-700 dark:text-sky-400">
                {lang === 'ar' ? 'مؤسس الموقع · WISAM TECH' : 'Founder · WISAM TECH'}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {lang === 'ar' ? 'وسام' : 'Wisam'}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {lang === 'ar'
                  ? 'مؤسس ومعدّ منصة WISAM COMPUTER ACADEMY — الموسوعة الشاملة لعتاد الحاسوب والبرمجيات والصيانة.'
                  : 'Creator and curator of WISAM COMPUTER ACADEMY — The Complete Computer Hardware, Software & Troubleshooting Encyclopedia.'}
              </p>
            </div>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-2xl">
              {lang === 'ar'
                ? 'أُنشئت هذه الأكاديمية لتكون مرجعاً عربياً وإنجليزياً متكاملاً وموثوقاً يجمع بين الأساسيات الأكاديمية والخبرة الميدانية في فحص وصيانة الحواسيب واللوحات الأم، بصور حقيقية وشروحات عميقة متاحة للجميع مجاناً.'
                : 'This academy was created as a dependable bilingual reference bridging foundational computer architecture with hands-on diagnostic and board-repair expertise, illustrated with verified real photographs and open to everyone.'}
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-1 text-start">
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 flex items-center justify-between gap-3">
                <a
                  href={`tel:${FOUNDER_PHONE}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-sky-100 dark:bg-sky-900/50 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {lang === 'ar' ? 'رقم الهاتف' : 'Phone Number'}
                    </div>
                    <div
                      dir="ltr"
                      className="text-sm font-bold font-mono-tech text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors truncate"
                    >
                      {FOUNDER_PHONE}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopy(FOUNDER_PHONE, 'phone')}
                  aria-label={lang === 'ar' ? 'نسخ رقم الهاتف' : 'Copy phone number'}
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-colors shrink-0"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${FOUNDER_EMAIL}`}
                  className="flex items-center gap-3 min-w-0 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-sky-100 dark:bg-sky-900/50 text-sky-700 dark:text-sky-300 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {lang === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
                    </div>
                    <div
                      dir="ltr"
                      className="text-sm font-bold font-mono-tech text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors truncate"
                    >
                      {FOUNDER_EMAIL}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopy(FOUNDER_EMAIL, 'email')}
                  aria-label={lang === 'ar' ? 'نسخ البريد الإلكتروني' : 'Copy email address'}
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-colors shrink-0"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {stats.map((item) => (
          <div
            key={item.en}
            className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-1"
          >
            <div className="text-2xl font-extrabold font-mono-tech text-sky-700 dark:text-sky-400">
              {item.value}
            </div>
            <div className="text-xs font-medium text-slate-600 dark:text-slate-400 leading-snug">
              {lang === 'ar' ? item.ar : item.en}
            </div>
          </div>
        ))}
      </section>

      <section className="grid md:grid-cols-3 gap-4">
        {pillars.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.title.en}
              className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3"
            >
              <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-sky-700 dark:text-sky-400 flex items-center justify-center">
                <Icon className="w-4.5 h-4.5" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {pillar.title[lang]}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {pillar.body[lang]}
              </p>
            </div>
          );
        })}
      </section>

      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3 max-w-2xl">
          <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            {lang === 'ar'
              ? 'جميع الصور الفوتوغرافية للأجهزة والمكوّنات داخل الموسوعة موثّقة من Wikimedia Commons مع حفظ رابط المصدر الأصلي. عند إجراء صيانة على اللوحة الأم، راجع دائماً المخطط الأصلي (Schematic / Boardview) الخاص برقم الموديل الدقيق.'
              : 'All device and component photographs in the encyclopedia are real images attributed to Wikimedia Commons with source links preserved. Always consult the exact model schematic or boardview during component-level repairs.'}
          </p>
        </div>

        <button
          onClick={() => navigateTo('hardware')}
          className="px-4 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 shrink-0 whitespace-nowrap transition-colors"
        >
          <span>{lang === 'ar' ? 'تصفح موسوعة العتاد' : 'Explore Hardware'}</span>
          <ArrowIcon className="w-3.5 h-3.5" />
        </button>
      </section>
    </div>
  );
}

import { useState, useEffect } from 'react';
import {
  Award,
  BookMarked,
  CheckCircle2,
  ExternalLink,
  Printer,
  ShieldAlert,
  Clock,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import {
  SERVICE_MANUALS,
  WORKSHOPS,
  LEARNING_PATHS,
} from '../data/manualsAndWorkshopsData';
import { VerifiedPhotoCard } from './VerifiedPhotoCard';
import type { CertificateRecord, LearningLevel } from '../types';

export function ServiceManualsView() {
  const { lang } = useApp();
  const [brand, setBrand] = useState('All');
  const brands = ['All', 'Dell', 'HP', 'Lenovo', 'ASUS', 'Acer', 'Apple', 'iFixit'];
  const list =
    brand === 'All' ? SERVICE_MANUALS : SERVICE_MANUALS.filter((m) => m.brand === brand);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          {lang === 'ar'
            ? 'مكتبة أدلة الصيانة الأصلية (Service Manuals)'
            : 'Authentic Service Manuals Library'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          {lang === 'ar'
            ? 'بوابات رسمية وقانونية لأدلة الفك والتركيب الأصلية وأرقام قطع الغيار من Dell وHP وLenovo وASUS وAcer وApple وiFixit.'
            : 'Verified legal manufacturer documentation portals for OEM Hardware Maintenance Manuals, FRU screw maps, and teardown references.'}
        </p>
      </div>

      <div className="p-4 rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/70 dark:bg-amber-950/30 flex items-start gap-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
        <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
        <span>
          {lang === 'ar'
            ? 'قاعدة مطابقة الموديل: لا يجوز مطلقاً تطبيق مخطط أو دليل لوحة أم من جهاز Dell على جهاز HP أو حتى على جيل مختلف من نفس العائلة. تحقق دائماً من الرقم التسلسلي (Service Tag / Product No / MTM).'
            : 'Model-Specific Integrity Rule: Never apply schematics, voltage tables, or disassembly guides from one brand/model (e.g., Dell) to another (e.g., HP). Always match exact Service Tag, MTM, or PCB revision.'}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg w-fit">
        {brands.map((b) => (
          <button
            key={b}
            onClick={() => setBrand(b)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              brand === b
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {b === 'All' ? (lang === 'ar' ? 'الكل' : 'All Brands') : b}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {list.map((m) => (
          <div
            key={m.id}
            className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="font-bold text-slate-900 dark:text-white">{m.brand}</span>
                <span>{m.docType}</span>
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {m.title[lang]}
              </h2>
              <div className="text-[11px] font-mono-tech text-slate-500">{m.modelScope}</div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {m.description[lang]}
              </p>
              <p className="text-[11px] text-amber-800 dark:text-amber-300">
                {m.legalNote[lang]}
              </p>
            </div>

            <a
              href={m.url}
              target="_blank"
              rel="noreferrer"
              className="self-start inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <BookMarked className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'فتح البوابة الرسمية' : 'Open Official Portal'}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export function WorkshopsLabView() {
  const { lang, completedItems, toggleItemCompleted } = useApp();
  const [levelFilter, setLevelFilter] = useState<'all' | 'beginner' | 'intermediate' | 'advanced' | 'professional'>('all');

  const list =
    levelFilter === 'all' ? WORKSHOPS : WORKSHOPS.filter((w) => w.level === levelFilter);

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {lang === 'ar'
              ? 'المختبر العملي والورش التطبيقية (14 ورشة)'
              : 'Practical Learning Laboratory (14 Workshops)'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {lang === 'ar'
              ? 'خطوات مرقّمة، الأدوات المطلوبة، احتياطات السلامة، والنتائج المتوقعة لكل ورشة عملية.'
              : 'Numbered bench procedures, tool lists, safety precautions, and completion tracking.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg w-fit">
          {(
            [
              { id: 'all', ar: 'الكل (14)', en: 'All (14)' },
              { id: 'beginner', ar: 'مبتدئ', en: 'Beginner' },
              { id: 'intermediate', ar: 'متوسط', en: 'Intermediate' },
              { id: 'advanced', ar: 'متقدم', en: 'Advanced' },
              { id: 'professional', ar: 'محترف', en: 'Professional' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setLevelFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                levelFilter === tab.id
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {tab[lang]}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {list.map((ws) => {
          const done = Boolean(completedItems[ws.id]);
          return (
            <div
              key={ws.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="capitalize font-semibold">{ws.level}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {ws.durationMinutes} {lang === 'ar' ? 'دقيقة' : 'min'}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {ws.title[lang]}
                  </h2>
                </div>
                <button
                  onClick={() => void toggleItemCompleted(ws.id, 'workshop')}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors shrink-0 ${
                    done
                      ? 'bg-emerald-600 text-white'
                      : 'border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {done
                      ? lang === 'ar'
                        ? 'مكتملة'
                        : 'Completed'
                      : lang === 'ar'
                        ? 'تأكيد إتمام الورشة'
                        : 'Mark Complete'}
                  </span>
                </button>
              </div>

              <div className="grid lg:grid-cols-12 gap-5 items-start">
                {ws.photo && (
                  <div className="lg:col-span-4">
                    <VerifiedPhotoCard photo={ws.photo} aspect="fourThree" />
                  </div>
                )}
                <div className={`${ws.photo ? 'lg:col-span-8' : 'lg:col-span-12'} space-y-3`}>
                  <div className="text-xs text-slate-600 dark:text-slate-300">
                    <span className="font-bold text-slate-900 dark:text-white">
                      {lang === 'ar' ? 'الأدوات: ' : 'Tools: '}
                    </span>
                    {ws.tools.map((t) => t[lang]).join(' · ')}
                  </div>
                  <div className="p-3 rounded-lg bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200">
                    <span className="font-bold">
                      {lang === 'ar' ? 'إجراء السلامة: ' : 'Safety: '}
                    </span>
                    {ws.safetyPrecautions.map((s) => s[lang]).join(' ')}
                  </div>
                  <ol className="list-decimal ps-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
                    {ws.steps.map((st, idx) => (
                      <li key={idx}>{st[lang]}</li>
                    ))}
                  </ol>
                  <div className="text-xs text-emerald-800 dark:text-emerald-300 pt-1">
                    <span className="font-bold">
                      {lang === 'ar' ? 'النتيجة المتوقعة: ' : 'Expected Result: '}
                    </span>
                    {ws.expectedResult[lang]}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function LearningPathsView() {
  const { lang, selectedItemId, user, certificates, issueCertificate } = useApp();
  const [activeLevel, setActiveLevel] = useState<LearningLevel>(LEARNING_PATHS[0]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [learnerName, setLearnerName] = useState(user?.displayName || '');
  const [activeCert, setActiveCert] = useState<CertificateRecord | null>(null);

  useEffect(() => {
    if (selectedItemId) {
      const found = LEARNING_PATHS.find((l) => l.id === selectedItemId);
      if (found) {
        setActiveLevel(found);
        setAnswers({});
        setSubmitted(false);
      }
    }
  }, [selectedItemId]);

  const correctCount = activeLevel.quiz.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );
  const scorePct = Math.round((correctCount / activeLevel.quiz.length) * 100);
  const passed = scorePct >= 70;

  const handleClaimCert = async () => {
    const cert = await issueCertificate(
      activeLevel.id,
      learnerName.trim() || user?.displayName || 'WISAM Academy Learner',
      scorePct
    );
    setActiveCert(cert);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          {lang === 'ar'
            ? 'المسارات التعليمية والاختبارات والشهادات'
            : 'Learning Paths, Quizzes & Certificates'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          {lang === 'ar'
            ? 'اجتز اختبار أي مستوى بنسبة 70% أو أكثر لإصدار شهادة إتمام رسمية قابلة للطباعة.'
            : 'Score 70% or higher on any level assessment to generate your printable certificate of completion.'}
        </p>
      </div>

      {/* Level Selector Tabs */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {LEARNING_PATHS.map((lv, idx) => (
          <button
            key={lv.id}
            onClick={() => {
              setActiveLevel(lv);
              setAnswers({});
              setSubmitted(false);
              setActiveCert(null);
            }}
            className={`text-start p-4 rounded-xl border transition-colors ${
              activeLevel.id === lv.id
                ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/40'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-400'
            }`}
          >
            <div className="text-[11px] font-mono-tech text-slate-400">0{idx + 1}</div>
            <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 leading-snug">
              {lv.title[lang]}
            </div>
          </button>
        ))}
      </div>

      {/* Level Details & Quiz */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {activeLevel.title[lang]}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {activeLevel.description[lang]}
          </p>
          <div className="space-y-1.5">
            <div className="text-xs font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'المحاور العلمية' : 'Curriculum Modules'}
            </div>
            <ul className="list-disc ps-5 space-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {activeLevel.modules.map((m, i) => (
                <li key={i}>{m[lang]}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-8 p-5 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-5">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {lang === 'ar' ? 'الاختبار التقييمي للمستوى' : 'Level Assessment Quiz'}
          </h3>

          <div className="space-y-5">
            {activeLevel.quiz.map((q, qIdx) => (
              <div key={q.id} className="space-y-2.5 pb-4 border-b border-slate-200 dark:border-slate-800 last:border-0">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {qIdx + 1}. {q.question[lang]}
                </p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => {
                    const picked = answers[q.id] === oIdx;
                    const isCorrect = q.correctIndex === oIdx;
                    let cls =
                      'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800';
                    if (submitted) {
                      if (isCorrect)
                        cls =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                      else if (picked && !isCorrect)
                        cls =
                          'border-rose-500 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200';
                    } else if (picked) {
                      cls = 'border-sky-600 bg-sky-50 dark:bg-sky-950/40';
                    }
                    return (
                      <button
                        key={oIdx}
                        disabled={submitted}
                        onClick={() => setAnswers((p) => ({ ...p, [q.id]: oIdx }))}
                        className={`text-start p-3 rounded-lg border text-xs sm:text-sm transition-colors ${cls}`}
                      >
                        {opt[lang]}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {q.explanation[lang]}
                  </p>
                )}
              </div>
            ))}
          </div>

          {!submitted ? (
            <button
              onClick={() => setSubmitted(true)}
              disabled={Object.keys(answers).length < activeLevel.quiz.length}
              className="px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 disabled:opacity-40 text-white text-sm font-semibold"
            >
              {lang === 'ar' ? 'اعتماد الإجابات وعرض النتيجة' : 'Submit Answers'}
            </button>
          ) : (
            <div className="space-y-4">
              <div
                className={`p-4 rounded-xl border text-sm font-semibold ${
                  passed
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                    : 'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                }`}
              >
                {lang === 'ar'
                  ? `النتيجة: ${correctCount}/${activeLevel.quiz.length} (${scorePct}%) — ${
                      passed ? 'مبروك، لقد اجتزت الاختبار بنجاح!' : 'تحتاج إلى 70% على الأقل لإصدار الشهادة.'
                    }`
                  : `Score: ${correctCount}/${activeLevel.quiz.length} (${scorePct}%) — ${
                      passed ? 'Passed! You qualify for a certificate.' : 'Minimum 70% required to issue a certificate.'
                    }`}
              </div>

              {passed && (
                <div className="flex flex-wrap items-center gap-3">
                  <input
                    type="text"
                    value={learnerName}
                    onChange={(e) => setLearnerName(e.target.value)}
                    placeholder={
                      lang === 'ar' ? 'اكتب اسمك الكامل للشهادة' : 'Full name for certificate'
                    }
                    className="h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm flex-1 min-w-[200px]"
                  />
                  <button
                    onClick={() => void handleClaimCert()}
                    className="px-5 py-2.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold inline-flex items-center gap-2"
                  >
                    <Award className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'إصدار الشهادة' : 'Issue Certificate'}</span>
                  </button>
                </div>
              )}

              <button
                onClick={() => {
                  setAnswers({});
                  setSubmitted(false);
                }}
                className="text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline"
              >
                {lang === 'ar' ? 'إعادة الاختبار' : 'Retake Quiz'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Printable Certificate Modal/Card */}
      {activeCert && (
        <div
          id="printable-certificate"
          className="rounded-xl border-2 border-slate-900 dark:border-slate-200 bg-white dark:bg-slate-900 p-8 sm:p-12 text-center space-y-5 shadow-lg"
        >
          <div className="text-xs font-mono-tech tracking-widest text-sky-700 dark:text-sky-400 font-bold">
            WISAM TECH · WISAM COMPUTER ACADEMY
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
            {lang === 'ar' ? 'شهادة إتمام رسمية' : 'Certificate of Completion'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {lang === 'ar' ? 'تشهد الأكاديمية بأن' : 'This certifies that'}
          </p>
          <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white border-b border-slate-300 dark:border-slate-700 pb-3 max-w-md mx-auto">
            {activeCert.learnerName}
          </div>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200">
            {lang === 'ar' ? 'قد اجتاز بنجاح متطلبات مستوى: ' : 'has successfully completed: '}
            <strong>
              {LEARNING_PATHS.find((l) => l.id === activeCert.levelId)?.title[lang]}
            </strong>
          </p>
          <div className="text-xs font-mono-tech text-slate-500 dark:text-slate-400 pt-2">
            Score: {activeCert.scorePercent}% · ID: {activeCert.certCode} ·{' '}
            {activeCert.issuedAt.slice(0, 10)}
          </div>
          <div className="pt-3 flex justify-center gap-3 print:hidden">
            <button
              onClick={() => window.print()}
              className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4" />
              <span>{lang === 'ar' ? 'طباعة / حفظ PDF' : 'Print / Save PDF'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Earned Certificates Archive */}
      {certificates.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {lang === 'ar' ? 'شهاداتك الصادرة' : 'Your Issued Certificates'}
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certificates.map((cert) => (
              <button
                key={cert.id}
                onClick={() => setActiveCert(cert)}
                className="text-start p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400 space-y-1"
              >
                <div className="text-xs font-mono-tech text-sky-700 dark:text-sky-400">
                  {cert.certCode}
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {cert.learnerName}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {cert.levelId.toUpperCase()} · {cert.scorePercent}%
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

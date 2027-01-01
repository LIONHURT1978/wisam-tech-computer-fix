import { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Trash2,
  Edit3,
  ShieldCheck,
  Lock,
  LogIn,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { COMPUTER_TYPES } from '../data/computerTypesData';
import { HARDWARE_COMPONENTS } from '../data/hardwareData';
import { SOFTWARE_TOPICS } from '../data/softwareData';
import { TROUBLESHOOTING_GUIDES, BSOD_CODES_TABLE } from '../data/troubleshootingData';
import { SERVICE_MANUALS, WORKSHOPS } from '../data/manualsAndWorkshopsData';
import type { CustomArticle, NavSection } from '../types';

export function SearchView() {
  const { lang, globalSearchQuery, setGlobalSearchQuery, navigateTo, customArticles } = useApp();
  const [catFilter, setCatFilter] = useState('all');

  const allItems = useMemo(() => {
    const entries: {
      section: NavSection;
      id: string;
      typeLabel: string;
      title: string;
      text: string;
    }[] = [];

    COMPUTER_TYPES.forEach((c) =>
      entries.push({
        section: 'computers',
        id: c.id,
        typeLabel: lang === 'ar' ? 'نوع حاسوب' : 'Computer Type',
        title: `${c.name.ar} — ${c.name.en}`,
        text: `${c.summary.ar} ${c.summary.en}`,
      })
    );
    HARDWARE_COMPONENTS.forEach((h) =>
      entries.push({
        section: 'hardware',
        id: h.id,
        typeLabel: lang === 'ar' ? 'مكوّن عتادي' : 'Hardware',
        title: `${h.name.ar} — ${h.name.en}`,
        text: `${h.summary.ar} ${h.summary.en} ${h.specs.map((s) => s.value).join(' ')}`,
      })
    );
    SOFTWARE_TOPICS.forEach((s) =>
      entries.push({
        section: 'software',
        id: s.id,
        typeLabel: lang === 'ar' ? 'برمجيات' : 'Software',
        title: `${s.name.ar} — ${s.name.en}`,
        text: `${s.summary.ar} ${s.summary.en}`,
      })
    );
    TROUBLESHOOTING_GUIDES.forEach((t) =>
      entries.push({
        section: 'troubleshooting',
        id: t.id,
        typeLabel: lang === 'ar' ? 'عطل / صيانة' : 'Troubleshooting',
        title: `${t.title.ar} — ${t.title.en}`,
        text: `${t.description.ar} ${t.description.en} ${(t.errorCodes || []).join(' ')}`,
      })
    );
    BSOD_CODES_TABLE.forEach((b) =>
      entries.push({
        section: 'troubleshooting',
        id: 'sw-bsod-codes',
        typeLabel: 'BSOD Code',
        title: `${b.code} (${b.hex})`,
        text: `${b.meaning.ar} ${b.meaning.en} ${b.check.ar} ${b.check.en}`,
      })
    );
    SERVICE_MANUALS.forEach((m) =>
      entries.push({
        section: 'manuals',
        id: m.id,
        typeLabel: 'Service Manual',
        title: `${m.brand}: ${m.title[lang]}`,
        text: `${m.modelScope} ${m.description.ar} ${m.description.en}`,
      })
    );
    WORKSHOPS.forEach((w) =>
      entries.push({
        section: 'workshops',
        id: w.id,
        typeLabel: lang === 'ar' ? 'ورشة عملية' : 'Workshop',
        title: `${w.title.ar} — ${w.title.en}`,
        text: w.expectedResult[lang],
      })
    );
    customArticles.forEach((a) =>
      entries.push({
        section: a.section,
        id: a.id,
        typeLabel: 'CMS',
        title: `${a.titleAr} — ${a.titleEn}`,
        text: `${a.summaryAr} ${a.summaryEn} ${a.category}`,
      })
    );
    return entries;
  }, [lang, customArticles]);

  const results = useMemo(() => {
    const q = globalSearchQuery.trim().toLowerCase();
    return allItems.filter((item) => {
      if (catFilter !== 'all' && item.section !== catFilter) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.text.toLowerCase().includes(q) ||
        item.typeLabel.toLowerCase().includes(q)
      );
    });
  }, [allItems, globalSearchQuery, catFilter]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          {lang === 'ar' ? 'محرك البحث والمعرفة المتقدم' : 'Advanced Knowledge Search'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {lang === 'ar'
            ? 'ابحث باسم القطعة، الشركة المصنعة، الموديل، رمز خطأ BSOD، أو أعراض العطل.'
            : 'Search across hardware components, brands, models, BSOD stop codes, symptoms, and repair guides.'}
        </p>
      </div>

      <div className="relative max-w-2xl">
        <Search className="w-4 h-4 absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={globalSearchQuery}
          onChange={(e) => setGlobalSearchQuery(e.target.value)}
          placeholder={
            lang === 'ar'
              ? 'مثال: DDR4 · Dell · MEMORY_MANAGEMENT · BIOS · 19V...'
              : 'Example: DDR4 · Dell · MEMORY_MANAGEMENT · BIOS · 19V...'
          }
          className="w-full h-11 ps-10 pe-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/40"
        />
      </div>

      <div className="flex flex-wrap gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg w-fit">
        {(
          [
            { id: 'all', ar: 'الكل', en: 'All' },
            { id: 'computers', ar: 'حواسيب', en: 'Computers' },
            { id: 'hardware', ar: 'عتاد', en: 'Hardware' },
            { id: 'software', ar: 'برمجيات', en: 'Software' },
            { id: 'troubleshooting', ar: 'أعطال', en: 'Troubleshooting' },
            { id: 'manuals', ar: 'أدلة صيانة', en: 'Manuals' },
            { id: 'workshops', ar: 'ورش', en: 'Workshops' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setCatFilter(tab.id)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
              catFilter === tab.id
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {tab[lang]}
          </button>
        ))}
      </div>

      <div className="text-xs text-slate-500 dark:text-slate-400">
        {results.length} {lang === 'ar' ? 'نتيجة مطابقة' : 'matching entries'}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {results.slice(0, 48).map((r, i) => (
          <button
            key={`${r.section}-${r.id}-${i}`}
            onClick={() => navigateTo(r.section, r.id)}
            className="text-start p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-400 dark:hover:border-sky-600 transition-colors space-y-1.5"
          >
            <div className="text-[11px] font-semibold text-sky-700 dark:text-sky-400">
              {r.typeLabel}
            </div>
            <div className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
              {r.title}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
              {r.text}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}

export function AdminCMSView() {
  const {
    lang,
    user,
    isAdmin,
    signInWithGoogle,
    customArticles,
    saveCustomArticle,
    deleteCustomArticle,
    completedItems,
    certificates,
  } = useApp();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [section, setSection] = useState<CustomArticle['section']>('hardware');
  const [category, setCategory] = useState('motherboard-notes');
  const [titleAr, setTitleAr] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [summaryAr, setSummaryAr] = useState('');
  const [summaryEn, setSummaryEn] = useState('');
  const [bodyAr, setBodyAr] = useState('');
  const [bodyEn, setBodyEn] = useState('');
  const [safetyNote, setSafetyNote] = useState('');
  const [sourceRef, setSourceRef] = useState('');
  const [published, setPublished] = useState(true);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setTitleAr('');
    setTitleEn('');
    setSummaryAr('');
    setSummaryEn('');
    setBodyAr('');
    setBodyEn('');
    setSafetyNote('');
    setSourceRef('');
    setPublished(true);
  };

  const handleEdit = (a: CustomArticle) => {
    setEditingId(a.id);
    setSection(a.section);
    setCategory(a.category);
    setTitleAr(a.titleAr);
    setTitleEn(a.titleEn);
    setSummaryAr(a.summaryAr);
    setSummaryEn(a.summaryEn);
    setBodyAr(a.bodyAr || '');
    setBodyEn(a.bodyEn || '');
    setSafetyNote(a.safetyNote || '');
    setSourceRef(a.sourceRef || '');
    setPublished(a.published);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleAr.trim() || !titleEn.trim()) return;
    setSaving(true);
    setStatusMsg(null);
    try {
      const id =
        editingId ||
        `art-${Date.now().toString(36)}-${titleEn
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .slice(0, 24)}`;
      await saveCustomArticle({
        id,
        section,
        category: category.trim() || 'general',
        titleAr: titleAr.trim(),
        titleEn: titleEn.trim(),
        summaryAr: summaryAr.trim(),
        summaryEn: summaryEn.trim(),
        bodyAr: bodyAr.trim(),
        bodyEn: bodyEn.trim(),
        safetyNote: safetyNote.trim(),
        sourceRef: sourceRef.trim(),
        published,
      });
      setStatusMsg(
        lang === 'ar'
          ? 'تم حفظ ونشر المقال في قاعدة بيانات Firestore بنجاح.'
          : 'Article saved to Firestore successfully.'
      );
      resetForm();
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          {lang === 'ar'
            ? 'إدارة المحتوى والتقدم الدراسي (CMS)'
            : 'Content Management System (CMS)'}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {lang === 'ar'
            ? 'أضف أو عدّل مقالات الموسوعة دون لمس الشيفرة المصدرية — محمي بقواعد أمان Firestore.'
            : 'Add and manage bilingual academy articles persisted directly in Cloud Firestore.'}
        </p>
      </div>

      {/* Personal progress overview for every user */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'ar' ? 'الدروس والورش المنجزة' : 'Completed Lessons / Labs'}
          </div>
          <div className="text-2xl font-extrabold font-mono-tech text-slate-900 dark:text-white mt-1">
            {Object.values(completedItems).filter(Boolean).length}
          </div>
        </div>
        <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'ar' ? 'الشهادات الصادرة' : 'Earned Certificates'}
          </div>
          <div className="text-2xl font-extrabold font-mono-tech text-slate-900 dark:text-white mt-1">
            {certificates.length}
          </div>
        </div>
        <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            {lang === 'ar' ? 'المقالات المخصصة في Firestore' : 'Custom CMS Articles'}
          </div>
          <div className="text-2xl font-extrabold font-mono-tech text-slate-900 dark:text-white mt-1">
            {customArticles.length}
          </div>
        </div>
      </div>

      {!user ? (
        <div className="p-8 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center space-y-4">
          <Lock className="w-8 h-8 text-slate-400 mx-auto" />
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
            {lang === 'ar'
              ? 'سجّل الدخول بحساب Google لمزامنة تقدمك وشهاداتك، أو الوصول لصلاحيات إدارة المحتوى إذا كنت مسؤول الأكاديمية.'
              : 'Sign in with Google to sync learner progress/certificates or unlock CMS publishing controls.'}
          </p>
          <button
            onClick={signInWithGoogle}
            className="px-5 py-2.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold inline-flex items-center gap-2"
          >
            <LogIn className="w-4 h-4" />
            <span>{lang === 'ar' ? 'تسجيل الدخول بـ Google' : 'Sign In with Google'}</span>
          </button>
        </div>
      ) : !isAdmin ? (
        <div className="p-6 rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/70 dark:bg-amber-950/30 text-sm text-amber-900 dark:text-amber-200 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            {lang === 'ar'
              ? 'حسابك مسجل بنجاح وتتم مزامنة تقدمك وشهاداتك وتقارير التشخيص في السحابة. صلاحية نشر أو تعديل المقالات العامة محصورة بحساب إدارة الأكاديمية الموثّق.'
              : 'Your learner progress, diagnostic logs, and certificates sync to Cloud Firestore. Public encyclopedia publishing is restricted by Firestore security rules to verified Academy Administrators.'}
          </div>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-6 p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 dark:text-white inline-flex items-center gap-2">
                <Plus className="w-4 h-4 text-sky-600" />
                <span>
                  {editingId
                    ? lang === 'ar'
                      ? 'تعديل مقال'
                      : 'Edit Article'
                    : lang === 'ar'
                      ? 'إضافة مقال جديد للموسوعة'
                      : 'Publish New Article'}
                </span>
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs text-slate-500 hover:underline"
                >
                  {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <label className="block space-y-1">
                <span className="font-semibold">{lang === 'ar' ? 'القسم' : 'Section'}</span>
                <select
                  value={section}
                  onChange={(e) => setSection(e.target.value as CustomArticle['section'])}
                  className="w-full h-9 px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="hardware">Hardware</option>
                  <option value="computers">Computers</option>
                  <option value="software">Software</option>
                  <option value="troubleshooting">Troubleshooting</option>
                  <option value="manuals">Manuals</option>
                  <option value="workshops">Workshops</option>
                </select>
              </label>
              <label className="block space-y-1">
                <span className="font-semibold">{lang === 'ar' ? 'التصنيف' : 'Category'}</span>
                <input
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-9 px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <label className="block space-y-1">
                <span className="font-semibold">العنوان (عربي)</span>
                <input
                  required
                  value={titleAr}
                  onChange={(e) => setTitleAr(e.target.value)}
                  className="w-full h-9 px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold">Title (English)</span>
                <input
                  required
                  value={titleEn}
                  onChange={(e) => setTitleEn(e.target.value)}
                  className="w-full h-9 px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </label>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <label className="block space-y-1">
                <span className="font-semibold">الملخص (عربي)</span>
                <textarea
                  rows={2}
                  required
                  value={summaryAr}
                  onChange={(e) => setSummaryAr(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold">Summary (English)</span>
                <textarea
                  rows={2}
                  required
                  value={summaryEn}
                  onChange={(e) => setSummaryEn(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </label>
            </div>

            <label className="block space-y-1 text-xs">
              <span className="font-semibold">
                {lang === 'ar' ? 'المرجع الرسمي (Service Manual / URL)' : 'Official Source Reference'}
              </span>
              <input
                value={sourceRef}
                onChange={(e) => setSourceRef(e.target.value)}
                className="w-full h-9 px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </label>

            <label className="block space-y-1 text-xs">
              <span className="font-semibold">
                {lang === 'ar' ? 'تحذير السلامة (اختياري)' : 'Safety Notice (optional)'}
              </span>
              <input
                value={safetyNote}
                onChange={(e) => setSafetyNote(e.target.value)}
                className="w-full h-9 px-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </label>

            <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
              />
              <span>{lang === 'ar' ? 'نشر المقال للزوار' : 'Publish publicly'}</span>
            </label>

            <button
              type="submit"
              disabled={saving}
              className="w-full py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white text-sm font-semibold"
            >
              {saving
                ? lang === 'ar'
                  ? 'جاري الحفظ...'
                  : 'Saving...'
                : editingId
                  ? lang === 'ar'
                    ? 'حفظ التعديلات'
                    : 'Save Changes'
                  : lang === 'ar'
                    ? 'نشر المقال في Firestore'
                    : 'Publish Article'}
            </button>

            {statusMsg && (
              <p className="text-xs text-emerald-700 dark:text-emerald-400">{statusMsg}</p>
            )}
          </form>

          <div className="lg:col-span-6 space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {lang === 'ar' ? 'المقالات المحفوظة في Firestore' : 'Firestore Managed Articles'}
            </h2>
            {customArticles.length === 0 ? (
              <div className="p-6 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500 text-center">
                {lang === 'ar'
                  ? 'لم تتم إضافة مقالات مخصصة بعد. استخدم النموذج لإضافة أول مقال.'
                  : 'No custom CMS articles published yet.'}
              </div>
            ) : (
              customArticles.map((a) => (
                <div
                  key={a.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="text-[11px] text-slate-500">
                      {a.section} · {a.category} · {a.published ? 'Published' : 'Draft'}
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {lang === 'ar' ? a.titleAr : a.titleEn}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                      {lang === 'ar' ? a.summaryAr : a.summaryEn}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleEdit(a)}
                      className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => void deleteCustomArticle(a.id)}
                      className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

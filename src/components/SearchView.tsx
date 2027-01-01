import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { COMPUTER_TYPES } from '../data/computerTypesData';
import { HARDWARE_COMPONENTS } from '../data/hardwareData';
import { SOFTWARE_TOPICS } from '../data/softwareData';
import { TROUBLESHOOTING_GUIDES, BSOD_CODES_TABLE } from '../data/troubleshootingData';
import { SERVICE_MANUALS, WORKSHOPS } from '../data/manualsAndWorkshopsData';
import type { NavSection } from '../types';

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
        typeLabel: lang === 'ar' ? 'مقال إضافي' : 'Article',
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

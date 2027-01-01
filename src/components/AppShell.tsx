import React, { useState } from 'react';
import {
  LayoutDashboard,
  Monitor,
  Cpu,
  CircuitBoard,
  Gauge,
  Terminal,
  Wrench,
  Stethoscope,
  BookMarked,
  Hammer,
  GraduationCap,
  Search,
  Settings,
  Sun,
  Moon,
  Menu,
  X,
  LogIn,
  LogOut,
  Globe,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import type { NavSection } from '../types';

interface NavItem {
  id: NavSection;
  labelAr: string;
  labelEn: string;
  icon: React.ComponentType<{ className?: string }>;
  group: 'encyclopedia' | 'labs' | 'academy';
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', labelAr: 'الرئيسية', labelEn: 'Overview', icon: LayoutDashboard, group: 'encyclopedia' },
  { id: 'computers', labelAr: 'أنواع الحواسيب', labelEn: 'Computer Types', icon: Monitor, group: 'encyclopedia' },
  { id: 'hardware', labelAr: 'موسوعة العتاد', labelEn: 'Hardware', icon: Cpu, group: 'encyclopedia' },
  { id: 'software', labelAr: 'البرمجيات والأنظمة', labelEn: 'Software & OS', icon: Terminal, group: 'encyclopedia' },
  { id: 'manuals', labelAr: 'مكتبة Service Manuals', labelEn: 'Service Manuals', icon: BookMarked, group: 'encyclopedia' },
  { id: 'motherboard', labelAr: 'مختبر اللوحة الأم', labelEn: 'Motherboard Lab', icon: CircuitBoard, group: 'labs' },
  { id: 'virtual-lab', labelAr: 'مختبر الملتيميتر الافتراضي', labelEn: 'Virtual Multimeter', icon: Gauge, group: 'labs' },
  { id: 'troubleshooting', labelAr: 'مركز الأعطال والصيانة', labelEn: 'Troubleshooting', icon: Wrench, group: 'labs' },
  { id: 'assistant', labelAr: 'المساعد التشخيصي', labelEn: 'Diagnostic Wizard', icon: Stethoscope, group: 'labs' },
  { id: 'workshops', labelAr: 'الورش العملية', labelEn: 'Workshops', icon: Hammer, group: 'academy' },
  { id: 'academy', labelAr: 'المسارات والشهادات', labelEn: 'Learning Paths', icon: GraduationCap, group: 'academy' },
  { id: 'search', labelAr: 'البحث المتقدم', labelEn: 'Search', icon: Search, group: 'academy' },
  { id: 'admin', labelAr: 'إدارة المحتوى CMS', labelEn: 'Content CMS', icon: Settings, group: 'academy' },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    lang,
    toggleLang,
    theme,
    toggleTheme,
    activeSection,
    navigateTo,
    globalSearchQuery,
    setGlobalSearchQuery,
    user,
    isAdmin,
    signInWithGoogle,
    signOutUser,
  } = useApp();

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateTo('search');
    setMobileOpen(false);
  };

  const groups: { key: NavItem['group']; ar: string; en: string }[] = [
    { key: 'encyclopedia', ar: 'الموسوعة العلمية', en: 'Encyclopedia' },
    { key: 'labs', ar: 'المختبرات والتشخيص', en: 'Labs & Diagnostics' },
    { key: 'academy', ar: 'التعليم والإدارة', en: 'Academy & CMS' },
  ];

  const SidebarContent = (
    <div className="flex flex-col h-full">
      <div className="px-4 py-5 border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => {
            navigateTo('overview');
            setMobileOpen(false);
          }}
          className="text-start w-full group"
        >
          <div className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-sky-700 dark:group-hover:text-sky-400 transition-colors">
            WISAM TECH
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
            {lang === 'ar' ? 'أكاديمية وسام لهندسة الحاسوب' : 'WISAM Computer Academy'}
          </div>
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {groups.map((grp) => (
          <div key={grp.key} className="space-y-1">
            <p className="px-3 pb-1 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
              {lang === 'ar' ? grp.ar : grp.en}
            </p>
            {NAV_ITEMS.filter((i) => i.group === grp.key).map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    navigateTo(item.id);
                    setMobileOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{lang === 'ar' ? item.labelAr : item.labelEn}</span>
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-slate-200 dark:border-slate-800">
        {user ? (
          <div className="space-y-2">
            <div className="px-2 py-1.5 text-xs">
              <div className="font-semibold text-slate-800 dark:text-slate-100 truncate">
                {user.displayName || user.email}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                {isAdmin
                  ? lang === 'ar'
                    ? 'مسؤول النظام (Admin)'
                    : 'Verified Admin'
                  : lang === 'ar'
                    ? 'متعلّم مسجل'
                    : 'Registered Learner'}
              </div>
            </div>
            <button
              onClick={signOutUser}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'تسجيل الخروج' : 'Sign Out'}</span>
            </button>
          </div>
        ) : (
          <button
            onClick={signInWithGoogle}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 transition-opacity"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'دخول لحفظ التقدم' : 'Sign In with Google'}</span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-[#0B1120] text-slate-900 dark:text-slate-100">
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-e border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full bg-white dark:bg-slate-900 border-e border-slate-200 dark:border-slate-800 shadow-2xl">
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation"
              className="absolute top-4 end-4 p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main content area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean Top Header Bar */}
        <header className="sticky top-0 z-30 h-14 px-4 sm:px-6 flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label={lang === 'ar' ? 'فتح القائمة' : 'Open menu'}
              className="lg:hidden p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              onClick={() => navigateTo('overview')}
              className="lg:hidden text-sm font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
            >
              WISAM TECH
            </button>
          </div>

          <form onSubmit={handleSearchSubmit} className="flex-1 max-w-md hidden sm:block">
            <div className="relative">
              <Search className="w-4 h-4 absolute start-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={globalSearchQuery}
                onChange={(e) => setGlobalSearchQuery(e.target.value)}
                placeholder={
                  lang === 'ar'
                    ? 'ابحث عن قطعة، عطل، رمز BSOD، أو موديل...'
                    : 'Search components, faults, BSOD codes, models...'
                }
                className="w-full h-9 ps-9 pe-3 rounded-lg text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
              />
            </div>
          </form>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={toggleLang}
              className="h-9 px-3 rounded-lg inline-flex items-center gap-1.5 text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              title={lang === 'ar' ? 'Switch to English (LTR)' : 'التبديل إلى العربية (RTL)'}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
            </button>
            <button
              onClick={toggleTheme}
              aria-label={lang === 'ar' ? 'تغيير المظهر' : 'Toggle theme'}
              className="h-9 w-9 rounded-lg inline-flex items-center justify-center border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>

        <footer className="border-t border-slate-200 dark:border-slate-800 py-6 px-4 sm:px-6 lg:px-8 mt-8">
          <div className="max-w-[1320px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
            <div>
              <span className="font-semibold text-slate-700 dark:text-slate-200">
                WISAM COMPUTER ACADEMY
              </span>
              <span className="mx-2">·</span>
              <span>WISAM TECH</span>
            </div>
            <p className="text-center sm:text-end">
              {lang === 'ar'
                ? 'مرجع تعليمي هندسي · الصور الفوتوغرافية موثقة من Wikimedia Commons · راجع دائماً المخطط الأصلي للموديل.'
                : 'Engineering educational reference · Real photography attributed to Wikimedia Commons · Always verify exact model schematics.'}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

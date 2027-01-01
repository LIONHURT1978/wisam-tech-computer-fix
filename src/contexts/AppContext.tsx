import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  collection,
  getDocs,
  limit,
  query,
  where,
} from 'firebase/firestore';
import { db } from '../firebase';
import type {
  Language,
  ThemeMode,
  NavSection,
  CustomArticle,
  CertificateRecord,
  DiagnosticLogRecord,
} from '../types';

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  activeSection: NavSection;
  setActiveSection: (s: NavSection) => void;
  globalSearchQuery: string;
  setGlobalSearchQuery: (q: string) => void;
  selectedItemId: string | null;
  setSelectedItemId: (id: string | null) => void;
  navigateTo: (section: NavSection, itemId?: string | null) => void;

  completedItems: Record<string, boolean>;
  toggleItemCompleted: (
    itemId: string,
    itemType: 'workshop' | 'lesson' | 'lab' | 'hardware' | 'software'
  ) => Promise<void>;

  certificates: CertificateRecord[];
  issueCertificate: (
    levelId: 'beginner' | 'intermediate' | 'advanced' | 'professional',
    learnerName: string,
    scorePercent: number
  ) => Promise<CertificateRecord>;

  diagnosticLogs: DiagnosticLogRecord[];
  saveDiagnosticLog: (entry: Omit<DiagnosticLogRecord, 'id' | 'createdAt'>) => Promise<void>;
  deleteDiagnosticLog: (id: string) => Promise<void>;

  customArticles: CustomArticle[];
  refreshArticles: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

const LOCAL_PROGRESS_KEY = 'wisam_academy_progress_v1';
const LOCAL_CERTS_KEY = 'wisam_academy_certs_v1';
const LOCAL_DIAG_KEY = 'wisam_academy_diag_v1';
const LOCAL_LANG_KEY = 'wisam_academy_lang_v1';
const LOCAL_THEME_KEY = 'wisam_academy_theme_v1';

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_LANG_KEY);
      return saved === 'en' ? 'en' : 'ar';
    } catch {
      return 'ar';
    }
  });

  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_THEME_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  const [activeSection, setActiveSection] = useState<NavSection>('overview');
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  const [completedItems, setCompletedItems] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_PROGRESS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [certificates, setCertificates] = useState<CertificateRecord[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_CERTS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [diagnosticLogs, setDiagnosticLogs] = useState<DiagnosticLogRecord[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_DIAG_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [customArticles, setCustomArticles] = useState<CustomArticle[]>([]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LOCAL_LANG_KEY, lang);
    } catch {
      void 0;
    }
  }, [lang]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem(LOCAL_THEME_KEY, theme);
    } catch {
      void 0;
    }
  }, [theme]);

  const setLang = useCallback((next: Language) => setLangState(next), []);
  const toggleLang = useCallback(
    () => setLangState((prev) => (prev === 'ar' ? 'en' : 'ar')),
    []
  );
  const setTheme = useCallback((next: ThemeMode) => setThemeState(next), []);
  const toggleTheme = useCallback(
    () => setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark')),
    []
  );

  const navigateTo = useCallback((section: NavSection, itemId?: string | null) => {
    setActiveSection(section);
    setSelectedItemId(itemId ?? null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const refreshArticles = useCallback(async () => {
    try {
      const q = query(collection(db, 'articles'), where('published', '==', true), limit(50));
      const snap = await getDocs(q);
      const list: CustomArticle[] = snap.docs.map((d) => d.data() as CustomArticle);
      setCustomArticles(list);
    } catch (error) {
      console.warn('Articles fetch notice:', error);
    }
  }, []);

  useEffect(() => {
    void refreshArticles();
  }, [refreshArticles]);

  const toggleItemCompleted = useCallback(
    async (
      itemId: string,
      _itemType: 'workshop' | 'lesson' | 'lab' | 'hardware' | 'software'
    ) => {
      setCompletedItems((prev) => {
        const updated = { ...prev, [itemId]: !prev[itemId] };
        try {
          localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(updated));
        } catch {
          void 0;
        }
        return updated;
      });
    },
    []
  );

  const issueCertificate = useCallback(
    async (
      levelId: 'beginner' | 'intermediate' | 'advanced' | 'professional',
      learnerName: string,
      scorePercent: number
    ): Promise<CertificateRecord> => {
      const safeName = learnerName.trim().slice(0, 120) || 'WISAM Student';
      const certCode = `WCA-${levelId.slice(0, 3).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
      const record: CertificateRecord = {
        id: certCode,
        certCode,
        learnerName: safeName,
        levelId,
        scorePercent,
        issuedAt: new Date().toISOString(),
      };

      setCertificates((prev) => {
        const next = [record, ...prev.filter((c) => c.levelId !== levelId)];
        try {
          localStorage.setItem(LOCAL_CERTS_KEY, JSON.stringify(next));
        } catch {
          void 0;
        }
        return next;
      });

      return record;
    },
    []
  );

  const saveDiagnosticLog = useCallback(
    async (entry: Omit<DiagnosticLogRecord, 'id' | 'createdAt'>) => {
      const localRecord: DiagnosticLogRecord = {
        ...entry,
        id: `diag-${Date.now().toString(36)}`,
        createdAt: new Date().toISOString(),
      };
      setDiagnosticLogs((prev) => {
        const next = [localRecord, ...prev].slice(0, 30);
        try {
          localStorage.setItem(LOCAL_DIAG_KEY, JSON.stringify(next));
        } catch {
          void 0;
        }
        return next;
      });
    },
    []
  );

  const deleteDiagnosticLog = useCallback(async (id: string) => {
    setDiagnosticLogs((prev) => {
      const next = prev.filter((item) => item.id !== id);
      try {
        localStorage.setItem(LOCAL_DIAG_KEY, JSON.stringify(next));
      } catch {
        void 0;
      }
      return next;
    });
  }, []);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        theme,
        setTheme,
        toggleTheme,
        activeSection,
        setActiveSection,
        globalSearchQuery,
        setGlobalSearchQuery,
        selectedItemId,
        setSelectedItemId,
        navigateTo,
        completedItems,
        toggleItemCompleted,
        certificates,
        issueCertificate,
        diagnosticLogs,
        saveDiagnosticLog,
        deleteDiagnosticLog,
        customArticles,
        refreshArticles,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

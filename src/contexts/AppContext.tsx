import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
  addDoc,
  deleteDoc,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  ADMIN_EMAIL,
  handleFirestoreError,
  OperationType,
} from '../firebase';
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

  // Auth
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;

  // Progress
  completedItems: Record<string, boolean>;
  toggleItemCompleted: (
    itemId: string,
    itemType: 'workshop' | 'lesson' | 'lab' | 'hardware' | 'software'
  ) => Promise<void>;

  // Certificates
  certificates: CertificateRecord[];
  issueCertificate: (
    levelId: 'beginner' | 'intermediate' | 'advanced' | 'professional',
    learnerName: string,
    scorePercent: number
  ) => Promise<CertificateRecord>;

  // Diagnostic logs
  diagnosticLogs: DiagnosticLogRecord[];
  saveDiagnosticLog: (entry: Omit<DiagnosticLogRecord, 'id' | 'createdAt'>) => Promise<void>;
  deleteDiagnosticLog: (id: string) => Promise<void>;

  // CMS Articles
  customArticles: CustomArticle[];
  refreshArticles: () => Promise<void>;
  saveCustomArticle: (
    article: Omit<CustomArticle, 'authorId' | 'createdAt' | 'updatedAt'> & { id: string }
  ) => Promise<void>;
  deleteCustomArticle: (id: string) => Promise<void>;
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

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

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

  const isAdmin = Boolean(
    user &&
      user.emailVerified &&
      user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );

  // Sync HTML dir/lang/dark class
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LOCAL_LANG_KEY, lang);
    } catch {
      // ignore storage quota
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
      // ignore storage quota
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

  // Load published CMS articles (and all if admin)
  const refreshArticles = useCallback(async () => {
    const path = 'articles';
    try {
      const q = isAdmin
        ? query(collection(db, path), limit(50))
        : query(collection(db, path), where('published', '==', true), limit(50));
      const snap = await getDocs(q);
      const list: CustomArticle[] = snap.docs.map((d) => d.data() as CustomArticle);
      setCustomArticles(list);
    } catch (error) {
      // Silently tolerate initial empty/unseeded state on guest view; log structured error
      console.warn('Articles fetch notice:', error);
    }
  }, [isAdmin]);

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);

      if (nextUser) {
        // Load learner private data
        try {
          const progSnap = await getDocs(
            query(collection(db, 'users', nextUser.uid, 'progress'), limit(100))
          );
          const merged: Record<string, boolean> = {};
          progSnap.forEach((docSnap) => {
            const data = docSnap.data();
            if (data.completed) merged[docSnap.id] = true;
          });
          setCompletedItems((prev) => ({ ...prev, ...merged }));
        } catch (err) {
          console.warn('Progress load notice:', err);
        }

        try {
          const certSnap = await getDocs(
            query(collection(db, 'users', nextUser.uid, 'certificates'), limit(20))
          );
          const loadedCerts: CertificateRecord[] = certSnap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              certCode: data.certCode,
              learnerName: data.learnerName,
              levelId: data.levelId,
              scorePercent: data.scorePercent,
              issuedAt: data.issuedAt?.toDate
                ? data.issuedAt.toDate().toISOString()
                : new Date().toISOString(),
            };
          });
          if (loadedCerts.length > 0) setCertificates(loadedCerts);
        } catch (err) {
          console.warn('Certificates load notice:', err);
        }

        try {
          const diagSnap = await getDocs(
            query(collection(db, 'users', nextUser.uid, 'diagnostics'), limit(30))
          );
          const loadedLogs: DiagnosticLogRecord[] = diagSnap.docs.map((d) => {
            const data = d.data();
            return {
              id: d.id,
              deviceType: data.deviceType,
              brand: data.brand,
              model: data.model,
              os: data.os,
              category: data.category,
              summary: data.summary,
              createdAt: data.createdAt?.toDate
                ? data.createdAt.toDate().toISOString()
                : new Date().toISOString(),
            };
          });
          setDiagnosticLogs(loadedLogs);
        } catch (err) {
          console.warn('Diagnostic logs load notice:', err);
        }
      }
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (authReady) {
      void refreshArticles();
    }
  }, [authReady, isAdmin, refreshArticles]);

  const signInWithGoogle = useCallback(async () => {
    setAuthError(null);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const u = cred.user;
      if (u && u.emailVerified) {
        const profileRef = doc(db, 'users', u.uid);
        try {
          await setDoc(
            profileRef,
            {
              uid: u.uid,
              displayName: (u.displayName || 'Learner').slice(0, 120),
              email: (u.email || '').slice(0, 180),
              preferredLang: lang,
              preferredTheme: theme,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            },
            { merge: false }
          );
        } catch {
          // Profile likely already exists; update preferences cleanly
          await setDoc(
            profileRef,
            {
              displayName: (u.displayName || 'Learner').slice(0, 120),
              email: (u.email || '').slice(0, 180),
              preferredLang: lang,
              preferredTheme: theme,
              updatedAt: serverTimestamp(),
            },
            { merge: true }
          );
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setAuthError(msg);
    }
  }, [lang, theme]);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  const toggleItemCompleted = useCallback(
    async (
      itemId: string,
      itemType: 'workshop' | 'lesson' | 'lab' | 'hardware' | 'software'
    ) => {
      const nextVal = !completedItems[itemId];
      setCompletedItems((prev) => {
        const updated = { ...prev, [itemId]: nextVal };
        try {
          localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(updated));
        } catch {
          // ignore
        }
        return updated;
      });

      if (user && user.emailVerified) {
        const safeId = itemId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
        const path = `users/${user.uid}/progress/${safeId}`;
        try {
          await setDoc(doc(db, 'users', user.uid, 'progress', safeId), {
            userId: user.uid,
            itemId: safeId,
            itemType,
            completed: nextVal,
            updatedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, path);
        }
      }
    },
    [completedItems, user]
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
          // ignore
        }
        return next;
      });

      if (user && user.emailVerified) {
        const path = `users/${user.uid}/certificates/${certCode}`;
        try {
          await setDoc(doc(db, 'users', user.uid, 'certificates', certCode), {
            userId: user.uid,
            certCode,
            learnerName: safeName,
            levelId,
            scorePercent,
            issuedAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, path);
        }
      }
      return record;
    },
    [user]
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
          // ignore
        }
        return next;
      });

      if (user && user.emailVerified) {
        const path = `users/${user.uid}/diagnostics`;
        try {
          await addDoc(collection(db, 'users', user.uid, 'diagnostics'), {
            userId: user.uid,
            deviceType: entry.deviceType.slice(0, 60),
            brand: entry.brand.slice(0, 60),
            model: (entry.model || '').slice(0, 120),
            os: (entry.os || '').slice(0, 80),
            category: entry.category.slice(0, 60),
            summary: entry.summary.slice(0, 600),
            createdAt: serverTimestamp(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.CREATE, path);
        }
      }
    },
    [user]
  );

  const deleteDiagnosticLog = useCallback(
    async (id: string) => {
      setDiagnosticLogs((prev) => {
        const next = prev.filter((item) => item.id !== id);
        try {
          localStorage.setItem(LOCAL_DIAG_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
      if (user && user.emailVerified && !id.startsWith('diag-')) {
        try {
          await deleteDoc(doc(db, 'users', user.uid, 'diagnostics', id));
        } catch (error) {
          handleFirestoreError(
            error,
            OperationType.DELETE,
            `users/${user.uid}/diagnostics/${id}`
          );
        }
      }
    },
    [user]
  );

  const saveCustomArticle = useCallback(
    async (
      article: Omit<CustomArticle, 'authorId' | 'createdAt' | 'updatedAt'> & { id: string }
    ) => {
      if (!user || !isAdmin) {
        throw new Error('Admin verification required to publish articles.');
      }
      const safeId = article.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 120);
      const path = `articles/${safeId}`;
      try {
        const existingMatch = customArticles.find((a) => a.id === safeId);
        if (existingMatch) {
          await setDoc(
            doc(db, 'articles', safeId),
            {
              section: article.section,
              category: article.category.slice(0, 80),
              titleAr: article.titleAr.slice(0, 180),
              titleEn: article.titleEn.slice(0, 180),
              summaryAr: article.summaryAr.slice(0, 800),
              summaryEn: article.summaryEn.slice(0, 800),
              bodyAr: (article.bodyAr || '').slice(0, 12000),
              bodyEn: (article.bodyEn || '').slice(0, 12000),
              safetyNote: (article.safetyNote || '').slice(0, 600),
              imageUrl: (article.imageUrl || '').slice(0, 500),
              imageCaption: (article.imageCaption || '').slice(0, 300),
              sourceRef: (article.sourceRef || '').slice(0, 300),
              published: Boolean(article.published),
              updatedAt: serverTimestamp(),
            },
            { merge: true }
          );
        } else {
          await setDoc(doc(db, 'articles', safeId), {
            id: safeId,
            section: article.section,
            category: article.category.slice(0, 80),
            titleAr: article.titleAr.slice(0, 180),
            titleEn: article.titleEn.slice(0, 180),
            summaryAr: article.summaryAr.slice(0, 800),
            summaryEn: article.summaryEn.slice(0, 800),
            bodyAr: (article.bodyAr || '').slice(0, 12000),
            bodyEn: (article.bodyEn || '').slice(0, 12000),
            safetyNote: (article.safetyNote || '').slice(0, 600),
            imageUrl: (article.imageUrl || '').slice(0, 500),
            imageCaption: (article.imageCaption || '').slice(0, 300),
            sourceRef: (article.sourceRef || '').slice(0, 300),
            published: Boolean(article.published),
            authorId: user.uid,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        }
        await refreshArticles();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    [user, isAdmin, customArticles, refreshArticles]
  );

  const deleteCustomArticle = useCallback(
    async (id: string) => {
      if (!user || !isAdmin) return;
      const path = `articles/${id}`;
      try {
        await deleteDoc(doc(db, 'articles', id));
        await refreshArticles();
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [user, isAdmin, refreshArticles]
  );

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
        user,
        authReady,
        isAdmin,
        authError,
        signInWithGoogle,
        signOutUser,
        completedItems,
        toggleItemCompleted,
        certificates,
        issueCertificate,
        diagnosticLogs,
        saveDiagnosticLog,
        deleteDiagnosticLog,
        customArticles,
        refreshArticles,
        saveCustomArticle,
        deleteCustomArticle,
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

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { initialExplanationsData } from '../data/explanationsData';
import { initialPortfolioData } from '../data/portfolioData';
import { initialServicesData } from '../data/servicesData';
import { initialSiteConfig } from '../data/siteConfig';
import { initialVideosData } from '../data/videosData';
import type {
  AcademyStoreData,
  ExplanationItem,
  Language,
  PortfolioItem,
  ServiceItem,
  SiteConfig,
  VideoItem,
  WhatsAppNumber,
} from '../types/academy';
import { mapCsvRowsToItems, parseCsv, validateImportedStoreJson } from '../utils/csvSync';
import { reorderServicesList } from '../utils/filters';
import { buildWhatsAppUrl, getActiveWhatsAppNumbers } from '../utils/whatsapp';

const STORAGE_KEY = 'zad_academy_store_v1';
const LANG_STORAGE_KEY = 'zad_academy_lang_v1';

const DEFAULT_STORE: AcademyStoreData = {
  siteConfig: initialSiteConfig,
  services: initialServicesData,
  explanations: initialExplanationsData,
  portfolio: initialPortfolioData,
  videos: initialVideosData,
};

function loadInitialStore(): AcademyStoreData {
  if (typeof window === 'undefined') return DEFAULT_STORE;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return DEFAULT_STORE;
    const validated = validateImportedStoreJson(saved);
    return validated ?? DEFAULT_STORE;
  } catch {
    return DEFAULT_STORE;
  }
}

function loadInitialLang(): Language {
  if (typeof window === 'undefined') return 'ar';
  const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
  return saved === 'en' ? 'en' : 'ar';
}

interface PendingWhatsAppAction {
  message: string;
}

interface AcademyContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  store: AcademyStoreData;
  activeWhatsAppNumbers: WhatsAppNumber[];
  /**
   * Opens WhatsApp directly when 1 active number exists, or opens the department picker modal
   * automatically when 2+ active numbers exist.
   */
  triggerWhatsApp: (message: string, preferredNumberId?: string) => void;
  pendingWhatsApp: PendingWhatsAppAction | null;
  clearPendingWhatsApp: () => void;
  // Admin Dashboard mutations
  updateSiteConfig: (patch: Partial<SiteConfig>) => void;
  saveService: (service: ServiceItem) => void;
  deleteService: (id: string) => void;
  toggleServiceVisibility: (id: string) => void;
  reorderService: (id: string, direction: 'up' | 'down') => void;
  addExplanation: (item: ExplanationItem) => void;
  deleteExplanation: (id: string) => void;
  addPortfolioItem: (item: PortfolioItem) => void;
  deletePortfolioItem: (id: string) => void;
  addVideoItem: (item: VideoItem) => void;
  deleteVideoItem: (id: string) => void;
  upsertWhatsAppNumber: (entry: WhatsAppNumber) => void;
  deleteWhatsAppNumber: (id: string) => void;
  exportStoreJson: () => string;
  importStoreJson: (raw: string) => boolean;
  syncFromGoogleSheetCsv: (csvUrl: string) => Promise<{ ok: boolean; count: number; error?: string }>;
  resetToDefaults: () => void;
}

const AcademyContext = createContext<AcademyContextValue | null>(null);

export function AcademyProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(loadInitialLang);
  const [store, setStore] = useState<AcademyStoreData>(loadInitialStore);
  const [pendingWhatsApp, setPendingWhatsApp] = useState<PendingWhatsAppAction | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage quota errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage quota errors
    }
  }, [store]);

  const activeWhatsAppNumbers = useMemo(
    () => getActiveWhatsAppNumbers(store.siteConfig.whatsappNumbers),
    [store.siteConfig.whatsappNumbers],
  );

  const setLang = (next: Language) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === 'ar' ? 'en' : 'ar'));

  const openWaLink = (number: string, message: string) => {
    const url = buildWhatsAppUrl(number, message);
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const triggerWhatsApp = (message: string, preferredNumberId?: string) => {
    if (activeWhatsAppNumbers.length === 0) return;
    if (preferredNumberId) {
      const target = activeWhatsAppNumbers.find((n) => n.id === preferredNumberId);
      if (target) {
        openWaLink(target.number, message);
        return;
      }
    }
    if (activeWhatsAppNumbers.length === 1) {
      openWaLink(activeWhatsAppNumbers[0].number, message);
      return;
    }
    setPendingWhatsApp({ message });
  };

  const clearPendingWhatsApp = () => setPendingWhatsApp(null);

  const updateSiteConfig = (patch: Partial<SiteConfig>) => {
    setStore((prev) => ({
      ...prev,
      siteConfig: { ...prev.siteConfig, ...patch },
    }));
  };

  const saveService = (service: ServiceItem) => {
    setStore((prev) => {
      const exists = prev.services.some((s) => s.id === service.id);
      const nextServices = exists
        ? prev.services.map((s) => (s.id === service.id ? service : s))
        : [...prev.services, { ...service, order: prev.services.length + 1 }];
      return { ...prev, services: nextServices };
    });
  };

  const deleteService = (id: string) => {
    setStore((prev) => ({
      ...prev,
      services: prev.services
        .filter((s) => s.id !== id)
        .map((s, idx) => ({ ...s, order: idx + 1 })),
    }));
  };

  const toggleServiceVisibility = (id: string) => {
    setStore((prev) => ({
      ...prev,
      services: prev.services.map((s) => (s.id === id ? { ...s, hidden: !s.hidden } : s)),
    }));
  };

  const reorderService = (id: string, direction: 'up' | 'down') => {
    setStore((prev) => ({
      ...prev,
      services: reorderServicesList(prev.services, id, direction),
    }));
  };

  const addExplanation = (item: ExplanationItem) => {
    setStore((prev) => ({
      ...prev,
      explanations: [item, ...prev.explanations],
    }));
  };

  const deleteExplanation = (id: string) => {
    setStore((prev) => ({
      ...prev,
      explanations: prev.explanations.filter((e) => e.id !== id),
    }));
  };

  const addPortfolioItem = (item: PortfolioItem) => {
    setStore((prev) => ({
      ...prev,
      portfolio: [item, ...prev.portfolio],
    }));
  };

  const deletePortfolioItem = (id: string) => {
    setStore((prev) => ({
      ...prev,
      portfolio: prev.portfolio.filter((p) => p.id !== id),
    }));
  };

  const addVideoItem = (item: VideoItem) => {
    setStore((prev) => ({
      ...prev,
      videos: [item, ...prev.videos],
    }));
  };

  const deleteVideoItem = (id: string) => {
    setStore((prev) => ({
      ...prev,
      videos: prev.videos.filter((v) => v.id !== id),
    }));
  };

  const upsertWhatsAppNumber = (entry: WhatsAppNumber) => {
    setStore((prev) => {
      const exists = prev.siteConfig.whatsappNumbers.some((n) => n.id === entry.id);
      const nextNumbers = exists
        ? prev.siteConfig.whatsappNumbers.map((n) => (n.id === entry.id ? entry : n))
        : [...prev.siteConfig.whatsappNumbers, entry];
      return {
        ...prev,
        siteConfig: { ...prev.siteConfig, whatsappNumbers: nextNumbers },
      };
    });
  };

  const deleteWhatsAppNumber = (id: string) => {
    setStore((prev) => ({
      ...prev,
      siteConfig: {
        ...prev.siteConfig,
        whatsappNumbers: prev.siteConfig.whatsappNumbers.filter((n) => n.id !== id),
      },
    }));
  };

  const exportStoreJson = () => JSON.stringify(store, null, 2);

  const importStoreJson = (raw: string): boolean => {
    const validated = validateImportedStoreJson(raw);
    if (!validated) return false;
    setStore(validated);
    return true;
  };

  const syncFromGoogleSheetCsv = async (
    csvUrl: string,
  ): Promise<{ ok: boolean; count: number; error?: string }> => {
    const trimmed = csvUrl.trim();
    if (!trimmed) {
      return {
        ok: false,
        count: 0,
        error: lang === 'ar' ? 'يرجى إدخال رابط CSV منشور أولاً.' : 'Please enter a published CSV URL first.',
      };
    }
    try {
      const parsedUrl = new URL(trimmed);
      if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') {
        throw new Error('Invalid protocol');
      }
      const res = await fetch(parsedUrl.toString());
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const csvText = await res.text();
      const rows = parseCsv(csvText);
      const mapped = mapCsvRowsToItems(rows);
      const total =
        mapped.addedExplanations.length + mapped.addedPortfolio.length + mapped.addedVideos.length;

      if (total > 0) {
        setStore((prev) => ({
          ...prev,
          siteConfig: { ...prev.siteConfig, googleSheetCsvUrl: trimmed },
          explanations: [...mapped.addedExplanations, ...prev.explanations],
          portfolio: [...mapped.addedPortfolio, ...prev.portfolio],
          videos: [...mapped.addedVideos, ...prev.videos],
        }));
      } else {
        updateSiteConfig({ googleSheetCsvUrl: trimmed });
      }
      return { ok: true, count: total };
    } catch (err) {
      return {
        ok: false,
        count: 0,
        error:
          err instanceof Error
            ? err.message
            : lang === 'ar'
              ? 'تعذر تحميل ملف CSV.'
              : 'Failed to fetch CSV.',
      };
    }
  };

  const resetToDefaults = () => {
    setStore(DEFAULT_STORE);
  };

  return (
    <AcademyContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        store,
        activeWhatsAppNumbers,
        triggerWhatsApp,
        pendingWhatsApp,
        clearPendingWhatsApp,
        updateSiteConfig,
        saveService,
        deleteService,
        toggleServiceVisibility,
        reorderService,
        addExplanation,
        deleteExplanation,
        addPortfolioItem,
        deletePortfolioItem,
        addVideoItem,
        deleteVideoItem,
        upsertWhatsAppNumber,
        deleteWhatsAppNumber,
        exportStoreJson,
        importStoreJson,
        syncFromGoogleSheetCsv,
        resetToDefaults,
      }}
    >
      {children}
    </AcademyContext.Provider>
  );
}

export function useAcademy(): AcademyContextValue {
  const ctx = useContext(AcademyContext);
  if (!ctx) {
    throw new Error('useAcademy must be used inside AcademyProvider');
  }
  return ctx;
}

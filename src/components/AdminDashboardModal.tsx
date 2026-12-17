import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Eye,
  EyeOff,
  Lock,
  Plus,
  RefreshCw,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import type {
  AcademicStage,
  ExplanationFormat,
  ExplanationSubject,
  PortfolioCategory,
  ServiceItem,
} from '../types/academy';
import { sanitizePhoneDigits } from '../utils/whatsapp';

interface AdminDashboardModalProps {
  open: boolean;
  onClose: () => void;
}

type AdminTab = 'services' | 'explanations' | 'media' | 'whatsapp' | 'sync';

export function AdminDashboardModal({ open, onClose }: AdminDashboardModalProps) {
  const {
    lang,
    store,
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
  } = useAcademy();

  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('services');
  const [feedback, setFeedback] = useState<string | null>(null);

  // Service Form State
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [svcTitleAr, setSvcTitleAr] = useState('');
  const [svcTitleEn, setSvcTitleEn] = useState('');
  const [svcSummaryAr, setSvcSummaryAr] = useState('');
  const [svcSummaryEn, setSvcSummaryEn] = useState('');

  // Explanation Form State
  const [expTitleAr, setExpTitleAr] = useState('');
  const [expTitleEn, setExpTitleEn] = useState('');
  const [expStage, setExpStage] = useState<AcademicStage>('undergraduate');
  const [expSubject, setExpSubject] = useState<ExplanationSubject>('physics');
  const [expFormat, setExpFormat] = useState<ExplanationFormat>('worked_solution');
  const [expImageUrl, setExpImageUrl] = useState('');
  const [expVideoUrl, setExpVideoUrl] = useState('');
  const [expSnippet, setExpSnippet] = useState('');

  // Portfolio Form State
  const [portTitleAr, setPortTitleAr] = useState('');
  const [portTitleEn, setPortTitleEn] = useState('');
  const [portCat, setPortCat] = useState<PortfolioCategory>('research');
  const [portTools, setPortTools] = useState('');
  const [portImagesRaw, setPortImagesRaw] = useState('');

  // Video Form State
  const [vidTitleAr, setVidTitleAr] = useState('');
  const [vidTitleEn, setVidTitleEn] = useState('');
  const [vidDuration, setVidDuration] = useState('01:30');
  const [vidPosterUrl, setVidPosterUrl] = useState('/portfolio/ai_media/27_ai_video_scene_1.jpg');
  const [vidUrl, setVidUrl] = useState('');

  // WhatsApp Form State
  const [waLabelAr, setWaLabelAr] = useState('');
  const [waLabelEn, setWaLabelEn] = useState('');
  const [waNumber, setWaNumber] = useState('');
  const [waDisplay, setWaDisplay] = useState('');

  // Sync & Backup State
  const [jsonBuffer, setJsonBuffer] = useState('');
  const [csvUrlInput, setCsvUrlInput] = useState(store.siteConfig.googleSheetCsvUrl);
  const [syncingCsv, setSyncingCsv] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  useEffect(() => {
    if (!open) return;
    setCsvUrlInput(store.siteConfig.googleSheetCsvUrl);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, store.siteConfig.googleSheetCsvUrl]);

  if (!open) return null;

  const flash = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === store.siteConfig.adminDemoPin) {
      setUnlocked(true);
      setPinError(false);
      setPinInput('');
    } else {
      setPinError(true);
    }
  };

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!svcTitleAr.trim()) return;
    const existing = editingServiceId
      ? store.services.find((s) => s.id === editingServiceId)
      : undefined;

    const payload: ServiceItem = existing
      ? {
          ...existing,
          titleAr: svcTitleAr.trim(),
          titleEn: svcTitleEn.trim() || svcTitleAr.trim(),
          summaryAr: svcSummaryAr.trim() || existing.summaryAr,
          summaryEn: svcSummaryEn.trim() || existing.summaryEn,
        }
      : {
          id: `svc-${Date.now()}`,
          order: store.services.length + 1,
          iconKey: 'bookOpen',
          titleAr: svcTitleAr.trim(),
          titleEn: svcTitleEn.trim() || svcTitleAr.trim(),
          summaryAr: svcSummaryAr.trim() || svcTitleAr.trim(),
          summaryEn: svcSummaryEn.trim() || svcTitleEn.trim() || svcTitleAr.trim(),
          deliverablesAr: ['متابعة أكاديمية مخصصة', 'تسليم منسق وجاهز'],
          deliverablesEn: ['Tailored academic support', 'Polished delivery'],
          stagesAr: 'جميع المراحل',
          stagesEn: 'All Stages',
          keywords: [svcTitleAr.trim(), svcTitleEn.trim()].filter(Boolean),
        };

    saveService(payload);
    setEditingServiceId(null);
    setSvcTitleAr('');
    setSvcTitleEn('');
    setSvcSummaryAr('');
    setSvcSummaryEn('');
    flash(lang === 'ar' ? 'تم حفظ الخدمة بنجاح.' : 'Service saved successfully.');
  };

  const handleEditServiceClick = (svc: ServiceItem) => {
    setEditingServiceId(svc.id);
    setSvcTitleAr(svc.titleAr);
    setSvcTitleEn(svc.titleEn);
    setSvcSummaryAr(svc.summaryAr);
    setSvcSummaryEn(svc.summaryEn);
  };

  const handleAddExplanation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expTitleAr.trim()) return;
    addExplanation({
      id: `exp-${Date.now()}`,
      stage: expStage,
      subject: expSubject,
      format: expFormat,
      titleAr: expTitleAr.trim(),
      titleEn: expTitleEn.trim() || expTitleAr.trim(),
      excerptAr: expSnippet.trim() || expTitleAr.trim(),
      excerptEn: expSnippet.trim() || expTitleEn.trim() || expTitleAr.trim(),
      durationOrLengthAr: expFormat === 'video' ? 'شرح مرئي' : 'نموذج مضاف',
      durationOrLengthEn: expFormat === 'video' ? 'Video Explainer' : 'Custom Sample',
      imageUrl: expImageUrl.trim() || undefined,
      videoUrl: expVideoUrl.trim() || undefined,
      steps: expSnippet.trim()
        ? [
            {
              labelAr: 'خطوات الشرح والحل',
              labelEn: 'Step-by-Step Walkthrough',
              contentAr: expSnippet.trim(),
              contentEn: expSnippet.trim(),
            },
          ]
        : undefined,
    });
    setExpTitleAr('');
    setExpTitleEn('');
    setExpImageUrl('');
    setExpVideoUrl('');
    setExpSnippet('');
    flash(lang === 'ar' ? 'تمت إضافة نموذج الشرح إلى المكتبة.' : 'Explanation sample added.');
  };

  const handleAddPortfolio = (e: React.FormEvent) => {
    e.preventDefault();
    if (!portTitleAr.trim()) return;
    const urls = portImagesRaw
      .split(/[\n,]+/)
      .map((u) => u.trim())
      .filter(Boolean);
    const pages =
      urls.length > 0
        ? urls.map((url, idx) => ({
            imageUrl: url,
            captionAr: `${portTitleAr.trim()} (${idx + 1})`,
            captionEn: `${portTitleEn.trim() || portTitleAr.trim()} (${idx + 1})`,
          }))
        : [
            {
              imageUrl: '/portfolio/research/01_postgraduate_proposal.jpg',
              captionAr: portTitleAr.trim(),
              captionEn: portTitleEn.trim() || portTitleAr.trim(),
            },
          ];

    addPortfolioItem({
      id: `port-${Date.now()}`,
      category: portCat,
      titleAr: portTitleAr.trim(),
      titleEn: portTitleEn.trim() || portTitleAr.trim(),
      subtitleAr: portTools.trim() || portTitleAr.trim(),
      subtitleEn: portTools.trim() || portTitleEn.trim() || portTitleAr.trim(),
      stageLabelAr: 'عمل منجز',
      stageLabelEn: 'Featured Work',
      toolsAr: portTools.trim() || 'Zad Academy',
      toolsEn: portTools.trim() || 'Zad Academy',
      pages,
    });
    setPortTitleAr('');
    setPortTitleEn('');
    setPortTools('');
    setPortImagesRaw('');
    flash(lang === 'ar' ? 'تمت إضافة العمل إلى خزنة الأعمال.' : 'Portfolio item added to vault.');
  };

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vidTitleAr.trim()) return;
    addVideoItem({
      id: `vid-${Date.now()}`,
      titleAr: vidTitleAr.trim(),
      titleEn: vidTitleEn.trim() || vidTitleAr.trim(),
      categoryAr: 'استوديو الفيديو',
      categoryEn: 'AI Video Studio',
      duration: vidDuration.trim() || '01:30',
      descriptionAr: vidTitleAr.trim(),
      descriptionEn: vidTitleEn.trim() || vidTitleAr.trim(),
      posterUrl: vidPosterUrl.trim() || '/portfolio/ai_media/27_ai_video_scene_1.jpg',
      posterFallback: '/src/assets/images/zad_ai_cinema_science_1797522125927.jpg',
      videoUrl: vidUrl.trim(),
    });
    setVidTitleAr('');
    setVidTitleEn('');
    setVidUrl('');
    flash(lang === 'ar' ? 'تمت إضافة الفيديو إلى استوديو السينما.' : 'Video item added.');
  };

  const handleAddWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = sanitizePhoneDigits(waNumber);
    if (!waLabelAr.trim() || digits.length < 7) return;
    upsertWhatsAppNumber({
      id: `wa-${Date.now()}`,
      labelAr: waLabelAr.trim(),
      labelEn: waLabelEn.trim() || waLabelAr.trim(),
      number: digits,
      display: waDisplay.trim() || `+${digits}`,
      active: true,
    });
    setWaLabelAr('');
    setWaLabelEn('');
    setWaNumber('');
    setWaDisplay('');
    flash(
      lang === 'ar'
        ? 'تمت إضافة رقم واتساب جديد وتفعيل اختيار القسم تلقائياً.'
        : 'WhatsApp number added; department picker is now automatically active.',
    );
  };

  const handleCopyJson = async () => {
    const exported = exportStoreJson();
    setJsonBuffer(exported);
    try {
      await navigator.clipboard.writeText(exported);
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      // Fallback already shown in textarea
    }
  };

  const handleImportJson = () => {
    const ok = importStoreJson(jsonBuffer);
    flash(
      ok
        ? lang === 'ar'
          ? 'تم استيراد بيانات المنصة بنجاح.'
          : 'Platform JSON imported successfully.'
        : lang === 'ar'
          ? 'صيغة JSON غير صالحة.'
          : 'Invalid JSON structure.',
    );
  };

  const handleSyncCsv = async (e: React.FormEvent) => {
    e.preventDefault();
    setSyncingCsv(true);
    const result = await syncFromGoogleSheetCsv(csvUrlInput);
    setSyncingCsv(false);
    if (result.ok) {
      flash(
        lang === 'ar'
          ? `تمت المزامنة بنجاح (أضيف ${result.count} عنصر).`
          : `CSV synced successfully (${result.count} items added).`,
      );
    } else {
      flash(result.error || (lang === 'ar' ? 'تعذرت المزامنة.' : 'Sync failed.'));
    }
  };

  const sortedServices = [...store.services].sort((a, b) => a.order - b.order);

  const tabs: { id: AdminTab; ar: string; en: string }[] = [
    { id: 'services', ar: 'الخدمات', en: 'Services' },
    { id: 'explanations', ar: 'الشروحات', en: 'Explanations' },
    { id: 'media', ar: 'الأعمال والفيديو', en: 'Portfolio & Videos' },
    { id: 'whatsapp', ar: 'أرقام واتساب', en: 'WhatsApp' },
    { id: 'sync', ar: 'JSON و Google Sheet', en: 'JSON & CSV Sync' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D1321]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] flex flex-col bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#0D1321] text-white">
          <div className="flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-[#FFB800]" aria-hidden="true" />
            <h2 id="admin-modal-title" className="text-base sm:text-lg font-extrabold">
              {lang === 'ar'
                ? 'لوحة إدارة محتوى أكاديمية زاد'
                : 'Zad Academy Management Dashboard'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق لوحة الإدارة' : 'Close admin dashboard'}
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* PIN Gate */}
        {!unlocked ? (
          <form onSubmit={handleUnlock} className="p-8 max-w-md mx-auto w-full space-y-5 text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#1B36F4]/10 text-[#1B36F4] mx-auto flex items-center justify-center">
              <Lock className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-[#0D1321]">
                {lang === 'ar' ? 'دخول الإدارة' : 'Owner Access PIN'}
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                {lang === 'ar'
                  ? 'أدخل الرمز التجريبي المحلي (الافتراضي: 2026 — وصول تجريبي على المتصفح لحفظ وإدارة المحتوى).'
                  : 'Enter the client-side demo PIN (default: 2026) to manage services, explanations, vault items, and WhatsApp numbers.'}
              </p>
            </div>

            <div>
              <label htmlFor="admin-pin-input" className="sr-only">
                {lang === 'ar' ? 'رمز الدخول' : 'Admin PIN'}
              </label>
              <input
                id="admin-pin-input"
                type="password"
                inputMode="numeric"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  if (pinError) setPinError(false);
                }}
                placeholder="2026"
                autoFocus
                className="w-full px-4 py-3 text-center font-mono text-lg tracking-widest bg-[#F6F8FC] border border-slate-300 rounded-xl focus:outline-none focus:border-[#1B36F4]"
              />
              {pinError && (
                <p role="alert" className="mt-2 text-xs font-semibold text-red-600">
                  {lang === 'ar' ? 'الرمز غير صحيح. الرمز الافتراضي هو 2026.' : 'Incorrect PIN. Default demo PIN is 2026.'}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 text-sm font-bold text-white bg-[#1B36F4] hover:bg-[#142BD0] rounded-xl transition-colors"
            >
              {lang === 'ar' ? 'فتح لوحة التحكم' : 'Unlock Dashboard'}
            </button>
          </form>
        ) : (
          <>
            {/* Tabs Navigation */}
            <div className="flex flex-wrap items-center gap-1.5 px-6 py-3 bg-[#F6F8FC] border-b border-slate-200">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-[#0D1321] text-white'
                      : 'text-slate-600 hover:text-[#0D1321] hover:bg-slate-200/70'
                  }`}
                >
                  {lang === 'ar' ? tab.ar : tab.en}
                </button>
              ))}
            </div>

            {feedback && (
              <div
                role="status"
                className="mx-6 mt-4 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0D1321] bg-[#FFB800]/20 border border-[#FFB800]/50 rounded-xl"
              >
                {feedback}
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* TAB 1: SERVICES */}
              {activeTab === 'services' && (
                <div className="space-y-6">
                  <form
                    onSubmit={handleSaveService}
                    className="p-4 rounded-xl bg-[#F6F8FC] border border-slate-200 space-y-3"
                  >
                    <h3 className="text-sm font-bold text-[#0D1321]">
                      {editingServiceId
                        ? lang === 'ar'
                          ? 'تعديل الخدمة المحددة'
                          : 'Edit Selected Service'
                        : lang === 'ar'
                          ? 'إضافة خدمة جديدة'
                          : 'Add New Service'}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={svcTitleAr}
                        onChange={(e) => setSvcTitleAr(e.target.value)}
                        placeholder={lang === 'ar' ? 'عنوان الخدمة (عربي)' : 'Service Title (AR)'}
                        className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                      <input
                        type="text"
                        value={svcTitleEn}
                        onChange={(e) => setSvcTitleEn(e.target.value)}
                        placeholder={lang === 'ar' ? 'عنوان الخدمة (إنجليزي)' : 'Service Title (EN)'}
                        className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                      <input
                        type="text"
                        value={svcSummaryAr}
                        onChange={(e) => setSvcSummaryAr(e.target.value)}
                        placeholder={lang === 'ar' ? 'وصف مختصر (عربي)' : 'Summary (AR)'}
                        className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                      <input
                        type="text"
                        value={svcSummaryEn}
                        onChange={(e) => setSvcSummaryEn(e.target.value)}
                        placeholder={lang === 'ar' ? 'وصف مختصر (إنجليزي)' : 'Summary (EN)'}
                        className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#1B36F4] hover:bg-[#142BD0] rounded-lg"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        {editingServiceId
                          ? lang === 'ar'
                            ? 'حفظ التعديلات'
                            : 'Save Changes'
                          : lang === 'ar'
                            ? 'إضافة الخدمة'
                            : 'Add Service'}
                      </button>
                      {editingServiceId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingServiceId(null);
                            setSvcTitleAr('');
                            setSvcTitleEn('');
                            setSvcSummaryAr('');
                            setSvcSummaryEn('');
                          }}
                          className="px-3 py-2 text-xs font-semibold text-slate-600 hover:text-[#0D1321]"
                        >
                          {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                        </button>
                      )}
                    </div>
                  </form>

                  <div className="space-y-2">
                    {sortedServices.map((svc, idx) => (
                      <div
                        key={svc.id}
                        className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-white border border-slate-200"
                      >
                        <div className="min-w-0 flex-1">
                          <p className={`text-sm font-bold ${svc.hidden ? 'line-through text-slate-400' : 'text-[#0D1321]'}`}>
                            {String(idx + 1).padStart(2, '0')}. {lang === 'ar' ? svc.titleAr : svc.titleEn}
                          </p>
                          <p className="text-xs text-slate-500 truncate">
                            {lang === 'ar' ? svc.summaryAr : svc.summaryEn}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => reorderService(svc.id, 'up')}
                            disabled={idx === 0}
                            aria-label={lang === 'ar' ? 'تحريك لأعلى' : 'Move up'}
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-40"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => reorderService(svc.id, 'down')}
                            disabled={idx === sortedServices.length - 1}
                            aria-label={lang === 'ar' ? 'تحريك لأسفل' : 'Move down'}
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-40"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleEditServiceClick(svc)}
                            className="px-2.5 py-1.5 text-xs font-semibold text-[#1B36F4] bg-[#1B36F4]/10 rounded-lg"
                          >
                            {lang === 'ar' ? 'تعديل' : 'Edit'}
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleServiceVisibility(svc.id)}
                            aria-label={svc.hidden ? 'Show service' : 'Hide service'}
                            className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100"
                          >
                            {svc.hidden ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteService(svc.id)}
                            aria-label={`Delete ${svc.titleEn}`}
                            className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: EXPLANATIONS */}
              {activeTab === 'explanations' && (
                <div className="space-y-6">
                  <form
                    onSubmit={handleAddExplanation}
                    className="p-4 rounded-xl bg-[#F6F8FC] border border-slate-200 space-y-3"
                  >
                    <h3 className="text-sm font-bold text-[#0D1321]">
                      {lang === 'ar' ? 'إضافة نموذج شرح أو حل مسألة جديد' : 'Add New Worked Explanation'}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={expTitleAr}
                        onChange={(e) => setExpTitleAr(e.target.value)}
                        placeholder={lang === 'ar' ? 'العنوان (عربي)' : 'Title (AR)'}
                        className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                      <input
                        type="text"
                        value={expTitleEn}
                        onChange={(e) => setExpTitleEn(e.target.value)}
                        placeholder={lang === 'ar' ? 'العنوان (إنجليزي)' : 'Title (EN)'}
                        className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                      <select
                        value={expStage}
                        onChange={(e) => setExpStage(e.target.value as AcademicStage)}
                        className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      >
                        <option value="high_school">{lang === 'ar' ? 'ثانوي' : 'High School'}</option>
                        <option value="undergraduate">{lang === 'ar' ? 'جامعي' : 'Undergraduate'}</option>
                        <option value="postgraduate">{lang === 'ar' ? 'دراسات عليا' : 'Postgraduate'}</option>
                      </select>
                      <select
                        value={expSubject}
                        onChange={(e) => setExpSubject(e.target.value as ExplanationSubject)}
                        className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      >
                        <option value="physics">Physics / فيزياء</option>
                        <option value="chemistry">Chemistry / كيمياء</option>
                        <option value="engineering">Engineering / هندسة</option>
                        <option value="math">Math / رياضيات</option>
                        <option value="statistics">Statistics / إحصاء</option>
                        <option value="programming">Programming / برمجة</option>
                        <option value="translation">Translation / ترجمة</option>
                        <option value="research">Research / أبحاث</option>
                        <option value="design">Design / تصميم</option>
                      </select>
                      <select
                        value={expFormat}
                        onChange={(e) => setExpFormat(e.target.value as ExplanationFormat)}
                        className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      >
                        <option value="worked_solution">Worked Solution / حل بالخطوات</option>
                        <option value="summary_sheet">Summary Sheet / ملخص بصري</option>
                        <option value="video">Video Explainer / شرح فيديو</option>
                      </select>
                      <input
                        type="text"
                        value={expImageUrl}
                        onChange={(e) => setExpImageUrl(e.target.value)}
                        placeholder={lang === 'ar' ? 'رابط صورة (اختياري)' : 'Image URL (optional)'}
                        className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                    </div>
                    <input
                      type="text"
                      value={expVideoUrl}
                      onChange={(e) => setExpVideoUrl(e.target.value)}
                      placeholder={
                        lang === 'ar'
                          ? 'رابط فيديو YouTube أو Google Drive أو MP4 (اختياري)'
                          : 'YouTube Unlisted / Google Drive / MP4 URL (optional)'
                      }
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                    />
                    <textarea
                      rows={2}
                      value={expSnippet}
                      onChange={(e) => setExpSnippet(e.target.value)}
                      placeholder={lang === 'ar' ? 'ملخص الخطوات أو الحل النموذجي' : 'Step-by-step snippet'}
                      className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#1B36F4] hover:bg-[#142BD0] rounded-lg"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      {lang === 'ar' ? 'إضافة النموذج' : 'Add Explanation'}
                    </button>
                  </form>

                  <div className="space-y-2">
                    {store.explanations.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white border border-slate-200"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#0D1321] truncate">
                            {lang === 'ar' ? item.titleAr : item.titleEn}
                          </p>
                          <p className="text-xs text-slate-500">
                            {item.stage} · {item.subject} · {item.format}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => deleteExplanation(item.id)}
                          aria-label={`Delete ${item.titleEn}`}
                          className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: PORTFOLIO & VIDEOS */}
              {activeTab === 'media' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Add Portfolio Item */}
                  <div className="space-y-4">
                    <form
                      onSubmit={handleAddPortfolio}
                      className="p-4 rounded-xl bg-[#F6F8FC] border border-slate-200 space-y-3"
                    >
                      <h3 className="text-sm font-bold text-[#0D1321]">
                        {lang === 'ar' ? 'إضافة عمل إلى خزنة الأعمال' : 'Add Portfolio Vault Item'}
                      </h3>
                      <input
                        type="text"
                        required
                        value={portTitleAr}
                        onChange={(e) => setPortTitleAr(e.target.value)}
                        placeholder={lang === 'ar' ? 'عنوان العمل (عربي)' : 'Title (AR)'}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                      <input
                        type="text"
                        value={portTitleEn}
                        onChange={(e) => setPortTitleEn(e.target.value)}
                        placeholder={lang === 'ar' ? 'عنوان العمل (إنجليزي)' : 'Title (EN)'}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                      <select
                        value={portCat}
                        onChange={(e) => setPortCat(e.target.value as PortfolioCategory)}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      >
                        <option value="research">Research / أبحاث</option>
                        <option value="engineering">Engineering / هندسة</option>
                        <option value="websites">Websites / مواقع</option>
                        <option value="graphics">Graphics / تصميم وعروض</option>
                        <option value="ai_media">AI Media / ذكاء اصطناعي</option>
                      </select>
                      <input
                        type="text"
                        value={portTools}
                        onChange={(e) => setPortTools(e.target.value)}
                        placeholder={lang === 'ar' ? 'الأدوات (مثال: SPSS · Word)' : 'Tools (e.g. SolidWorks)'}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                      <textarea
                        rows={2}
                        value={portImagesRaw}
                        onChange={(e) => setPortImagesRaw(e.target.value)}
                        placeholder={
                          lang === 'ar'
                            ? 'روابط الصور (سطر لكل صفحة أو مفصولة بفاصلة)'
                            : 'Image paths/URLs (comma or newline separated for multi-page)'
                        }
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#1B36F4] hover:bg-[#142BD0] rounded-lg"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        {lang === 'ar' ? 'إضافة للخزنة' : 'Add to Vault'}
                      </button>
                    </form>

                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {store.portfolio.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-slate-200"
                        >
                          <span className="text-xs font-semibold text-[#0D1321] truncate">
                            {lang === 'ar' ? item.titleAr : item.titleEn}
                          </span>
                          <button
                            type="button"
                            onClick={() => deletePortfolioItem(item.id)}
                            aria-label={`Delete ${item.titleEn}`}
                            className="p-1 text-red-600 hover:bg-red-50 rounded"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Add Video Studio Item */}
                  <div className="space-y-4">
                    <form
                      onSubmit={handleAddVideo}
                      className="p-4 rounded-xl bg-[#F6F8FC] border border-slate-200 space-y-3"
                    >
                      <h3 className="text-sm font-bold text-[#0D1321]">
                        {lang === 'ar' ? 'إضافة فيديو إلى استوديو الذكاء الاصطناعي' : 'Add AI Studio Video'}
                      </h3>
                      <input
                        type="text"
                        required
                        value={vidTitleAr}
                        onChange={(e) => setVidTitleAr(e.target.value)}
                        placeholder={lang === 'ar' ? 'عنوان الفيديو (عربي)' : 'Video Title (AR)'}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                      <input
                        type="text"
                        value={vidTitleEn}
                        onChange={(e) => setVidTitleEn(e.target.value)}
                        placeholder={lang === 'ar' ? 'عنوان الفيديو (إنجليزي)' : 'Video Title (EN)'}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                      <input
                        type="text"
                        value={vidDuration}
                        onChange={(e) => setVidDuration(e.target.value)}
                        placeholder="01:45"
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                      <input
                        type="text"
                        value={vidPosterUrl}
                        onChange={(e) => setVidPosterUrl(e.target.value)}
                        placeholder="/portfolio/ai_media/27_ai_video_scene_1.jpg"
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                      <input
                        type="text"
                        value={vidUrl}
                        onChange={(e) => setVidUrl(e.target.value)}
                        placeholder={
                          lang === 'ar'
                            ? 'رابط YouTube Unlisted أو Google Drive أو MP4'
                            : 'YouTube Unlisted / Google Drive / MP4 URL'
                        }
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#1B36F4] hover:bg-[#142BD0] rounded-lg"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        {lang === 'ar' ? 'إضافة الفيديو' : 'Add Video'}
                      </button>
                    </form>

                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {store.videos.map((v) => (
                        <div
                          key={v.id}
                          className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-slate-200"
                        >
                          <span className="text-xs font-semibold text-[#0D1321] truncate">
                            {lang === 'ar' ? v.titleAr : v.titleEn}
                          </span>
                          <button
                            type="button"
                            onClick={() => deleteVideoItem(v.id)}
                            aria-label={`Delete ${v.titleEn}`}
                            className="p-1 text-red-600 hover:bg-red-50 rounded"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: WHATSAPP NUMBERS */}
              {activeTab === 'whatsapp' && (
                <div className="space-y-6">
                  <form
                    onSubmit={handleAddWhatsApp}
                    className="p-4 rounded-xl bg-[#F6F8FC] border border-slate-200 space-y-3"
                  >
                    <h3 className="text-sm font-bold text-[#0D1321]">
                      {lang === 'ar'
                        ? 'إضافة رقم واتساب إضافي (يفعّل اختيار القسم تلقائياً)'
                        : 'Add Additional WhatsApp Number (Auto-Enables Department Picker)'}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        value={waLabelAr}
                        onChange={(e) => setWaLabelAr(e.target.value)}
                        placeholder={lang === 'ar' ? 'اسم القسم (عربي) مثال: قسم الهندسة' : 'Department Label (AR)'}
                        className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                      <input
                        type="text"
                        value={waLabelEn}
                        onChange={(e) => setWaLabelEn(e.target.value)}
                        placeholder={lang === 'ar' ? 'اسم القسم (إنجليزي)' : 'Department Label (EN)'}
                        className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                      <input
                        type="text"
                        required
                        value={waNumber}
                        onChange={(e) => setWaNumber(e.target.value)}
                        placeholder="971501234567"
                        dir="ltr"
                        className="px-3 py-2 text-sm font-mono bg-white border border-slate-200 rounded-lg"
                      />
                      <input
                        type="text"
                        value={waDisplay}
                        onChange={(e) => setWaDisplay(e.target.value)}
                        placeholder="+971 50 123 4567"
                        dir="ltr"
                        className="px-3 py-2 text-sm font-mono bg-white border border-slate-200 rounded-lg"
                      />
                    </div>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#1B36F4] hover:bg-[#142BD0] rounded-lg"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      {lang === 'ar' ? 'إضافة رقم واتساب' : 'Add WhatsApp Number'}
                    </button>
                  </form>

                  <div className="space-y-2.5">
                    {store.siteConfig.whatsappNumbers.map((num) => (
                      <div
                        key={num.id}
                        className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-white border border-slate-200"
                      >
                        <div>
                          <p className="text-sm font-bold text-[#0D1321]">
                            {lang === 'ar' ? num.labelAr : num.labelEn}
                          </p>
                          <p dir="ltr" className="text-xs font-mono text-slate-500">
                            {num.display} ({num.number})
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => upsertWhatsAppNumber({ ...num, active: !num.active })}
                            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${
                              num.active
                                ? 'bg-[#1B36F4] text-white'
                                : 'bg-slate-200 text-slate-600'
                            }`}
                          >
                            {num.active
                              ? lang === 'ar'
                                ? 'مفعّل'
                                : 'Active'
                              : lang === 'ar'
                                ? 'متوقف'
                                : 'Inactive'}
                          </button>

                          {store.siteConfig.whatsappNumbers.length > 1 && (
                            <button
                              type="button"
                              onClick={() => deleteWhatsAppNumber(num.id)}
                              aria-label={`Delete ${num.display}`}
                              className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: JSON BACKUP & GOOGLE SHEET CSV SYNC */}
              {activeTab === 'sync' && (
                <div className="space-y-6">
                  {/* Google Sheet CSV Live Sync */}
                  <form
                    onSubmit={handleSyncCsv}
                    className="p-4 rounded-xl bg-[#F6F8FC] border border-slate-200 space-y-3"
                  >
                    <h3 className="text-sm font-bold text-[#0D1321]">
                      {lang === 'ar'
                        ? 'مزامنة حية مع جدول Google Sheet (CSV منشور)'
                        : 'Live Google Sheet Published CSV Sync'}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {lang === 'ar'
                        ? 'الصق رابط CSV المنشور من Google Sheets بأعمدة: type, titleAr, titleEn, stage, subject, format, imageUrl, videoUrl, snippet'
                        : 'Paste a published Google Sheet CSV URL with columns: type, titleAr, titleEn, stage, subject, format, imageUrl, videoUrl, snippet'}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="url"
                        dir="ltr"
                        value={csvUrlInput}
                        onChange={(e) => setCsvUrlInput(e.target.value)}
                        placeholder="https://docs.google.com/spreadsheets/d/.../pub?output=csv"
                        className="flex-1 px-3 py-2 text-xs font-mono bg-white border border-slate-200 rounded-lg"
                      />
                      <button
                        type="submit"
                        disabled={syncingCsv}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#1B36F4] hover:bg-[#142BD0] rounded-lg disabled:opacity-60 whitespace-nowrap"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${syncingCsv ? 'animate-spin' : ''}`} />
                        {lang === 'ar' ? 'مزامنة CSV الآن' : 'Sync CSV Now'}
                      </button>
                    </div>
                  </form>

                  {/* Export / Import JSON */}
                  <div className="p-4 rounded-xl bg-[#F6F8FC] border border-slate-200 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#0D1321]">
                        {lang === 'ar' ? 'تصدير / استيراد كامل محتوى المنصة (JSON)' : 'Export / Import Full Content (JSON)'}
                      </h3>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleCopyJson}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#0D1321] bg-[#FFB800] hover:bg-[#E5A600] rounded-lg"
                        >
                          {copiedJson ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          {copiedJson
                            ? lang === 'ar'
                              ? 'تم النسخ'
                              : 'Copied'
                            : lang === 'ar'
                              ? 'تصدير ونسخ JSON'
                              : 'Export & Copy JSON'}
                        </button>
                        <button
                          type="button"
                          onClick={resetToDefaults}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          {lang === 'ar' ? 'استعادة الافتراضي' : 'Reset Defaults'}
                        </button>
                      </div>
                    </div>

                    <textarea
                      dir="ltr"
                      rows={7}
                      value={jsonBuffer}
                      onChange={(e) => setJsonBuffer(e.target.value)}
                      placeholder={
                        lang === 'ar'
                          ? 'اضغط "تصدير ونسخ JSON" لعرض البيانات، أو الصق JSON هنا ثم اضغط استيراد...'
                          : 'Click "Export & Copy JSON" to inspect current data, or paste a JSON snapshot to import...'
                      }
                      className="w-full p-3 font-mono text-xs bg-white border border-slate-200 rounded-lg"
                    />

                    <button
                      type="button"
                      onClick={handleImportJson}
                      disabled={!jsonBuffer.trim()}
                      className="px-4 py-2 text-xs font-bold text-white bg-[#0D1321] hover:bg-[#1B36F4] rounded-lg disabled:opacity-40"
                    >
                      {lang === 'ar' ? 'استيراد JSON وتحديث الموقع' : 'Import JSON'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

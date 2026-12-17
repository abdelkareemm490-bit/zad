import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Eye, Layers, MessageCircle, ShieldCheck, X } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import type { PortfolioCategory, PortfolioItem } from '../types/academy';
import { filterPortfolio } from '../utils/filters';
import { ResilientImage } from './ResilientImage';

const CATEGORY_TABS: { id: PortfolioCategory | 'all'; ar: string; en: string }[] = [
  { id: 'all', ar: 'الكل', en: 'All' },
  { id: 'research', ar: 'الأبحاث والتقارير', en: 'Research' },
  { id: 'engineering', ar: 'الهندسة والمحاكاة', en: 'Engineering' },
  { id: 'websites', ar: 'المواقع الطلابية', en: 'Websites' },
  { id: 'graphics', ar: 'التصميم والعروض', en: 'Graphics & Presentations' },
  { id: 'ai_media', ar: 'ميديا الذكاء الاصطناعي', en: 'AI Media' },
];

export function PortfolioVaultSection() {
  const { lang, store, triggerWhatsApp } = useAcademy();
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory | 'all'>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [pageIndex, setPageIndex] = useState(0);

  const items = useMemo(
    () => filterPortfolio(store.portfolio, activeCategory),
    [store.portfolio, activeCategory],
  );

  // Privacy-first modal deterrents: block Ctrl+S, Ctrl+P, and enable Escape / Arrow page navigation
  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === 's' || e.key.toLowerCase() === 'p')) {
        e.preventDefault();
        return;
      }
      if (e.key === 'Escape') {
        setSelectedItem(null);
      } else if (e.key === 'ArrowRight') {
        setPageIndex((prev) =>
          lang === 'ar'
            ? (prev - 1 + selectedItem.pages.length) % selectedItem.pages.length
            : (prev + 1) % selectedItem.pages.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setPageIndex((prev) =>
          lang === 'ar'
            ? (prev + 1) % selectedItem.pages.length
            : (prev - 1 + selectedItem.pages.length) % selectedItem.pages.length,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem, lang]);

  const openModal = (item: PortfolioItem) => {
    setSelectedItem(item);
    setPageIndex(0);
  };

  const getCategoryLabel = (cat: PortfolioCategory) => {
    const found = CATEGORY_TABS.find((t) => t.id === cat);
    return found ? (lang === 'ar' ? found.ar : found.en) : cat;
  };

  const handlePrevPage = () => {
    if (!selectedItem) return;
    setPageIndex((prev) => (prev - 1 + selectedItem.pages.length) % selectedItem.pages.length);
  };

  const handleNextPage = () => {
    if (!selectedItem) return;
    setPageIndex((prev) => (prev + 1) % selectedItem.pages.length);
  };

  return (
    <section id="portfolio" className="scroll-mt-16 py-18 sm:py-22 bg-white border-y border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#1B36F4]">
              {lang === 'ar' ? 'معاينة محمية للخصوصية · بدون تحميل' : 'Privacy-First Showcase · View Only'}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0D1321] tracking-tight">
              {lang === 'ar' ? 'خزنة سابقة الأعمال' : 'Secure Preview Vault'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {lang === 'ar'
                ? 'استعرض نماذج مختارة من الأبحاث، المشاريع الهندسية، المواقع الطلابية، التصميمات، ومشاهد الذكاء الاصطناعي داخل عارض محمي يحفظ حقوق وخصوصية طلابنا.'
                : 'Inspect curated samples across Research, Engineering, Student Websites, Graphics & Presentations, and AI Media inside our protected view-only gallery.'}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-[#1B36F4] shrink-0" aria-hidden="true" />
            <span>
              {lang === 'ar'
                ? 'معاينة محمية — حفاظاً على خصوصية الطالب وحقوق الملكية'
                : 'Protected Preview — safeguarding student privacy & IP'}
            </span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={lang === 'ar' ? 'أقسام سابقة الأعمال' : 'Portfolio categories'}
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B36F4] ${
                  active
                    ? 'bg-[#0D1321] text-white'
                    : 'bg-[#F6F8FC] text-slate-700 hover:bg-slate-200/70 border border-slate-200'
                }`}
              >
                {lang === 'ar' ? tab.ar : tab.en}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => {
            const cover = item.pages[0];
            const pageCount = item.pages.length;

            return (
              <article
                key={item.id}
                className="group flex flex-col bg-[#F6F8FC] border border-slate-200/90 hover:border-[#1B36F4]/50 rounded-2xl overflow-hidden transition-all duration-150"
              >
                <button
                  type="button"
                  onClick={() => openModal(item)}
                  aria-label={`${lang === 'ar' ? 'معاينة' : 'Preview'} ${lang === 'ar' ? item.titleAr : item.titleEn}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D1321] text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFB800]"
                >
                  <ResilientImage
                    src={cover.imageUrl}
                    fallbackSrc={cover.fallbackImage}
                    alt={lang === 'ar' ? item.titleAr : item.titleEn}
                    category={item.category}
                    title={lang === 'ar' ? item.titleAr : item.titleEn}
                    subtitle={lang === 'ar' ? item.subtitleAr : item.subtitleEn}
                    tools={lang === 'ar' ? item.toolsAr : item.toolsEn}
                    protectedMedia
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-[#0D1321]/0 group-hover:bg-[#0D1321]/30 transition-colors duration-150 flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-150 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0D1321]/90 text-white text-xs font-semibold">
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      {lang === 'ar' ? 'فتح المعاينة المحمية' : 'Open Protected Preview'}
                    </span>
                  </div>
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-semibold text-[#1B36F4]">
                          {getCategoryLabel(item.category)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{lang === 'ar' ? item.stageLabelAr : item.stageLabelEn}</span>
                      </div>
                      {pageCount > 1 && (
                        <span className="inline-flex items-center gap-1 text-slate-600 font-semibold tabular-nums shrink-0">
                          <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                          {lang === 'ar' ? `${pageCount} صفحات` : `${pageCount} pages`}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 text-base sm:text-lg font-bold text-[#0D1321] leading-snug">
                      {lang === 'ar' ? item.titleAr : item.titleEn}
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {lang === 'ar' ? item.subtitleAr : item.subtitleEn}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200/80 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-500 truncate">
                      {lang === 'ar' ? item.toolsAr : item.toolsEn}
                    </span>
                    <button
                      type="button"
                      onClick={() => openModal(item)}
                      className="text-xs font-bold text-[#1B36F4] hover:text-[#0D1321] whitespace-nowrap shrink-0 transition-colors"
                    >
                      {lang === 'ar' ? 'معاينة' : 'Preview'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Protected Preview Modal (NO download buttons, disabled right-click, Ctrl+S / Ctrl+P blocked) */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="vault-modal-title"
          onContextMenu={(e) => e.preventDefault()}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D1321]/85 backdrop-blur-md protected-surface"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-4xl max-h-[92vh] flex flex-col bg-[#0D1321] text-white rounded-2xl border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-white/10">
              <div>
                <p className="text-xs text-slate-300">
                  <span className="text-[#FFB800] font-semibold">
                    {getCategoryLabel(selectedItem.category)}
                  </span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{lang === 'ar' ? selectedItem.toolsAr : selectedItem.toolsEn}</span>
                </p>
                <h3 id="vault-modal-title" className="mt-1 text-lg sm:text-xl font-bold text-white">
                  {lang === 'ar' ? selectedItem.titleAr : selectedItem.titleEn}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label={lang === 'ar' ? 'إغلاق العارض المحمي' : 'Close protected viewer'}
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Protected Media Canvas */}
            <div className="relative flex-1 min-h-[300px] sm:min-h-[420px] bg-[#080C16] flex items-center justify-center overflow-hidden p-4 sm:p-6">
              <div className="relative w-full max-w-3xl aspect-[16/10] rounded-xl overflow-hidden border border-white/10 bg-[#0D1321]">
                <ResilientImage
                  src={selectedItem.pages[pageIndex].imageUrl}
                  fallbackSrc={selectedItem.pages[pageIndex].fallbackImage}
                  alt={
                    lang === 'ar'
                      ? selectedItem.pages[pageIndex].captionAr
                      : selectedItem.pages[pageIndex].captionEn
                  }
                  category={selectedItem.category}
                  title={
                    lang === 'ar'
                      ? selectedItem.pages[pageIndex].captionAr
                      : selectedItem.pages[pageIndex].captionEn
                  }
                  subtitle={lang === 'ar' ? selectedItem.subtitleAr : selectedItem.subtitleEn}
                  tools={lang === 'ar' ? selectedItem.toolsAr : selectedItem.toolsEn}
                  protectedMedia
                  className="w-full h-full object-contain bg-[#0D1321]"
                />
                {/* Transparent interaction shield preventing drag-to-desktop */}
                <div
                  className="absolute inset-0"
                  onContextMenu={(e) => e.preventDefault()}
                  onDragStart={(e) => e.preventDefault()}
                />
              </div>

              {/* Multi-page Next / Previous Controls */}
              {selectedItem.pages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevPage}
                    aria-label={lang === 'ar' ? 'الصفحة السابقة' : 'Previous page'}
                    className={`absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0D1321]/90 hover:bg-[#1B36F4] border border-white/20 text-white flex items-center justify-center transition-colors ${
                      lang === 'ar' ? 'right-4' : 'left-4'
                    }`}
                  >
                    {lang === 'ar' ? (
                      <ChevronRight className="w-5 h-5" />
                    ) : (
                      <ChevronLeft className="w-5 h-5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleNextPage}
                    aria-label={lang === 'ar' ? 'الصفحة التالية' : 'Next page'}
                    className={`absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0D1321]/90 hover:bg-[#1B36F4] border border-white/20 text-white flex items-center justify-center transition-colors ${
                      lang === 'ar' ? 'left-4' : 'right-4'
                    }`}
                  >
                    {lang === 'ar' ? (
                      <ChevronLeft className="w-5 h-5" />
                    ) : (
                      <ChevronRight className="w-5 h-5" />
                    )}
                  </button>
                </>
              )}
            </div>

            {/* Caption + Pagination + Privacy Footer */}
            <div className="px-6 py-4 bg-[#141C2F] border-t border-white/10 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm text-slate-200">
                  {lang === 'ar'
                    ? selectedItem.pages[pageIndex].captionAr
                    : selectedItem.pages[pageIndex].captionEn}
                </p>
                {selectedItem.pages.length > 1 && (
                  <span
                    dir="ltr"
                    className="inline-block text-xs font-mono font-semibold text-[#FFB800] tabular-nums shrink-0"
                    data-testid="vault-page-counter"
                  >
                    {pageIndex + 1} / {selectedItem.pages.length}
                  </span>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/10">
                <p className="text-xs text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#FFB800] shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'ar'
                      ? 'معاينة محمية — حفاظاً على خصوصية الطالب وحقوق الملكية'
                      : 'Protected Preview — safeguarding student privacy & intellectual property'}
                  </span>
                </p>

                <button
                  type="button"
                  onClick={() => {
                    const title =
                      lang === 'ar' ? selectedItem.titleAr : selectedItem.titleEn;
                    const msg =
                      lang === 'ar'
                        ? `السلام عليكم أكاديمية زاد، شاهدت نموذج "${title}" في خزنة الأعمال وأرغب في طلب عمل مشابه.`
                        : `Hello Zad Academy, I viewed "${title}" in your portfolio vault and would like a similar project.`;
                    triggerWhatsApp(msg);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-[#0D1321] bg-[#FFB800] hover:bg-[#E5A600] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'اطلب عملاً مشابهاً' : 'Request Similar Work'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

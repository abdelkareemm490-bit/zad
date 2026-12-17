import React, { useEffect, useMemo, useState } from 'react';
import { BookOpenCheck, FileText, MessageCircle, PlayCircle, X } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import type {
  AcademicStage,
  ExplanationItem,
  ExplanationSubject,
} from '../types/academy';
import { filterExplanations } from '../utils/filters';
import { resolveVideoEmbed } from '../utils/mediaEmbed';
import { buildExplanationInquiryMessage } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface ExplanationsSectionProps {
  selectedStage: AcademicStage | 'all';
  onChangeStage: (stage: AcademicStage | 'all') => void;
}

const STAGE_OPTIONS: { id: AcademicStage | 'all'; ar: string; en: string }[] = [
  { id: 'all', ar: 'الكل', en: 'All Stages' },
  { id: 'high_school', ar: 'ثانوي', en: 'High School' },
  { id: 'undergraduate', ar: 'جامعي', en: 'University' },
  { id: 'postgraduate', ar: 'دراسات عليا', en: 'Postgraduate' },
];

const SUBJECT_OPTIONS: { id: ExplanationSubject | 'all'; ar: string; en: string }[] = [
  { id: 'all', ar: 'كل المواد', en: 'All Subjects' },
  { id: 'physics', ar: 'فيزياء', en: 'Physics' },
  { id: 'chemistry', ar: 'كيمياء', en: 'Chemistry' },
  { id: 'engineering', ar: 'هندسة', en: 'Engineering' },
  { id: 'math', ar: 'رياضيات', en: 'Math' },
  { id: 'statistics', ar: 'إحصاء', en: 'Statistics' },
  { id: 'programming', ar: 'برمجة', en: 'Programming' },
  { id: 'translation', ar: 'ترجمة', en: 'Translation' },
  { id: 'research', ar: 'أبحاث', en: 'Research' },
  { id: 'design', ar: 'تصميم', en: 'Design' },
];

export function ExplanationsSection({
  selectedStage,
  onChangeStage,
}: ExplanationsSectionProps) {
  const { lang, store, triggerWhatsApp } = useAcademy();
  const [selectedSubject, setSelectedSubject] = useState<ExplanationSubject | 'all'>('all');
  const [activeSample, setActiveSample] = useState<ExplanationItem | null>(null);

  const filtered = useMemo(
    () => filterExplanations(store.explanations, selectedStage, selectedSubject),
    [store.explanations, selectedStage, selectedSubject],
  );

  useEffect(() => {
    if (!activeSample) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveSample(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSample]);

  const getStageLabel = (stage: AcademicStage) => {
    const found = STAGE_OPTIONS.find((o) => o.id === stage);
    return found ? (lang === 'ar' ? found.ar : found.en) : stage;
  };

  const getSubjectLabel = (subject: ExplanationSubject) => {
    const found = SUBJECT_OPTIONS.find((o) => o.id === subject);
    return found ? (lang === 'ar' ? found.ar : found.en) : subject;
  };

  const getFormatMeta = (format: ExplanationItem['format']) => {
    if (format === 'video') {
      return {
        icon: PlayCircle,
        label: lang === 'ar' ? 'شرح مرئي' : 'Video Explainer',
      };
    }
    if (format === 'summary_sheet') {
      return {
        icon: FileText,
        label: lang === 'ar' ? 'ملخص بصري' : 'Summary Sheet',
      };
    }
    return {
      icon: BookOpenCheck,
      label: lang === 'ar' ? 'حل نموذجي بالخطوات' : 'Worked Solution',
    };
  };

  return (
    <section id="explanations" className="scroll-mt-16 py-18 sm:py-22 bg-white border-y border-slate-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-semibold text-[#1B36F4]">
            {lang === 'ar' ? 'تصفح جودة الشرح قبل الطلب' : 'Inspect Our Teaching Standard First'}
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0D1321] tracking-tight">
            {lang === 'ar'
              ? 'مكتبة الشروحات والحلول النموذجية'
              : 'Explanations & Worked Examples Library'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {lang === 'ar'
              ? 'نماذج فعلية لخطوات الحل، خرائط المراجعة، وتفسير الجداول الإحصائية والأكواد البرمجية موزعة حسب المرحلة والتخصص.'
              : 'Real step-by-step derivations, visual summary sheets, SPSS output guides, and annotated code samples filterable by academic stage and subject.'}
          </p>
        </div>

        {/* Filter Controls */}
        <div className="mt-8 space-y-4">
          {/* Stage Segmented Filter */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={lang === 'ar' ? 'تصفية حسب المرحلة' : 'Filter by academic stage'}>
            {STAGE_OPTIONS.map((opt) => {
              const active = selectedStage === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeStage(opt.id)}
                  aria-pressed={active}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B36F4] ${
                    active
                      ? 'bg-[#0D1321] text-white'
                      : 'bg-[#F6F8FC] text-slate-700 hover:bg-slate-200/70 border border-slate-200'
                  }`}
                >
                  {lang === 'ar' ? opt.ar : opt.en}
                </button>
              );
            })}
          </div>

          {/* Subject Filter Row */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={lang === 'ar' ? 'تصفية حسب المادة' : 'Filter by subject'}>
            {SUBJECT_OPTIONS.map((opt) => {
              const active = selectedSubject === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedSubject(opt.id)}
                  aria-pressed={active}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B36F4] ${
                    active
                      ? 'bg-[#1B36F4] text-white'
                      : 'bg-white text-slate-600 hover:text-[#0D1321] border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {lang === 'ar' ? opt.ar : opt.en}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Grid */}
        {filtered.length === 0 ? (
          <div className="mt-8 bg-[#F6F8FC] border border-slate-200 rounded-2xl p-10 text-center">
            <p className="text-base font-semibold text-[#0D1321]">
              {lang === 'ar'
                ? 'لا توجد نماذج مطابقة لهذا الفلتر حالياً.'
                : 'No worked samples match this stage and subject filter.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onChangeStage('all');
                setSelectedSubject('all');
              }}
              className="mt-4 px-4 py-2 text-sm font-semibold text-white bg-[#1B36F4] hover:bg-[#142BD0] rounded-lg transition-colors"
            >
              {lang === 'ar' ? 'إعادة ضبط الفلاتر' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => {
              const formatMeta = getFormatMeta(item.format);
              const FormatIcon = formatMeta.icon;
              const previewFormula = item.steps?.[0]?.formula;

              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between bg-[#F6F8FC] border border-slate-200/90 hover:border-[#1B36F4]/50 rounded-2xl p-6 transition-all duration-150"
                >
                  <div>
                    {/* Clean unboxed text metadata with separators */}
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-semibold text-[#1B36F4]">
                          {getSubjectLabel(item.subject)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{getStageLabel(item.stage)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{formatMeta.label}</span>
                      </div>
                      <FormatIcon className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-[#0D1321] leading-snug">
                      {lang === 'ar' ? item.titleAr : item.titleEn}
                    </h3>

                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {lang === 'ar' ? item.excerptAr : item.excerptEn}
                    </p>

                    {previewFormula && (
                      <div
                        dir="ltr"
                        className="mt-4 p-3 rounded-xl bg-[#0D1321] text-slate-100 font-mono text-xs leading-relaxed whitespace-pre-wrap break-words"
                      >
                        {previewFormula.split('\n').slice(0, 3).join('\n')}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-slate-500">
                      {lang === 'ar' ? item.durationOrLengthAr : item.durationOrLengthEn}
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveSample(item)}
                      className="px-4 py-2 text-xs sm:text-sm font-bold text-white bg-[#0D1321] hover:bg-[#1B36F4] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B36F4]"
                    >
                      {lang === 'ar' ? 'عرض النموذج الكامل' : 'Inspect Sample'}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Explanation Detail Modal */}
      {activeSample && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="explanation-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D1321]/75 backdrop-blur-sm"
          onClick={() => setActiveSample(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 bg-white border-b border-slate-200">
              <div>
                <p className="text-xs font-medium text-slate-500">
                  <span className="font-semibold text-[#1B36F4]">
                    {getSubjectLabel(activeSample.subject)}
                  </span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>{getStageLabel(activeSample.stage)}</span>
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  <span>
                    {lang === 'ar'
                      ? activeSample.durationOrLengthAr
                      : activeSample.durationOrLengthEn}
                  </span>
                </p>
                <h3
                  id="explanation-modal-title"
                  className="mt-1 text-xl font-extrabold text-[#0D1321] leading-snug"
                >
                  {lang === 'ar' ? activeSample.titleAr : activeSample.titleEn}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveSample(null)}
                aria-label={lang === 'ar' ? 'إغلاق المعاينة' : 'Close preview'}
                className="p-2 rounded-lg text-slate-500 hover:text-[#0D1321] hover:bg-slate-100 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {lang === 'ar' ? activeSample.excerptAr : activeSample.excerptEn}
              </p>

              {/* Optional Embedded Video (YouTube / Drive / MP4) */}
              {activeSample.videoUrl && (() => {
                const resolved = resolveVideoEmbed(activeSample.videoUrl);
                if (resolved.kind === 'youtube' || resolved.kind === 'gdrive') {
                  return (
                    <div className="aspect-video w-full rounded-xl overflow-hidden bg-[#0D1321] border border-slate-200">
                      <iframe
                        src={resolved.embedUrl}
                        title={lang === 'ar' ? activeSample.titleAr : activeSample.titleEn}
                        className="w-full h-full"
                        allow="autoplay; encrypted-media; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  );
                }
                if (resolved.kind === 'mp4') {
                  return (
                    <div
                      className="aspect-video w-full rounded-xl overflow-hidden bg-[#0D1321]"
                      onContextMenu={(e) => e.preventDefault()}
                    >
                      <video
                        src={resolved.src}
                        controls
                        controlsList="nodownload"
                        disablePictureInPicture
                        className="w-full h-full"
                      />
                    </div>
                  );
                }
                return null;
              })()}

              {/* Optional Sample Visual Sheet */}
              {activeSample.imageUrl && !activeSample.videoUrl && (
                <div
                  className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-slate-200 protected-surface"
                  onContextMenu={(e) => e.preventDefault()}
                >
                  <ResilientImage
                    src={activeSample.imageUrl}
                    alt={lang === 'ar' ? activeSample.titleAr : activeSample.titleEn}
                    category="graphics"
                    protectedMedia
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Worked Steps */}
              {activeSample.steps && activeSample.steps.length > 0 && (
                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-[#0D1321]">
                    {lang === 'ar' ? 'خطوات الشرح والحل النموذجي' : 'Step-by-Step Walkthrough'}
                  </h4>
                  {activeSample.steps.map((step, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-[#F6F8FC] border border-slate-200/80 space-y-2"
                    >
                      <p className="text-sm font-bold text-[#0D1321]">
                        {lang === 'ar' ? step.labelAr : step.labelEn}
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {lang === 'ar' ? step.contentAr : step.contentEn}
                      </p>
                      {step.formula && (
                        <pre
                          dir="ltr"
                          className="mt-2 p-3 rounded-lg bg-[#0D1321] text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed"
                        >
                          {step.formula}
                        </pre>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Key Takeaways */}
              {(activeSample.keyTakeawaysAr?.length || activeSample.keyTakeawaysEn?.length) && (
                <div className="p-4 rounded-xl bg-[#1B36F4]/5 border border-[#1B36F4]/20">
                  <p className="text-xs font-bold text-[#1B36F4] mb-2">
                    {lang === 'ar' ? 'ملاحظات الاختبار والمراجعة' : 'Key Exam Takeaways'}
                  </p>
                  <ul className="space-y-1.5 text-sm text-[#0D1321]">
                    {(lang === 'ar'
                      ? activeSample.keyTakeawaysAr ?? []
                      : activeSample.keyTakeawaysEn ?? []
                    ).map((tip, idx) => (
                      <li key={idx}>
                        <span className="text-[#1B36F4] font-bold me-1.5">·</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Modal Footer WhatsApp CTA */}
            <div className="sticky bottom-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 bg-[#F6F8FC] border-t border-slate-200">
              <p className="text-xs text-slate-600">
                {lang === 'ar'
                  ? 'نجهز لك شرحاً مخصصاً بنفس المنهجية والوضوح.'
                  : 'Need a tailored walkthrough in this exact style?'}
              </p>
              <button
                type="button"
                onClick={() => {
                  const title =
                    lang === 'ar' ? activeSample.titleAr : activeSample.titleEn;
                  triggerWhatsApp(buildExplanationInquiryMessage(title, lang));
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-[#0D1321] bg-[#FFB800] hover:bg-[#E5A600] rounded-xl transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'ar'
                    ? 'محتاج شرح أو حل زي ده؟ تواصل واتساب'
                    : 'Need a similar explanation? Chat on WhatsApp'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

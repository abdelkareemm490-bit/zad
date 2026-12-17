import React, { useEffect, useMemo, useState } from 'react';
import { Check, Copy, MessageCircle, Send } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import type { DeliverySpeed, OrderFormState, OrderStage } from '../types/academy';
import {
  buildOrderSummaryMessage,
  buildWhatsAppUrl,
  resolvePrimaryWhatsAppNumber,
  SPEED_LABELS,
  STAGE_LABELS,
} from '../utils/whatsapp';

const ORDER_STAGES: OrderStage[] = [
  'high_school',
  'undergraduate',
  'masters',
  'phd',
  'other',
];

const DELIVERY_SPEEDS: DeliverySpeed[] = ['standard', 'express_48h', 'today'];

const QUICK_TOPICS: { ar: string; en: string }[] = [
  { ar: 'كيمياء عضوية', en: 'Organic Chemistry' },
  { ar: 'تحليل SPSS', en: 'SPSS Data Analysis' },
  { ar: 'بوستر علمي', en: 'Scientific Poster' },
  { ar: 'مشروع SolidWorks', en: 'SolidWorks Project' },
  { ar: 'حل تمارين Python', en: 'Python Exercises' },
  { ar: 'خطة بحث ماجستير', en: "Master's Proposal" },
];

export function OrderBuilderSection() {
  const { lang, store, activeWhatsAppNumbers, triggerWhatsApp } = useAcademy();
  const visibleServices = useMemo(
    () => [...store.services].filter((s) => !s.hidden).sort((a, b) => a.order - b.order),
    [store.services],
  );

  const [form, setForm] = useState<OrderFormState>({
    stage: 'undergraduate',
    serviceId: visibleServices[0]?.id ?? 'science-tutoring',
    subject: '',
    speed: 'standard',
    studentName: '',
    deadline: '',
    notes: '',
    whatsappNumberId: activeWhatsAppNumbers[0]?.id ?? 'primary',
  });

  const [subjectError, setSubjectError] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);

  // Sync selected WhatsApp number if admin adds/edits numbers
  useEffect(() => {
    if (
      activeWhatsAppNumbers.length > 0 &&
      !activeWhatsAppNumbers.some((n) => n.id === form.whatsappNumberId)
    ) {
      setForm((prev) => ({ ...prev, whatsappNumberId: activeWhatsAppNumbers[0].id }));
    }
  }, [activeWhatsAppNumbers, form.whatsappNumberId]);

  const targetWhatsApp = useMemo(
    () => resolvePrimaryWhatsAppNumber(store.siteConfig.whatsappNumbers, form.whatsappNumberId),
    [store.siteConfig.whatsappNumbers, form.whatsappNumberId],
  );

  const previewMessage = useMemo(
    () => buildOrderSummaryMessage(form, store.services, lang),
    [form, store.services, lang],
  );

  const generatedWaUrl = useMemo(() => {
    if (!targetWhatsApp) return '#';
    return buildWhatsAppUrl(targetWhatsApp.number, previewMessage);
  }, [targetWhatsApp, previewMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.subject.trim()) {
      setSubjectError(true);
      return;
    }
    setSubjectError(false);
    triggerWhatsApp(previewMessage, form.whatsappNumberId);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2000);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  return (
    <section id="order" className="scroll-mt-16 py-18 sm:py-22 bg-[#F6F8FC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs sm:text-sm font-semibold text-[#1B36F4]">
            {lang === 'ar' ? 'اطلب خدمتك في أقل من دقيقة' : 'Instant Structured WhatsApp Brief'}
          </p>
          <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0D1321] tracking-tight">
            {lang === 'ar'
              ? 'منشئ طلب الخدمة الذكي عبر واتساب'
              : 'Smart Interactive WhatsApp Order Builder'}
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            {lang === 'ar'
              ? 'حدّد مرحلتك الدراسية، نوع الخدمة، وموضوعك ليتم تجهيز رسالة واضحة ومرتبة تفتح مباشرة في محادثة واتساب مع فريق أكاديمية زاد.'
              : 'Select your stage, service domain, and topic to generate a structured request that opens directly in WhatsApp with our specialists.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Form Column */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6"
          >
            {/* 1. Academic Stage */}
            <div>
              <span className="block text-sm font-bold text-[#0D1321] mb-2.5">
                {lang === 'ar' ? '1. المرحلة الدراسية' : '1. Academic Stage'}
              </span>
              <div className="flex flex-wrap gap-2">
                {ORDER_STAGES.map((stage) => {
                  const active = form.stage === stage;
                  return (
                    <button
                      key={stage}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, stage }))}
                      aria-pressed={active}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#0D1321] text-white'
                          : 'bg-[#F6F8FC] text-slate-700 hover:bg-slate-200/70 border border-slate-200'
                      }`}
                    >
                      {STAGE_LABELS[stage][lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Service Category (All 8 Domains) */}
            <div>
              <span className="block text-sm font-bold text-[#0D1321] mb-2.5">
                {lang === 'ar' ? '2. نوع الخدمة المطلوبة' : '2. Service Category'}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {visibleServices.map((service) => {
                  const active = form.serviceId === service.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, serviceId: service.id }))}
                      aria-pressed={active}
                      className={`px-3.5 py-2.5 text-start text-xs sm:text-sm font-semibold rounded-xl border transition-colors ${
                        active
                          ? 'bg-[#1B36F4] text-white border-[#1B36F4]'
                          : 'bg-[#F6F8FC] text-[#0D1321] border-slate-200 hover:border-[#1B36F4]/50'
                      }`}
                    >
                      {lang === 'ar' ? service.titleAr : service.titleEn}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Subject / Topic + Quick Suggestions */}
            <div>
              <label htmlFor="order-subject" className="block text-sm font-bold text-[#0D1321] mb-2">
                {lang === 'ar' ? '3. المادة أو الموضوع *' : '3. Subject or Topic *'}
              </label>
              <input
                id="order-subject"
                type="text"
                required
                value={form.subject}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, subject: e.target.value }));
                  if (subjectError) setSubjectError(false);
                }}
                placeholder={
                  lang === 'ar'
                    ? 'مثال: كيمياء عضوية، تحليل SPSS، بوستر علمي، مشروع Python...'
                    : 'e.g. Organic Chemistry, SPSS Analysis, Scientific Poster, Python task...'
                }
                className={`w-full px-4 py-3 text-sm bg-[#F6F8FC] border rounded-xl text-[#0D1321] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 transition-colors ${
                  subjectError
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                    : 'border-slate-200 focus:border-[#1B36F4] focus:ring-[#1B36F4]/15'
                }`}
              />
              {subjectError && (
                <p role="alert" className="mt-1.5 text-xs font-semibold text-red-600">
                  {lang === 'ar'
                    ? 'يرجى كتابة اسم المادة أو موضوع الطلب قبل الإرسال.'
                    : 'Please enter the subject or topic before submitting.'}
                </p>
              )}

              <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                <span className="text-xs text-slate-500 me-1">
                  {lang === 'ar' ? 'أمثلة سريعة:' : 'Quick fill:'}
                </span>
                {QUICK_TOPICS.map((topic, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setForm((prev) => ({
                        ...prev,
                        subject: lang === 'ar' ? topic.ar : topic.en,
                      }));
                      setSubjectError(false);
                    }}
                    className="px-2.5 py-1 text-xs font-medium text-slate-600 hover:text-[#1B36F4] bg-slate-100 hover:bg-[#1B36F4]/10 rounded-md transition-colors whitespace-nowrap"
                  >
                    {lang === 'ar' ? topic.ar : topic.en}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Delivery Speed */}
            <div>
              <span className="block text-sm font-bold text-[#0D1321] mb-2.5">
                {lang === 'ar' ? '4. سرعة التسليم المطلوبة' : '4. Delivery Speed'}
              </span>
              <div className="flex flex-wrap gap-2">
                {DELIVERY_SPEEDS.map((speed) => {
                  const active = form.speed === speed;
                  return (
                    <button
                      key={speed}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, speed }))}
                      aria-pressed={active}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#0D1321] text-white'
                          : 'bg-[#F6F8FC] text-slate-700 hover:bg-slate-200/70 border border-slate-200'
                      }`}
                    >
                      {SPEED_LABELS[speed][lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Optional Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="order-student-name"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {lang === 'ar' ? 'الاسم (اختياري)' : 'Your Name (Optional)'}
                </label>
                <input
                  id="order-student-name"
                  type="text"
                  value={form.studentName}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, studentName: e.target.value }))
                  }
                  placeholder={lang === 'ar' ? 'الاسم الأول' : 'First name'}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F6F8FC] border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#1B36F4]"
                />
              </div>

              <div>
                <label
                  htmlFor="order-deadline"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  {lang === 'ar' ? 'تاريخ التسليم المفضل (اختياري)' : 'Target Deadline (Optional)'}
                </label>
                <input
                  id="order-deadline"
                  type="date"
                  value={form.deadline}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, deadline: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F6F8FC] border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#1B36F4]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="order-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
                {lang === 'ar' ? 'ملاحظات أو تفاصيل إضافية (اختياري)' : 'Additional Notes (Optional)'}
              </label>
              <textarea
                id="order-notes"
                rows={3}
                value={form.notes}
                onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                placeholder={
                  lang === 'ar'
                    ? 'عدد الصفحات، لغة المقرر، أو أي تعليمات من الدكتور...'
                    : 'Word count, syllabus guidelines, rubric requirements...'
                }
                className="w-full px-3.5 py-2.5 text-sm bg-[#F6F8FC] border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#1B36F4]"
              />
            </div>

            {/* Automatic Multi-Number Department Selector (shown ONLY when 2+ active numbers exist) */}
            {activeWhatsAppNumbers.length > 1 && (
              <div className="p-4 rounded-xl bg-[#1B36F4]/5 border border-[#1B36F4]/20">
                <span className="block text-sm font-bold text-[#0D1321] mb-2">
                  {lang === 'ar'
                    ? 'اختر قسم / رقم واتساب للتواصل:'
                    : 'Choose WhatsApp Department / Number:'}
                </span>
                <div className="flex flex-wrap gap-2" data-testid="order-whatsapp-selector">
                  {activeWhatsAppNumbers.map((num) => {
                    const active = form.whatsappNumberId === num.id;
                    return (
                      <button
                        key={num.id}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({ ...prev, whatsappNumberId: num.id }))
                        }
                        aria-pressed={active}
                        className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors ${
                          active
                            ? 'bg-[#1B36F4] text-white border-[#1B36F4]'
                            : 'bg-white text-[#0D1321] border-slate-200 hover:border-[#1B36F4]'
                        }`}
                      >
                        {lang === 'ar' ? num.labelAr : num.labelEn}{' '}
                        <span dir="ltr" className="opacity-80 text-xs font-mono ms-1">
                          ({num.display})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm sm:text-base font-extrabold text-[#0D1321] bg-[#FFB800] hover:bg-[#E5A600] rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D1321]"
            >
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {lang === 'ar'
                  ? 'إرسال الطلب عبر واتساب الآن'
                  : 'Send Request via WhatsApp Now'}
              </span>
            </button>
          </form>

          {/* Live Message Summary Column */}
          <aside className="lg:col-span-5 bg-[#0D1321] text-white rounded-2xl p-6 sm:p-8 border border-white/10 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#FFB800]">
                  {lang === 'ar' ? 'معاينة رسالة واتساب الجاهزة' : 'Live WhatsApp Brief Preview'}
                </p>
                {targetWhatsApp && (
                  <p className="mt-1 text-xs text-slate-300">
                    {lang === 'ar' ? targetWhatsApp.labelAr : targetWhatsApp.labelEn} ·{' '}
                    <span dir="ltr" className="font-mono text-white">
                      {targetWhatsApp.display}
                    </span>
                  </p>
                )}
              </div>
              <MessageCircle className="w-5 h-5 text-[#FFB800] shrink-0" aria-hidden="true" />
            </div>

            <div className="p-4 rounded-xl bg-white/8 border border-white/10 text-xs sm:text-sm text-slate-100 whitespace-pre-line leading-relaxed min-h-[190px]">
              {previewMessage}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={generatedWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (!form.subject.trim()) {
                    e.preventDefault();
                    setSubjectError(true);
                  }
                }}
                data-testid="order-whatsapp-direct-link"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0D1321] bg-[#FFB800] hover:bg-[#E5A600] rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{lang === 'ar' ? 'فتح واتساب مباشرة' : 'Open WhatsApp'}</span>
              </a>

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-lg transition-colors whitespace-nowrap"
              >
                {copiedMsg ? (
                  <>
                    <Check className="w-4 h-4 text-[#FFB800]" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'تم النسخ' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'نسخ النص' : 'Copy Text'}</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-white/10">
              {lang === 'ar'
                ? 'بعد فتح المحادثة يمكنك إرفاق ملفات المقرر أو التعليمات مباشرة، وسنرد عليك بالخطة والمدة والتكلفة بشفافية.'
                : 'Once WhatsApp opens, you can attach your syllabus or files directly and receive a clear timeline and transparent quote.'}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

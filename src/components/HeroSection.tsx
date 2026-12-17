import React from 'react';
import { ArrowDownLeft, ArrowDownRight, MessageCircle } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import type { AcademicStage } from '../types/academy';
import { buildGeneralInquiryMessage } from '../utils/whatsapp';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onSelectStageFilter: (stage: AcademicStage) => void;
}

export function HeroSection({ onSelectStageFilter }: HeroSectionProps) {
  const { lang, store, triggerWhatsApp } = useAcademy();

  const stageButtons: { id: AcademicStage; ar: string; en: string }[] = [
    { id: 'high_school', ar: 'ثانوي', en: 'High School' },
    { id: 'undergraduate', ar: 'جامعي', en: 'University' },
    { id: 'postgraduate', ar: 'دراسات عليا', en: 'Postgraduate' },
  ];

  const handleStageJump = (stage: AcademicStage) => {
    onSelectStageFilter(stage);
    const target = document.getElementById('explanations');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0D1321] text-white border-b border-white/10"
    >
      {/* Subtle architectural hero visual layer using /brand/hero_banner_16x9.jpg with graceful fallback */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <ResilientImage
          src={store.siteConfig.heroBannerPath}
          fallbackSrc={store.siteConfig.heroBannerFallback}
          alt={lang === 'ar' ? store.siteConfig.brandNameAr : store.siteConfig.brandNameEn}
          className="w-full h-full object-cover object-center opacity-35"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              lang === 'ar'
                ? 'linear-gradient(90deg, rgba(13,19,33,0.72) 0%, rgba(13,19,33,0.92) 52%, rgba(13,19,33,0.98) 100%)'
                : 'linear-gradient(270deg, rgba(13,19,33,0.72) 0%, rgba(13,19,33,0.92) 52%, rgba(13,19,33,0.98) 100%)',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-22 lg:py-26">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Primary Typographic Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-semibold text-[#FFB800] tracking-wide mb-4">
              {lang === 'ar'
                ? 'أكاديمية زاد للخدمات الطلابية · دعم أكاديمي وتقني وإبداعي شامل'
                : 'Zad Academy for Student Services · All-in-One Academic & Creative Studio'}
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-extrabold leading-[1.2] tracking-tight text-white">
              {lang === 'ar'
                ? 'منصتك الشاملة للتفوق — من الثانوي للدكتوراه'
                : 'Your All-in-One Academic & Creative Platform'}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-2xl text-pretty">
              {lang === 'ar'
                ? 'شروحات تأسيسية في الفيزياء والكيمياء والهندسة والرياضيات، حل التمارين ونماذج الامتحانات، التحليل الإحصائي SPSS، البرمجة وتصميم المواقع، الأبحاث والترجمة، التصميم الجرافيكي وفيديوهات الذكاء الاصطناعي — في منصة واحدة بجودة موثوقة وسرية كاملة.'
                : 'Structured tutoring in Physics, Chemistry, Engineering & Humanities, solved exercises and exam prep, SPSS & Python data analysis, programming, student websites, academic translation & research, visual presentations, and AI educational videos — built for High School, Undergraduate, and Postgraduate excellence.'}
            </p>

            {/* Stage Quick-Filter Buttons */}
            <div className="mt-7">
              <p className="text-xs font-medium text-slate-300 mb-2.5">
                {lang === 'ar'
                  ? 'اختر مرحلتك لتصفح نماذج الشرح والحلول مباشرة:'
                  : 'Jump directly to worked examples for your stage:'}
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {stageButtons.map((stage) => (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => handleStageJump(stage.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-[#1B36F4] border border-white/15 hover:border-[#1B36F4] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800]"
                  >
                    <span>{lang === 'ar' ? stage.ar : stage.en}</span>
                    {lang === 'ar' ? (
                      <ArrowDownLeft className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                    ) : (
                      <ArrowDownRight className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Dual CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => triggerWhatsApp(buildGeneralInquiryMessage(lang))}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-bold text-[#0D1321] bg-[#FFB800] hover:bg-[#E5A600] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>
                  {lang === 'ar' ? 'اطلب خدمتك واتساب الآن' : 'Order via WhatsApp Now'}
                </span>
              </button>

              <a
                href="#explanations"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-sm rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800]"
              >
                <span>
                  {lang === 'ar' ? 'تصفح نماذج الشرح' : 'Browse Worked Samples'}
                </span>
              </a>
            </div>
          </div>

          {/* Right/Left Visual Accent Card (stretches cleanly with hero column) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative h-full min-h-[280px] sm:min-h-[340px] rounded-2xl overflow-hidden border border-white/15 bg-[#141C2F]/80 backdrop-blur-md">
              <ResilientImage
                src={store.siteConfig.heroBannerPath}
                fallbackSrc={store.siteConfig.heroBannerFallback}
                alt={
                  lang === 'ar'
                    ? 'بيئة عمل أكاديمية زاد للخدمات الطلابية'
                    : 'Zad Academy academic and creative workspace'
                }
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D1321]/90 via-[#0D1321]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="text-xs font-medium text-[#FFB800]">
                  {lang === 'ar'
                    ? '8 مسارات متكاملة · ثانوي · جامعي · دراسات عليا'
                    : '8 Balanced Domains · High School · Undergrad · Postgrad'}
                </div>
                <p className="mt-1.5 text-base sm:text-lg font-bold text-white leading-snug">
                  {lang === 'ar'
                    ? 'علوم · هندسة · إحصاء SPSS · برمجة · أبحاث وترجمة · تصميم · فيديو ذكاء اصطناعي'
                    : 'Sciences · Engineering · SPSS · Code & Web · Research & Translation · Design · AI Video'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Proof & Scope Strip below the Hero Split */}
        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">8</p>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              {lang === 'ar'
                ? 'مجالات أكاديمية وتقنية وإبداعية متوازنة'
                : 'Balanced academic, tech & creative domains'}
            </p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">3</p>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              {lang === 'ar'
                ? 'مراحل دراسية: ثانوي، بكالوريوس، وماجستير/دكتوراه'
                : 'Academic tiers: High School, Undergrad & Postgrad'}
            </p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
              <span dir="ltr" className="inline-block">100%</span>
            </p>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              {lang === 'ar'
                ? 'سرية تامة للبيانات والملفات دون مشاركة'
                : 'Strict student confidentiality & privacy protection'}
            </p>
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-[#FFB800] tabular-nums">
              <span dir="ltr" className="inline-block">24–48h</span>
            </p>
            <p className="mt-1 text-xs sm:text-sm text-slate-300">
              {lang === 'ar'
                ? 'خيارات تسليم عاجلة ومتابعة مباشرة عبر واتساب'
                : 'Express turnaround & direct WhatsApp follow-up'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

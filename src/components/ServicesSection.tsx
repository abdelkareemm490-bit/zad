import React, { useMemo, useState } from 'react';
import {
  Atom,
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Code2,
  Cog,
  Film,
  MessageCircle,
  Palette,
  Search,
  X,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import type { ServiceItem } from '../types/academy';
import { filterVisibleServices } from '../utils/filters';
import { buildServiceInquiryMessage } from '../utils/whatsapp';

const ICON_MAP: Record<ServiceItem['iconKey'], React.ComponentType<{ className?: string }>> = {
  atom: Atom,
  cog: Cog,
  clipboard: ClipboardCheck,
  barChart: BarChart3,
  code: Code2,
  bookOpen: BookOpen,
  palette: Palette,
  film: Film,
};

export function ServicesSection() {
  const { lang, store, triggerWhatsApp } = useAcademy();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(
    () => filterVisibleServices(store.services, searchQuery),
    [store.services, searchQuery],
  );

  return (
    <section id="services" className="scroll-mt-16 py-18 sm:py-22 bg-[#F6F8FC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Quick Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#1B36F4]">
              {lang === 'ar' ? 'خدماتنا الشاملة والمتوازنة' : 'All-in-One Service Domains'}
            </p>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0D1321] tracking-tight">
              {lang === 'ar'
                ? 'ثمانية مجالات متكاملة لكل تخصص ومرحلة'
                : 'Eight Balanced Domains for Every Major & Track'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {lang === 'ar'
                ? 'سواء كنت في المسار العلمي أو الأدبي أو الهندسي أو الطبي أو إدارة الأعمال أو الإبداع الرقمي — ستجد القسم المخصص لطلبك مباشرة.'
                : 'Whether you study High School sciences, Humanities, Business, Engineering, Computer Science, Medical tracks, or Creative Media — find your exact desk immediately.'}
            </p>
          </div>

          {/* Quick Search Input */}
          <div className="w-full lg:w-88 shrink-0">
            <label htmlFor="service-search" className="sr-only">
              {lang === 'ar' ? 'ابحث في الخدمات' : 'Search services'}
            </label>
            <div className="relative">
              <Search
                className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                  lang === 'ar' ? 'right-3.5' : 'left-3.5'
                }`}
                aria-hidden="true"
              />
              <input
                id="service-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'ar'
                    ? 'ابحث: فيزياء، SPSS، ترجمة، عروض، Python...'
                    : 'Search: Physics, SPSS, Translation, Slides...'
                }
                className={`w-full py-3 text-sm bg-white border border-slate-200 rounded-xl text-[#0D1321] placeholder:text-slate-400 focus:outline-none focus:border-[#1B36F4] focus:ring-2 focus:ring-[#1B36F4]/15 transition-colors ${
                  lang === 'ar' ? 'pr-10 pl-9' : 'pl-10 pr-9'
                }`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={lang === 'ar' ? 'مسح البحث' : 'Clear search'}
                  className={`absolute top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 ${
                    lang === 'ar' ? 'left-2.5' : 'right-2.5'
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* 8 Equal Interactive Cards Grid */}
        {filteredServices.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center">
            <p className="text-base font-semibold text-[#0D1321]">
              {lang === 'ar'
                ? 'لم نعثر على خدمة مطابقة لبحثك.'
                : 'No matching services found for your search.'}
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-4 px-4 py-2 text-sm font-semibold text-white bg-[#1B36F4] hover:bg-[#142BD0] rounded-lg transition-colors"
            >
              {lang === 'ar' ? 'عرض جميع الخدمات (8)' : 'Show All 8 Services'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredServices.map((service, index) => {
              const Icon = ICON_MAP[service.iconKey] ?? Atom;
              const numLabel = String(index + 1).padStart(2, '0');
              const deliverables =
                lang === 'ar' ? service.deliverablesAr : service.deliverablesEn;

              return (
                <article
                  key={service.id}
                  className="group flex flex-col justify-between bg-white border border-slate-200/90 hover:border-[#1B36F4]/40 rounded-2xl p-6 transition-all duration-150 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[#F6F8FC] border border-slate-200/80 flex items-center justify-center text-[#1B36F4] group-hover:bg-[#1B36F4] group-hover:text-white transition-colors duration-150">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-mono font-semibold text-slate-400 tabular-nums">
                        {numLabel}
                      </span>
                    </div>

                    <p className="text-xs font-medium text-slate-500">
                      {lang === 'ar' ? service.stagesAr : service.stagesEn}
                    </p>

                    <h3 className="mt-1.5 text-lg font-bold text-[#0D1321] leading-snug">
                      {lang === 'ar' ? service.titleAr : service.titleEn}
                    </h3>

                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {lang === 'ar' ? service.summaryAr : service.summaryEn}
                    </p>

                    <ul className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
                      {deliverables.map((line, i) => (
                        <li key={i} className="leading-relaxed">
                          <span className="text-[#1B36F4] font-bold me-1.5">·</span>
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        triggerWhatsApp(buildServiceInquiryMessage(service, lang))
                      }
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0D1321] bg-[#FFB800]/15 hover:bg-[#FFB800] border border-[#FFB800]/40 hover:border-[#FFB800] rounded-xl transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B36F4]"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {lang === 'ar' ? 'اطلب الخدمة عبر واتساب' : 'Request via WhatsApp'}
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

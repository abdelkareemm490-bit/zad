import React, { useState } from 'react';
import { Globe, Menu, MessageCircle, X } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { buildGeneralInquiryMessage } from '../utils/whatsapp';

export function Navbar() {
  const { lang, toggleLang, store, triggerWhatsApp } = useAcademy();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#services', ar: 'الخدمات', en: 'Services' },
    { href: '#explanations', ar: 'مكتبة الشروحات', en: 'Explanations' },
    { href: '#portfolio', ar: 'خزنة الأعمال', en: 'Portfolio' },
    { href: '#videos', ar: 'استوديو الفيديو', en: 'Videos' },
    { href: '#order', ar: 'اطلب خدمتك', en: 'Order Now' },
  ];

  const handleQuickWhatsApp = () => {
    triggerWhatsApp(buildGeneralInquiryMessage(lang));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0D1321]/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="text-lg sm:text-xl font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800] rounded-sm"
        >
          {lang === 'ar' ? store.siteConfig.shortBrandAr : store.siteConfig.shortBrandEn}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'}
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-200"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 text-slate-200 hover:text-white transition-colors duration-150 border-b-2 border-transparent hover:border-[#FFB800] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800] rounded-xs"
            >
              {lang === 'ar' ? link.ar : link.en}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switch + Prominent Amber WhatsApp Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-100 bg-white/10 hover:bg-white/15 border border-white/15 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800]"
          >
            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          <button
            type="button"
            onClick={handleQuickWhatsApp}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-[#0D1321] bg-[#FFB800] hover:bg-[#E5A600] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{lang === 'ar' ? 'تواصل واتساب' : 'WhatsApp Now'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={lang === 'ar' ? 'فتح القائمة' : 'Toggle menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-white bg-white/10 hover:bg-white/15 rounded-lg transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0D1321] px-4 py-4">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-slate-100 hover:bg-white/10 rounded-lg transition-colors"
              >
                {lang === 'ar' ? link.ar : link.en}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                handleQuickWhatsApp();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-[#0D1321] bg-[#FFB800] hover:bg-[#E5A600] rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'ar' ? 'اطلب خدمتك واتساب الآن' : 'Order via WhatsApp'}</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

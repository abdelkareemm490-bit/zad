import React, { useState } from 'react';
import { Check, Copy, Lock, MessageCircle, ShieldCheck } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { buildGeneralInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  const { lang, store, activeWhatsAppNumbers } = useAcademy();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, display: string) => {
    try {
      await navigator.clipboard.writeText(display);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const quickLinks = [
    { href: '#services', ar: 'الخدمات الثمانية', en: 'All 8 Services' },
    { href: '#explanations', ar: 'مكتبة الشروحات', en: 'Explanations Library' },
    { href: '#portfolio', ar: 'خزنة الأعمال', en: 'Portfolio Vault' },
    { href: '#videos', ar: 'استوديو الفيديو', en: 'AI Video Studio' },
    { href: '#order', ar: 'منشئ الطلب الذكي', en: 'WhatsApp Order Builder' },
  ];

  return (
    <footer className="bg-[#0D1321] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand & Confidentiality */}
          <div className="md:col-span-5 space-y-3.5">
            <h2 className="text-xl font-extrabold text-white">
              {lang === 'ar' ? store.siteConfig.brandNameAr : store.siteConfig.brandNameEn}
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              {lang === 'ar'
                ? 'منصة شاملة للدعم الأكاديمي والتقني والإبداعي لطلاب الثانوي والجامعة والدراسات العليا — نجمع بين وضوح الشرح، دقة المنهجية، وجودة الإخراج.'
                : 'An all-in-one academic, technical, and creative platform serving High School, Undergraduate, and Postgraduate students with clarity, rigor, and design precision.'}
            </p>
            <p className="text-xs text-slate-400 flex items-center gap-2 pt-1">
              <ShieldCheck className="w-4 h-4 text-[#FFB800] shrink-0" aria-hidden="true" />
              <span>
                {lang === 'ar'
                  ? 'نلتزم بالسرية التامة لبيانات الطلاب وجودة المراجعة قبل كل تسليم.'
                  : 'Strict student confidentiality and multi-step quality review on every deliverable.'}
              </span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-white mb-4">
              {lang === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-[#FFB800] transition-colors"
                  >
                    {lang === 'ar' ? link.ar : link.en}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Active WhatsApp Numbers */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold text-white mb-4">
              {lang === 'ar' ? 'التواصل المباشر عبر واتساب' : 'Direct WhatsApp Contact'}
            </h3>
            <div className="space-y-3">
              {activeWhatsAppNumbers.map((num) => (
                <div
                  key={num.id}
                  className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-xs font-medium text-slate-300">
                      {lang === 'ar' ? num.labelAr : num.labelEn}
                    </p>
                    <a
                      href={buildWhatsAppUrl(num.number, buildGeneralInquiryMessage(lang))}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-mono font-bold text-white hover:text-[#FFB800] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#FFB800]" aria-hidden="true" />
                      <span>{num.display}</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(num.id, num.display)}
                    aria-label={`${lang === 'ar' ? 'نسخ الرقم' : 'Copy number'} ${num.display}`}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:text-white bg-white/10 hover:bg-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedId === num.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#FFB800]" aria-hidden="true" />
                        <span>{lang === 'ar' ? 'تم النسخ' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{lang === 'ar' ? 'نسخ الرقم' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()}{' '}
            {lang === 'ar'
              ? `${store.siteConfig.brandNameAr}. جميع الحقوق محفوظة.`
              : `${store.siteConfig.brandNameEn}. All rights reserved.`}
          </p>

          {/* Subtle Lock Icon opening the PIN-Protected Management Dashboard */}
          <button
            type="button"
            onClick={onOpenAdmin}
            aria-label={lang === 'ar' ? 'فتح لوحة إدارة المنصة' : 'Open Management Dashboard'}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB800]"
          >
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'ar' ? 'لوحة الإدارة' : 'Admin'}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}

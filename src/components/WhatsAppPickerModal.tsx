import React, { useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

/**
 * Automatically displayed when 2+ active WhatsApp numbers exist in siteConfig
 * and the student triggers a WhatsApp CTA, allowing them to choose which department/number to message.
 */
export function WhatsAppPickerModal() {
  const { lang, activeWhatsAppNumbers, pendingWhatsApp, clearPendingWhatsApp } = useAcademy();

  useEffect(() => {
    if (!pendingWhatsApp) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') clearPendingWhatsApp();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pendingWhatsApp, clearPendingWhatsApp]);

  if (!pendingWhatsApp) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-picker-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D1321]/75 backdrop-blur-sm"
      onClick={clearPendingWhatsApp}
    >
      <div
        className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-b border-slate-200">
          <div>
            <h3 id="wa-picker-title" className="text-lg font-extrabold text-[#0D1321]">
              {lang === 'ar' ? 'اختر رقم واتساب للتواصل' : 'Choose WhatsApp Department'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {lang === 'ar'
                ? 'اضغط على القسم المناسب لفتح المحادثة برسالتك الجاهزة.'
                : 'Select the right desk to open WhatsApp with your pre-filled message.'}
            </p>
          </div>
          <button
            type="button"
            onClick={clearPendingWhatsApp}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
            className="p-2 rounded-lg text-slate-500 hover:text-[#0D1321] hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-3">
          {activeWhatsAppNumbers.map((entry) => (
            <a
              key={entry.id}
              href={buildWhatsAppUrl(entry.number, pendingWhatsApp.message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={clearPendingWhatsApp}
              className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#F6F8FC] hover:bg-[#FFB800]/15 border border-slate-200 hover:border-[#FFB800] transition-colors"
            >
              <div>
                <p className="text-sm font-bold text-[#0D1321]">
                  {lang === 'ar' ? entry.labelAr : entry.labelEn}
                </p>
                <p dir="ltr" className="text-xs font-mono text-slate-500 mt-0.5">
                  {entry.display}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-[#0D1321] bg-[#FFB800] rounded-lg whitespace-nowrap shrink-0">
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                {lang === 'ar' ? 'مراسلة' : 'Chat'}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Check, Copy, MessageCircle } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { buildGeneralInquiryMessage } from '../utils/whatsapp';

export function FloatingWhatsApp() {
  const { lang, activeWhatsAppNumbers, triggerWhatsApp } = useAcademy();
  const [copied, setCopied] = useState(false);

  const primary = activeWhatsAppNumbers[0];
  if (!primary) return null;

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(primary.display);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div
      className={`fixed bottom-4 z-30 flex items-center gap-2 ${
        lang === 'ar' ? 'left-4' : 'right-4'
      }`}
    >
      <button
        type="button"
        onClick={handleCopyNumber}
        aria-label={lang === 'ar' ? 'نسخ رقم واتساب' : 'Copy WhatsApp number'}
        className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-white bg-[#0D1321]/95 hover:bg-[#141C2F] border border-white/15 rounded-full shadow-lg transition-colors whitespace-nowrap"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-[#FFB800]" aria-hidden="true" />
            <span>{lang === 'ar' ? 'تم النسخ' : 'Copied'}</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5 text-[#FFB800]" aria-hidden="true" />
            <span>{lang === 'ar' ? 'نسخ الرقم' : 'Copy Number'}</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={() => triggerWhatsApp(buildGeneralInquiryMessage(lang))}
        aria-label={lang === 'ar' ? 'تواصل عبر واتساب الآن' : 'Chat on WhatsApp now'}
        className="inline-flex items-center justify-center gap-2 w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 text-xs sm:text-sm font-extrabold text-[#0D1321] bg-[#FFB800] hover:bg-[#E5A600] rounded-full shadow-xl transition-transform duration-150 hover:scale-[1.03] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D1321]"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{lang === 'ar' ? 'واتساب زاد' : 'WhatsApp'}</span>
      </button>
    </div>
  );
}

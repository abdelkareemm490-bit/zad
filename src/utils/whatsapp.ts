import type {
  DeliverySpeed,
  Language,
  OrderFormState,
  OrderStage,
  ServiceItem,
  WhatsAppNumber,
} from '../types/academy';

export function sanitizePhoneDigits(raw: string): string {
  return raw.replace(/[^\d]/g, '');
}

export function getActiveWhatsAppNumbers(numbers: WhatsAppNumber[]): WhatsAppNumber[] {
  return numbers.filter((n) => n.active && sanitizePhoneDigits(n.number).length >= 7);
}

export function resolvePrimaryWhatsAppNumber(
  numbers: WhatsAppNumber[],
  preferredId?: string,
): WhatsAppNumber | null {
  const active = getActiveWhatsAppNumbers(numbers);
  if (active.length === 0) return null;
  if (preferredId) {
    const matched = active.find((n) => n.id === preferredId);
    if (matched) return matched;
  }
  return active[0];
}

export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const digits = sanitizePhoneDigits(phoneNumber);
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${digits}?text=${encoded}`;
}

export const STAGE_LABELS: Record<OrderStage, { ar: string; en: string }> = {
  high_school: { ar: 'ثانوي', en: 'High School' },
  undergraduate: { ar: 'جامعي (بكالوريوس)', en: 'Undergraduate' },
  postgraduate: { ar: 'دراسات عليا', en: 'Postgraduate' },
  masters: { ar: 'ماجستير', en: "Master's" },
  phd: { ar: 'دكتوراه', en: 'PhD' },
  other: { ar: 'أخرى / مبدعون', en: 'Other / Creators' },
};

export const SPEED_LABELS: Record<DeliverySpeed, { ar: string; en: string }> = {
  standard: { ar: 'عادي', en: 'Standard' },
  express_48h: { ar: 'مستعجل خلال 48 ساعة', en: 'Express (Within 48 Hours)' },
  today: { ar: 'اليوم (عاجل)', en: 'Today (Urgent)' },
};

export function buildServiceInquiryMessage(
  service: ServiceItem,
  lang: Language,
): string {
  if (lang === 'ar') {
    return `السلام عليكم أكاديمية زاد، أرغب في الاستفسار وطلب خدمة: "${service.titleAr}".\nالمرحلة الدراسية / التفاصيل: `;
  }
  return `Hello Zad Academy, I would like to request the service: "${service.titleEn}".\nAcademic Stage / Details: `;
}

export function buildExplanationInquiryMessage(
  sampleTitle: string,
  lang: Language,
): string {
  if (lang === 'ar') {
    return `السلام عليكم أكاديمية زاد، شاهدت نموذج الشرح: "${sampleTitle}" وأحتاج شرح أو حل مشابه.`;
  }
  return `Hello Zad Academy, I saw the worked sample "${sampleTitle}" and need a similar explanation or solution.`;
}

export function buildGeneralInquiryMessage(lang: Language): string {
  if (lang === 'ar') {
    return 'السلام عليكم أكاديمية زاد للخدمات الطلابية، أرغب في طلب خدمة أكاديمية / إبداعية.';
  }
  return 'Hello Zad Academy for Student Services, I would like to inquire about an academic or creative service.';
}

export function buildOrderSummaryMessage(
  form: OrderFormState,
  services: ServiceItem[],
  lang: Language,
): string {
  const service = services.find((s) => s.id === form.serviceId);
  const stageLabel = STAGE_LABELS[form.stage]?.[lang] ?? form.stage;
  const speedLabel = SPEED_LABELS[form.speed]?.[lang] ?? form.speed;

  if (lang === 'ar') {
    const lines = [
      'السلام عليكم أكاديمية زاد للخدمات الطلابية،',
      'أرغب في تقديم طلب خدمة جديد بالتفاصيل التالية:',
      `• المرحلة الدراسية: ${stageLabel}`,
      `• نوع الخدمة: ${service ? service.titleAr : form.serviceId}`,
      `• المادة / الموضوع: ${form.subject.trim() || 'غير محدد'}`,
      `• سرعة التسليم: ${speedLabel}`,
    ];
    if (form.studentName.trim()) {
      lines.push(`• الاسم: ${form.studentName.trim()}`);
    }
    if (form.deadline.trim()) {
      lines.push(`• موعد التسليم المطلوب: ${form.deadline.trim()}`);
    }
    if (form.notes.trim()) {
      lines.push(`• ملاحظات إضافية: ${form.notes.trim()}`);
    }
    return lines.join('\n');
  }

  const lines = [
    'Hello Zad Academy for Student Services,',
    'I would like to submit a new service request with the following details:',
    `• Academic Stage: ${stageLabel}`,
    `• Service Category: ${service ? service.titleEn : form.serviceId}`,
    `• Subject / Topic: ${form.subject.trim() || 'Not specified'}`,
    `• Delivery Speed: ${speedLabel}`,
  ];
  if (form.studentName.trim()) {
    lines.push(`• Name: ${form.studentName.trim()}`);
  }
  if (form.deadline.trim()) {
    lines.push(`• Target Deadline: ${form.deadline.trim()}`);
  }
  if (form.notes.trim()) {
    lines.push(`• Notes: ${form.notes.trim()}`);
  }
  return lines.join('\n');
}

import type { SiteConfig } from '../types/academy';

/**
 * Centralized Site Configuration for Zad Academy for Student Services.
 *
 * Expandable WhatsApp Architecture:
 * - Starts with ONE active number so every CTA and the Order Builder open it directly.
 * - Whenever a 2nd+ active number is added here or via the Management Dashboard (/admin),
 *   the platform automatically shows a department/number selector across CTAs and the Order Builder.
 *
 * Admin Access Note:
 * - `adminDemoPin` ("2026") is client-side demo access for managing local/exported content.
 */
export const initialSiteConfig: SiteConfig = {
  brandNameAr: 'أكاديمية زاد للخدمات الطلابية',
  brandNameEn: 'Zad Academy for Student Services',
  shortBrandAr: 'أكاديمية زاد',
  shortBrandEn: 'Zad Academy',
  heroBannerPath: '/brand/hero_banner_16x9.jpg',
  heroBannerFallback: '/src/assets/images/zad_hero_studio_1797522126496.jpg',
  whatsappNumbers: [
    {
      id: 'primary',
      labelAr: 'خدمة الطلاب والطلبات',
      labelEn: 'Orders & Support',
      number: '971506912809',
      display: '+971 50 691 2809',
      active: true,
    },
  ],
  googleSheetCsvUrl: '',
  adminDemoPin: '2026',
};

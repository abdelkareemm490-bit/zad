export type Language = 'ar' | 'en';

export type AcademicStage = 'high_school' | 'undergraduate' | 'postgraduate';

export type OrderStage = AcademicStage | 'masters' | 'phd' | 'other';

export type ExplanationSubject =
  | 'physics'
  | 'chemistry'
  | 'engineering'
  | 'math'
  | 'statistics'
  | 'programming'
  | 'translation'
  | 'research'
  | 'design';

export type ExplanationFormat = 'worked_solution' | 'summary_sheet' | 'video';

export type PortfolioCategory =
  | 'research'
  | 'engineering'
  | 'websites'
  | 'graphics'
  | 'ai_media';

export type DeliverySpeed = 'standard' | 'express_48h' | 'today';

export interface WhatsAppNumber {
  id: string;
  labelAr: string;
  labelEn: string;
  number: string;
  display: string;
  active: boolean;
}

export interface SiteConfig {
  brandNameAr: string;
  brandNameEn: string;
  shortBrandAr: string;
  shortBrandEn: string;
  heroBannerPath: string;
  heroBannerFallback: string;
  whatsappNumbers: WhatsAppNumber[];
  googleSheetCsvUrl: string;
  /**
   * Client-side demo PIN for the built-in Management Dashboard (/admin or footer lock icon).
   * Note: This is client-side demo protection stored in browser state/localStorage, not server authentication.
   */
  adminDemoPin: string;
}

export interface ServiceItem {
  id: string;
  order: number;
  hidden?: boolean;
  iconKey:
    | 'atom'
    | 'cog'
    | 'clipboard'
    | 'barChart'
    | 'code'
    | 'bookOpen'
    | 'palette'
    | 'film';
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  deliverablesAr: string[];
  deliverablesEn: string[];
  stagesAr: string;
  stagesEn: string;
  keywords: string[];
}

export interface WorkedStep {
  labelAr: string;
  labelEn: string;
  contentAr: string;
  contentEn: string;
  formula?: string;
}

export interface ExplanationItem {
  id: string;
  stage: AcademicStage;
  subject: ExplanationSubject;
  format: ExplanationFormat;
  titleAr: string;
  titleEn: string;
  excerptAr: string;
  excerptEn: string;
  durationOrLengthAr: string;
  durationOrLengthEn: string;
  imageUrl?: string;
  videoUrl?: string;
  steps?: WorkedStep[];
  keyTakeawaysAr?: string[];
  keyTakeawaysEn?: string[];
}

export interface PortfolioPage {
  imageUrl: string;
  captionAr: string;
  captionEn: string;
  fallbackImage?: string;
}

export interface PortfolioItem {
  id: string;
  category: PortfolioCategory;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  stageLabelAr: string;
  stageLabelEn: string;
  toolsAr: string;
  toolsEn: string;
  pages: PortfolioPage[];
}

export interface VideoItem {
  id: string;
  titleAr: string;
  titleEn: string;
  categoryAr: string;
  categoryEn: string;
  duration: string;
  descriptionAr: string;
  descriptionEn: string;
  posterUrl: string;
  posterFallback: string;
  videoUrl: string;
}

export interface OrderFormState {
  stage: OrderStage;
  serviceId: string;
  subject: string;
  speed: DeliverySpeed;
  studentName: string;
  deadline: string;
  notes: string;
  whatsappNumberId: string;
}

export interface AcademyStoreData {
  siteConfig: SiteConfig;
  services: ServiceItem[];
  explanations: ExplanationItem[];
  portfolio: PortfolioItem[];
  videos: VideoItem[];
}

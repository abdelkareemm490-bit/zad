import type {
  AcademicStage,
  AcademyStoreData,
  ExplanationFormat,
  ExplanationItem,
  ExplanationSubject,
  PortfolioCategory,
  PortfolioItem,
  VideoItem,
} from '../types/academy';
import { isSafeAssetUrl } from './mediaEmbed';

/**
 * RFC-4180 compliant CSV parser handling quoted fields, escaped quotes, and CRLF/LF newlines.
 */
export function parseCsv(text: string): Record<string, string>[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field.trim());
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = '';
      i++;
    } else if (ch === '\n') {
      row.push(field.trim());
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    if (row.some((cell) => cell.length > 0)) rows.push(row);
  }

  if (rows.length < 2) return [];

  const headers = rows[0].map((h) => h.replace(/^\uFEFF/, '').trim().toLowerCase());
  return rows.slice(1).map((values) => {
    const obj: Record<string, string> = {};
    headers.forEach((header, idx) => {
      obj[header] = values[idx] ?? '';
    });
    return obj;
  });
}

const VALID_STAGES: AcademicStage[] = ['high_school', 'undergraduate', 'postgraduate'];
const VALID_SUBJECTS: ExplanationSubject[] = [
  'physics',
  'chemistry',
  'engineering',
  'math',
  'statistics',
  'programming',
  'translation',
  'research',
  'design',
];
const VALID_FORMATS: ExplanationFormat[] = ['worked_solution', 'summary_sheet', 'video'];
const VALID_PORTFOLIO_CATS: PortfolioCategory[] = [
  'research',
  'engineering',
  'websites',
  'graphics',
  'ai_media',
];

export interface CsvSyncResult {
  addedExplanations: ExplanationItem[];
  addedPortfolio: PortfolioItem[];
  addedVideos: VideoItem[];
}

/**
 * Converts parsed Google Sheet CSV rows into Explanations, Portfolio, and Video items.
 * Expected optional column `type`: "explanation" | "portfolio" | "video" (defaults to "explanation").
 */
export function mapCsvRowsToItems(rows: Record<string, string>[]): CsvSyncResult {
  const addedExplanations: ExplanationItem[] = [];
  const addedPortfolio: PortfolioItem[] = [];
  const addedVideos: VideoItem[] = [];

  rows.forEach((row, index) => {
    const type = (row.type || 'explanation').toLowerCase();
    const titleAr = row.titlear || row.title_ar || row.title || '';
    const titleEn = row.titleen || row.title_en || titleAr;
    if (!titleAr && !titleEn) return;

    const uid = row.id || `csv-${type}-${Date.now()}-${index}`;

    if (type === 'portfolio') {
      const catCandidate = (row.category || 'research').toLowerCase() as PortfolioCategory;
      const category = VALID_PORTFOLIO_CATS.includes(catCandidate) ? catCandidate : 'research';
      const imageUrl = isSafeAssetUrl(row.imageurl || row.image_url)
        ? (row.imageurl || row.image_url)
        : '/portfolio/research/01_postgraduate_proposal.jpg';

      addedPortfolio.push({
        id: uid,
        category,
        titleAr,
        titleEn,
        subtitleAr: row.subtitlear || row.subtitle_ar || row.description || '',
        subtitleEn: row.subtitleen || row.subtitle_en || row.description || '',
        stageLabelAr: row.stagear || row.stage_ar || 'عمل طلابي',
        stageLabelEn: row.stageen || row.stage_en || 'Student Deliverable',
        toolsAr: row.toolsar || row.tools || 'Zad Academy',
        toolsEn: row.toolsen || row.tools || 'Zad Academy',
        pages: [
          {
            imageUrl,
            captionAr: titleAr,
            captionEn: titleEn,
          },
        ],
      });
      return;
    }

    if (type === 'video') {
      const posterUrl = isSafeAssetUrl(row.posterurl || row.imageurl || row.image_url)
        ? (row.posterurl || row.imageurl || row.image_url)
        : '/portfolio/ai_media/27_ai_video_scene_1.jpg';
      addedVideos.push({
        id: uid,
        titleAr,
        titleEn,
        categoryAr: row.categoryar || 'فيديو تعليمي',
        categoryEn: row.categoryen || 'Educational Video',
        duration: row.duration || '01:30',
        descriptionAr: row.descriptionar || row.description || '',
        descriptionEn: row.descriptionen || row.description || '',
        posterUrl,
        posterFallback: '/src/assets/images/zad_ai_cinema_science_1797522125927.jpg',
        videoUrl: row.videourl || row.video_url || '',
      });
      return;
    }

    const stageCandidate = (row.stage || 'undergraduate').toLowerCase() as AcademicStage;
    const stage = VALID_STAGES.includes(stageCandidate) ? stageCandidate : 'undergraduate';
    const subjectCandidate = (row.subject || 'physics').toLowerCase() as ExplanationSubject;
    const subject = VALID_SUBJECTS.includes(subjectCandidate) ? subjectCandidate : 'physics';
    const formatCandidate = (row.format || 'worked_solution').toLowerCase() as ExplanationFormat;
    const format = VALID_FORMATS.includes(formatCandidate) ? formatCandidate : 'worked_solution';

    addedExplanations.push({
      id: uid,
      stage,
      subject,
      format,
      titleAr,
      titleEn,
      excerptAr: row.excerptar || row.excerpt_ar || row.snippet || '',
      excerptEn: row.excerpten || row.excerpt_en || row.snippet || '',
      durationOrLengthAr: row.durationar || 'نموذج مضاف',
      durationOrLengthEn: row.durationen || 'Synced Sample',
      imageUrl: isSafeAssetUrl(row.imageurl || row.image_url)
        ? (row.imageurl || row.image_url)
        : undefined,
      videoUrl: row.videourl || row.video_url || undefined,
      steps: row.snippet
        ? [
            {
              labelAr: 'ملخص الخطوات',
              labelEn: 'Step-by-Step Summary',
              contentAr: row.snippet,
              contentEn: row.snippet,
            },
          ]
        : undefined,
    });
  });

  return { addedExplanations, addedPortfolio, addedVideos };
}

export function validateImportedStoreJson(raw: string): AcademyStoreData | null {
  try {
    const parsed = JSON.parse(raw) as Partial<AcademyStoreData>;
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      !parsed.siteConfig ||
      !Array.isArray(parsed.services) ||
      !Array.isArray(parsed.explanations) ||
      !Array.isArray(parsed.portfolio) ||
      !Array.isArray(parsed.videos)
    ) {
      return null;
    }
    if (!Array.isArray(parsed.siteConfig.whatsappNumbers)) {
      return null;
    }
    return parsed as AcademyStoreData;
  } catch {
    return null;
  }
}

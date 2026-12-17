import type {
  AcademicStage,
  ExplanationItem,
  ExplanationSubject,
  PortfolioCategory,
  PortfolioItem,
  ServiceItem,
} from '../types/academy';

export function filterVisibleServices(
  services: ServiceItem[],
  query: string,
): ServiceItem[] {
  const ordered = [...services]
    .filter((s) => !s.hidden)
    .sort((a, b) => a.order - b.order);

  const normalized = query.trim().toLowerCase();
  if (!normalized) return ordered;

  return ordered.filter((service) => {
    const haystack = [
      service.titleAr,
      service.titleEn,
      service.summaryAr,
      service.summaryEn,
      ...service.deliverablesAr,
      ...service.deliverablesEn,
      ...service.keywords,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function filterExplanations(
  explanations: ExplanationItem[],
  stage: AcademicStage | 'all',
  subject: ExplanationSubject | 'all',
  query = '',
): ExplanationItem[] {
  const normalized = query.trim().toLowerCase();
  return explanations.filter((item) => {
    if (stage !== 'all' && item.stage !== stage) return false;
    if (subject !== 'all' && item.subject !== subject) return false;
    if (!normalized) return true;
    const haystack = [
      item.titleAr,
      item.titleEn,
      item.excerptAr,
      item.excerptEn,
      item.subject,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function filterPortfolio(
  items: PortfolioItem[],
  category: PortfolioCategory | 'all',
): PortfolioItem[] {
  if (category === 'all') return items;
  return items.filter((item) => item.category === category);
}

export function reorderServicesList(
  services: ServiceItem[],
  id: string,
  direction: 'up' | 'down',
): ServiceItem[] {
  const sorted = [...services].sort((a, b) => a.order - b.order);
  const idx = sorted.findIndex((s) => s.id === id);
  if (idx === -1) return sorted;

  const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
  if (swapIdx < 0 || swapIdx >= sorted.length) return sorted;

  const next = [...sorted];
  const temp = next[idx];
  next[idx] = next[swapIdx];
  next[swapIdx] = temp;

  return next.map((item, i) => ({ ...item, order: i + 1 }));
}

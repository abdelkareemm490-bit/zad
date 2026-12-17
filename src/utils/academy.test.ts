import test from 'node:test';
import assert from 'node:assert/strict';
import { initialSiteConfig } from '../data/siteConfig';
import { initialServicesData } from '../data/servicesData';
import { initialExplanationsData } from '../data/explanationsData';
import { initialPortfolioData } from '../data/portfolioData';
import {
  buildOrderSummaryMessage,
  buildWhatsAppUrl,
  getActiveWhatsAppNumbers,
  resolvePrimaryWhatsAppNumber,
} from './whatsapp';
import { resolveVideoEmbed } from './mediaEmbed';
import { filterExplanations, filterPortfolio, filterVisibleServices, reorderServicesList } from './filters';
import { mapCsvRowsToItems, parseCsv, validateImportedStoreJson } from './csvSync';

test('WhatsApp routing resolves single active number and supports adding a second active number', () => {
  const initialActive = getActiveWhatsAppNumbers(initialSiteConfig.whatsappNumbers);
  assert.equal(initialActive.length, 1);
  assert.equal(initialActive[0].number, '971506912809');

  const multiNumbers = [
    ...initialSiteConfig.whatsappNumbers,
    {
      id: 'eng-dept',
      labelAr: 'قسم الهندسة والبرمجة',
      labelEn: 'Engineering & Tech Desk',
      number: '971501112233',
      display: '+971 50 111 2233',
      active: true,
    },
    {
      id: 'inactive-num',
      labelAr: 'رقم متوقف',
      labelEn: 'Inactive',
      number: '971509999999',
      display: '+971 50 999 9999',
      active: false,
    },
  ];

  const activeList = getActiveWhatsAppNumbers(multiNumbers);
  assert.equal(activeList.length, 2);
  assert.equal(resolvePrimaryWhatsAppNumber(multiNumbers, 'eng-dept')?.number, '971501112233');
  assert.equal(resolvePrimaryWhatsAppNumber(multiNumbers, 'inactive-num')?.number, '971506912809');
});

test('Order summary builder produces clean bilingual WhatsApp URLs', () => {
  const arMsg = buildOrderSummaryMessage(
    {
      stage: 'undergraduate',
      serviceId: 'statistics-data',
      subject: 'تحليل SPSS لاستبيان تخرج',
      speed: 'express_48h',
      studentName: 'أحمد',
      deadline: '2026-12-25',
      notes: 'عدد العينة 180 طالب',
      whatsappNumberId: 'primary',
    },
    initialServicesData,
    'ar',
  );
  assert.match(arMsg, /الإحصاء وتحليل البيانات/);
  assert.match(arMsg, /مستعجل خلال 48 ساعة/);
  assert.match(arMsg, /تحليل SPSS/);

  const url = buildWhatsAppUrl('+971 50 691 2809', arMsg);
  assert.ok(url.startsWith('https://wa.me/971506912809?text='));
  assert.ok(url.includes(encodeURIComponent('أحمد')));
});

test('Media embed parser normalizes YouTube, Google Drive, MP4 and blocks unsafe schemes', () => {
  const yt = resolveVideoEmbed('https://youtu.be/dQw4w9WgXcQ');
  assert.equal(yt.kind, 'youtube');
  if (yt.kind === 'youtube') {
    assert.ok(yt.embedUrl.includes('youtube-nocookie.com/embed/dQw4w9WgXcQ'));
  }

  const gdrive = resolveVideoEmbed('https://drive.google.com/file/d/1aBcDeFgHiJkLmNoP/view?usp=sharing');
  assert.equal(gdrive.kind, 'gdrive');
  if (gdrive.kind === 'gdrive') {
    assert.equal(gdrive.embedUrl, 'https://drive.google.com/file/d/1aBcDeFgHiJkLmNoP/preview');
  }

  const mp4 = resolveVideoEmbed('/videos/demo.mp4');
  assert.equal(mp4.kind, 'mp4');

  const xss = resolveVideoEmbed('javascript:alert(1)');
  assert.equal(xss.kind, 'none');
});

test('Services, Explanations, and Portfolio filters & reordering work accurately', () => {
  assert.equal(filterVisibleServices(initialServicesData, '').length, 8);
  assert.equal(filterVisibleServices(initialServicesData, 'SPSS').length, 1);

  const reordered = reorderServicesList(initialServicesData, 'engineering-projects', 'up');
  assert.equal(reordered[0].id, 'engineering-projects');
  assert.equal(reordered[0].order, 1);

  const hsExplanations = filterExplanations(initialExplanationsData, 'high_school', 'all');
  assert.ok(hsExplanations.length >= 3);
  assert.ok(hsExplanations.every((item) => item.stage === 'high_school'));

  const engPortfolio = filterPortfolio(initialPortfolioData, 'engineering');
  assert.equal(engPortfolio.length, 5);
  const carousel = initialPortfolioData.find((p) => p.id === 'port-awareness-carousel');
  assert.equal(carousel?.pages.length, 5);
});

test('CSV sync parser handles quoted fields and maps rows into store collections', () => {
  const csv = [
    'type,titleAr,titleEn,stage,subject,format,snippet',
    'explanation,"قانون أوم والدوائر الكهربائية","Ohm Law & Circuits",high_school,physics,worked_solution,"V = I × R, step by step"',
    'portfolio,"بوستر طبي","Medical Poster",,,graphics,',
  ].join('\n');

  const rows = parseCsv(csv);
  assert.equal(rows.length, 2);
  assert.equal(rows[0].titlear, 'قانون أوم والدوائر الكهربائية');

  const mapped = mapCsvRowsToItems(rows);
  assert.equal(mapped.addedExplanations.length, 1);
  assert.equal(mapped.addedExplanations[0].subject, 'physics');
  assert.equal(mapped.addedPortfolio.length, 1);

  assert.equal(validateImportedStoreJson('{invalid json'), null);
});

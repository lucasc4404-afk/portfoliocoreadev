/**
 * Utilitários seguros para leitura dos JSONs editáveis em public/dados/
 * e montagem de URLs públicas com import.meta.env.BASE_URL.
 */

export function buildPublicUrl(path = '') {
  if (!path || typeof path !== 'string') return '';
  const trimmed = path.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = trimmed.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}

export function hasValue(value) {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return true;
}

export async function fetchJsonSafe(relativePath, fallbackData) {
  try {
    const response = await fetch(buildPublicUrl(relativePath), {
      cache: 'no-store',
    });
    if (!response.ok) {
      return { data: fallbackData, error: true };
    }
    const parsed = await response.json();
    return { data: parsed, error: false };
  } catch {
    return { data: fallbackData, error: true };
  }
}

function parseSortableTimestamp(value) {
  if (!value || typeof value !== 'string') return 0;
  const raw = value.trim();
  if (!raw) return 0;

  // YYYY-MM-DD ou YYYY-MM
  const isoMatch = raw.match(/^(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?/);
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const month = isoMatch[2] ? Number(isoMatch[2]) - 1 : 0;
    const day = isoMatch[3] ? Number(isoMatch[3]) : 1;
    return Date.UTC(year, month, day);
  }

  // DD/MM/YYYY ou MM/YYYY
  const brFull = raw.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (brFull) {
    return Date.UTC(Number(brFull[3]), Number(brFull[2]) - 1, Number(brFull[1]));
  }

  const brMonthYear = raw.match(/^(\d{1,2})\/(\d{4})$/);
  if (brMonthYear) {
    return Date.UTC(Number(brMonthYear[2]), Number(brMonthYear[1]) - 1, 1);
  }

  const fallback = Date.parse(raw);
  return Number.isNaN(fallback) ? 0 : fallback;
}

export function sortByDateDesc(items = [], dateField = 'data') {
  if (!Array.isArray(items)) return [];
  return [...items].sort((a, b) => {
    const timeA = parseSortableTimestamp(a?.[dateField]);
    const timeB = parseSortableTimestamp(b?.[dateField]);
    return timeB - timeA;
  });
}

const MONTHS_PT = [
  'jan',
  'fev',
  'mar',
  'abr',
  'mai',
  'jun',
  'jul',
  'ago',
  'set',
  'out',
  'nov',
  'dez',
];

export function formatDatePtBr(value) {
  if (!value || typeof value !== 'string') return '';
  const raw = value.trim();
  if (!raw) return '';

  const ymd = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (ymd) {
    return `${ymd[3]}/${ymd[2]}/${ymd[1]}`;
  }

  const ym = raw.match(/^(\d{4})-(\d{2})$/);
  if (ym) {
    const monthIdx = Number(ym[2]) - 1;
    const monthName = MONTHS_PT[monthIdx] || ym[2];
    return `${monthName}/${ym[1]}`;
  }

  return raw;
}

export function isPdfFile(path = '') {
  return /\.pdf(\?.*)?$/i.test(path.trim());
}

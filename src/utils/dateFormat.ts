const TR_MONTHS = [
  'Ocak',
  'Şubat',
  'Mart',
  'Nisan',
  'Mayıs',
  'Haziran',
  'Temmuz',
  'Ağustos',
  'Eylül',
  'Ekim',
  'Kasım',
  'Aralık',
] as const;

/**
 * ISO (`YYYY-MM-DD`) veya `DD.MM.YYYY` biçimindeki tarih metnini Türkçe ay isimli
 * okunur biçime (`27 Temmuz 2026`) dönüştürür.
 */
export function formatTurkishDate(value?: string): string {
  if (!value) return '';
  const trimmed = value.trim();

  const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) {
    const [, year, monthStr, dayStr] = isoMatch;
    const monthName = TR_MONTHS[Number(monthStr) - 1];
    if (monthName) {
      return `${Number(dayStr)} ${monthName} ${year}`;
    }
  }

  const trMatch = trimmed.match(/^(\d{1,2})[./](\d{1,2})[./](\d{4})$/);
  if (trMatch) {
    const [, dayStr, monthStr, year] = trMatch;
    const monthName = TR_MONTHS[Number(monthStr) - 1];
    if (monthName) {
      return `${Number(dayStr)} ${monthName} ${year}`;
    }
  }

  return trimmed;
}

export function formatTurkishDateRange(startDate?: string, endDate?: string): string {
  const startFormatted = formatTurkishDate(startDate);
  const endFormatted = formatTurkishDate(endDate);
  if (startFormatted && endFormatted && startFormatted !== endFormatted) {
    return `${startFormatted} — ${endFormatted}`;
  }
  return startFormatted || endFormatted;
}

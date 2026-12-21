import type { AppLanguage } from '@/i18n';

const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;
const BANGLA_TO_ASCII: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

export function localizeDigits(input: string, language: AppLanguage): string {
  if (language !== 'bn') {
    return input;
  }

  return input.replace(/\d/g, (digit) => {
    const index = Number(digit);
    return BANGLA_DIGITS[index] ?? digit;
  });
}

export function formatNumber(value: number, language: AppLanguage): string {
  return localizeDigits(String(value), language);
}

export function parseLocalizedInteger(raw: string): number {
  const ascii = raw.replace(/[০-৯]/g, (digit) => BANGLA_TO_ASCII[digit] ?? digit);
  return Number(ascii);
}

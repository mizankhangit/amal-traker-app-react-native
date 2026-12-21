import type { AppLanguage } from '@/i18n';

const BANGLA_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;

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

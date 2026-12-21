const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

/**
 * Formats a Date into a device-local YYYY-MM-DD key.
 * Never use toISOString().slice(0, 10), which shifts dates around midnight in UTC+6.
 */
export function formatLocalDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = padTwo(date.getMonth() + 1);
  const day = padTwo(date.getDate());
  return `${year}-${month}-${day}`;
}

export function getTodayDateKey(): string {
  return formatLocalDateKey(new Date());
}

export function isValidLocalDateKey(value: string): boolean {
  if (!DATE_KEY_PATTERN.test(value)) {
    return false;
  }

  const [yearStr, monthStr, dayStr] = value.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  const parsed = new Date(year, month - 1, day, 12, 0, 0, 0);

  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
  );
}

export function parseLocalDateKey(dateKey: string): Date {
  const [yearStr, monthStr, dayStr] = dateKey.split('-');
  return new Date(Number(yearStr), Number(monthStr) - 1, Number(dayStr), 12, 0, 0, 0);
}

export function shiftDateKey(dateKey: string, deltaDays: number): string {
  const date = parseLocalDateKey(dateKey);
  date.setDate(date.getDate() + deltaDays);
  return formatLocalDateKey(date);
}

export function getNowIsoTimestamp(): string {
  return new Date().toISOString();
}

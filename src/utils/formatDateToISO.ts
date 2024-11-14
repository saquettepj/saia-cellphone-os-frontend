import { ILocale } from "@/i18n/translate";

export function formatDateToVisualizeOnInputs(locale: ILocale, date: string | Date | undefined): string {
  if (!date) {
    return '';
  }

  if (date instanceof Date) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear().toString().slice(-2);

    date = locale === 'pt' ? `${day}/${month}/${year}` : `${month}/${day}/${year}`;
  }

  const parts = date.split('/');
  
  if (parts.length !== 3) {
    return '';
  }

  const [part1, part2, year] = parts;
  const fullYear = year.length === 2 ? `20${year}` : year;

  if (locale === 'pt') {
    return `${fullYear}-${part2}-${part1}`;
  } else {
    return `${fullYear}-${part1}-${part2}`;
  }
}

export function toBackendDateISO(dateInput: string | Date | undefined): string | undefined {
  if (!dateInput) return undefined;

  let date;

  if (typeof dateInput === 'string') {
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;
    if (!datePattern.test(dateInput)) return undefined;

    date = new Date(`${dateInput}T00:00:00`);
  } else {
    date = new Date(dateInput);
  }

  if (isNaN(date.getTime())) return undefined;

  return date.toISOString();
}


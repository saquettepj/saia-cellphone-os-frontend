import { ILocale } from "@/i18n/translate";

export function formatDateToLocale(locale: ILocale, dateString: Date | string | undefined): string {
  if (!dateString) {
    return '';
  }

  const date = new Date(dateString);

  if (isNaN(date.getTime())) {
    return '';
  }

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = String(date.getFullYear());

  if (locale === 'pt') {
    return `${day}/${month}/${year}`;
  }
  
  return `${month}/${day}/${year}`;
}

export function toBackendDateISO(dateInput: string | undefined): string | undefined {
  if (!dateInput) return undefined;

  if (/^\d{8}$/.test(dateInput)) {
    const day = parseInt(dateInput.slice(0, 2), 10);
    const month = parseInt(dateInput.slice(2, 4), 10) - 1;
    const year = parseInt(dateInput.slice(4, 8), 10);

    if (day < 1 || day > 31 || month < 0 || month > 11) {
    }

    const date = new Date(year, month, day);
    return date.toISOString();
  }

  return undefined; 
}

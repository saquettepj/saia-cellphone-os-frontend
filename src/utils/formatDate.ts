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

export function toFrontDateISO(backendDateISO: string): string {
  if (!backendDateISO) return '';
  const date = new Date(backendDateISO);
  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const year = date.getUTCFullYear();
  return `${day}${month}${year}`;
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

  return 'invalidDate'; 
}

export const isBackendDateISO = (dateAsString: string): boolean => {
  const isoRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;

  if (!isoRegex.test(dateAsString)) {
    return false;
  }

  const date = new Date(dateAsString);
  if (isNaN(date.getTime())) {
    return false;
  }

  const year = date.getUTCFullYear();
  if (year <= 1900) {
    return false;
  }

  return true;
};

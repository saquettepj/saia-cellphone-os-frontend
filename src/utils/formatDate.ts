import { ILocale } from "@/i18n/translate";

export function formatDate(locale: ILocale, dateString: Date | string | undefined): string {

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

export function formatDateToISOInputView(dateString: Date | string | undefined): string {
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

  return `${year}-${month}-${day}`;
}

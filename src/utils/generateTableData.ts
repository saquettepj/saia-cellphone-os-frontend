import { ILocale, translate } from "@/i18n/translate";
import { formatDate } from "./formatDate";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";

type TableData = Array<{ [key: string]: any }>;

interface ColumnMapping {
  [key: string]: string;
}

export function generateTableData( 
  locale: ILocale,
  data: { [key: string]: any } | Array<{ [key: string]: any }> | null | undefined,
  columnMapping: ColumnMapping,
): TableData {
  if (!data) return [];

  const dataArray = Array.isArray(data) ? data : [data];

  const isoDateRegex = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d{1,3})?Z?)?$/;

  return dataArray.map((item) => {
    const rowData: { [key: string]: any } = {};

    Object.keys(columnMapping).forEach((rowKey) => {
      const attribute = columnMapping[rowKey];
      const value = item?.[attribute];

      if (typeof value === 'boolean') {
        rowData[rowKey] = value
          ? translate(locale, TranslationKeysEnum.TRUE_LABEL)
          : translate(locale, TranslationKeysEnum.FALSE_LABEL);
      }

      else if (typeof value === 'string' && isoDateRegex.test(value)) {
        rowData[rowKey] = formatDate(locale, value);
      }
      else {
        rowData[rowKey] = Array.isArray(value) ? value.length : value ?? '';
      }
    });

    return rowData;
  });
}

export function revertTableData(
  locale: ILocale,
  tableData: Array<{ [key: string]: any }>,
  columnMapping: ColumnMapping
): Array<{ [key: string]: any }> {
  return tableData.map((row) => {
    const originalData: { [key: string]: any } = {};

    Object.keys(row).forEach((rowKey) => {
      const originalKey = columnMapping[rowKey];
      const value = row[rowKey];

      if (typeof value === 'string') {
        if (value === translate(locale, TranslationKeysEnum.TRUE_LABEL)) {
          originalData[originalKey] = true;
        } else if (value === translate(locale, TranslationKeysEnum.FALSE_LABEL)) {
          originalData[originalKey] = false;
        } else {
          originalData[originalKey] = value;
        }
      } else {
        originalData[originalKey] = value;
      }
    });

    return originalData;
  });
}

export function revertSingleRow(
  locale: ILocale, 
  row: { [key: string]: any },
  columnMapping: ColumnMapping
): { [key: string]: any } {
  const originalData: { [key: string]: any } = {};

  Object.keys(row).forEach((rowKey) => {
    const originalKey = columnMapping[rowKey];
    const value = row[rowKey];

    if (typeof value === 'string') {
      if (value === translate(locale, TranslationKeysEnum.TRUE_LABEL)) {
        originalData[originalKey] = true;
      } else if (value === translate(locale, TranslationKeysEnum.FALSE_LABEL)) {
        originalData[originalKey] = false;
      } else {
        originalData[originalKey] = value;
      }
    } else {
      originalData[originalKey] = value;
    }
  });

  return originalData;
}


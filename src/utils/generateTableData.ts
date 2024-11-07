import { translate } from "@/i18n/translate";
import { formatDate } from "./formatDate";
import { TranslationKeysEnum } from "@/i18n/enums/TranslationKeysEnum";

type TableData = Array<{ [key: string]: any }>;

interface ColumnMapping {
  [key: string]: string;
}

export function generateTableData(
  data: { [key: string]: any } | Array<{ [key: string]: any }> | null | undefined,
  columnMapping: ColumnMapping,
  locale: 'pt' | 'en' = 'pt'
): TableData {
  if (!data) return [];

  const dataArray = Array.isArray(data) ? data : [data];

  return dataArray.map((item) => {
    const rowData: { [key: string]: any } = {};

    Object.keys(columnMapping).forEach((rowKey) => {
      const attribute = columnMapping[rowKey];
      const value = item?.[attribute];

      if (typeof value === 'boolean') {
        rowData[rowKey] = value
          ? translate(TranslationKeysEnum.TRUE_LABEL)
          : translate(TranslationKeysEnum.FALSE_LABEL);
      }
      else if (typeof value === 'string' && Date.parse(value)) {
        rowData[rowKey] = formatDate(value, locale);
      }
      else {
        rowData[rowKey] = Array.isArray(value) ? value.length : value ?? '';
      }
    });

    console.log(rowData)

    return rowData;
  });
}

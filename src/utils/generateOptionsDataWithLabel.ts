interface Option {
  value: string | number
  label: string
  searchValues?: (string | number)[]
}

function generateOptionsDataWithLabel(
  objectArray: Record<string, any>[],
  labelKey: string,
  valueKey: string,
  searchKeys?: string[]
): Option[] | undefined {
  if (objectArray.length >= 1) {
    return objectArray.map((item) => ({
      value: item[valueKey],
      label: item[labelKey],
      searchValues: searchKeys
        ? searchKeys
            .map((key) => item[key]?.toString())
            .filter((val) => val !== undefined)
        : undefined,
    }));
  }
}

export { generateOptionsDataWithLabel };

interface Option {
  value: string | number
  label: string
}

function generateOptionsDataWithLabel(
  objectArray: Record<string, any>[],
  labelKey: string,
  valueKey: string
): Option[] {
  return objectArray.map((item) => ({
    value: item[valueKey],
    label: item[labelKey]
  }))
}

export { generateOptionsDataWithLabel }

export function formatDateToISO(dateString: string, locale: 'pt' | 'en' = 'pt'): string {
  const [part1, part2, year] = dateString.split('/');
  const fullYear = year.length === 2 ? `20${year}` : year;

  if (locale === 'pt') {
    // DD/MM/YY
    return `${fullYear}-${part2}-${part1}`;
  } else {
    // MM/DD/YY
    return `${fullYear}-${part1}-${part2}`;
  }
}

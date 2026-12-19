export function formatDate(intlLocale: string, isoDate: string): string {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat(intlLocale, { dateStyle: 'long' }).format(date)
}

export function formatNumber(intlLocale: string, value: number): string {
  return new Intl.NumberFormat(intlLocale).format(value)
}

export function formatDaysAgo(intlLocale: string, daysAgo: number): string {
  return new Intl.RelativeTimeFormat(intlLocale, { numeric: 'auto' }).format(-daysAgo, 'day')
}

export function getFirstName(fullName: string): string {
  return fullName.trim().split(/\s+/)[0] ?? ''
}

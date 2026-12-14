/**
 * Convert an ISO date string (YYYY-MM-DD) to Vietnamese display format (DD/MM/YYYY).
 */
export function formatDateVN(isoDate) {
  if (!isoDate || !isoDate.includes('-')) return isoDate || '';
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
}

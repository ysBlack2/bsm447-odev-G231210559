const UNITS = [
  { size: 1e12, label: 'Tn' },
  { size: 1e9, label: 'Mr' },
  { size: 1e6, label: 'Mn' },
  { size: 1e3, label: 'Bin' },
];

function formatNumber(value: number, decimals: number): string {
  const [intPart, decPart] = Math.abs(value).toFixed(decimals).split('.');
  const withDots = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const sign = value < 0 ? '-' : '';
  return decPart ? `${sign}${withDots},${decPart}` : `${sign}${withDots}`;
}

export function formatPrice(value: number | null): string {
  if (value === null) return '—';
  const abs = Math.abs(value);
  const decimals = abs >= 1 ? 2 : abs >= 0.01 ? 4 : 8;
  const sign = value < 0 ? '-' : '';
  return `${sign}₺${formatNumber(abs, decimals)}`;
}

export function formatCompact(value: number | null, prefix = ''): string {
  if (value === null) return '—';
  const unit = UNITS.find((u) => Math.abs(value) >= u.size);
  if (!unit) return `${prefix}${formatNumber(value, 2)}`;
  return `${prefix}${formatNumber(value / unit.size, 2)} ${unit.label}`;
}

export function formatPercent(value: number | null): string {
  if (value === null) return '—';
  const sign = value > 0 ? '+' : value < 0 ? '-' : '';
  return `${sign}%${formatNumber(Math.abs(value), 2)}`;
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${day}.${month}.${date.getFullYear()}`;
}

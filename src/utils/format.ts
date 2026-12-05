export function formatPrice(value: number): string {
  const decimals = value >= 1 ? 2 : value >= 0.01 ? 4 : 8;
  const [intPart, decPart] = value.toFixed(decimals).split('.');
  const withDots = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `₺${withDots},${decPart}`;
}

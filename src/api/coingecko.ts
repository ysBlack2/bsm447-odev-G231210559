import { Coin } from '../types';

const COINS_URL =
  'https://api.coingecko.com/api/v3/coins/markets?per_page=30&vs_currency=try&page=2';

export async function fetchCoins(): Promise<Coin[]> {
  const response = await fetch(COINS_URL);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.json();
}

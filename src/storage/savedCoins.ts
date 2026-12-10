import AsyncStorage from '@react-native-async-storage/async-storage';

import { Coin } from '../types';

const STORAGE_KEY = 'saved_coins';

export async function loadSaved(): Promise<Coin[]> {
  const json = await AsyncStorage.getItem(STORAGE_KEY);
  return json ? JSON.parse(json) : [];
}

export async function storeSaved(coins: Coin[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(coins));
}

export async function isSaved(id: string): Promise<boolean> {
  const saved = await loadSaved();
  return saved.some((coin) => coin.id === id);
}

export async function toggleSaved(coin: Coin): Promise<boolean> {
  const saved = await loadSaved();
  const exists = saved.some((item) => item.id === coin.id);
  const next = exists ? saved.filter((item) => item.id !== coin.id) : [...saved, coin];
  await storeSaved(next);
  return !exists;
}

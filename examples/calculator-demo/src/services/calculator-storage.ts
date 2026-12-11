import { isPlatformBrowser } from '@angular/common';
import { InjectionToken, PLATFORM_ID, inject } from '@angular/core';
import { HISTORY_LIMIT } from '../models/history-entry';
import type { HistoryEntry } from '../models/history-entry';

export interface StoragePort {
  read(key: string): string | null;
  write(key: string, value: string): void;
}
export const CALCULATOR_STORAGE = new InjectionToken<StoragePort>('CalculatorStorage', {
  providedIn: 'root',
  factory: () => {
    const browser = isPlatformBrowser(inject(PLATFORM_ID));
    return {
      read: key => browser ? localStorage.getItem(key) : null,
      write: (key, value) => { if (browser) localStorage.setItem(key, value); },
    };
  },
});
export type Theme = 'light' | 'dark';
export interface SavedCalculator {
  readonly version: 1;
  readonly theme: Theme;
  readonly history: readonly HistoryEntry[];
}
export const STORAGE_KEY = 'angular-mastery.calculator.v1';
export const DEFAULT_SAVED: SavedCalculator = { version: 1, theme: 'dark', history: [] };

function isEntry(value: unknown): value is HistoryEntry {
  if (typeof value !== 'object' || value === null) return false;
  const e = value as Record<string, unknown>;
  return typeof e['id'] === 'number' && Number.isSafeInteger(e['id']) && e['id'] > 0 && e['id'] < Number.MAX_SAFE_INTEGER - 1000 &&
    typeof e['expression'] === 'string' && e['expression'].length <= 256 &&
    typeof e['result'] === 'string' && e['result'].length <= 24 &&
    /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(e['result']) && Number.isFinite(Number(e['result'])) &&
    typeof e['timestamp'] === 'number' && Number.isFinite(e['timestamp']) && Math.abs(e['timestamp']) <= 8.64e15;
}
export function decodeSaved(raw: string | null): SavedCalculator {
  if (!raw || raw.length > 100_000) return DEFAULT_SAVED;
  try {
    const obj: unknown = JSON.parse(raw);
    if (typeof obj !== 'object' || obj === null) return DEFAULT_SAVED;
    const data = obj as Record<string, unknown>;
    if (data['version'] !== 1 || (data['theme'] !== 'light' && data['theme'] !== 'dark') || !Array.isArray(data['history'])) return DEFAULT_SAVED;
    const seen = new Set<number>();
    const history: HistoryEntry[] = [];
    for (const item of data['history']) {
      if (!isEntry(item) || seen.has(item.id)) continue;
      seen.add(item.id);
      history.push({ id: item.id, expression: item.expression, result: item.result, timestamp: item.timestamp });
      if (history.length === HISTORY_LIMIT) break;
    }
    return { version: 1, theme: data['theme'], history };
  } catch { return DEFAULT_SAVED; }
}

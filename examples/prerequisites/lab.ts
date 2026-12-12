// examples/prerequisites/lab.ts
export interface Entry {
  readonly id: string;
  readonly result: number;
}
export type LoadState =
  | { readonly kind: 'ready'; readonly entries: readonly Entry[] }
  | { readonly kind: 'error'; readonly message: string };

export function isEntry(value: unknown): value is Entry {
  return typeof value === 'object' && value !== null
    && 'id' in value && typeof value.id === 'string'
    && value.id.trim().length > 0
    && 'result' in value && typeof value.result === 'number'
    && Number.isFinite(value.result);
}

export function loadHistory(text: string): LoadState {
  let raw: unknown;
  try { raw = JSON.parse(text); }
  catch { return { kind: 'error', message: 'Invalid JSON' }; }
  if (!Array.isArray(raw)) return { kind: 'error', message: 'Expected an array' };
  const entries: readonly unknown[] = raw;
  if (!entries.every(isEntry)) return { kind: 'error', message: 'Invalid entry' };
  if (new Set(entries.map(entry => entry.id)).size !== entries.length) {
    return { kind: 'error', message: 'Duplicate ID' };
  }
  return {
    kind: 'ready',
    entries: entries.map(entry => ({ id: entry.id, result: entry.result })),
  };
}

export function appendHistory(entries: readonly Entry[], entry: Entry): readonly Entry[] {
  if (!isEntry(entry)) throw new Error('Invalid entry');
  if (entries.some(item => item.id === entry.id)) throw new Error('Duplicate ID');
  return [...entries, { id: entry.id, result: entry.result }];
}

export function total(entries: readonly Entry[]): number {
  return entries.reduce((sum, entry) => sum + entry.result, 0);
}

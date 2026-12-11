export interface HistoryEntry {
  readonly id: number;
  readonly expression: string;
  readonly result: string;
  readonly timestamp: number;
}
export const HISTORY_LIMIT = 100;

import { Injectable, computed, signal } from '@angular/core';
import { INITIAL_STATE, MAX_LENGTH, reduce, isInputDisabled } from '../domain/calculator-state';
import type { CalculatorAction, CalculatorState } from '../domain/calculator-state';
import type { CalculatorButton } from '../models/calculator-button';

import { HISTORY_LIMIT } from '../models/history-entry';
import type { HistoryEntry } from '../models/history-entry';

@Injectable()
export class CalculatorStore {
  private readonly state = signal<CalculatorState>(INITIAL_STATE);
  readonly snapshot = this.state.asReadonly();
  readonly display = computed(() => this.state().expression);
  readonly errorMessage = computed(() => {
    const state = this.state();
    return state.kind === 'error' ? state.message : '';
  });
  readonly isDisplayFull = computed(() => this.state().kind === 'editing' && this.display().length >= MAX_LENGTH);

private readonly historyState = signal<readonly HistoryEntry[]>([]);
readonly history = this.historyState.asReadonly();
private nextId = 1;

 dispatch(action: CalculatorAction): void {
  const before = this.state();
  const after = reduce(before, action);
  this.state.set(after);
  if (action.kind === 'equals' && before.kind === 'editing' && after.kind === 'result') {
    const entry: HistoryEntry = {
      id: this.nextId++, expression: before.expression,
      result: after.expression, timestamp: Date.now(),
    };
    this.historyState.update(items => [entry, ...items].slice(0, HISTORY_LIMIT));
  }
}
clearHistory(): void { this.historyState.set([]); }
restoreHistory(items: readonly HistoryEntry[]): void {
  const recent = items.slice(0, HISTORY_LIMIT);
  this.historyState.set(recent.map(item => ({ ...item })));
  this.nextId = Math.max(0, ...recent.map(item => item.id)) + 1;
}
recall(entry: HistoryEntry): void {
  this.state.set({ kind: 'result', expression: entry.result });
}


  isButtonDisabled(button: CalculatorButton): boolean {
    return isInputDisabled(this.state(), button);
  }
}

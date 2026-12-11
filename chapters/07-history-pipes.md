# Chapter 07 — Calculation history, immutable collections and pipes

**Goal:** record completed calculations and render a typed list with filtering, formatting and stable identity. **Time:** 60–75 minutes.

## 1. Define the history contract

Create `models/history-entry.ts`:

```ts
export interface HistoryEntry {
  readonly id: number;
  readonly expression: string;
  readonly result: string;
  readonly timestamp: number;
}
export const HISTORY_LIMIT = 100;
```

In `CalculatorStore`, import the model and constant. Add these members and replace the old `dispatch` method:

```ts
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
```

`restoreHistory` is a boundary for trusted/validated entries; Chapter 9 validates untrusted storage. Creating a timestamp is a side effect, so it belongs in the store rather than the pure reducer. IDs remain stable even if items are removed or sorted. Restoring history does not rerun operations. Repeated equals on a result must not duplicate entries.

## 2. Implement a pure custom pipe

Create `pipes/expression-format.ts`:

```ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'expressionFormat', standalone: true, pure: true })
export class ExpressionFormat implements PipeTransform {
  transform(value: string): string {
    return value.replaceAll('*', '×').replaceAll('/', '÷');
  }
}
```

This pipe performs presentation formatting without changing the parser's canonical expression. Angular pure pipes rerun for changed primitive arguments or object reference changes, not deep mutations. Impure pipes are invoked more often; avoid them for expensive list processing. Built-in `DatePipe`, `DecimalPipe`, `CurrencyPipe`, `AsyncPipe` and `JsonPipe` are common in enterprise apps. Date formatting uses locale and time zone; the history uses the runtime's local time zone unless explicitly configured.

## 3. Render a history component

Create `components/calculator-history/calculator-history.ts`:

```ts
import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ExpressionFormat } from '../../pipes/expression-format';
import type { HistoryEntry } from '../../models/history-entry';

@Component({
  selector: 'app-calculator-history', standalone: true,
  imports: [DatePipe, ExpressionFormat],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section aria-label="Calculation history">
      <h2>History ({{ entries().length }})</h2>
      <label>Filter <input [value]="query()" (input)="setQuery($event)" /></label>
      <button type="button" (click)="cleared.emit()" [disabled]="!entries().length">Clear history</button>
      <ul>
        @for (entry of filtered(); track entry.id) {
          <li>
            <button type="button" (click)="selected.emit(entry)">
              {{ entry.expression | expressionFormat }} = {{ entry.result }}
            </button>
            <small>{{ entry.timestamp | date:'short' }}</small>
          </li>
        } @empty { <li>No matching calculations</li> }
      </ul>
    </section>
  `,
})
export class CalculatorHistory {
  readonly entries = input.required<readonly HistoryEntry[]>();
  readonly selected = output<HistoryEntry>();
  readonly cleared = output<void>();
  readonly query = signal('');
  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.entries().filter(e => `${e.expression} ${e.result}`.toLowerCase().includes(q));
  });
  setQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }
}
```

Filter is local presentation state, not stored in the shared domain. The computed signal caches the filtered result between dependency changes. Do not put `.filter()` calls directly in a repeatedly checked template method. The `Event` target is cast here because TypeScript cannot infer its HTML type; the handler is only bound to a known input element.

In the parent, add the component to `imports`, import `HistoryEntry`, and add:

```ts
readonly history = this.store.history;
clearHistory(): void { this.store.clearHistory(); }
recall(entry: HistoryEntry): void { this.store.recall(entry); }
```

Add inside the calculator section (after debug):

```html
<app-calculator-history [entries]="history()"
  (selected)="recall($event)" (cleared)="clearHistory()" />
```

## 4. Lab and acceptance tests

- Evaluate `2+3` and `10/2`; newest appears first, with stable IDs and timestamp.
- Evaluate `1/0`; history must not grow. Repeated equals must not add a duplicate.
- Filter by `10`, clear filter, recall a row and continue with an operator.
- Clear history independently of the display. Add more than 100 entries; the list is bounded.
- Add a pure `operatorCount` pipe as an exercise; decide whether that belongs in a pipe or a domain helper when business rules depend on it.

## 5. Interview questions

1. Pure vs impure pipe? Pure pipes reuse output until input arguments change; impure pipes execute on checks more broadly.
2. Why stable history IDs? Identity remains meaningful across filtering, insertion and deletion.
3. Why a computed filter? It is derived state, cached and invalidated by actual dependencies.
4. Why use a separate display format? Rendering symbols should not alter the canonical input grammar.
5. Why cap history? Bounds memory, storage, rendering and worst-case work.

**Commit:** `feat(calculator): chapter 7 history and pure pipes`

**References:** [pipes](https://angular.dev/guide/templates/pipes), [control flow](https://angular.dev/guide/templates/control-flow), [signals](https://angular.dev/guide/signals).

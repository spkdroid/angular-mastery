import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ExpressionFormat } from '../pipes/expression-format';
import type { HistoryEntry } from '../models/history-entry';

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

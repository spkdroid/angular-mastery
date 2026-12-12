# Chapter 07 — Calculation history, immutable collections and pipes

![Record identity: rows keep their IDs when a new calculation is prepended](../assets/infographics/07-identity.svg)

> **Your unlock:** Preserve record identity through change. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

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

## Senior workshop — Identity is data, position is presentation

History looks like a list of strings, but it is really a collection of records with identity. Once a row can be filtered, reordered, focused or recalled, identity becomes observable behavior. A stable key lets Angular associate an existing view with the same record after the collection changes.

### Separate three kinds of caching

| Mechanism | Reuse boundary | Does not guarantee |
|---|---|---|
| Computed signal | Tracked reactive dependencies | An expensive filter becomes cheap when dependencies change |
| Pure pipe | That pipe binding's input arguments | Global memoization of every argument ever seen |
| Stable `track` key | View identity for a record | No checks, no binding work or no DOM writes |

Stable tracking and immutable collection updates solve different problems. A new array reference notifies consumers; stable row IDs retain record identity across that new array. Keeping IDs but mutating a nested record in place can still leave another pure consumer stale.

### Debugging mission: the wrong row keeps its focus

Render a list with a focusable control, focus a middle row, then insert a new record at the start. Compare `track $index` and `track entry.id`. Track the focused DOM node and the record it represents. Index tracking preserves positions, which can associate local state with another item. Duplicate IDs are also invalid identity: validate or reject them at the boundary.

Do not “fix” a collision with a random tracking expression on every render. That forces recreation and loses useful state. The sequential IDs here work within one local history stream. Multi-device merging would need an identity strategy with a wider uniqueness scope and a conflict policy.

### Design the cost envelope

A local filter over at most 100 records is a sensible bounded design. The full operation still scans records when the query changes. At 100,000 records, measure memory, filtering and rendering separately; virtualization reduces rendered rows but does not make an entire client-side search free. Server filtering or pagination may be necessary.

The history timestamp stores an instant as milliseconds. Formatting adds a locale and time zone. If you require a consistent report, specify those choices and test them; a test snapshot that silently depends on the machine's time zone is fragile. Sorting should use the numeric timestamp, not a localized display string.

> **Tiny Angular delight:** the same history expression can stay canonical as `8/2` while its view displays `8÷2`. A pure formatting pipe keeps a friendly visual language separate from the parser's input language.

### Interview rehearsal

<details>
<summary>1. Is an impure pipe always wrong?</summary>

No. Some behavior intentionally needs checks beyond reference changes. But its execution frequency and cost must be understood. Prefer explicit reactive state for a costly filter rather than hiding collection mutation behind an impure pipe.

</details>

<details>
<summary>2. Why not return the original mutable array from the store?</summary>

Consumers could mutate it without the store's command boundary or a reactive notification. Readonly types communicate intent at compile time, and immutable updates preserve predictable change propagation. They do not constitute runtime deep freezing.

</details>

<details>
<summary>3. Does a pure pipe only run once?</summary>

No. It runs when its binding's input arguments change. Its reuse is local to the binding and current inputs, not a permanent cache of all historical values. A new object reference can cause it to run even if deeply equal data is supplied.

</details>

**Boss challenge:** test insertion, deletion and reordering while a history row is focused. Write down both the retained node identity and the displayed record; verifying only the row count misses the bug.

## Worked interview walkthrough

**Interviewer:** Why does focus appear to jump to the wrong history record after prepending?

**20-second answer:** Tracking by position can associate a reused row with a different record. Track stable record identity for changing lists.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | In the identity image, records 12 and 11 move but keep their IDs. |
| **TRACE** | `new calculation -> new array -> prepend id 13 -> match old rows by id -> preserve row identity` |
| **EXAMPLE** | Start with records 12 and 11, focus 12, then prepend 13. The row for 12 should retain its association even though its position changes. |
| **TRAP** | A numeric array index is not a stable entity identifier when order changes. |
| **VERIFY** | Compare rendered identity/focus before and after prepend; confirm a pure pipe receives changed inputs when its result must change. |

**Language bridge:** Connect immutable array transforms, reference identity and stable IDs from Chapter 00. Revisit [Chapter 00](00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.

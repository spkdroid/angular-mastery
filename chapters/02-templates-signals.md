# Chapter 02 — Templates, data binding and reactive state

![Reactive graph: display feeds computed character count and status, while theme has a separate consumer](../assets/infographics/02-reactive-graph.svg)

> **Your unlock:** Predict a reactive graph before running it. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

**Goal:** replace repeated markup with a typed keypad; understand reactive dependencies, derived state and rendering. **Time:** 60–90 minutes.

## 1. Model the keypad

Under `features/calculator`, create `models/calculator-button.ts`:

```ts
export type Digit = '0'|'1'|'2'|'3'|'4'|'5'|'6'|'7'|'8'|'9';
export type Operator = '+'|'-'|'*'|'/'|'%';
export type ButtonType = 'number'|'operator'|'action'|'equals'|'decimal';
export interface CalculatorButton {
  readonly id: string;
  readonly label: string;
  readonly type: ButtonType;
  readonly value: string;
  readonly ariaLabel?: string;
  readonly span?: number;
}
```

`constants/calculator-buttons.ts`:

```ts
import type { CalculatorButton } from '../models/calculator-button';

export const CALCULATOR_BUTTONS = [
  { id: 'clear', label: 'AC', type: 'action', value: 'clear', ariaLabel: 'Clear' },
  { id: 'backspace', label: '⌫', type: 'action', value: 'backspace', ariaLabel: 'Backspace' },
  { id: 'modulo', label: '%', type: 'operator', value: '%', ariaLabel: 'Remainder' },
  { id: 'divide', label: '÷', type: 'operator', value: '/', ariaLabel: 'Divide' },
  { id: '7', label: '7', type: 'number', value: '7' },
  { id: '8', label: '8', type: 'number', value: '8' },
  { id: '9', label: '9', type: 'number', value: '9' },
  { id: 'multiply', label: '×', type: 'operator', value: '*', ariaLabel: 'Multiply' },
  { id: '4', label: '4', type: 'number', value: '4' },
  { id: '5', label: '5', type: 'number', value: '5' },
  { id: '6', label: '6', type: 'number', value: '6' },
  { id: 'subtract', label: '−', type: 'operator', value: '-', ariaLabel: 'Subtract' },
  { id: '1', label: '1', type: 'number', value: '1' },
  { id: '2', label: '2', type: 'number', value: '2' },
  { id: '3', label: '3', type: 'number', value: '3' },
  { id: 'add', label: '+', type: 'operator', value: '+', ariaLabel: 'Add' },
  { id: '0', label: '0', type: 'number', value: '0', span: 2 },
  { id: 'decimal', label: '.', type: 'decimal', value: '.' },
  { id: 'equals', label: '=', type: 'equals', value: '=', ariaLabel: 'Calculate result' },
] as const satisfies readonly CalculatorButton[];
```

Literal unions restrict values at compile time. `as const` preserves literal types; `satisfies` checks compatibility without erasing inference. None of these freeze objects at runtime. Separate label from value: `×` is presentation, `*` is arithmetic. `%` means remainder in this curriculum.

## 2. Centralize state and events

Replace the Chapter 1 class with the following version. Keep the existing component metadata but add `FormsModule` to its `imports` and set `changeDetection: ChangeDetectionStrategy.OnPush`.

```ts
import { Component, signal, computed, effect, untracked, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CALCULATOR_BUTTONS } from './constants/calculator-buttons';
import type { CalculatorButton } from './models/calculator-button';

@Component({
  selector: 'app-calculator', standalone: true,
  imports: [FormsModule], templateUrl: './calculator.html',
  styleUrl: './calculator.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Calculator {
  readonly buttons: readonly CalculatorButton[] = CALCULATOR_BUTTONS;
  readonly display = signal('0');
  readonly errorMessage = signal('');
  readonly theme = signal<'light' | 'dark'>('dark');
  readonly showDebug = signal(false);
  readonly maxDisplayLength = 24;
  readonly characterCount = computed(() => this.display().length);
  readonly isDisplayFull = computed(() => this.characterCount() >= this.maxDisplayLength);
  readonly hasError = computed(() => this.errorMessage().length > 0);
  readonly displayFontSize = computed(() => {
    const n = this.characterCount();
    return n > 20 ? 20 : n > 12 ? 28 : 40;
  });
  readonly status = computed(() => this.hasError() ? 'error' : this.isDisplayFull() ? 'full' : 'ready');

  constructor() {
    effect(() => {
      const display = this.display();
      console.debug('Calculator', display, untracked(this.theme));
    });
  }

  toggleTheme(): void {
    this.theme.update(t => t === 'dark' ? 'light' : 'dark');
  }

  isButtonDisabled(button: CalculatorButton): boolean {
    return this.isDisplayFull() && (button.type === 'number' || button.type === 'decimal');
  }

  onButtonClick(button: CalculatorButton): void {
    if (this.isButtonDisabled(button)) return;
    this.errorMessage.set('');
    switch (button.type) {
      case 'number': this.appendDigit(button.value); break;
      case 'operator': this.appendOperator(button.value); break;
      case 'decimal': this.appendDecimal(); break;
      case 'action':
        if (button.value === 'clear') this.display.set('0');
        if (button.value === 'backspace') this.display.update(s => s.slice(0, -1) || '0');
        break;
      case 'equals': this.calculate(); break;
    }
  }

  private appendDigit(digit: string): void {
    this.display.update(s => s === '0' ? digit : s + digit);
  }

  private appendOperator(operator: string): void {
    this.display.update(s => {
      if (/[+*/%\-]$/.test(s)) return s.slice(0, -1) + operator;
      return s.length < this.maxDisplayLength ? s + operator : s;
    });
  }

  private appendDecimal(): void {
    this.display.update(s => {
      const last = s.split(/[+*/%\-]/).at(-1) ?? '';
      if (last.includes('.')) return s;
      const next = s + (last ? '.' : '0.');
      return next.length <= this.maxDisplayLength ? next : s;
    });
  }

  private calculate(): void {
    // Temporary scaffold: Chapter 3 supplies safe evaluation.
    this.errorMessage.set('Arithmetic engine is implemented in Chapter 3');
  }
}
```

If you already have a working Chapter 1 evaluator, you can retain your existing `calculate()` during this local refactoring lesson. Do not deploy an `eval()` implementation. The supplied scaffold deliberately avoids it and makes the missing engine explicit. Input normalization in this chapter is provisional; Chapter 3 supplies a complete state transition layer.

## 3. Generate the UI using control flow

Replace `calculator.html`:

```html
<section class="calculator" [class.light-theme]="theme() === 'light'" aria-label="Calculator">
  <button type="button" (click)="toggleTheme()">Switch to {{ theme() === 'dark' ? 'light' : 'dark' }}</button>
  <div class="display" [style.font-size.px]="displayFontSize()" aria-live="polite">{{ display() }}</div>
  @if (hasError()) { <p class="error-message" role="alert">{{ errorMessage() }}</p> }
  <div class="keypad">
    @for (button of buttons; track button.id) {
      <button type="button"
        [class.operator]="button.type === 'operator'"
        [class.action]="button.type === 'action'"
        [class.equals]="button.type === 'equals'"
        [style.grid-column]="'span ' + (button.span ?? 1)"
        [disabled]="isButtonDisabled(button)"
        [attr.aria-label]="button.ariaLabel ?? button.label"
        (click)="onButtonClick(button)">{{ button.label }}</button>
    } @empty { <p>No keys configured.</p> }
  </div>
  <p>
    @switch (status()) {
      @case ('error') { <span>Error</span> }
      @case ('full') { <span>Input limit reached</span> }
      @case ('ready') { <span>Ready</span> }
    }
  </p>
  <label><input type="checkbox" [(ngModel)]="showDebug"> Show debug</label>
  @if (showDebug()) {
    <pre>Display: {{ display() }}
Characters: {{ characterCount() }}
Font: {{ displayFontSize() }}
Status: {{ status() }}</pre>
  }
</section>
```

`@for` maintains a view for each item. Stable unique tracking keys allow views to be reused or moved; `track $index` is suitable only for static order. Try `$index`, `$count`, `$first`, `$last`, `$even`, `$odd`. Legacy `*ngFor` requires the relevant directive/module and uses `trackBy`. Built-in control flow does not require `CommonModule`.

`@if` creates/destroys the conditional view. `[hidden]` normally keeps it alive and toggles visibility; use that distinction intentionally. `@switch` expresses mutually exclusive display states.

| Binding | Direction / purpose |
|---|---|
| `{{ value() }}` | Component → text |
| `[disabled]="condition()"` | Component → DOM property |
| `[attr.aria-label]="label"` | Component → HTML attribute |
| `(click)="handler()"` | Event → component |
| `[(ngModel)]="showDebug"` | Two-way binding to a writable signal |
| `[class.active]="condition"` | Conditional CSS class |
| `[style.font-size.px]="size()"` | Style with unit |

`disabled="false"` still disables an HTML button because the Boolean attribute is present. Use property binding for dynamic Boolean state. The explicit equivalent of the checkbox binding is `[ngModel]="showDebug()" (ngModelChange)="showDebug.set($event)"`. Modern Angular allows a writable signal directly in the banana-in-a-box expression. Legacy components commonly use ordinary fields or `@Input` / `@Output` pairs.

## 4. Styles and theme

Append to Chapter 1 styles, replacing conflicting properties as necessary:

```scss
.calculator {
  --calculator-bg: #18181b; --display-bg: #27272a;
  --text-color: #fff; --button-bg: #3f3f46;
  background: var(--calculator-bg); color: var(--text-color);
  &.light-theme {
    --calculator-bg: #e5e7eb; --display-bg: #fff;
    --text-color: #18181b; --button-bg: #d1d5db;
  }
}
.display { background: var(--display-bg); color: var(--text-color); }
button {
  background: var(--button-bg); color: var(--text-color);
  &.operator { background: #92400e; color: #fff; }
  &.action { background: #52525b; color: #fff; }
  &.equals { background: #a16207; color: #fff; }
  &:disabled { opacity: .45; cursor: not-allowed; }
}
.error-message { color: #dc2626; }
pre { white-space: pre-wrap; overflow-wrap: anywhere; }
```

## 5. Signals deep dive

A writable signal is a source of truth. A computed signal derives from other signals, is evaluated lazily and caches the result until a dependency invalidates it. A reactive consumer tracks signals actually read during its current execution. Example: `computed(() => showDebug() ? display() : 'hidden')` does not depend on the display while debug mode is off. Default equality is `Object.is`.

Do not maintain `characterCount` as a separate writable signal; that duplicates state. Do not use `effect` to copy one signal into another. Effects are for imperative boundaries (logs, storage, third-party APIs), not your default business logic. They run initially and are scheduled again as dependencies change; they do not necessarily run once synchronously per write. An effect created in the component injection context is normally destroyed with it. `untracked(this.theme)` reads a value without establishing that dependency. Try toggling theme and observing the display logger.

For arrays, use a new reference: `history.update(items => [...items, entry])`. Mutating via `history().push(entry)` or returning the same mutated array from `.update()` does not notify consumers under default equality. `asReadonly()` later protects the signal API, not deep object mutation.

## 6. Rendering and experiments

OnPush enables Angular to skip eligible subtrees; it is not an instruction to never check the component again. Changed bound inputs, relevant events, reactive template notifications and explicit marking can cause refresh. Angular uses compiled templates and binding checks rather than a virtual DOM diff. Signals notify consumers; rendering still uses Angular's view infrastructure.

Try Angular DevTools and inspect the DOM. A component check is not the same thing as a DOM mutation. Change `track button.id` temporarily to `$index`, reorder keys and observe identity/focus; revert the experiment.

## 7. Lab and acceptance checks

- All 19 keypad buttons are driven by configuration; zero spans two columns.
- `7 8 9` displays `789`; two decimals in one operand are rejected; AC resets.
- At 24 characters numeric buttons disable; font size responds to length.
- Theme and debug mode update independently; debug view is destroyed when hidden.
- The error state appears for the scaffold; if using an earlier evaluator, wire its failures into `errorMessage`.
- Explain `signal`, `computed`, `effect`, `untracked`, stable tracking, immutable updates and OnPush without notes.

## 8. Interview questions

1. Why not make `buttons` a signal? Configuration is static; no reactive notification is needed.
2. What causes a computed signal to recompute? A tracked dependency changes, then the invalidated value is needed.
3. Why use `track button.id`? Stable identity preserves views and avoids unnecessary recreation.
4. Why not derive state using effects? They introduce scheduling and duplicated mutable state instead of expressing a direct dependency.
5. Can OnPush render a signal update? Yes, a template consumer is notified and Angular schedules the relevant work.
6. Does `ngModel` require a form element? No. It requires the relevant forms directive; inside a form, name or standalone configuration may also be required.
7. Do signals replace RxJS? No. Signals model current synchronous values; RxJS is valuable for asynchronous streams, cancellation and time-based composition.
8. Why is `eval` inappropriate? It runs arbitrary JavaScript rather than a restricted arithmetic language.

**Commit:** `feat(calculator): chapter 2 templates and reactive state`

**References:** [binding](https://angular.dev/guide/templates/binding), [control flow](https://angular.dev/guide/templates/control-flow), [signals](https://angular.dev/guide/signals), [effects](https://angular.dev/guide/signals/effect), [two-way binding](https://angular.dev/guide/templates/two-way-binding), [OnPush](https://angular.dev/best-practices/skipping-subtrees).

## Senior workshop — Read the reactive graph

![Real Angular Signal Lab showing result 56, a derived count and completed history](../assets/screenshots/calculator-light.png)

*A real browser capture of the included teaching demo. The inspector is custom instrumentation backed by signals. Follow its source → derived value → template path. [Explore the gallery](../visual-gallery.md).*

Think of the display, character count and status as a tiny dependency graph. A write invalidates affected consumers; a computed value is recalculated when needed. This is different from executing every derivation immediately after each assignment.

### Predict first, run second

This is a standalone TypeScript experiment using Angular's signal functions, independent of the calculator class:

```ts
import { computed, signal } from '@angular/core';

const detailed = signal(false);
const expression = signal('2+3');
let runs = 0; // Teaching instrumentation only.
const caption = computed(() => {
  runs++;
  return detailed() ? `Expression: ${expression()}` : 'Calculator';
});

console.log(caption(), runs); // Calculator, 1
expression.set('9*9');
console.log(caption(), runs); // Calculator, 1
detailed.set(true);
console.log(caption(), runs); // Expression: 9*9, 2
```

Only reads from the most recent execution are dependencies. While `detailed` is false, `expression` is not read. After the branch changes, it becomes a dependency. Production computed functions should remain pure; the counter is deliberately temporary instrumentation.

### Five traps worth recognizing

| Trap | What happened | Repair |
|---|---|---|
| `items().push(item)` | Deep mutation bypassed a signal write | Publish a new array |
| `.set(existingObject)` | Default equality sees the same reference | Use an immutable replacement |
| Effect copies a computed result into another signal | Two writable sources can drift | Derive with `computed` |
| `untracked` wraps the whole effect | Necessary dependencies disappeared | Exclude only incidental reads |
| Template method does a sort | Repeated work and possibly mutation | Derive a copied, sorted list |

Equality is a policy decision. A custom equality function can suppress notifications for values considered equivalent, but comparison itself costs time and can conceal meaningful changes. Prefer clear immutable updates before adding deep equality. `untracked` prevents dependency collection for a read; it does not freeze a value or prevent writes.

### Binding is more than punctuation

`[disabled]="false"` writes a boolean DOM property. `disabled="false"` is still a present HTML boolean attribute, so the button is disabled. `[attr.aria-expanded]` targets an accessibility attribute; `null` removes an attribute binding. Interpolation renders text rather than executing HTML. A signal getter must be called in a binding when you want its value.

> **Tiny Angular delight:** `@if` and `@for` are built-in template syntax. They do not require importing `CommonModule` just to use these blocks. The pipe or directive you use beside them still needs its own template dependency. [Control-flow guide](https://angular.dev/guide/templates/control-flow).

### Interview rehearsal

<details>
<summary>1. Why can updating a signal leave a particular computed value unchanged?</summary>

It may not be a dependency of that computed's current branch, equality may suppress the update, or the derived result may be equivalent. Separate invalidation, recomputation and the resulting value. Inspect reads before adding effects.

</details>

<details>
<summary>2. Are an Observable and a signal interchangeable?</summary>

A signal exposes a current value synchronously. An Observable describes a sequence of notifications that can include errors and completion, with subscription and cancellation semantics. Use streams to express time and concurrency; bridge once at a suitable view boundary. See the field guide for HTTP examples.

</details>

<details>
<summary>3. Why not track a changing list by its array index?</summary>

The index identifies a position. When rows move, a view's local state or focus may become associated with a different record. Track a stable record key for mutable lists. Index tracking can be appropriate for a truly static list whose positions never change.

</details>

**Boss challenge:** make two conditional computed branches, draw which dependencies are active in each, then prove your prediction with a temporary execution counter. Remove instrumentation when done.

## Worked interview walkthrough

**Interviewer:** Why did expression.set change nothing in a computed caption?

**20-second answer:** A computed tracks the signals read in its current branch; a signal outside that branch is not currently a dependency.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | Follow the reactive-graph image: a source reaches only its consumers. |
| **TRACE** | `detailed=false -> caption reads detailed only -> expression changes -> cached caption remains` |
| **EXAMPLE** | The workshop prints Calculator with runs=1, then still runs=1 after expression changes; enabling detailed produces the new expression with runs=2. |
| **TRAP** | Adding an effect to copy expression into another writable caption duplicates state. |
| **VERIFY** | Predict the counter values, run the supplied experiment, then remove instrumentation. |

**Language bridge:** Explain closure reads and Object.is equality before explaining Angular dependency tracking. Revisit [Chapter 00](00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.

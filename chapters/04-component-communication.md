# Chapter 04 — Reusable components, inputs and outputs

**Goal:** define explicit component contracts and learn parent-child communication. **Time:** 45–60 minutes.

## 1. Extract a button component

The feature owns calculation state. The button should know how to render a key, but must not mutate the calculator. A component boundary is useful when it represents a stable UI contract, not merely because a template contains several lines.

Generate `npx ng g c features/calculator/components/calculator-key` or create `components/calculator-key/calculator-key.ts`:

```ts
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import type { CalculatorButton } from '../../models/calculator-button';

@Component({
  selector: 'app-calculator-key',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.grid-column]': "'span ' + (button().span ?? 1)" },
  template: `
    <button type="button" [disabled]="disabled()"
      [class.operator]="button().type === 'operator'"
      [class.action]="button().type === 'action'"
      [class.equals]="button().type === 'equals'"
      [attr.aria-label]="button().ariaLabel ?? button().label"
      (click)="pressed.emit(button())">{{ button().label }}</button>
  `,
  styles: `
    :host { display: block; min-width: 0; }
    button { width: 100%; border: 0; border-radius: 8px; padding: 12px;
      background: var(--button-bg, #3f3f46); color: var(--text-color, white);
      font-size: 20px; cursor: pointer; }
    .operator { background: #92400e; color: white; }
    .action { background: #52525b; color: white; }
    .equals { background: #a16207; color: white; }
    button:disabled { opacity: .45; cursor: not-allowed; }
    button:focus-visible { outline: 3px solid #60a5fa; outline-offset: 2px; }
  `,
})
export class CalculatorKey {
  readonly button = input.required<CalculatorButton>();
  readonly disabled = input(false);
  readonly pressed = output<CalculatorButton>();
}
```

`input.required` enforces a required binding in consuming Angular templates. Its returned signal is read-only from the child perspective; `input(false)` supplies a default. `output()` creates a typed output emitter. An Angular custom output does not bubble like a native DOM event. Prefer event names that describe intent, not `onClick` or names that collide with native events.

`host` binding applies grid column span to the actual grid child (`app-calculator-key`), not the native button inside it. Emulated style scoping means parent `button` selectors do not automatically style the child template. CSS variables inherit across component boundaries and preserve theme support.

## 2. Wire the parent

Import `CalculatorKey` in `calculator.ts`, adding it to `imports` with `FormsModule`. Replace the keypad block in `calculator.html`:

```html
<div class="keypad">
  @for (button of buttons; track button.id) {
    <app-calculator-key [button]="button" [disabled]="isButtonDisabled(button)"
      (pressed)="onButtonClick($event)" />
  }
</div>
```

Flow: parent state → input binding → child renders → child emits user intent → parent reducer updates state → inputs re-evaluated. The child should not inject the feature store in this lesson; it remains usable anywhere. `$event` is the typed payload of the emitted output.

## 3. Modern and legacy forms

Legacy equivalents:

```ts
@Input({ required: true }) button!: CalculatorButton;
@Input() disabled = false;
@Output() pressed = new EventEmitter<CalculatorButton>();
```

These APIs require the corresponding imports. A legacy input is an ordinary property, while an input signal is called as a function and can be consumed in a computed signal. Use either style consistently within a component. `model()` is a writable input/output pair intended for genuinely editable values such as a custom control; this button needs only input and intent output.

## 4. Lab

- Inspect the host element's computed `grid-column`; zero spans two columns.
- Verify mouse and keyboard activation emit one event; disabled buttons do not emit.
- Create a temporary second key with a different label. Confirm that it needs no arithmetic engine.
- Remove the parent `[button]` binding temporarily and read the compiler diagnostic; restore it.
- Try a computed accessible label in the child; decide whether it is worth extracting.

## 5. Interview questions

1. Why not use `model()` for every input? It gives the child write access and a corresponding change output, unnecessary for read-only data.
2. Does `output()` bubble? No; parent binds to the component output explicitly.
3. How does OnPush interact with inputs? Changed bound input values can mark the child for checking; stable references aid skipping.
4. Why does CSS grid span go on the host? Grid layout positions direct children, which are component host elements.
5. What makes a component reusable? A small explicit contract, no unnecessary dependency on feature state, predictable events and accessible markup.

**Commit:** `refactor(calculator): chapter 4 reusable key component`

**References:** [inputs](https://angular.dev/guide/components/inputs), [outputs](https://angular.dev/guide/components/outputs), [host elements](https://angular.dev/guide/components/host-elements).

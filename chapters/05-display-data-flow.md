# Chapter 05 — Presentational components and unidirectional data flow

**Goal:** separate rendering decisions from feature orchestration; design derived state at the right boundary. **Time:** 45–60 minutes.

## 1. Extract the display

Create `components/calculator-display/calculator-display.ts`:

```ts
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-calculator-display', standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="display" [style.font-size.px]="fontSize()" aria-live="polite">{{ value() }}</div>
    @if (error()) { <p class="error" role="alert">{{ error() }}</p> }
  `,
  styles: `
    .display { background: var(--display-bg, #27272a); color: var(--text-color, white);
      padding: 20px; text-align: right; border-radius: 8px; margin-bottom: 16px;
      overflow-wrap: anywhere; font-variant-numeric: tabular-nums; }
    .error { color: #ef4444; overflow-wrap: anywhere; }
  `,
})
export class CalculatorDisplay {
  readonly value = input.required<string>();
  readonly error = input('');
  readonly fontSize = computed(() => {
    const length = this.value().length;
    return length > 20 ? 20 : length > 12 ? 28 : 40;
  });
}
```

Import the display component into the feature's metadata. Replace the display and error paragraph in the parent:

```html
<app-calculator-display [value]="display()" [error]="errorMessage()" />
```

Remove `displayFontSize` from the parent and remove its line from the debug panel, because visual font policy now belongs to the display. Keep character count for the input limit and debug. Keep `status` in the parent for application-level readiness. Remove unused parent `.display` and `.error-message` styles if no longer referenced.

## 2. Decide where state belongs

| Concern | Owner | Reason |
|---|---|---|
| Expression, result, error | Feature | Business workflow |
| Theme | Feature | Affects multiple descendants |
| Font size | Display | Local visual derivation |
| Key label / disabled | Key input | Parent supplies configuration |
| Debug preference | Feature | UI-only state |

A presentational component is not necessarily stateless: it can have local UI state and derived signals. The distinction is whether it owns the feature's business decisions. State that multiple sibling components need should usually live at their nearest common owner. Avoid injecting every shared value into a global singleton.

Data flow:

```text
Calculator (feature controller)
  ├── expression/error → CalculatorDisplay
  └── button/disabled → CalculatorKey × 19
                         └── pressed → Calculator → reduce()
```

Inputs are data, outputs are intent. A sibling should not directly mutate another sibling. Avoid duplicated two-way synchronization between them.

## 3. Input transforms and model inputs (lab)

For an optional UI setting, a transform can normalize inbound values; e.g. `readonly compact = input(false, { transform: booleanAttribute });` with `booleanAttribute` imported from Angular. A transform should be pure. A required input is only safe to read once the caller has set it; a computed signal defers its read until needed. Do not read it eagerly in the constructor.

Try a separate theme toggle with `readonly theme = model<'light'|'dark'>('dark')` (import `model`); its button sets the model. The parent can bind `[(theme)]="theme"` to its writable signal. This is an exercise, not a required replacement: for the baseline retain the explicit parent theme toggle, making its ownership clear.

## 4. Acceptance checks

- All behavior from Chapter 3 remains unchanged.
- Enter 13 then 21 characters and confirm the child controls font size.
- Light/dark theme propagates through CSS custom properties.
- Render the display with a static value in a temporary host. No feature service needed.
- Inspect Angular DevTools: parent owns arithmetic, keys and display are independent component instances.

## 5. Interview questions

1. Where should derived state live? Close to its consumer, or at the common owner if shared; avoid storing duplicates.
2. Why not read required input in a constructor? Angular may not have supplied it yet.
3. What does an input transform do? Converts inbound data to a normalized input value without side effects.
4. What is state lifting? Moving shared state to a common owner to maintain a single source of truth.
5. What is the risk of over-componentization? More contracts and indirection without meaningful reuse, ownership or testability.

**Commit:** `refactor(calculator): chapter 5 presentational display and data flow`

**References:** [component inputs](https://angular.dev/guide/components/inputs), [signals](https://angular.dev/guide/signals), [two-way binding](https://angular.dev/guide/templates/two-way-binding).

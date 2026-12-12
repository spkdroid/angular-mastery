# Chapter 05 — Presentational components and unidirectional data flow

![State ownership: feature controls domain state, display derives rendering policy, key reports user intent](../assets/infographics/05-ownership.svg)

> **Your unlock:** Give each state one clear owner. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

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

## Senior workshop — State ownership is an architectural decision

“Put everything in a service” and “keep everything local” are both poor universal rules. Start with lifetime, audience and authority. The expression must survive child display recreation; a hover highlight does not. Two independent calculators need independent arithmetic state; a truly application-wide language preference may be shared.

### A useful state inventory

| Kind | Example | Suitable owner | Persistence |
|---|---|---|---|
| Domain | Editing/result/error union | Feature store | Deliberately omitted here |
| Derived domain | Whether another digit is allowed | Computed or pure selector | Recompute |
| Presentation | Display font size | Display component | Recompute |
| Interaction | Open help tooltip | Closest UI component | Usually none |
| User preference | Theme | Feature or app policy | Optional |
| Remote resource | Saved server calculations | Async feature boundary | Cache with explicit policy |

Keep derived values derived. Storing both `expression` and `characterCount` as writable state requires every mutation path to keep them synchronized. A computed selector expresses that invariant once. Avoid effects that shuttle values between siblings; tracing a direct input/output flow is easier than tracing a feedback loop.

### Build a view model without duplicating authority

This optional addition belongs inside `CalculatorDisplay`; the existing required `value` input remains the authority:

```ts
readonly presentation = computed(() => {
  const value = this.value();
  return {
    text: value,
    compact: value.length > 12,
    fontSize: value.length > 20 ? 20 : value.length > 12 ? 28 : 40,
  } as const;
});
```

A view model can group a cohesive rendering policy. It also creates a new object when recomputed, which can matter if passed to many OnPush children. Prefer a few clear primitive inputs when a view-model object adds no real benefit. Architecture is about trade-offs, not maximizing abstractions.

### Debugging mission: “The result flashes and goes back”

Search for two owners writing the same concept: a child model, a parent signal and an effect that copies an older input back are common suspects. Trace one user event through each write. Delete the redundant source of truth or turn it into a derivation. Adding another synchronization effect usually expands the loop.

For rendering errors such as a post-check value change, examine when a binding was modified. A late lifecycle hook that changes parent-visible state can violate the expected traversal. Do not reach for `setTimeout` merely to defer the symptom; repair ownership or move initialization to the correct phase.

> **Tiny UI delight:** tabular numeric glyphs (`font-variant-numeric: tabular-nums`) stop digit widths from making a calculator feel visually jittery. A tiny CSS decision can make state changes feel calmer.

### Interview rehearsal

<details>
<summary>1. Can a presentational component have a signal?</summary>

Yes. It may own local interaction state or derive its appearance. The useful distinction is whether it owns the feature's business decisions and dependencies, not whether its class has zero state.

</details>

<details>
<summary>2. Where should an HTTP loading flag live?</summary>

With the owner of the request lifecycle. A loading/success/error union often prevents contradictory combinations better than unrelated flags. Children receive the state they need and emit retry intent; they should not guess request status from an empty list.

</details>

<details>
<summary>3. When would you introduce a global state library?</summary>

When cross-feature coordination, event traceability, effects orchestration or team conventions justify its cost. Compare an explicit feature signal store first. “The app has many components” alone does not establish a need for global state.

</details>

**Victory checkpoint:** pick five fields from your calculator, name their owner and lifetime, and explain what would happen if that owner were destroyed.

## Worked interview walkthrough

**Interviewer:** Where should character count and display font size live?

**20-second answer:** Keep expression state with its authoritative owner and derive presentation values from the display input.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | Use the ownership image: feature state, display presentation and key activation have separate owners. |
| **TRACE** | `feature expression -> display input -> derived length/font size -> rendered output` |
| **EXAMPLE** | Changing 0 to 123456789 changes the derived count from 1 to 9; it should not require updating a second writable count. |
| **TRAP** | A child that echoes every input back as a state update can create a feedback loop. |
| **VERIFY** | Change the input once and confirm output text, derived count and sizing agree without a second command. |

**Language bridge:** Relate pure functions and derived values to a single authoritative state source. Revisit [Chapter 00](00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.

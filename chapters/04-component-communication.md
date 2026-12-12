# Chapter 04 — Reusable components, inputs and outputs

![Component contract: parent sends key configuration and disabled state; child emits activation intent](../assets/infographics/04-contracts.svg)

> **Your unlock:** Design component APIs people can trust. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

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

## Senior workshop — Design a component API someone else can trust

A reusable key is a tiny public library. Its API must say who owns data, what an event means, how disabling works, and which accessibility guarantees a consumer receives. “Reusable” is less about accepting dozens of options than about doing one useful thing predictably.

### Choose the communication mechanism by ownership

| Relationship | Starting choice | Calculator example |
|---|---|---|
| Parent supplies configuration | Required input | Key definition |
| Child reports user intent | Typed output | `pressed` |
| Two siblings coordinate | Common owner or feature store | Key changes display |
| Editable reusable value | Model input or forms control | Optional theme selector |
| Distant feature collaborators | Deliberately scoped service | History and controller |

Do not introduce an application-wide Subject for a parent-child interaction. It hides the caller, widens the event's audience, and turns lifetime management into a new problem. Equally, do not pass a value through ten passive wrappers when a feature provider is the clearer boundary.

### Required is not the same as validated

`input.required<CalculatorButton>()` catches an omitted binding in an Angular template. It does not validate a runtime object fetched from a server, prevent deep mutation, or guarantee that dynamically created components have received their inputs before they are read. Set inputs through `ComponentRef.setInput` and render only after the contract is satisfied.

Use a transform for pure normalization, such as accepting an HTML-like boolean. Use a computed value when deriving from multiple inputs. Use an event or command for a state transition. A transform that writes storage or dispatches actions makes a simple input update unexpectedly side-effectful.

### Debugging mission: “One Enter press calculates twice”

Look for both a native button activation and a custom keydown handler claiming Enter. Observe event propagation and check the actual focused target. Let a focused native button activate normally; the calculator surface should claim shortcuts only when appropriate. A custom Angular output itself does not bubble through ancestor components, but the originating native click can still bubble through the DOM. These are separate event systems.

**Mini lab:** put a native `(click)` listener on the keypad wrapper and a `(pressed)` listener on the key. Log distinct labels temporarily. Click once, explain each notification, then remove the instrumentation. Do not fix the example by stopping every event: that can break legitimate ancestor behavior.

> **Tiny Angular delight:** an output named `pressed` describes intent and leaves implementation flexible. The component can later support pointer, keyboard or assistive activation without changing its parent contract. [Output naming guidance](https://angular.dev/guide/components/outputs).

### Interview rehearsal

<details>
<summary>1. Why should this key avoid injecting CalculatorStore?</summary>

The key's responsibility is rendering configuration and reporting activation. A store dependency would require a feature provider even in a preview or unrelated screen and would hide its effect from the template. The feature controller already has the context to interpret the event.

</details>

<details>
<summary>2. Should a disabled component emit if someone calls its emitter manually?</summary>

The native disabled button prevents user activation. An emitter is still an API callable by code; it is not a security boundary. Critical validation belongs in the handler or domain transition regardless of the visual disabled state. Tests should distinguish native user behavior from direct method calls.

</details>

<details>
<summary>3. When does a component need ControlValueAccessor instead of an output?</summary>

When it must participate as a form control with value, touched and disabled semantics in Angular forms. A calculator action button is an action, not a form value. See the forms section of the field guide for the CVA contract.

</details>

**Boss challenge:** write the key's API documentation in five sentences. If you need to explain the calculator's parser to use it, the boundary is too coupled.

## Worked interview walkthrough

**Interviewer:** How can the same key component serve multiple calculator screens?

**20-second answer:** Keep rendering configuration in inputs and report activation intent through a typed output; let the feature decide the action.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | Follow the contracts image: configuration goes to the child; intent returns to the parent. |
| **TRACE** | `parent config -> child input -> native button click -> pressed output -> parent dispatch` |
| **EXAMPLE** | Supply the add-key definition. Activating it emits that key once; the parent maps it to an operator action. |
| **TRAP** | Injecting the calculator store into every reusable key couples presentation to one feature. |
| **VERIFY** | Use a host to assert the emitted payload; confirm disabled keys emit nothing. |

**Language bridge:** Explain the object contract and callback payload before discussing Angular input/output APIs. Revisit [Chapter 00](00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.

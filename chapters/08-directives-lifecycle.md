# Chapter 08 — Directives, keyboard events and lifecycle

![Resource lifetime: construction, input initialization, view work, active ownership and destruction](../assets/infographics/08-lifecycle.svg)

> **Your unlock:** Own resources from creation to cleanup. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

**Goal:** add keyboard input without duplicating arithmetic; learn directive hosts, lifecycle and cleanup. **Time:** 60–75 minutes.

## 1. Directive vs component

Attribute directives attach behavior to an existing element. Structural directives traditionally create/remove embedded views; built-in `@if` and `@for` cover common structural cases. A component is a directive that owns its own view. A keyboard behavior belongs on the calculator surface rather than in each key.

Create `directives/calculator-keyboard.ts`:

```ts
import { Directive, output } from '@angular/core';
import type { CalculatorAction } from '../domain/calculator-state';
import type { Digit, Operator } from '../models/calculator-button';

export function actionFromKey(key: string): CalculatorAction | undefined {
  if (/^[0-9]$/.test(key)) return { kind: 'digit', value: key as Digit };
  if (/^[+*/%\-]$/.test(key)) return { kind: 'operator', value: key as Operator };
  switch (key) {
    case '.': return { kind: 'decimal' };
    case 'Enter': case '=': return { kind: 'equals' };
    case 'Escape': return { kind: 'clear' };
    case 'Backspace': return { kind: 'backspace' };
    default: return undefined;
  }
}

@Directive({
  selector: '[appCalculatorKeyboard]', standalone: true,
  host: { '(keydown)': 'handleKey($event)' },
})
export class CalculatorKeyboard {
  readonly calculatorKey = output<CalculatorAction>();

  handleKey(event: KeyboardEvent): void {
    if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target;
    if (target instanceof HTMLElement &&
        (target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])') || target.isContentEditable)) return;
    // Preserve native Enter/Space activation for a focused button.
    if (event.key === 'Enter' && target instanceof HTMLElement && target.closest('button, a')) return;
    const action = actionFromKey(event.key);
    if (!action) return;
    event.preventDefault();
    this.calculatorKey.emit(action);
  }
}
```

`KeyboardEvent.key` represents the interpreted key, unlike physical `code`; layouts can differ. The directive listens only inside its host. It ignores editing fields, composition, shortcuts and native button Enter activation. It prevents default only after claiming a recognized key. Avoid a global listener unless the product genuinely needs global keyboard shortcuts; multiple calculator instances would otherwise react simultaneously.

In the parent, add `CalculatorKeyboard` to `imports`, import `CalculatorAction`, and expose:

```ts
onKeyboardAction(action: CalculatorAction): void {
  this.store.dispatch(action);
}
```

Modify the section opening tag:

```html
<section class="calculator" [class.light-theme]="theme() === 'light'"
  aria-label="Calculator" tabindex="0" appCalculatorKeyboard
  (calculatorKey)="onKeyboardAction($event)">
```

Keep focus visible (`.calculator:focus-visible { outline: 3px solid #60a5fa; }`). Tab to the calculator surface, type `2+3` then Enter. If focus is on a key, Enter activates that key natively; `=` evaluates the expression. Do not remove native button accessibility.

## 2. Lifecycle mental model

| API | Purpose |
|---|---|
| constructor | DI and field initialization, before bound inputs are ready |
| `ngOnChanges` | Respond to changed bound inputs; first invocation precedes `ngOnInit` |
| `ngOnInit` | One-time initialization after initial inputs |
| `ngDoCheck` | Custom checking, frequently called; avoid expensive work |
| `ngAfterContentInit/Checked` | Projected content queries and checks |
| `ngAfterViewInit/Checked` | Own view queries and checks |
| `afterNextRender` / `afterEveryRender` | Render callbacks for DOM-oriented work; browser-only |
| `ngOnDestroy` / `DestroyRef` | Cleanup resources when owner is destroyed |

Add a temporary lifecycle experiment to `CalculatorKey`: implement `OnChanges`, `OnInit` and `OnDestroy`, log hook names (import the interfaces), then conditionally render the keypad with `@if`. Toggle it and observe initialization/destruction. Remove logging afterward. Avoid changing bound state in after-checked hooks; it can create inconsistent checks and expression-changed errors. Chapter 10 uses render callbacks for focus.

## 3. Resource cleanup experiment

For a temporary timer in the parent:

```ts
import { DestroyRef, inject } from '@angular/core';
// Inside class:
private readonly destroyRef = inject(DestroyRef);
// In existing constructor (browser-only experiment):
const timer = setInterval(() => console.debug('alive'), 1000);
this.destroyRef.onDestroy(() => clearInterval(timer));
```

Remove the calculator using `@if` and verify logs stop. Remove the experiment afterward. Angular cleans up its own template/host listeners, but manually registered listeners, intervals and external subscriptions need explicit ownership. In later projects, `takeUntilDestroyed` from `@angular/core/rxjs-interop` will simplify Observable cleanup when used with the appropriate injection context or explicit `DestroyRef`.

## 4. Lab and interview questions

- Keyboard: `7*8=` gives 56; Escape clears; Backspace deletes; invalid keys are ignored.
- Type in history filter; calculator must not change. Tab navigation and focused native buttons remain functional.
- Render two calculators; only the focused calculator responds.
- Why not use `document.addEventListener` everywhere? It creates global coupling, competing listeners and cleanup responsibilities.
- When do inputs become available? Initial bound values are ready by `ngOnInit`; `ngOnChanges` runs first when applicable.
- Difference between content and view lifecycle? Projected nodes versus nodes declared in the component template.
- Why avoid `ngDoCheck` for polling? It is a frequent hook; explicit reactive state is more predictable.

**Commit:** `feat(calculator): chapter 8 keyboard directive and lifecycle`

**References:** [directives](https://angular.dev/guide/directives), [lifecycle](https://angular.dev/guide/components/lifecycle), [host elements](https://angular.dev/guide/components/host-elements).

## Senior workshop — Every resource needs an owner

Lifecycle knowledge becomes valuable when a feature is mounted, removed and mounted again. If a subscription or observer outlives its intended owner, one user action can trigger duplicate work long after the original component disappeared.

### Cleanup is broader than subscriptions

| Resource | Ownership action | Failure symptom |
|---|---|---|
| Interval | Clear on destroy | Logs and work continue after removal |
| Manual DOM listener | Remove the same listener or abort it | Duplicate shortcut handling |
| Resize/Intersection observer | Disconnect | Callbacks retain detached targets |
| RxJS subscription | AsyncPipe or destruction-aware teardown | Stale request/listener updates |
| Effect-created asynchronous work | Cancel with `onCleanup` | An old run completes after a new one |

Angular owns its template listeners and component lifecycle. A third-party library instance created manually may require its own `destroy()` call. Read the library contract rather than assuming garbage collection stops active work.

### A destruction-aware stream experiment

Use this temporary example inside a component class. The `DestroyRef` is captured in a field initializer, so it can be passed explicitly from a method invoked later:

```ts
import { DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';

private readonly destroyRef = inject(DestroyRef);
startPulse(): void {
  interval(1000).pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(n => console.debug('pulse', n));
}
```

Destruction stops each subscription. Calling `startPulse` repeatedly still starts multiple subscriptions until destruction. Cleanup on destroy and deduplication during the owner's lifetime are different requirements. If repeated starts are allowed, model replacement/cancellation explicitly. Remove this experiment after verifying teardown.

### Keyboard handling is an accessibility contract

`key` expresses interpreted meaning, while `code` identifies a physical key location. Respect composition for input methods, modifier shortcuts, editable targets and native controls. Prevent default only after claiming an event. A host-scoped handler lets two calculators coexist without fighting over input.

**Debugging mission:** press Enter on a focused digit key, then on the calculator surface. Explain why the former activates that digit and the latter evaluates. Now type in the history filter. It must stay an ordinary text input. Test in a real browser because simulated event dispatch does not reproduce every default action.

> **Tiny Angular delight:** render callbacks can separate DOM writes from layout reads into phases. That helps avoid forced-layout ping-pong when many components integrate browser measurements. They are a different concept from class lifecycle hooks. [Render callback phases](https://angular.dev/guide/components/lifecycle).

### Interview rehearsal

<details>
<summary>1. Why isn't ngOnInit a place to measure every DOM element?</summary>

Inputs are initialized, but the component's view is not the same as a completed browser render. Use a suitable view query and render callback for browser measurements, with server behavior considered separately.

</details>

<details>
<summary>2. Does takeUntilDestroyed guarantee there can be no leak?</summary>

It scopes a subscription to a destruction lifecycle. It does not automatically clean unrelated listeners, enforce a single subscription, or prevent a root-owned subscription from lasting the application's whole lifetime. Choose the correct owner first.

</details>

<details>
<summary>3. Why avoid globally preventing every keydown?</summary>

It breaks text editing, shortcuts, native control activation and assistive workflows. A shortcut handler should claim a narrow, documented set of events in an appropriate scope.

</details>

**Victory checkpoint:** remove the calculator with `@if`, prove its temporary resource stops, recreate it, and verify exactly one intended event handler responds.

## Worked interview walkthrough

**Interviewer:** How do you prevent keyboard callbacks from outliving a calculator?

**20-second answer:** Give every listener or subscription an owner and release it when that owner is destroyed.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | Read the lifecycle image from construction through active work to destruction. |
| **TRACE** | `create owner -> register handler -> process eligible key -> destroy owner -> release resource` |
| **EXAMPLE** | Mount the calculator, type 7*8= for 56, unmount it, then trigger keyboard activity and confirm no feature callback remains active. |
| **TRAP** | Passing a new arrow or a fresh bound function to removeEventListener does not remove the original handler. |
| **VERIFY** | Repeat mount/unmount; assert one activation per native Enter or Space and no interception inside an editable field. |

**Language bridge:** Explain lexical capture, callback identity and this before choosing a teardown API. Revisit [Chapter 00](00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.

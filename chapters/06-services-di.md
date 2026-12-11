# Chapter 06 — Services, dependency injection and feature-scoped state

**Goal:** understand injectors and provider scope by moving feature state out of the component. **Time:** 60–75 minutes.

## 1. Why a service now?

By Chapter 5, the controller owns the state, derives presentation data and handles input. History and persistence will add new consumers. A store service provides a cohesive boundary for that state. Keep parsing and reducer functions framework-independent. DI supplies instances and dependencies; it does not make ordinary algorithms better automatically.

Create `services/calculator-store.ts`:

```ts
import { Injectable, computed, signal } from '@angular/core';
import { INITIAL_STATE, MAX_LENGTH, reduce, isInputDisabled } from '../domain/calculator-state';
import type { CalculatorAction, CalculatorState } from '../domain/calculator-state';
import type { CalculatorButton } from '../models/calculator-button';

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

  dispatch(action: CalculatorAction): void {
    this.state.update(state => reduce(state, action));
  }

  isButtonDisabled(button: CalculatorButton): boolean {
    return isInputDisabled(this.state(), button);
  }
}
```

Use a private writable signal and expose read-only signals and commands. `asReadonly()` hides the signal's `.set()` and `.update()`, but does not deeply freeze its object value. Readonly domain types and immutable transitions still matter.

## 2. Provide the store at the feature boundary

Add `providers: [CalculatorStore]` to the calculator component metadata and import `inject` from Angular core. Remove its old private state and replace the display/error/full fields and event methods with:

```ts
private readonly store = inject(CalculatorStore);
readonly display = this.store.display;
readonly errorMessage = this.store.errorMessage;
readonly isDisplayFull = this.store.isDisplayFull;

isButtonDisabled(button: CalculatorButton): boolean {
  return this.store.isButtonDisabled(button);
}
onButtonClick(button: CalculatorButton): void {
  const action = actionFor(button);
  if (action) this.store.dispatch(action);
}
```

Keep theme, debug, status, character count and button config in the parent. Remove unused reducer and state imports; keep `actionFor`. A class-field initializer can call `inject()` because Angular constructs the class in an injection context. Calling `inject()` in an arbitrary event handler generally fails. Constructor injection remains a valid alternative: `constructor(private readonly store: CalculatorStore) {}`. If you retain the logging constructor, merge it rather than declare another constructor.

## 3. Understand injector hierarchies

Angular resolves a token through injector hierarchies, including element injectors and environment injectors. A provider at the calculator component creates a store scoped to that component instance and accessible to eligible descendants. A root-provided service (`@Injectable({ providedIn: 'root' })`) normally shares an instance throughout that application environment. `providers: [CalculatorStore]` is shorthand for a class provider. A service class can be a token; an interface cannot because TypeScript interfaces are erased at runtime.

Provider alternatives (illustrative):

```ts
{ provide: CalculatorStore, useClass: CalculatorStore }
// useValue: supply a fixed object, useful for test doubles
// useFactory: construct from dependencies, lazily on resolution
// useExisting: alias one token to another instance
```

`self`, `skipSelf`, `optional` and `host` alter lookup behavior; use them only when you have a clear scope requirement. Component `viewProviders` restrict visibility to the component's view rather than projected content; ordinary `providers` are appropriate here.

## 4. Experiment with lifetime

Temporarily render two `<app-calculator />` elements in `app.html`. Enter different expressions. They must be independent because each host provides its own store. Move the provider to application config temporarily and remove component providers; observe shared state. Restore feature-level scope. This is the Angular equivalent of selecting a lifetime/scope in a DI graph rather than making every object a singleton.

## 5. Lab and interview questions

- Check existing arithmetic and debug behavior after the migration.
- Add a public `reset()` command as a wrapper around dispatching `clear`; decide whether that API actually adds value.
- Why DI instead of `new CalculatorStore()`? Angular manages resolution, dependency construction, scope and lifecycle; tests can substitute dependencies.
- Why not provide every store at root? Independent feature instances could accidentally share state and root lifetime may be too long.
- What is an injection token? A runtime identity used for resolution, including non-class values through `InjectionToken`.
- Does `inject()` work outside class construction? Only in a valid injection context, e.g. provider factories or `runInInjectionContext`; ordinary callbacks are not automatically contexts.
- Is a service mandatory for all business logic? No; framework-independent pure functions often suffice.

**Commit:** `refactor(calculator): chapter 6 feature scoped store`

**References:** [DI essentials](https://angular.dev/essentials/dependency-injection), [hierarchical injectors](https://angular.dev/guide/di/hierarchical-dependency-injection), [providers](https://angular.dev/guide/di/dependency-injection-providers).

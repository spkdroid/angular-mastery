# Chapter 06 — Services, dependency injection and feature-scoped state

![Injector tree: two calculator component providers own two distinct store instances](../assets/infographics/06-injectors.svg)

> **Your unlock:** Predict which injector supplies an instance. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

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

## Senior workshop — Predict the instance before running the app

DI is a lookup system plus object ownership. The question is not just “Is this injectable?” but “Which injector answers this request, and how long does its instance live?” A root provider can be shadowed by a nearer component provider for the same token.

### Provider choices have different identity semantics

| Provider | Meaning | Interview trap |
|---|---|---|
| `useClass` | Construct the selected implementation | A second provider can construct a second instance |
| `useExisting` | Resolve another token as the same object | An alias, not a new object |
| `useValue` | Return the supplied value | A mutable object may be shared by all consumers |
| `useFactory` | Produce a value using dependencies | Resolution is scoped; not a fresh call on every injection |
| `multi: true` | Contribute to an array under a token | All consumers must expect the collection contract |

For example, `{ provide: ReadOnlyStore, useExisting: CalculatorStore }` can expose an alternative token backed by the existing store. `ReadOnlyStore` must be a real runtime token (a class or `InjectionToken`), not a TypeScript interface. Substituting `useClass: CalculatorStore` would construct a distinct instance under that provider.

### Injection context is synchronous

`inject()` works during Angular-managed construction and synchronous provider factories. Capturing a dependency before an asynchronous boundary is different from injecting afterward. This is an illustrative service pattern:

```ts
import { Injectable, InjectionToken, inject } from '@angular/core';

const LOG = new InjectionToken<(message: string) => void>('Log', {
  providedIn: 'root', factory: () => message => console.info(message),
});

@Injectable({ providedIn: 'root' })
export class Audit {
  private readonly log = inject(LOG);
  async record(): Promise<void> {
    await Promise.resolve();
    this.log('Saved'); // Dependency was captured during construction.
    // inject(LOG) here would have no automatic injection context.
  }
}
```

Even `runInInjectionContext` does not preserve the context across `await`. Constructor injection also works; choose clarity and consistency rather than treating `inject()` as a requirement for every class.

### Debugging mission: two calculators unexpectedly mirror each other

Check component providers, then application providers. Inspect the store obtained from each feature element's injector. If both point to one root instance, state sharing is expected. If the store is independent but reload behavior collides, check the storage key: DI isolation does not imply persistence isolation. This distinction becomes crucial in multi-tenant screens.

For SSR, think about the server request boundary too. Do not place one user's request state in a module-level mutable object. A provider graph must match request and application ownership, not merely make a test pass.

> **Tiny Angular delight:** two `InjectionToken('Settings')` calls create different tokens even though their descriptions match. The description is a debugging label; object identity determines resolution. [InjectionToken API](https://angular.dev/api/core/InjectionToken).

### Interview rehearsal

<details>
<summary>1. Why can TestBed.inject return a different store from the component?</summary>

It resolves from the test environment injector. The component may supply its own nearer provider. Ask the fixture's element injector for the actual component-scoped dependency when asserting instance state.

</details>

<details>
<summary>2. Does providedIn: 'root' guarantee one instance in every possible context?</summary>

It supplies a root-level provider in an application environment. Local overrides or separate application environments can create other instances. State the scope explicitly instead of calling every root service a universal singleton.

</details>

<details>
<summary>3. How do you break a circular dependency?</summary>

First revisit responsibilities and dependency direction. Extract a shared capability or pass intent through the feature owner. `forwardRef` can address some declaration-reference timing cases; it does not repair an actual runtime construction cycle.

</details>

**Boss challenge:** draw three component hosts and their providers, predict which consumers share a store, then validate reference equality in a fixture.

## Worked interview walkthrough

**Interviewer:** Why do two calculator instances unexpectedly share their expression?

**20-second answer:** The provider scope determines which consumers receive the same service instance.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | Use the injector-tree image: each component provider owns a distinct store. |
| **TRACE** | `calculator A provider -> store A; calculator B provider -> store B` |
| **EXAMPLE** | Provide CalculatorStore on each feature component. Enter 7 in A; B should retain 0. Move provision to the shared root to observe shared identity. |
| **TRAP** | Two independent stores can still collide if both persist to the same external storage key. |
| **VERIFY** | Assert instance identity and state isolation separately; investigate persistence as another boundary. |

**Language bridge:** A class is a runtime value. An interface is erased, so use an appropriate runtime token for an abstract dependency. Revisit [Chapter 00](00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.

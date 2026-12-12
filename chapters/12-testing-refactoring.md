# Chapter 12 — Testing, SOLID principles and final refactoring

![Test strategy: many pure tests, collaboration tests and selected real-browser flows](../assets/infographics/12-testing.svg)

> **Your unlock:** Test believable failures at useful boundaries. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

**Goal:** build a regression suite for the domain, Angular services, component contracts and complete user flows. **Time:** 90–120 minutes.

## 1. Testing strategy

Use Vitest in modern new Angular CLI projects; an older project may use Jasmine/Karma, so inspect `package.json` and `angular.json`. Run `npx ng test` and `npx ng build`. For a non-watch run, use `npx ng test --watch=false` where supported. Pure domain tests do not need `TestBed`; Angular service and component tests use it for DI and view rendering. End-to-end browser tests validate actual keyboard behavior and reloads that DOM emulators may not fully represent. Keep most arithmetic coverage in cheap pure tests.

## 2. Unit-test the parser

`domain/engine.spec.ts`:

```ts
import { describe, it, expect } from 'vitest';
import { evaluate, formatResult } from './engine';

describe('arithmetic engine', () => {
  it.each([
    ['2+3*4', 14], ['10-3-2', 5], ['8/4*2', 4],
    ['-5*2', -10], ['2*-3', -6], ['8%3', 2],
    ['.5+1.5', 2], ['1e-7*2', 2e-7], [' 2 + 3 ', 5],
  ] as const)('evaluates %s', (expression, expected) => {
    const result = evaluate(expression);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toBeCloseTo(expected, 12);
  });
  it.each(['', '1/0', '8%0', '1..2', '2+', '2abc', 'alert(1)', '1e999', '1e308*2', '(2+3)'])('rejects %s', expression => {
    expect(evaluate(expression).ok).toBe(false);
  });
  it('rounds display values intentionally', () => {
    expect(formatResult(0.1 + 0.2)).toBe('0.3');
  });
  it('bounds input size', () => expect(evaluate('9'.repeat(257)).ok).toBe(false));
});
```

Use table-driven tests for precedence and malformed inputs. Coverage is not correctness by itself: test meaningful boundaries, not only lines executed.

## 3. Test state transitions

`domain/calculator-state.spec.ts`:

```ts
import { describe, it, expect } from 'vitest';
import { INITIAL_STATE, MAX_LENGTH, reduce } from './calculator-state';
import type { CalculatorAction } from './calculator-state';

function play(...actions: CalculatorAction[]) {
  return actions.reduce(reduce, INITIAL_STATE);
}
describe('calculator reducer', () => {
  const sum: CalculatorAction[] = [
    { kind: 'digit', value: '2' }, { kind: 'operator', value: '+' },
    { kind: 'digit', value: '3' }, { kind: 'equals' },
  ];
  it('calculates and starts a fresh expression', () => {
    expect(play(...sum)).toEqual({ kind: 'result', expression: '5' });
    expect(play(...sum, { kind: 'digit', value: '7' })).toEqual({ kind: 'editing', expression: '7' });
  });
  it('chains from a result', () => {
    expect(play(...sum, { kind: 'operator', value: '*' }, { kind: 'digit', value: '4' }, { kind: 'equals' }).expression).toBe('20');
  });
  it('prevents duplicate decimals', () => {
    expect(play({ kind: 'decimal' }, { kind: 'decimal' }).expression).toBe('0.');
  });
  it('bounds input even when UI validation is bypassed', () => {
    const actions: CalculatorAction[] = Array.from({ length: MAX_LENGTH + 5 }, () => ({ kind: 'digit', value: '9' }));
    expect(play(...actions).expression).toHaveLength(MAX_LENGTH);
  });
  it('clears an error', () => {
    const state = play({ kind: 'operator', value: '/' }, { kind: 'digit', value: '0' }, { kind: 'equals' });
    expect(state.kind).toBe('error');
    expect(reduce(state, { kind: 'clear' })).toEqual(INITIAL_STATE);
  });
});
```

Add tests for backspace, leading zeros, trailing operator replacement, repeated equals and error recovery. Tests should assert externally observable state, not private methods. A reducer test is a useful analogue to a Kotlin ViewModel's pure state transition tests.

## 4. Test DI and history

`services/calculator-store.spec.ts`:

```ts
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, it, expect } from 'vitest';
import { CalculatorStore } from './calculator-store';

describe('CalculatorStore', () => {
  let store: CalculatorStore;
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [CalculatorStore] });
    store = TestBed.inject(CalculatorStore);
  });
  it('records only a successful calculation', () => {
    store.dispatch({ kind: 'digit', value: '2' });
    store.dispatch({ kind: 'operator', value: '+' });
    store.dispatch({ kind: 'digit', value: '3' });
    store.dispatch({ kind: 'equals' });
    store.dispatch({ kind: 'equals' });
    expect(store.display()).toBe('5');
    expect(store.history()).toHaveLength(1);
    expect(store.history()[0]).toMatchObject({ expression: '2+3', result: '5' });
    store.clearHistory();
    expect(store.history()).toEqual([]);
    expect(store.display()).toBe('5');
  });
  it('starts independently for each instance', () => {
    expect(store.display()).toBe('0');
    expect(store.history()).toEqual([]);
  });
});
```

To test component-scoped services, use `fixture.debugElement.injector.get(CalculatorStore)`; `TestBed.inject` resolves the testing environment injector and might return a different instance or fail. If deterministic timestamps become important, inject a clock token rather than mocking global time everywhere.

## 5. Test a reusable component contract

`components/calculator-key/calculator-key.spec.ts`:

```ts
import { TestBed } from '@angular/core/testing';
import { describe, it, expect, vi } from 'vitest';
import { CalculatorKey } from './calculator-key';
import type { CalculatorButton } from '../../models/calculator-button';

const key: CalculatorButton = { id: '7', label: '7', value: '7', type: 'number' };
describe('CalculatorKey', () => {
  it('emits the configured key and honors disabled', async () => {
    await TestBed.configureTestingModule({ imports: [CalculatorKey] }).compileComponents();
    const fixture = TestBed.createComponent(CalculatorKey);
    fixture.componentRef.setInput('button', key);
    const emitted = vi.fn();
    fixture.componentInstance.pressed.subscribe(emitted);
    await fixture.whenStable();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    expect(button.textContent?.trim()).toBe('7');
    button.click();
    expect(emitted).toHaveBeenCalledWith(key);
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();
    expect(button.disabled).toBe(true);
    button.click();
    expect(emitted).toHaveBeenCalledTimes(1);
  });
});
```

Use `setInput` to exercise Angular's real input-update mechanism. A required input must be supplied before rendering. Prefer `await fixture.whenStable()` in zoneless-aware tests; avoid forcing change detection to mask missing scheduling notifications. Older zone-based test setups may need their normal fixture initialization and change-detection pattern.

## 6. Integration test with a fake storage port

Replace the generated placeholder `calculator.spec.ts` with an integration test:

```ts
import { TestBed } from '@angular/core/testing';
import { describe, it, expect } from 'vitest';
import { Calculator } from './calculator';
import { CALCULATOR_STORAGE, STORAGE_KEY, decodeSaved } from './services/calculator-storage';
import type { StoragePort } from './services/calculator-storage';

describe('Calculator feature', () => {
  it('calculates through the UI and persists history', async () => {
    const memory = new Map<string, string>();
    const storage: StoragePort = {
      read: key => memory.get(key) ?? null,
      write: (key, value) => { memory.set(key, value); },
    };
    await TestBed.configureTestingModule({
      imports: [Calculator],
      providers: [{ provide: CALCULATOR_STORAGE, useValue: storage }],
    }).compileComponents();
    const fixture = TestBed.createComponent(Calculator);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;
    for (const label of ['2', 'Add', '3', 'Calculate result']) {
      const button = root.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`);
      expect(button).not.toBeNull();
      button!.click();
      await fixture.whenStable();
    }
    expect(root.querySelector('app-calculator-display')?.textContent?.trim()).toBe('5');
    const saved = decodeSaved(memory.get(STORAGE_KEY) ?? null);
    expect(saved.history[0]).toMatchObject({ expression: '2+3', result: '5' });
  });
});
```

This test uses the real reducer, store and child components, substituting only the external storage boundary. Update the generated `app.spec.ts` as well: the starter assertions may expect the original welcome UI. Assert the new heading and calculator host instead.

Additional tests to write: `decodeSaved(null)`, corrupted JSON, unsupported version, duplicate IDs, invalid timestamps/results; a failing storage port; keyboard mapping using `actionFromKey`; filter input not triggering calculator actions; actual browser reload; multiple independent feature providers with separate storage keys if you add instance persistence. Test accessibility by navigating only with Tab, Enter, Space and Escape, using visible focus and descriptive labels. Screen-reader announcements should be understandable; consider reducing announcements if every digit becomes noisy.

## 7. Final architecture review

```text
features/calculator/
  calculator.ts / .html / .scss / .spec.ts
  components/
    calculator-key/
    calculator-display/
    calculator-history/
    calculator-panel/
  constants/calculator-buttons.ts
  models/calculator-button.ts
  models/history-entry.ts
  domain/engine.ts / engine.spec.ts
  domain/calculator-state.ts / calculator-state.spec.ts
  services/calculator-store.ts / calculator-store.spec.ts
  services/calculator-storage.ts
  directives/calculator-keyboard.ts
  pipes/expression-format.ts
```

- Single responsibility: parser evaluates, reducer transitions, store orchestrates state, components render, directive translates keyboard input, storage persists.
- Open/closed: adding a key often changes configuration and a deliberate action handler rather than copying UI markup. Avoid overclaiming: new arithmetic grammar still requires domain changes.
- Liskov substitution: alternate storage implementations must honor the port's contract; callers handle failures consistently.
- Interface segregation: storage exposes only read/write; child inputs are small and typed.
- Dependency inversion: the feature depends on `StoragePort`, not a concrete browser implementation. Domain functions depend on no Angular infrastructure.

Do a cleanup pass: remove logs and experiments, unused imports, duplicate CSS, obsolete specs and unsafe evaluator code. Keep public APIs small. Do not introduce a generic repository or global event bus without a real need. Run `npx ng build` and the test suite, and document known limitations.

## 8. Final acceptance matrix

| Scenario | Expected |
|---|---|
| Numeric keypad and keyboard | Both dispatch the same actions |
| Precedence / remainder | `2+3*4=14`, `8%3=2` |
| Invalid expression / division by zero | Error, no history entry |
| Result chaining / next number | Consistent reducer transitions |
| History and theme reload | Persist; expression resets |
| Corrupt or unavailable storage | Safe defaults or warning; calculator works |
| Filter / recall / clear history | Correct data and stable identity |
| Tab, focus, native button activation | Usable without mouse |
| Test / production build | Successful locally |

## 9. Senior interview recap

1. What makes the engine testable? Pure functions, explicit grammar, structured results, no Angular or browser dependency.
2. Why mock storage rather than the store? Preserve actual business logic in integration tests, replacing only an external boundary.
3. Why not test everything via browser clicks? Browser tests are slower and less diagnostic; pure tests cover many more edge cases cheaply.
4. How do you verify OnPush? Test with real input/signal notifications and profile view checks rather than relying only on manually triggered detection.
5. How do you protect against regression? Test state transitions, errors, public component contracts and critical cross-component flows; run in CI.
6. What is an architectural trade-off here? Feature scope improves isolation but a shared persistence key limits multi-instance use; rounding and remainder semantics are explicit choices.

**Commit:** `test(calculator): chapter 12 regression suite and architecture cleanup`

**References:** [testing overview](https://angular.dev/guide/testing), [testing services](https://angular.dev/guide/testing/services), [component testing](https://angular.dev/guide/testing/components-basics), [zoneless testing](https://angular.dev/guide/zoneless).

## Next project

Move to Task Management. Reuse the lessons on standalone component contracts, DI scope, reactive state and testable domain logic while adding routing, HTTP, reactive forms, RxJS and asynchronous state. Keep the calculator as a reference project, not as a dependency of the next app.

## Verification of the supplied examples

The original edition reported 26 pure-engine smoke assertions. This illustrated edition adds a runnable Angular teaching demo with source synchronized from the chapter examples, strict template compilation, Vitest tests and real-browser checks. The demo shell adds instrumentation and visual styling; it is not a verbatim assembly of every chapter exercise. See the [verification record](../verification.md) for the executed commands, results and remaining exercise boundaries.

## Senior workshop — Tests should detect a believable mistake

A useful regression test would fail if someone made a plausible bug. It should also tell the next engineer which behavior broke. Testing only that a component exists or spying on a private helper gives weaker protection than exercising its public contract.

### Build a risk-based test map

| Risk | Best first layer | Example assertion |
|---|---|---|
| Precedence or parsing regression | Pure unit test | `2+3*4` produces 14 |
| Invalid state transition | Reducer test | Repeated equals is a no-op |
| Wrong provider scope | Fixture/DI test | Two feature stores are distinct |
| Input/output contract breaks | Component test | Configured key emits once |
| Malformed persisted bytes | Decoder test | Invalid records are discarded |
| Browser default action collision | Browser test | Enter on a key activates once |
| Reload durability breaks | Browser flow | History survives reload |

Unit, integration and end-to-end are boundaries of collaboration, not labels for assertion count. A fixture using the real reducer/store and fake storage is a useful integration test because it preserves the collaboration you need to trust.

### Make nondeterminism injectable

If history tests depend on exact time, replace `Date.now()` in the store with an injected clock capability. If IDs become random, inject a generator. Tests can then supply deterministic values without globally changing time for unrelated behavior. Keep this proportionate: asserting a timestamp is finite does not require redesigning the app.

For async tests, wait for the real condition. `fixture.whenStable()` lets the configured Angular scheduler finish known work; it does not resolve an arbitrary external request you never completed. Flush a fake HTTP request through the HTTP testing controller. Avoid sleeping for a guessed duration. In browser tests, wait for visible outcomes or a deterministic network boundary.

### Debugging mission: tests pass only with detectChanges everywhere

Ask whether the application actually sends a scheduling notification. A forced fixture check can make a stale zoneless UI appear correct. Use real input updates (`setInput`), user events and signal changes, then wait for stability. Keep a browser-level check for default keyboard actions and persistence. The goal is confidence in the shipping interaction, not making a fixture refresh by any means necessary.

### Architecture review as a five-minute interview

Describe the user action, ownership, domain transition, side effect and failure recovery. For the calculator: a typed key event reaches the controller, the feature store invokes the pure reducer, a successful transition adds bounded history, and a persistence effect writes through a replaceable port. Invalid expressions produce errors without a history record. Storage failure preserves calculation.

Explain the trade-offs: local storage is not multi-user synchronization, binary floating point is not exact decimal finance, and the keyboard grammar is intentionally narrower than the engine's unary grammar. A credible senior answer includes limits and an evolution path.

> **Tiny testing delight:** a single table-driven parser test can document many rules more clearly than a page of duplicated setup. The value comes from the cases you choose, not the number of lines or the coverage badge.

### Interview rehearsal

<details>
<summary>1. What does 100% line coverage fail to prove?</summary>

It does not prove meaningful assertions, correct boundary cases, real browser behavior, accessible interactions or absence of races. Mutation testing can probe assertion strength, but start with explicit risks and believable failure cases.

</details>

<details>
<summary>2. What should be mocked in a feature integration test?</summary>

Replace external or nondeterministic boundaries such as storage, clock or transport. Keep the reducer, store and child contracts real when their collaboration is the behavior under test. Mocking every collaborator can leave only assumptions being tested.

</details>

<details>
<summary>3. How do you answer “Design a large Angular application”?</summary>

Clarify product requirements and constraints first. Propose feature boundaries, route/loading strategy, state ownership, API contracts, authorization enforcement, accessibility, rendering mode and observability. Walk through one failure path and explain a test strategy. Then discuss team and deployment trade-offs rather than listing libraries.

</details>

**Final boss:** take the timed mock interview in the field guide. For every answer, give a mechanism, a calculator example, a trade-off and a way to verify it. Being able to investigate an unfamiliar question is part of readiness.

## Worked interview walkthrough

**Interviewer:** Which tests would catch a broken calculator without making every test a browser journey?

**20-second answer:** Put detailed arithmetic and transition cases in pure tests, collaboration at component/service boundaries, and critical native interactions in browser checks.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | Use the testing image: pure base, collaboration middle, selected browser flows. |
| **TRACE** | `risk -> smallest real boundary -> action/input -> observable assertion -> intentional fault detected` |
| **EXAMPLE** | A pure test checks 2+3*4=14; an integration test checks a valid calculation creates history; a browser check validates native Enter activates once. |
| **TRAP** | Mocking the actual reducer can make a test pass while the real calculation is broken. |
| **VERIFY** | Temporarily introduce a believable fault locally, confirm the relevant assertion fails, then restore it and run the suite. |

**Language bridge:** Explain pure functions, typed boundary data and deterministic inputs before choosing a test tool. Revisit [Chapter 00](00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.

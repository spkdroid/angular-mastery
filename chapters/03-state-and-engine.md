# Chapter 03 — Strongly typed state and a safe calculation engine

![State machine: editing evaluates to a result or error, with explicit fresh-entry, chaining and recovery actions](../assets/infographics/03-state-machine.svg)

> **Your unlock:** Defend every state transition. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

**Goal:** remove `eval`, isolate domain logic and model transitions explicitly. **Time:** 90–120 minutes.

## 1. Separate domain from framework

Create `domain/engine.ts` and `domain/calculator-state.ts` inside the calculator feature. A pure function depends only on its inputs, returns a result and has no observable side effects. Neither file imports Angular. That makes the domain portable, deterministic and easy to test. A discriminated union models allowed alternatives (similar to Kotlin sealed interfaces); narrowing by `kind` gives the compiler knowledge of the payload.

Use these rules: arithmetic precedence, unary plus/minus, decimals, `%` as remainder, no parentheses, maximum input length 24 for keypad input, finite numbers only. An expression may temporarily end in an operator during editing. Scientific notation is accepted by the engine because JavaScript may display results in that format. This is not a financial-grade decimal engine; binary floating-point rounding is expected.

## 2. Implement the tokenizer and parser

`domain/engine.ts` (complete file):

```ts
export type Evaluation =
  | { readonly ok: true; readonly value: number }
  | { readonly ok: false; readonly message: string };

type Token = { kind: 'number'; value: number } |
  { kind: 'operator'; value: '+' | '-' | '*' | '/' | '%' };

function tokenize(source: string): Token[] {
  if (source.length > 256) throw new Error('Expression too long');
  const tokens: Token[] = [];
  const pattern = /\s*(?:(\d+(?:\.\d*)?|\.\d+)([eE][+-]?\d+)?|([+*/%\-]))/y;
  let offset = 0;
  while (offset < source.length) {
    if (!source.slice(offset).trim()) break;
    pattern.lastIndex = offset;
    const match = pattern.exec(source);
    if (!match) throw new Error('Invalid character or number');
    offset = pattern.lastIndex;
    if (match[1] !== undefined) {
      const value = Number(match[1] + (match[2] ?? ''));
      if (!Number.isFinite(value)) throw new Error('Number out of range');
      tokens.push({ kind: 'number', value });
    } else {
      const value = match[3] as '+' | '-' | '*' | '/' | '%';
      tokens.push({ kind: 'operator', value });
    }
  }
  return tokens;
}

export function evaluate(expression: string): Evaluation {
  try {
    const tokens = tokenize(expression);
    let index = 0;
    const operator = () => {
      const t = tokens[index];
      return t?.kind === 'operator' ? t.value : undefined;
    };
    function atom(): number {
      let sign = 1;
      while (operator() === '+' || operator() === '-') {
        if (operator() === '-') sign = -sign;
        index++;
      }
      const t = tokens[index++];
      if (t?.kind !== 'number') throw new Error('Expected a number');
      return sign * t.value;
    }
    function term(): number {
      let value = atom();
      while (operator() === '*' || operator() === '/' || operator() === '%') {
        const op = operator(); index++;
        const rhs = atom();
        if ((op === '/' || op === '%') && rhs === 0) throw new Error('Division by zero');
        value = op === '*' ? value * rhs : op === '/' ? value / rhs : value % rhs;
        if (!Number.isFinite(value)) throw new Error('Result out of range');
      }
      return value;
    }
    let value = term();
    while (operator() === '+' || operator() === '-') {
      const op = operator(); index++;
      const rhs = term();
      value = op === '+' ? value + rhs : value - rhs;
      if (!Number.isFinite(value)) throw new Error('Result out of range');
    }
    if (index !== tokens.length) throw new Error('Unexpected token');
    return { ok: true, value };
  } catch (error) {
    return { ok: false, message: error instanceof Error ? error.message : 'Invalid expression' };
  }
}

export function formatResult(value: number): string {
  // Display precision policy, not exact decimal arithmetic.
  return String(Number(value.toPrecision(12)));
}
```

The sticky regex must match at the current offset; unlike collecting regex matches indiscriminately, it does not skip invalid characters. The parser consumes atoms, then multiplicative terms, then additive expressions. Each binary level is left-associative. For `2+3*4`, `term()` consumes `3*4` before addition, producing 14. The parser checks that no tokens remain. No dynamic JavaScript execution is used. Token storage and parser traversal are O(n), but repeated suffix slicing/trimming in this simple tokenizer can produce O(n²) character work; the 256-character limit bounds it. A cursor scanner would be appropriate if this limit were removed. Adding parentheses later needs a nested-expression rule and a depth limit.

## 3. Model the state machine

`domain/calculator-state.ts`:

```ts
import type { CalculatorButton, Digit, Operator } from '../models/calculator-button';
import { evaluate, formatResult } from './engine';

export const MAX_LENGTH = 24;
export type CalculatorState =
  | { readonly kind: 'editing'; readonly expression: string }
  | { readonly kind: 'result'; readonly expression: string }
  | { readonly kind: 'error'; readonly expression: string; readonly message: string };
export type CalculatorAction =
  | { readonly kind: 'digit'; readonly value: Digit }
  | { readonly kind: 'operator'; readonly value: Operator }
  | { readonly kind: 'decimal' | 'clear' | 'backspace' | 'equals' };
export const INITIAL_STATE: CalculatorState = { kind: 'editing', expression: '0' };

export function actionFor(button: CalculatorButton): CalculatorAction | undefined {
  switch (button.type) {
    case 'number':
      return /^[0-9]$/.test(button.value) ? { kind: 'digit', value: button.value as Digit } : undefined;
    case 'operator':
      return /^[+*/%\-]$/.test(button.value) ? { kind: 'operator', value: button.value as Operator } : undefined;
    case 'decimal': return { kind: 'decimal' };
    case 'equals': return { kind: 'equals' };
    case 'action':
      return button.value === 'clear' || button.value === 'backspace' ? { kind: button.value } : undefined;
  }
}

export function reduce(state: CalculatorState, action: CalculatorAction): CalculatorState {
  const current = state.expression;
  const editing = (expression: string): CalculatorState =>
    expression.length <= MAX_LENGTH ? { kind: 'editing', expression } : state;
  switch (action.kind) {
    case 'clear': return INITIAL_STATE;
    case 'backspace': {
      if (state.kind === 'result' && /e/i.test(current)) return INITIAL_STATE;
      const next = current.slice(0, -1);
      return editing(next === '-' || !next ? '0' : next);
    }
    case 'equals': {
      if (state.kind !== 'editing') return state;
      const result = evaluate(current);
      return result.ok
        ? { kind: 'result', expression: formatResult(result.value) }
        : { kind: 'error', expression: current, message: result.message };
    }
    case 'digit': {
      if (state.kind !== 'editing') return editing(action.value);
      // Do not grow unnecessary zero prefixes in an operand; e± is not an operator boundary.
      const next = /(^|[+*/%\-])0$/.test(current) && !/[eE][+-]0$/.test(current)
        ? current.slice(0, -1) + action.value : current + action.value;
      return editing(next);
    }
    case 'decimal': {
      if (state.kind !== 'editing') return editing('0.');
      const last = current.match(/(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/)?.[0];
      if (last?.includes('.') || /e/i.test(last ?? '')) return state;
      return editing(current + (last ? '.' : '0.'));
    }
    case 'operator': {
      if (state.kind === 'error') return state;
      const next = /[+*/%\-]$/.test(current)
        ? current.slice(0, -1) + action.value : current + action.value;
      return editing(next);
    }
  }
}

export function isInputDisabled(state: CalculatorState, button: CalculatorButton): boolean {
  return state.kind === 'editing' && state.expression.length >= MAX_LENGTH &&
    (button.type === 'number' || button.type === 'decimal');
}
```

The UI replaces a pending binary operator rather than letting users type a second unary operator after it; the parser itself supports unary signs. After a result, a digit begins a new expression, an operator chains from the result, and repeated equals is a no-op. After an error, a digit/decimal starts fresh, AC resets and backspace allows correction. The reducer is the final guard for length even if a keyboard or future UI bypasses the disabled button. Result backspace on scientific notation resets by design to avoid editing exponent fragments. Rounding to 12 significant digits is the explicit display/chaining policy.

## 4. Connect the reducer to Angular

In `calculator.ts`, import `INITIAL_STATE`, `reduce`, `actionFor`, `isInputDisabled`, `MAX_LENGTH` and `CalculatorState` from `./domain/calculator-state`. Replace writable display/error signals and old arithmetic handlers with the following members; retain theme, debug, computed character count/font/status, metadata and template.

```ts
private readonly state = signal<CalculatorState>(INITIAL_STATE);
readonly display = computed(() => this.state().expression);
readonly errorMessage = computed(() => {
  const state = this.state();
  return state.kind === 'error' ? state.message : '';
});
readonly maxDisplayLength = MAX_LENGTH;
// Replace the old isDisplayFull computed so result length does not prevent a new entry.
readonly isDisplayFull = computed(() => this.state().kind === 'editing' && this.characterCount() >= MAX_LENGTH);

isButtonDisabled(button: CalculatorButton): boolean {
  return isInputDisabled(this.state(), button);
}
onButtonClick(button: CalculatorButton): void {
  const action = actionFor(button);
  if (action) this.state.update(state => reduce(state, action));
}
```

Remove `calculate()`, `appendDigit`, `appendOperator`, `appendDecimal` and any old `eval` usage. The component is now responsible for translating UI events and exposing reactive view state; the domain handles rules. No service yet: a pure function does not need DI merely to be called.

## 5. Lab and acceptance criteria

| Input | Expected |
|---|---|
| `2+3*4` | `14` |
| `10-3-2` | `5` |
| `-5*2` (engine directly) | `-10` |
| `8%3` | `2` |
| `0.1+0.2` | approximately `0.3`, displayed `0.3` |
| `1/0`, `2+`, `1..2`, `2abc`, `alert(1)` | structured error |
| `2+3`, equals, `*4`, equals | `20` |
| `2+3`, equals, `7` | `7` |

Implement a small transition table on paper. Add a sign-change action as an optional challenge; decide how it interacts with the current operand, result and operator. Write the tests before changing the reducer. Search your project for `eval(` and `new Function` and remove executable usages.

## 6. Interview questions

1. Why a discriminated union? It prevents inconsistent state combinations and supports narrowing.
2. Why pure functions instead of Angular services for parsing? The algorithm needs no lifecycle, injected dependency or reactive ownership.
3. Why tokenizer plus parser? Tokenization validates the input language; parsing defines structure and precedence.
4. Why a reducer? All events share a deterministic transition path, including keyboard events later.
5. Why not use `Number.isNaN` alone? Infinity also needs to be rejected; `Number.isFinite` captures both.
6. Why are floating-point results approximate? JavaScript numbers use binary floating-point; exact decimal arithmetic needs a different representation/library.

**Commit:** `feat(calculator): chapter 3 typed state and safe parser`

## Senior workshop — Make invalid states difficult to express

![Real Angular teaching demo reporting division by zero while preserving successful history](../assets/screenshots/calculator-error.png)

*A designed error state in the runnable companion: failure changes the display contract, while successful history remains intact.*

The engine, reducer and Angular component answer different questions: “What does this expression mean?”, “What state follows this action?”, and “How does the user see and change that state?” Keeping those questions separate makes an interview design easier to defend and a production bug easier to locate.

### Read the state machine as a contract

| Current state | Action | Next state | Invariant |
|---|---|---|---|
| Editing `2+3` | Equals | Result `5` | Evaluate once |
| Result `5` | Digit `7` | Editing `7` | New number starts fresh |
| Result `5` | Operator `*` | Editing `5*` | Chain from displayed result |
| Error `1/0` | Operator `+` | Same error | Do not accidentally continue |
| Error `1/0` | Digit `8` | Editing `8` | Explicit recovery |
| Any | Clear | Editing `0` | Universal reset |

A union is stronger than `isError`, `isResult` and `isEditing` booleans because those booleans permit contradictory combinations. It is still only as strong as its payloads: an arbitrary string can contain an invalid expression. Runtime boundaries and transition tests remain necessary.

For a new union designed for exhaustive handling, use an explicit `never` assertion:

```ts
function assertNever(value: never): never {
  throw new Error(`Unhandled variant: ${JSON.stringify(value)}`);
}

type Phase = { kind: 'editing' } | { kind: 'result' } | { kind: 'error' };
function label(phase: Phase): string {
  switch (phase.kind) {
    case 'editing': return 'Keep going';
    case 'result': return 'Calculated';
    case 'error': return 'Try again';
    default: return assertNever(phase);
  }
}
```

Add `{ kind: 'loading' }` to this experimental union and watch compilation reveal the missing branch. This is especially useful for request states later. It does not turn arbitrary runtime JSON into a trusted union.

### Parser design discussion

The grammar has an ordering: atom → multiplication/division/remainder → addition/subtraction. A chain such as `10-3-2` groups left, yielding 5. Unary signs are consumed inside atoms. Parentheses would introduce nested expressions; exponentiation would need a deliberate precedence and associativity policy. Never bolt either on with a global string replacement.

The input limit bounds work, but the supplied tokenizer repeatedly slices and trims the remaining suffix. Its conservative worst-case character-processing cost can therefore be quadratic in input length; the fixed 256-character cap makes the practical workload tiny. A cursor scanner that examines each character a bounded number of times is preferable if the cap is removed. Token storage and the parser's traversal are linear in token count. This distinction is a good example of checking a complexity claim against implementation details.

**Debugging mission:** `0.1+0.2` displays `0.3`; does this prove exact arithmetic? No. Formatting rounds the display and subsequent chaining uses that formatted result. For a money workflow, clarify scale, rounding mode, currency rules and whether scaled integers or a decimal implementation is required. For integers, also consider the safe-integer limit even when values are finite.

> **Tiny JavaScript delight:** `%` is remainder, so `-8 % 3` is `-2`. It is not automatically mathematical modulo or a calculator percentage key. The UI symbol cannot define the domain semantics for you. [MDN remainder reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder).

### Interview rehearsal

<details>
<summary>1. Why keep the length guard in the reducer if buttons are disabled?</summary>

The reducer is shared by keyboard actions, tests and future interfaces. UI affordances improve feedback but cannot enforce a domain invariant for every caller. Enforce the rule at the transition boundary too.

</details>

<details>
<summary>2. Why return a result union instead of throwing for invalid expressions?</summary>

Invalid user input is expected. An explicit success/error result makes recovery part of the caller's contract. Unexpected infrastructure failures may still use exceptions; choose based on the boundary and expected failure modes.

</details>

<details>
<summary>3. Would you move the parser into an injectable service?</summary>

Only if it acquired a real dependency or policy requiring substitution. Pure functions already compose and test well. Wrapping an algorithm in DI without a need adds indirection without improving its guarantees.

</details>

**Victory checkpoint:** defend each state transition, explain precision policy, and propose three adversarial parser inputs before looking at the tests.

## Worked interview walkthrough

**Interviewer:** How would you evaluate 2+3*4 without eval and recover from division by zero?

**20-second answer:** Tokenize a restricted grammar, respect operator precedence, and express valid and failed evaluation as explicit state transitions.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | Use the state-machine image: editing leads to result or error. |
| **TRACE** | `2+3*4 -> tokens -> multiplication first -> addition -> result 14 -> new digit starts editing` |
| **EXAMPLE** | Enter 2+3*4= for 14. Then enter 1/0= for an error; entering 7 should recover into a fresh expression. |
| **TRAP** | Executing the input as JavaScript accepts a much broader language than arithmetic. |
| **VERIFY** | Check precedence, rejected tokens, zero division, and the digit-after-error transition at pure function boundaries. |

**Language bridge:** Use the Chapter 00 discriminated-union and exhaustive-switch vocabulary to explain state invariants. Revisit [Chapter 00](00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.

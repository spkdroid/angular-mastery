# Chapter 03 — Strongly typed state and a safe calculation engine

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

The sticky regex must match at the current offset; unlike collecting regex matches indiscriminately, it does not skip invalid characters. The parser consumes atoms, then multiplicative terms, then additive expressions. Each binary level is left-associative. For `2+3*4`, `term()` consumes `3*4` before addition, producing 14. The parser checks that no tokens remain. No dynamic JavaScript execution is used. With the length guard, scanning and evaluation use O(n) time and O(n) token storage (bounded here). Adding parentheses later needs a nested-expression rule and a depth limit.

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

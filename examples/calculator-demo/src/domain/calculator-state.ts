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

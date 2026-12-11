import { describe, expect, it } from 'vitest';
import { evaluate, formatResult } from './domain/engine';
import { INITIAL_STATE, MAX_LENGTH, reduce } from './domain/calculator-state';
import type { CalculatorAction } from './domain/calculator-state';
import { decodeSaved, DEFAULT_SAVED } from './services/calculator-storage';
import { actionFromKey } from './directives/calculator-keyboard';

const play = (...actions: CalculatorAction[]) => actions.reduce(reduce, INITIAL_STATE);
const sum: CalculatorAction[] = [{ kind: 'digit', value: '2' }, { kind: 'operator', value: '+' }, { kind: 'digit', value: '3' }, { kind: 'equals' }];
describe('chapter engine', () => {
  it.each([
    ['2+3*4', 14], ['10-3-2', 5], ['8/4*2', 4], ['-5*2', -10], ['2*-3', -6],
    ['8%3', 2], ['-8%3', -2], ['.5+1.5', 2], ['1e-7*2', 2e-7], [' 2 + 3 ', 5],
  ] as const)('evaluates %s', (expression, expected) => {
    const result = evaluate(expression);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toBeCloseTo(expected, 12);
  });
  it.each(['', '1/0', '8%0', '1..2', '2+', '2abc', 'alert(1)', '1e999', '1e308*2', '(2+3)', '9'.repeat(257)])('rejects %s', input => {
    expect(evaluate(input).ok).toBe(false);
  });
  it('formats the stated precision policy', () => { expect(formatResult(0.1 + 0.2)).toBe('0.3'); });
});
describe('chapter transitions', () => {
  it('begins a new expression after a result', () => {
    expect(play(...sum, { kind: 'digit', value: '7' })).toEqual({ kind: 'editing', expression: '7' });
  });
  it('chains from a displayed result', () => {
    expect(play(...sum, { kind: 'operator', value: '*' }, { kind: 'digit', value: '4' }, { kind: 'equals' }).expression).toBe('20');
  });
  it('ignores repeated equals', () => { const state = play(...sum); expect(reduce(state, { kind: 'equals' })).toBe(state); });
  it('normalizes leading zeros', () => { expect(play({ kind: 'digit', value: '0' }, { kind: 'digit', value: '5' }).expression).toBe('5'); });
  it('does not add a second decimal', () => { expect(play({ kind: 'decimal' }, { kind: 'decimal' }).expression).toBe('0.'); });
  it('replaces a pending operator', () => { expect(play({ kind: 'operator', value: '+' }, { kind: 'operator', value: '*' }).expression).toBe('0*'); });
  it('guards length when the UI is bypassed', () => {
    const actions: CalculatorAction[] = Array.from({ length: MAX_LENGTH + 8 }, () => ({ kind: 'digit', value: '9' }));
    expect(play(...actions).expression).toHaveLength(MAX_LENGTH);
  });
  it('recovers from errors and resets', () => {
    const error = play({ kind: 'operator', value: '/' }, { kind: 'digit', value: '0' }, { kind: 'equals' });
    expect(error.kind).toBe('error');
    expect(reduce(error, { kind: 'operator', value: '+' })).toBe(error);
    expect(reduce(error, { kind: 'digit', value: '8' })).toEqual({ kind: 'editing', expression: '8' });
    expect(reduce(error, { kind: 'clear' })).toEqual(INITIAL_STATE);
  });
  it('backspaces scientific results to zero', () => { expect(reduce({ kind: 'result', expression: '1e-7' }, { kind: 'backspace' })).toEqual(INITIAL_STATE); });
});
describe('chapter storage decoder', () => {
  const entry = { id: 1, expression: '2+3', result: '5', timestamp: 1000 };
  const saved = (history: unknown[], version = 1) => JSON.stringify({ version, theme: 'light', history });
  it.each([null, '', '{broken', 'null', '[]', 'x'.repeat(100001)])('uses defaults for invalid raw data', raw => { expect(decodeSaved(raw)).toEqual(DEFAULT_SAVED); });
  it('rejects unsupported versions', () => { expect(decodeSaved(saved([entry], 2))).toEqual(DEFAULT_SAVED); });
  it('restores known fields and deduplicates IDs', () => { expect(decodeSaved(saved([entry, entry])).history).toEqual([entry]); });
  it('skips invalid results, IDs and timestamps', () => {
    expect(decodeSaved(saved([{ ...entry, result: 'Infinity' }, { ...entry, id: -2 }, { ...entry, timestamp: 9e15 }])).history).toEqual([]);
  });
  it('bounds record count', () => { expect(decodeSaved(saved(Array.from({ length: 105 }, (_, n) => ({ ...entry, id: n + 1 })))).history).toHaveLength(100); });
});
describe('chapter keyboard mapping', () => {
  it.each(['0', '7', '9'])('maps digit %s', key => { expect(actionFromKey(key)).toEqual({ kind: 'digit', value: key }); });
  it.each(['+', '-', '*', '/', '%'])('maps operator %s', key => { expect(actionFromKey(key)).toEqual({ kind: 'operator', value: key }); });
  it.each(['Enter', '='])('maps evaluation %s', key => { expect(actionFromKey(key)).toEqual({ kind: 'equals' }); });
  it.each(['a', 'Tab', 'ArrowLeft'])('ignores %s', key => { expect(actionFromKey(key)).toBeUndefined(); });
});

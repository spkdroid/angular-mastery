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

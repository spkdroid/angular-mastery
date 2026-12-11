import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import type { CalculatorButton } from '../models/calculator-button';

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

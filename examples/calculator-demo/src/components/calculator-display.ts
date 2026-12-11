import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-calculator-display', standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="display" [style.font-size.px]="fontSize()" aria-live="polite">{{ value() }}</div>
    @if (error()) { <p class="error" role="alert">{{ error() }}</p> }
  `,
  styles: `
    .display { background: var(--display-bg, #27272a); color: var(--text-color, white);
      padding: 20px; text-align: right; border-radius: 8px; margin-bottom: 16px;
      overflow-wrap: anywhere; font-variant-numeric: tabular-nums; }
    .error { color: #ef4444; overflow-wrap: anywhere; }
  `,
})
export class CalculatorDisplay {
  readonly value = input.required<string>();
  readonly error = input('');
  readonly fontSize = computed(() => {
    const length = this.value().length;
    return length > 20 ? 20 : length > 12 ? 28 : 40;
  });
}

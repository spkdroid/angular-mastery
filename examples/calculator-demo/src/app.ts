import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { CALCULATOR_BUTTONS } from './constants/calculator-buttons';
import type { CalculatorButton } from './models/calculator-button';
import type { HistoryEntry } from './models/history-entry';
import { actionFor } from './domain/calculator-state';
import type { CalculatorAction } from './domain/calculator-state';
import { CalculatorStore } from './services/calculator-store';
import { CALCULATOR_STORAGE, STORAGE_KEY, decodeSaved } from './services/calculator-storage';
import { CalculatorKey } from './components/calculator-key';
import { CalculatorDisplay } from './components/calculator-display';
import { CalculatorHistory } from './components/calculator-history';
import { CalculatorKeyboard } from './directives/calculator-keyboard';

@Component({
  selector: 'app-root',
  imports: [CalculatorKey, CalculatorDisplay, CalculatorHistory, CalculatorKeyboard],
  providers: [CalculatorStore],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.night]': "theme() === 'dark'" },
  template: `
    <header class="topbar"><a class="brand" href="#">A<span>✦</span></a><span>ANGULAR MASTERY <b>/ SIGNAL LAB</b></span>
      <button type="button" class="theme" (click)="toggleTheme()">{{ theme() === 'dark' ? '☀ Light mode' : '☾ Dark mode' }}</button></header>
    <main>
      <div class="eyebrow">THE CALCULATOR ADVENTURE · CHAPTERS 01–12</div>
      <h1>Small app.<br /><em>Big ideas.</em></h1>
      <p class="intro">Type a calculation. Follow the state. Watch Angular click.</p>
      <div class="lab-layout">
        <section class="calculator" aria-label="Calculator" tabindex="0" appCalculatorKeyboard (calculatorKey)="dispatch($event)">
          <div class="section-label"><span>YOUR PLAYGROUND</span><span class="badge">● {{ store.snapshot().kind }}</span></div>
          <app-calculator-display [value]="store.display()" [error]="store.errorMessage()" />
          <div class="keypad">@for (key of keys; track key.id) {
            <app-calculator-key [button]="key" [disabled]="store.isButtonDisabled(key)" (pressed)="press($event)" />
          }</div>
          <p class="hint">Focus this panel · type 2+3*4= · Esc to reset</p>
        </section>
        <aside class="inspector" aria-label="Live state inspector">
          <div class="section-label"><span>UNDER THE HOOD</span><span class="live">LIVE</span></div>
          <h2>Meet your reactive graph.</h2>
          <div class="graph-node"><span>01 / SOURCE</span><strong>state</strong><code>{{ store.snapshot().kind }}: {{ store.display() }}</code></div>
          <div class="connector">↓ &nbsp; computed derivation</div>
          <div class="graph-node mint"><span>02 / DERIVED</span><strong>characterCount</strong><code>{{ characters() }} {{ characters() === 1 ? 'character' : 'characters' }}</code></div>
          <div class="connector">↓ &nbsp; template binding</div>
          <div class="graph-node yellow"><span>03 / VIEW</span><strong>display</strong><code>{{ store.display() }}</code></div>
          <div class="last-action"><span>LAST DISPATCHED ACTION</span><code>{{ lastAction() }}</code></div>
        </aside>
      </div>
      @if (warning()) { <p role="status">{{ warning() }}</p> }
      <section class="history-panel"><div class="eyebrow">A LITTLE PROOF OF YOUR PROGRESS</div>
        <app-calculator-history [entries]="store.history()" (selected)="recall($event)" (cleared)="store.clearHistory()" />
      </section>
      <footer>Real Angular 21 · Signals · OnPush · Feature-scoped DI · Pure reducer · Versioned persistence</footer>
    </main>
  `,
})
export class App {
  readonly store = inject(CalculatorStore);
  private readonly storage = inject(CALCULATOR_STORAGE);
  readonly keys: readonly CalculatorButton[] = CALCULATOR_BUTTONS;
  readonly theme = signal<'light' | 'dark'>('light');
  readonly warning = signal('');
  readonly characters = computed(() => this.store.display().length);
  readonly lastAction = signal('Ready for your first move');

  constructor() {
    try {
      const raw = this.storage.read(STORAGE_KEY);
      const saved = decodeSaved(raw);
      if (raw) this.theme.set(saved.theme);
      this.store.restoreHistory(saved.history);
    } catch { this.warning.set('Saved preferences could not be read.'); }
    effect(() => {
      const data = { version: 1, theme: this.theme(), history: this.store.history() };
      try { this.storage.write(STORAGE_KEY, JSON.stringify(data)); }
      catch { this.warning.set('Changes could not be saved on this device.'); }
    });
  }
  toggleTheme(): void { this.theme.update(t => t === 'dark' ? 'light' : 'dark'); }
  press(key: CalculatorButton): void { const action = actionFor(key); if (action) this.dispatch(action); }
  dispatch(action: CalculatorAction): void { this.lastAction.set(JSON.stringify(action)); this.store.dispatch(action); }
  recall(entry: HistoryEntry): void { this.store.recall(entry); this.lastAction.set('Recall history'); }
}

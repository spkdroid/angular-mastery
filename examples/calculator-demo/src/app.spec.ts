import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { App } from './app';
import { CalculatorKey } from './components/calculator-key';
import { CalculatorStore } from './services/calculator-store';
import { CALCULATOR_STORAGE, decodeSaved, STORAGE_KEY } from './services/calculator-storage';
import type { StoragePort } from './services/calculator-storage';

async function setup(port?: StoragePort) {
  const memory = new Map<string, string>();
  await TestBed.configureTestingModule({ imports: [App], providers: [{ provide: CALCULATOR_STORAGE, useValue: port ?? {
    read: (key: string) => memory.get(key) ?? null,
    write: (key: string, value: string) => { memory.set(key, value); },
  } }] }).compileComponents();
  const fixture = TestBed.createComponent(App);
  await fixture.whenStable();
  const root: HTMLElement = fixture.nativeElement;
  const click = async (label: string) => {
    const button = root.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`);
    expect(button).not.toBeNull(); button!.click(); await fixture.whenStable();
  };
  return { fixture, root, memory, click };
}
describe('actual Angular collaboration', () => {
  it('calculates via real children and persists one history record', async () => {
    const { root, memory, click } = await setup();
    for (const label of ['2', 'Add', '3', 'Calculate result', 'Calculate result']) await click(label);
    expect(root.querySelector('app-calculator-display .display')?.textContent?.trim()).toBe('5');
    expect(decodeSaved(memory.get(STORAGE_KEY) ?? null).history).toHaveLength(1);
    expect(decodeSaved(memory.get(STORAGE_KEY) ?? null).history[0]).toMatchObject({ expression: '2+3', result: '5' });
  });
  it('does not record invalid arithmetic', async () => {
    const { fixture, click } = await setup();
    for (const label of ['1', 'Divide', '0', 'Calculate result']) await click(label);
    expect(fixture.componentInstance.store.errorMessage()).toBe('Division by zero');
    expect(fixture.componentInstance.store.history()).toHaveLength(0);
  });
  it('keeps two component providers independent', async () => {
    const { fixture } = await setup();
    const other = TestBed.createComponent(App); await other.whenStable();
    const a = fixture.debugElement.injector.get(CalculatorStore);
    const b = other.debugElement.injector.get(CalculatorStore);
    expect(a).not.toBe(b);
    a.dispatch({ kind: 'digit', value: '8' });
    expect(b.display()).toBe('0');
    other.destroy();
  });
  it('preserves editing fields and claims surface shortcuts', async () => {
    const { fixture, root } = await setup();
    const surface = root.querySelector('.calculator')!;
    const field = document.createElement('input');
    surface.appendChild(field);
    field.dispatchEvent(new KeyboardEvent('keydown', { key: '7', bubbles: true, cancelable: true }));
    await fixture.whenStable(); expect(fixture.componentInstance.store.display()).toBe('0');
    for (const key of ['7', '*', '8', '=']) surface.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
    await fixture.whenStable(); expect(fixture.componentInstance.store.display()).toBe('56');
  });
  it('keeps working when the external storage boundary throws', async () => {
    const { fixture, root, click } = await setup({ read: () => { throw Error('blocked'); }, write: () => { throw Error('quota'); } });
    for (const label of ['2', 'Add', '3', 'Calculate result']) await click(label);
    expect(fixture.componentInstance.store.display()).toBe('5');
    expect(root.querySelector('[role="status"]')?.textContent).toContain('could not be saved');
  });
  it('updates inputs through Angular and respects native disabled activation', async () => {
    await TestBed.configureTestingModule({ imports: [CalculatorKey] }).compileComponents();
    const fixture = TestBed.createComponent(CalculatorKey);
    const key = { id: '7', label: '7', value: '7', type: 'number' } as const;
    fixture.componentRef.setInput('button', key);
    const emitted = vi.fn(); fixture.componentInstance.pressed.subscribe(emitted);
    await fixture.whenStable();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    button.click(); expect(emitted).toHaveBeenCalledExactlyOnceWith(key);
    fixture.componentRef.setInput('disabled', true); await fixture.whenStable();
    button.click(); expect(emitted).toHaveBeenCalledTimes(1); expect(button.disabled).toBe(true);
  });
});

# Chapter 10 — Advanced component architecture

**Goal:** learn projection, view/content queries, host APIs, encapsulation and composition. **Time:** 60–90 minutes.

## 1. Create a reusable layout component

Create `components/calculator-panel/calculator-panel.ts`:

```ts
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-calculator-panel', standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="panel" [attr.aria-label]="title()">
      <header><h2>{{ title() }}</h2><ng-content select="[panelActions]" /></header>
      <div class="panel-body"><ng-content /></div>
    </section>
  `,
  styles: `
    :host { display: block; margin-top: 16px; }
    .panel { border: 1px solid #71717a; border-radius: 12px; padding: 12px; }
    header { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    h2 { margin: 0; font-size: 1.1rem; }
  `,
})
export class CalculatorPanel {
  readonly title = input.required<string>();
}
```

Import `CalculatorPanel` in the feature and use it around the history component, moving the clear action into a projected header:

```html
<app-calculator-panel title="Calculation history">
  <button panelActions type="button" (click)="clearHistory()" [disabled]="!history().length">Clear</button>
  <app-calculator-history [entries]="history()" (selected)="recall($event)" (cleared)="clearHistory()" />
</app-calculator-panel>
```

Remove the duplicate clear button and heading from `CalculatorHistory`; keep a count or filter label if desired. You can also remove its unused `cleared` output and parent binding together. The projected button belongs to the parent's template and continues to use its bindings. The panel only controls layout. `ng-content` is a compile-time projection placeholder, not an ordinary DOM element or an arbitrary conditional template; for lazy or conditional content, use a template fragment (`ng-template` / `TemplateRef`) or conditionally render the whole panel from the parent.

## 2. View queries and focus management

Use a view query for a DOM element declared in the parent's own template. Add `#surface` to the calculator section and add a separate focus button outside that section in `calculator.html`:

```html
<button type="button" (click)="focusCalculator()">Focus calculator</button>
<section #surface class="calculator" tabindex="0"
  aria-label="Calculator" appCalculatorKeyboard
  (calculatorKey)="onKeyboardAction($event)" [class.light-theme]="theme() === 'light'">
  <!-- keep the existing content here -->
</section>
```

Import `ElementRef`, `viewChild` and `afterNextRender` from Angular and add to the parent:

```ts
private readonly surface = viewChild<ElementRef<HTMLElement>>('surface');
focusCalculator(): void { this.surface()?.nativeElement.focus(); }
```

The click occurs after the view exists. For DOM work immediately after initial rendering, add a temporary render callback inside the existing constructor:

```ts
afterNextRender({
  read: () => console.debug('Width:', this.surface()?.nativeElement.getBoundingClientRect().width),
});
```

Remove this diagnostic after exploring it. Do not force focus automatically on page load; it can disrupt keyboard and screen-reader navigation. DOM reads/writes are best batched in appropriate render phases. `viewChild` and `viewChildren` find targets in the component's view; `contentChild` and `contentChildren` find projected targets. Query signals may be undefined when a target is absent or before it is ready. Required query variants assert the target exists and throw when read without a result. Queries do not pierce other components' own template boundaries.

For an optional lab, define a marker directive on a projected button (`selector: '[panelActions]'`) and query it with `contentChild(PanelActionsDirective)` in the panel. Import the marker in the component that declares the projected button, not merely the panel. Observe the difference between a view query and a content query. Do not add this directive to the baseline unless there is a real use case.

## 3. Encapsulation choices

| Mode | Behavior | Trade-off |
|---|---|---|
| Emulated | Generated scoping attributes | Default choice; CSS variables still inherit |
| ShadowDom | Native shadow root | Strong style isolation; event/style behavior needs review |
| None | Component styles are global | Useful intentionally for global design systems, but collisions possible |

Try `encapsulation: ViewEncapsulation.ShadowDom` on the key component (import the enum), inspect shadow root and theme propagation, then restore Emulated. Avoid `::ng-deep` as a design strategy; prefer CSS custom properties, deliberate host classes and explicit component inputs. Host attributes and host styles belong in the component metadata `host` object; `@HostBinding` and `@HostListener` are legacy-compatible alternatives. Composition with `hostDirectives` lets a component attach a standalone directive statically; expose only intended inputs/outputs. The calculator uses explicit template attachment instead because keyboard behavior is scoped to the inner surface.

## 4. Advanced lab and interview questions

- Use the panel twice with different projected content; ensure its title is required and actions remain owned by each consumer.
- Click Focus calculator, then type `2+3=`. Inspect query timing when hiding/showing the entire calculator in its parent.
- Why does projected content still see parent state? Its binding context belongs to the declaring view.
- How do content queries differ from view queries? Content queries observe projected nodes; view queries observe nodes in the component's own template.
- Is Shadow DOM a security boundary? No; it provides DOM/style encapsulation, not protection from malicious scripts.
- Why use afterNextRender? It runs after rendering, making imperative DOM measurements safer than doing them in the constructor.
- When prefer composition over inheritance? When behavior or layout can be reused through a small explicit contract rather than coupling class hierarchies.

**Commit:** `refactor(calculator): chapter 10 component projection and queries`

**References:** [content projection](https://angular.dev/guide/components/content-projection), [queries](https://angular.dev/guide/components/queries), [styling](https://angular.dev/guide/components/styling), [lifecycle](https://angular.dev/guide/components/lifecycle), [directive composition](https://angular.dev/guide/directives/directive-composition-api).

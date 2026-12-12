# Chapter 10 — Advanced component architecture

![Composition boundaries: caller owns projected bindings while panel owns its view and layout](../assets/infographics/10-composition.svg)

> **Your unlock:** Compose without reaching into private views. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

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

## Senior workshop — Composition has several kinds of boundary

The panel owns layout. The caller owns the projected button's bindings. The key owns its view. Keeping declaration ownership separate from visual placement explains projection, queries, styling and provider visibility.

### Choose the smallest composition tool

| Need | Tool | Important boundary |
|---|---|---|
| Arrange caller-supplied content | `ng-content` | Caller owns bindings |
| Instantiate content conditionally | `TemplateRef` / template outlet | Explicit embedded-view creation |
| Find an element in your view | `viewChild` | Does not enter child component views |
| Find caller-supplied content | `contentChild` | Projected targets, not panel internals |
| Create a component at runtime | `NgComponentOutlet` / view container | Inputs, DI and destruction remain explicit |
| Share host behavior | `hostDirectives` | Statically composed public API |

### Projection is not lazy construction

Wrapping a projection placeholder in an `@if` is not a reliable way to lazily create the supplied content. If creation must be conditional, request a template fragment and instantiate it deliberately. This matters when hidden content opens subscriptions or performs expensive initialization.

An optional reusable template host can be written as:

```ts
import { Component, TemplateRef, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  selector: 'app-optional-body',
  imports: [NgTemplateOutlet],
  template: `@if (open()) { <ng-container [ngTemplateOutlet]="body()" /> }`,
})
export class OptionalBody {
  readonly open = input(false);
  readonly body = input.required<TemplateRef<unknown>>();
}
```

The caller supplies a template reference from `<ng-template #details>…</ng-template>` via `[body]="details"`. Content creation now follows the conditional outlet. This is a focused example, not a required rewrite of the calculator panel.

### Styling and events need explicit contracts too

Emulated encapsulation rewrites selectors; global styles can still affect matching elements. CSS custom properties inherit and make useful theme hooks. Shadow DOM introduces a real browser boundary with event retargeting and different styling behavior; it is still not a security sandbox. Expose supported customization through variables, host states or explicit inputs rather than deep selectors into implementation details.

**Debugging mission:** `viewChild('clearButton')` in the panel returns nothing for a button supplied by its caller. Ask where the button was declared. Use the appropriate content query/marker contract rather than reaching through DOM selectors. When the target is optional or conditional, handle an absent query result; a required query expresses an invariant and will fail if violated.

> **Tiny Angular delight:** `<ng-container>` can host Angular template behavior without adding a wrapper element to the rendered DOM. That is useful when an extra node would disturb grid or flex layout. [Template fragments](https://angular.dev/guide/templates/ng-template).

### Interview rehearsal

<details>
<summary>1. Why is querying through a child's internal CSS selector fragile?</summary>

It couples the parent to private markup, fails across encapsulation choices, and bypasses a typed contract. Ask for a public command, output, or a well-defined query target instead.

</details>

<details>
<summary>2. What differs between providers and viewProviders for projected content?</summary>

Both can supply view descendants, but viewProviders intentionally excludes projected content from that view-only visibility. Choose based on the intended consumer boundary and verify with a small fixture; do not model the injector tree as DOM ancestry alone.

</details>

<details>
<summary>3. Is inheritance a good way to share all panel behavior?</summary>

Usually prefer composition for layout and host behaviors. A base class can be reasonable for a narrow stable class-level concern, but it can also hide lifecycle coupling and inherited dependencies. Explain the actual reuse need rather than applying a blanket ban.

</details>

**Boss challenge:** build the same panel with two unrelated bodies. If either body requires changes to panel internals, revisit the composition API.

**See the responsive composition:** the [real mobile capture](../assets/screenshots/calculator-mobile.png) stacks the companion's calculator, custom state inspector and history. Its shell is separate from this chapter's projection lab. Try the same narrow viewport on your own panel without changing its data contracts.

## Worked interview walkthrough

**Interviewer:** Does projecting a button into a panel transfer its bindings to the panel?

**20-second answer:** The caller retains declaration ownership; the panel controls where content is placed within its layout.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | Use the composition image to separate caller template from panel view. |
| **TRACE** | `caller declares button -> panel projects content -> user clicks -> caller binding executes` |
| **EXAMPLE** | Project an action button whose click increments caller-owned state. Changing panel layout should not move authority over that state. |
| **TRAP** | Putting ng-content inside a conditional is not a general guarantee of lazy projected-content construction. |
| **VERIFY** | Observe caller state after a projected click; use a template outlet experiment when creation itself must be conditional. |

**Language bridge:** Connect composition and explicit public contracts to Angular view/content boundaries. Revisit [Chapter 00](00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.

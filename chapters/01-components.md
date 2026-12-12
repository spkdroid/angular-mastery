# Chapter 01 — Components and application fundamentals

![Runtime path: browser loads scripts, main bootstraps providers, root instance renders a view tree](../assets/infographics/01-bootstrap.svg)

> **Your unlock:** Explain the runtime behind one click. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

**Goal:** understand how Angular starts, creates component instances and connects state to the DOM. **Time:** 45–60 minutes.

## 1. Set up the workspace

Inside your `angular-mastery` repository, create the app if you do not already have one:

```bash
node --version
npm --version
npx @angular/cli@21 new calculator-app --directory 01-calculator --standalone --strict --style=scss --routing=false --ssr=false --skip-git --defaults
cd 01-calculator
npx ng version
npm start
```

Visit `http://localhost:4200`. If your Angular CLI has generated different filenames, use those throughout. Keep the generated `app.config.ts` and `main.ts`.

**Version lens:** the chapter path targets Angular 21 with strict templates; the included screenshot demo pins Angular 21.2.27. Do not use an unpinned latest CLI and assume all generated defaults will match. Check [Node.js/TypeScript compatibility](https://angular.dev/reference/versions) before installation. This course explicitly declares OnPush where used instead of depending on a version's default strategy.

```text
src/
  index.html
  main.ts
  styles.scss
  app/
    app.ts
    app.html
    app.scss
    app.config.ts
    app.spec.ts
```

`angular.json` controls workspace targets and build options; `package.json` defines dependencies/scripts; TypeScript configuration controls compilation and strictness. `index.html` supplies the document and root host, while `main.ts` bootstraps Angular. `app.config.ts` contains application-level providers.

## 2. Bootstrapping and the component tree

The modern standalone entry point resembles:

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(App, appConfig).catch(console.error);
```

The browser loads the document and application bundle; Angular sets up its injector and rendering infrastructure, instantiates the root component and renders the component tree. A traditional NgModule application instead bootstraps a module. Standalone components import their own template dependencies and do not need an NgModule declaration.

A component is a directive with a template. Its class supplies state and behavior, its metadata tells Angular how to interpret it, and its template describes the view. Its selector identifies its host DOM element. Think of a component as roughly analogous to a Compose UI boundary, but note that Angular components have persistent class instances and a different rendering/lifecycle model.

## 3. Generate your feature component

```bash
npx ng generate component features/calculator
```

Replace `src/app/features/calculator/calculator.ts`:

```ts
import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-calculator',
  standalone: true,
  imports: [],
  templateUrl: './calculator.html',
  styleUrl: './calculator.scss',
})
export class Calculator {
  readonly display = signal('0');

  appendDigit(digit: string): void {
    this.display.update(current => current === '0' ? digit : current + digit);
  }

  clear(): void {
    this.display.set('0');
  }

  backspace(): void {
    this.display.update(value => value.slice(0, -1) || '0');
  }
}
```

Metadata walkthrough:

- `@Component`: compiler-recognized decorator; without it this is an ordinary class.
- `selector`: the tag used in a parent's template.
- `standalone`: allows direct import into another standalone component. Explicit here for learning even though modern Angular defaults to standalone.
- `imports`: dependencies visible to the template (components, directives, pipes, compatible NgModules). A TypeScript import alone does not establish template scope.
- `templateUrl` / `styleUrl`: component HTML and styles.

The component stores a string, not a number, because values such as `0.` and `12.50` are valid display text even when a numeric conversion would lose formatting. `readonly` prevents reassigning the signal reference, not changing its value. Signals are read with `display()`, written with `.set()`, and transformed with `.update()`.

## 4. Connect the root

`src/app/app.ts`:

```ts
import { Component } from '@angular/core';
import { Calculator } from './features/calculator/calculator';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Calculator],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
```

`app.html`:

```html
<main>
  <h1>Angular Calculator</h1>
  <app-calculator />
</main>
```

`app.scss`:

```scss
main {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32px 16px;
}
```

## 5. Create the first template

`calculator.html`:

```html
<section class="calculator" aria-label="Calculator">
  <div class="display" aria-live="polite">{{ display() }}</div>
  <div class="keypad">
    <button type="button" (click)="appendDigit('1')">1</button>
    <button type="button" (click)="appendDigit('2')">2</button>
    <button type="button" (click)="appendDigit('3')">3</button>
    <button type="button" (click)="clear()">AC</button>
    <button type="button" (click)="backspace()" aria-label="Backspace">⌫</button>
  </div>
</section>
```

Interpolation (`{{ }}`) reads the component state and renders text; event binding (`(click)`) invokes a handler. A click leads to a state update, a reactive notification, view checking and a DOM update. No manual `document.getElementById` is needed.

`calculator.scss`:

```scss
:host { display: block; width: 100%; max-width: 340px; }
.calculator { background: #18181b; color: white; border-radius: 16px; padding: 20px; }
.display {
  background: #27272a; color: white; padding: 20px;
  font-size: 36px; text-align: right; border-radius: 8px;
  margin-bottom: 16px; overflow-wrap: anywhere;
}
.keypad { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
button {
  border: 0; border-radius: 8px; background: #3f3f46;
  color: white; padding: 12px; font-size: 20px; cursor: pointer;
  &:hover { filter: brightness(1.15); }
  &:focus-visible { outline: 3px solid #60a5fa; outline-offset: 2px; }
}
```

`:host` styles the `app-calculator` element. Default emulated encapsulation scopes component styles through generated attributes; it is not a security boundary. Inspect the DOM in DevTools to see host and template elements.

## 6. Lab and acceptance checks

- Add numeric buttons 0–9 manually. Chapter 2 will remove repetition.
- Click 1, 2, 3: `123`; AC: `0`; press 0, 0, 5: `5`.
- Press 8, 9, backspace: `8`; backspace again: `0`.
- Inspect host attributes and component tree. Draw the flow from click to DOM update.
- If you already implemented arithmetic using `eval()`, leave it as a local learning experiment for now; the course replaces it in Chapter 3.

## 7. Interview questions (answer first)

1. Component vs directive? A component owns a template; other directives extend behavior or structure without their own component template.
2. Why standalone? Template dependencies can be expressed locally; no declaration module is required.
3. Does `readonly` make a signal immutable? No, its writable API can still update its value.
4. Host vs view? The host is the matched DOM element; the view is what Angular renders from the component template.
5. Why declarative rendering? State drives the UI, making rendering predictable and reducing imperative DOM coupling.
6. What does bootstrapping establish? Application infrastructure, injector, root component and initial rendering.

**Commit:** `feat(calculator): chapter 1 component fundamentals`

**References:** [Components](https://angular.dev/guide/components), [host elements](https://angular.dev/guide/components/host-elements), [binding](https://angular.dev/guide/templates/binding), [signals](https://angular.dev/guide/signals).

## Senior workshop — What actually runs in the browser?

The calculator is small enough to trace end to end. That is an advantage: every architectural claim can be tied to one click and one visible result.

### Compilation is a separate story from rendering

TypeScript checks and emits JavaScript; Angular also analyzes decorators and templates. Ahead-of-time compilation translates template bindings into executable rendering instructions before the user loads the app. Template type checking can catch a misspelled field or an incompatible input payload during the build. It does not validate JSON received at runtime. Just-in-time compilation performs Angular compilation at runtime and needs the compiler there. Do not describe AOT as “pre-rendering HTML”; server rendering is a separate decision.

At runtime, the component class instance, its host node, its logical view and the DOM are related but different things. A class field survives between view checks. `@if` can destroy a child instance and later create a new one, resetting its local state. Hiding it with CSS keeps its instance and resources alive. This distinction explains both lost input and memory leaks.

| Interview phrase | Precise explanation | Calculator evidence |
|---|---|---|
| Standalone | Local template dependency scope without an NgModule declaration | Root imports `Calculator` |
| Tree shaking | Build tools can remove eligible unreachable code | Unused exports may disappear; measure the bundle |
| AOT | Angular compiles templates before runtime | Strict template errors fail the build |
| Host | Element matching the selector | `<app-calculator>` remains in the DOM |
| Component instance | Object Angular creates and owns | `display` belongs to that instance |
| Template scope | Declarables available to a template | A TS import alone is insufficient |

### Debugging mission: “The import is right, but Angular cannot find my component”

Start at the template that uses the selector. Check that its component metadata imports the child, that the selector matches, and that the imported symbol is the intended class. Then inspect the compiler error rather than adding `CUSTOM_ELEMENTS_SCHEMA` to silence it. Schemas are appropriate for real custom-element integration; using one to hide a missing Angular import weakens diagnostics.

**Try it:** remove `Calculator` from the root's metadata `imports` while retaining its TypeScript import. Predict the build failure, run the build, restore the dependency, and explain the two kinds of import aloud.

> **Tiny Angular delight:** standalone describes dependency declaration, not isolation from the rest of the application. A standalone component still participates in DI, routing, the view tree and shared providers. [Official standalone guide](https://angular.dev/guide/components/importing).

### Interview rehearsal

<details>
<summary>1. Walk through a cold start without saying “Angular does magic.”</summary>

The browser reads the document, loads the emitted scripts, and executes `main.ts`. `bootstrapApplication` creates the application environment and root component using configured providers. Compiled template instructions create the initial view. Later notifications schedule synchronization of relevant views. Network loading, compilation and rendering are separate phases; lazy chunks may load afterward.

</details>

<details>
<summary>2. What do standalone components change about an existing NgModule application?</summary>

They move template dependencies closer to consumers and allow incremental interoperability. They do not automatically rewrite provider scope or eliminate all NgModules. A migration must check template imports, bootstrap configuration, providers and lazy boundaries independently.

</details>

<details>
<summary>3. A build passes TypeScript but fails Angular template checking. Why?</summary>

A TypeScript class may be valid while its template accesses a nonexistent property or supplies an incompatible input. Angular's template checker models those bindings. Keep strict TypeScript and `strictTemplates` enabled; a cast or schema that hides the error does not repair the contract.

</details>

**Victory checkpoint:** explain AOT versus SSR, recreate the missing-import failure, and point to the host and the component instance in your tools. You have moved from assembling tags to understanding a runtime boundary.

**Further reading:** [AOT compilation](https://angular.dev/tools/cli/aot-compiler), [template checking](https://angular.dev/tools/cli/template-typecheck), [NgModules](https://angular.dev/guide/ngmodules/overview).

## Worked interview walkthrough

**Interviewer:** Why does a component class not appear just because it was imported?

**20-second answer:** The parent must make the standalone child available to its template, and bootstrap must create the application root.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | Use the bootstrap image at the start of this chapter: document, main, root instance, view tree. |
| **TRACE** | `main.ts -> bootstrapApplication -> App instance -> parent template -> child view` |
| **EXAMPLE** | Import Calculator into app.ts, add it to the parent component imports, then render `<app-calculator />`. |
| **TRAP** | A source import alone leaves the child outside Angular template scope. |
| **VERIFY** | Build with strict templates; confirm the numeric display appears and a click updates it. |

**Language bridge:** Connect JavaScript modules, classes and decorator metadata from Chapter 00 to the two distinct scopes: source symbols and template dependencies. Revisit [Chapter 00](00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.

# Web Frontend Fundamentals - Book 1: JavaScript, TypeScript and Angular Foundations

![Conceptual Angular workshop](assets/images/angular-workshop.png)

Book 1 of a planned four-book series. Includes language prerequisites and twelve Angular calculator milestones.

An offline companion to the individual chapters. Sources are maintained in chapters/*.md and the companion Markdown files. Regenerate with npm run build:book.


---



## One fundamentals book, first in a four-book series

This repository is **Book 1: JavaScript, TypeScript and Angular Foundations** in **Web Frontend Fundamentals**. It combines a detailed language prerequisite chapter with the twelve Angular calculator milestones. Three more books are planned around connected applications, reactive dashboards and production identity systems. Read the [series roadmap](series-roadmap.md) for the scope and availability of each book.

**Start here:** [Chapter 00](chapters/00-javascript-typescript-prerequisites.md) covers browser basics, JavaScript scope, equality, object references, immutable updates, functions, closures, classes, callbacks, arrays, the event loop and Promises. It then develops TypeScript inference, null checks, interfaces, unions, runtime validation, generics, utility types, modules and Angular decorators. Six visual diagrams, prediction exercises, ten expandable interview answers and a runnable language lab connect these foundations to Angular.

Use the shared visual cues: **SEE → PREDICT → RUN → EXPLAIN → VERIFY**. Every Angular chapter has example code, an image/diagram, interview questions, a senior workshop and a worked interview walkthrough that traces a concrete scenario. Diagrams use labels and arrows as well as color. Rehearse a 20-second mechanism, then a two-minute example with a trade-off and a way to verify it.

## Your adventure has two paths

**Build path:** start with Chapter 00, then follow the original 12 calculator milestones in order. Type the examples, predict the result, then run the acceptance checks. Every chapter now has a colorful visual map, a senior workshop, a debugging mission, a delightful fact or observation, and expandable interview rehearsal.

**Interview path:** after each build, close the code and explain the mechanism, a concrete example, a trade-off and a verification method. Use the companion field guide for routing, HTTP, RxJS, forms, SSR, security and system design. Broad preparation includes learning how to investigate a question you have not seen before.

Allow the original chapter time plus 30–45 minutes for its senior workshop. Chapters 3 and 12 may take longer. Take breaks. A carefully understood experiment beats a page of memorized definitions.

## The prerequisite chapter and twelve Angular milestones

| Chapter | Core concept and milestone | Senior unlock |
|---|---|---|
| [00](chapters/00-javascript-typescript-prerequisites.md) | JavaScript and TypeScript for Angular | Runtime behavior, typed contracts, validation and interview lab |
| [01](chapters/01-components.md) | Components, bootstrap, numeric display | AOT, template scope, runtime boundaries |
| [02](chapters/02-templates-signals.md) | Templates, signals, keypad and theme | Conditional dependencies, equality, binding traps |
| [03](chapters/03-state-and-engine.md) | Typed state and safe arithmetic | Invariants, exhaustiveness, grammar, precision |
| [04](chapters/04-component-communication.md) | Inputs, outputs, reusable key | Public APIs, event systems, ownership |
| [05](chapters/05-display-data-flow.md) | Display and one-way data flow | State taxonomy, view models, feedback loops |
| [06](chapters/06-services-di.md) | Services, DI, feature store | Identity, aliases, contexts, lifetime |
| [07](chapters/07-history-pipes.md) | History, lists, pipes | Tracking, cache boundaries, time and cost |
| [08](chapters/08-directives-lifecycle.md) | Keyboard directive and lifecycle | Resource ownership, teardown, accessibility |
| [09](chapters/09-persistence.md) | Effects, tokens and storage | Race conditions, validation, migrations |
| [10](chapters/10-component-architecture.md) | Projection, queries, encapsulation | Declaration ownership, lazy creation, composition |
| [11](chapters/11-performance.md) | OnPush, zoneless, profiling | Scheduling versus checking versus painting |
| [12](chapters/12-testing-refactoring.md) | Testing and architecture | Risk-based tests, async reliability, design review |

## A version you can reproduce

The build path targets standalone **Angular 21**, strict TypeScript, SCSS and explicit OnPush where used. The runnable teaching demo pins Angular **21.2.27** with a committed npm lockfile. Check `ng version` and the [official compatibility table](https://angular.dev/reference/versions) for Node.js and TypeScript requirements. Current documentation can describe newer defaults; inspect your installed version before copying configuration.

The chapter code remains incremental examples to implement. The included [Signal Lab demo](examples/calculator-demo/README.md) reuses core chapter source and adds a live state inspector for learning and screenshots. It does not implement every independent advanced lab or field-guide sketch.

Chapters 1–2 intentionally scaffold arithmetic; Chapter 3 supplies a restricted parser. `%` means remainder, parentheses are excluded, floating-point arithmetic is approximate, and displayed/chained results use 12 significant digits. Keep these explicit domain decisions when reasoning about the examples.

## See it, then try it

Visit the [screenshot gallery](visual-gallery.md) for actual light, dark, error and mobile captures, with explanations of what to inspect. There are 21 SVG visual maps across the chapters and field guide. Concept art and technical diagrams are labeled separately from real browser screenshots.

To run the teaching demo from this repository root:

```bash
npm ci
npm run start:demo
```

Open the local URL printed by the CLI. To rebuild and verify the materials:

```bash
npm run build:book
npm run check:book
npm run check:prerequisites
npm run build:demo
npm run test:demo
npx playwright install chromium
npm run capture
```

Editing a chapter and running `npm run build:book` regenerates the offline reader and combined Markdown. `node scripts/create-infographics.mjs` regenerates the diagrams. `node scripts/sync-demo.mjs` refreshes the demo's shared source from chapter code blocks; review and test any resulting changes.

## Little Angular curiosities

- **The names mark two eras:** AngularJS means v1.x; Angular is the framework from v2 onward. They are not interchangeable names for the same current API. [Official versioning notes](https://angular.dev/reference/releases).
- **Same label, different identity:** two `InjectionToken('Settings')` expressions create different tokens. The description helps people; object identity guides DI. [Token reference](https://angular.dev/api/core/InjectionToken).
- **A block needs no module:** built-in `@if` and `@for` need no `CommonModule` import. Pipes used inside them still need their own dependencies. [Control flow](https://angular.dev/guide/templates/control-flow).
- **Quiet wrappers exist:** `ng-container` can host Angular behavior without adding a wrapper element to the DOM. Your CSS grid appreciates it. [Container guide](https://angular.dev/guide/templates/ng-container).

## The wider journey: Books 2, 3 and 4

The calculator is Book 1's Angular project. Future books develop full projects are task management (routing/forms/HTTP), a financial dashboard (streams/cache/performance), and an identity portal (authorization/SSR/deployment). Those three books and their applications are planned and are not included. See the [series roadmap](series-roadmap.md). Their interview concepts are introduced now in the [field guide](interview-field-guide.md), so you do not need to wait to begin practicing them.

Read the [verification record](verification.md) for executed checks and exercise boundaries. [Visual credits and generation prompt](assets/README.md) document the artwork and screenshots. Technical references are linked beside the explanations; review date: **December 12, 2026**.


---

# Web Frontend Fundamentals — A four-book learning series

**A shared foundation for building, explaining and interviewing for web frontend systems.**

![Four-book workflow: language and Angular foundations, connected applications, reactive dashboards, production identity and delivery](assets/infographics/series-roadmap.svg)

This repository is **Book 1: JavaScript, TypeScript and Angular Foundations**. Its prerequisite chapter and twelve calculator chapters form one fundamentals book. Three more books are planned; their full manuscripts and applications are not included here. The existing interview field guide introduces concepts that those books can develop into projects.

## The four-book plan

| Book | Project and scope | Interview outcome | Availability |
|---|---|---|---|
| **1 · Language and Angular foundations** | JavaScript, TypeScript, browser basics; calculator; components, signals, state, DI, persistence, tests | Trace a click through a typed state transition into a rendered view; explain ownership and failure boundaries | **This repository**, Chapter 00 and Chapters 01–12 |
| **2 · Connected frontend applications** | Task management; routing, reactive forms, HTTP, validation, asynchronous states and accessible interactions | Explain a complete user journey, request lifecycle, error handling and cancellation | Planned |
| **3 · Reactive data and frontend performance** | Financial dashboard; RxJS, concurrent streams, caching, data visualization, profiling and performance budgets | Defend a concurrency/cache policy and verify performance claims with measurements | Planned |
| **4 · Production frontend systems** | Identity portal; authentication, authorization, security boundaries, SSR/hydration, deployment and observability | Discuss trust, rendering strategy, operational failure and production trade-offs | Planned |

The sequence follows the projects already outlined in this repository. Future titles and chapter lists can evolve; the shared series name and foundation-to-production progression give them a consistent home. Book 1 is not a claim to cover every browser, CSS, accessibility or frontend interview topic exhaustively.

## The learning pattern used in every chapter

**SEE → PREDICT → BUILD → TRACE → EXPLAIN → VERIFY**

Start with a labeled picture, read a short mechanism, run an example, follow a workflow, and practice an interview answer. A good answer gives a mechanism, a concrete example, a trade-off and evidence. Color reinforces meaning; labels and arrows carry the explanation even without color.

In Book 1, each Angular chapter includes a visual map, incremental example code, a senior workshop, interview questions and a worked interview walkthrough. Chapter 00 adds six language diagrams, independent experiments, ten expandable answers and a runnable validation lab. Treat screenshots as observations of the demo, and diagrams as explanatory models.

## Book 1 reading routes

| Starting point | Route | What to demonstrate before moving on |
|---|---|---|
| New to JavaScript or TypeScript | Chapter 00 in four sessions, then 01–12 | Predict runtime behavior; validate unknown data; explain typed contracts |
| Comfortable with languages, new to Angular | Chapter 00 readiness gate, then 01–12 | Build each calculator milestone and explain its boundaries |
| Preparing for an interview | Prerequisite rehearsal, chapter walkthroughs, then field guide | Give a 20-second answer, two-minute example and one verification method |
| Returning to a topic | Reader search and chapter contents | Reproduce a failure and show the repair |

Read [the offline illustrated reader](index.html), [the prerequisite chapter](chapters/00-javascript-typescript-prerequisites.md), or [the combined Book 1 Markdown](Web-Frontend-Fundamentals-Book-1.md). The older `Angular-Mastery-Project-1.md` filename remains an identical generated copy for existing links.

## Continuing into the planned books

Keep each future application independent. Reuse design reasoning and learning conventions rather than requiring the calculator as a runtime dependency. For each future book, carry forward a prerequisite recap, a visual topic map, worked interview questions, runnable milestone examples and an honest verification record. Add cross-book links when those repositories exist.

Start practicing the broader topics now in [the interview field guide](interview-field-guide.md). Its HTTP, routing, forms, RxJS and SSR examples are independent design exercises, not completed future books.


---

# Chapter 00 — JavaScript and TypeScript prerequisites for Angular

**Web Frontend Fundamentals · Book 1 · Language foundations**

![Learning route from JavaScript values and functions through asynchronous work and TypeScript contracts into Angular](assets/infographics/00-learning-path.svg)

> **Your unlock:** read an Angular component and explain which behavior comes from JavaScript, which checks come from TypeScript, and which work belongs to Angular.

**Goal:** learn the language mechanisms used throughout Chapters 1–12. **Time:** four sessions of 60–90 minutes plus practice. No Angular knowledge is assumed. Basic familiarity with files, HTML elements and CSS selectors helps; section 1 supplies a browser refresher.

**How to study:** follow **SEE → PREDICT → RUN → EXPLAIN → VERIFY**. Each section pairs a worked example with an interview prompt and an Angular connection. Code blocks are independent experiments unless a shared file is explicitly named. JavaScript blocks run in a browser console or a `.mjs` file with Node. TypeScript blocks need a compiler; section 2 explains how. Expected failures are labeled and should be tried separately.

| Visual cue | What to do |
|---|---|
| **SEE** | Follow the labeled image or workflow from left to right |
| **PREDICT** | Say the output before running the example |
| **EXPLAIN** | Give a 20-second mechanism, then a concrete example |
| **TRAP** | Identify a believable mistake and its repair |
| **VERIFY** | Check an observable result or a compiler diagnostic |
| **ANGULAR BRIDGE** | Connect the language idea to a later chapter |

The diagrams use words, numbers and arrows as well as color. Every visual has alternative text and opens at full size in the reader. Work through sessions A (sections 1–7), B (8–11), C (12–17), and D (18–21).

## 1. Browser foundations: HTML, CSS, JavaScript and events

HTML describes structure and meaning, CSS controls presentation, and JavaScript supplies behavior. The DOM is the browser's object model of the document. A button has keyboard activation behavior built in; a clickable `div` requires additional work to provide an equivalent experience.

Save this as an HTML file and open it:

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Before Angular</title>
<style>button { padding: 12px; } output { margin-left: 12px; }</style>
<button type="button" id="add">Add one</button>
<output id="count" aria-live="polite">0</output>
<script type="module">
  const button = document.querySelector('#add');
  const output = document.querySelector('#count');
  let count = 0;
  button.addEventListener('click', () => {
    count += 1;
    output.textContent = String(count);
  });
</script>
</html>
```

**SEE:** `pointer click / Enter / Space → native button click → handler → count → textContent`. Click twice; the output is `2`. `textContent` renders text. Do not place untrusted content into `innerHTML`.

**Interview:** “What does Angular add to this?” It connects state and templates through framework-managed views, component boundaries and dependency injection. **ANGULAR BRIDGE:** Chapter 1 bootstraps a component; Chapter 4 uses native buttons inside reusable components. Direct DOM manipulation is useful for understanding the browser, but later examples express this UI through Angular bindings.

## 2. JavaScript runtime versus TypeScript checks

![Workflow: TypeScript source is checked, build tools emit JavaScript, the browser executes JavaScript, Angular coordinates views](assets/infographics/00-build-runtime.svg)

JavaScript is the language executed by the browser. TypeScript adds a static type system and tooling. Type annotations, interfaces and type aliases do not become runtime validators. A build may also transform language features and bundle modules. Angular compilation additionally processes component metadata and templates.

```ts
function add(left: number, right: number): number {
  return left + right;
}
console.log(add(2, 3)); // 5
// add('2', 3); // Expected compile error; uncomment separately.
```

The function's runtime arithmetic remains JavaScript arithmetic. Its emitted shape is effectively `function add(left, right) { return left + right; }`.

To run independent TypeScript experiments with the repository's installed compiler:

```bash
npm ci
```

Create `scratch.ts`, paste one TypeScript example, then run:

```bash
npx tsc scratch.ts --strict --target ES2022 --module commonjs --lib ES2022,DOM --skipLibCheck --noEmitOnError --outDir .work/prerequisites
node .work/prerequisites/scratch.js
```

Use `--noEmit` instead of `--outDir ...` for experiments involving browser APIs or Angular imports; those require a browser or Angular build to execute. Do not paste multiple independent examples into one file because names may repeat. The supplied language lab runs with `npm run check:prerequisites` after installation.

**Interview:** “Can a TypeScript interface reject malformed API JSON?” No. Static checks use declared information; external values need runtime checks. **TRAP:** `JSON.parse(text) as User` makes a claim without checking it. [TypeScript basics](https://www.typescriptlang.org/docs/handbook/2/basic-types.html).

## 3. Variables, scope, hoisting and the temporal dead zone

Prefer `const` when a binding will not be reassigned and `let` when it will. Both have block scope. `var` has function scope and can expose an `undefined` binding before its assignment. A `let` or `const` binding exists in its scope before declaration executes but cannot be accessed during that temporal dead zone.

```js
const label = 'Calculator';
let clicks = 0;
if (true) {
  const label = 'Keypad';
  clicks += 1;
  console.log(label); // Keypad
}
console.log(label, clicks); // Calculator 1
console.log(before); // undefined
var before = 10;
// console.log(later); // Expected ReferenceError; try separately.
// let later = 10;
```

**PREDICT:** does the inner `label` replace the outer value? No: it shadows it inside the block. “Hoisted” does not mean every declaration can be read safely before its line.

**Interview:** “Does `const` make an object immutable?” It prevents rebinding, while its properties may still change. **ANGULAR BRIDGE:** a component's `readonly display = signal('0')` protects the property assignment; the signal can still publish new values. [Variable declarations](https://www.typescriptlang.org/docs/handbook/variable-declarations.html).

## 4. Values, coercion, equality and numeric edge cases

Strings, numbers, booleans, `undefined`, `null`, bigints and symbols are primitives. Arrays, functions and ordinary objects have reference identity. `null` usually expresses an intentional empty value; `undefined` commonly means absent or not assigned. Avoid relying on implicit conversions when interpreting user input.

```js
console.log('2' + 3);             // '23'
console.log(Number('2') + 3);     // 5
console.log(Number(''));          // 0: validate empty input first!
console.log(0 === false);         // false
console.log(0 == false);          // true: coercive equality
console.log(Number.isNaN(NaN));   // true
console.log(NaN === NaN);         // false
console.log(Object.is(NaN, NaN)); // true
console.log(Object.is(0, -0));    // false
console.log(0.1 + 0.2);           // 0.30000000000000004
```

Prefer `===` for routine comparisons. `Object.is` differs at `NaN` and signed zero; Angular signals use it as their default equality policy. Binary floating-point cannot represent every decimal exactly. Formatting a displayed result does not make its underlying arithmetic exact.

```js
const savedLimit = 0;
console.log(savedLimit || 20); // 20
console.log(savedLimit ?? 20); // 0
const settings = { display: { precision: 0 } };
console.log(settings.display?.precision ?? 12); // 0
```

`||` replaces falsy values, including `0`, `''` and `false`; `??` replaces only `null` and `undefined`. Optional chaining stops a property-access chain when the value is nullish. It does not prove the rest of an external object has a valid schema.

**Interview:** “Why store calculator display text as a string?” A partial input such as `0.` is meaningful editing state even though converting it loses the trailing decimal. **ANGULAR BRIDGE:** Chapters 1–3 distinguish input text from evaluated numbers. [Equality reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness).

## 5. Object identity, shallow copies and immutable updates

![Reference image: original and alias share a nested object; spreading only the outer object still shares it; copying each changed level separates it](assets/infographics/00-reference-copy.svg)

Assignment copies an object's reference. Spread creates a new outer object, but nested objects retain their references. To update a nested field immutably, copy each level on the changed path.

```js
const previous = { settings: { theme: 'light' }, history: [5] };
const alias = previous;
const shallow = { ...previous };
console.log(alias === previous);                   // true
console.log(shallow === previous);                 // false
console.log(shallow.settings === previous.settings); // true
const next = {
  ...previous,
  settings: { ...previous.settings, theme: 'dark' },
};
console.log(previous.settings.theme); // light
console.log(next.settings.theme);     // dark
console.log(next.history === previous.history); // true: unchanged branch
```

**SEE:** `old state → copy changed path → new state → publish`. Keeping an unchanged branch shared is intentional structural sharing. `Object.freeze` is shallow, and TypeScript `readonly` is a compile-time restriction. A JSON stringify/parse round trip is not a universal clone: it loses or changes unsupported values. [Spread and shallow copying](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax).

**Interview:** “Why can `items().push(item)` leave a signal view stale?” The array is mutated without publishing a distinct value through the signal API. **ANGULAR BRIDGE:** use `items.update(old => [...old, item])` in Chapters 2 and 7; keep original input values intact for tests.

## 6. Destructuring, rest, spread and template literals

Destructuring reads named fields or array positions. Rest collects remaining values; spread expands values. A destructuring default applies to `undefined`, not `null`. A template literal interpolates expressions into a string.

```js
const key = { id: 'add', label: '+', disabled: false };
const { id, label: text, disabled = true } = key;
const [first, ...remaining] = [7, 8, 9];
const updated = { ...key, disabled: true }; // later field wins
function total(...values) {
  return values.reduce((sum, value) => sum + value, 0);
}
console.log(`${id}: ${text}, disabled=${disabled}`); // add: +, disabled=false
console.log(first, remaining.join(',')); // 7 '8,9'
console.log(total(...[2, 3, 4]), updated.disabled); // 9 true
```

**Interview:** “What is the difference between rest and spread?” Describe collection versus expansion with the function above. **TRAP:** `{ disabled: true, ...key }` restores `key.disabled`, giving `false`. **ANGULAR BRIDGE:** typed input objects, reducer transitions and view models use these operations throughout the book.

## 7. Functions, callbacks, purity and control flow

A function is a value: you can assign it, pass it or return it. A callback is a function supplied for later invocation; it need not be asynchronous. A pure function depends on its inputs and produces no externally visible side effect.

```ts
type Operation = (left: number, right: number) => number;
const add: Operation = (left, right) => left + right;
function apply(left: number, right: number, operation: Operation): number {
  return operation(left, right);
}
function divide(left: number, right: number): number {
  if (right === 0) throw new Error('Division by zero');
  return left / right;
}
console.log(apply(2, 3, add)); // 5; callback executes synchronously
try {
  divide(4, 0);
} catch (error: unknown) {
  console.log(error instanceof Error ? error.message : 'Unknown failure');
}
```

Use guard clauses to reject invalid input early. Use `switch` when variants need different behavior. Loop with `for...of` for values; `for...in` enumerates property keys and is usually unsuitable for processing an array's items.

**Interview:** “Why move arithmetic into plain functions?” They are easy to run, reuse and test without constructing a component. **ANGULAR BRIDGE:** Chapter 3's parser and reducer are ordinary TypeScript functions. A signal update callback should return a next value; avoid unrelated side effects inside it.

## 8. Closures and lexical scope

![Closure workflow: a factory creates a count binding, returned callbacks retain access, a second factory call has an independent count](assets/infographics/00-closures.svg)

A closure combines a function with access to its lexical environment. It retains access to a binding, rather than automatically taking an immutable snapshot of its current value. [Closure guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures).

```js
function createCounter() {
  let count = 0;
  return () => ++count;
}
const first = createCounter();
const second = createCounter();
console.log(first(), first(), second()); // 1 2 1

let label = 'before';
const readLabel = () => label;
label = 'after';
console.log(readLabel()); // after
```

**SEE:** `factory call → local binding → returned function → later read/write`. The two counters capture separate environments. A callback can keep otherwise unreachable data alive while the callback remains reachable.

**Interview:** “Why does a callback still see data after its factory returns?” Its closure retains access to that environment. **TRAP:** a long-lived listener can retain a destroyed feature's data unless its ownership is managed. **ANGULAR BRIDGE:** Chapters 2 and 8 use callbacks for reactive derivations and cleanup.

## 9. Classes, prototypes, this and callback identity

JavaScript classes provide syntax over its prototype-based model. Instance fields belong to each instance; ordinary instance methods are looked up through the prototype. For an ordinary function, `this` depends on how it is called. An arrow function captures `this` from its surrounding context.

```ts
class Keypad {
  private count = 0;
  press(): number { return ++this.count; }
  readonly pressLater = (): number => this.press();
}
const keypad = new Keypad();
const stableCallback = keypad.pressLater;
console.log(keypad.press(), stableCallback()); // 1 2
const detached = keypad.press;
// detached(); // Expected runtime TypeError: receiver was lost.
const bound = keypad.press.bind(keypad);
console.log(bound()); // 3
```

`private` restricts TypeScript access; JavaScript `#privateField` provides runtime private-field semantics. `readonly` prevents reassignment through the checked type. A constructor can initialize fields; TypeScript parameter properties such as `constructor(readonly name: string) {}` also declare and assign a property. Prefer small composed collaborators to deep inheritance chains. [Class semantics](https://www.typescriptlang.org/docs/handbook/2/classes.html).

**Interview:** “Why can removing a listener fail?” Passing a fresh arrow or a fresh `.bind(this)` result gives a different function object. Store the original handler reference and use matching listener options. **ANGULAR BRIDGE:** ordinary component methods work when Angular invokes them as handlers; passing a method as a standalone callback still requires reasoning about its receiver.

## 10. Arrays, transformations, sorting and keyed collections

```ts
interface Entry { readonly id: string; readonly result: number; }
const entries: readonly Entry[] = [
  { id: 'a', result: 5 }, { id: 'b', result: 12 }, { id: 'c', result: 3 },
];
const large = entries.filter(entry => entry.result >= 5);
const labels = large.map(entry => `${entry.id}=${entry.result}`);
const sum = large.reduce((total, entry) => total + entry.result, 0);
const selected = entries.find(entry => entry.id === 'missing');
const sorted = [...entries].sort((a, b) => a.result - b.result);
const byId = new Map(entries.map(entry => [entry.id, entry]));
const selectedIds = new Set(['a', 'a', 'b']);
console.log(labels, sum); // ['a=5', 'b=12'], 17
console.log(selected?.result ?? 'No selection'); // No selection
console.log(sorted.map(entry => entry.result)); // [3, 5, 12]
console.log(entries[0]?.id, byId.get('b')?.result, selectedIds.size); // a 12 2
```

`map` transforms, `filter` selects, `reduce` accumulates and `find` returns a match or `undefined`. Supply an initial accumulator so reducing an empty array is defined. `some` asks whether any item matches and `every` whether all match. `sort` mutates its receiver; copying first preserves the source. Without a numeric comparator, sorting compares string representations.

**Interview:** “Why is stable record identity different from position?” Prepending changes positions without changing which entity a row represents. **ANGULAR BRIDGE:** Chapter 7 tracks history rows by ID. `Map` and `Set` are useful for keyed lookup and uniqueness; they do not automatically become JSON objects or arrays during serialization.

## 11. The event loop, Promises, async/await and cancellation

![Event-loop workflow: synchronous stack logs A and B, microtasks log P and Q, a later timer task logs T; rendering has separate browser opportunities](assets/infographics/00-event-loop.svg)

JavaScript jobs run to completion. Browser APIs arrange later callbacks; they do not make a long synchronous loop yield. At a microtask checkpoint, queued microtasks are drained before another task. Painting occurs at browser rendering opportunities, not after every assignment. [Execution model](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model).

```js
console.log('A');
setTimeout(() => console.log('T'), 0);
Promise.resolve().then(() => console.log('P'));
queueMicrotask(() => console.log('Q'));
console.log('B');
// A B P Q T
```

A Promise represents eventual fulfillment or rejection. Its executor runs immediately; `.then` callbacks run asynchronously. An `async` function returns a Promise. `await` suspends that function's continuation while other work can proceed; it does not block the whole browser thread. [Promise guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises).

```js
async function demo() {
  const [left, right] = await Promise.all([
    Promise.resolve(2), Promise.resolve(3),
  ]);
  return left + right;
}
demo().then(value => console.log(value)); // 5
console.log('started');                  // printed before 5
```

`Promise.all` rejects if one input rejects; it does not cancel the other operations. `Promise.allSettled` collects both fulfilled and rejected outcomes. An `async` callback in `forEach` is not awaited by `forEach`; use `for...of` with `await` for sequence, or `Promise.all(items.map(...))` for intentional overlap.

This browser-only sketch needs a real same-origin endpoint. It is not called by the offline demo:

```ts
async function loadJson(url: string, signal: AbortSignal): Promise<unknown> {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data: unknown = await response.json();
  return data;
}
const controller = new AbortController();
// Consume with await inside try/catch; validate the unknown result.
// await loadJson('/api/history', controller.signal);
// controller.abort(); // Request cancellation when the owner stops needing it.
```

`fetch` does not reject merely because the HTTP status is 404; check `response.ok`. Abort is a transport signal, not proof that a server mutation was undone. A plain Promise has no generic cancel method. [Fetch behavior](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch).

**Interview:** “Why can a zero-delay timer run after a Promise callback?” The queued callbacks belong to different scheduling categories. **ANGULAR BRIDGE:** Chapters 8–9 need lifetime and cleanup; the field guide extends this reasoning to RxJS concurrency. An Observable models subscription-based notifications, while a signal exposes a current value. Learning one does not remove the need to understand the others.

## 12. Type inference, function contracts and strict null checks

Let inference describe obvious local values; annotate public boundaries where the contract helps the reader. Use lowercase `string`, `number` and `boolean`. Array and function annotations describe permitted values, not conversions.

```ts
let display = '0'; // inferred string
const digits: readonly string[] = ['0', '1', '2'];
function format(value: number, precision = 2): string {
  return value.toFixed(precision);
}
function selectedLabel(value: string | null): string {
  if (value === null) return 'Nothing selected';
  return value.toUpperCase();
}
console.log(format(5), selectedLabel(null), digits.length); // 5.00 Nothing selected 3
// display = 5; // Expected compile error.
```

With `strictNullChecks`, nullable values require narrowing before unsafe use. A non-null assertion `value!` suppresses the checker; it inserts no runtime guard. `noUncheckedIndexedAccess` adds `undefined` to unchecked indexed reads and is a separate option from `strict`; this repo does not enable it globally. Guard potentially missing values anyway. [Everyday types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html).

**Interview:** “Why is `as number` different from `Number(value)`?” The assertion changes static information; the function performs a runtime conversion whose result still needs validation. **ANGULAR BRIDGE:** strict component inputs and nullable selections expose assumptions before a template fails.

## 13. Interfaces, aliases, unions, intersections and literals

```ts
interface HistoryEntry {
  readonly id: string;
  readonly expression: string;
  readonly result: number;
  readonly note?: string;
}
type Operator = '+' | '-' | '*' | '/';
type Identified = { readonly id: string };
type TimedEntry = HistoryEntry & { readonly createdAt: number };
const key = { id: 'plus', operator: '+' } as const;
const entry = { id: 'a', expression: '2+3', result: 5 } satisfies HistoryEntry;
console.log(key.operator, entry.result); // + 5
```

Interfaces describe object contracts and can be extended or declaration-merged. Type aliases also name unions, tuples and other compositions. An intersection combines requirements; incompatible fields can produce an impossible type. A union permits one of several alternatives. TypeScript largely checks structure, so compatible properties matter more than the declaration's name. [Object types](https://www.typescriptlang.org/docs/handbook/2/objects.html).

`as const` preserves literal values and gives object properties/array elements readonly types. `satisfies` checks compatibility while preserving the expression's more specific inferred information. Neither validates external data or freezes objects at runtime. Literal inference still follows contextual typing rules.

**Interview:** “Interface or type alias?” Choose based on the shape and extension needs, then show the actual public contract. **ANGULAR BRIDGE:** Chapter 2 models button configuration; Chapter 3 uses literal discriminants to define states and actions.

## 14. unknown, any, narrowing and runtime validation

![Trust-boundary workflow: JSON text parses to unknown, shape checks accept a typed entry or reject it, accepted data enters state](assets/infographics/00-trust-boundary.svg)

`any` opts out of normal checking and can propagate unsafe assumptions. `unknown` accepts any incoming value but requires checks before use. Narrowing refines a type through conditions such as `typeof`, `instanceof`, property checks or a discriminant. A type predicate must be implemented correctly; the compiler trusts its claim. [Narrowing guide](https://www.typescriptlang.org/docs/handbook/2/narrowing.html).

```ts
interface Entry { readonly id: string; readonly result: number; }
function isEntry(value: unknown): value is Entry {
  return typeof value === 'object' && value !== null
    && 'id' in value && typeof value.id === 'string'
    && value.id.trim().length > 0
    && 'result' in value && typeof value.result === 'number'
    && Number.isFinite(value.result);
}
const incoming: unknown = JSON.parse('{"id":"a","result":5}');
if (isEntry(incoming)) console.log(incoming.result + 1); // 6
console.log(isEntry({ id: 'a', result: '5' })); // false
```

**SEE:** `untrusted text → parse with error handling → unknown → validate → typed domain value`. Malformed JSON can throw before shape validation. A real boundary may also need length limits, version checks, uniqueness and business rules. Section 18 combines parsing and validation.

**Interview:** “What is wrong with `JSON.parse(text) as Entry[]`?” The assertion does not inspect the array, its elements or numeric bounds. **ANGULAR BRIDGE:** Chapter 9 restores storage through a decoder. A generic `http.get<Entry[]>()` is also a static expectation, not a payload schema validator.

## 15. Discriminated unions, never and exhaustive decisions

```ts
type Action =
  | { readonly kind: 'digit'; readonly value: string }
  | { readonly kind: 'clear' };
function assertNever(value: never): never {
  throw new Error(`Unhandled action: ${JSON.stringify(value)}`);
}
function update(display: string, action: Action): string {
  switch (action.kind) {
    case 'digit': return display === '0' ? action.value : display + action.value;
    case 'clear': return '0';
    default: return assertNever(action);
  }
}
console.log(update('0', { kind: 'digit', value: '7' })); // 7
```

The `kind` literal connects each branch to its permitted fields. Add `{ kind: 'backspace' }` to the union without adding a switch branch; the `assertNever` call should now fail compilation. `never` represents an impossible value; `void` describes an unused return value. This little updater assumes a validated digit string; the supplied lab checks that assumption.

**Interview:** “Why not use independent `isLoading`, `hasError` and `hasData` booleans everywhere?” Some combinations may be invalid. A union such as `loading | ready(data) | error(message)` expresses allowed alternatives directly. **ANGULAR BRIDGE:** Chapter 3 makes editing, result and error transitions explicit.

## 16. Generics, constraints, keyof and utility types

Generics preserve relationships between types. A constrained type parameter states which operations are safe for every permitted input. It is stronger than returning `any` because callers keep the specific type relationship. [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html).

```ts
function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}
function readProperty<T, K extends keyof T>(value: T, key: K): T[K] {
  return value[key];
}
interface Settings { theme: 'light' | 'dark'; limit: number; }
type SettingsPatch = Partial<Settings>;
type ThemeOnly = Pick<Settings, 'theme'>;
type ThemeLabels = Record<Settings['theme'], string>;
const labels: ThemeLabels = { light: 'Day', dark: 'Night' };
const settings: Readonly<Settings> = { theme: 'light', limit: 20 };
console.log(first([2, 3]), first([])); // 2 undefined
console.log(readProperty(settings, 'limit'), labels.dark); // 20 Night
// readProperty(settings, 'missing'); // Expected compile error.
```

`keyof` forms a union of property keys; `T[K]` selects the corresponding property type. `Partial<T>` makes properties optional, `Pick<T, K>` selects properties, `Omit<T, K>` removes named properties, `Readonly<T>` restricts writes, and `Record<K, V>` maps keys to a value type. These are static transformations, not object-copy operations. `Partial` and `Readonly` are shallow. [Utility types](https://www.typescriptlang.org/docs/handbook/utility-types.html).

**Interview:** “Why does `first` return `T | undefined`?” An empty input is valid, so its missing result belongs in the contract. **ANGULAR BRIDGE:** generic signal, input, output and HTTP APIs preserve types while runtime rules still need deliberate validation.

## 17. Modules, decorators and the Angular vocabulary

Modules expose selected values and types through `export`, and consumers name their dependencies through `import`. Type-only imports are erased. A runtime class can be a value; an interface cannot act as a runtime dependency-injection token. [Modules](https://www.typescriptlang.org/docs/handbook/2/modules.html).

```ts
// models.ts
export interface Entry { readonly id: string; readonly result: number; }
export const HISTORY_LIMIT = 20;
```

```ts
// consumer.ts — lives beside models.ts
import type { Entry } from './models';
import { HISTORY_LIMIT } from './models';
export const history: readonly Entry[] = [];
console.log(HISTORY_LIMIT, history.length);
```

This Angular-only reading exercise runs inside the configured Angular project, not as a Node script:

```ts
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-language-bridge',
  standalone: true,
  template: `<button type="button" (click)="append('7')">7</button>
             <output>{{ display() }} ({{ length() }} characters)</output>`,
})
export class LanguageBridge {
  readonly display = signal('0');
  readonly length = computed(() => this.display().length);
  append(digit: string): void {
    this.display.update(current => current === '0' ? digit : current + digit);
  }
}
```

| Syntax | Who owns it? | Explain it aloud |
|---|---|---|
| `import`, class, arrow, ternary, `this` | JavaScript | Module dependency, instance, callback and branch |
| `string`, `: void`, `readonly` | TypeScript | Static contract and assignment restrictions |
| `@Component(...)` | Angular metadata using decorator syntax | Compiler learns selector and template |
| `signal`, `computed`, `.update` | Angular APIs | Writable source, derived value and published update |
| `(click)`, `{{ ... }}` | Angular template syntax | Event binding and rendered expression |

A decorator supplies metadata or behavior according to its implementation and compilation mode. This repo's Angular setup enables `experimentalDecorators`; do not assume a generic standard-decorator example can be substituted for Angular's configured model. A TypeScript import makes a symbol available to the file; Angular `imports` additionally establishes standalone template dependencies. [Component anatomy](https://angular.dev/guide/components).

**Interview:** “Does `readonly display` prevent `.set()`?” It prevents assigning a different signal to the property; it does not prohibit calling the signal's methods. **VERIFY:** explain every line above before beginning Chapter 1.

## 18. Worked language lab: a typed history boundary

**Interview scenario:** “Restore calculator history from storage, reject invalid payloads, append immutably, and summarize the latest successful results.” This combines JSON, `unknown`, narrowing, unions, array methods, `readonly` and pure functions without Angular.

**Workflow:** `stored string → safe parse → array check → every entry validated → ready / error → append new array → total`. The full code below is also [the runnable source](examples/prerequisites/lab.ts). Run its verification with `npm run check:prerequisites`.

```ts
// examples/prerequisites/lab.ts
export interface Entry {
  readonly id: string;
  readonly result: number;
}
export type LoadState =
  | { readonly kind: 'ready'; readonly entries: readonly Entry[] }
  | { readonly kind: 'error'; readonly message: string };

export function isEntry(value: unknown): value is Entry {
  return typeof value === 'object' && value !== null
    && 'id' in value && typeof value.id === 'string'
    && value.id.trim().length > 0
    && 'result' in value && typeof value.result === 'number'
    && Number.isFinite(value.result);
}

export function loadHistory(text: string): LoadState {
  let raw: unknown;
  try { raw = JSON.parse(text); }
  catch { return { kind: 'error', message: 'Invalid JSON' }; }
  if (!Array.isArray(raw)) return { kind: 'error', message: 'Expected an array' };
  const entries: readonly unknown[] = raw;
  if (!entries.every(isEntry)) return { kind: 'error', message: 'Invalid entry' };
  if (new Set(entries.map(entry => entry.id)).size !== entries.length) {
    return { kind: 'error', message: 'Duplicate ID' };
  }
  return {
    kind: 'ready',
    entries: entries.map(entry => ({ id: entry.id, result: entry.result })),
  };
}

export function appendHistory(entries: readonly Entry[], entry: Entry): readonly Entry[] {
  if (!isEntry(entry)) throw new Error('Invalid entry');
  if (entries.some(item => item.id === entry.id)) throw new Error('Duplicate ID');
  return [...entries, { id: entry.id, result: entry.result }];
}

export function total(entries: readonly Entry[]): number {
  return entries.reduce((sum, entry) => sum + entry.result, 0);
}
```

**Trace it:** `loadHistory('[{"id":"a","result":5}]')` gives a ready state. Narrow with `if (state.kind === 'ready')`; appending `{ id: 'b', result: 12 }` produces two entries totaling `17`, while the old array remains length one. Loading a string result, malformed JSON, duplicate ID, blank ID or non-finite number produces an error. Extra fields are discarded when accepted records are normalized.

**Explain the trade-off:** this lab validates the small contract shown. Chapter 9 adds storage failures, versions, bounds and application policy. Existing array entries passed to `appendHistory` are assumed to be accepted domain values; its incoming entry is checked. Summing finite values can still overflow for extreme inputs, so a real domain should impose result and total bounds. Static `readonly` remains shallow.

## 19. Interview rehearsal: predict, explain and repair

Use a 20-second answer first, then a two-minute walkthrough. Open the answers after making a prediction.

<details>
<summary>1. Does const stop an object from changing?</summary>

It stops rebinding. `const item = { count: 0 }; item.count++` is permitted. TypeScript readonly properties restrict checked writes; runtime freezing is separate and shallow by default. Demonstrate the distinction rather than calling all three “immutable.”

</details>

<details>
<summary>2. Why is an outer spread insufficient for a nested update?</summary>

Only the outer object is copied. Its nested reference still points to the original nested object. Copy the modified path and verify both that the old value is preserved and that the changed reference differs. Keep unchanged branches shared deliberately.

</details>

<details>
<summary>3. What do the two closure counters print?</summary>

The calls print `1 2 1`. The first two use one captured count binding; the third uses the second factory call's binding. If both counters unexpectedly share a value, look for state declared outside the factory.

</details>

<details>
<summary>4. What runs first: a zero-delay timer or a resolved Promise handler?</summary>

In the shown script, synchronous logs complete, Promise and queueMicrotask callbacks run in queued order at the checkpoint, and the timer executes in a later task. Zero delay does not make the timer interrupt the current script. Avoid generalizing this into a guarantee about exact paint timing.

</details>

<details>
<summary>5. Does await freeze the page? Does Promise.all cancel siblings?</summary>

Await suspends the async function's continuation while other work can run. A long synchronous computation still blocks its thread. Promise.all rejects when an input rejects; cancellation requires explicit producer support. Show a request's AbortSignal and explain its ownership.

</details>

<details>
<summary>6. Why can a detached class method fail?</summary>

Its receiver can be lost, so `this` is no longer the instance. Preserve the receiver with a wrapper, an appropriate arrow field or a stable bound function. Keep the same callback object if it will later be removed from an event target.

</details>

<details>
<summary>7. Why choose unknown at a JSON boundary?</summary>

It forces consumers to establish a usable shape. Parse errors, schema errors and business-rule failures are separate. Casting to an interface performs none of those checks. Show the accepted and rejected paths in the trust-boundary image.

</details>

<details>
<summary>8. How does a discriminated union improve state modeling?</summary>

The discriminant chooses a valid variant and exposes only that variant's fields. A ready state can require entries while an error requires a message. An exhaustive switch can make a newly added variant a compiler error until it is handled.

</details>

<details>
<summary>9. What does a generic preserve that any loses?</summary>

It preserves a relationship, such as the element type from input array to output element. `first<T>` returns `T | undefined`, acknowledging an empty array. `any` allows unchecked operations and loses the useful relationship.

</details>

<details>
<summary>10. Is a TypeScript import enough to render a standalone Angular child?</summary>

It makes the symbol available to the source file. The parent also needs that component in its Angular template dependencies. Language module visibility and Angular template scope solve different problems. Explain the same distinction for a pipe.

</details>

## 20. Debugging missions and readiness gate

| Mission | Fault to reproduce | Evidence of repair |
|---|---|---|
| A zero preference disappears | Use `limit || 20` with zero | `??` preserves zero while replacing nullish values |
| “Copied” settings mutate the original | Spread outer state, then mutate nested theme | Copy changed path; original theme stays light |
| History jumps order unexpectedly | Sort the original array in place | Sort a copy; original order is preserved |
| A JSON record breaks arithmetic | Assert a string result is a number | Runtime guard rejects it before publishing state |
| A callback loses its receiver | Detach `keypad.press` | Stable wrapper/binding increments the actual instance |
| A new action is silently ignored | Add an unhandled union variant | Exhaustive check fails compilation until implemented |

Before Chapter 1, complete these without notes:

- Predict the equality, shallow-copy, closure and event-loop outputs.
- Write a pure function with typed inputs, a return type and a failure policy.
- Explain `map`, `filter`, `reduce`, `find`, `sort`, rest and spread with one example each.
- Distinguish an object reference, a new object, a readonly type and runtime validation.
- Handle an empty array, malformed JSON, invalid entry and duplicate ID in the language lab.
- Explain a generic, discriminated union, type-only import, decorator and class callback.
- Read the Angular bridge component aloud, identifying language and framework features.

**VERIFY:** `npm run check:prerequisites` checks the supplied lab, its negative cases and the chapter/source match. The remaining experiments are guided practice; not every independent snippet is part of that executable lab.

## 21. Carry the foundations into the Angular chapters

| Language foundation | Next Angular use |
|---|---|
| Modules, classes, decorators | [01 · Components and bootstrap](chapters/01-components.md) |
| Closures, equality, immutable arrays | [02 · Templates and signals](chapters/02-templates-signals.md) |
| Functions, discriminated unions, never | [03 · State and arithmetic](chapters/03-state-and-engine.md) |
| Object contracts, callback types | [04 · Inputs and outputs](chapters/04-component-communication.md) |
| Pure derivation and ownership | [05 · Display and data flow](chapters/05-display-data-flow.md) |
| Runtime class/token identity | [06 · Services and DI](chapters/06-services-di.md) |
| Array transforms and stable IDs | [07 · History and pipes](chapters/07-history-pipes.md) |
| Events, this, closures and cleanup | [08 · Directives and lifecycle](chapters/08-directives-lifecycle.md) |
| unknown, JSON and validation | [09 · Persistence](chapters/09-persistence.md) |
| Composition and public contracts | [10 · Component architecture](chapters/10-component-architecture.md) |
| Event loop, reference equality, measured work | [11 · Performance](chapters/11-performance.md) |
| Pure functions and failure cases | [12 · Testing and refactoring](chapters/12-testing-refactoring.md) |

Continue with [Chapter 1](chapters/01-components.md). See the [four-book roadmap](series-roadmap.md) for how this repository fits into Web Frontend Fundamentals. The language examples target the repository's pinned TypeScript baseline; they do not require upgrading to the newest release. Reference review: **December 12, 2026**.


---

# Chapter 01 — Components and application fundamentals

![Runtime path: browser loads scripts, main bootstraps providers, root instance renders a view tree](assets/infographics/01-bootstrap.svg)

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

**Language bridge:** Connect JavaScript modules, classes and decorator metadata from Chapter 00 to the two distinct scopes: source symbols and template dependencies. Revisit [Chapter 00](chapters/00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.


---

# Chapter 02 — Templates, data binding and reactive state

![Reactive graph: display feeds computed character count and status, while theme has a separate consumer](assets/infographics/02-reactive-graph.svg)

> **Your unlock:** Predict a reactive graph before running it. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

**Goal:** replace repeated markup with a typed keypad; understand reactive dependencies, derived state and rendering. **Time:** 60–90 minutes.

## 1. Model the keypad

Under `features/calculator`, create `models/calculator-button.ts`:

```ts
export type Digit = '0'|'1'|'2'|'3'|'4'|'5'|'6'|'7'|'8'|'9';
export type Operator = '+'|'-'|'*'|'/'|'%';
export type ButtonType = 'number'|'operator'|'action'|'equals'|'decimal';
export interface CalculatorButton {
  readonly id: string;
  readonly label: string;
  readonly type: ButtonType;
  readonly value: string;
  readonly ariaLabel?: string;
  readonly span?: number;
}
```

`constants/calculator-buttons.ts`:

```ts
import type { CalculatorButton } from '../models/calculator-button';

export const CALCULATOR_BUTTONS = [
  { id: 'clear', label: 'AC', type: 'action', value: 'clear', ariaLabel: 'Clear' },
  { id: 'backspace', label: '⌫', type: 'action', value: 'backspace', ariaLabel: 'Backspace' },
  { id: 'modulo', label: '%', type: 'operator', value: '%', ariaLabel: 'Remainder' },
  { id: 'divide', label: '÷', type: 'operator', value: '/', ariaLabel: 'Divide' },
  { id: '7', label: '7', type: 'number', value: '7' },
  { id: '8', label: '8', type: 'number', value: '8' },
  { id: '9', label: '9', type: 'number', value: '9' },
  { id: 'multiply', label: '×', type: 'operator', value: '*', ariaLabel: 'Multiply' },
  { id: '4', label: '4', type: 'number', value: '4' },
  { id: '5', label: '5', type: 'number', value: '5' },
  { id: '6', label: '6', type: 'number', value: '6' },
  { id: 'subtract', label: '−', type: 'operator', value: '-', ariaLabel: 'Subtract' },
  { id: '1', label: '1', type: 'number', value: '1' },
  { id: '2', label: '2', type: 'number', value: '2' },
  { id: '3', label: '3', type: 'number', value: '3' },
  { id: 'add', label: '+', type: 'operator', value: '+', ariaLabel: 'Add' },
  { id: '0', label: '0', type: 'number', value: '0', span: 2 },
  { id: 'decimal', label: '.', type: 'decimal', value: '.' },
  { id: 'equals', label: '=', type: 'equals', value: '=', ariaLabel: 'Calculate result' },
] as const satisfies readonly CalculatorButton[];
```

Literal unions restrict values at compile time. `as const` preserves literal types; `satisfies` checks compatibility without erasing inference. None of these freeze objects at runtime. Separate label from value: `×` is presentation, `*` is arithmetic. `%` means remainder in this curriculum.

## 2. Centralize state and events

Replace the Chapter 1 class with the following version. Keep the existing component metadata but add `FormsModule` to its `imports` and set `changeDetection: ChangeDetectionStrategy.OnPush`.

```ts
import { Component, signal, computed, effect, untracked, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CALCULATOR_BUTTONS } from './constants/calculator-buttons';
import type { CalculatorButton } from './models/calculator-button';

@Component({
  selector: 'app-calculator', standalone: true,
  imports: [FormsModule], templateUrl: './calculator.html',
  styleUrl: './calculator.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Calculator {
  readonly buttons: readonly CalculatorButton[] = CALCULATOR_BUTTONS;
  readonly display = signal('0');
  readonly errorMessage = signal('');
  readonly theme = signal<'light' | 'dark'>('dark');
  readonly showDebug = signal(false);
  readonly maxDisplayLength = 24;
  readonly characterCount = computed(() => this.display().length);
  readonly isDisplayFull = computed(() => this.characterCount() >= this.maxDisplayLength);
  readonly hasError = computed(() => this.errorMessage().length > 0);
  readonly displayFontSize = computed(() => {
    const n = this.characterCount();
    return n > 20 ? 20 : n > 12 ? 28 : 40;
  });
  readonly status = computed(() => this.hasError() ? 'error' : this.isDisplayFull() ? 'full' : 'ready');

  constructor() {
    effect(() => {
      const display = this.display();
      console.debug('Calculator', display, untracked(this.theme));
    });
  }

  toggleTheme(): void {
    this.theme.update(t => t === 'dark' ? 'light' : 'dark');
  }

  isButtonDisabled(button: CalculatorButton): boolean {
    return this.isDisplayFull() && (button.type === 'number' || button.type === 'decimal');
  }

  onButtonClick(button: CalculatorButton): void {
    if (this.isButtonDisabled(button)) return;
    this.errorMessage.set('');
    switch (button.type) {
      case 'number': this.appendDigit(button.value); break;
      case 'operator': this.appendOperator(button.value); break;
      case 'decimal': this.appendDecimal(); break;
      case 'action':
        if (button.value === 'clear') this.display.set('0');
        if (button.value === 'backspace') this.display.update(s => s.slice(0, -1) || '0');
        break;
      case 'equals': this.calculate(); break;
    }
  }

  private appendDigit(digit: string): void {
    this.display.update(s => s === '0' ? digit : s + digit);
  }

  private appendOperator(operator: string): void {
    this.display.update(s => {
      if (/[+*/%\-]$/.test(s)) return s.slice(0, -1) + operator;
      return s.length < this.maxDisplayLength ? s + operator : s;
    });
  }

  private appendDecimal(): void {
    this.display.update(s => {
      const last = s.split(/[+*/%\-]/).at(-1) ?? '';
      if (last.includes('.')) return s;
      const next = s + (last ? '.' : '0.');
      return next.length <= this.maxDisplayLength ? next : s;
    });
  }

  private calculate(): void {
    // Temporary scaffold: Chapter 3 supplies safe evaluation.
    this.errorMessage.set('Arithmetic engine is implemented in Chapter 3');
  }
}
```

If you already have a working Chapter 1 evaluator, you can retain your existing `calculate()` during this local refactoring lesson. Do not deploy an `eval()` implementation. The supplied scaffold deliberately avoids it and makes the missing engine explicit. Input normalization in this chapter is provisional; Chapter 3 supplies a complete state transition layer.

## 3. Generate the UI using control flow

Replace `calculator.html`:

```html
<section class="calculator" [class.light-theme]="theme() === 'light'" aria-label="Calculator">
  <button type="button" (click)="toggleTheme()">Switch to {{ theme() === 'dark' ? 'light' : 'dark' }}</button>
  <div class="display" [style.font-size.px]="displayFontSize()" aria-live="polite">{{ display() }}</div>
  @if (hasError()) { <p class="error-message" role="alert">{{ errorMessage() }}</p> }
  <div class="keypad">
    @for (button of buttons; track button.id) {
      <button type="button"
        [class.operator]="button.type === 'operator'"
        [class.action]="button.type === 'action'"
        [class.equals]="button.type === 'equals'"
        [style.grid-column]="'span ' + (button.span ?? 1)"
        [disabled]="isButtonDisabled(button)"
        [attr.aria-label]="button.ariaLabel ?? button.label"
        (click)="onButtonClick(button)">{{ button.label }}</button>
    } @empty { <p>No keys configured.</p> }
  </div>
  <p>
    @switch (status()) {
      @case ('error') { <span>Error</span> }
      @case ('full') { <span>Input limit reached</span> }
      @case ('ready') { <span>Ready</span> }
    }
  </p>
  <label><input type="checkbox" [(ngModel)]="showDebug"> Show debug</label>
  @if (showDebug()) {
    <pre>Display: {{ display() }}
Characters: {{ characterCount() }}
Font: {{ displayFontSize() }}
Status: {{ status() }}</pre>
  }
</section>
```

`@for` maintains a view for each item. Stable unique tracking keys allow views to be reused or moved; `track $index` is suitable only for static order. Try `$index`, `$count`, `$first`, `$last`, `$even`, `$odd`. Legacy `*ngFor` requires the relevant directive/module and uses `trackBy`. Built-in control flow does not require `CommonModule`.

`@if` creates/destroys the conditional view. `[hidden]` normally keeps it alive and toggles visibility; use that distinction intentionally. `@switch` expresses mutually exclusive display states.

| Binding | Direction / purpose |
|---|---|
| `{{ value() }}` | Component → text |
| `[disabled]="condition()"` | Component → DOM property |
| `[attr.aria-label]="label"` | Component → HTML attribute |
| `(click)="handler()"` | Event → component |
| `[(ngModel)]="showDebug"` | Two-way binding to a writable signal |
| `[class.active]="condition"` | Conditional CSS class |
| `[style.font-size.px]="size()"` | Style with unit |

`disabled="false"` still disables an HTML button because the Boolean attribute is present. Use property binding for dynamic Boolean state. The explicit equivalent of the checkbox binding is `[ngModel]="showDebug()" (ngModelChange)="showDebug.set($event)"`. Modern Angular allows a writable signal directly in the banana-in-a-box expression. Legacy components commonly use ordinary fields or `@Input` / `@Output` pairs.

## 4. Styles and theme

Append to Chapter 1 styles, replacing conflicting properties as necessary:

```scss
.calculator {
  --calculator-bg: #18181b; --display-bg: #27272a;
  --text-color: #fff; --button-bg: #3f3f46;
  background: var(--calculator-bg); color: var(--text-color);
  &.light-theme {
    --calculator-bg: #e5e7eb; --display-bg: #fff;
    --text-color: #18181b; --button-bg: #d1d5db;
  }
}
.display { background: var(--display-bg); color: var(--text-color); }
button {
  background: var(--button-bg); color: var(--text-color);
  &.operator { background: #92400e; color: #fff; }
  &.action { background: #52525b; color: #fff; }
  &.equals { background: #a16207; color: #fff; }
  &:disabled { opacity: .45; cursor: not-allowed; }
}
.error-message { color: #dc2626; }
pre { white-space: pre-wrap; overflow-wrap: anywhere; }
```

## 5. Signals deep dive

A writable signal is a source of truth. A computed signal derives from other signals, is evaluated lazily and caches the result until a dependency invalidates it. A reactive consumer tracks signals actually read during its current execution. Example: `computed(() => showDebug() ? display() : 'hidden')` does not depend on the display while debug mode is off. Default equality is `Object.is`.

Do not maintain `characterCount` as a separate writable signal; that duplicates state. Do not use `effect` to copy one signal into another. Effects are for imperative boundaries (logs, storage, third-party APIs), not your default business logic. They run initially and are scheduled again as dependencies change; they do not necessarily run once synchronously per write. An effect created in the component injection context is normally destroyed with it. `untracked(this.theme)` reads a value without establishing that dependency. Try toggling theme and observing the display logger.

For arrays, use a new reference: `history.update(items => [...items, entry])`. Mutating via `history().push(entry)` or returning the same mutated array from `.update()` does not notify consumers under default equality. `asReadonly()` later protects the signal API, not deep object mutation.

## 6. Rendering and experiments

OnPush enables Angular to skip eligible subtrees; it is not an instruction to never check the component again. Changed bound inputs, relevant events, reactive template notifications and explicit marking can cause refresh. Angular uses compiled templates and binding checks rather than a virtual DOM diff. Signals notify consumers; rendering still uses Angular's view infrastructure.

Try Angular DevTools and inspect the DOM. A component check is not the same thing as a DOM mutation. Change `track button.id` temporarily to `$index`, reorder keys and observe identity/focus; revert the experiment.

## 7. Lab and acceptance checks

- All 19 keypad buttons are driven by configuration; zero spans two columns.
- `7 8 9` displays `789`; two decimals in one operand are rejected; AC resets.
- At 24 characters numeric buttons disable; font size responds to length.
- Theme and debug mode update independently; debug view is destroyed when hidden.
- The error state appears for the scaffold; if using an earlier evaluator, wire its failures into `errorMessage`.
- Explain `signal`, `computed`, `effect`, `untracked`, stable tracking, immutable updates and OnPush without notes.

## 8. Interview questions

1. Why not make `buttons` a signal? Configuration is static; no reactive notification is needed.
2. What causes a computed signal to recompute? A tracked dependency changes, then the invalidated value is needed.
3. Why use `track button.id`? Stable identity preserves views and avoids unnecessary recreation.
4. Why not derive state using effects? They introduce scheduling and duplicated mutable state instead of expressing a direct dependency.
5. Can OnPush render a signal update? Yes, a template consumer is notified and Angular schedules the relevant work.
6. Does `ngModel` require a form element? No. It requires the relevant forms directive; inside a form, name or standalone configuration may also be required.
7. Do signals replace RxJS? No. Signals model current synchronous values; RxJS is valuable for asynchronous streams, cancellation and time-based composition.
8. Why is `eval` inappropriate? It runs arbitrary JavaScript rather than a restricted arithmetic language.

**Commit:** `feat(calculator): chapter 2 templates and reactive state`

**References:** [binding](https://angular.dev/guide/templates/binding), [control flow](https://angular.dev/guide/templates/control-flow), [signals](https://angular.dev/guide/signals), [effects](https://angular.dev/guide/signals/effect), [two-way binding](https://angular.dev/guide/templates/two-way-binding), [OnPush](https://angular.dev/best-practices/skipping-subtrees).

## Senior workshop — Read the reactive graph

![Real Angular Signal Lab showing result 56, a derived count and completed history](assets/screenshots/calculator-light.png)

*A real browser capture of the included teaching demo. The inspector is custom instrumentation backed by signals. Follow its source → derived value → template path. [Explore the gallery](visual-gallery.md).*

Think of the display, character count and status as a tiny dependency graph. A write invalidates affected consumers; a computed value is recalculated when needed. This is different from executing every derivation immediately after each assignment.

### Predict first, run second

This is a standalone TypeScript experiment using Angular's signal functions, independent of the calculator class:

```ts
import { computed, signal } from '@angular/core';

const detailed = signal(false);
const expression = signal('2+3');
let runs = 0; // Teaching instrumentation only.
const caption = computed(() => {
  runs++;
  return detailed() ? `Expression: ${expression()}` : 'Calculator';
});

console.log(caption(), runs); // Calculator, 1
expression.set('9*9');
console.log(caption(), runs); // Calculator, 1
detailed.set(true);
console.log(caption(), runs); // Expression: 9*9, 2
```

Only reads from the most recent execution are dependencies. While `detailed` is false, `expression` is not read. After the branch changes, it becomes a dependency. Production computed functions should remain pure; the counter is deliberately temporary instrumentation.

### Five traps worth recognizing

| Trap | What happened | Repair |
|---|---|---|
| `items().push(item)` | Deep mutation bypassed a signal write | Publish a new array |
| `.set(existingObject)` | Default equality sees the same reference | Use an immutable replacement |
| Effect copies a computed result into another signal | Two writable sources can drift | Derive with `computed` |
| `untracked` wraps the whole effect | Necessary dependencies disappeared | Exclude only incidental reads |
| Template method does a sort | Repeated work and possibly mutation | Derive a copied, sorted list |

Equality is a policy decision. A custom equality function can suppress notifications for values considered equivalent, but comparison itself costs time and can conceal meaningful changes. Prefer clear immutable updates before adding deep equality. `untracked` prevents dependency collection for a read; it does not freeze a value or prevent writes.

### Binding is more than punctuation

`[disabled]="false"` writes a boolean DOM property. `disabled="false"` is still a present HTML boolean attribute, so the button is disabled. `[attr.aria-expanded]` targets an accessibility attribute; `null` removes an attribute binding. Interpolation renders text rather than executing HTML. A signal getter must be called in a binding when you want its value.

> **Tiny Angular delight:** `@if` and `@for` are built-in template syntax. They do not require importing `CommonModule` just to use these blocks. The pipe or directive you use beside them still needs its own template dependency. [Control-flow guide](https://angular.dev/guide/templates/control-flow).

### Interview rehearsal

<details>
<summary>1. Why can updating a signal leave a particular computed value unchanged?</summary>

It may not be a dependency of that computed's current branch, equality may suppress the update, or the derived result may be equivalent. Separate invalidation, recomputation and the resulting value. Inspect reads before adding effects.

</details>

<details>
<summary>2. Are an Observable and a signal interchangeable?</summary>

A signal exposes a current value synchronously. An Observable describes a sequence of notifications that can include errors and completion, with subscription and cancellation semantics. Use streams to express time and concurrency; bridge once at a suitable view boundary. See the field guide for HTTP examples.

</details>

<details>
<summary>3. Why not track a changing list by its array index?</summary>

The index identifies a position. When rows move, a view's local state or focus may become associated with a different record. Track a stable record key for mutable lists. Index tracking can be appropriate for a truly static list whose positions never change.

</details>

**Boss challenge:** make two conditional computed branches, draw which dependencies are active in each, then prove your prediction with a temporary execution counter. Remove instrumentation when done.

## Worked interview walkthrough

**Interviewer:** Why did expression.set change nothing in a computed caption?

**20-second answer:** A computed tracks the signals read in its current branch; a signal outside that branch is not currently a dependency.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | Follow the reactive-graph image: a source reaches only its consumers. |
| **TRACE** | `detailed=false -> caption reads detailed only -> expression changes -> cached caption remains` |
| **EXAMPLE** | The workshop prints Calculator with runs=1, then still runs=1 after expression changes; enabling detailed produces the new expression with runs=2. |
| **TRAP** | Adding an effect to copy expression into another writable caption duplicates state. |
| **VERIFY** | Predict the counter values, run the supplied experiment, then remove instrumentation. |

**Language bridge:** Explain closure reads and Object.is equality before explaining Angular dependency tracking. Revisit [Chapter 00](chapters/00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.


---

# Chapter 03 — Strongly typed state and a safe calculation engine

![State machine: editing evaluates to a result or error, with explicit fresh-entry, chaining and recovery actions](assets/infographics/03-state-machine.svg)

> **Your unlock:** Defend every state transition. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

**Goal:** remove `eval`, isolate domain logic and model transitions explicitly. **Time:** 90–120 minutes.

## 1. Separate domain from framework

Create `domain/engine.ts` and `domain/calculator-state.ts` inside the calculator feature. A pure function depends only on its inputs, returns a result and has no observable side effects. Neither file imports Angular. That makes the domain portable, deterministic and easy to test. A discriminated union models allowed alternatives (similar to Kotlin sealed interfaces); narrowing by `kind` gives the compiler knowledge of the payload.

Use these rules: arithmetic precedence, unary plus/minus, decimals, `%` as remainder, no parentheses, maximum input length 24 for keypad input, finite numbers only. An expression may temporarily end in an operator during editing. Scientific notation is accepted by the engine because JavaScript may display results in that format. This is not a financial-grade decimal engine; binary floating-point rounding is expected.

## 2. Implement the tokenizer and parser

`domain/engine.ts` (complete file):

```ts
export type Evaluation =
  | { readonly ok: true; readonly value: number }
  | { readonly ok: false; readonly message: string };

type Token = { kind: 'number'; value: number } |
  { kind: 'operator'; value: '+' | '-' | '*' | '/' | '%' };

function tokenize(source: string): Token[] {
  if (source.length > 256) throw new Error('Expression too long');
  const tokens: Token[] = [];
  const pattern = /\s*(?:(\d+(?:\.\d*)?|\.\d+)([eE][+-]?\d+)?|([+*/%\-]))/y;
  let offset = 0;
  while (offset < source.length) {
    if (!source.slice(offset).trim()) break;
    pattern.lastIndex = offset;
    const match = pattern.exec(source);
    if (!match) throw new Error('Invalid character or number');
    offset = pattern.lastIndex;
    if (match[1] !== undefined) {
      const value = Number(match[1] + (match[2] ?? ''));
      if (!Number.isFinite(value)) throw new Error('Number out of range');
      tokens.push({ kind: 'number', value });
    } else {
      const value = match[3] as '+' | '-' | '*' | '/' | '%';
      tokens.push({ kind: 'operator', value });
    }
  }
  return tokens;
}

export function evaluate(expression: string): Evaluation {
  try {
    const tokens = tokenize(expression);
    let index = 0;
    const operator = () => {
      const t = tokens[index];
      return t?.kind === 'operator' ? t.value : undefined;
    };
    function atom(): number {
      let sign = 1;
      while (operator() === '+' || operator() === '-') {
        if (operator() === '-') sign = -sign;
        index++;
      }
      const t = tokens[index++];
      if (t?.kind !== 'number') throw new Error('Expected a number');
      return sign * t.value;
    }
    function term(): number {
      let value = atom();
      while (operator() === '*' || operator() === '/' || operator() === '%') {
        const op = operator(); index++;
        const rhs = atom();
        if ((op === '/' || op === '%') && rhs === 0) throw new Error('Division by zero');
        value = op === '*' ? value * rhs : op === '/' ? value / rhs : value % rhs;
        if (!Number.isFinite(value)) throw new Error('Result out of range');
      }
      return value;
    }
    let value = term();
    while (operator() === '+' || operator() === '-') {
      const op = operator(); index++;
      const rhs = term();
      value = op === '+' ? value + rhs : value - rhs;
      if (!Number.isFinite(value)) throw new Error('Result out of range');
    }
    if (index !== tokens.length) throw new Error('Unexpected token');
    return { ok: true, value };
  } catch (error) {
    return { ok: false, message: error instanceof Error ? error.message : 'Invalid expression' };
  }
}

export function formatResult(value: number): string {
  // Display precision policy, not exact decimal arithmetic.
  return String(Number(value.toPrecision(12)));
}
```

The sticky regex must match at the current offset; unlike collecting regex matches indiscriminately, it does not skip invalid characters. The parser consumes atoms, then multiplicative terms, then additive expressions. Each binary level is left-associative. For `2+3*4`, `term()` consumes `3*4` before addition, producing 14. The parser checks that no tokens remain. No dynamic JavaScript execution is used. Token storage and parser traversal are O(n), but repeated suffix slicing/trimming in this simple tokenizer can produce O(n²) character work; the 256-character limit bounds it. A cursor scanner would be appropriate if this limit were removed. Adding parentheses later needs a nested-expression rule and a depth limit.

## 3. Model the state machine

`domain/calculator-state.ts`:

```ts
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
```

The UI replaces a pending binary operator rather than letting users type a second unary operator after it; the parser itself supports unary signs. After a result, a digit begins a new expression, an operator chains from the result, and repeated equals is a no-op. After an error, a digit/decimal starts fresh, AC resets and backspace allows correction. The reducer is the final guard for length even if a keyboard or future UI bypasses the disabled button. Result backspace on scientific notation resets by design to avoid editing exponent fragments. Rounding to 12 significant digits is the explicit display/chaining policy.

## 4. Connect the reducer to Angular

In `calculator.ts`, import `INITIAL_STATE`, `reduce`, `actionFor`, `isInputDisabled`, `MAX_LENGTH` and `CalculatorState` from `./domain/calculator-state`. Replace writable display/error signals and old arithmetic handlers with the following members; retain theme, debug, computed character count/font/status, metadata and template.

```ts
private readonly state = signal<CalculatorState>(INITIAL_STATE);
readonly display = computed(() => this.state().expression);
readonly errorMessage = computed(() => {
  const state = this.state();
  return state.kind === 'error' ? state.message : '';
});
readonly maxDisplayLength = MAX_LENGTH;
// Replace the old isDisplayFull computed so result length does not prevent a new entry.
readonly isDisplayFull = computed(() => this.state().kind === 'editing' && this.characterCount() >= MAX_LENGTH);

isButtonDisabled(button: CalculatorButton): boolean {
  return isInputDisabled(this.state(), button);
}
onButtonClick(button: CalculatorButton): void {
  const action = actionFor(button);
  if (action) this.state.update(state => reduce(state, action));
}
```

Remove `calculate()`, `appendDigit`, `appendOperator`, `appendDecimal` and any old `eval` usage. The component is now responsible for translating UI events and exposing reactive view state; the domain handles rules. No service yet: a pure function does not need DI merely to be called.

## 5. Lab and acceptance criteria

| Input | Expected |
|---|---|
| `2+3*4` | `14` |
| `10-3-2` | `5` |
| `-5*2` (engine directly) | `-10` |
| `8%3` | `2` |
| `0.1+0.2` | approximately `0.3`, displayed `0.3` |
| `1/0`, `2+`, `1..2`, `2abc`, `alert(1)` | structured error |
| `2+3`, equals, `*4`, equals | `20` |
| `2+3`, equals, `7` | `7` |

Implement a small transition table on paper. Add a sign-change action as an optional challenge; decide how it interacts with the current operand, result and operator. Write the tests before changing the reducer. Search your project for `eval(` and `new Function` and remove executable usages.

## 6. Interview questions

1. Why a discriminated union? It prevents inconsistent state combinations and supports narrowing.
2. Why pure functions instead of Angular services for parsing? The algorithm needs no lifecycle, injected dependency or reactive ownership.
3. Why tokenizer plus parser? Tokenization validates the input language; parsing defines structure and precedence.
4. Why a reducer? All events share a deterministic transition path, including keyboard events later.
5. Why not use `Number.isNaN` alone? Infinity also needs to be rejected; `Number.isFinite` captures both.
6. Why are floating-point results approximate? JavaScript numbers use binary floating-point; exact decimal arithmetic needs a different representation/library.

**Commit:** `feat(calculator): chapter 3 typed state and safe parser`

## Senior workshop — Make invalid states difficult to express

![Real Angular teaching demo reporting division by zero while preserving successful history](assets/screenshots/calculator-error.png)

*A designed error state in the runnable companion: failure changes the display contract, while successful history remains intact.*

The engine, reducer and Angular component answer different questions: “What does this expression mean?”, “What state follows this action?”, and “How does the user see and change that state?” Keeping those questions separate makes an interview design easier to defend and a production bug easier to locate.

### Read the state machine as a contract

| Current state | Action | Next state | Invariant |
|---|---|---|---|
| Editing `2+3` | Equals | Result `5` | Evaluate once |
| Result `5` | Digit `7` | Editing `7` | New number starts fresh |
| Result `5` | Operator `*` | Editing `5*` | Chain from displayed result |
| Error `1/0` | Operator `+` | Same error | Do not accidentally continue |
| Error `1/0` | Digit `8` | Editing `8` | Explicit recovery |
| Any | Clear | Editing `0` | Universal reset |

A union is stronger than `isError`, `isResult` and `isEditing` booleans because those booleans permit contradictory combinations. It is still only as strong as its payloads: an arbitrary string can contain an invalid expression. Runtime boundaries and transition tests remain necessary.

For a new union designed for exhaustive handling, use an explicit `never` assertion:

```ts
function assertNever(value: never): never {
  throw new Error(`Unhandled variant: ${JSON.stringify(value)}`);
}

type Phase = { kind: 'editing' } | { kind: 'result' } | { kind: 'error' };
function label(phase: Phase): string {
  switch (phase.kind) {
    case 'editing': return 'Keep going';
    case 'result': return 'Calculated';
    case 'error': return 'Try again';
    default: return assertNever(phase);
  }
}
```

Add `{ kind: 'loading' }` to this experimental union and watch compilation reveal the missing branch. This is especially useful for request states later. It does not turn arbitrary runtime JSON into a trusted union.

### Parser design discussion

The grammar has an ordering: atom → multiplication/division/remainder → addition/subtraction. A chain such as `10-3-2` groups left, yielding 5. Unary signs are consumed inside atoms. Parentheses would introduce nested expressions; exponentiation would need a deliberate precedence and associativity policy. Never bolt either on with a global string replacement.

The input limit bounds work, but the supplied tokenizer repeatedly slices and trims the remaining suffix. Its conservative worst-case character-processing cost can therefore be quadratic in input length; the fixed 256-character cap makes the practical workload tiny. A cursor scanner that examines each character a bounded number of times is preferable if the cap is removed. Token storage and the parser's traversal are linear in token count. This distinction is a good example of checking a complexity claim against implementation details.

**Debugging mission:** `0.1+0.2` displays `0.3`; does this prove exact arithmetic? No. Formatting rounds the display and subsequent chaining uses that formatted result. For a money workflow, clarify scale, rounding mode, currency rules and whether scaled integers or a decimal implementation is required. For integers, also consider the safe-integer limit even when values are finite.

> **Tiny JavaScript delight:** `%` is remainder, so `-8 % 3` is `-2`. It is not automatically mathematical modulo or a calculator percentage key. The UI symbol cannot define the domain semantics for you. [MDN remainder reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder).

### Interview rehearsal

<details>
<summary>1. Why keep the length guard in the reducer if buttons are disabled?</summary>

The reducer is shared by keyboard actions, tests and future interfaces. UI affordances improve feedback but cannot enforce a domain invariant for every caller. Enforce the rule at the transition boundary too.

</details>

<details>
<summary>2. Why return a result union instead of throwing for invalid expressions?</summary>

Invalid user input is expected. An explicit success/error result makes recovery part of the caller's contract. Unexpected infrastructure failures may still use exceptions; choose based on the boundary and expected failure modes.

</details>

<details>
<summary>3. Would you move the parser into an injectable service?</summary>

Only if it acquired a real dependency or policy requiring substitution. Pure functions already compose and test well. Wrapping an algorithm in DI without a need adds indirection without improving its guarantees.

</details>

**Victory checkpoint:** defend each state transition, explain precision policy, and propose three adversarial parser inputs before looking at the tests.

## Worked interview walkthrough

**Interviewer:** How would you evaluate 2+3*4 without eval and recover from division by zero?

**20-second answer:** Tokenize a restricted grammar, respect operator precedence, and express valid and failed evaluation as explicit state transitions.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | Use the state-machine image: editing leads to result or error. |
| **TRACE** | `2+3*4 -> tokens -> multiplication first -> addition -> result 14 -> new digit starts editing` |
| **EXAMPLE** | Enter 2+3*4= for 14. Then enter 1/0= for an error; entering 7 should recover into a fresh expression. |
| **TRAP** | Executing the input as JavaScript accepts a much broader language than arithmetic. |
| **VERIFY** | Check precedence, rejected tokens, zero division, and the digit-after-error transition at pure function boundaries. |

**Language bridge:** Use the Chapter 00 discriminated-union and exhaustive-switch vocabulary to explain state invariants. Revisit [Chapter 00](chapters/00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.


---

# Chapter 04 — Reusable components, inputs and outputs

![Component contract: parent sends key configuration and disabled state; child emits activation intent](assets/infographics/04-contracts.svg)

> **Your unlock:** Design component APIs people can trust. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

**Goal:** define explicit component contracts and learn parent-child communication. **Time:** 45–60 minutes.

## 1. Extract a button component

The feature owns calculation state. The button should know how to render a key, but must not mutate the calculator. A component boundary is useful when it represents a stable UI contract, not merely because a template contains several lines.

Generate `npx ng g c features/calculator/components/calculator-key` or create `components/calculator-key/calculator-key.ts`:

```ts
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import type { CalculatorButton } from '../../models/calculator-button';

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
```

`input.required` enforces a required binding in consuming Angular templates. Its returned signal is read-only from the child perspective; `input(false)` supplies a default. `output()` creates a typed output emitter. An Angular custom output does not bubble like a native DOM event. Prefer event names that describe intent, not `onClick` or names that collide with native events.

`host` binding applies grid column span to the actual grid child (`app-calculator-key`), not the native button inside it. Emulated style scoping means parent `button` selectors do not automatically style the child template. CSS variables inherit across component boundaries and preserve theme support.

## 2. Wire the parent

Import `CalculatorKey` in `calculator.ts`, adding it to `imports` with `FormsModule`. Replace the keypad block in `calculator.html`:

```html
<div class="keypad">
  @for (button of buttons; track button.id) {
    <app-calculator-key [button]="button" [disabled]="isButtonDisabled(button)"
      (pressed)="onButtonClick($event)" />
  }
</div>
```

Flow: parent state → input binding → child renders → child emits user intent → parent reducer updates state → inputs re-evaluated. The child should not inject the feature store in this lesson; it remains usable anywhere. `$event` is the typed payload of the emitted output.

## 3. Modern and legacy forms

Legacy equivalents:

```ts
@Input({ required: true }) button!: CalculatorButton;
@Input() disabled = false;
@Output() pressed = new EventEmitter<CalculatorButton>();
```

These APIs require the corresponding imports. A legacy input is an ordinary property, while an input signal is called as a function and can be consumed in a computed signal. Use either style consistently within a component. `model()` is a writable input/output pair intended for genuinely editable values such as a custom control; this button needs only input and intent output.

## 4. Lab

- Inspect the host element's computed `grid-column`; zero spans two columns.
- Verify mouse and keyboard activation emit one event; disabled buttons do not emit.
- Create a temporary second key with a different label. Confirm that it needs no arithmetic engine.
- Remove the parent `[button]` binding temporarily and read the compiler diagnostic; restore it.
- Try a computed accessible label in the child; decide whether it is worth extracting.

## 5. Interview questions

1. Why not use `model()` for every input? It gives the child write access and a corresponding change output, unnecessary for read-only data.
2. Does `output()` bubble? No; parent binds to the component output explicitly.
3. How does OnPush interact with inputs? Changed bound input values can mark the child for checking; stable references aid skipping.
4. Why does CSS grid span go on the host? Grid layout positions direct children, which are component host elements.
5. What makes a component reusable? A small explicit contract, no unnecessary dependency on feature state, predictable events and accessible markup.

**Commit:** `refactor(calculator): chapter 4 reusable key component`

**References:** [inputs](https://angular.dev/guide/components/inputs), [outputs](https://angular.dev/guide/components/outputs), [host elements](https://angular.dev/guide/components/host-elements).

## Senior workshop — Design a component API someone else can trust

A reusable key is a tiny public library. Its API must say who owns data, what an event means, how disabling works, and which accessibility guarantees a consumer receives. “Reusable” is less about accepting dozens of options than about doing one useful thing predictably.

### Choose the communication mechanism by ownership

| Relationship | Starting choice | Calculator example |
|---|---|---|
| Parent supplies configuration | Required input | Key definition |
| Child reports user intent | Typed output | `pressed` |
| Two siblings coordinate | Common owner or feature store | Key changes display |
| Editable reusable value | Model input or forms control | Optional theme selector |
| Distant feature collaborators | Deliberately scoped service | History and controller |

Do not introduce an application-wide Subject for a parent-child interaction. It hides the caller, widens the event's audience, and turns lifetime management into a new problem. Equally, do not pass a value through ten passive wrappers when a feature provider is the clearer boundary.

### Required is not the same as validated

`input.required<CalculatorButton>()` catches an omitted binding in an Angular template. It does not validate a runtime object fetched from a server, prevent deep mutation, or guarantee that dynamically created components have received their inputs before they are read. Set inputs through `ComponentRef.setInput` and render only after the contract is satisfied.

Use a transform for pure normalization, such as accepting an HTML-like boolean. Use a computed value when deriving from multiple inputs. Use an event or command for a state transition. A transform that writes storage or dispatches actions makes a simple input update unexpectedly side-effectful.

### Debugging mission: “One Enter press calculates twice”

Look for both a native button activation and a custom keydown handler claiming Enter. Observe event propagation and check the actual focused target. Let a focused native button activate normally; the calculator surface should claim shortcuts only when appropriate. A custom Angular output itself does not bubble through ancestor components, but the originating native click can still bubble through the DOM. These are separate event systems.

**Mini lab:** put a native `(click)` listener on the keypad wrapper and a `(pressed)` listener on the key. Log distinct labels temporarily. Click once, explain each notification, then remove the instrumentation. Do not fix the example by stopping every event: that can break legitimate ancestor behavior.

> **Tiny Angular delight:** an output named `pressed` describes intent and leaves implementation flexible. The component can later support pointer, keyboard or assistive activation without changing its parent contract. [Output naming guidance](https://angular.dev/guide/components/outputs).

### Interview rehearsal

<details>
<summary>1. Why should this key avoid injecting CalculatorStore?</summary>

The key's responsibility is rendering configuration and reporting activation. A store dependency would require a feature provider even in a preview or unrelated screen and would hide its effect from the template. The feature controller already has the context to interpret the event.

</details>

<details>
<summary>2. Should a disabled component emit if someone calls its emitter manually?</summary>

The native disabled button prevents user activation. An emitter is still an API callable by code; it is not a security boundary. Critical validation belongs in the handler or domain transition regardless of the visual disabled state. Tests should distinguish native user behavior from direct method calls.

</details>

<details>
<summary>3. When does a component need ControlValueAccessor instead of an output?</summary>

When it must participate as a form control with value, touched and disabled semantics in Angular forms. A calculator action button is an action, not a form value. See the forms section of the field guide for the CVA contract.

</details>

**Boss challenge:** write the key's API documentation in five sentences. If you need to explain the calculator's parser to use it, the boundary is too coupled.

## Worked interview walkthrough

**Interviewer:** How can the same key component serve multiple calculator screens?

**20-second answer:** Keep rendering configuration in inputs and report activation intent through a typed output; let the feature decide the action.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | Follow the contracts image: configuration goes to the child; intent returns to the parent. |
| **TRACE** | `parent config -> child input -> native button click -> pressed output -> parent dispatch` |
| **EXAMPLE** | Supply the add-key definition. Activating it emits that key once; the parent maps it to an operator action. |
| **TRAP** | Injecting the calculator store into every reusable key couples presentation to one feature. |
| **VERIFY** | Use a host to assert the emitted payload; confirm disabled keys emit nothing. |

**Language bridge:** Explain the object contract and callback payload before discussing Angular input/output APIs. Revisit [Chapter 00](chapters/00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.


---

# Chapter 05 — Presentational components and unidirectional data flow

![State ownership: feature controls domain state, display derives rendering policy, key reports user intent](assets/infographics/05-ownership.svg)

> **Your unlock:** Give each state one clear owner. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

**Goal:** separate rendering decisions from feature orchestration; design derived state at the right boundary. **Time:** 45–60 minutes.

## 1. Extract the display

Create `components/calculator-display/calculator-display.ts`:

```ts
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
```

Import the display component into the feature's metadata. Replace the display and error paragraph in the parent:

```html
<app-calculator-display [value]="display()" [error]="errorMessage()" />
```

Remove `displayFontSize` from the parent and remove its line from the debug panel, because visual font policy now belongs to the display. Keep character count for the input limit and debug. Keep `status` in the parent for application-level readiness. Remove unused parent `.display` and `.error-message` styles if no longer referenced.

## 2. Decide where state belongs

| Concern | Owner | Reason |
|---|---|---|
| Expression, result, error | Feature | Business workflow |
| Theme | Feature | Affects multiple descendants |
| Font size | Display | Local visual derivation |
| Key label / disabled | Key input | Parent supplies configuration |
| Debug preference | Feature | UI-only state |

A presentational component is not necessarily stateless: it can have local UI state and derived signals. The distinction is whether it owns the feature's business decisions. State that multiple sibling components need should usually live at their nearest common owner. Avoid injecting every shared value into a global singleton.

Data flow:

```text
Calculator (feature controller)
  ├── expression/error → CalculatorDisplay
  └── button/disabled → CalculatorKey × 19
                         └── pressed → Calculator → reduce()
```

Inputs are data, outputs are intent. A sibling should not directly mutate another sibling. Avoid duplicated two-way synchronization between them.

## 3. Input transforms and model inputs (lab)

For an optional UI setting, a transform can normalize inbound values; e.g. `readonly compact = input(false, { transform: booleanAttribute });` with `booleanAttribute` imported from Angular. A transform should be pure. A required input is only safe to read once the caller has set it; a computed signal defers its read until needed. Do not read it eagerly in the constructor.

Try a separate theme toggle with `readonly theme = model<'light'|'dark'>('dark')` (import `model`); its button sets the model. The parent can bind `[(theme)]="theme"` to its writable signal. This is an exercise, not a required replacement: for the baseline retain the explicit parent theme toggle, making its ownership clear.

## 4. Acceptance checks

- All behavior from Chapter 3 remains unchanged.
- Enter 13 then 21 characters and confirm the child controls font size.
- Light/dark theme propagates through CSS custom properties.
- Render the display with a static value in a temporary host. No feature service needed.
- Inspect Angular DevTools: parent owns arithmetic, keys and display are independent component instances.

## 5. Interview questions

1. Where should derived state live? Close to its consumer, or at the common owner if shared; avoid storing duplicates.
2. Why not read required input in a constructor? Angular may not have supplied it yet.
3. What does an input transform do? Converts inbound data to a normalized input value without side effects.
4. What is state lifting? Moving shared state to a common owner to maintain a single source of truth.
5. What is the risk of over-componentization? More contracts and indirection without meaningful reuse, ownership or testability.

**Commit:** `refactor(calculator): chapter 5 presentational display and data flow`

**References:** [component inputs](https://angular.dev/guide/components/inputs), [signals](https://angular.dev/guide/signals), [two-way binding](https://angular.dev/guide/templates/two-way-binding).

## Senior workshop — State ownership is an architectural decision

“Put everything in a service” and “keep everything local” are both poor universal rules. Start with lifetime, audience and authority. The expression must survive child display recreation; a hover highlight does not. Two independent calculators need independent arithmetic state; a truly application-wide language preference may be shared.

### A useful state inventory

| Kind | Example | Suitable owner | Persistence |
|---|---|---|---|
| Domain | Editing/result/error union | Feature store | Deliberately omitted here |
| Derived domain | Whether another digit is allowed | Computed or pure selector | Recompute |
| Presentation | Display font size | Display component | Recompute |
| Interaction | Open help tooltip | Closest UI component | Usually none |
| User preference | Theme | Feature or app policy | Optional |
| Remote resource | Saved server calculations | Async feature boundary | Cache with explicit policy |

Keep derived values derived. Storing both `expression` and `characterCount` as writable state requires every mutation path to keep them synchronized. A computed selector expresses that invariant once. Avoid effects that shuttle values between siblings; tracing a direct input/output flow is easier than tracing a feedback loop.

### Build a view model without duplicating authority

This optional addition belongs inside `CalculatorDisplay`; the existing required `value` input remains the authority:

```ts
readonly presentation = computed(() => {
  const value = this.value();
  return {
    text: value,
    compact: value.length > 12,
    fontSize: value.length > 20 ? 20 : value.length > 12 ? 28 : 40,
  } as const;
});
```

A view model can group a cohesive rendering policy. It also creates a new object when recomputed, which can matter if passed to many OnPush children. Prefer a few clear primitive inputs when a view-model object adds no real benefit. Architecture is about trade-offs, not maximizing abstractions.

### Debugging mission: “The result flashes and goes back”

Search for two owners writing the same concept: a child model, a parent signal and an effect that copies an older input back are common suspects. Trace one user event through each write. Delete the redundant source of truth or turn it into a derivation. Adding another synchronization effect usually expands the loop.

For rendering errors such as a post-check value change, examine when a binding was modified. A late lifecycle hook that changes parent-visible state can violate the expected traversal. Do not reach for `setTimeout` merely to defer the symptom; repair ownership or move initialization to the correct phase.

> **Tiny UI delight:** tabular numeric glyphs (`font-variant-numeric: tabular-nums`) stop digit widths from making a calculator feel visually jittery. A tiny CSS decision can make state changes feel calmer.

### Interview rehearsal

<details>
<summary>1. Can a presentational component have a signal?</summary>

Yes. It may own local interaction state or derive its appearance. The useful distinction is whether it owns the feature's business decisions and dependencies, not whether its class has zero state.

</details>

<details>
<summary>2. Where should an HTTP loading flag live?</summary>

With the owner of the request lifecycle. A loading/success/error union often prevents contradictory combinations better than unrelated flags. Children receive the state they need and emit retry intent; they should not guess request status from an empty list.

</details>

<details>
<summary>3. When would you introduce a global state library?</summary>

When cross-feature coordination, event traceability, effects orchestration or team conventions justify its cost. Compare an explicit feature signal store first. “The app has many components” alone does not establish a need for global state.

</details>

**Victory checkpoint:** pick five fields from your calculator, name their owner and lifetime, and explain what would happen if that owner were destroyed.

## Worked interview walkthrough

**Interviewer:** Where should character count and display font size live?

**20-second answer:** Keep expression state with its authoritative owner and derive presentation values from the display input.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | Use the ownership image: feature state, display presentation and key activation have separate owners. |
| **TRACE** | `feature expression -> display input -> derived length/font size -> rendered output` |
| **EXAMPLE** | Changing 0 to 123456789 changes the derived count from 1 to 9; it should not require updating a second writable count. |
| **TRAP** | A child that echoes every input back as a state update can create a feedback loop. |
| **VERIFY** | Change the input once and confirm output text, derived count and sizing agree without a second command. |

**Language bridge:** Relate pure functions and derived values to a single authoritative state source. Revisit [Chapter 00](chapters/00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.


---

# Chapter 06 — Services, dependency injection and feature-scoped state

![Injector tree: two calculator component providers own two distinct store instances](assets/infographics/06-injectors.svg)

> **Your unlock:** Predict which injector supplies an instance. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

**Goal:** understand injectors and provider scope by moving feature state out of the component. **Time:** 60–75 minutes.

## 1. Why a service now?

By Chapter 5, the controller owns the state, derives presentation data and handles input. History and persistence will add new consumers. A store service provides a cohesive boundary for that state. Keep parsing and reducer functions framework-independent. DI supplies instances and dependencies; it does not make ordinary algorithms better automatically.

Create `services/calculator-store.ts`:

```ts
import { Injectable, computed, signal } from '@angular/core';
import { INITIAL_STATE, MAX_LENGTH, reduce, isInputDisabled } from '../domain/calculator-state';
import type { CalculatorAction, CalculatorState } from '../domain/calculator-state';
import type { CalculatorButton } from '../models/calculator-button';

@Injectable()
export class CalculatorStore {
  private readonly state = signal<CalculatorState>(INITIAL_STATE);
  readonly snapshot = this.state.asReadonly();
  readonly display = computed(() => this.state().expression);
  readonly errorMessage = computed(() => {
    const state = this.state();
    return state.kind === 'error' ? state.message : '';
  });
  readonly isDisplayFull = computed(() => this.state().kind === 'editing' && this.display().length >= MAX_LENGTH);

  dispatch(action: CalculatorAction): void {
    this.state.update(state => reduce(state, action));
  }

  isButtonDisabled(button: CalculatorButton): boolean {
    return isInputDisabled(this.state(), button);
  }
}
```

Use a private writable signal and expose read-only signals and commands. `asReadonly()` hides the signal's `.set()` and `.update()`, but does not deeply freeze its object value. Readonly domain types and immutable transitions still matter.

## 2. Provide the store at the feature boundary

Add `providers: [CalculatorStore]` to the calculator component metadata and import `inject` from Angular core. Remove its old private state and replace the display/error/full fields and event methods with:

```ts
private readonly store = inject(CalculatorStore);
readonly display = this.store.display;
readonly errorMessage = this.store.errorMessage;
readonly isDisplayFull = this.store.isDisplayFull;

isButtonDisabled(button: CalculatorButton): boolean {
  return this.store.isButtonDisabled(button);
}
onButtonClick(button: CalculatorButton): void {
  const action = actionFor(button);
  if (action) this.store.dispatch(action);
}
```

Keep theme, debug, status, character count and button config in the parent. Remove unused reducer and state imports; keep `actionFor`. A class-field initializer can call `inject()` because Angular constructs the class in an injection context. Calling `inject()` in an arbitrary event handler generally fails. Constructor injection remains a valid alternative: `constructor(private readonly store: CalculatorStore) {}`. If you retain the logging constructor, merge it rather than declare another constructor.

## 3. Understand injector hierarchies

Angular resolves a token through injector hierarchies, including element injectors and environment injectors. A provider at the calculator component creates a store scoped to that component instance and accessible to eligible descendants. A root-provided service (`@Injectable({ providedIn: 'root' })`) normally shares an instance throughout that application environment. `providers: [CalculatorStore]` is shorthand for a class provider. A service class can be a token; an interface cannot because TypeScript interfaces are erased at runtime.

Provider alternatives (illustrative):

```ts
{ provide: CalculatorStore, useClass: CalculatorStore }
// useValue: supply a fixed object, useful for test doubles
// useFactory: construct from dependencies, lazily on resolution
// useExisting: alias one token to another instance
```

`self`, `skipSelf`, `optional` and `host` alter lookup behavior; use them only when you have a clear scope requirement. Component `viewProviders` restrict visibility to the component's view rather than projected content; ordinary `providers` are appropriate here.

## 4. Experiment with lifetime

Temporarily render two `<app-calculator />` elements in `app.html`. Enter different expressions. They must be independent because each host provides its own store. Move the provider to application config temporarily and remove component providers; observe shared state. Restore feature-level scope. This is the Angular equivalent of selecting a lifetime/scope in a DI graph rather than making every object a singleton.

## 5. Lab and interview questions

- Check existing arithmetic and debug behavior after the migration.
- Add a public `reset()` command as a wrapper around dispatching `clear`; decide whether that API actually adds value.
- Why DI instead of `new CalculatorStore()`? Angular manages resolution, dependency construction, scope and lifecycle; tests can substitute dependencies.
- Why not provide every store at root? Independent feature instances could accidentally share state and root lifetime may be too long.
- What is an injection token? A runtime identity used for resolution, including non-class values through `InjectionToken`.
- Does `inject()` work outside class construction? Only in a valid injection context, e.g. provider factories or `runInInjectionContext`; ordinary callbacks are not automatically contexts.
- Is a service mandatory for all business logic? No; framework-independent pure functions often suffice.

**Commit:** `refactor(calculator): chapter 6 feature scoped store`

**References:** [DI essentials](https://angular.dev/essentials/dependency-injection), [hierarchical injectors](https://angular.dev/guide/di/hierarchical-dependency-injection), [providers](https://angular.dev/guide/di/dependency-injection-providers).

## Senior workshop — Predict the instance before running the app

DI is a lookup system plus object ownership. The question is not just “Is this injectable?” but “Which injector answers this request, and how long does its instance live?” A root provider can be shadowed by a nearer component provider for the same token.

### Provider choices have different identity semantics

| Provider | Meaning | Interview trap |
|---|---|---|
| `useClass` | Construct the selected implementation | A second provider can construct a second instance |
| `useExisting` | Resolve another token as the same object | An alias, not a new object |
| `useValue` | Return the supplied value | A mutable object may be shared by all consumers |
| `useFactory` | Produce a value using dependencies | Resolution is scoped; not a fresh call on every injection |
| `multi: true` | Contribute to an array under a token | All consumers must expect the collection contract |

For example, `{ provide: ReadOnlyStore, useExisting: CalculatorStore }` can expose an alternative token backed by the existing store. `ReadOnlyStore` must be a real runtime token (a class or `InjectionToken`), not a TypeScript interface. Substituting `useClass: CalculatorStore` would construct a distinct instance under that provider.

### Injection context is synchronous

`inject()` works during Angular-managed construction and synchronous provider factories. Capturing a dependency before an asynchronous boundary is different from injecting afterward. This is an illustrative service pattern:

```ts
import { Injectable, InjectionToken, inject } from '@angular/core';

const LOG = new InjectionToken<(message: string) => void>('Log', {
  providedIn: 'root', factory: () => message => console.info(message),
});

@Injectable({ providedIn: 'root' })
export class Audit {
  private readonly log = inject(LOG);
  async record(): Promise<void> {
    await Promise.resolve();
    this.log('Saved'); // Dependency was captured during construction.
    // inject(LOG) here would have no automatic injection context.
  }
}
```

Even `runInInjectionContext` does not preserve the context across `await`. Constructor injection also works; choose clarity and consistency rather than treating `inject()` as a requirement for every class.

### Debugging mission: two calculators unexpectedly mirror each other

Check component providers, then application providers. Inspect the store obtained from each feature element's injector. If both point to one root instance, state sharing is expected. If the store is independent but reload behavior collides, check the storage key: DI isolation does not imply persistence isolation. This distinction becomes crucial in multi-tenant screens.

For SSR, think about the server request boundary too. Do not place one user's request state in a module-level mutable object. A provider graph must match request and application ownership, not merely make a test pass.

> **Tiny Angular delight:** two `InjectionToken('Settings')` calls create different tokens even though their descriptions match. The description is a debugging label; object identity determines resolution. [InjectionToken API](https://angular.dev/api/core/InjectionToken).

### Interview rehearsal

<details>
<summary>1. Why can TestBed.inject return a different store from the component?</summary>

It resolves from the test environment injector. The component may supply its own nearer provider. Ask the fixture's element injector for the actual component-scoped dependency when asserting instance state.

</details>

<details>
<summary>2. Does providedIn: 'root' guarantee one instance in every possible context?</summary>

It supplies a root-level provider in an application environment. Local overrides or separate application environments can create other instances. State the scope explicitly instead of calling every root service a universal singleton.

</details>

<details>
<summary>3. How do you break a circular dependency?</summary>

First revisit responsibilities and dependency direction. Extract a shared capability or pass intent through the feature owner. `forwardRef` can address some declaration-reference timing cases; it does not repair an actual runtime construction cycle.

</details>

**Boss challenge:** draw three component hosts and their providers, predict which consumers share a store, then validate reference equality in a fixture.

## Worked interview walkthrough

**Interviewer:** Why do two calculator instances unexpectedly share their expression?

**20-second answer:** The provider scope determines which consumers receive the same service instance.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | Use the injector-tree image: each component provider owns a distinct store. |
| **TRACE** | `calculator A provider -> store A; calculator B provider -> store B` |
| **EXAMPLE** | Provide CalculatorStore on each feature component. Enter 7 in A; B should retain 0. Move provision to the shared root to observe shared identity. |
| **TRAP** | Two independent stores can still collide if both persist to the same external storage key. |
| **VERIFY** | Assert instance identity and state isolation separately; investigate persistence as another boundary. |

**Language bridge:** A class is a runtime value. An interface is erased, so use an appropriate runtime token for an abstract dependency. Revisit [Chapter 00](chapters/00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.


---

# Chapter 07 — Calculation history, immutable collections and pipes

![Record identity: rows keep their IDs when a new calculation is prepended](assets/infographics/07-identity.svg)

> **Your unlock:** Preserve record identity through change. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

**Goal:** record completed calculations and render a typed list with filtering, formatting and stable identity. **Time:** 60–75 minutes.

## 1. Define the history contract

Create `models/history-entry.ts`:

```ts
export interface HistoryEntry {
  readonly id: number;
  readonly expression: string;
  readonly result: string;
  readonly timestamp: number;
}
export const HISTORY_LIMIT = 100;
```

In `CalculatorStore`, import the model and constant. Add these members and replace the old `dispatch` method:

```ts
private readonly historyState = signal<readonly HistoryEntry[]>([]);
readonly history = this.historyState.asReadonly();
private nextId = 1;

 dispatch(action: CalculatorAction): void {
  const before = this.state();
  const after = reduce(before, action);
  this.state.set(after);
  if (action.kind === 'equals' && before.kind === 'editing' && after.kind === 'result') {
    const entry: HistoryEntry = {
      id: this.nextId++, expression: before.expression,
      result: after.expression, timestamp: Date.now(),
    };
    this.historyState.update(items => [entry, ...items].slice(0, HISTORY_LIMIT));
  }
}
clearHistory(): void { this.historyState.set([]); }
restoreHistory(items: readonly HistoryEntry[]): void {
  const recent = items.slice(0, HISTORY_LIMIT);
  this.historyState.set(recent.map(item => ({ ...item })));
  this.nextId = Math.max(0, ...recent.map(item => item.id)) + 1;
}
recall(entry: HistoryEntry): void {
  this.state.set({ kind: 'result', expression: entry.result });
}
```

`restoreHistory` is a boundary for trusted/validated entries; Chapter 9 validates untrusted storage. Creating a timestamp is a side effect, so it belongs in the store rather than the pure reducer. IDs remain stable even if items are removed or sorted. Restoring history does not rerun operations. Repeated equals on a result must not duplicate entries.

## 2. Implement a pure custom pipe

Create `pipes/expression-format.ts`:

```ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'expressionFormat', standalone: true, pure: true })
export class ExpressionFormat implements PipeTransform {
  transform(value: string): string {
    return value.replaceAll('*', '×').replaceAll('/', '÷');
  }
}
```

This pipe performs presentation formatting without changing the parser's canonical expression. Angular pure pipes rerun for changed primitive arguments or object reference changes, not deep mutations. Impure pipes are invoked more often; avoid them for expensive list processing. Built-in `DatePipe`, `DecimalPipe`, `CurrencyPipe`, `AsyncPipe` and `JsonPipe` are common in enterprise apps. Date formatting uses locale and time zone; the history uses the runtime's local time zone unless explicitly configured.

## 3. Render a history component

Create `components/calculator-history/calculator-history.ts`:

```ts
import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ExpressionFormat } from '../../pipes/expression-format';
import type { HistoryEntry } from '../../models/history-entry';

@Component({
  selector: 'app-calculator-history', standalone: true,
  imports: [DatePipe, ExpressionFormat],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section aria-label="Calculation history">
      <h2>History ({{ entries().length }})</h2>
      <label>Filter <input [value]="query()" (input)="setQuery($event)" /></label>
      <button type="button" (click)="cleared.emit()" [disabled]="!entries().length">Clear history</button>
      <ul>
        @for (entry of filtered(); track entry.id) {
          <li>
            <button type="button" (click)="selected.emit(entry)">
              {{ entry.expression | expressionFormat }} = {{ entry.result }}
            </button>
            <small>{{ entry.timestamp | date:'short' }}</small>
          </li>
        } @empty { <li>No matching calculations</li> }
      </ul>
    </section>
  `,
})
export class CalculatorHistory {
  readonly entries = input.required<readonly HistoryEntry[]>();
  readonly selected = output<HistoryEntry>();
  readonly cleared = output<void>();
  readonly query = signal('');
  readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.entries().filter(e => `${e.expression} ${e.result}`.toLowerCase().includes(q));
  });
  setQuery(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
  }
}
```

Filter is local presentation state, not stored in the shared domain. The computed signal caches the filtered result between dependency changes. Do not put `.filter()` calls directly in a repeatedly checked template method. The `Event` target is cast here because TypeScript cannot infer its HTML type; the handler is only bound to a known input element.

In the parent, add the component to `imports`, import `HistoryEntry`, and add:

```ts
readonly history = this.store.history;
clearHistory(): void { this.store.clearHistory(); }
recall(entry: HistoryEntry): void { this.store.recall(entry); }
```

Add inside the calculator section (after debug):

```html
<app-calculator-history [entries]="history()"
  (selected)="recall($event)" (cleared)="clearHistory()" />
```

## 4. Lab and acceptance tests

- Evaluate `2+3` and `10/2`; newest appears first, with stable IDs and timestamp.
- Evaluate `1/0`; history must not grow. Repeated equals must not add a duplicate.
- Filter by `10`, clear filter, recall a row and continue with an operator.
- Clear history independently of the display. Add more than 100 entries; the list is bounded.
- Add a pure `operatorCount` pipe as an exercise; decide whether that belongs in a pipe or a domain helper when business rules depend on it.

## 5. Interview questions

1. Pure vs impure pipe? Pure pipes reuse output until input arguments change; impure pipes execute on checks more broadly.
2. Why stable history IDs? Identity remains meaningful across filtering, insertion and deletion.
3. Why a computed filter? It is derived state, cached and invalidated by actual dependencies.
4. Why use a separate display format? Rendering symbols should not alter the canonical input grammar.
5. Why cap history? Bounds memory, storage, rendering and worst-case work.

**Commit:** `feat(calculator): chapter 7 history and pure pipes`

**References:** [pipes](https://angular.dev/guide/templates/pipes), [control flow](https://angular.dev/guide/templates/control-flow), [signals](https://angular.dev/guide/signals).

## Senior workshop — Identity is data, position is presentation

History looks like a list of strings, but it is really a collection of records with identity. Once a row can be filtered, reordered, focused or recalled, identity becomes observable behavior. A stable key lets Angular associate an existing view with the same record after the collection changes.

### Separate three kinds of caching

| Mechanism | Reuse boundary | Does not guarantee |
|---|---|---|
| Computed signal | Tracked reactive dependencies | An expensive filter becomes cheap when dependencies change |
| Pure pipe | That pipe binding's input arguments | Global memoization of every argument ever seen |
| Stable `track` key | View identity for a record | No checks, no binding work or no DOM writes |

Stable tracking and immutable collection updates solve different problems. A new array reference notifies consumers; stable row IDs retain record identity across that new array. Keeping IDs but mutating a nested record in place can still leave another pure consumer stale.

### Debugging mission: the wrong row keeps its focus

Render a list with a focusable control, focus a middle row, then insert a new record at the start. Compare `track $index` and `track entry.id`. Track the focused DOM node and the record it represents. Index tracking preserves positions, which can associate local state with another item. Duplicate IDs are also invalid identity: validate or reject them at the boundary.

Do not “fix” a collision with a random tracking expression on every render. That forces recreation and loses useful state. The sequential IDs here work within one local history stream. Multi-device merging would need an identity strategy with a wider uniqueness scope and a conflict policy.

### Design the cost envelope

A local filter over at most 100 records is a sensible bounded design. The full operation still scans records when the query changes. At 100,000 records, measure memory, filtering and rendering separately; virtualization reduces rendered rows but does not make an entire client-side search free. Server filtering or pagination may be necessary.

The history timestamp stores an instant as milliseconds. Formatting adds a locale and time zone. If you require a consistent report, specify those choices and test them; a test snapshot that silently depends on the machine's time zone is fragile. Sorting should use the numeric timestamp, not a localized display string.

> **Tiny Angular delight:** the same history expression can stay canonical as `8/2` while its view displays `8÷2`. A pure formatting pipe keeps a friendly visual language separate from the parser's input language.

### Interview rehearsal

<details>
<summary>1. Is an impure pipe always wrong?</summary>

No. Some behavior intentionally needs checks beyond reference changes. But its execution frequency and cost must be understood. Prefer explicit reactive state for a costly filter rather than hiding collection mutation behind an impure pipe.

</details>

<details>
<summary>2. Why not return the original mutable array from the store?</summary>

Consumers could mutate it without the store's command boundary or a reactive notification. Readonly types communicate intent at compile time, and immutable updates preserve predictable change propagation. They do not constitute runtime deep freezing.

</details>

<details>
<summary>3. Does a pure pipe only run once?</summary>

No. It runs when its binding's input arguments change. Its reuse is local to the binding and current inputs, not a permanent cache of all historical values. A new object reference can cause it to run even if deeply equal data is supplied.

</details>

**Boss challenge:** test insertion, deletion and reordering while a history row is focused. Write down both the retained node identity and the displayed record; verifying only the row count misses the bug.

## Worked interview walkthrough

**Interviewer:** Why does focus appear to jump to the wrong history record after prepending?

**20-second answer:** Tracking by position can associate a reused row with a different record. Track stable record identity for changing lists.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | In the identity image, records 12 and 11 move but keep their IDs. |
| **TRACE** | `new calculation -> new array -> prepend id 13 -> match old rows by id -> preserve row identity` |
| **EXAMPLE** | Start with records 12 and 11, focus 12, then prepend 13. The row for 12 should retain its association even though its position changes. |
| **TRAP** | A numeric array index is not a stable entity identifier when order changes. |
| **VERIFY** | Compare rendered identity/focus before and after prepend; confirm a pure pipe receives changed inputs when its result must change. |

**Language bridge:** Connect immutable array transforms, reference identity and stable IDs from Chapter 00. Revisit [Chapter 00](chapters/00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.


---

# Chapter 08 — Directives, keyboard events and lifecycle

![Resource lifetime: construction, input initialization, view work, active ownership and destruction](assets/infographics/08-lifecycle.svg)

> **Your unlock:** Own resources from creation to cleanup. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

**Goal:** add keyboard input without duplicating arithmetic; learn directive hosts, lifecycle and cleanup. **Time:** 60–75 minutes.

## 1. Directive vs component

Attribute directives attach behavior to an existing element. Structural directives traditionally create/remove embedded views; built-in `@if` and `@for` cover common structural cases. A component is a directive that owns its own view. A keyboard behavior belongs on the calculator surface rather than in each key.

Create `directives/calculator-keyboard.ts`:

```ts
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
```

`KeyboardEvent.key` represents the interpreted key, unlike physical `code`; layouts can differ. The directive listens only inside its host. It ignores editing fields, composition, shortcuts and native button Enter activation. It prevents default only after claiming a recognized key. Avoid a global listener unless the product genuinely needs global keyboard shortcuts; multiple calculator instances would otherwise react simultaneously.

In the parent, add `CalculatorKeyboard` to `imports`, import `CalculatorAction`, and expose:

```ts
onKeyboardAction(action: CalculatorAction): void {
  this.store.dispatch(action);
}
```

Modify the section opening tag:

```html
<section class="calculator" [class.light-theme]="theme() === 'light'"
  aria-label="Calculator" tabindex="0" appCalculatorKeyboard
  (calculatorKey)="onKeyboardAction($event)">
```

Keep focus visible (`.calculator:focus-visible { outline: 3px solid #60a5fa; }`). Tab to the calculator surface, type `2+3` then Enter. If focus is on a key, Enter activates that key natively; `=` evaluates the expression. Do not remove native button accessibility.

## 2. Lifecycle mental model

| API | Purpose |
|---|---|
| constructor | DI and field initialization, before bound inputs are ready |
| `ngOnChanges` | Respond to changed bound inputs; first invocation precedes `ngOnInit` |
| `ngOnInit` | One-time initialization after initial inputs |
| `ngDoCheck` | Custom checking, frequently called; avoid expensive work |
| `ngAfterContentInit/Checked` | Projected content queries and checks |
| `ngAfterViewInit/Checked` | Own view queries and checks |
| `afterNextRender` / `afterEveryRender` | Render callbacks for DOM-oriented work; browser-only |
| `ngOnDestroy` / `DestroyRef` | Cleanup resources when owner is destroyed |

Add a temporary lifecycle experiment to `CalculatorKey`: implement `OnChanges`, `OnInit` and `OnDestroy`, log hook names (import the interfaces), then conditionally render the keypad with `@if`. Toggle it and observe initialization/destruction. Remove logging afterward. Avoid changing bound state in after-checked hooks; it can create inconsistent checks and expression-changed errors. Chapter 10 uses render callbacks for focus.

## 3. Resource cleanup experiment

For a temporary timer in the parent:

```ts
import { DestroyRef, inject } from '@angular/core';
// Inside class:
private readonly destroyRef = inject(DestroyRef);
// In existing constructor (browser-only experiment):
const timer = setInterval(() => console.debug('alive'), 1000);
this.destroyRef.onDestroy(() => clearInterval(timer));
```

Remove the calculator using `@if` and verify logs stop. Remove the experiment afterward. Angular cleans up its own template/host listeners, but manually registered listeners, intervals and external subscriptions need explicit ownership. In later projects, `takeUntilDestroyed` from `@angular/core/rxjs-interop` will simplify Observable cleanup when used with the appropriate injection context or explicit `DestroyRef`.

## 4. Lab and interview questions

- Keyboard: `7*8=` gives 56; Escape clears; Backspace deletes; invalid keys are ignored.
- Type in history filter; calculator must not change. Tab navigation and focused native buttons remain functional.
- Render two calculators; only the focused calculator responds.
- Why not use `document.addEventListener` everywhere? It creates global coupling, competing listeners and cleanup responsibilities.
- When do inputs become available? Initial bound values are ready by `ngOnInit`; `ngOnChanges` runs first when applicable.
- Difference between content and view lifecycle? Projected nodes versus nodes declared in the component template.
- Why avoid `ngDoCheck` for polling? It is a frequent hook; explicit reactive state is more predictable.

**Commit:** `feat(calculator): chapter 8 keyboard directive and lifecycle`

**References:** [directives](https://angular.dev/guide/directives), [lifecycle](https://angular.dev/guide/components/lifecycle), [host elements](https://angular.dev/guide/components/host-elements).

## Senior workshop — Every resource needs an owner

Lifecycle knowledge becomes valuable when a feature is mounted, removed and mounted again. If a subscription or observer outlives its intended owner, one user action can trigger duplicate work long after the original component disappeared.

### Cleanup is broader than subscriptions

| Resource | Ownership action | Failure symptom |
|---|---|---|
| Interval | Clear on destroy | Logs and work continue after removal |
| Manual DOM listener | Remove the same listener or abort it | Duplicate shortcut handling |
| Resize/Intersection observer | Disconnect | Callbacks retain detached targets |
| RxJS subscription | AsyncPipe or destruction-aware teardown | Stale request/listener updates |
| Effect-created asynchronous work | Cancel with `onCleanup` | An old run completes after a new one |

Angular owns its template listeners and component lifecycle. A third-party library instance created manually may require its own `destroy()` call. Read the library contract rather than assuming garbage collection stops active work.

### A destruction-aware stream experiment

Use this temporary example inside a component class. The `DestroyRef` is captured in a field initializer, so it can be passed explicitly from a method invoked later:

```ts
import { DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';

private readonly destroyRef = inject(DestroyRef);
startPulse(): void {
  interval(1000).pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(n => console.debug('pulse', n));
}
```

Destruction stops each subscription. Calling `startPulse` repeatedly still starts multiple subscriptions until destruction. Cleanup on destroy and deduplication during the owner's lifetime are different requirements. If repeated starts are allowed, model replacement/cancellation explicitly. Remove this experiment after verifying teardown.

### Keyboard handling is an accessibility contract

`key` expresses interpreted meaning, while `code` identifies a physical key location. Respect composition for input methods, modifier shortcuts, editable targets and native controls. Prevent default only after claiming an event. A host-scoped handler lets two calculators coexist without fighting over input.

**Debugging mission:** press Enter on a focused digit key, then on the calculator surface. Explain why the former activates that digit and the latter evaluates. Now type in the history filter. It must stay an ordinary text input. Test in a real browser because simulated event dispatch does not reproduce every default action.

> **Tiny Angular delight:** render callbacks can separate DOM writes from layout reads into phases. That helps avoid forced-layout ping-pong when many components integrate browser measurements. They are a different concept from class lifecycle hooks. [Render callback phases](https://angular.dev/guide/components/lifecycle).

### Interview rehearsal

<details>
<summary>1. Why isn't ngOnInit a place to measure every DOM element?</summary>

Inputs are initialized, but the component's view is not the same as a completed browser render. Use a suitable view query and render callback for browser measurements, with server behavior considered separately.

</details>

<details>
<summary>2. Does takeUntilDestroyed guarantee there can be no leak?</summary>

It scopes a subscription to a destruction lifecycle. It does not automatically clean unrelated listeners, enforce a single subscription, or prevent a root-owned subscription from lasting the application's whole lifetime. Choose the correct owner first.

</details>

<details>
<summary>3. Why avoid globally preventing every keydown?</summary>

It breaks text editing, shortcuts, native control activation and assistive workflows. A shortcut handler should claim a narrow, documented set of events in an appropriate scope.

</details>

**Victory checkpoint:** remove the calculator with `@if`, prove its temporary resource stops, recreate it, and verify exactly one intended event handler responds.

## Worked interview walkthrough

**Interviewer:** How do you prevent keyboard callbacks from outliving a calculator?

**20-second answer:** Give every listener or subscription an owner and release it when that owner is destroyed.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | Read the lifecycle image from construction through active work to destruction. |
| **TRACE** | `create owner -> register handler -> process eligible key -> destroy owner -> release resource` |
| **EXAMPLE** | Mount the calculator, type 7*8= for 56, unmount it, then trigger keyboard activity and confirm no feature callback remains active. |
| **TRAP** | Passing a new arrow or a fresh bound function to removeEventListener does not remove the original handler. |
| **VERIFY** | Repeat mount/unmount; assert one activation per native Enter or Space and no interception inside an editable field. |

**Language bridge:** Explain lexical capture, callback identity and this before choosing a teardown API. Revisit [Chapter 00](chapters/00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.


---

# Chapter 09 — Persistence, effects and injection tokens

![Persistence protocol: read through a port, validate runtime data, restore, then save relevant changes](assets/infographics/09-persistence.svg)

> **Your unlock:** Treat persistence as a fallible boundary. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

**Goal:** persist history and theme across reloads without coupling domain code to browser storage. **Time:** 60–90 minutes.

## 1. Define a storage boundary

Create `services/calculator-storage.ts`. Inject an interface through an `InjectionToken`, because a TypeScript interface has no runtime identity. Do not access localStorage directly in the domain or assume it is always available; privacy restrictions, quota errors and SSR can make access fail.

```ts
import { isPlatformBrowser } from '@angular/common';
import { InjectionToken, PLATFORM_ID, inject } from '@angular/core';
import { HISTORY_LIMIT } from '../models/history-entry';
import type { HistoryEntry } from '../models/history-entry';

export interface StoragePort {
  read(key: string): string | null;
  write(key: string, value: string): void;
}
export const CALCULATOR_STORAGE = new InjectionToken<StoragePort>('CalculatorStorage', {
  providedIn: 'root',
  factory: () => {
    const browser = isPlatformBrowser(inject(PLATFORM_ID));
    return {
      read: key => browser ? localStorage.getItem(key) : null,
      write: (key, value) => { if (browser) localStorage.setItem(key, value); },
    };
  },
});
export type Theme = 'light' | 'dark';
export interface SavedCalculator {
  readonly version: 1;
  readonly theme: Theme;
  readonly history: readonly HistoryEntry[];
}
export const STORAGE_KEY = 'angular-mastery.calculator.v1';
export const DEFAULT_SAVED: SavedCalculator = { version: 1, theme: 'dark', history: [] };

function isEntry(value: unknown): value is HistoryEntry {
  if (typeof value !== 'object' || value === null) return false;
  const e = value as Record<string, unknown>;
  return typeof e['id'] === 'number' && Number.isSafeInteger(e['id']) && e['id'] > 0 && e['id'] < Number.MAX_SAFE_INTEGER - 1000 &&
    typeof e['expression'] === 'string' && e['expression'].length <= 256 &&
    typeof e['result'] === 'string' && e['result'].length <= 24 &&
    /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(e['result']) && Number.isFinite(Number(e['result'])) &&
    typeof e['timestamp'] === 'number' && Number.isFinite(e['timestamp']) && Math.abs(e['timestamp']) <= 8.64e15;
}
export function decodeSaved(raw: string | null): SavedCalculator {
  if (!raw || raw.length > 100_000) return DEFAULT_SAVED;
  try {
    const obj: unknown = JSON.parse(raw);
    if (typeof obj !== 'object' || obj === null) return DEFAULT_SAVED;
    const data = obj as Record<string, unknown>;
    if (data['version'] !== 1 || (data['theme'] !== 'light' && data['theme'] !== 'dark') || !Array.isArray(data['history'])) return DEFAULT_SAVED;
    const seen = new Set<number>();
    const history: HistoryEntry[] = [];
    for (const item of data['history']) {
      if (!isEntry(item) || seen.has(item.id)) continue;
      seen.add(item.id);
      history.push({ id: item.id, expression: item.expression, result: item.result, timestamp: item.timestamp });
      if (history.length === HISTORY_LIMIT) break;
    }
    return { version: 1, theme: data['theme'], history };
  } catch { return DEFAULT_SAVED; }
}
```

JSON.parse returns untrusted data. Casting to a type does not validate it. Check schema version, primitive types, length, finite values and duplicate IDs. Unknown versions fall back to defaults; a later version could implement an explicit migration. The storage port permits deterministic in-memory test doubles. LocalStorage is origin-scoped, synchronous and not suitable for secrets or tokens. Calculator entries can also reveal personal information, so offer clear-history and avoid logging in production.

## 2. Restore before persisting

In the calculator parent, retain its existing theme and store. Import the storage token, constants, decoder and `SavedCalculator` type. Add these members (replace the Chapter 2 logging constructor):

```ts
private readonly storage = inject(CALCULATOR_STORAGE);
readonly storageWarning = signal('');

constructor() {
  try {
    const saved = decodeSaved(this.storage.read(STORAGE_KEY));
    this.theme.set(saved.theme);
    this.store.restoreHistory(saved.history);
  } catch {
    this.storageWarning.set('Saved preferences could not be read.');
  }
  effect(() => {
    const data: SavedCalculator = {
      version: 1, theme: this.theme(), history: this.store.history(),
    };
    try {
      this.storage.write(STORAGE_KEY, JSON.stringify(data));
    } catch {
      this.storageWarning.set('Changes could not be saved on this device.');
    }
  });
}
```

All class field initializers run before constructor body. Restore synchronously before registering the effect so defaults do not overwrite existing data first. The effect tracks only history and theme; intermediate digits are not saved. If storage is unavailable, calculation remains functional. Add an optional warning near the theme switch:

```html
@if (storageWarning()) { <p role="status">{{ storageWarning() }}</p> }
```

The warning persists for the component lifetime as a notice that storage failed at least once. One storage key is intentionally shared for the single-calculator app; two calculator instances would overwrite each other's saved data. An optional instance ID/key provider would be needed for independent persistence. Browser reload starts with display 0 by design. This baseline is browser-only (SSR disabled at setup); the platform guard makes storage access safe on a server but restoring before hydration could still produce a mismatch in an SSR app. Defer restore until browser render/hydration if you later enable SSR.

## 3. Provider experiment

Override the storage token with an in-memory object at a test or component provider boundary:

```ts
const memory = new Map<string, string>();
const port: StoragePort = {
  read: key => memory.get(key) ?? null,
  write: (key, value) => { memory.set(key, value); },
};
// { provide: CALCULATOR_STORAGE, useValue: port }
```

This illustrates dependency inversion: depend on the capability, not the browser implementation. No real storage calls are needed in tests.

## 4. Lab and interview questions

- Calculate twice, switch theme, reload: history and theme survive, expression resets.
- Clear history and reload: entries stay cleared. Add a malformed JSON value in DevTools and reload: defaults load safely.
- Try unsupported version, invalid result, duplicate ID and blocked storage. Verify calculation still works.
- Why use an injection token? A runtime token identifies a non-class dependency such as configuration or an interface implementation.
- Why use effect rather than computed here? Storage writes are imperative side effects, not derived values.
- Why validate stored JSON? Its schema is not guaranteed by TypeScript and can be manually changed or stale.
- Why cap storage? LocalStorage is synchronous and quota-limited; bounded records constrain work.

**Commit:** `feat(calculator): chapter 9 versioned persistence`

**References:** [effects](https://angular.dev/guide/signals/effect), [DI providers](https://angular.dev/guide/di/dependency-injection-providers), [InjectionToken](https://angular.dev/api/core/InjectionToken).

## Senior workshop — Persistence is a failure boundary

![Real Angular teaching demo in dark mode, preserving the same calculation result and history](assets/screenshots/calculator-dark.png)

*Theme changes presentation state. Reload the runnable companion to inspect its persisted theme/history and intentionally reset working expression.*

Saving preferences is an external effect, even when the external system lives in the same browser. Storage may be stale, malformed, full or unavailable. A successful calculation should not depend on a successful storage write.

### Restore and save form a small protocol

1. Read raw bytes through the storage port.
2. Validate version, shape, field bounds and identity.
3. Publish an accepted in-memory snapshot.
4. Register persistence for subsequent relevant changes.
5. Report write failures without undoing valid domain state.

The order matters. Registering an effect that writes defaults before restoration can erase history. If restoration becomes asynchronous, introduce an explicit readiness state and prevent initial saves until the load is resolved. Decide what happens if the user edits before the load finishes; silently replacing new work with old saved work is a race.

### Type assertions do not validate data

`JSON.parse(raw) as SavedCalculator` changes compiler assumptions, not the bytes. The decoder deliberately uses `unknown` and narrows it. It bounds both raw input and accepted records. It also copies only known properties into fresh objects instead of treating every persisted property as part of the application's contract.

For a schema upgrade, make the path explicit: decode v1 → validate → migrate to v2 → validate v2 → publish. Test the migration with old fixtures. Unsupported versions should follow a deliberate fallback policy; never guess that a future shape is backward-compatible.

### Effects and cancellation

An effect may coordinate a non-reactive API, but it should not duplicate ordinary derived state. If you add delayed persistence, register the timer's cancellation with `onCleanup`. Clearing a pending timer prevents an older scheduled write, yet it also risks losing the newest data when the component is removed. That durability choice must be documented and tested.

**Debugging mission:** two tabs each start from the same history, then both calculate. A single shared localStorage key provides no transaction or conflict resolution. Listening for the `storage` event can notify another tab, but does not by itself solve lost updates. Pick last-write-wins for disposable preferences, or use a backend/appropriate transactional storage when durability matters.

| Persistence choice | Good fit | Cost to discuss |
|---|---|---|
| localStorage | Small, bounded preferences | Synchronous and limited |
| IndexedDB | Larger structured offline data | Async lifecycle and migrations |
| Backend | Shared durable account data | Auth, network failures, consistency |

> **Tiny architecture delight:** the same `StoragePort` powers a browser implementation, an in-memory test double and a deliberately failing implementation. One small interface turns an unreliable boundary into something you can exercise deterministically.

### Interview rehearsal

<details>
<summary>1. Does guarding localStorage make the app hydration-safe?</summary>

It avoids a server-only API crash. Hydration also requires compatible server and initial client DOM. Restoring a different theme/history before hydration can change that DOM, so browser-only restoration may need to happen after the initial render.

</details>

<details>
<summary>2. Why not save every digit?</summary>

The product only promises history and theme persistence. Fewer writes reduce synchronous work and avoid retaining incomplete expressions. Persisting drafts is a different requirement with its own privacy and recovery policy.

</details>

<details>
<summary>3. Would retrying every failed storage write indefinitely help?</summary>

No. A quota or permission problem may be permanent. Bound retries where useful, preserve in-memory behavior, and surface a clear status. An infinite retry loop can waste CPU and repeatedly fail without improving durability.

</details>

**Boss challenge:** inject a port whose `read` and `write` throw. The calculator must still produce `2+3=5`, and the user must receive understandable feedback.

## Worked interview walkthrough

**Interviewer:** How do you restore history without trusting storage or overwriting it too early?

**20-second answer:** Read through a boundary, parse and validate, restore accepted state, then begin deliberate persistence.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | Use the persistence image: read, validate, restore, save. |
| **TRACE** | `stored text -> parse unknown -> version/shape/bounds checks -> restore -> save relevant changes` |
| **EXAMPLE** | Valid saved history survives reload. A string result where a number is required falls back safely and must not become a trusted entry. |
| **TRAP** | An effect that saves defaults before restoration can overwrite the saved history. |
| **VERIFY** | Check malformed JSON, invalid schema, unavailable storage and restore-before-save ordering. |

**Language bridge:** Reuse the Chapter 00 language lab, then explain the additional version, bound and storage-failure policies. Revisit [Chapter 00](chapters/00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.


---

# Chapter 10 — Advanced component architecture

![Composition boundaries: caller owns projected bindings while panel owns its view and layout](assets/infographics/10-composition.svg)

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

**See the responsive composition:** the [real mobile capture](assets/screenshots/calculator-mobile.png) stacks the companion's calculator, custom state inspector and history. Its shell is separate from this chapter's projection lab. Try the same narrow viewport on your own panel without changing its data contracts.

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

**Language bridge:** Connect composition and explicit public contracts to Angular view/content boundaries. Revisit [Chapter 00](chapters/00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.


---

# Chapter 11 — Change detection, OnPush, zoneless Angular and profiling

![Render pipeline: notification, scheduling, relevant view checks, changed DOM and browser paint](assets/infographics/11-render-pipeline.svg)

> **Your unlock:** Measure a notification, a check and a frame. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

**Goal:** reason about when Angular checks a view and measure before optimizing. **Time:** 60–90 minutes.

## 1. Separate notifications, checks and DOM writes

A user event runs a handler; the reducer changes a signal; reactive consumers are invalidated; Angular schedules work; relevant view bindings are evaluated; changed values are rendered. A signal update is not an immediate synchronous DOM write. A checked view is not necessarily a mutated DOM node. Angular uses compiled template instructions, a logical view tree and reactive dependencies rather than a general virtual DOM diff.

All feature components currently declare `ChangeDetectionStrategy.OnPush` explicitly. OnPush permits eligible subtrees to be skipped. Bound input changes, events in a subtree, signals consumed by a template and explicit marking may cause checking. A signal read in an OnPush view is tracked and can notify Angular when it changes. Mutating an input object in place without a new reference can leave a child stale; our immutable history updates and static key config avoid that pattern.

## 2. Zoneless versus Zone.js

Modern new Angular v21+ apps use zoneless change detection by default. Older projects may be Zone.js based. Zone.js patches many asynchronous APIs to help Angular schedule checks; zoneless relies on explicit notifications such as template listeners, template-consumed signal writes, `markForCheck`, `ComponentRef.setInput` and attached dirty views. Verify `ng version`, `app.config.ts`, and polyfills rather than guessing your app's mode. The explicit API for opting in on supported versions is `provideZonelessChangeDetection()` in application providers; for a legacy Zone-based experiment follow the version-specific migration guide before removing Zone.js. Do not blindly mix the two configuration approaches.

Temporary experiment in CalculatorDisplay (remove afterward):

```ts
plainCounter = 0;
readonly reactiveCounter = signal(0);
// In an experiment method called by a button:
setTimeout(() => { this.plainCounter++; this.reactiveCounter.update(n => n + 1); }, 100);
```

Import `signal` and bind both values in the template. The reactive counter notifies Angular; the plain assignment alone may not. Test the plain assignment separately to avoid the signal notification making both updates visible. If an external API provides state, prefer converting the state to a signal, or use `ChangeDetectorRef.markForCheck()` when integrating non-reactive code. `detectChanges()` performs a local check rather than merely marking work; avoid scattering it to hide state-flow bugs. Detach/reattach APIs are specialized tools, not a default optimization.

## 3. Profile a baseline

Install Angular DevTools from the official documentation. Use a development build with the same machine, browser, zoom and workload for baseline and comparison. Seed 100 history entries through normal operations or a temporary test-only call to `restoreHistory`, using unique IDs. Remove the seed after profiling.

1. Record 20 digit clicks, 5 calculations, 10 theme toggles and a few history filter changes.
2. Inspect which components are checked and approximate render duration. Use browser Performance recording to identify scripting, style/layout and paint; use CPU throttling consistently if desired.
3. Temporarily replace `track entry.id` with `track $index`; reorder or insert history and inspect focus/view identity. Revert afterward.
4. Compare `filtered()` computed with a temporary template-called filtering method; check recomputation counts or profiler traces. Do not add console logging to the timed comparison; it distorts results.
5. Compare parent OnPush with `ChangeDetectionStrategy.Default` (where supported by your installed version); revert once measured. A tiny app may show negligible difference. Do not manufacture a performance claim.

Use this measurement worksheet:

| Metric | Baseline | Variant | Interpretation |
|---|---|---|---|
| Median check duration | measured | measured | Same workload |
| Longest interaction | measured | measured | Check outliers |
| Key components checked | measured | measured | Distinguish checks/writes |
| History node identity | observed | observed | Preserve focus and identity |

## 4. Reduce actual work if required

The feature already has static button configuration, memoized computed signals, stable track keys, immutable updates, small components and a bounded list. `isButtonDisabled(button)` is called for every key during checks, but the work is tiny. Avoid turning every trivial getter into a signal just for perceived performance. If profiling reveals repeated expensive mapping, derive a view model with `computed` once per relevant state update, retaining stable IDs and references where useful. For large future lists, consider pagination or CDK virtual scroll; a 100-entry calculator history does not need virtualization by default. For heavyweight asynchronous feature UI consider route lazy loading or `@defer`, but not the primary calculator controls which should render immediately.

Storage writes happen only on history/theme changes, not every digit. If it becomes expensive, debounce at the storage boundary and ensure final writes are not lost on teardown. `effect` has cleanup via its `onCleanup` callback for cancellation of work between runs; a timer-based persistence strategy introduces durability trade-offs, so keep the bounded synchronous baseline.

## 5. Lab and interview questions

- Record a baseline and a variant, then document observations in `learning-notes/chapter-11.md`. Use actual numbers, not invented ones.
- Why can OnPush still check a child? Inputs, events, reactive notifications or explicit marking can make it eligible.
- Does changing a signal directly mutate the DOM? No; Angular schedules view synchronization.
- Why can a plain async field mutation fail in zoneless mode? It may not notify the scheduler.
- `markForCheck` vs `detectChanges`? The former marks/schedules eligible work; the latter performs a check on a view and its children.
- Why not optimize by default with manual CD? It adds fragile coupling; profile and address actual bottlenecks.

**Commit:** `perf(calculator): chapter 11 profile reactive rendering`

**References:** [zoneless](https://angular.dev/guide/zoneless), [skip subtrees](https://angular.dev/best-practices/skipping-subtrees), [ChangeDetectorRef](https://angular.dev/api/core/ChangeDetectorRef), [Angular DevTools](https://angular.dev/tools/devtools).

## Senior workshop — Separate a notification from a frame

An interview answer about performance should name both the mechanism and the measurement. “OnPush makes it fast” does neither. Ask what work occurs, what triggers it, how much time it takes, and which user interaction suffers.

### A four-stage model

1. **Notify:** a signal write, bound event, input update or explicit mark tells Angular there may be work.
2. **Schedule:** Angular coordinates synchronization; multiple notifications can be coalesced.
3. **Check:** relevant template bindings are evaluated; eligible subtrees can be skipped.
4. **Render and paint:** changed bindings produce DOM updates, followed by browser layout/paint as needed.

The browser can be slow even when Angular checks are cheap: a layout-heavy CSS change, large image, expensive event handler or network waterfall can dominate. Use Angular DevTools for Angular view activity and browser tools for the broader frame and loading timeline.

### Debugging mission: the timer changed state, but the screen stayed stale

In the pinned zoneless demo, mutate only a plain field from a timer and render that field. Then repeat using a template-consumed signal. The difference is the notification, not whether JavaScript executed. Avoid updating another signal in the first experiment; that notification could incidentally make the plain field appear correct.

For a third-party callback, publish its result into a signal or mark the relevant view. `markForCheck()` requests checking; `detectChanges()` performs a local check. Manually forcing checks everywhere can conceal an ownership/scheduling bug and complicate teardown.

### Loading performance is a different axis

Route lazy loading reduces code loaded for unused routes. `@defer` can delay eligible template dependencies. Neither accelerates a CPU-heavy reducer already executing on the main thread. Deferred dependencies must meet Angular's eligibility rules; referencing them eagerly in the same file can keep them eager. Do not defer the primary keypad simply to reduce an initial metric while making the first interaction worse.

| Symptom | First evidence | Plausible intervention |
|---|---|---|
| Slow first page load | Network and bundle report | Lazy boundary, image sizing |
| Slow filter typing | CPU profile and list size | Bound data, cache derivation, server search |
| Rows lose focus | DOM identity inspection | Stable tracking keys |
| UI stale after external callback | State and notification trace | Signal or explicit mark |
| Many detached nodes | Heap and teardown experiment | Fix owner cleanup |

> **Tiny Angular delight:** zoneless does not mean “no change detection.” It means Angular uses its notification mechanisms without depending on Zone.js patching browser APIs. [Zoneless requirements](https://angular.dev/guide/zoneless).

### Interview rehearsal

<details>
<summary>1. Does OnPush mean the component is checked only when an input changes?</summary>

No. Events, template-consumed signal changes, explicit marking and other supported notifications can make the view eligible. Mention subtree skipping and notification rules rather than a single-trigger slogan.

</details>

<details>
<summary>2. How would you prove a performance change helped?</summary>

Define the same workload and environment, collect a baseline and variant, compare a distribution rather than one sample, inspect the trace, and check correctness and accessibility. For shipping decisions, repeat in a representative production build. A tiny calculator may show no meaningful improvement.

</details>

<details>
<summary>3. Would you send the arithmetic parser to a Web Worker?</summary>

Not for a bounded 256-character expression without evidence of a bottleneck. Worker setup, communication and serialization introduce cost and complexity. Consider a worker for measured substantial CPU work, then design cancellation and response identity too.

</details>

**Victory checkpoint:** show one actual trace and explain what it proves and what it does not. The screenshot gallery contains real demo captures, not invented timing results.

**Further reading:** [deferred loading](https://angular.dev/guide/templates/defer), [lazy route loading](https://angular.dev/guide/routing/define-routes), [Web Workers](https://angular.dev/ecosystem/web-workers).

## Worked interview walkthrough

**Interviewer:** Why can state change without an immediately visible frame?

**20-second answer:** State mutation, framework notification, checking, DOM writes and browser painting are distinct stages.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | Follow the rendering-pipeline image rather than treating a write as a paint. |
| **TRACE** | `signal write -> notify consumer -> schedule work -> check bindings -> update DOM -> browser frame` |
| **EXAMPLE** | Update a signal consumed by an OnPush template; contrast it with a plain field changed in a timer without a relevant framework notification. |
| **TRAP** | A console log from a template method proves execution, not a DOM mutation or a measured performance gain. |
| **VERIFY** | Check the visible outcome, then profile framework work and browser layout/paint separately against a baseline. |

**Language bridge:** Use event-loop reasoning from Chapter 00, and distinguish scheduling from expensive synchronous computation. Revisit [Chapter 00](chapters/00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.


---

# Chapter 12 — Testing, SOLID principles and final refactoring

![Test strategy: many pure tests, collaboration tests and selected real-browser flows](assets/infographics/12-testing.svg)

> **Your unlock:** Test believable failures at useful boundaries. The core build comes first; the senior workshop adds deeper reasoning and interview practice.

**Goal:** build a regression suite for the domain, Angular services, component contracts and complete user flows. **Time:** 90–120 minutes.

## 1. Testing strategy

Use Vitest in modern new Angular CLI projects; an older project may use Jasmine/Karma, so inspect `package.json` and `angular.json`. Run `npx ng test` and `npx ng build`. For a non-watch run, use `npx ng test --watch=false` where supported. Pure domain tests do not need `TestBed`; Angular service and component tests use it for DI and view rendering. End-to-end browser tests validate actual keyboard behavior and reloads that DOM emulators may not fully represent. Keep most arithmetic coverage in cheap pure tests.

## 2. Unit-test the parser

`domain/engine.spec.ts`:

```ts
import { describe, it, expect } from 'vitest';
import { evaluate, formatResult } from './engine';

describe('arithmetic engine', () => {
  it.each([
    ['2+3*4', 14], ['10-3-2', 5], ['8/4*2', 4],
    ['-5*2', -10], ['2*-3', -6], ['8%3', 2],
    ['.5+1.5', 2], ['1e-7*2', 2e-7], [' 2 + 3 ', 5],
  ] as const)('evaluates %s', (expression, expected) => {
    const result = evaluate(expression);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.value).toBeCloseTo(expected, 12);
  });
  it.each(['', '1/0', '8%0', '1..2', '2+', '2abc', 'alert(1)', '1e999', '1e308*2', '(2+3)'])('rejects %s', expression => {
    expect(evaluate(expression).ok).toBe(false);
  });
  it('rounds display values intentionally', () => {
    expect(formatResult(0.1 + 0.2)).toBe('0.3');
  });
  it('bounds input size', () => expect(evaluate('9'.repeat(257)).ok).toBe(false));
});
```

Use table-driven tests for precedence and malformed inputs. Coverage is not correctness by itself: test meaningful boundaries, not only lines executed.

## 3. Test state transitions

`domain/calculator-state.spec.ts`:

```ts
import { describe, it, expect } from 'vitest';
import { INITIAL_STATE, MAX_LENGTH, reduce } from './calculator-state';
import type { CalculatorAction } from './calculator-state';

function play(...actions: CalculatorAction[]) {
  return actions.reduce(reduce, INITIAL_STATE);
}
describe('calculator reducer', () => {
  const sum: CalculatorAction[] = [
    { kind: 'digit', value: '2' }, { kind: 'operator', value: '+' },
    { kind: 'digit', value: '3' }, { kind: 'equals' },
  ];
  it('calculates and starts a fresh expression', () => {
    expect(play(...sum)).toEqual({ kind: 'result', expression: '5' });
    expect(play(...sum, { kind: 'digit', value: '7' })).toEqual({ kind: 'editing', expression: '7' });
  });
  it('chains from a result', () => {
    expect(play(...sum, { kind: 'operator', value: '*' }, { kind: 'digit', value: '4' }, { kind: 'equals' }).expression).toBe('20');
  });
  it('prevents duplicate decimals', () => {
    expect(play({ kind: 'decimal' }, { kind: 'decimal' }).expression).toBe('0.');
  });
  it('bounds input even when UI validation is bypassed', () => {
    const actions: CalculatorAction[] = Array.from({ length: MAX_LENGTH + 5 }, () => ({ kind: 'digit', value: '9' }));
    expect(play(...actions).expression).toHaveLength(MAX_LENGTH);
  });
  it('clears an error', () => {
    const state = play({ kind: 'operator', value: '/' }, { kind: 'digit', value: '0' }, { kind: 'equals' });
    expect(state.kind).toBe('error');
    expect(reduce(state, { kind: 'clear' })).toEqual(INITIAL_STATE);
  });
});
```

Add tests for backspace, leading zeros, trailing operator replacement, repeated equals and error recovery. Tests should assert externally observable state, not private methods. A reducer test is a useful analogue to a Kotlin ViewModel's pure state transition tests.

## 4. Test DI and history

`services/calculator-store.spec.ts`:

```ts
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, it, expect } from 'vitest';
import { CalculatorStore } from './calculator-store';

describe('CalculatorStore', () => {
  let store: CalculatorStore;
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [CalculatorStore] });
    store = TestBed.inject(CalculatorStore);
  });
  it('records only a successful calculation', () => {
    store.dispatch({ kind: 'digit', value: '2' });
    store.dispatch({ kind: 'operator', value: '+' });
    store.dispatch({ kind: 'digit', value: '3' });
    store.dispatch({ kind: 'equals' });
    store.dispatch({ kind: 'equals' });
    expect(store.display()).toBe('5');
    expect(store.history()).toHaveLength(1);
    expect(store.history()[0]).toMatchObject({ expression: '2+3', result: '5' });
    store.clearHistory();
    expect(store.history()).toEqual([]);
    expect(store.display()).toBe('5');
  });
  it('starts independently for each instance', () => {
    expect(store.display()).toBe('0');
    expect(store.history()).toEqual([]);
  });
});
```

To test component-scoped services, use `fixture.debugElement.injector.get(CalculatorStore)`; `TestBed.inject` resolves the testing environment injector and might return a different instance or fail. If deterministic timestamps become important, inject a clock token rather than mocking global time everywhere.

## 5. Test a reusable component contract

`components/calculator-key/calculator-key.spec.ts`:

```ts
import { TestBed } from '@angular/core/testing';
import { describe, it, expect, vi } from 'vitest';
import { CalculatorKey } from './calculator-key';
import type { CalculatorButton } from '../../models/calculator-button';

const key: CalculatorButton = { id: '7', label: '7', value: '7', type: 'number' };
describe('CalculatorKey', () => {
  it('emits the configured key and honors disabled', async () => {
    await TestBed.configureTestingModule({ imports: [CalculatorKey] }).compileComponents();
    const fixture = TestBed.createComponent(CalculatorKey);
    fixture.componentRef.setInput('button', key);
    const emitted = vi.fn();
    fixture.componentInstance.pressed.subscribe(emitted);
    await fixture.whenStable();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');
    expect(button.textContent?.trim()).toBe('7');
    button.click();
    expect(emitted).toHaveBeenCalledWith(key);
    fixture.componentRef.setInput('disabled', true);
    await fixture.whenStable();
    expect(button.disabled).toBe(true);
    button.click();
    expect(emitted).toHaveBeenCalledTimes(1);
  });
});
```

Use `setInput` to exercise Angular's real input-update mechanism. A required input must be supplied before rendering. Prefer `await fixture.whenStable()` in zoneless-aware tests; avoid forcing change detection to mask missing scheduling notifications. Older zone-based test setups may need their normal fixture initialization and change-detection pattern.

## 6. Integration test with a fake storage port

Replace the generated placeholder `calculator.spec.ts` with an integration test:

```ts
import { TestBed } from '@angular/core/testing';
import { describe, it, expect } from 'vitest';
import { Calculator } from './calculator';
import { CALCULATOR_STORAGE, STORAGE_KEY, decodeSaved } from './services/calculator-storage';
import type { StoragePort } from './services/calculator-storage';

describe('Calculator feature', () => {
  it('calculates through the UI and persists history', async () => {
    const memory = new Map<string, string>();
    const storage: StoragePort = {
      read: key => memory.get(key) ?? null,
      write: (key, value) => { memory.set(key, value); },
    };
    await TestBed.configureTestingModule({
      imports: [Calculator],
      providers: [{ provide: CALCULATOR_STORAGE, useValue: storage }],
    }).compileComponents();
    const fixture = TestBed.createComponent(Calculator);
    await fixture.whenStable();
    const root: HTMLElement = fixture.nativeElement;
    for (const label of ['2', 'Add', '3', 'Calculate result']) {
      const button = root.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`);
      expect(button).not.toBeNull();
      button!.click();
      await fixture.whenStable();
    }
    expect(root.querySelector('app-calculator-display')?.textContent?.trim()).toBe('5');
    const saved = decodeSaved(memory.get(STORAGE_KEY) ?? null);
    expect(saved.history[0]).toMatchObject({ expression: '2+3', result: '5' });
  });
});
```

This test uses the real reducer, store and child components, substituting only the external storage boundary. Update the generated `app.spec.ts` as well: the starter assertions may expect the original welcome UI. Assert the new heading and calculator host instead.

Additional tests to write: `decodeSaved(null)`, corrupted JSON, unsupported version, duplicate IDs, invalid timestamps/results; a failing storage port; keyboard mapping using `actionFromKey`; filter input not triggering calculator actions; actual browser reload; multiple independent feature providers with separate storage keys if you add instance persistence. Test accessibility by navigating only with Tab, Enter, Space and Escape, using visible focus and descriptive labels. Screen-reader announcements should be understandable; consider reducing announcements if every digit becomes noisy.

## 7. Final architecture review

```text
features/calculator/
  calculator.ts / .html / .scss / .spec.ts
  components/
    calculator-key/
    calculator-display/
    calculator-history/
    calculator-panel/
  constants/calculator-buttons.ts
  models/calculator-button.ts
  models/history-entry.ts
  domain/engine.ts / engine.spec.ts
  domain/calculator-state.ts / calculator-state.spec.ts
  services/calculator-store.ts / calculator-store.spec.ts
  services/calculator-storage.ts
  directives/calculator-keyboard.ts
  pipes/expression-format.ts
```

- Single responsibility: parser evaluates, reducer transitions, store orchestrates state, components render, directive translates keyboard input, storage persists.
- Open/closed: adding a key often changes configuration and a deliberate action handler rather than copying UI markup. Avoid overclaiming: new arithmetic grammar still requires domain changes.
- Liskov substitution: alternate storage implementations must honor the port's contract; callers handle failures consistently.
- Interface segregation: storage exposes only read/write; child inputs are small and typed.
- Dependency inversion: the feature depends on `StoragePort`, not a concrete browser implementation. Domain functions depend on no Angular infrastructure.

Do a cleanup pass: remove logs and experiments, unused imports, duplicate CSS, obsolete specs and unsafe evaluator code. Keep public APIs small. Do not introduce a generic repository or global event bus without a real need. Run `npx ng build` and the test suite, and document known limitations.

## 8. Final acceptance matrix

| Scenario | Expected |
|---|---|
| Numeric keypad and keyboard | Both dispatch the same actions |
| Precedence / remainder | `2+3*4=14`, `8%3=2` |
| Invalid expression / division by zero | Error, no history entry |
| Result chaining / next number | Consistent reducer transitions |
| History and theme reload | Persist; expression resets |
| Corrupt or unavailable storage | Safe defaults or warning; calculator works |
| Filter / recall / clear history | Correct data and stable identity |
| Tab, focus, native button activation | Usable without mouse |
| Test / production build | Successful locally |

## 9. Senior interview recap

1. What makes the engine testable? Pure functions, explicit grammar, structured results, no Angular or browser dependency.
2. Why mock storage rather than the store? Preserve actual business logic in integration tests, replacing only an external boundary.
3. Why not test everything via browser clicks? Browser tests are slower and less diagnostic; pure tests cover many more edge cases cheaply.
4. How do you verify OnPush? Test with real input/signal notifications and profile view checks rather than relying only on manually triggered detection.
5. How do you protect against regression? Test state transitions, errors, public component contracts and critical cross-component flows; run in CI.
6. What is an architectural trade-off here? Feature scope improves isolation but a shared persistence key limits multi-instance use; rounding and remainder semantics are explicit choices.

**Commit:** `test(calculator): chapter 12 regression suite and architecture cleanup`

**References:** [testing overview](https://angular.dev/guide/testing), [testing services](https://angular.dev/guide/testing/services), [component testing](https://angular.dev/guide/testing/components-basics), [zoneless testing](https://angular.dev/guide/zoneless).

## Next project

Move to Task Management. Reuse the lessons on standalone component contracts, DI scope, reactive state and testable domain logic while adding routing, HTTP, reactive forms, RxJS and asynchronous state. Keep the calculator as a reference project, not as a dependency of the next app.

## Verification of the supplied examples

The original edition reported 26 pure-engine smoke assertions. This illustrated edition adds a runnable Angular teaching demo with source synchronized from the chapter examples, strict template compilation, Vitest tests and real-browser checks. The demo shell adds instrumentation and visual styling; it is not a verbatim assembly of every chapter exercise. See the [verification record](verification.md) for the executed commands, results and remaining exercise boundaries.

## Senior workshop — Tests should detect a believable mistake

A useful regression test would fail if someone made a plausible bug. It should also tell the next engineer which behavior broke. Testing only that a component exists or spying on a private helper gives weaker protection than exercising its public contract.

### Build a risk-based test map

| Risk | Best first layer | Example assertion |
|---|---|---|
| Precedence or parsing regression | Pure unit test | `2+3*4` produces 14 |
| Invalid state transition | Reducer test | Repeated equals is a no-op |
| Wrong provider scope | Fixture/DI test | Two feature stores are distinct |
| Input/output contract breaks | Component test | Configured key emits once |
| Malformed persisted bytes | Decoder test | Invalid records are discarded |
| Browser default action collision | Browser test | Enter on a key activates once |
| Reload durability breaks | Browser flow | History survives reload |

Unit, integration and end-to-end are boundaries of collaboration, not labels for assertion count. A fixture using the real reducer/store and fake storage is a useful integration test because it preserves the collaboration you need to trust.

### Make nondeterminism injectable

If history tests depend on exact time, replace `Date.now()` in the store with an injected clock capability. If IDs become random, inject a generator. Tests can then supply deterministic values without globally changing time for unrelated behavior. Keep this proportionate: asserting a timestamp is finite does not require redesigning the app.

For async tests, wait for the real condition. `fixture.whenStable()` lets the configured Angular scheduler finish known work; it does not resolve an arbitrary external request you never completed. Flush a fake HTTP request through the HTTP testing controller. Avoid sleeping for a guessed duration. In browser tests, wait for visible outcomes or a deterministic network boundary.

### Debugging mission: tests pass only with detectChanges everywhere

Ask whether the application actually sends a scheduling notification. A forced fixture check can make a stale zoneless UI appear correct. Use real input updates (`setInput`), user events and signal changes, then wait for stability. Keep a browser-level check for default keyboard actions and persistence. The goal is confidence in the shipping interaction, not making a fixture refresh by any means necessary.

### Architecture review as a five-minute interview

Describe the user action, ownership, domain transition, side effect and failure recovery. For the calculator: a typed key event reaches the controller, the feature store invokes the pure reducer, a successful transition adds bounded history, and a persistence effect writes through a replaceable port. Invalid expressions produce errors without a history record. Storage failure preserves calculation.

Explain the trade-offs: local storage is not multi-user synchronization, binary floating point is not exact decimal finance, and the keyboard grammar is intentionally narrower than the engine's unary grammar. A credible senior answer includes limits and an evolution path.

> **Tiny testing delight:** a single table-driven parser test can document many rules more clearly than a page of duplicated setup. The value comes from the cases you choose, not the number of lines or the coverage badge.

### Interview rehearsal

<details>
<summary>1. What does 100% line coverage fail to prove?</summary>

It does not prove meaningful assertions, correct boundary cases, real browser behavior, accessible interactions or absence of races. Mutation testing can probe assertion strength, but start with explicit risks and believable failure cases.

</details>

<details>
<summary>2. What should be mocked in a feature integration test?</summary>

Replace external or nondeterministic boundaries such as storage, clock or transport. Keep the reducer, store and child contracts real when their collaboration is the behavior under test. Mocking every collaborator can leave only assumptions being tested.

</details>

<details>
<summary>3. How do you answer “Design a large Angular application”?</summary>

Clarify product requirements and constraints first. Propose feature boundaries, route/loading strategy, state ownership, API contracts, authorization enforcement, accessibility, rendering mode and observability. Walk through one failure path and explain a test strategy. Then discuss team and deployment trade-offs rather than listing libraries.

</details>

**Final boss:** take the timed mock interview in the field guide. For every answer, give a mechanism, a calculator example, a trade-off and a way to verify it. Being able to investigate an unfamiliar question is part of readiness.

## Worked interview walkthrough

**Interviewer:** Which tests would catch a broken calculator without making every test a browser journey?

**20-second answer:** Put detailed arithmetic and transition cases in pure tests, collaboration at component/service boundaries, and critical native interactions in browser checks.

| Visual cue | Worked example and workflow |
|---|---|
| **SEE** | Use the testing image: pure base, collaboration middle, selected browser flows. |
| **TRACE** | `risk -> smallest real boundary -> action/input -> observable assertion -> intentional fault detected` |
| **EXAMPLE** | A pure test checks 2+3*4=14; an integration test checks a valid calculation creates history; a browser check validates native Enter activates once. |
| **TRAP** | Mocking the actual reducer can make a test pass while the real calculation is broken. |
| **VERIFY** | Temporarily introduce a believable fault locally, confirm the relevant assertion fails, then restore it and run the suite. |

**Language bridge:** Explain pure functions, typed boundary data and deterministic inputs before choosing a test tool. Revisit [Chapter 00](chapters/00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.


---

# The Angular interview field guide

**Your next adventure:** connect the calculator's local, synchronous world to the asynchronous, distributed world of a production Angular application.

![A colorful comparison of RxJS concurrency policies](assets/infographics/13-concurrency.svg)

Chapters 1–12 remain the calculator course. This companion covers the interview territory that the calculator does not naturally exercise. These are independent design exercises, not instructions to paste unrelated features into the chapter sequence. No finite tutorial can cover every possible interview question; the aim is a broad foundation and a repeatable way to investigate unfamiliar problems.

Use this answer pattern: **define the mechanism → give an example → explain a trade-off → describe verification**. Practice the first sentence in 20 seconds and the complete answer in two minutes. The numbered prompts below are a 50-question extension to the chapter question banks.

## 1. RxJS: time, concurrency and cancellation

### 1. Cold versus hot: what work starts when I subscribe?

A cold stream can establish a separate producer per subscription. A shared hot producer can deliver the same events to multiple subscribers. An `HttpClient` request Observable is cold: subscribing twice can send two requests. A Subject multicasts notifications but does not magically replay past values. Always ask when the producer starts, whether work is shared, and when it stops. [HTTP request behavior](https://angular.dev/guide/http/making-requests).

### 2. Which flattening operator should I choose?

| Policy | Operator | Use case | Failure if chosen badly |
|---|---|---|---|
| Latest wins | `switchMap` | Search suggestions | Cancels a write the user expected to complete |
| Queue in order | `concatMap` | Ordered dependent saves | Queue grows faster than it drains |
| Allow overlap | `mergeMap` | Independent parallel reads | Results arrive out of order; concurrency grows |
| Ignore new until idle | `exhaustMap` | Suppress repeated submit clicks | A meaningful later input is ignored |

Cancellation here means unsubscription from the previous inner stream. Whether actual work stops depends on that producer's teardown. An HTTP transport may be aborted, but a server could already have accepted a mutation. Idempotency keys and server semantics are separate concerns. [switchMap](https://rxjs.dev/api/operators/switchMap), [concatMap](https://rxjs.dev/api/operators/concatMap), [mergeMap](https://rxjs.dev/api/operators/mergeMap), [exhaustMap](https://rxjs.dev/api/operators/exhaustMap).

### 3. Where should catchError go in a search flow?

Often inside the inner request, so one failed request becomes a recoverable view state while future search input continues. Putting a replacement Observable outside the flattening operator can terminate the outer search sequence after the first error.

This standalone service sketch assumes an HTTP endpoint and `provideHttpClient()` at bootstrap. It is a design example; the offline demo does not call a backend:

```ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { Subject, catchError, debounceTime, distinctUntilChanged,
  map, of, startWith, switchMap } from 'rxjs';

interface SearchHit { readonly id: string; readonly title: string; }
type SearchState =
  | { kind: 'idle' }
  | { kind: 'loading' }
  | { kind: 'ready'; hits: readonly SearchHit[] }
  | { kind: 'error'; message: string };

@Injectable()
export class SearchFacade {
  private readonly http = inject(HttpClient);
  private readonly query = new Subject<string>();
  readonly state = toSignal(this.query.pipe(
    map(q => q.trim()),
    debounceTime(250),
    distinctUntilChanged(),
    switchMap(q => q.length < 2
      ? of<SearchState>({ kind: 'idle' })
      : this.http.get<readonly SearchHit[]>('/api/search', { params: { q } }).pipe(
          map((hits): SearchState => ({ kind: 'ready', hits })),
          catchError(() => of<SearchState>({ kind: 'error', message: 'Try again' })),
          startWith<SearchState>({ kind: 'loading' }),
        )),
  ), { initialValue: { kind: 'idle' } as SearchState });

  search(value: string): void { this.query.next(value); }
}
```

**Trace it:** type `ca`, then `cat` before the first response. The first inner subscription is replaced. Let `cat` fail, then type `cats`; the outer stream must still process it. Because the debounce is before `switchMap`, cancellation happens when the new debounced value reaches it, not on the first raw keystroke. Decide whether this delay matches the product. The generic response type is a compile-time assumption; validate untrusted payloads at a real API boundary. [catchError](https://rxjs.dev/api/operators/catchError), [debounceTime](https://rxjs.dev/api/operators/debounceTime).

### 4. Does shareReplay make a cache correct?

It shares/replays notifications according to configuration. It does not define freshness, eviction, account isolation or invalidation after writes. Specify buffer size and reference-count behavior deliberately. A replayed response from one signed-in account must not become another account's cached data. Draw subscription and teardown timelines before selecting a cache policy. [shareReplay](https://rxjs.dev/api/operators/shareReplay).

### 5. forkJoin, combineLatest or zip?

`forkJoin` emits final values when all inputs complete; a never-completing source prevents that final emission. `combineLatest` emits combinations after each input has emitted at least once, then responds to new values. `zip` pairs values by position. For two finite HTTP reads, `forkJoin` can fit; for live filters and data, `combineLatest` may fit. Explain error and empty-source cases too. [forkJoin](https://rxjs.dev/api/index/function/forkJoin), [combineLatest](https://rxjs.dev/api/index/function/combineLatest), [zip](https://rxjs.dev/api/index/function/zip).

### 6. When should I use AsyncPipe, toSignal or subscribe?

AsyncPipe suits template consumption and manages subscription lifetime. `toSignal` provides a synchronous view of stream state; create it once at a suitable injection boundary, with an initial-value strategy. It subscribes immediately, so repeatedly calling it can duplicate work. Explicit subscription is appropriate for an intentional imperative effect with owned teardown, not as the automatic way to copy every value into a signal. [AsyncPipe](https://angular.dev/api/common/AsyncPipe), [toSignal interoperability](https://angular.dev/ecosystem/rxjs-interop).

## 2. HTTP and API boundaries

### 7. Does http.get<User>() validate that the server returned a User?

No. The type argument tells TypeScript what shape you expect. A robust boundary reads unknown data and validates its schema before publishing domain values. Distinguish a transport error from a schema error and a valid business rejection. Reuse the mental model from the Chapter 9 storage decoder.

### 8. What belongs in an interceptor?

Cross-cutting transport concerns such as correlation IDs, scoped authentication headers and consistent timing can fit. Feature-specific navigation or business decisions often belong elsewhere. Clone immutable requests when modifying headers; avoid deep-mutating a body that retries or other consumers may reuse. Registration order matters because the chain wraps requests and responses. Angular recommends functional interceptors for predictable behavior. [Interceptor guide](https://angular.dev/guide/http/interceptors).

### 9. How do you prevent a token refresh storm?

Coordinate concurrent unauthorized failures behind one in-flight refresh operation, exclude the refresh request from its own recovery path, retry each original request at most as allowed, and clear coordination on success or failure. If refresh fails, settle every waiter and transition authentication consistently. Test concurrent failures, a failed refresh, logout during refresh and a late response. Restrict credentials to trusted API origins. Cookie or token storage policy must follow the application's security design.

### 10. Should failed requests always retry?

Classify the error and operation. A transient network failure on a read may justify bounded backoff; an invalid request will not improve by repetition. A write may already have succeeded before the connection failed, so retries require idempotency semantics. Add cancellation and observability; avoid retry loops that overload an unhealthy backend. This is a system design policy, not just adding `retry(3)`.

### 11. How would you test an API service without a server?

Provide the normal HTTP client before the HTTP testing backend, invoke the service, assert the expected method/URL, flush a response or error and verify there are no unexpected requests. Also test malformed payloads if validation belongs in the service. A transport test is not a substitute for a contract test against the real API schema. [HTTP testing](https://angular.dev/guide/http/testing).

### 12. How do you model loading without contradictory flags?

Use a union such as idle/loading/ready/error, optionally with prior data for a deliberate stale-while-refreshing state. Specify whether a refresh replaces or retains the old display. Derive spinners and disabled controls from that state. A boolean `loading` and a nullable `error` allow combinations the product may never intend.

## 3. Routing and navigation

### 13. How should routes be ordered?

Angular matches route configuration in order. Put specific patterns before broad parameter patterns, and the wildcard last. An empty-path redirect commonly needs `pathMatch: 'full'` so it does not redirect every URL prefix. Test direct deep links as well as navigation from the home page. [Route definition](https://angular.dev/guide/routing/define-routes).

### 14. loadComponent versus loadChildren?

`loadComponent` lazily resolves a standalone component. `loadChildren` lazily resolves child route configuration or a supported module boundary. Both express loading boundaries, while providers express dependency scope. Preloading can trade bandwidth for faster later navigation. A small example is `{ path: 'calculator', loadComponent: () => import('./calculator').then(m => m.Calculator) }` in a route array; that path is illustrative, not a file in this companion.

### 15. Can a route guard secure an API?

No. It can improve client navigation behavior, but a user can bypass client code or call the endpoint directly. The server must authorize every protected action. Return a `UrlTree` or redirect result for a redirect rather than returning false and starting competing navigation. `CanMatch` returning false allows matching to continue to other candidates, which differs from simply blocking activation. [Guard guide](https://angular.dev/guide/routing/route-guards).

### 16. Snapshot or reactive route parameters?

A snapshot suits one-time reads when the route instance will not need later parameter changes. Navigation can reuse a component while changing its parameters, so subscribe or bridge the parameter stream when updates must be handled. Feed request parameters through `switchMap` for read replacement. Do not assume construction runs on every URL change. [Reading route state](https://angular.dev/guide/routing/read-route-state).

### 17. Should a resolver fetch everything?

A resolver can establish required route data before activation, but slow or failed resolution delays navigation. Reserve it for data the route needs to exist, and design loading, error and cancellation behavior. Large optional widgets may be better loaded after activation. Test direct navigation to missing records and navigation away during a load. [Data resolvers](https://angular.dev/guide/routing/data-resolvers).

### 18. What makes a good URL state?

Shareable filters, sorting and pagination often belong in query parameters. Ephemeral hover state and secrets do not. Parse and validate URL data, establish defaults, and decide whether changes replace or push browser history. A useful test is whether copying the URL reconstructs the same meaningful view without relying on hidden in-memory state.

## 4. Forms and custom controls

### 19. Template-driven or reactive forms?

Template-driven forms can be concise for small simple interactions. Reactive forms make the control model explicit in TypeScript and suit complex validation, dynamic structure and testing. Choose according to complexity and team needs. The calculator's debug toggle uses a simple binding; a multi-step business form has different requirements. [Forms overview](https://angular.dev/guide/forms).

### 20. Why use nonNullable controls?

Reset behavior matters. A standard control can reset to null; a non-nullable control resets to its initial value unless another value is supplied. The type and runtime behavior must match. Disabled controls are omitted from a group's ordinary value, while `getRawValue()` includes them. Use raw values only when the submission contract actually needs those fields. [Typed forms](https://angular.dev/guide/forms/typed-forms).

```ts
import { FormControl, FormGroup, Validators } from '@angular/forms';

const profile = new FormGroup({
  name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  email: new FormControl('', {
    nonNullable: true, validators: [Validators.required, Validators.email],
  }),
});

profile.controls.name.setValue('Ada');
profile.reset(); // Both controls return to their initial empty strings.
```

### 21. setValue versus patchValue?

`setValue` expects a value matching the control/group structure. `patchValue` allows partial group updates. Neither is a runtime schema validator for API data. Translate API payloads intentionally instead of patching an arbitrary server object and assuming all required controls were populated. [Reactive forms](https://angular.dev/guide/forms/reactive-forms).

### 22. Where do cross-field and asynchronous validators belong?

A relationship between controls belongs at their group boundary, so it can read both values and report a group-level error. Async validation needs a finite result and clear pending behavior; avoid sending a request on every keystroke without considering update policy. Keep server validation authoritative. Display useful errors when touched/submitted and connect them to controls accessibly. [Form validation](https://angular.dev/guide/forms/form-validation).

### 23. What is the ControlValueAccessor contract?

`writeValue` applies external state to the control. `registerOnChange` receives the callback for user-originated value changes. `registerOnTouched` receives the touched callback. `setDisabledState` reflects form disabling. Do not call the change callback inside `writeValue`, or parent updates can loop back as user edits. Ensure keyboard behavior, focus and accessible naming too. [ControlValueAccessor](https://angular.dev/api/forms/ControlValueAccessor).

### 24. How do you approach signal-based forms in an interview?

First ask which Angular version and forms API the project uses. The baseline here is pinned to Angular 21 and uses established forms concepts; newer API status and capabilities can differ by release. Compare model ownership, validation, touched/dirty state, submission and migration costs instead of claiming a newer syntax eliminates those requirements. Check the official API's stability status before proposing adoption. [Angular forms documentation](https://angular.dev/guide/forms).

## 5. Rendering, hydration and loading

![A diagram comparing client rendering, server rendering, and hydration](assets/infographics/14-rendering.svg)

### 25. CSR, SSR or prerendering?

CSR builds the view in the browser. SSR generates the response on a server for a request. Prerendering generates HTML ahead of time for known routes. Public content, personalized content, cacheability and deployment constraints drive the choice. An authenticated internal calculator may have little reason to add SSR; a public catalog may benefit from an HTML response. [Rendering modes](https://angular.dev/guide/ssr).

### 26. What is hydration?

Hydration reuses server-rendered DOM while connecting Angular's client-side runtime. It requires compatible initial structure and state. Browser-specific conditional markup, direct DOM rearrangement or inconsistent initial data can produce mismatches. Hydration is not just “SSR runs twice,” and SSR by itself does not remove client interactivity code. [Hydration](https://angular.dev/guide/hydration).

### 27. Why can isPlatformBrowser still leave a bug?

It can prevent accessing browser globals on the server, but it does not guarantee matching initial HTML. For the calculator, restoring a saved theme before hydration could differ from the server output. Delay browser-only DOM/storage-dependent changes until a suitable render boundary, or transfer agreed initial state. Browser safety and hydration consistency are separate checks.

### 28. What is event replay solving?

Users may interact with server-rendered content before client handlers are ready. Event replay can preserve supported interactions for replay after hydration. It does not make every third-party listener or early side effect correct. Verify actual behavior on a throttled connection and avoid hiding an unusable initial experience behind a good load screenshot. [Hydration event replay](https://angular.dev/guide/hydration#capturing-and-replaying-events).

### 29. @defer versus a route lazy boundary?

A route boundary defers a navigable feature. A defer block can delay eligible dependencies within the current view and provide placeholder/loading/error content. Design triggers around likely user intent and reserve layout space. Deferring everything can shift cost to the first interaction rather than improve the whole experience. [Deferred loading](https://angular.dev/guide/templates/defer).

### 30. How do you avoid leaking request-specific SSR state?

Keep per-user data inside the appropriate request-owned graph; avoid module-level mutable caches containing personalized data. Cache keys must include the relevant identity and permissions when caching is allowed. Review cookies, headers and transfer state for disclosure. Load tests and two-user isolation tests complement ordinary component tests. Treat this as a server architecture concern as well as an Angular concern.

## 6. Security and accessibility

### 31. Does Angular prevent all XSS?

Angular escapes interpolation and sanitizes certain binding contexts. That protection is not universal: direct DOM APIs, third-party HTML handling and trusting untrusted values can bypass the intended boundary. Do not generate templates from user input. Review HTML, URL and resource contexts separately. [Angular security model](https://angular.dev/best-practices/security).

### 32. Is bypassSecurityTrustHtml a sanitizing function?

No. It asserts trust and bypasses the relevant automatic sanitization. It must not be used to make an arbitrary HTML string “safe.” Remove the need for raw HTML where possible; if rich content is required, establish a reviewed content pipeline and policy. CSP and Trusted Types can provide additional defenses but do not excuse unsafe application logic. [Sanitization and trust](https://angular.dev/best-practices/security#trusting-safe-values).

### 33. CORS, CSRF and authorization: are they the same?

No. CORS controls browser cross-origin response access under server policy. CSRF concerns unwanted authenticated actions, especially when credentials are attached automatically. Authorization decides whether a principal may perform an action. A client guard or hidden button is not server authorization. Design origin/credential policy, CSRF defenses and permission checks as distinct layers. [MDN CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS), [OWASP CSRF guidance](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html).

### 34. Why prefer native buttons to clickable divs?

Buttons provide focusability, keyboard activation, semantics and disabled behavior. Rebuilding these requires careful work and testing. A visual style does not require abandoning native semantics. In the calculator, an explicit `type="button"` also avoids accidental form submission. [Angular accessibility](https://angular.dev/best-practices/a11y).

### 35. How would you announce calculator results?

Choose the information that matters to the user and avoid excessive live announcements. A polite result region can help, while announcing every digit and the same error in multiple regions can become noisy. Test with a screen reader, keyboard-only input, browser zoom and visible focus; automated checks catch only part of accessibility.

### 36. How do you manage focus across route changes or dialogs?

Define where focus moves, what labels the new context, and where focus returns. A modal usually needs focus containment and an accessible name; route changes may require deliberate focus placement on the new main heading. Avoid focusing arbitrary controls on initial load. Use established accessible primitives when appropriate and test the complete sequence. [CDK accessibility](https://material.angular.dev/cdk/a11y/overview).

## 7. Build systems, migrations and architecture

### 37. AOT, tree shaking and lazy loading: what differs?

AOT compiles Angular templates ahead of runtime. Tree shaking removes eligible unreachable code. Lazy loading changes when a code boundary is fetched. One does not imply the others, and none guarantees a small bundle. Inspect build output and the network timeline. The calculator's template checks can succeed while a separate bundle-size budget fails. [AOT](https://angular.dev/tools/cli/aot-compiler), [build configuration](https://angular.dev/tools/cli/build).

### 38. What is Angular's compiler doing beyond TypeScript?

It analyzes Angular metadata and templates, generates instructions and type-checks bindings under configured strictness. TypeScript checks classes, functions and types; a valid TS symbol can still be absent from template scope. Explain the distinction using Chapter 1's deliberately removed metadata import. [Template checking](https://angular.dev/tools/cli/template-typecheck).

### 39. How would you migrate an NgModule app?

Inventory versions, dependencies, tests, bootstrap providers and lazy boundaries. Migrate incrementally with supported tooling; verify provider lifetime, templates and lazy chunks after each step. Standalone and NgModule interoperability allows staged change. A rewrite is not inherently safer than a measured migration. [Standalone migration](https://angular.dev/reference/migrations/standalone).

### 40. How would you migrate from Zone.js?

Audit notification paths and third-party callbacks, use signals/AsyncPipe/explicit marks where appropriate, update testing, and follow the version-specific configuration guide. Do not remove a polyfill and stop there. A plain asynchronous field mutation that was incidentally refreshed before may now reveal missing notifications. [Zoneless migration](https://angular.dev/guide/zoneless).

### 41. Feature store, global store or local component state?

Use lifetime and audience. Local transient state stays close to its consumer. Feature state belongs to a feature boundary when collaborators share it. Global state is justified by truly shared application concerns or a need for coordinated event/effect tooling. Server state also needs freshness, cancellation and cache policy. A global library is not a substitute for those decisions.

### 42. How would you design a large Angular application?

Clarify users, routes, traffic, authentication, offline needs, accessibility and deployment first. Propose feature boundaries with stable public contracts and route loading. Specify API validation, state ownership and failure handling. Choose rendering mode by route needs. Finish with observability, testing and migration strategy. Walk one request through the architecture instead of drawing boxes that never explain behavior.

## 8. JavaScript, TypeScript and the browser

### 43. unknown, any or never?

`unknown` forces narrowing before use; use it for an untrusted boundary. `any` bypasses checking and can spread unchecked assumptions. `never` models an impossible value and helps enforce exhaustive branches. A union only protects code that actually maintains its discriminant and payload contract. [TypeScript narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html).

### 44. readonly, as const and Object.freeze: do they do the same thing?

No. `readonly` and `as const` affect compile-time assignability/inference. `Object.freeze` affects an object at runtime and is shallow. Angular's readonly signal removes writable signal methods, not deep object mutation. Be precise about which guarantee the code supplies. [TypeScript object types](https://www.typescriptlang.org/docs/handbook/2/objects.html).

### 45. Why doesn't changing a signal synchronously prove that the DOM changed?

The signal value is available to code immediately, but Angular scheduling and browser rendering are separate. Await the relevant Angular stability/render condition when asserting the view. A JavaScript task, microtask and browser paint are not interchangeable clocks. [Browser event loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model).

### 46. Can a closure cause a leak?

A closure can retain referenced data while the closure remains reachable, for example through a global listener or active timer. The problem is the unwanted lifetime, not that closures are inherently bad. Remove the listener/timer and inspect whether detached nodes or stores are still retained. Chapter 8's ownership experiment makes this observable.

### 47. How would you debug a memory leak?

Create and destroy the feature repeatedly under the same workload. Inspect heap snapshots or allocation recordings for growing retained instances and detached nodes. Follow retaining paths, then check listeners, timers, observers, caches and subscriptions. Verify the fix by repeating the workload; a single lower heap reading after garbage collection is weak evidence. [Chrome memory tooling](https://developer.chrome.com/docs/devtools/memory-problems).

### 48. What does “immutable” cost?

Copying an array has work proportional to its size; deep copies can be far more expensive and may destroy useful identity. Copy the changed path and preserve unchanged records where possible. For a 100-row history the simple copy is reasonable. For huge data, measure and consider normalization, paging or specialized data structures. Immutability is a communication/ownership strategy with a cost envelope.

## 9. Two capstone interview prompts

### 49. Diagnose a stale search result, duplicate requests and a leaking page

**Prompt:** a search screen shows an older request after a newer one, sends each request twice and keeps updating after navigation.

**Strong path:** inspect the stream graph and subscriptions. Replace concurrent reads with a deliberate latest-wins policy; do not blindly apply that to writes. Find duplicated subscriptions such as AsyncPipe plus a manual subscribe. Share only when the lifetime and freshness policy are clear. Scope consumption to the component and use teardown appropriate to its owner. Test out-of-order responses, errors followed by new input, and navigation away. Do not solve three separate symptoms with one global cache.

### 50. Evolve the calculator into a collaborative financial tool

**Prompt:** add accounts, cross-device history, exact money, offline editing and an accessible public landing page.

**Strong path:** keep the domain boundary but replace binary-float assumptions with explicit decimal/money policy. Move shared history behind authorized server APIs with stable IDs and conflict rules. Model offline queues and idempotent writes instead of assuming localStorage merges. Separate public rendering needs from account routes. Validate transport data, enforce server permissions, define cache isolation and test multi-user flows. Explain what remains reusable: typed actions, pure transitions, scoped ownership and explicit component contracts.

## 10. A timed mock interview

| Round | Minutes | Deliverable |
|---|---|---|
| Runtime | 5 | Trace bootstrap and one signal-driven click |
| Debugging | 8 | Explain stale OnPush UI and prove the notification failure |
| Async design | 8 | Design search with cancellation, error recovery and teardown |
| Forms/routing | 7 | Design an editable route with validation and unsaved-work policy |
| System design | 12 | Design account-specific history with SSR/security boundaries |
| Testing | 5 | Choose tests for the three riskiest behaviors |

Score each answer **0** (cannot explain), **1** (definition only), **2** (mechanism + example), or **3** (mechanism + example + trade-off + verification). Revisit weak topics; do not treat one total score as a guarantee of hiring success. Ask a partner to change one requirement halfway through the design round.

**Practice plan:** revisit a topic the next day, again after several days, and once a week later. Explain without notes, implement one small experiment, and keep an error journal containing what you predicted, what happened and why. Delight comes from noticing that yesterday's mystery is today's explanation.

## 11. Where to return when you get stuck

| Interview territory | Core chapter | Next experiment |
|---|---|---|
| Bootstrap, templates, AOT | 1 | Remove a metadata import |
| Signals and state graph | 2, 5 | Predict conditional dependencies |
| TypeScript and algorithms | 3 | Add a tested grammar rule |
| Component contracts | 4, 10 | Render without the feature store |
| DI scope | 6 | Compare two element injectors |
| Lists and identity | 7 | Reorder a focused row |
| Lifecycle and RxJS cleanup | 8 | Mount/unmount a stream consumer |
| Persistence and validation | 9 | Inject a failing port |
| Rendering and performance | 11 | Record a repeatable trace |
| Testing and architecture | 12 | Replace only an external boundary |

**Version lens:** the runnable teaching demo is pinned to Angular 21.2.27. Current official documentation may describe newer behavior. Consult [release support](https://angular.dev/reference/releases), [compatibility](https://angular.dev/reference/versions) and [the update guide](https://angular.dev/update-guide) before applying examples to another version. Sources were reviewed on December 11, 2026.


---

# See the concepts come alive

These are **real browser screenshots** of the included Angular Signal Lab, captured automatically with Playwright. The shell is an instrumented teaching companion; its calculator logic and component contracts come from the chapter examples. They are not screenshots of Angular DevTools, invented benchmark results or generated UI illustrations.

## Book 1 prerequisites in the reader

![Real offline reader showing Chapter 00, language foundations and its learning workflow image](assets/screenshots/reader-prerequisites.png)

**Look for:** Chapter 00 before the Angular milestones, the four-book roadmap in navigation, and a labeled visual route from JavaScript through TypeScript into Angular. The book contains 13 chapters and 21 diagrams. The diagram itself is an authored SVG; this image is a browser capture of its placement in the reader.

**Try it:** open Chapter 00, predict the closure or event-loop output, then use “Open answers” to rehearse. Mark the prerequisite complete; progress includes it alongside the twelve Angular chapters.

## 1. A calculation, a graph, a little aha

![Real Angular demo in light mode showing result 56, the derived character count, and calculation history](assets/screenshots/calculator-light.png)

**Look for:** `7×8=56`, the result state, two characters in the derived count, and history containing completed calculations. The graph is custom teaching instrumentation backed by real signals. It does not claim to visualize Angular's private dependency graph.

**Connect it:** Chapters 2, 3, 5 and 6. Change a value and describe the source → derivation → binding path before inspecting it.

## 2. Same domain, another mood

![Real Angular demo in dark mode with the same arithmetic state](assets/screenshots/calculator-dark.png)

**Look for:** the same result and history after a theme change. Theme is a separate source of presentation state; a different palette should not dispatch a domain action. CSS variables carry theme values across component boundaries.

**Connect it:** Chapters 4, 5 and 9. Reload the app and confirm that history and theme persist while the working expression starts at zero.

## 3. Errors are a designed state

![Real Angular demo showing a division-by-zero error and unchanged successful history](assets/screenshots/calculator-error.png)

**Look for:** `1/0`, an explicit error, and no extra successful history row. The reducer accepts the action; the engine returns a structured failure; the display reports it. Press a digit to start fresh, or Clear to reset.

**Connect it:** Chapters 3 and 12. Ask which layer should test division by zero and which should test the visible alert.

## 4. A small screen still deserves clarity

![Real Angular demo on a 390-pixel mobile viewport with a stacked calculator, inspector and history](assets/screenshots/calculator-mobile.png)

**Look for:** the layout stacks while native buttons, labels and focus remain usable. This is a Chromium mobile-size capture, not proof of testing every physical device or screen reader.

**Connect it:** Chapters 8, 10 and 11. Zoom, navigate with Tab and verify that shortcuts do not intercept typing in the history filter.

## 5. The reading experience

![Desktop screenshot of the illustrated offline Angular tutorial reader](assets/screenshots/reader-desktop.png)

The reader packages the editable Markdown into an offline book. Search finds chapters by their contents, the sidebar records chapters you explicitly mark complete, and interview answers open when you are ready. Progress is stored only in this browser and may be unavailable if browser storage is blocked. Use Print for the current page.

## Reproduce the captures

From the repository root, run `npm ci`, `npx playwright install chromium`, `npm run build:book`, and `npm run capture`. The script builds the demo, serves it on a temporary loopback port, freezes the browser clock at December 11, 2026, performs real interactions, captures images and closes the browser/server. All screenshots retain actual rendered UI; there are no pasted overlays or fabricated measurements.

For the editable diagram sources and conceptual artwork prompt, see [visual credits](assets/README.md).


---

# Verification record

Review date: **December 12, 2026**. Book: **Web Frontend Fundamentals, Book 1**. Target: Angular **21.2.27**, standalone, strict TypeScript, strict templates and zoneless scheduling. The lockfile records exact build-tool and test dependencies.

## What the executable companion covers

`scripts/sync-demo.mjs` extracts the chapter model, engine, reducer, history model, formatter, key, display, history view, store, keyboard directive and storage decoder into `examples/calculator-demo/src`. The instrumented `App` shell adds a live graph and visual styling. This is a runnable companion; it is not a verbatim assembly of every exercise.

A comparison against the original Git revision confirmed that all **35 original TypeScript code blocks** remain in the 12 chapter sources. The edition adds depth around them and corrects explanatory/version notes.

## Checks

| Check | Executed result |
|---|---|
| `npm run build:book` | Built 19 offline reader pages and two identical combined Markdown filenames |
| `npm run check:book` | Passed 21 Markdown files, local links/images, all reader anchors, 13 chapters, 46 expandable answers and 21 visual maps |
| `npm run check:prerequisites` | **19 checks passed**; 8 authored JavaScript examples executed; 13 TypeScript examples checked with strict compilation; standalone language lab compiled and exercised |
| `npm run build:demo` | Angular AOT build passed with strict TypeScript and template checks |
| `npm run test:demo` | **60 tests passed** in 2 test files |
| `npm run capture` | **37 browser checks passed**, no uncaught JavaScript errors, 6 published screenshots plus mobile review captures |

The executed environment used Node.js 24.14.0, TypeScript 5.9.3, Angular core/compiler 21.2.27, Angular CLI/build 21.2.33 and Vitest 4.1.12 on Windows. Browser automation used Playwright Chromium. The browser clock was fixed at December 11, 2026, 6:00 p.m. in Indianapolis for screenshots.

Browser checks exercised keypad precedence, host keyboard actions, native Enter/Space activation, error reporting without new history, editable filter behavior, reload history/theme restoration, deliberate expression reset, mobile overflow, reader answer controls, progress persistence, theme, content search, mobile menu navigation, direct file opening and offline SVG loading. The checks wait for observable UI outcomes rather than assuming a DOM update is synchronous.

Visual review inspected the generated cover, desktop reader, calculator states and mobile layout. The infographics are editable SVGs and can be opened at full size from the reader. External reference pages were reviewed using official Angular, RxJS/maintainer source, TypeScript, browser and OWASP documentation.

## Book 1 prerequisite and series revision

Chapter 00 supplies 21 learning sections, six labeled language diagrams, ten expandable interview answers and a runnable plain TypeScript history lab. The twelve existing Angular chapters retain their incremental code and each adds a worked interview walkthrough with a concrete example, workflow, trap and verification step. The series roadmap identifies this repository as the included first book and labels the other three books as planned.

The prerequisite checker compares the printed lab against `examples/prerequisites/lab.ts`, compiles it with strict checking and `noUncheckedIndexedAccess`, and checks malformed JSON, shape failures, non-finite values, duplicate IDs, empty history, immutable append and summary results. It separately type-checks the independent TypeScript snippets and paired module files. It executes all eight JavaScript prediction blocks and asserts closure output, microtask/timer ordering and asynchronous continuation ordering.

The additional browser checks cover the Chapter 00 entry route, ten-answer control, cross-chapter links, series availability wording, prerequisite completion alongside existing chapter progress, mobile overflow and all six offline language diagrams. Desktop and mobile prerequisite screenshots were inspected. Mobile captures wait for the chapter menu's closing animation to finish.

`Web-Frontend-Fundamentals-Book-1.md` is the new combined-book filename; `Angular-Mastery-Project-1.md` is generated with identical content for compatibility. Original reader routes `chapter-01` through `chapter-12` and existing local progress keys are preserved; Chapter 00 extends progress to thirteen chapters.

## Boundaries of the evidence

The demo tests exercise parser results, state transitions, storage validation, keyboard mapping, provider isolation and real component collaboration. Browser checks cover real keyboard defaults, filter input, persistence, light/dark state, narrow layouts and reader controls. They do not establish screen-reader compatibility, every browser/device, backend correctness or performance gains.

Chapter 00's HTML/DOM example and Angular bridge component are reading exercises; the endpoint-dependent fetch sketch is type-checked but not sent to a server. The language lab and eight JavaScript prediction blocks are executed; compilation of other snippets establishes static compatibility, not every runtime outcome. Chapter 10 query/projection variations, lifecycle experiments and field-guide HTTP/router/forms/SSR sketches are independent learning examples. Their complete application flows have not been executed as part of the screenshot companion. The original Chapter 12 sample suite is instructional; the included executable suite is in the demo source. Use the chapter labs and acceptance matrices when assembling your own full application.

The book's external source links point primarily to Angular, RxJS and TypeScript documentation. Documentation can change; the executable baseline is pinned. Compare your installed version before adopting a newer API or default.

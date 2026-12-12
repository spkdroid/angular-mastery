# Chapter 00 — JavaScript and TypeScript prerequisites for Angular

**Web Frontend Fundamentals · Book 1 · Language foundations**

![Learning route from JavaScript values and functions through asynchronous work and TypeScript contracts into Angular](../assets/infographics/00-learning-path.svg)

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

![Workflow: TypeScript source is checked, build tools emit JavaScript, the browser executes JavaScript, Angular coordinates views](../assets/infographics/00-build-runtime.svg)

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

![Reference image: original and alias share a nested object; spreading only the outer object still shares it; copying each changed level separates it](../assets/infographics/00-reference-copy.svg)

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

![Closure workflow: a factory creates a count binding, returned callbacks retain access, a second factory call has an independent count](../assets/infographics/00-closures.svg)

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

![Event-loop workflow: synchronous stack logs A and B, microtasks log P and Q, a later timer task logs T; rendering has separate browser opportunities](../assets/infographics/00-event-loop.svg)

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

![Trust-boundary workflow: JSON text parses to unknown, shape checks accept a typed entry or reject it, accepted data enters state](../assets/infographics/00-trust-boundary.svg)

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

**Workflow:** `stored string → safe parse → array check → every entry validated → ready / error → append new array → total`. The full code below is also [the runnable source](../examples/prerequisites/lab.ts). Run its verification with `npm run check:prerequisites`.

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
| Modules, classes, decorators | [01 · Components and bootstrap](01-components.md) |
| Closures, equality, immutable arrays | [02 · Templates and signals](02-templates-signals.md) |
| Functions, discriminated unions, never | [03 · State and arithmetic](03-state-and-engine.md) |
| Object contracts, callback types | [04 · Inputs and outputs](04-component-communication.md) |
| Pure derivation and ownership | [05 · Display and data flow](05-display-data-flow.md) |
| Runtime class/token identity | [06 · Services and DI](06-services-di.md) |
| Array transforms and stable IDs | [07 · History and pipes](07-history-pipes.md) |
| Events, this, closures and cleanup | [08 · Directives and lifecycle](08-directives-lifecycle.md) |
| unknown, JSON and validation | [09 · Persistence](09-persistence.md) |
| Composition and public contracts | [10 · Component architecture](10-component-architecture.md) |
| Event loop, reference equality, measured work | [11 · Performance](11-performance.md) |
| Pure functions and failure cases | [12 · Testing and refactoring](12-testing-refactoring.md) |

Continue with [Chapter 1](01-components.md). See the [four-book roadmap](../series-roadmap.md) for how this repository fits into Web Frontend Fundamentals. The language examples target the repository's pinned TypeScript baseline; they do not require upgrading to the newest release. Reference review: **December 12, 2026**.

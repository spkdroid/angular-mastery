# Web Frontend Fundamentals — Book 1

## JavaScript, TypeScript and Angular Foundations

**Part 1 of a planned four-book series · The illustrated interview edition**

![A cheerful workshop assembling a calculator from colorful component blocks](assets/images/angular-workshop.png)

**Build a small calculator. Understand a big framework. Enjoy the journey.**

Open **[the illustrated reader](index.html)** in your browser. It works offline, with chapter search, syntax highlighting, expandable interview answers, light/dark themes, a local progress checklist and print support. No install is needed for reading. Keep this folder together so the images resolve.

Prefer Markdown? Start with [Chapter 00: JavaScript and TypeScript prerequisites](chapters/00-javascript-typescript-prerequisites.md), read [the combined fundamentals book](Web-Frontend-Fundamentals-Book-1.md), or jump to [the 50-question interview field guide](interview-field-guide.md). The [four-book roadmap](series-roadmap.md) explains this repository's place in the series. The original [combined-book filename](Angular-Mastery-Project-1.md) remains available.

<!-- reader-body -->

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

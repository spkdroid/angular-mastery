# Angular Mastery — Project 1: Calculator

A practical learning series for a developer who already understands Angular basics and wants senior-level frontend engineering skills. This volume covers all twelve chapters of the first of four planned projects. Chapters 1 and 2 consolidate the lessons already discussed; chapters 3–12 are new, progressive lessons.

## How to study

- Target environment: modern standalone Angular (v21 or later), strict TypeScript, SCSS, Angular CLI and Vitest. Check `ng version` and the Angular [version compatibility table](https://angular.dev/reference/versions) for your Node.js version. Older projects may use `*.component.ts` names, Zone.js and Jasmine; adapt imports and testing syntax accordingly.
- Use your existing calculator or start with Chapter 1. Every chapter is incremental; keep earlier files unless a later chapter explicitly replaces them. Code blocks are examples to implement, not a generated complete Angular repository.
- Study one chapter at a time. Type the code, inspect DevTools, run the acceptance checks, answer interview questions without looking at the answers, then commit.
- Chapters 1–2 intentionally do not require a production arithmetic engine. If you experimented with `eval`, remove it in Chapter 3; do not ship it. This course defines `%` as remainder (not the percentage key found on some calculators), uses JavaScript floating-point arithmetic and supports no parentheses in the baseline engine.
- Recommended pace: 45–90 minutes per chapter, with extra time for Chapter 3 and Chapter 12. No need to rush.

## Curriculum

| Chapter | Topic | Practical milestone |
|---|---|---|
| [01](chapters/01-components.md) | Components and bootstrapping | Basic numeric display |
| [02](chapters/02-templates-signals.md) | Templates, binding and signals | Dynamic keypad and theme |
| [03](chapters/03-state-and-engine.md) | Types, state machines and pure functions | Safe arithmetic engine |
| [04](chapters/04-component-communication.md) | Inputs, outputs and reusable components | Calculator button component |
| [05](chapters/05-display-data-flow.md) | Display component and data flow | Presentational display |
| [06](chapters/06-services-di.md) | Services and dependency injection | Feature-scoped store |
| [07](chapters/07-history-pipes.md) | Lists, pipes and immutable history | Calculation history |
| [08](chapters/08-directives-lifecycle.md) | Directives, keyboard events and lifecycle | Accessible keyboard controls |
| [09](chapters/09-persistence.md) | Effects, injection tokens and storage | Persistent history and theme |
| [10](chapters/10-component-architecture.md) | Projection, queries and encapsulation | Reusable panel and focus management |
| [11](chapters/11-performance.md) | OnPush, zoneless and profiling | Measurable rendering improvements |
| [12](chapters/12-testing-refactoring.md) | Unit, component and integration testing | Regression suite and final refactor |

The ZIP includes `Angular-Mastery-Project-1.md` with all chapters in a single document, as well as the individual chapters. In the combined document, the chapter links above refer to the separate files in this archive.

## Four-project roadmap

1. Calculator — component architecture, signals, DI, directives, testing and rendering.
2. Task management — routing, reactive forms, HTTP, RxJS, CRUD and guards.
3. Financial dashboard — advanced streams, state, caching, interceptors and performance.
4. Enterprise identity portal — authentication, authorization, feature architecture, accessibility, SSR and deployment.

This package is Project 1 only. The remaining three projects are a roadmap, not included lessons.

## Suggested GitHub layout

```text
angular-mastery/
  README.md
  01-calculator/       # Angular CLI application
  02-task-management/  # future
  03-financial-dashboard/
  04-identity-management/
  docs/calculator/     # these chapter files
```

## Verification note

Examples are written for modern Angular and use official documentation as a reference. The full Angular application has not been built or executed in this environment. Compile and run the examples against your installed CLI; the exercises and tests are part of the learning process. The pure TypeScript engine and reducer were compiled and passed 26 smoke assertions; see the verification note in Chapter 12.

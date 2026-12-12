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

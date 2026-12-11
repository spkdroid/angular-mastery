# Verification record

Review date: **December 11, 2026**. Target: Angular **21.2.27**, standalone, strict TypeScript, strict templates and zoneless scheduling. The lockfile records exact build-tool and test dependencies.

## What the executable companion covers

`scripts/sync-demo.mjs` extracts the chapter model, engine, reducer, history model, formatter, key, display, history view, store, keyboard directive and storage decoder into `examples/calculator-demo/src`. The instrumented `App` shell adds a live graph and visual styling. This is a runnable companion; it is not a verbatim assembly of every exercise.

A comparison against the original Git revision confirmed that all **35 original TypeScript code blocks** remain in the 12 chapter sources. The edition adds depth around them and corrects explanatory/version notes.

## Checks

| Check | Executed result |
|---|---|
| `npm run build:book` | Built 17 offline reader pages and the combined Markdown book |
| `npm run check:book` | Passed 18 Markdown files, 98 local links/images, all reader anchors and visual metadata |
| `npm run build:demo` | Angular AOT build passed with strict TypeScript and template checks |
| `npm run test:demo` | **60 tests passed** in 2 test files |
| `npm run capture` | **24 browser checks passed**, no uncaught JavaScript errors, 5 real screenshots captured |

The executed environment used Node.js 24.14.0, TypeScript 5.9.3, Angular core/compiler 21.2.27, Angular CLI/build 21.2.33 and Vitest 4.1.12 on Windows. Browser automation used Playwright Chromium. The browser clock was fixed at December 11, 2026, 6:00 p.m. in Indianapolis for screenshots.

Browser checks exercised keypad precedence, host keyboard actions, native Enter/Space activation, error reporting without new history, editable filter behavior, reload history/theme restoration, deliberate expression reset, mobile overflow, reader answer controls, progress persistence, theme, content search, mobile menu navigation, direct file opening and offline SVG loading. The checks wait for observable UI outcomes rather than assuming a DOM update is synchronous.

Visual review inspected the generated cover, desktop reader, calculator states and mobile layout. The infographics are editable SVGs and can be opened at full size from the reader. External reference pages were reviewed using official Angular, RxJS/maintainer source, TypeScript, browser and OWASP documentation.

## Boundaries of the evidence

The demo tests exercise parser results, state transitions, storage validation, keyboard mapping, provider isolation and real component collaboration. Browser checks cover real keyboard defaults, filter input, persistence, light/dark state, narrow layouts and reader controls. They do not establish screen-reader compatibility, every browser/device, backend correctness or performance gains.

Chapter 10 query/projection variations, lifecycle experiments and field-guide HTTP/router/forms/SSR sketches are independent learning examples. Their complete application flows have not been executed as part of the screenshot companion. The original Chapter 12 sample suite is instructional; the included executable suite is in the demo source. Use the chapter labs and acceptance matrices when assembling your own full application.

The book's external source links point primarily to Angular, RxJS and TypeScript documentation. Documentation can change; the executable baseline is pinned. Compare your installed version before adopting a newer API or default.

# Signal Lab — runnable screenshot companion

Run from the repository root:

```bash
npm ci
npm run start:demo
```

This is an instrumented teaching demo, not a claim that the whole final chapter application has been assembled verbatim. Its core model, engine, reducer, store, key, display, history, keyboard directive and storage decoder are synchronized from chapter examples with `node scripts/sync-demo.mjs`. The `App` shell adds the colorful layout and live state inspector. It uses real Angular 21.2.27, strict templates, AOT, OnPush, feature-scoped DI and zoneless scheduling.

`npm run test:demo` runs behavioral tests. `npm run build:demo` builds the demo. `npm run capture` builds the demo and captures real browser screenshots plus reader checks; install Chromium first with `npx playwright install chromium`. No external font or image service is needed at runtime. The screenshots use a fixed browser clock for reproducible history dates.

Chapter 10 projection/query labs and the field guide's HTTP, forms, router and SSR sketches remain independent exercises. Passing this demo's tests does not certify every code snippet in the book. Check `verification.md` for what was actually executed.

# Chapter 11 — Change detection, OnPush, zoneless Angular and profiling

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

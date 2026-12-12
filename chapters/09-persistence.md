# Chapter 09 — Persistence, effects and injection tokens

![Persistence protocol: read through a port, validate runtime data, restore, then save relevant changes](../assets/infographics/09-persistence.svg)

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

![Real Angular teaching demo in dark mode, preserving the same calculation result and history](../assets/screenshots/calculator-dark.png)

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

**Language bridge:** Reuse the Chapter 00 language lab, then explain the additional version, bound and storage-failure policies. Revisit [Chapter 00](00-javascript-typescript-prerequisites.md).

**Rehearse:** give the mechanism, trace the example, explain one trade-off and state what observation would prove your answer.

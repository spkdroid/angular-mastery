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

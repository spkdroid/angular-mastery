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

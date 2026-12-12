# Chapter 00 language lab

From the repository root, run `npm ci` once, then `npm run check:prerequisites`.

The checker strictly compiles `lab.ts`, checks valid and invalid history payloads, duplicate IDs, immutable updates and totals, and compares the source against the code printed in Chapter 00. It also strictly type-checks the independent TypeScript snippets and paired module files, runs the chapter's JavaScript prediction blocks, and asserts the closure, microtask/timer and async output order. Compilation output and check results go into the ignored `test-results/` folder.

Read [Chapter 00](../../chapters/00-javascript-typescript-prerequisites.md) for the explanation, visual workflows, independent experiments and interview questions. This lab uses no Angular APIs, network endpoints or browser storage. The browser and Angular reading exercises are separate from this language check.

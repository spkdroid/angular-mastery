# Web Frontend Fundamentals — A four-book learning series

**A shared foundation for building, explaining and interviewing for web frontend systems.**

![Four-book workflow: language and Angular foundations, connected applications, reactive dashboards, production identity and delivery](assets/infographics/series-roadmap.svg)

This repository is **Book 1: JavaScript, TypeScript and Angular Foundations**. Its prerequisite chapter and twelve calculator chapters form one fundamentals book. Three more books are planned; their full manuscripts and applications are not included here. The existing interview field guide introduces concepts that those books can develop into projects.

## The four-book plan

| Book | Project and scope | Interview outcome | Availability |
|---|---|---|---|
| **1 · Language and Angular foundations** | JavaScript, TypeScript, browser basics; calculator; components, signals, state, DI, persistence, tests | Trace a click through a typed state transition into a rendered view; explain ownership and failure boundaries | **This repository**, Chapter 00 and Chapters 01–12 |
| **2 · Connected frontend applications** | Task management; routing, reactive forms, HTTP, validation, asynchronous states and accessible interactions | Explain a complete user journey, request lifecycle, error handling and cancellation | Planned |
| **3 · Reactive data and frontend performance** | Financial dashboard; RxJS, concurrent streams, caching, data visualization, profiling and performance budgets | Defend a concurrency/cache policy and verify performance claims with measurements | Planned |
| **4 · Production frontend systems** | Identity portal; authentication, authorization, security boundaries, SSR/hydration, deployment and observability | Discuss trust, rendering strategy, operational failure and production trade-offs | Planned |

The sequence follows the projects already outlined in this repository. Future titles and chapter lists can evolve; the shared series name and foundation-to-production progression give them a consistent home. Book 1 is not a claim to cover every browser, CSS, accessibility or frontend interview topic exhaustively.

## The learning pattern used in every chapter

**SEE → PREDICT → BUILD → TRACE → EXPLAIN → VERIFY**

Start with a labeled picture, read a short mechanism, run an example, follow a workflow, and practice an interview answer. A good answer gives a mechanism, a concrete example, a trade-off and evidence. Color reinforces meaning; labels and arrows carry the explanation even without color.

In Book 1, each Angular chapter includes a visual map, incremental example code, a senior workshop, interview questions and a worked interview walkthrough. Chapter 00 adds six language diagrams, independent experiments, ten expandable answers and a runnable validation lab. Treat screenshots as observations of the demo, and diagrams as explanatory models.

## Book 1 reading routes

| Starting point | Route | What to demonstrate before moving on |
|---|---|---|
| New to JavaScript or TypeScript | Chapter 00 in four sessions, then 01–12 | Predict runtime behavior; validate unknown data; explain typed contracts |
| Comfortable with languages, new to Angular | Chapter 00 readiness gate, then 01–12 | Build each calculator milestone and explain its boundaries |
| Preparing for an interview | Prerequisite rehearsal, chapter walkthroughs, then field guide | Give a 20-second answer, two-minute example and one verification method |
| Returning to a topic | Reader search and chapter contents | Reproduce a failure and show the repair |

Read [the offline illustrated reader](index.html), [the prerequisite chapter](chapters/00-javascript-typescript-prerequisites.md), or [the combined Book 1 Markdown](Web-Frontend-Fundamentals-Book-1.md). The older `Angular-Mastery-Project-1.md` filename remains an identical generated copy for existing links.

## Continuing into the planned books

Keep each future application independent. Reuse design reasoning and learning conventions rather than requiring the calculator as a runtime dependency. For each future book, carry forward a prerequisite recap, a visual topic map, worked interview questions, runnable milestone examples and an honest verification record. Add cross-book links when those repositories exist.

Start practicing the broader topics now in [the interview field guide](interview-field-guide.md). Its HTTP, routing, forms, RxJS and SSR examples are independent design exercises, not completed future books.

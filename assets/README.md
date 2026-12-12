# Visual credits and provenance

## Conceptual cover

`images/angular-workshop.png` is AI-created conceptual artwork, generated with the built-in `image_gen` tool and copied into this repository. It is not an official Angular mascot, technical diagram or screenshot. No external stock photos are used.

The final generation prompt was:

> Use case: illustration-story. Asset type: wide editorial cover illustration for an advanced Angular programming tutorial, joyful polished educational book. Primary request: an imaginative miniature workshop where a friendly coral-red angular geometric robot assembles a glowing calculator from floating colorful component blocks, violet signal paths, teal gears, little golden stars and plants. A warm sophisticated illustrated 3D clay / paper craft look with textured materials, ivory background, vivid coral, plum, mint and saffron accents. Wide landscape composition 1536x1024, central and right subject with airy space around, crisp beautiful lighting, cheerful sense of discovery suitable for adult software engineers. No text, no letters, no labels, no logos, no watermarks, no fake screenshots. This is conceptual artwork, not a technical diagram.

## Technical infographics

The 21 files in `infographics/` are deterministic SVG diagrams authored for this tutorial. Regenerate them with `node scripts/create-infographics.mjs`. Labels are actual editable text, diagrams include titles/descriptions, and their Markdown alt text provides context. They are conceptual models, not exact internal Angular implementation diagrams.

## Browser screenshots

Files in `screenshots/` are Playwright captures of the local book reader and Angular teaching demo. Reproduce with `npm run capture`. The browser clock is fixed for reproducible dates. Screenshots are captured directly from the rendered interface without image editing. The state inspector belongs to this tutorial and is not Angular DevTools.

The implementation and referenced APIs are explained in the chapters. No performance timings are inferred from screenshot appearance.

## Book 1 language and series visuals

Six Chapter 00 diagrams explain the learning path, build/runtime boundary, shallow copies, closures, event-loop order and runtime validation. The series-roadmap diagram distinguishes the included first book from the three planned books. These seven additions use the same deterministic SVG generator and contain editable labels, arrows, titles and descriptions. They are explanatory images, not browser screenshots.

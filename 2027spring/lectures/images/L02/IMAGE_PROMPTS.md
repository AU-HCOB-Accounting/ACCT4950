# Lecture 2 — image prompts (generated with Codex `image_gen`; PNG → WebP by `optimize_images.py`)

Common style line (prepend to every prompt):
> Flat vector illustration, clean and friendly, muted palette of navy (#1f3a5f), teal (#0b6e66), warm sand (#e8d9b5) and light grey, white background, no text, no letters, no numbers, no logos, simple shapes, generous white space, textbook quality. Landscape 3:2.

Rules: no words or digits anywhere in the image (accessibility: no images of text); people are diverse and drawn simply; no photorealism; nothing that looks like a real government form.

| File | Used on slide | Prompt (after the style line) |
|---|---|---|
| `fig-2-1-december-calendar.png` | Marital status on December 31 | A single wall calendar page with a grid of empty squares (no digits) and a small snowflake motif at the top; the last square in the bottom-right corner is circled in red. |
| `fig-2-2-keeping-up-a-home.png` | Cost of keeping up a home | A cozy small house seen from the front with a lit window; around it float simple icons: a house key, a light bulb, a wrench, a shopping bag of groceries, a water drop — suggesting the costs of running a home. |
| `fig-2-3-parent-and-child-home.png` | Qualifying surviving spouse | A calm parent and a young child sit together on a sofa in a warm living room, a framed empty photo frame on the side table; the mood is quiet and supportive. |
| `fig-2-4-student-leaving-home.png` | Can anyone claim you? | A young adult with a backpack and a suitcase waves goodbye to two parents standing at the door of a house; a college building is visible in the distance. |
| `fig-2-5-paycheck-stub.png` | Should file | A person holds up a paper pay stub with plain grey bars where text would be, and a small slice of it is highlighted in teal, suggesting tax withheld from each paycheck. |

## Redesign 2026-12 (Codex image_gen, full prompts incl. the style line)

| File | Used on slide | Prompt |
|---|---|---|
| `fig-2-6-id-check.png` → `.webp` after optimize | S18 "Verify identity first" (`figure.illus.xs`, right column, above the Rule box; landscape 3:2) | At a plain folding table in a community room, a friendly volunteer sits with a laptop and looks at a small photo identification card that a taxpayer, seated across the table, holds up. The card shows only a simple face silhouette and grey bars, no writing. A small stack of paper forms (grey lines only) and a pen lie on the table. Calm, respectful, everyday scene, two people, side view. Flat vector illustration, clean and friendly, muted palette of navy (#1f3a5f), teal (#0b6e66), warm sand (#e8d9b5) and light grey, white background, no text, no letters, no numbers, no logos, simple shapes, generous white space, textbook quality. Landscape 3:2. |
| `fig-2-7-adult-child-at-home.png` → `.webp` after optimize | S38 "A disabled adult child as the qualifying person" (`figure.illus.xs`, right column, under the Look it up box; landscape 3:2) | In a simple, warm kitchen, a middle-aged mother and her adult daughter, who sits in a wheelchair, share a meal at a small round table; a bowl of fruit and two plates on the table, a window with a plant behind them. Both are relaxed and smiling. Dignified, ordinary home scene, two people. Flat vector illustration, clean and friendly, muted palette of navy (#1f3a5f), teal (#0b6e66), warm sand (#e8d9b5) and light grey, white background, no text, no letters, no numbers, no logos, simple shapes, generous white space, textbook quality. Landscape 3:2. |

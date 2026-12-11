# Lecture 3 — image prompts (generated with Codex `image_gen`; PNG → WebP by `optimize_images.py`)

Common style line (prepend to every prompt):
> Flat vector illustration, clean and friendly, muted palette of navy (#1f3a5f), teal (#0b6e66), warm sand (#e8d9b5) and light grey, white background, no text, no letters, no numbers, no logos, simple shapes, generous white space, textbook quality. Landscape 3:2.

Rules: no words or digits anywhere in the image (accessibility: no images of text); people are diverse and drawn simply; no photorealism; nothing that looks like a real government form.

| File | Used on slide | Prompt (after the style line) |
|---|---|---|
| `fig-3-1-family-tree.png` | Qualifying child — relationship | A simple family tree of round portrait icons connected by thin lines: two grandparents at the top, two parents in the middle, three children and a niece at the bottom; portraits are plain friendly faces, no labels. |
| `fig-3-2-support-scale.png` | Support test | An old-fashioned balance scale: on one pan a small pile of coins with a young adult figure beside it, on the other pan a larger pile of coins with a parent figure beside it; the parent's side is lower (heavier). |
| `fig-3-3-three-generations.png` | Tie-breaker rules | A grandmother, a mother and a young child sit together on a porch step of one house, all smiling; a small toy is on the step. |
| `fig-3-4-child-two-homes.png` | Children of divorced parents | A child with a backpack stands on a path between two small houses, one on the left and one on the right, with a calendar-like grid of empty squares floating above (no digits). |
| `fig-3-5-credit-jar.png` | Child tax credit | A parent lifts a small child; beside them a glass jar filled with coins has a tag with a plain teal star on it (no text), suggesting money set aside for the child. |

## Redesign 2026-12 (Codex image_gen, full prompts incl. the style line)

| File | Used on slide | Prompt |
|---|---|---|
| `fig-3-6-household-interview.png` → `.webp` after optimize | S32 "Interview and documents 1 of 2" (`figure.illus.sm`, right column, landscape about 3:2) | A friendly tax volunteer and a parent sit across a small table; the volunteer points to a single sheet of paper shown only as grey lines and a few empty check boxes; a laptop is closed to one side; a young child sits at the end of the table drawing with crayons on blank paper. Calm, welcoming community-center setting, three people, three-quarter view. Landscape 3:2. Flat vector illustration, clean and friendly, muted palette of navy (#1f3a5f), teal (#0b6e66), warm sand (#e8d9b5) and light grey, white background, no text, no letters, no numbers, no logos, simple shapes, generous white space, textbook quality. |
| `fig-3-7-after-school-pickup.png` → `.webp` after optimize | S48 "A credit for the cost of care while the parents work" (`figure.illus.sm`, right column, landscape about 3:2) | A parent in simple work clothes with a shoulder bag kneels to greet a school-age child wearing a backpack at the open door of a bright after-school room; inside, a caregiver waves and two other children play with blocks at a low table; late-afternoon light. Warm, everyday scene. Landscape 3:2. Flat vector illustration, clean and friendly, muted palette of navy (#1f3a5f), teal (#0b6e66), warm sand (#e8d9b5) and light grey, white background, no text, no letters, no numbers, no logos, simple shapes, generous white space, textbook quality. |

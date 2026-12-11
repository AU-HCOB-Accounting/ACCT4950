# ACCT 4950 — Service Learning in Tax (VITA)

Student-facing course site for ACCT 4950 at Augusta University's Hull College of Business.
Published (later) with GitHub Pages; the same layout as the ACCT 2101 site:

    https://au-hcob-accounting.github.io/ACCT4950/2027spring/index.html

## Layout

    2027spring/
      index.html                 course home for the term
      lectures/                  six VITA Basic lecture decks (HTML, accessible)
        _assets/vita.css, vita.js
        images/L0N/              illustrations (WebP) + IMAGE_PROMPTS.md
      instructor/                instructor notes, English + Korean (git-ignored, never published)

The decks are generated — do not edit them here. Sources, the tax-facts file, the build
script and the checks live in the private HCOB_Lecture_Materials repository under
`acct4950/vita_lectures/`. The instructor notes are built into `2027spring/instructor/` on the
professor's machine only: that folder is listed in `.gitignore`, so it is never committed or
published with the site.

## Accessibility

Every deck: `lang="en"`, one `h1`, sequential headings, alt text on every image, no images of
text, captioned tables with header scope, colour contrast >= 4.5:1, keyboard navigation with
visible focus, a "Document view" that reflows to phone width, and printable pages.

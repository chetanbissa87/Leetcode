# Pattern Lab

A static, browser-based LeetCode pattern-learning workspace. The initial
catalogue is sourced from `catalogue.js`, which preserves all 147 records
from the supplied CSV, including company associations.

## Run locally

Open `index.html` in a modern browser. No build step, backend, package
installation, or account is required. The core app works offline; the
optional Google Fonts import falls back to system fonts when unavailable.

## Deploy

Publish `index.html`, `styles.css`, `app.js`, `catalogue.js`, `lessons.js`,
`array-hashing-traces.js`, `two-pointer-lessons.js`, and
`two-pointer-traces.js` together to any static host. Keep their relative
paths unchanged. The same files can be embedded in a static-site workflow;
no server API is used.

## Current content coverage

- The catalogue, filters, problem navigation, solved progress, language
  tabs, copy action, and responsive layout are implemented.
- The nine Arrays & Hashing problems have problem-specific lessons,
  optimized Java/Python/TypeScript solutions, and editable deterministic
  traces. Their statements, examples, and constraints were checked
  against the official LeetCode problem pages.
- The eight Two Pointers problems have problem-specific lessons,
  optimized Java/Python/TypeScript solutions, and validated custom-input
  traces. Their statements, examples, and constraints were checked
  against the official LeetCode problem pages.
- The other 130 problems link to LeetCode and clearly label their
  learning materials and visualizers as in progress. No generic lesson
  or unrelated trace is presented as problem-specific content.
- Pattern groups have working Expand all / Collapse all controls.
- Solved progress is stored in this browser's local storage. The reset
  control asks for confirmation before clearing it.

## Checks

The app validates the catalogue at startup for 147 records, 17 patterns,
the supplied difficulty distribution, and unique problem IDs. The CSV
parser supports quoted fields, including the comma in `Pow(x, n)`.

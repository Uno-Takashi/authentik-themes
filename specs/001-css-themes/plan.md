# Implementation Plan: Themes for authentik from CSS libraries

**Branch**: `001-css-themes` | **Date**: 2027-01-01 | **Spec**: [spec.md](./spec.md)

## Summary

Eight stylesheets for the _Custom CSS_ field of an authentik brand. A build takes the CSS a library publishes and rewrites each
selector with a map from the library's classes to authentik's elements. The result is compared with the library in a browser,
against a real authentik.

## Technical Context

**Language/Version**: JavaScript (build) and TypeScript 7 (tests), run by Node.js 22.18 or later without compiling

**Primary Dependencies**: Lightning CSS, PostCSS, postcss-selector-parser; Tailwind CSS 4 for Basecoat and daisyUI; the eight
libraries as development dependencies with exact versions

**Storage**: N/A; the stylesheet is stored by authentik in its brand

**Testing**: Vitest for the rewriting; Playwright with axe against authentik in Docker

**Target Platform**: authentik 2026.11; Chromium, Firefox and WebKit

**Project Type**: Build tool with stylesheets as its product

**Performance Goals**: None beyond the size of the files, which are 28 to 110 kB before compression

**Constraints**: One file, no outside references, no JavaScript; safe against authentik's escaping of `<`, `>` and `&`

**Scale/Scope**: 8 themes, 2 colour schemes, 20 pages

## Constitution Check

| Principle                          | How it is kept                                                                            |
| ---------------------------------- | ----------------------------------------------------------------------------------------- |
| I. The Library's Own Rules         | `scripts/graft.mjs` moves published rules; `theme.css` holds the exceptions, with reasons |
| II. One Stylesheet                 | The build refuses `@import` and outside `url()`; fonts and pictures are data URIs         |
| III. Proven, Not Claimed           | `fidelity`, `pages` and `configuration` tests in a real authentik                         |
| IV. Usable by Everyone             | axe with contrast on every page, and 360 px width                                         |
| V. Nothing Shared Is Written Twice | `src/` and `scripts/` are shared; a theme's folder has what is particular to it           |

No violations.

## Project Structure

### Documentation (this feature)

```text
specs/001-css-themes/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── stylesheet.md         # what administrators can rely on
│   └── theme-definition.md   # what a theme's folder has to provide
├── checklists/
│   └── requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
scripts/
├── build.mjs           # puts the parts together, writes dist/
├── graft.mjs           # library CSS + map -> rules on authentik's elements
├── elements.mjs        # the elements of authentik
├── library.mjs         # reads the packages, runs Tailwind CSS
├── notices.mjs         # THIRD_PARTY_NOTICES.md
├── authentik.sh        # test authentik up and down
├── push.mjs            # themes into the brands of the test authentik
└── screenshots.ts, pictures.ts, sheet.ts
src/
├── tokens.css          # a theme's variables, handed to authentik's
├── base.css            # takes PatternFly's look off; weightless
└── finish.css          # layout all themes share
themes/<name>/
├── theme.mjs           # library, map, samples
└── theme.css           # variables and additions
tests/
├── unit/               # the rewriting
├── e2e/                # fidelity, pages, configuration
├── authentik/          # containers and blueprint of the test server
└── pages.ts            # the 20 pages
```

**Structure Decision**: One repository and one package for all themes. They share the build, the test server and the pages, and
there is no package registry for authentik themes that would ask for one repository each.

## Complexity Tracking

No violations to justify.

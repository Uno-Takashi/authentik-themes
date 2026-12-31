# Data Model

Nothing is stored by this project. These are the things the build and the tests work with.

## Theme

A folder in `themes/`. Its name is the name of the stylesheet and of the brand in the test authentik. The fields are in
[contracts/theme-definition.md](contracts/theme-definition.md).

- has one **Library**, one **Map**, some **Samples** and **Differences**
- becomes one **Stylesheet**

## Library

| Field       | Meaning                                             |
| ----------- | --------------------------------------------------- |
| package     | npm package; its exact version is in `package.json` |
| stylesheet  | The published CSS, or what Tailwind CSS makes of it |
| light, dark | The selectors by which it writes its schemes        |

## Element

A named selector in `scripts/elements.mjs`: button, primary, secondary, source, control, input, select, label, check, alert, card,
title and others. The only place where a map takes authentik's class names from.

## Map

From a class, attribute or tag of the library to one or more **Elements**.

- An entry that no rule of the library uses is an error.
- A rule of the library for something outside the map is dropped.

## Stylesheet

`dist/<theme>.css`, made of these layers, weakest first:

| Layer     | Source                    | Weight                               |
| --------- | ------------------------- | ------------------------------------ |
| Variables | `src/tokens.css`          | On `:root`                           |
| Base      | `src/base.css`            | One id, nothing else                 |
| Library   | grafted                   | One id, and the library's own weight |
| Finish    | `src/finish.css`          | Two ids                              |
| Theme     | `themes/<name>/theme.css` | Two ids, later than the finish       |

## Sample and Difference

A **Sample** is the library's markup for one part, from its documentation. The comparison draws it with the library's CSS and
compares it with authentik's element. A **Difference** names properties of a part that may differ, for one scheme or both.

## Page

A case in `tests/pages.ts`: name, address, who is signed in, what to do before looking, and what shows that it is ready.

# Contract: a theme's folder

`themes/<name>/theme.mjs` has a default export with these fields; `theme.css` stands beside it.

| Field           | Type                                                         | Meaning                                                             |
| --------------- | ------------------------------------------------------------ | ------------------------------------------------------------------- |
| `title`         | string                                                       | Name for people; the examples of `docs/configuration.md` use it     |
| `package`       | string                                                       | npm package whose version is written into the stylesheet            |
| `home`          | string                                                       | Web page of the library                                             |
| `library`       | `() => string \| Promise<string>`                            | The CSS                                                             |
| `map`           | `Record<string, string \| string[]>`                         | Class, attribute, tag or `*` of the library → elements of authentik |
| `light`, `dark` | `string[]`, optional                                         | How the library writes its schemes                                  |
| `skip`          | `RegExp`, optional                                           | Selectors that are left out although the map has them               |
| `fonts`         | `() => string`, optional                                     | `@font-face` rules with the font inside                             |
| `page`          | `{ light: string, dark: string }`, optional                  | Attributes of `<html>` and `<body>` for the samples                 |
| `samples`       | `Record<Part, string>`                                       | The library's markup for each part                                  |
| `differences`   | `{ light?, dark?, both?: Record<Part, string[]> }`, optional | Properties that may differ                                          |

`Part` is one of `button`, `secondary`, `field`, `select`, `label`, `checkbox`, `alert`, `card`.

## Rules

- `map` takes authentik's side from `scripts/elements.mjs`. The build fails for an entry without a match.
- `theme.css` sets the `--at-*` variables of [stylesheet.md](stylesheet.md) from the library's own variables, not from values.
- `@dark { }` in `theme.css` holds rules for the dark scheme.
- Everything else in `theme.css` has a comment with the reason. A property in `differences` is listed in `docs/limits.md`.
- `tests/authentik/blueprints/pages.yaml` has a brand `<name>.localhost`.

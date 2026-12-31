# Contract: the stylesheet

What an administrator can rely on. A change that breaks it needs a new major version ([versioning](../../../docs/versioning.md)).

## File

- `dist/<theme>.css`, published as `authentik-<theme>.css`, with `<theme>` one of `basecoat`, `beercss`, `bootstrap`, `bulma`,
  `daisyui`, `oat`, `primer`, `tabler`.
- UTF-8, one stylesheet, for the field _Custom CSS_ (`branding_custom_css`) of a brand.
- The first line is a comment with the version of the project and of the library.
- No `@import`, and no `url()` other than `data:` and `#`.

## Variables

Set on `:root`, free to be set again below the theme:

`--at-page`, `--at-page-image`, `--at-surface`, `--at-text`, `--at-muted`, `--at-link`, `--at-border`, `--at-primary`,
`--at-on-primary`, `--at-info`, `--at-success`, `--at-warning`, `--at-danger`, `--at-radius`, `--at-font`, `--at-font-size`.

The variables of the library are there too, under the library's names. They change with the library.

## Colour scheme

- Dark follows `html[data-theme="dark"]` in the page and `:host([theme="dark"])` in a component. authentik sets both.
- The theme never reads `prefers-color-scheme` itself.

## Not promised

Selectors, their weight, and the order of rules inside the file.

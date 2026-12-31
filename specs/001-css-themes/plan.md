# Implementation Plan

**Constitution check**: I (graft), II (one file, checked by the build), III (fidelity and page tests), IV (axe, phone width), V
(`src/` shared, `themes/` particular).

- `scripts/graft.mjs`: published CSS + map → rules on authentik's elements. Lightning CSS flattens nesting first.
- `scripts/elements.mjs`: what is a button, a field, a card in authentik. The only list of authentik's names for the maps.
- `scripts/build.mjs`: puts the parts together, checks for outside references, writes `dist/`.
- `themes/<name>/`: map, light and dark, samples of the library's markup, additions.
- `tests/authentik/`: an authentik in containers whose blueprint makes the flows, sources, users and one brand per theme.
- `tests/e2e/fidelity.spec.ts`: computed style of library and theme, side by side. `pages.spec.ts`: axe and phone width.
  `configuration.spec.ts`: the examples of the guide.

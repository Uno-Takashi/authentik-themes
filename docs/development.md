# Development

```bash
pnpm install
pnpm check
```

## How a theme is built

`scripts/build.mjs` puts five things together, in this order, and writes `dist/<theme>.css`:

1. `src/tokens.css`: the theme's `--at-*` variables, handed to authentik's own variables.
2. `src/base.css`: takes PatternFly's look off the elements a library will draw. It has no weight, so any rule of the
   library wins.
3. **The library**, grafted: `scripts/graft.mjs` rewrites each selector with the theme's `map`. `.btn-primary:hover` becomes
   `.pf-c-button.pf-m-primary:hover`; a rule for something the map does not know is dropped.
4. `src/finish.css`: layout that all themes share.
5. `themes/<name>/theme.css`: what this theme says about itself, and the few things written by hand.

Things worth knowing:

- authentik adopts custom CSS into every component (shadow root) **and** writes it into the page. Variables and
  `@font-face` work from the page, everything else inside the components.
- In the page, `<`, `>` and `&` arrive as `\u003C` and so on. `escapeForPage` writes pictures and types without them.
- Rules get the weight of one id (`:not(#_)`), so they win over authentik's. The weight of the library's selectors among
  each other stays as it was; cascade layers are turned into plain order.
- Dark: `html[data-theme="dark"]` in the page, `:host([theme="dark"])` in a component.

## Trying it

```bash
pnpm authentik:up      # takes some two minutes the first time
pnpm authentik:push    # after a change: build, and put the themes into the brands
```

Each theme has a brand of its own: `http://<theme>.localhost:18200`, and `http://plain.localhost:18200` without one. The test
pages are at `/if/flow/t-login/`, `t-fields`, `t-steps` and so on (`tests/authentik/blueprints/pages.yaml`); the users are in
`tests/pages.ts`. Everything there is test data for this machine only. `E2E_PORT` changes the port.

## Tests

| Command                                       | What it does                                                             |
| --------------------------------------------- | ------------------------------------------------------------------------ |
| `pnpm test`                                   | The rewriting of selectors                                               |
| `pnpm test:e2e fidelity`                      | Compares each part with the library, drawn from the library's own markup |
| `pnpm test:e2e pages`                         | Every page in every theme: axe, and nothing wider than a phone           |
| `pnpm test:e2e focus`                         | Every control shows that it has the keyboard's focus                     |
| `pnpm test:e2e admin`                         | Buttons of the admin interface can be read                               |
| `THEMES=oat pnpm test:e2e --project=chromium` | One theme in one browser                                                 |
| `pnpm screenshots oat --scheme=dark`          | Pictures of every page in `artifacts/`                                   |

The pictures of the README are made in Playwright's container image, so that the fonts are the same everywhere:
`pnpm pictures`.

## Adding a library

1. Install it as a development dependency, with its exact version.
2. Copy a folder in `themes/`. In `theme.mjs`: where the stylesheet is, how it writes light and dark, and the `map` from its
   classes to `scripts/elements.mjs`. The build fails for an entry of the map the library has no rule for.
3. In `theme.css`: the `--at-*` variables from the library's own.
4. `samples`: the library's markup for each part, from its documentation, for the comparison. A difference made on purpose goes
   into `differences`, with its reason in `theme.css` and in [limits.md](limits.md).
5. Add a brand in `tests/authentik/blueprints/pages.yaml`, and the theme to `README.md` and `CHANGELOG.md`.

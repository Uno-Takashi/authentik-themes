# Quickstart: checking the feature

Needs Node.js 22.18 or later, pnpm, Docker, and the browsers of Playwright (`pnpm exec playwright install --with-deps`).

```bash
pnpm install
pnpm check
pnpm authentik:up
```

`pnpm check` ends with eight files in `dist/`. `pnpm authentik:up` prints an address for each theme.

## Story 1: the look of a library

1. Open <http://bootstrap.localhost:18200/if/flow/t-login/>, and <http://plain.localhost:18200/if/flow/t-login/> to compare.
2. `pnpm test:e2e fidelity --project=chromium`: 32 tests pass, four for each theme.

By hand, in an authentik of your own: paste `dist/bootstrap.css` into _System → Brands → Branding settings → Custom CSS_, save,
and reload the login page after half a minute. Empty the field to go back.

## Story 2: readable for everybody

1. Switch the system to dark mode and reload: the page is dark.
2. `pnpm test:e2e pages`: 320 tests in Chromium, 160 each in Firefox and WebKit.

## Story 3: adapting a theme

`pnpm test:e2e configuration --project=chromium`: the examples of [the guide](../../docs/configuration.md) work in all themes.

## Story 4: adding a library

1. Add `".no-such-class": ak.button` to the map in `themes/oat/theme.mjs`.
2. `pnpm build` fails and names `.no-such-class`. Take the line out again.

```bash
pnpm authentik:down
```

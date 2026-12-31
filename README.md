# authentik-themes

Eight themes for [authentik](https://goauthentik.io/), each made from the CSS of a real component library. A theme is one
stylesheet: paste it into the _Custom CSS_ field of a brand. Nothing to install, no server to rebuild, no JavaScript.

| Theme                                             | Library version | File                      |
| ------------------------------------------------- | --------------- | ------------------------- |
| [Basecoat](https://basecoatui.com/) (shadcn/ui)   | 1.5.2           | `authentik-basecoat.css`  |
| [Beer CSS](https://www.beercss.com/) (Material 3) | 5.0.4           | `authentik-beercss.css`   |
| [Bootstrap](https://getbootstrap.com/)            | 5.3.9           | `authentik-bootstrap.css` |
| [Bulma](https://bulma.io/)                        | 1.0.4           | `authentik-bulma.css`     |
| [daisyUI](https://daisyui.com/)                   | 5.8.3           | `authentik-daisyui.css`   |
| [Oat](https://oat.ink/)                           | 1.1.1           | `authentik-oat.css`       |
| [Primer CSS](https://primer.style/) (GitHub)      | 22.3.5          | `authentik-primer.css`    |
| [Tabler](https://tabler.io/)                      | 1.8.8           | `authentik-tabler.css`    |

![The login page in all eight themes, light](docs/images/overview-light.png)

![The login page in all eight themes, dark](docs/images/overview-dark.png)

- **The library's own rules, not a likeness.** The build takes the stylesheet a library publishes and rewrites its
  selectors to authentik's elements: `.btn-primary` becomes authentik's main button, with every state it has. A test
  compares the result with the library in a browser, property by property.
- **The pages of a login**: password, second factors, passkeys, recovery codes, consent, prompts, messages, the four
  layouts. The page of applications and the user settings follow.
- **Light and dark**, as authentik decides: the system's preference or the brand's setting.
- **Readable**: the pages are checked with axe (WCAG 2.2 AA), contrast included, and fit a phone 360 px wide.
- **Nothing from other servers**: no font, picture or script is loaded.

## Use it

1. Take a file from the [releases](https://github.com/Uno-Takashi/authentik-themes/releases), or build it (below).
2. In authentik's admin interface: _System → Brands_, edit your brand, _Branding settings → Custom CSS_. Replace what is
   there with the content of the file, and save.
3. Reload the login page after half a minute. Each process of the server shows the brand it remembers once more before it
   takes the new one, so the first few reloads may still have the old look.

Logo and title stay the ones of the brand. [docs/configuration.md](docs/configuration.md) says how to change colours or
add a background picture; [docs/limits.md](docs/limits.md) what a stylesheet cannot do.

Works with authentik 2026.11. [docs/compatibility.md](docs/compatibility.md) lists what is tested.

**If a page cannot be used any more**, empty the field again in the admin interface. authentik also leaves custom CSS out
for a session that started with a recovery link (`ak create_recovery_key`).

## The themes

| Theme     | Light                                                | Dark                                               |
| --------- | ---------------------------------------------------- | -------------------------------------------------- |
| Basecoat  | ![Basecoat, light](docs/images/basecoat-light.png)   | ![Basecoat, dark](docs/images/basecoat-dark.png)   |
| Beer CSS  | ![Beer CSS, light](docs/images/beercss-light.png)    | ![Beer CSS, dark](docs/images/beercss-dark.png)    |
| Bootstrap | ![Bootstrap, light](docs/images/bootstrap-light.png) | ![Bootstrap, dark](docs/images/bootstrap-dark.png) |
| Bulma     | ![Bulma, light](docs/images/bulma-light.png)         | ![Bulma, dark](docs/images/bulma-dark.png)         |
| daisyUI   | ![daisyUI, light](docs/images/daisyui-light.png)     | ![daisyUI, dark](docs/images/daisyui-dark.png)     |
| Oat       | ![Oat, light](docs/images/oat-light.png)             | ![Oat, dark](docs/images/oat-dark.png)             |
| Primer    | ![Primer, light](docs/images/primer-light.png)       | ![Primer, dark](docs/images/primer-dark.png)       |
| Tabler    | ![Tabler, light](docs/images/tabler-light.png)       | ![Tabler, dark](docs/images/tabler-dark.png)       |

On a phone:

![The login page of all eight themes at phone width](docs/images/overview-phone.png)

## Build it

Needs Node.js 22.18 or later and pnpm; the browser tests also need Docker.

```bash
pnpm install
pnpm build             # dist/<theme>.css
pnpm check             # types, lint, format, unit tests, build
pnpm authentik:up      # an authentik with test pages and all themes: http://bootstrap.localhost:18200
pnpm test:e2e          # every page in every theme, in three browsers
pnpm authentik:down
```

[docs/development.md](docs/development.md) explains the build and how to add a library.

## Licence

[MIT](LICENSE). The stylesheets contain parts of the libraries, under their own licences:
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

This project is not affiliated with, endorsed by or supported by Authentik Security, GitHub or the projects behind the
libraries.

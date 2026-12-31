# Changing a theme

Add your own CSS at the end of the field, below the theme. No rebuild is needed.

## Colours

Set the library's own variables. This is the main colour in each theme:

| Theme    | Light scheme                                                                           |
| -------- | -------------------------------------------------------------------------------------- |
| Basecoat | `:root { --primary: #1447e6; --primary-foreground: #fff; }`                            |
| Beer CSS | `:root { --primary: #1447e6; --on-primary: #fff; }`                                    |
| Bulma    | `:root { --bulma-primary-h: 225deg; --bulma-primary-s: 84%; --bulma-primary-l: 49%; }` |
| daisyUI  | `:root { --color-primary: #1447e6; --color-primary-content: #fff; }`                   |
| Oat UI   | `:root { --primary: #1447e6; --primary-foreground: #fff; }`                            |
| Tabler   | `:root { --tblr-primary: #1447e6; }`                                                   |

Bootstrap and Primer keep the colours of a button on the button. Name it with authentik's classes:

```css
/* Bootstrap */
.pf-c-button.pf-m-primary {
    --bs-btn-bg: #1447e6 !important;
    --bs-btn-border-color: #1447e6 !important;
    --bs-btn-hover-bg: #0f36b0 !important;
}

/* Primer CSS */
.pf-c-button.pf-m-primary {
    background-color: #1447e6 !important;
}
```

The dark scheme has its own values. Set them with authentik's attribute:

```css
html[data-theme="dark"] {
    --primary: #8ec5ff;
    --primary-foreground: #101828;
}
```

Choose a main colour with a contrast of at least 4.5:1 to the text on it and, where links use it, to the card.

## Everything a library has no part for

The theme describes itself to authentik with a few variables of its own; they are the last word on the page around the card,
icons, borders of authentik's own parts and links.

| Variable                                                   | What it is                                               |
| ---------------------------------------------------------- | -------------------------------------------------------- |
| `--at-page`, `--at-surface`                                | The page, and the card on it                             |
| `--at-page-image`                                          | A picture behind the card; `none` at first               |
| `--at-text`, `--at-muted`, `--at-link`, `--at-border`      | Text, small print, links, lines                          |
| `--at-primary`, `--at-on-primary`                          | The mark of a chosen tab, icons; and text on that colour |
| `--at-info`, `--at-success`, `--at-warning`, `--at-danger` | Colours of states                                        |
| `--at-radius`, `--at-font`, `--at-font-size`               | Corners and letters                                      |

## A background picture

The themes have a plain page, as the libraries do, so the _Default flow background_ of the brand is not shown. To have a
picture:

```css
:root {
    --at-page-image: url("/static/dist/assets/images/flow_background.jpg");
}
```

## Light or dark only

That is a setting of authentik: _Attributes_ of the brand.

```yaml
settings:
    theme:
        base: light
```

## One brand, several looks

authentik chooses the brand by the host name. A second brand with another theme can use the same server.

import * as ak from "../../scripts/elements.mjs";
import { readPackage } from "../../scripts/library.mjs";

export default {
    title: "Bulma",
    package: "bulma",
    home: "https://bulma.io/",
    library: () => readPackage("bulma/css/bulma.css"),
    light: ["[data-theme=light]", ".theme-light"],
    dark: ["[data-theme=dark]", ".theme-dark"],
    map: {
        ".button": ak.button,
        ".is-primary": ak.primary,
        ".input": ak.input,
        ".textarea": ak.textarea,
        // Bulma draws a select in a box of its own; the element around the field takes its place.
        ".select": [".pf-c-form__group:has(> select)", "ak-form-element-horizontal:has(> select)"],
        ".control": [".pf-c-form__group:has(> select)", "ak-form-element-horizontal:has(> select)"],
        select: ak.select,
        ".label": ak.label,
        ".help": [ak.help, ak.error],
        ".checkbox": ak.check,
        ".notification": ak.alert,
        ".is-info": ak.info,
        ".is-success": ak.success,
        ".is-warning": ak.warning,
        ".is-danger": [ak.danger, ak.error, ak.dangerButton, ...ak.invalid],
        ".box": ak.card,
        ".title": ak.title,
        ".is-4": ak.title
    },
    // The gap between blocks is authentik's; the arrow and the size of the select's box have no element here.
    skip: /:not\(:last-child\)|\.select(:[^ ]*)?$|\.field|\.buttons|\.control\./,
    page: { light: 'data-theme="light"', dark: 'data-theme="dark" style="color-scheme: dark"' },
    samples: {
        button: '<button class="button is-primary">Log in</button>',
        secondary: '<button class="button">Use a key</button>',
        field: '<input class="input" type="text">',
        select: '<div class="select"><select><option>One</option></select></div>',
        label: '<label class="label">Email</label>',
        checkbox: '<label class="checkbox"><input type="checkbox"></label>',
        alert: '<div class="notification is-danger">Problem</div>',
        card: '<div class="box">Card</div>'
    },
    /** Said in theme.css, with the reason. */
    differences: { both: { select: ["background-image"] } }
};

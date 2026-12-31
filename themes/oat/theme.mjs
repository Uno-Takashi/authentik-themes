import * as ak from "../../scripts/elements.mjs";
import { readPackage } from "../../scripts/library.mjs";

export default {
    title: "Oat UI",
    package: "@knadh/oat",
    home: "https://oat.ink/",
    library: () => readPackage("@knadh/oat/oat.min.css"),
    // Oat has `light-dark()` in its variables; src/finish.css sets the scheme they ask for.
    map: {
        "*": ak.all,
        button: ak.button,
        ".outline": [ak.secondary, ak.source, ak.control],
        input: [ak.input, ...ak.checkInput],
        textarea: ak.textarea,
        select: ak.select,
        label: [ak.label, ".remember-me-switch"],
        '[role="alert"]': ak.alert,
        "[data-variant]": [ak.danger, ak.warning, ak.success],
        '[data-variant="danger"]': [ak.danger, ak.dangerButton],
        '[data-variant="warning"]': ak.warning,
        '[data-variant="success"]': ak.success,
        ".card": ak.card
    },
    skip: /file-selector-button[:.[]/,
    page: { light: 'style="color-scheme: light"', dark: 'style="color-scheme: dark"' },
    samples: {
        button: "<button>Log in</button>",
        secondary: '<button class="outline">Use a key</button>',
        field: '<input type="text">',
        select: "<select><option>One</option></select>",
        label: "<label>Email</label>",
        checkbox: '<label><input type="checkbox"></label>',
        alert: '<div role="alert" data-variant="danger">Problem</div>',
        card: '<div class="card">Card</div>'
    },
    /** Said in theme.css, with the reason. */
    differences: { both: { alert: ["color"] } }
};

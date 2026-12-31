import * as ak from "../../scripts/elements.mjs";
import { tailwind } from "../../scripts/library.mjs";

const classes = [
    ..."btn btn-primary btn-outline btn-error input input-error textarea textarea-error select select-error".split(
        " "
    ),
    ..."checkbox checkbox-primary radio radio-primary alert alert-info alert-success alert-warning alert-error".split(
        " "
    ),
    ..."card card-border bg-base-100 shadow-sm label".split(" ")
];

export default {
    title: "daisyUI",
    package: "daisyui",
    home: "https://daisyui.com/",
    library: () =>
        tailwind(
            '@import "tailwindcss" source(none); @plugin "daisyui" { themes: light --default, dark --prefersdark; logs: false; }',
            classes
        ),
    light: ["html", "[data-theme=light]", "[data-theme]"],
    dark: ["[data-theme=dark]"],
    map: {
        "*": ak.all,
        button: ak.button,
        input: [ak.input, ...ak.checkInput],
        textarea: ak.textarea,
        select: ak.select,
        ".btn": ak.button,
        ".btn-primary": ak.primary,
        ".btn-outline": [ak.secondary, ak.source, ak.control],
        ".btn-error": ak.dangerButton,
        ".input": ak.input,
        ".textarea": ak.textarea,
        ".select": ak.select,
        ".input-error": ak.invalid,
        ".checkbox": ak.checkInput.map(selector => `${selector}[type="checkbox"]`),
        ".checkbox-primary": ak.checkInput.map(selector => `${selector}[type="checkbox"]`),
        ".radio": '.pf-c-check__input[type="radio"]',
        ".radio-primary": '.pf-c-check__input[type="radio"]',
        ".alert": ak.alert,
        ".alert-info": ak.info,
        ".alert-success": ak.success,
        ".alert-warning": ak.warning,
        ".alert-error": ak.danger,
        ".card": ak.card,
        ".card-border": ak.card,
        ".bg-base-100": ak.card
    },
    page: { light: 'data-theme="light"', dark: 'data-theme="dark"' },
    samples: {
        button: '<button class="btn btn-primary">Log in</button>',
        secondary: '<button class="btn btn-outline">Use a key</button>',
        field: '<input class="input" type="text">',
        select: '<select class="select"><option>One</option></select>',
        checkbox: '<input class="checkbox checkbox-primary" type="checkbox">',
        alert: '<div class="alert alert-error">Problem</div>',
        card: '<div class="card card-border bg-base-100">Card</div>'
    },
    /** Said in theme.css, with the reason. */
    differences: { dark: { button: ["color"], checkbox: ["color"] } }
};

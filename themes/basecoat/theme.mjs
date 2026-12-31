import * as ak from "../../scripts/elements.mjs";
import { readPackage } from "../../scripts/library.mjs";

export default {
    title: "Basecoat",
    package: "basecoat-css",
    home: "https://basecoatui.com/",
    library: () => readPackage("basecoat-css/dist/basecoat.cdn.css"),
    light: ["html"],
    dark: [".dark"],
    map: {
        "*": ak.all,
        button: ak.button,
        input: [ak.input, ...ak.checkInput],
        textarea: ak.textarea,
        select: ak.select,
        ".btn": ak.button,
        "[data-variant]": [ak.secondary, ak.source, ak.control, ak.dangerButton],
        "[data-variant=primary]": ak.primary,
        "[data-variant=outline]": [ak.secondary, ak.source, ak.control],
        "[data-variant=destructive]": [ak.danger, ak.dangerButton],
        ".input": [ak.input, ...ak.checkInput],
        ".textarea": ak.textarea,
        ".select": ak.select,
        ".label": ak.label,
        ".alert": ak.alert,
        svg: ".pf-c-alert__icon",
        "[data-title]": ".pf-c-alert__title",
        section: ".pf-c-alert__description",
        ".card": ak.card
    },
    page: { light: "", dark: 'class="dark"' },
    samples: {
        button: '<button class="btn">Log in</button>',
        secondary: '<button class="btn" data-variant="outline">Use a key</button>',
        field: '<input class="input" type="text">',
        select: '<select class="select"><option>One</option></select>',
        label: '<label class="label">Email</label>',
        checkbox: '<input class="input" type="checkbox">',
        alert: '<div class="alert" data-variant="destructive" data-this><svg></svg><h2>Problem</h2></div>',
        card: '<div class="card">Card</div>'
    }
};

import * as ak from "../../scripts/elements.mjs";
import { readPackage } from "../../scripts/library.mjs";

export default {
    title: "Primer CSS",
    package: "@primer/css",
    home: "https://primer.style/",
    library: () => readPackage("@primer/css/dist/primer.css"),
    light: ['[data-color-mode="light"]', '[data-light-theme="light"]', '[data-light-theme*="light"]'],
    dark: ['[data-color-mode="dark"]', '[data-dark-theme="dark"]', '[data-dark-theme*="dark"]'],
    map: {
        ".btn": ak.button,
        ".btn-primary": ak.primary,
        ".btn-danger": ak.dangerButton,
        ".btn-block": ".pf-c-button.pf-m-block",
        ".form-control": [ak.input, ak.textarea],
        ".form-select": ak.select,
        ".input-block": ".pf-c-form-control",
        ".note": ak.help
    },
    skip: /auto/,
    page: {
        light: 'data-color-mode="light" data-light-theme="light" data-dark-theme="dark"',
        dark: 'data-color-mode="dark" data-light-theme="light" data-dark-theme="dark"'
    },
    samples: {
        button: '<button class="btn btn-primary" type="button">Log in</button>',
        secondary: '<button class="btn" type="button">Use a key</button>',
        field: '<input class="form-control input-block" type="text">',
        select: '<select class="form-select input-block"><option>One</option></select>',
        checkbox: '<input type="checkbox">'
    }
};

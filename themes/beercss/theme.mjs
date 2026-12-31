import * as ak from "../../scripts/elements.mjs";
import { embedFont, readPackage } from "../../scripts/library.mjs";

export default {
    title: "Beer CSS",
    package: "beercss",
    home: "https://www.beercss.com/",
    library: () => readPackage("beercss/dist/cdn/beer.css"),
    /** The marks of its checkboxes and radios; the full icon font has 460 kB. */
    fonts: () => embedFont("Material Symbols Subset", "beercss/dist/cdn/material-symbols-subset.woff2"),
    light: ["body", ".light"],
    dark: [".dark"],
    map: {
        "*": ak.all,
        button: ak.button,
        ".button": ak.button,
        ".field": ak.field,
        ".border": [ak.secondary, ak.source, ak.control, ...ak.field, ...ak.card],
        ".invalid": ".pf-c-form__group:has(> .pf-m-error)",
        input: [ak.input, ...ak.checkInput],
        textarea: ak.textarea,
        select: ak.select,
        ".checkbox": [".pf-c-check:has(> [type=checkbox])", ".remember-me-switch"],
        ".radio": ".pf-c-check:has(> [type=radio])",
        span: ak.checkLabel,
        article: [...ak.card, ak.alert],
        ".primary-container": ak.success,
        ".secondary-container": ak.info,
        ".tertiary-container": ak.warning,
        ".error-container": ak.danger
    },
    skip: /^body$|\[type="?(file|color|month|week)|type\^="?(date|time)/,
    page: { light: 'class="light"', dark: 'class="dark"' },
    samples: {
        button: "<button>Log in</button>",
        secondary: '<button class="border">Use a key</button>',
        field: '<div class="field border"><input type="text"></div>',
        select: '<div class="field border"><select><option>One</option></select></div>',
        alert: '<article class="error-container">Problem</article>',
        card: '<article class="border">Card</article>'
    },
    /** Said in theme.css, with the reason. */
    differences: { both: { select: ["background-image"] } }
};

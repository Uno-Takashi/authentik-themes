/**
 * The real thing, not a likeness: a component written the way the library's own documentation has it, on an empty page with
 * the library's own stylesheet, and the same component in authentik must come out with the same computed styles.
 */
import { join } from "node:path";
import { expect } from "@playwright/test";
import { cases, open } from "../pages.ts";
import { root, schemes, test, themes } from "./support.ts";

const properties = [
    "color",
    "background-color",
    "background-image",
    "border-top-width",
    "border-top-style",
    "border-top-color",
    "border-top-left-radius",
    "padding-top",
    "padding-left",
    "font-size",
    "font-weight",
    "line-height",
    "letter-spacing",
    "text-transform",
    "box-shadow",
    "height"
];

/** Where each component is found in authentik. Heights only where the content does not decide them. */
const places: Record<string, { page: string; target: string; without?: string[] }> = {
    button: { page: "login", target: ".pf-c-button.pf-m-primary" },
    secondary: { page: "login", target: "a.pf-c-button.pf-m-secondary" },
    field: { page: "fields", target: 'input[name="f_text"]' },
    select: { page: "fields", target: "select.pf-c-form-control" },
    label: { page: "fields", target: ".pf-c-form__label" },
    // There is no text in it.
    checkbox: {
        page: "fields",
        target: ".pf-c-check__input[type=checkbox]",
        without: ["font-size", "line-height"]
    },
    alert: { page: "fields", target: ".pf-c-alert.pf-m-danger", without: ["height"] },
    // authentik's parts of the card bring its space.
    card: { page: "login", target: ".pf-c-login__main", without: ["height", "padding-top", "padding-left"] }
};

function caseOf(name: string) {
    const found = cases.find(item => item.name === name);
    if (!found) throw new Error(`There is no page "${name}" in tests/pages.ts`);
    return found;
}

function placeOf(name: string) {
    const found = places[name];
    if (!found) throw new Error(`"${name}" has no place`);
    return found;
}

/** Runs in the page. */
const styles = (node: Element, list: string[]) => {
    const style = getComputedStyle(node);
    // Pictures are written with other escapes (scripts/build.mjs); heights end in fractions of a pixel.
    return Object.fromEntries(
        list.map(name => {
            const value = style.getPropertyValue(name);
            if (name === "height") return [name, Math.round(Number.parseFloat(value))];
            return [name, value.replace(/%(3C|3E|26)/g, decodeURIComponent)];
        })
    );
};

for (const theme of themes) {
    const { default: definition } = await import(join(root, "themes", theme, "theme.mjs"));

    for (const scheme of schemes) {
        for (const pageName of ["login", "fields"]) {
            test(`${theme} ${scheme} ${pageName}`, async ({ browser }) => {
                const context = await browser.newContext({ colorScheme: scheme, reducedMotion: "reduce" });
                const names = Object.keys(definition.samples).filter(name => places[name]?.page === pageName);
                const model = await context.newPage();
                const attributes = definition.page?.[scheme] ?? "";
                await model.setContent(
                    `<!doctype html><html lang="en" ${attributes}><style>${await definition.library()}</style>` +
                        `<body ${attributes}>${names.map(name => `<div data-sample="${name}">${definition.samples[name]}</div>`).join("")}`
                );

                const page = await context.newPage();
                await open(page, theme, caseOf(pageName));
                await page.mouse.move(0, 0);

                for (const name of names) {
                    const { target, without = [] } = placeOf(name);
                    const except = new Set([
                        ...without,
                        ...(definition.differences?.[scheme]?.[name] ?? []),
                        ...(definition.differences?.both?.[name] ?? [])
                    ]);
                    const wanted = properties.filter(property => !except.has(property));
                    // The innermost element of the sample, unless one is marked.
                    const sample = model
                        .locator(`[data-sample="${name}"]`)
                        .locator("[data-this], :not(:has(*)):not(option), select")
                        .first();
                    expect
                        .soft(await page.locator(target).first().evaluate(styles, wanted), name)
                        .toEqual(await sample.evaluate(styles, wanted));
                }
                await context.close();
            });
        }
    }
}

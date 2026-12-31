/** The examples of docs/configuration.md do what they say. They are tried on the brand without a theme. */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, type Page, test } from "@playwright/test";
import { cases, open, port } from "../pages.ts";
import { root, schemes, themes } from "./support.ts";

const guide = readFileSync(join(root, "docs/configuration.md"), "utf8");
const api = `http://127.0.0.1:${port}/api/v3/core/brands/`;
const headers = { authorization: "Bearer test-only-token", "content-type": "application/json" };

/** The example for a theme: a row of the table, or a block that starts with the theme's name. */
function exampleFor(title: string): string {
    const row = new RegExp(`^\\| ${title} +\\| \`(.+)\``, "m").exec(guide)?.[1];
    const block = new RegExp(`/\\* ${title} \\*/\\n([^/\`]+)`).exec(guide)?.[1];
    const found = row ?? block;
    if (found === undefined) throw new Error(`docs/configuration.md has no example for ${title}`);
    return found;
}

async function dress(css: string): Promise<void> {
    const found = await (await fetch(`${api}?domain=plain.localhost:${port}`, { headers })).json();
    const answer = await fetch(`${api}${found.results[0].brand_uuid}/`, {
        method: "PATCH",
        headers,
        body: JSON.stringify({ branding_custom_css: css })
    });
    if (!answer.ok) throw new Error(await answer.text());
    // authentik remembers a brand for a second here.
    await new Promise(resolve => setTimeout(resolve, 1500));
}

// One brand, one theme at a time.
test.describe.configure({ mode: "serial" });
test.afterAll(() => dress(""));

const login = cases.find(item => item.name === "login");

async function expectMainColour(page: Page): Promise<void> {
    const button = page.locator("ak-stage-identification button[type=submit]").first();
    // #1447e6; Bulma's is made of whole numbers and a hair beside it.
    const [red = 0, green = 0, blue = 0] = await button.evaluate(node => {
        const canvas = new OffscreenCanvas(1, 1).getContext("2d", { willReadFrequently: true });
        if (!canvas) throw new Error("No canvas");
        canvas.fillStyle = getComputedStyle(node).backgroundColor;
        canvas.fillRect(0, 0, 1, 1);
        return [...canvas.getImageData(0, 0, 1, 1).data];
    });
    expect(Math.abs(red - 0x14) + Math.abs(green - 0x47) + Math.abs(blue - 0xe6)).toBeLessThan(16);
}

for (const [theme, scheme] of themes.flatMap(name => schemes.map(kind => [name, kind] as const))) {
    test(`${theme} ${scheme}: main colour and background picture`, async ({ page }) => {
        if (!login) throw new Error("There is no login page in tests/pages.ts");
        const { default: definition } = await import(`../../themes/${theme}/theme.mjs`);
        const css = readFileSync(join(root, "dist", `${theme}.css`), "utf8");
        const picture = /```css\n(:root \{\n +--at-page-image[^`]+)```/.exec(guide)?.[1] ?? "";
        await dress(`${css}\n${exampleFor(definition.title)}\n${picture}`);
        await page.emulateMedia({ colorScheme: scheme });
        await open(page, "plain", login);

        // The table is for the light scheme; the picture is for both.
        if (scheme === "light") await expectMainColour(page);

        const pictures = await page.evaluate(() => {
            const all: string[] = [];
            const walk = (node: Document | ShadowRoot): void => {
                for (const element of node.querySelectorAll("*")) {
                    for (const part of [undefined, "::before"]) {
                        all.push(getComputedStyle(element, part).backgroundImage);
                    }
                    if (element.shadowRoot) walk(element.shadowRoot);
                }
            };
            walk(document);
            return all.filter(image => image.includes("flow_background"));
        });
        expect(pictures.length).toBeGreaterThan(0);
    });
}

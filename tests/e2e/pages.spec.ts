/** Every page in every theme: it draws, everybody can read it, and nothing sticks out on a phone. */
import { AxeBuilder } from "@axe-core/playwright";
import { expect } from "@playwright/test";
import { cases, open } from "../pages.ts";
import { contrastOf } from "./contrast.ts";
import { schemes, test, themes } from "./support.ts";

/** What authentik's own markup gets wrong, without any theme too; a stylesheet cannot repair it. See docs/limits.md. */
const markup = [
    "aria-allowed-attr",
    "aria-progressbar-name",
    "aria-prohibited-attr",
    "aria-required-children",
    "aria-required-parent",
    "aria-tooltip-name",
    "aria-valid-attr-value",
    "label",
    "label-content-name-mismatch",
    "listitem",
    "select-name"
];

for (const theme of themes) {
    for (const scheme of schemes) {
        test.describe(`${theme} ${scheme}`, () => {
            for (const item of cases) {
                test(item.name, async ({ browser, session }) => {
                    const context = await browser.newContext({
                        colorScheme: scheme,
                        reducedMotion: "reduce",
                        viewport: { width: 1280, height: 900 },
                        ...(item.as ? { storageState: await session(theme) } : {})
                    });
                    const page = await context.newPage();
                    await open(page, theme, item);
                    await page.waitForTimeout(300);

                    const { violations } = await new AxeBuilder({ page })
                        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
                        .disableRules(markup)
                        .analyze();
                    const found = violations.flatMap(({ id, nodes }) =>
                        nodes.map(node => `${id}: ${node.target.join(" ")} ${node.any[0]?.message ?? ""}`)
                    );
                    expect.soft(found).toEqual([]);

                    for (const button of await page.locator(".pf-c-button.pf-m-primary:enabled").all()) {
                        const name = `contrast of "${(await button.textContent())?.trim()}"`;
                        expect.soft(await button.evaluate(contrastOf), name).toBeGreaterThanOrEqual(4.5);
                    }

                    await page.setViewportSize({ width: 360, height: 740 });
                    const wide = await page.evaluate(
                        () => document.documentElement.scrollWidth - window.innerWidth
                    );
                    expect.soft(wide, "wider than a phone").toBeLessThanOrEqual(0);
                    await context.close();
                });
            }
        });
    }
}

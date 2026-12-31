/** The admin interface gets the same CSS. It is not a page of a theme, but its buttons have to stay usable. */
import { expect } from "@playwright/test";
import { originOf, signIn } from "../pages.ts";
import { contrastOf } from "./contrast.ts";
import { schemes, test, themes } from "./support.ts";

for (const theme of themes) {
    for (const scheme of schemes) {
        test(`${theme} ${scheme}: buttons of the admin interface`, async ({ browser }) => {
            const context = await browser.newContext({ colorScheme: scheme, reducedMotion: "reduce" });
            const page = await context.newPage();
            await signIn(page, theme, "akadmin");

            // "New Application" with its arrow: a part of authentik no library has.
            await page.goto(`${originOf(theme)}/if/admin/#/core/applications`);
            const parts = page.locator(".pf-c-dropdown__toggle.pf-m-primary .pf-c-dropdown__toggle-button");
            await expect(parts).toHaveCount(2);
            for (const part of await parts.all()) {
                expect.soft(await part.evaluate(contrastOf)).toBeGreaterThanOrEqual(4.5);
                await part.hover();
                expect.soft(await part.evaluate(contrastOf), "under the pointer").toBeGreaterThanOrEqual(4.5);
            }

            await page.goto(`${originOf(theme)}/if/admin/#/identity/users`);
            const inTable = page.locator("td .pf-c-button", { hasText: "Impersonate" }).first();
            await inTable.waitFor();
            const lines = await inTable.evaluate(node => {
                const words = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
                const range = document.createRange();
                while (words.nextNode()) {
                    if (words.currentNode.textContent?.trim()) range.selectNode(words.currentNode);
                }
                return range.getClientRects().length;
            });
            expect(lines, "lines of a button in a table").toBe(1);
            await context.close();
        });
    }
}

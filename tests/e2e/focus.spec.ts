/** Whoever uses the keyboard sees where they are: every control looks different while it has the focus. */
import { expect } from "@playwright/test";
import { cases, open } from "../pages.ts";
import { schemes, test, themes } from "./support.ts";

/**
 * Runs in the page after each step: how the element with the focus looks now, and how the one before it looks without. The
 * focus is never taken away by hand, or a date would start again at its first part.
 */
function step(): { name: string; isSeen: boolean } | undefined {
    const memory = globalThis as { last?: { control: HTMLElement; looks: string } | undefined };

    // oxlint-disable-next-line unicorn/consistent-function-scoping -- only this function is sent to the page
    const looksOf = (control: HTMLElement) => {
        // The box around a field can show it too, and so can a pseudo-element.
        const around = control.closest(".pf-c-input-group, .pf-c-form__group");
        return [control, ...(around ? [around] : [])]
            .flatMap(element => ["", "::before", "::after"].map(part => ({ element, part })))
            .map(({ element, part }) => {
                for (const animation of element.getAnimations({ subtree: true })) animation.finish();
                const style = getComputedStyle(element, part);
                const outline =
                    style.outlineStyle === "none" ? "" : `${style.outlineWidth} ${style.outlineColor}`;
                return [
                    outline,
                    style.boxShadow,
                    style.borderColor,
                    style.borderWidth,
                    style.backgroundColor,
                    style.opacity
                ].join();
            })
            .join();
    };

    let node = document.activeElement;
    while (node?.shadowRoot?.activeElement) node = node.shadowRoot.activeElement;
    const control = node instanceof HTMLElement && node !== document.body ? node : undefined;
    const { last } = memory;
    if (last && last.control === control) return undefined;

    memory.last = control && { control, looks: looksOf(control) };
    if (!last) return undefined;
    const words = last.control.getAttribute("name") ?? last.control.textContent.trim();
    return { name: `${last.control.localName} ${words}`, isSeen: looksOf(last.control) !== last.looks };
}

const fields = cases.find(item => item.name === "fields");

for (const theme of themes) {
    for (const scheme of schemes) {
        test(`${theme} ${scheme}: focus`, async ({ browser }) => {
            if (!fields) throw new Error('There is no page "fields" in tests/pages.ts');
            const context = await browser.newContext({ colorScheme: scheme, reducedMotion: "reduce" });
            const page = await context.newPage();
            await open(page, theme, fields);

            const found = new Map<string, boolean>();
            for (let count = 0; count < 40; count++) {
                await page.keyboard.press("Tab");
                const result = await page.evaluate(step);
                if (result) found.set(result.name, result.isSeen);
            }

            expect([...found].filter(([, isSeen]) => !isSeen).map(([name]) => name)).toEqual([]);
            // The language menu, the button, and the fields between them.
            const names = [...found.keys()].join(", ");
            for (const name of ["select locale", "input f_text", "button continue"]) {
                expect(names).toContain(name);
            }
            await context.close();
        });
    }
}

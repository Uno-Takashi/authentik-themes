import { readdirSync } from "node:fs";
import { join } from "node:path";
import { test as base, type BrowserContextOptions } from "@playwright/test";
import { signIn } from "../pages.ts";

export const root = join(import.meta.dirname, "../..");
/** THEMES=bootstrap,oat runs the tests for those only. */
export const themes = process.env["THEMES"]?.split(",") ?? readdirSync(join(root, "themes")).toSorted();
export const schemes = ["light", "dark"] as const;

type State = NonNullable<BrowserContextOptions["storageState"]>;

/** `session(theme)` is a browser state in which alice is signed in; each worker signs in once for a theme. */
export const test = base.extend<object, { session: (theme: string) => Promise<State> }>({
    session: [
        async ({ browser }, use) => {
            const known = new Map<string, State>();
            await use(async theme => {
                let state = known.get(theme);
                if (state === undefined) {
                    const context = await browser.newContext();
                    await signIn(await context.newPage(), theme, "alice");
                    state = await context.storageState();
                    await context.close();
                    known.set(theme, state);
                }
                return state;
            });
        },
        { scope: "worker" }
    ]
});

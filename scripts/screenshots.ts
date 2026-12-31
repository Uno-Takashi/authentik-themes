/**
 * Pictures of every page in every theme, for looking through them at once.
 *
 *     node scripts/screenshots.ts [theme,theme] [--scheme=light,dark] [--width=1280,390] [--page=login,fields]
 *
 * They go to artifacts/<theme>/<page>-<scheme>-<width>.png. Needs the test authentik with the themes in it.
 */
import { mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "@playwright/test";
import { cases, open, signIn } from "../tests/pages.ts";

const root = join(import.meta.dirname, "..");
const words = process.argv.slice(2);
const list = (name: string, otherwise: string) =>
    (words.find(word => word.startsWith(`--${name}=`))?.split("=")[1] ?? otherwise)
        .split(",")
        .filter(Boolean);

const themes = words.find(word => !word.startsWith("--"))?.split(",") ?? readdirSync(join(root, "themes"));
const wanted = list("page", "");
const jobs = themes.flatMap(theme =>
    list("scheme", "light,dark").flatMap(scheme =>
        list("width", "1280").map(width => ({
            theme,
            scheme: scheme as "light" | "dark",
            width: Number(width)
        }))
    )
);

const browser = await chromium.launch();
const problems: string[] = [];

async function take({ theme, scheme, width }: (typeof jobs)[number]): Promise<void> {
    const out = join(root, "artifacts", theme);
    mkdirSync(out, { recursive: true });
    const items = cases.filter(item => wanted.length === 0 || wanted.includes(item.name));
    const options = { colorScheme: scheme, viewport: { width, height: 900 }, locale: "en-US" };
    const known = await browser.newContext(options);

    if (items.some(item => item.as)) {
        const page = await known.newPage();
        await signIn(page, theme, "alice");
        await page.close();
    }

    await Promise.all(
        items.map(async item => {
            const context = item.as ? known : await browser.newContext(options);
            const page = await context.newPage();
            page.setDefaultTimeout(20_000);
            try {
                await open(page, theme, item);
                // The page scrolls inside of authentik's own box, so a full-page picture has to be asked for this way.
                const height = await page.evaluate(() =>
                    Math.max(...[...document.querySelectorAll("*")].map(node => node.scrollHeight))
                );
                if (height > 900) await page.setViewportSize({ width, height });
                await page.waitForTimeout(400);
            } catch (error) {
                problems.push(`${theme} ${item.name} ${scheme}: ${String(error).split("\n")[0]}`);
            }
            await page.screenshot({ path: join(out, `${item.name}-${scheme}-${width}.png`), fullPage: true });
            await page.close();
            if (!item.as) await context.close();
        })
    );
    await known.close();
}

// Two at a time: each opens some twenty pages at once.
const queue = [...jobs];
await Promise.all(
    [1, 2].map(async () => {
        for (let job = queue.shift(); job; job = queue.shift()) await take(job);
    })
);
await browser.close();
process.stdout.write(`${jobs.length} sets of pictures in artifacts/\n`);
if (problems.length > 0) {
    // scripts/pictures.ts stops here, so that no half-drawn page gets into the README.
    process.stderr.write(`${problems.join("\n")}\n`);
    process.exitCode = 1;
}

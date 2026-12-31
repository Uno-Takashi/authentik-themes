/** Makes the pictures of the README from the login page: node scripts/pictures.ts */
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "@playwright/test";

const root = join(import.meta.dirname, "..");
const images = join(root, "docs/images");
const themes = readdirSync(join(root, "themes")).toSorted();
const taken = (theme: string, view: string) => join(root, "artifacts", theme, `login-${view}.png`);
const script = join(root, "scripts/screenshots.ts");

execFileSync(process.execPath, [script, "--page=login", "--scheme=light,dark", "--width=1280"], {
    stdio: "inherit"
});
execFileSync(process.execPath, [script, "--page=login", "--scheme=light", "--width=390"], {
    stdio: "inherit"
});

mkdirSync(images, { recursive: true });
for (const theme of themes) {
    for (const scheme of ["light", "dark"]) {
        copyFileSync(taken(theme, `${scheme}-1280`), join(images, `${theme}-${scheme}.png`));
    }
}

const titles = await Promise.all(
    themes.map(async theme => (await import(`../themes/${theme}/theme.mjs`)).default.title as string)
);
const browser = await chromium.launch();
for (const [name, view, height] of [
    ["light", "light-1280", 330],
    ["dark", "dark-1280", 330],
    ["phone", "light-390", 700]
] as const) {
    const width = 460;
    const page = await browser.newPage({ viewport: { width: 4 * (width + 16) + 16, height: 600 } });
    const cells = themes.map((theme, index) => {
        const data = readFileSync(taken(theme, view)).toString("base64");
        return `<figure><figcaption>${titles[index]}</figcaption><div><img src="data:image/png;base64,${data}"></div></figure>`;
    });
    await page.setContent(
        `<style>body{margin:16px;display:grid;gap:16px;grid-template-columns:repeat(4,${width}px);background:#fff;font:600 18px sans-serif}` +
            `figure{margin:0}div{margin-top:6px;border:1px solid #d0d0d0;height:${height}px;overflow:hidden}img{width:100%;display:block}</style>${cells.join("")}`
    );
    await page.screenshot({ path: join(images, `overview-${name}.png`), fullPage: true });
    await page.close();
}
await browser.close();

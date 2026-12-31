/** Puts built themes into the brands of the test authentik: node scripts/push.mjs [theme ...] */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { settle } from "./settle.mjs";

const root = join(import.meta.dirname, "..");
const port = Number(process.env.E2E_PORT ?? 18200);
const api = `http://127.0.0.1:${port}/api/v3`;
const headers = { authorization: "Bearer test-only-token", "content-type": "application/json" };
const names = process.argv.length > 2 ? process.argv.slice(2) : readdirSync(join(root, "themes"));

for (const name of names) {
    const file = join(root, "dist", `${name}.css`);
    if (!existsSync(file)) throw new Error(`${file} is missing: run "pnpm build" first.`);
    const found = await (
        await fetch(`${api}/core/brands/?domain=${name}.localhost:${port}`, { headers })
    ).json();
    const [brand] = found.results;
    if (!brand) throw new Error(`The test authentik has no brand for ${name}.`);
    const answer = await fetch(`${api}/core/brands/${brand.brand_uuid}/`, {
        method: "PATCH",
        headers,
        body: JSON.stringify({ branding_custom_css: readFileSync(file, "utf8") })
    });
    if (!answer.ok) throw new Error(`${name}: ${answer.status} ${await answer.text()}`);
    process.stdout.write(`${name}: http://${name}.localhost:${port}\n`);
}

for (const name of names) {
    await settle(port, name, readFileSync(join(root, "dist", `${name}.css`), "utf8"));
}

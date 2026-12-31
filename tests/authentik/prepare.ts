/** Gives bob two second factors, by the pages everybody uses for it: node tests/authentik/prepare.ts */
import { createHmac } from "node:crypto";
import { chromium } from "@playwright/test";
import { originOf, port, signIn } from "../pages.ts";

const api = `http://127.0.0.1:${port}/api/v3`;
const headers = { authorization: "Bearer test-only-token" };
const get = async <T>(path: string): Promise<T> => (await fetch(api + path, { headers })).json();

function totp(secret: string): string {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
    const bits = [...secret].map(letter => alphabet.indexOf(letter).toString(2).padStart(5, "0")).join("");
    const key = Buffer.from((bits.match(/.{8}/g) ?? []).map(byte => Number.parseInt(byte, 2)));
    const time = Buffer.alloc(8);
    time.writeBigUInt64BE(BigInt(Math.floor(Date.now() / 30_000)));
    const hash = createHmac("sha1", key).update(time).digest();
    const start = (hash.at(-1) ?? 0) & 15;
    return String((hash.readUInt32BE(start) & 0x7fffffff) % 1_000_000).padStart(6, "0");
}

const [bob] = (await get<{ results: { pk: number }[] }>("/core/users/?username=bob")).results;
if (!bob) throw new Error("The test authentik has no bob.");
const devices = await get<unknown[]>(`/authenticators/admin/all/?user=${bob.pk}`);

if (devices.length < 2) {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    page.setDefaultTimeout(20_000);
    await signIn(page, "plain", "bob");

    // The app first: a new device is asked for at once when the codes exist.
    const answer = page.waitForResponse(
        response => response.url().includes("/flows/executor/t-totp/") && response.status() === 200
    );
    await page.goto(`${originOf("plain")}/if/flow/t-totp/`);
    const { config_url: address } = (await (await answer).json()) as { config_url: string };
    await page
        .locator('input[name="code"]')
        .last()
        .fill(totp(new URL(address).searchParams.get("secret") ?? ""));
    await page.locator("ak-stage-authenticator-totp button[type=submit]").click();
    await page.waitForURL(/\/if\/user\//);

    await page.goto(`${originOf("plain")}/if/flow/t-static/`);
    await page.locator("ak-stage-authenticator-static button[type=submit]").click();
    await page.waitForURL(/\/if\/user\//);
    await browser.close();
}
process.stdout.write("bob has two second factors\n");

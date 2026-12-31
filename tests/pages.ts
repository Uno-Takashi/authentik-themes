/** The pages a theme draws, and how to reach each of them in the test authentik (tests/authentik). */
import type { Page } from "@playwright/test";

export const port = Number(process.env["E2E_PORT"] ?? 18200);
export const originOf = (theme: string) => `http://${theme}.localhost:${port}`;

export const people = {
    alice: { name: "alice", password: "test-only-alice" },
    /** Has a second factor: set up in tests/authentik/prepare.ts. */
    bob: { name: "bob", password: "test-only-bob" },
    /** The administrator authentik makes itself, tests/authentik/compose.yml. */
    akadmin: { name: "akadmin", password: "test-only-admin" }
} as const;

export type PageCase = {
    name: string;
    path: string;
    /** Needs somebody to be signed in. */
    as?: "alice";
    /** Something that is there once the page is drawn. */
    ready: string;
    /** What has to be done to see it. */
    act?: (page: Page) => Promise<void>;
    /** In the README and the overview of a theme. */
    isShown?: boolean;
};

const flow = (slug: string) => `/if/flow/${slug}/`;
const next = (page: Page) => page.locator('button[type="submit"]').first().click();

async function identify(page: Page, name: string): Promise<void> {
    await page.locator('input[name="uidField"]').fill(name);
    await next(page);
    await page.locator('ak-stage-password input[name="password"]').waitFor();
}

export const cases: PageCase[] = [
    { name: "login", path: flow("t-login"), ready: "fieldset[name=login-sources] button", isShown: true },
    {
        name: "login-error",
        path: flow("t-login"),
        ready: 'input[name="uidField"]',
        isShown: true,
        act: async page => {
            await page.locator('input[name="uidField"]').fill("alice");
            await page.locator('input[name="password"]').last().fill("wrong");
            await next(page);
            await page.locator(".pf-m-error, .pf-c-alert").first().waitFor();
        }
    },
    { name: "identify", path: flow("t-steps"), ready: 'input[name="uidField"]' },
    {
        name: "password",
        path: flow("t-steps"),
        ready: 'input[name="uidField"]',
        act: page => identify(page, "alice")
    },
    {
        name: "stay",
        path: flow("t-steps"),
        ready: 'input[name="uidField"]',
        act: async page => {
            await identify(page, "alice");
            await page.locator('ak-stage-password input[name="password"]').fill(people.alice.password);
            await next(page);
            await page.locator("ak-stage-user-login button").first().waitFor();
        }
    },
    {
        name: "second-factor",
        path: flow("t-steps"),
        ready: 'input[name="uidField"]',
        act: async page => {
            await identify(page, "bob");
            await page.locator('ak-stage-password input[name="password"]').fill(people.bob.password);
            await next(page);
            await page.locator("ak-stage-authenticator-validate button").first().waitFor();
        }
    },
    { name: "fields", path: flow("t-fields"), ready: "ak-stage-prompt button[type=submit]", isShown: true },
    { name: "recovery", path: flow("t-recovery"), ready: 'input[name="uidField"]' },
    { name: "confirm", path: flow("t-dummy"), ready: "ak-stage-dummy button" },
    { name: "denied", path: flow("t-deny"), ready: "ak-stage-access-denied" },
    {
        name: "totp",
        path: flow("t-totp"),
        as: "alice",
        ready: "ak-stage-authenticator-totp button[type=submit]"
    },
    {
        name: "recovery-codes",
        path: flow("t-static"),
        as: "alice",
        ready: "ak-stage-authenticator-static li"
    },
    {
        name: "security-key",
        path: flow("t-webauthn"),
        as: "alice",
        ready: "ak-stage-authenticator-webauthn .pf-c-form"
    },
    {
        name: "consent",
        path: "/application/o/authorize/?response_type=code&client_id=t-shop&scope=openid+email+profile&redirect_uri=http%3A%2F%2Flocalhost%2Fcallback&code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM&code_challenge_method=S256",
        as: "alice",
        ready: "ak-stage-consent button",
        isShown: true
    },
    {
        name: "content-left",
        path: flow("t-login-content-left"),
        ready: "fieldset[name=login-sources] button"
    },
    {
        name: "content-right",
        path: flow("t-login-content-right"),
        ready: "fieldset[name=login-sources] button"
    },
    {
        name: "sidebar-left",
        path: flow("t-login-sidebar-left"),
        ready: "fieldset[name=login-sources] button"
    },
    {
        name: "sidebar-right",
        path: flow("t-login-sidebar-right"),
        ready: "fieldset[name=login-sources] button"
    },
    {
        name: "library",
        path: "/if/user/#/library",
        as: "alice",
        ready: "[part=app-list] [part=card-wrapper], .app-row",
        isShown: true
    },
    { name: "settings", path: "/if/user/#/settings", as: "alice", ready: "ak-user-settings ak-tabs" }
];

/** Signs in on the pages of authentik and leaves the browser's cookies behind. */
export async function signIn(page: Page, theme: string, name: keyof typeof people): Promise<void> {
    await page.goto(originOf(theme) + flow("t-steps"));
    await identify(page, name);
    await page.locator('ak-stage-password input[name="password"]').fill(people[name].password);
    await next(page);
    await page.locator("ak-stage-user-login button").first().click();
    await page.waitForURL(/\/if\/(user|admin)\//);
}

export async function open(page: Page, theme: string, item: PageCase): Promise<void> {
    await page.goto(originOf(theme) + item.path);
    await page.locator(item.ready).first().waitFor();
    await item.act?.(page);
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
}

import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
    testDir: "tests/e2e",
    outputDir: "artifacts/tests",
    fullyParallel: true,
    forbidOnly: Boolean(process.env["CI"]),
    retries: process.env["CI"] ? 1 : 0,
    // One authentik answers all of them. With more at once Firefox now and then never ends loading a page, theme or not.
    workers: process.env["CI"] ? 2 : 4,
    timeout: 45_000,
    reporter: process.env["CI"] ? [["github"], ["list"]] : [["dot"]],
    use: { locale: "en-US", trace: "retain-on-failure" },
    projects: [
        { name: "chromium", use: { ...devices["Desktop Chrome"] } },
        {
            name: "firefox",
            use: { ...devices["Desktop Firefox"] },
            testMatch: "pages.spec.ts",
            grep: /light/
        },
        { name: "webkit", use: { ...devices["Desktop Safari"] }, testMatch: "pages.spec.ts", grep: /light/ }
    ]
});

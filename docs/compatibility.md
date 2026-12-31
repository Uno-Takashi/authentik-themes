# Compatibility

Only what a test runs against is listed as supported.

## authentik

| Version | Tested                                                                               |
| ------- | ------------------------------------------------------------------------------------ |
| 2026.11 | 2026.11.1, all pages below, in Chromium (light and dark), Firefox and WebKit (light) |

The themes hold on to class names and parts of authentik's pages. authentik does not promise to keep them, so a new version
can need a new version of the theme. To try one: `AUTHENTIK_TAG=<version> pnpm authentik:up && pnpm test:e2e`.

## Pages

Every theme is tested on: login with and without a password field, a wrong password, password, "stay signed in", the choice
of a second factor, all kinds of prompts with messages, recovery, confirmation, access denied, setting up an app, recovery
codes and a security key, consent, the layouts "content left/right" and "sidebar left/right", the page of applications, and
the user settings.

Not tested: Captcha, Duo, SMS and e-mail codes, device login, Plex and Telegram sources, sign-out pages, right-to-left
languages. They are built from the same parts.

## Browsers

Chromium, Firefox and WebKit in the version of Playwright in `package.json`. The stylesheets use `:has()`, `color-mix()` and
`:where()`: Chrome 111, Safari 16.4 and Firefox 121 or later. Real Safari and real phones were not tried.

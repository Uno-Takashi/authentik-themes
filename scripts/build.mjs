/**
 * Builds the themes: node scripts/build.mjs [theme ...]
 *
 * dist/<theme>.css is what goes into "Custom CSS" of a brand. In this order: the blank sheet (src/), the rules
 * of the library on authentik's elements, and what is added by hand (src/finish.css, themes/<name>/theme.css).
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { transform } from "lightningcss";
import { parse } from "postcss";
import { graft, own, prune } from "./graft.mjs";
import { root, versionOf } from "./library.mjs";

const { version } = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const read = path => readFileSync(join(root, path), "utf8");

/**
 * authentik writes the CSS into the page with `<`, `>` and `&` as `\\u003C` and so on, which CSS does not understand. A
 * selector that is lost there does no harm: it is for the inside of a component, which gets the CSS unchanged. Pictures in
 * the variables of `:root` and `@property` count for the whole page, so they are written without these characters.
 */
export function escapeForPage(css) {
    return css
        .replace(/url\("data:(?:[^"\\]|\\.)*"\)/g, url =>
            url.replaceAll("<", "%3C").replaceAll(">", "%3E").replaceAll("&", "%26")
        )
        .replace(/syntax:\s*"[^"]*"/g, syntax => syntax.replaceAll("<", "\\3C ").replaceAll(">", "\\3E "));
}

/** authentik has the shadow of the card with `!important`; the library's needs the same to be seen. */
function insistOnShadow(css) {
    const sheet = parse(css);
    sheet.walkDecls("box-shadow", declaration => {
        if (declaration.parent.selector?.includes(".pf-c-login__main")) declaration.important = true;
    });
    return sheet.toString();
}

export async function build(name) {
    const { default: theme } = await import(`../themes/${name}/theme.mjs`);
    const { css, unused } = graft(await theme.library(), theme);
    if (unused.length > 0) throw new Error(`${name}: the library has no rule for ${unused.join(", ")}`);

    const parts = [
        own(read("src/tokens.css")),
        own(read("src/base.css"), { weightless: true }),
        insistOnShadow(css),
        own(read("src/finish.css")),
        own(read(`themes/${name}/theme.css`)),
        theme.fonts?.() ?? ""
    ];
    const source = prune(parts.join("\n"));
    let text;
    try {
        text = transform({
            filename: `${name}.css`,
            code: Buffer.from(source),
            minify: true
        }).code.toString();
    } catch (error) {
        const line = source.split("\n")[(error.loc?.line ?? 1) - 1] ?? "";
        const at = error.loc?.column ?? 0;
        throw new Error(`${name}: ${error.message} at: ${line.slice(Math.max(0, at - 80), at + 40)}`, {
            cause: error
        });
    }

    text = escapeForPage(text);

    // The field takes one stylesheet and no other file.
    const outside = text.match(/url\((?!["']?(data:|#|%23))[^)]*\)|@import[^;]*/);
    if (outside) throw new Error(`${name}: the stylesheet asks for another file: ${outside[0]}`);

    return `/*! authentik-themes ${version} | ${theme.title} ${versionOf(theme.package)}; licences: THIRD_PARTY_NOTICES.md | https://github.com/Uno-Takashi/authentik-themes */\n${text}\n`;
}

export const themes = () => readdirSync(join(root, "themes")).toSorted();

if (process.argv[1] === import.meta.filename) {
    mkdirSync(join(root, "dist"), { recursive: true });
    const results = await Promise.allSettled(
        (process.argv.length > 2 ? process.argv.slice(2) : themes()).map(async name => {
            const css = await build(name);
            writeFileSync(join(root, "dist", `${name}.css`), css);
            process.stdout.write(`dist/${name}.css ${(css.length / 1024).toFixed(1)} kB\n`);
        })
    );
    for (const { reason } of results) {
        if (reason === undefined) continue;
        process.stderr.write(`${reason.message}\n`);
        process.exitCode = 1;
    }
}

import { describe, expect, it } from "vitest";
import { graft, own, prune } from "../../scripts/graft.mjs";
import { escapeForPage } from "../../scripts/build.mjs";

const flat = (css: string) => css.replace(/\s+/g, " ").trim();
const map = {
    ".btn": ".pf-c-button",
    ".btn-primary": ".pf-c-button.pf-m-primary",
    ".field": [".pf-c-form-control", "textarea"],
    button: ".pf-c-button"
};
const run = (css: string, options = {}) => flat(graft(css, { map, ...options }).css);

describe("graft", () => {
    it("moves a rule to authentik's element and leaves its declarations alone", () => {
        expect(run(".btn { padding: 1px 2px }")).toBe(":not(#_).pf-c-button { padding: 1px 2px; }");
    });

    it("keeps states, pseudo-elements and combinators", () => {
        expect(run(".btn:hover:not(:disabled)::before { color: red }")).toContain(
            ":not(#_).pf-c-button:hover:not(:disabled):before"
        );
        expect(run(".btn > .field { color: red }")).toContain(
            ":not(#_).pf-c-button > :where(.pf-c-form-control, textarea):not(._)"
        );
    });

    it("gives a class of the library the weight of one class, whatever it becomes", () => {
        expect(run(".btn-primary { color: red }")).toContain(":not(#_):where(.pf-c-button).pf-m-primary");
        expect(run("button { color: red }")).toContain(":where(.pf-c-button):not(_)");
    });

    it("drops what authentik has no element for", () => {
        expect(run(".navbar { color: red } .btn .icon { color: red } .btn, .navbar { color: blue }")).toBe(
            ":not(#_).pf-c-button { color: #00f; }"
        );
    });

    it("drops a selector that only holds inside something unknown, and keeps one that only excludes it", () => {
        expect(run(".btn:is(.navbar) { color: red }")).toBe("");
        expect(run(".btn:not(.navbar) { color: red }")).toContain(":not(#_).pf-c-button {");
    });

    it("writes the dark scheme the way authentik does, inside and outside of components", () => {
        const css = run("[data-t=dark] { --x: 1 } [data-t=dark] .btn { color: red }", {
            dark: ["[data-t=dark]"]
        });
        expect(css).toContain('html[data-theme="dark"] { --x: 1; }');
        expect(css).toContain('html[data-theme="dark"] :not(#_).pf-c-button');
        expect(css).toContain(':host([theme="dark"]) :not(#_).pf-c-button');
        expect(run(".btn:is(html.dark *):hover { top: 0 }", { dark: [".dark"], light: ["html"] })).toContain(
            'html[data-theme="dark"] :not(#_).pf-c-button:hover'
        );
    });

    it("takes the light scheme for the normal one", () => {
        expect(run(":where(:root), [data-t=light] { --x: 1 }", { light: ["[data-t=light]"] })).toBe(
            ":root { --x: 1; }"
        );
        expect(run("[data-t=light] .btn { color: red }", { light: ["[data-t=light]"] })).toContain(
            ":not(#_).pf-c-button {"
        );
    });

    it("never lets a rule without an element out into all of authentik", () => {
        const css =
            "*, ::before, :disabled, [type=submit] { margin: 0 } :is(button, [type=submit]) { top: 0 }";
        expect(run(css)).toBe(":not(#_):is(:where(.pf-c-button):not(_)) { top: 0; }");
        expect(run(css, { map: { ...map, "*": [".a", ".b"] } })).toContain(
            ":not(#_):where(.a, .b), :not(#_):where(.a, .b):before, :not(#_):where(.a, .b):disabled"
        );
        expect(run(":not(.navbar) + .btn, .btn > * { top: 0 }")).toBe(
            ":not(#_) + .pf-c-button, :not(#_).pf-c-button > * { top: 0; }"
        );
    });

    it("dissolves layers into their order", () => {
        const css = run(
            "@layer a, b; .btn { order: 3 } @layer b { .btn { order: 2 } } @layer a { .btn { order: 1 } }"
        );
        expect(css).not.toContain("@layer");
        expect([...css.matchAll(/order: (\d)/g)].map(found => found[1])).toEqual(["1", "2", "3"]);
    });

    it("tells which entries of the map found nothing", () => {
        expect(graft(".btn { color: red }", { map }).unused).toEqual([".btn-primary", ".field", "button"]);
    });
});

describe("prune", () => {
    it("drops variables and animations nobody uses, in a chain, but none of authentik's", () => {
        const css = flat(
            prune(
                ":root { --a: 1; --b: var(--a); --c: 2; --ak-x: 3 } p { order: var(--c); animation: spin 1s } @keyframes spin {} @keyframes spin { to { rotate: 1turn } } @keyframes other { to { top: 0 } }"
            )
        );
        expect(css).not.toMatch(/--a:|--b|other/);
        expect(css).toMatch(/--c: 2; --ak-x: 3/);
        expect(css).toContain("@keyframes spin { to");
    });
});

describe("own", () => {
    it("takes the weight out of the blank sheet", () => {
        expect(flat(own(".a .b, .c::after { top: 0 }", { weightless: true }))).toBe(
            ":not(#_):where(.a .b), :not(#_):where(.c)::after { top: 0 }"
        );
    });

    it("repeats the variables for the dark scheme", () => {
        const css = flat(own(":root { --x: 1 } @dark { @tokens; .a { top: 0 } }"));
        expect(css).toContain('html[data-theme="dark"] { --x: 1 }');
        expect(css).toContain(':host([theme="dark"]) :not(#_):not(#_).a');
    });
});

describe("escapeForPage", () => {
    it("writes pictures and types without the characters authentik changes", () => {
        const css = `:root{--x:url("data:image/svg+xml,<svg a='&'/>")}@property --l{syntax:"<length>"}.a>.b{top:0}`;
        expect(escapeForPage(css)).toBe(
            `:root{--x:url("data:image/svg+xml,%3Csvg a='%26'/%3E")}@property --l{syntax:"\\3C length\\3E "}.a>.b{top:0}`
        );
    });
});

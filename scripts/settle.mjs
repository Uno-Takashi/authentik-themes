/**
 * Waits until every process of the test authentik has the new CSS of a brand.
 *
 * Each process remembers a brand by itself. When the time is over (a second, tests/authentik/compose.yml) it still gives
 * the old one to whoever asks next, and only then looks for the new one. So all of them have to be asked.
 */
import { get } from "node:http";

const ask = (port, host) =>
    new Promise((resolve, reject) => {
        // By address: not every system knows the names below "localhost".
        get(
            { host: "127.0.0.1", port, path: "/api/v3/core/brands/current/", headers: { host } },
            response => {
                let body = "";
                response.setEncoding("utf8");
                response.on("data", part => (body += part));
                response.on("end", () => {
                    if (response.statusCode === 200) resolve(JSON.parse(body).branding_custom_css);
                    else reject(new Error(`${host}: ${response.statusCode} ${body.trim().slice(0, 100)}`));
                });
            }
        ).on("error", reject);
    });

/**
 * @param {number} port
 * @param {string} name The brand's host name without the port.
 * @param {string} css
 */
export async function settle(port, name, css) {
    const host = `${name}.localhost:${port}`;
    // authentik stores it without the space around it.
    const wanted = css.trim();
    let clean = 0;
    for (let round = 0; round < 60; round++) {
        // Few at once: with a hundred the database has no connection left for some of them.
        const answers = await Promise.all(Array.from({ length: 16 }, () => ask(port, host)));
        clean = answers.every(answer => answer === wanted) ? clean + 1 : 0;
        // Eight processes answer; after some hundred answers none is left out.
        if (clean === 6) return;
        if (clean === 0) await new Promise(resolve => setTimeout(resolve, 200));
    }
    throw new Error(`${host} still has the old CSS.`);
}

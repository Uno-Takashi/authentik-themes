import { readPackage } from "../../scripts/library.mjs";
import { title } from "../../scripts/elements.mjs";
import { map, samples, skip } from "../bootstrap/map.mjs";

// Headings are a step smaller in Tabler.
const { ".h3": _, ...shared } = map;

export default {
    title: "Tabler",
    package: "@tabler/core",
    home: "https://tabler.io/",
    library: () => readPackage("@tabler/core/dist/css/tabler.css"),
    light: ["[data-bs-theme=light]", "[data-theme=light]"],
    dark: ["[data-bs-theme=dark]", "[data-theme=dark]", ".theme-dark"],
    map: { ...shared, ".h2": title },
    skip,
    page: { light: 'data-bs-theme="light"', dark: 'data-bs-theme="dark"' },
    samples
};

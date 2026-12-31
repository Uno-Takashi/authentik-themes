/** authentik's side of the maps: the elements a library's components are moved to. See docs/development.md. */

/** Everything that looks like a button. Bare icons, links and the list of second factors do not. */
export const button = ".pf-c-button:not(.pf-m-plain, .pf-m-link, .authenticator-button)";
export const primary = ".pf-c-button.pf-m-primary";
/** An outline button: "Use a security key", "Copy secret". */
export const secondary = ".pf-c-button.pf-m-secondary";
/** Signing in with GitHub and others; one of them can be promoted to a primary button. */
export const source = ".pf-c-button.source-button:not(.pf-m-primary)";
/** The eye in a password field. */
export const control = ".pf-c-button.pf-m-control";
export const dangerButton = ".pf-c-button.pf-m-danger";

export const input = ".pf-c-form-control:not(select, textarea)";
export const textarea = "textarea.pf-c-form-control";
export const select = "select.pf-c-form-control";
/** The element around a field. */
export const field = [
    ".pf-c-form__group:has(> .pf-c-form-control)",
    ".pf-c-input-group:has(> .pf-c-form-control)",
    "ak-form-element-horizontal:has(> .pf-c-form-control)",
    'form:has(> input[name="application-search"])'
];
export const inputGroup = ".pf-c-input-group";
export const invalid = [
    ".pf-c-form__group:has(> .pf-m-error) > .pf-c-form-control",
    '.pf-c-form-control[aria-invalid="true"]'
];

export const label = "label.pf-c-form__label";
export const help = ".pf-c-form__helper-text:not(.pf-m-error)";
export const error = ".pf-c-form__helper-text.pf-m-error";

/** The box around a checkbox and its label, the input in it, and the label. */
export const check = [".pf-c-check", ".remember-me-switch"];
export const checkInput = [".pf-c-check__input", ".remember-me-switch .pf-c-switch__input"];
export const checkLabel = [".pf-c-check__label", ".remember-me-switch .pf-c-form__label"];

export const alert = ".pf-c-alert";
export const info = ".pf-c-alert.pf-m-info";
export const success = ".pf-c-alert.pf-m-success";
export const warning = ".pf-c-alert.pf-m-warning";
export const danger = ".pf-c-alert.pf-m-danger";

/** The card of a flow, and those of the library and the settings. */
export const card = [".pf-c-login__main", ".pf-c-card"];
export const title = ".pf-c-login__main-header .pf-c-title";
export const subtitle = ".pf-c-form .pf-c-title";
/** One line in the list of second factors. */
export const choice = ".authenticator-button";

/** What `*` is: the elements above, and no other of authentik. */
export const all = [
    button,
    ".pf-c-form-control",
    inputGroup,
    label,
    ".pf-c-form__helper-text",
    ...check,
    ...checkInput,
    ...checkLabel,
    alert,
    ".pf-c-alert__icon",
    ".pf-c-alert__title",
    ".pf-c-alert__description",
    ...card,
    title,
    choice
];

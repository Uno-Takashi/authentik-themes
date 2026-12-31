import * as ak from "../../scripts/elements.mjs";

/** Bootstrap's names, which Tabler shares. */
export const map = {
    ".btn": ak.button,
    ".btn-primary": ak.primary,
    ".btn-outline-primary": ak.secondary,
    ".btn-outline-secondary": [ak.source, ak.control],
    ".btn-danger": ak.dangerButton,
    ".form-control": [ak.input, ak.textarea],
    ".form-select": ak.select,
    ".form-label": ak.label,
    ".form-text": ak.help,
    ".is-invalid": ak.invalid,
    ".input-group": ak.inputGroup,
    ".form-check": ak.check,
    ".form-check-input": ak.checkInput,
    ".alert": ak.alert,
    ".alert-info": ak.info,
    ".alert-success": ak.success,
    ".alert-warning": ak.warning,
    ".alert-danger": ak.danger,
    ".card": ak.card,
    ".list-group-item": ak.choice,
    ".list-group-item-action": ak.choice,
    ".h3": ak.title,
    ".h5": ak.subtitle
};

export const skip = /btn-check|form-floating|\[type="?(date|time|month|week|color|range)/;

/** The same components as the documentation of the library writes them. */
export const samples = {
    button: '<button class="btn btn-primary">Log in</button>',
    secondary: '<button class="btn btn-outline-primary">Use a key</button>',
    field: '<input class="form-control">',
    select: '<select class="form-select"><option>One</option></select>',
    label: '<label class="form-label">Email</label>',
    checkbox: '<div class="form-check"><input class="form-check-input" type="checkbox"></div>',
    alert: '<div class="alert alert-danger">Problem</div>',
    card: '<div class="card">Card</div>'
};

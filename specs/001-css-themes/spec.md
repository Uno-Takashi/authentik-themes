# Feature Specification: Themes for authentik from CSS libraries

**Feature Branch**: `001-css-themes`

**Created**: 2027-01-01

**Status**: Implemented

**Input**: "Make custom themes for authentik with libraries that work with CSS alone, like the themes that exist for
Django's admin and Keycloak. Use Basecoat, daisyUI, Bootstrap, Beer CSS, Oat UI, Tabler, Primer CSS and Bulma. Nothing that
can only be made to look alike."

## Why

A team whose application is built with Bootstrap, daisyUI or shadcn's look sends its users to a login page that looks like
PatternFly. authentik lets a brand add CSS, but its pages are made of web components with their own styles, so a theme
means finding out for every element what to undo. This project does that once, for eight libraries.

## User Scenarios & Testing

### User Story 1 - An administrator gives a brand the look of a library (Priority: P1)

An administrator pastes one file into the _Custom CSS_ field of a brand. The pages of a login then look like the library,
with its colours, sizes and states.

**Why this priority**: It is the product. Without it, nothing else has a use.

**Independent Test**: Start an authentik, paste one theme, open the login page, and compare it with the library's own page.

**Acceptance Scenarios**:

1. **Given** a brand with a theme, **When** a user opens the login page, **Then** buttons, fields, labels, checkboxes,
   messages and the card look as the library draws them.
2. **Given** a wrong password, **When** the page answers, **Then** the message has the library's look for an error, in text.
3. **Given** a brand with a theme, **When** the administrator empties the field, **Then** authentik looks as before.
4. **Given** a server without access to the internet, **When** a page is opened, **Then** the theme is complete: it asks no
   other server for anything.

---

### User Story 2 - A user reads the page their way (Priority: P1)

A user in dark mode, on a phone, or with weak eyesight can read and use every page.

**Why this priority**: Nobody can go around a login page. One that cannot be read locks people out.

**Independent Test**: Open every page in both colour schemes and at 360 px, and check it with an accessibility tool.

**Acceptance Scenarios**:

1. **Given** a system in dark mode, **When** a page is opened, **Then** it has the library's dark scheme.
2. **Given** a phone 360 px wide, **When** a page is opened, **Then** nothing needs sideways scrolling.
3. **Given** any page in any scheme, **When** its text is measured, **Then** the contrast is 4.5:1 or more (3:1 for large
   text).

---

### User Story 3 - An administrator adapts a theme (Priority: P2)

An administrator changes the main colour or puts a picture behind the card, with a few lines below the theme and no build.

**Why this priority**: A library's default colours are seldom the colours of a company. The theme is useful without it.

**Independent Test**: Add the example of the guide for a theme, and look at the main button and the background.

**Acceptance Scenarios**:

1. **Given** a theme, **When** the library's variable for its main colour is set below it, **Then** the main button has it.
2. **Given** a theme, **When** a background picture is set, **Then** it is shown behind the card.

---

### User Story 4 - A developer adds a library (Priority: P3)

A developer says which class of a library belongs to which element of authentik, and gets a theme and its tests.

**Why this priority**: It keeps the eight themes maintainable, and lets others follow. Administrators do not need it.

**Independent Test**: Copy a theme's folder, change the library and the map, and build.

**Acceptance Scenarios**:

1. **Given** a map from the library's classes to authentik's elements, **When** the theme is built, **Then** one stylesheet
   comes out.
2. **Given** an entry of the map that matches nothing in the library, **When** the theme is built, **Then** the build fails and
   names it.

### Edge Cases

- authentik writes the CSS into the page with `<`, `>` and `&` replaced: pictures and types in the stylesheet must survive it.
- A session that started with a recovery link gets no custom CSS: the page is authentik's own.
- A library has no part for something of authentik (tabs, the QR code): it gets the library's colours through variables.
- A library has dropped the classes for a part (messages and boxes in Primer CSS 22): the part is written with its variables,
  and the documentation says so.
- A library's own colours are too faint on authentik's pages: the theme departs from them as little as needed, in writing.
- The same CSS reaches the admin interface: it must stay usable there.

## Requirements

### Functional Requirements

- **FR-001**: There MUST be a theme for each of Basecoat, Beer CSS, Bootstrap, Bulma, daisyUI, Oat UI, Primer CSS and Tabler.
- **FR-002**: A theme MUST be one stylesheet that refers to no other file or server.
- **FR-003**: The rules MUST come from the stylesheet the library publishes. Only what a library lacks may be written by hand.
- **FR-004**: A theme MUST have a light and a dark scheme and use the one authentik decides on.
- **FR-005**: A theme MUST cover the stages of authentik that need no outside service, the four layouts of a flow, the page of
  applications and the user settings.
- **FR-006**: An administrator MUST be able to change the main colour and the background with CSS below the theme.
- **FR-007**: Every difference from a library made on purpose MUST be listed in `docs/limits.md`.
- **FR-008**: The build MUST fail for a map entry without a match, and for a stylesheet that refers to another file.
- **FR-009**: The licence of every library MUST come with the stylesheets.
- **FR-010**: Everything in the repository MUST be written in English.

### Key Entities

- **Library**: a published stylesheet with a version, a licence, and its way to write light and dark.
- **Theme**: a library, the map to authentik, and the few additions by hand. Built into one stylesheet.
- **Element**: a part of authentik's pages, such as the main button or the card, known by its selector.
- **Brand**: authentik's setting for a host name; it holds the stylesheet.

[data-model.md](data-model.md) has the details.

## Success Criteria

### Measurable Outcomes

- **SC-001**: For all eight themes and both schemes, the compared parts have the computed style of the library, except for the
  differences written down.
- **SC-002**: An accessibility check of 20 pages in all themes and both schemes finds nothing a stylesheet could repair.
- **SC-003**: The 20 pages pass in three browser engines, and none is wider than a phone of 360 px.
- **SC-004**: An administrator needs one copy and paste, and no restart, to change the look.
- **SC-005**: Every example of the configuration guide does what it says for every theme.

## Assumptions

- The administrator can edit brands. The themes need no access to the server's files.
- authentik 2026.11. Its class names are no public interface, so another version is supported only after the tests pass on it.
- Browsers know `:has()`, `:where()` and `color-mix()`.
- Out of scope: ZITADEL, whose login takes no CSS; libraries that need their JavaScript or React for their look; tests of the
  admin interface; sign-out pages; authentik's e-mails; changes to authentik's markup.

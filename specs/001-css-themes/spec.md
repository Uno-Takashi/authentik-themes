# Feature Specification: themes for authentik from CSS libraries

**Feature Branch**: `001-css-themes` | **Created**: 2027-01-01 | **Status**: Implemented

## Why

A team whose application is built with Bootstrap, daisyUI or shadcn's look sends its users to a login page that looks like
PatternFly. authentik lets a brand add CSS, but its pages are made of web components with their own styles, so a theme
means finding out for every element what to undo. This project does that once, for eight libraries.

## User Scenarios & Testing

### Story 1 — An administrator gives a brand the look of a library (P1)

1. **Given** a brand, **when** the administrator pastes the file into _Custom CSS_, **then** every page of a login looks like the
   library, with its colours, sizes and states.
2. **Given** a wrong password, **then** the message has the library's look for an error, in text.
3. **Given** the field is emptied, **then** authentik looks as before.

### Story 2 — A user reads the page their way (P1)

1. **Given** a system in dark mode, **then** the page has the library's dark scheme.
2. **Given** a phone 360 px wide, **then** nothing is cut off or needs sideways scrolling.
3. **Given** any page, **then** its text has a contrast of 4.5:1 or more.

### Story 3 — An administrator adapts a theme (P2)

1. **Given** the library's variable for its main colour below the theme, **then** buttons have that colour.
2. **Given** a background picture, **then** it is shown behind the card.

### Story 4 — A developer adds a library (P3)

1. **Given** a map from the library's classes to authentik's elements, **then** the build makes the theme and says which entry of
   the map matches nothing.

## Requirements

- **FR-1** Eight themes: Basecoat, Beer CSS, Bootstrap, Bulma, daisyUI, Oat, Primer CSS, Tabler.
- **FR-2** Each is one stylesheet without references to other files.
- **FR-3** The rules come from the stylesheet the library publishes.
- **FR-4** Both colour schemes, as authentik decides them.
- **FR-5** All stages of authentik that need no outside service, the four layouts, the page of applications, the user settings.

## Success Criteria

- **SC-1** Buttons, fields, selects, labels, checkboxes, messages and cards have the computed style of the library, except for
  the written differences.
- **SC-2** axe finds nothing that a stylesheet could repair.
- **SC-3** Every tested page passes in Chromium, Firefox and WebKit.

## Out of scope

The admin interface (it gets the CSS, but is not tested), sign-out pages, authentik's e-mails, changes to markup.

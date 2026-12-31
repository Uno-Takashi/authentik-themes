# Limits

What the themes do not do, and what was decided on purpose.

## A stylesheet only

- The markup stays authentik's. Parts a library draws with extra elements are missing: Beer CSS's floating labels, the menu
  of Basecoat's select. Selects, dates and files are the browser's own.
- What assistive technology hears is authentik's too. axe finds eleven kinds of mistakes there, with and without a theme;
  they are listed in `tests/e2e/pages.spec.ts` and left out of the check.
- The field takes one stylesheet and no other file. A font the library names (Geist, Roboto, Inter) is used where it is
  installed; the system's font otherwise.

## The admin interface

authentik puts the same CSS into the admin interface. Buttons, fields and cards look like the library's there too, tables and
menus stay authentik's. The overview, the users and the applications were looked through in both schemes; the tests cover
only the buttons of the last two.

## Differences from the libraries

The comparison (`tests/e2e/fidelity.spec.ts`) covers buttons, fields, selects, labels, checkboxes, messages and cards.
On purpose, these differ:

| Theme     | Difference                                                                                                                                                    |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| All       | Links in text are underlined. The space inside the card is authentik's.                                                                                       |
| Basecoat  | The text of an error has the full red instead of nine tenths of it, which is too faint on white.                                                              |
| Beer CSS  | The arrow of a select is a picture; Beer CSS puts an icon beside it. Its checkbox marks are embedded, 2 kB of icon font.                                      |
| Bootstrap | Outline buttons in the dark scheme take the colour of links and text; Bootstrap leaves them too dark to read.                                                 |
| Bulma     | The arrow of a select is drawn as a picture. Small print is a little darker than Bulma's "weak" text.                                                         |
| daisyUI   | In the dark scheme the text on the main button and the tick of a checkbox are white instead of a very light blue, and links are lighter than the main colour. |
| Oat       | The red text of an error is a little darker.                                                                                                                  |
| Primer    | Primer CSS 22 has no classes for messages and boxes any more. They are written here, with Primer's variables.                                                 |

## Contrast

Text has at least 4.5:1 on every tested page. Placeholders follow the library: Bulma's are fainter than that. axe does not
check them, and every field has a label. Primer's main button has 4.1:1 in the dark scheme while the pointer is on it; the
colour is Primer's own.

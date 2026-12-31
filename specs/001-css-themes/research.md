# Research

## Where the CSS goes

authentik has three ways to change its look: colours of a brand's flow (few), _Custom CSS_ of a brand, or an own build of the
web interface. **Custom CSS** is the only one that needs no change to the server and survives an update.

Found in the source of 2026.11: the text is adopted by every component of authentik as the last sheet, unlayered, and also
written into the page as JSON-escaped text. The first reaches the inside of components; only the second makes `@font-face`,
`@property` and variables for the whole page. In the second, `<`, `>` and `&` are lost.

## How to use a library's rules

| Option                                         | Result                                                                            |
| ---------------------------------------------- | --------------------------------------------------------------------------------- |
| Copy values into authentik's variables         | Colours and corners only; no states, no shadows. This is "alike", not the library |
| `@extend` with Sass                            | Needs Sass sources; half of the libraries have none                               |
| A script on the page that adds the classes     | Not possible with a brand's settings                                              |
| **Rewrite the selectors of the published CSS** | Every rule and state, for any library, checked by the build                       |

## Weight

authentik's rules inside components have up to three classes. The rewritten rules get one id's worth through `:not(#_)`, which
matches everything. The library's own order of weights is kept with `:not(._)` for each class and `:not(_)` for each element
it had. `!important` is used only where authentik uses it: the shadow of the card.

## Libraries

Not made: MUI, Ant Design, Chakra UI and Mantine need React for their look; PatternFly is what authentik has already.
Primer CSS 22 has dropped its classes for messages and boxes; those two are written with its variables.

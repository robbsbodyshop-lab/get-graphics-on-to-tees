noslabz is an independent consulting lab run by nursing operations specialists; "nos" stands for nursing operations specialists. It builds nursing-operations tools and programs for healthcare organizations. The work comes as four modules: `nl-01 operations`, `nl-02 engagement`, `nl-03 software` and `nl-04 data`. Everything it publishes should read like a printed technical manual: plain parts, a visible grid, one loud color.

There is no logo. Set the name `noslabz` in plain type: `--font-sans` at the `lead` size, weight 500, lowercase, in `ink` (or the ground's `on-` color). Never draw a mark, a monogram or an icon for it.

## Voice

- Write everything in lowercase: headlines, buttons, labels, navigation, legal lines and the name.
- Use short declarative sentences, one idea each, ending in a period.
- Put the verb first on a button and keep it to two or three words: `book a call`, `read the datasheet`, `request a pilot`.
- Write units as specs: `nl-01`, `rev 0.1`, `4 modules`.
- Write an unknown fact as a bracketed placeholder, never a guess: `[lead time]`, `[contact email]`.
- Never use exclamation marks, emoji, superlatives, or invented statistics, clients, prices or testimonials.
- Never name a hospital, an employer or a patient, and never show patient data. Name a person only when the copy you are given names them.

Lines to reuse as written:

| Where | Line |
| --- | --- |
| Hero headline | `nursing operations, engineered.` |
| Section opener | `four modules. one bench.` |
| Promise | `we build the tool, then hand you the manual.` |

Module names, exactly:

| Unit | Name | Covers |
| --- | --- | --- |
| `nl-01` | operations | staffing models, rounding, throughput |
| `nl-02` | engagement | onboarding, preceptor check-offs, healthy work environment |
| `nl-03` | software | trackers, assignment boards, automations on tools the hospital already licenses |
| `nl-04` | data | scorecards, dashboards, data quality |

## Color

- Paint the page `ground`. Alternate bands in `surface`. Put objects, image slots, inputs and grid cells on `panel`.
- Set all text and every control border in `ink`, and secondary text in `ink-muted`.
- Use `signal` as a fill once per view: one button, one tag, one dot or one color block. Text on it is `on-signal`, never white.
- Never set text in `signal`. For signal-colored text or a 1px mark, use `signal-ink`.
- Use `blue` and `yellow` as fills only (a color-block cell, a tag, a campaign piece), never as text colors.
- Draw dividers and cell edges in `hairline`. A control's own border is `ink`, never `hairline`.
- Mark an error with `danger` text that starts with the word `error:`.
- Put a word beside every status dot. Color alone never carries meaning.

Paint a band by giving it a ground class; components inside read the ground and adapt.

| Ground class | Fill | Text | Secondary text | Dividers |
| --- | --- | --- | --- | --- |
| `.nl-on-ground` | `ground` | `ink` | `ink-muted` | `hairline` |
| `.nl-on-surface` | `surface` | `ink` | `ink-muted` | `hairline` |
| `.nl-on-panel` | `panel` | `ink` | `ink-muted` | `hairline` |
| `.nl-on-inverse` | `inverse` | `on-inverse` | `on-inverse-muted` | `hairline-inverse` |
| `.nl-on-signal` | `signal` | `on-signal` | `on-signal` | `on-signal` |
| `.nl-on-blue` | `blue` | `on-blue` | `on-blue` | `on-blue` |
| `.nl-on-yellow` | `yellow` | `on-yellow` | `on-yellow` | `on-yellow` |

Every text pairing in this table, plus `signal-ink` and `danger` on `ground`, `surface` and `panel`, holds at least 4.5:1 in both themes. Any other text-on-fill pair is untested: don't use one.

## Type

Two families: `--font-sans` (Hanken Grotesk) for display and running copy, `--font-mono` (DM Mono) for labels, specs and numerals. Use the type classes and never re-declare a size.

| Class | Use it for |
| --- | --- |
| `display-xl` | The one hero headline on a page or poster. Two lines at most. |
| `display-lg` | Section openers and callout statements. |
| `display-md` | Sub-section headings; the headline on small marketing formats. |
| `title` | Card, cell and block titles; the value in a facts strip. |
| `lead` | The one paragraph under a display headline. |
| `body` | Running copy. |
| `small` | Help text, error lines, legal lines. |
| `numeral` | Large figures used as graphics: an index, a count. |
| `label` | Buttons, navigation, field labels, kickers, spec values. |
| `spec` | Spec keys, tags, part numbers, captions under images. |

- Keep thin weights (200, 300) to the display styles. Running copy is 400.
- Never go heavier than 500. Never use italic. Never set a line in capitals.
- Left-align everything. Never center or justify text.
- Hold `lead` and `body` lines to 36em.

## Layout

- Build pages on 12 columns (`columns`) with a `gutter` between them, capped at `page-max`, with a `page-margin` at each side (`space-4` under 720px). `.nl-wrap` applies the cap and the margin.
- Take every gap and padding from the spacing scale, `space-1` to `space-32`. Don't use off-scale values.
- Pad a section `space-24` top and bottom; `space-16` for a compact one; `space-32` around a hero.
- Show the grid. Separate sections and rows with `stroke-hair` lines in `hairline`, or with a `surface` band. Never with a shadow.
- Divide a module grid with `stroke-hair` lines, not gutters: cells sit flush (`.nl-grid`).
- Run imagery flush to its cell edge. Padding is for text.

## Shape and depth

- Use two shapes only: the square-cornered rectangle (`radius-none`) and the full disc (`radius-full`). Nothing in between.
- Use no shadows, gradients, blur or glow. Depth is the step from a light ground to an `.nl-on-inverse` band.
- Draw borders at `stroke-hair`. Keep `stroke-bold` for the focus ring, the head rule of a spec table and the error border.

## Imagery

- Show objects, screens and schematics straight-on, on `panel` or `ground`, with nothing around them.
- Annotate with numbered leader lines: `stroke-hair` lines in `ink` and mono indices `01`, `02`, `03`.
- Where an image is not ready, place an `.nl-slot` with a `spec` caption naming what belongs there: `[screen: nl-04 scorecard]`.
- Never use stock lifestyle photos, pictures of people at work, or decorative 3D.

## Motion

- Animate color only: `background-color` and `color`, 120ms, linear.
- Move nothing else. No scroll effects, fades, parallax or easing curves.
- Under reduced motion, nothing transitions.

## States

| State | Treatment |
| --- | --- |
| Hover | Fill and text swap: a filled button becomes a line button, and back. |
| Active | The control drops 1px. |
| Focus | A solid ring in `focus`, `stroke-bold` wide, offset by `stroke-bold`. On `inverse` and accent fills the ring is that ground's `on-` color. |
| Selected | Fill `ink`, text `on-inverse` (a pressed callout row). |
| Disabled | No fill, `ink-muted` text, `hairline` border. |
| Error | A `stroke-bold` border in `danger` and a `small` line that starts `error:`. |

## Iconography

There is no icon set yet. Until one is added here:

- Say it in words, set in `label`.
- Use mono numerals as indices and markers: `01`, `nl-03`.
- Use a disc (`.nl-dot`) for status, always with a word.
- Use the characters × · — • where a mark is needed.
- Use `.nl-arrow` for a right arrow. The font files carry no arrow glyphs, so never type an arrow character.
- Never use emoji, an icon font or a borrowed icon library.

## Themes

- Light is the primary theme. Build every page in it.
- For a dark section inside a light page, use an `.nl-on-inverse` band. Don't switch themes mid-page.
- The dark theme (`data-theme="dark"`) is a complete alternative for a whole page or piece. Every pairing above holds there.

## Page recipes

A landing page, in this order:

1. StatusBar: the name, the unit and revision, a status and the one button. It replaces a navbar.
2. Hero: a figure, then the `display-xl` headline below it, one `lead` paragraph, two buttons, a facts strip.
3. Callouts: numbered rows beside a readout, for how the work runs.
4. ModuleGrid: the four modules as flush cells, one of them a color block.
5. SpecTable: the datasheet.
6. Field: the contact form.
7. Footer: an `.nl-on-inverse` band.

A marketing piece (square 1:1, portrait 4:5, story 9:16, wide 16:9):

- Hold a `space-12` margin on every side.
- Put labels in the corners in `label` or `spec`: the name top-left, a unit or index top-right, a spec line along the bottom.
- Set one line in a `display` style. One line of copy under it at most.
- Use one color block, in `signal`, `blue`, `yellow` or `inverse`.

## Files

- `tokens.json` is the source of every value.
- `components/bundle.css` is the class library, prefix `nl-`. There is no JavaScript bundle; load the stylesheet after the tokens.
- `components/<Name>/README.md` holds the guidelines and markup for each component.
- `fonts/` holds Hanken Grotesk (variable, 100–900) and DM Mono (300, 400, 500) as woff2, Latin subset. Both are under the SIL Open Font License 1.1; the license texts are in `licenses/`.

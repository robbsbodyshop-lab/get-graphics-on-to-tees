The one action control: a square key with a mono label, plus a text link for navigation inside copy.

## When to use

- `.nl-btn` for the action a section exists for. One filled button per section; the second action is `--line`.
- `.nl-btn--signal` once per view, for the single thing the page is for.
- `.nl-btn--lg` in a hero or a callout band.
- `.nl-link` for a jump to another part of the page or another page.

## You provide

- The label: lowercase, verb first, two or three words.
- A real `<button>` or `<a href>`, with the type class `label`.
- Nothing for color: the button reads the ground it sits on (`.nl-on-*`).

## Markup

```html
<button class="nl-btn label">book a call</button>
<button class="nl-btn nl-btn--signal label">request a pilot</button>
<a class="nl-btn nl-btn--line label" href="#datasheet">read the datasheet</a>
<button class="nl-btn nl-btn--lg label">book a call</button>
<button class="nl-btn label" disabled>book a call</button>

<a class="nl-link label" href="#datasheet">read the datasheet <span class="nl-arrow" aria-hidden="true"></span></a>
```

| Class | Result |
| --- | --- |
| `.nl-btn` | Fill in the ground's text color, label in the ground color. |
| `.nl-btn--signal` | Fill `signal`, label and border `on-signal`. |
| `.nl-btn--line` | No fill, label and 1px border in the ground's text color. |
| `.nl-btn--lg` | Height `control-lg`, side padding `space-8`. Combines with the others. |
| `.nl-link` | Inherits color, 1px underline, 2px on hover. |

## Do

- Keep buttons in a row with a `space-3` gap.
- End a link that leaves the section with `.nl-arrow`.

## Don't

- Don't use two `--signal` buttons in one view.
- Don't type an arrow character; the fonts have none.
- Don't round the corners or add an icon.

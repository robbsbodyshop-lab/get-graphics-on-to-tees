A small square label for a unit, a revision or a state, and a status line made of a disc and a word.

## When to use

- `.nl-tag` beside a name or in a cell head: a part number, a revision, a category.
- `.nl-status` wherever something has a state: the status bar, a cell, a table row.

## You provide

- One or two lowercase words, with the type class `spec` on a tag and `label` on a status.
- For a status, always the word. The disc is decoration and takes `aria-hidden="true"`.

## Markup

```html
<span class="nl-tag spec">rev 0.1</span>
<span class="nl-tag nl-tag--solid spec">nl-01</span>
<span class="nl-tag nl-tag--signal spec">pilot</span>
<span class="nl-tag nl-tag--blue spec">software</span>
<span class="nl-tag nl-tag--yellow spec">notice</span>

<span class="nl-status label"><span class="nl-dot nl-dot--signal" aria-hidden="true"></span> in build</span>
<span class="nl-status label"><span class="nl-dot" aria-hidden="true"></span> ready</span>
<span class="nl-status label"><span class="nl-dot nl-dot--off" aria-hidden="true"></span> not started</span>
```

| Class | Result |
| --- | --- |
| `.nl-tag` | 1px border in the ground's text color, no fill. |
| `.nl-tag--solid` | Fill in the ground's text color. |
| `.nl-tag--signal` `--blue` `--yellow` | Accent fill; text and border in its `on-` token. |
| `.nl-dot` | A `space-2` disc in the ground's text color. |
| `.nl-dot--signal` | Disc in `signal`: the live or active state. |
| `.nl-dot--off` | Hollow disc: off or not started. |

## Do

- Use `--signal` for one tag or one dot per view.
- Tell states apart by the word and the disc's fill (solid, hollow), not by hue.

## Don't

- Don't show a dot without a word.
- Don't use a tag as a button.
- Don't stack more than two tags on one item.

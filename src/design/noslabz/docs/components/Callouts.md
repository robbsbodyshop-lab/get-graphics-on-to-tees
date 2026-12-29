Numbered rows beside a readout: pressing a row shows its detail in an inverse, mono box, like reading a setting off an instrument.

## When to use

For a sequence or a set of parts that each need two or three lines of explanation: how an engagement runs, what is on a screen, what is in a module. Three to six rows.

## You provide

- The rows: a two-digit index and a one- or two-word label each.
- For each row, the readout text: a head line (`readout · 02/05`), a value (the row's name) and one or two sentences.
- The behavior. The stylesheet has no script: on press, set `aria-pressed="true"` on that row and `"false"` on the others, and replace the readout's three texts. One row is pressed at all times.

## Markup

```html
<section class="nl-callouts">
  <div class="nl-callouts__list">
    <button class="nl-callout" aria-pressed="true"><span class="label">01</span><span class="body">round</span></button>
    <button class="nl-callout" aria-pressed="false"><span class="label">02</span><span class="body">measure</span></button>
    <button class="nl-callout" aria-pressed="false"><span class="label">03</span><span class="body">build</span></button>
    <button class="nl-callout" aria-pressed="false"><span class="label">04</span><span class="body">pilot</span></button>
    <button class="nl-callout" aria-pressed="false"><span class="label">05</span><span class="body">hand off</span></button>
  </div>
  <div class="nl-readout nl-on-inverse" aria-live="polite">
    <div class="nl-readout__head spec">readout · 01/05</div>
    <div class="nl-readout__value display-md">round</div>
    <p class="nl-readout__body label">we start on the unit. rounds and interviews come before any build.</p>
  </div>
</section>
```

The pressed row fills with the ground's text color. The readout is always an `.nl-on-inverse` box; its value is set in the mono family at the `display-md` size. Under 720px the list stacks above the readout.

## Do

- Use real `<button>` rows so the keyboard reaches them.
- Keep `aria-live="polite"` on the readout so a change is announced.
- Pair it with a schematic above when the rows name parts of a figure: draw `stroke-hair` leader lines to the same indices.

## Don't

- Don't open with no row pressed.
- Don't use it for fewer than three rows; write a sentence instead.
- Don't put a button or a link inside the readout.
